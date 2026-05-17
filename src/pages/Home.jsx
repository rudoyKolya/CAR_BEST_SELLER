import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Shield, Clock, Star, Zap, ChevronRight, MapPin } from 'lucide-react';
import { vehicles } from '../data/mockData';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1800&q=85';

const SEARCH_TABS = [
  { id: 'car_rent', label: 'Car Rental' },
  { id: 'car_sale', label: 'Buy a Car' },
  { id: 'quad',     label: 'Quad Bikes' },
];

const LOCATIONS = [
  'Warsaw — Chopin Airport',
  'Warsaw — City Centre',
  'Kraków',
  'Gdańsk',
  'Katowice',
];

const PERKS = [
  {
    icon: Shield,
    title: 'Premium Service 24/7',
    desc: 'Your personal manager is available around the clock. No detail is too small.',
  },
  {
    icon: Star,
    title: 'Showroom Condition',
    desc: 'Every vehicle undergoes full detailing and a technical inspection before handover.',
  },
  {
    icon: Clock,
    title: 'Ready in 10 Minutes',
    desc: 'Minimal paperwork. Digital contract. Delivery to your door or chosen location.',
  },
  {
    icon: Zap,
    title: 'Sport & Adventure Fleet',
    desc: 'Supercars on Warsaw streets or quad bikes in the Tatras — one fleet, every thrill.',
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home({ setPage }) {
  const [activeTab, setActiveTab] = useState('car_rent');
  const [brand, setBrand] = useState('');
  const [location, setLocation] = useState('');

  const brands = [...new Set(
    vehicles.filter((v) => v.category === activeTab).map((v) => v.brand)
  )];

  const handleSearch = () => setPage('catalog');

  return (
    <div className="flex flex-col">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/50 to-zinc-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/60 via-transparent to-zinc-950/60" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center pt-24 pb-16">

          {/* Eyebrow */}
          <motion.div {...fade(0.1)} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/5 text-amber-400 text-xs font-semibold tracking-[0.15em] uppercase">
              <MapPin size={11} />
              Warsaw · Kraków · Gdańsk · Katowice
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fade(0.25)}
            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] mb-6"
          >
            Speed. Adventure.{' '}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
              No Compromise.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            {...fade(0.4)}
            className="text-zinc-400 text-lg sm:text-xl max-w-2xl leading-relaxed mb-12"
          >
            Luxury car rentals, supercar sales and quad bike adventures across Poland.
            From Warsaw boardrooms to Tatra mountain trails.
          </motion.p>

          {/* ── Search panel ── */}
          <motion.div {...fade(0.55)} className="w-full max-w-3xl">

            {/* Tabs */}
            <div className="flex items-center gap-1 justify-center">
              {SEARCH_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setBrand(''); }}
                  className={`relative px-5 py-2.5 text-sm font-semibold tracking-wide rounded-t-xl transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-zinc-900/90 text-amber-400 border border-b-0 border-white/10'
                      : 'text-zinc-500 hover:text-zinc-300 bg-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Panel */}
            <div className="bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-b-2xl rounded-tr-2xl p-4 sm:p-5 shadow-2xl">
              <div className="flex flex-col sm:flex-row gap-3">

                {/* Location select */}
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="flex-1 bg-zinc-800/60 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="">Pick-up location</option>
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>

                {/* Brand select */}
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="flex-1 bg-zinc-800/60 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value="">All brands</option>
                  {brands.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>

                {/* Date */}
                <input
                  type="date"
                  className="flex-1 bg-zinc-800/60 border border-white/8 rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all duration-200 [color-scheme:dark]"
                />

                {/* Search button */}
                <button
                  onClick={handleSearch}
                  className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 text-sm font-bold tracking-wide transition-all duration-200 shadow-lg shadow-amber-400/20 hover:shadow-amber-400/40 active:scale-95"
                >
                  <Search size={16} strokeWidth={2.5} />
                  Search
                </button>
              </div>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            {...fade(0.7)}
            className="flex items-center gap-8 sm:gap-12 mt-14 text-center"
          >
            {[
              { value: '50+',  label: 'Vehicles' },
              { value: '5★',   label: 'Rating' },
              { value: '24/7', label: 'Support' },
              { value: '4',    label: 'Cities' },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl sm:text-3xl font-black text-white">{value}</div>
                <div className="text-xs text-zinc-500 tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-amber-400/40" />
          <span className="text-[10px] text-zinc-600 tracking-widest uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* ── PERKS ── */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-xs text-amber-400 font-semibold tracking-[0.2em] uppercase mb-3">
              Why LUXE // DRIVE
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              The standard that speaks for itself
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PERKS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative bg-zinc-900/50 border border-white/5 rounded-2xl p-7 hover:border-amber-400/20 hover:bg-zinc-900/80 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-5 group-hover:bg-amber-400/20 transition-colors duration-300">
                  <Icon size={20} className="text-amber-400" />
                </div>
                <h3 className="text-white font-bold text-base mb-2 tracking-tight">{title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex justify-center mt-14"
          >
            <button
              onClick={() => setPage('catalog')}
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-amber-400/30 text-amber-400 font-semibold text-sm tracking-wide hover:bg-amber-400/10 hover:border-amber-400/50 transition-all duration-200 group"
            >
              Browse the full fleet
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
