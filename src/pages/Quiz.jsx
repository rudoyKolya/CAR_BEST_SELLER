import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Zap, Mountain, CalendarDays, Clock, ShoppingCart, Wallet, Star, Crown, RotateCcw, ChevronLeft } from 'lucide-react';
import { vehicles } from '../data/mockData';
import VehicleCard from '../components/VehicleCard';

// ─── Quiz definition ────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 'vibe',
    question: 'What is the purpose of your ride?',
    subtitle: 'Step 1 — Your Driving Vibe',
    options: [
      {
        id: 'business',
        label: 'Business & Luxury',
        desc: 'VIP transfers, executive meetings, first impressions that last',
        icon: Briefcase,
        color: 'amber',
      },
      {
        id: 'track',
        label: 'Track & Adrenaline',
        desc: 'Pure speed, supercar performance, zero compromises',
        icon: Zap,
        color: 'orange',
      },
      {
        id: 'adventure',
        label: 'Off-Road & Weekend Adventure',
        desc: 'Mountain trails, quad bikes, the Tatras calling your name',
        icon: Mountain,
        color: 'sky',
      },
    ],
  },
  {
    id: 'service',
    question: 'What are you looking for?',
    subtitle: 'Step 2 — Service Type',
    options: [
      {
        id: 'rent',
        label: 'Daily Rental',
        desc: 'Flexible day-by-day pricing in PLN',
        icon: CalendarDays,
        color: 'amber',
      },
      {
        id: 'longterm',
        label: 'Long-Term Rent',
        desc: 'Extended rental for weeks or months',
        icon: Clock,
        color: 'emerald',
      },
      {
        id: 'buy',
        label: 'Purchase a Vehicle',
        desc: 'Acquire one of our curated premium cars',
        icon: ShoppingCart,
        color: 'purple',
      },
    ],
  },
  {
    id: 'budget',
    question: 'Select your comfortable budget',
    subtitle: 'Step 3 — Budget Range',
    options: [
      {
        id: 'low',
        label: 'Budget Friendly',
        desc: 'Up to 500 zł / day',
        icon: Wallet,
        color: 'emerald',
      },
      {
        id: 'mid',
        label: 'Premium Experience',
        desc: '500 – 2 000 zł / day',
        icon: Star,
        color: 'amber',
      },
      {
        id: 'high',
        label: 'Unlimited Luxury',
        desc: '2 000+ zł / day (or full purchase)',
        icon: Crown,
        color: 'orange',
      },
    ],
  },
];

const COLOR_MAP = {
  amber:   { card: 'hover:border-amber-400/40 hover:bg-amber-400/5',   active: 'border-amber-400/60 bg-amber-400/10',   icon: 'bg-amber-400/10 border-amber-400/20 text-amber-400'   },
  orange:  { card: 'hover:border-orange-400/40 hover:bg-orange-400/5', active: 'border-orange-400/60 bg-orange-400/10', icon: 'bg-orange-400/10 border-orange-400/20 text-orange-400' },
  sky:     { card: 'hover:border-sky-400/40 hover:bg-sky-400/5',       active: 'border-sky-400/60 bg-sky-400/10',       icon: 'bg-sky-400/10 border-sky-400/20 text-sky-400'         },
  emerald: { card: 'hover:border-emerald-400/40 hover:bg-emerald-400/5',active: 'border-emerald-400/60 bg-emerald-400/10',icon: 'bg-emerald-400/10 border-emerald-400/20 text-emerald-400'},
  purple:  { card: 'hover:border-purple-400/40 hover:bg-purple-400/5', active: 'border-purple-400/60 bg-purple-400/10', icon: 'bg-purple-400/10 border-purple-400/20 text-purple-400' },
};

// ─── Matching logic ──────────────────────────────────────────────────────────

function getMatches(answers) {
  const { vibe, service, budget } = answers;

  // Map quiz answers to vehicle data properties
  const categoryMap = {
    rent:     'car_rent',
    longterm: 'car_rent',
    buy:      'car_sale',
  };
  const targetCategory = categoryMap[service] ?? null;

  // Quad adventure always maps to quad category
  const isAdventure = vibe === 'adventure';
  const effectiveCategory = isAdventure ? 'quad' : targetCategory;

  // Budget thresholds (daily price or purchase price)
  const budgetFilter = {
    low:  (v) => v.price <= 500,
    mid:  (v) => v.price > 500  && v.price <= 2000,
    high: (v) => v.price > 2000,
  };

  // Tag affinity by vibe
  const vibeTagMap = {
    business:  ['Business', 'Luxury', 'Ultra-Luxury', 'Flagship'],
    track:     ['Sport', 'Track', 'Supercar', 'Hypercar', 'Exclusive'],
    adventure: ['Extreme', 'Off-road', 'Adventure'],
  };
  const preferredTags = vibeTagMap[vibe] ?? [];

  let pool = vehicles.filter((v) => {
    if (effectiveCategory && v.category !== effectiveCategory) return false;
    if (!budgetFilter[budget]?.(v)) return false;
    return true;
  });

  // Sort by tag affinity (more matching tags = higher score)
  pool = [...pool].sort((a, b) => {
    const scoreA = a.tags.filter((t) => preferredTags.includes(t)).length;
    const scoreB = b.tags.filter((t) => preferredTags.includes(t)).length;
    return scoreB - scoreA;
  });

  if (pool.length >= 2) return pool.slice(0, 3);

  // Fallback: top 3 by price descending (best luxury vehicles)
  return [...vehicles]
    .filter((v) => v.available)
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);
}

// ─── Slide animation ─────────────────────────────────────────────────────────

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit:  (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Quiz() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers]     = useState({});
  const [direction, setDirection] = useState(1);
  const [done, setDone]           = useState(false);
  const [results, setResults]     = useState([]);

  const step = STEPS[stepIndex];
  const progress = done ? 100 : Math.round((stepIndex / STEPS.length) * 100);

  function handleSelect(optionId) {
    const newAnswers = { ...answers, [step.id]: optionId };
    setAnswers(newAnswers);

    if (stepIndex < STEPS.length - 1) {
      setDirection(1);
      setStepIndex((i) => i + 1);
    } else {
      setResults(getMatches(newAnswers));
      setDirection(1);
      setDone(true);
    }
  }

  function handleBack() {
    if (stepIndex === 0) return;
    setDirection(-1);
    setStepIndex((i) => i - 1);
  }

  function handleReset() {
    setDirection(-1);
    setDone(false);
    setStepIndex(0);
    setAnswers({});
    setResults([]);
  }

  return (
    <main className="min-h-screen bg-zinc-950 pt-24 pb-20 px-6 flex flex-col items-center">
      <div className="w-full max-w-3xl flex flex-col gap-8">

        {/* ── Header ── */}
        <div className="text-center">
          <p className="text-xs text-amber-400 font-semibold tracking-[0.2em] uppercase mb-2">
            Vehicle Finder
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Find My Perfect Ride
          </h1>
          <p className="text-zinc-500 text-sm mt-2">
            Answer 3 quick questions and we'll match you with the right vehicle.
          </p>
        </div>

        {/* ── Progress bar ── */}
        <div className="w-full">
          <div className="flex justify-between text-[10px] text-zinc-600 uppercase tracking-widest mb-2">
            <span>{done ? 'Complete' : `Step ${stepIndex + 1} of ${STEPS.length}`}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          {!done && (
            <div className="flex gap-1.5 mt-3">
              {STEPS.map((s, i) => (
                <div
                  key={s.id}
                  className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                    i < stepIndex ? 'bg-amber-400' : i === stepIndex ? 'bg-amber-400/40' : 'bg-zinc-800'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* ── Step / Results ── */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            {!done ? (
              <motion.div
                key={stepIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Step card */}
                <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 sm:p-8">
                  <p className="text-[10px] text-zinc-500 font-semibold tracking-[0.15em] uppercase mb-2">
                    {step.subtitle}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-6">
                    {step.question}
                  </h2>

                  <div className="flex flex-col gap-3">
                    {step.options.map((opt) => {
                      const c = COLOR_MAP[opt.color];
                      const isSelected = answers[step.id] === opt.id;
                      return (
                        <motion.button
                          key={opt.id}
                          whileHover={{ scale: 1.015 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSelect(opt.id)}
                          className={`flex items-center gap-4 w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 ${
                            isSelected ? c.active : `border-white/8 bg-zinc-800/30 ${c.card}`
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${c.icon}`}>
                            <opt.icon size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-bold text-sm tracking-tight">{opt.label}</p>
                            <p className="text-zinc-500 text-xs mt-0.5 leading-snug">{opt.desc}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 transition-all duration-200 ${
                            isSelected ? 'border-current bg-current opacity-100' : 'border-zinc-600 opacity-40'
                          }`} />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Back button */}
                {stepIndex > 0 && (
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 text-sm mt-4 transition-colors duration-200"
                  >
                    <ChevronLeft size={15} />
                    Back
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="results"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Results */}
                <div className="flex flex-col gap-6">
                  <div className="text-center py-6">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold tracking-[0.15em] uppercase mb-4"
                    >
                      <Star size={12} />
                      Perfect Match Found
                    </motion.div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      We found your perfect match!
                    </h2>
                    <p className="text-zinc-500 text-sm mt-2">
                      Based on your preferences, here are our top recommendations.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {results.map((vehicle, i) => (
                      <motion.div
                        key={vehicle.id}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <VehicleCard vehicle={vehicle} />
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex justify-center pt-2">
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 text-sm font-medium tracking-wide transition-all duration-200"
                    >
                      <RotateCcw size={15} />
                      Reset Quiz
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}
