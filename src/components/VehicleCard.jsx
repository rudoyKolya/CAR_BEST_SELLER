import { Zap, Settings, Gauge, Layers } from 'lucide-react';

const CATEGORY_BADGE = {
  car_rent: { label: 'Rent',           cls: 'bg-amber-400/15 text-amber-400 border-amber-400/30' },
  car_sale: { label: 'Sale',           cls: 'bg-emerald-400/15 text-emerald-400 border-emerald-400/30' },
  quad:     { label: 'Quad Adventure', cls: 'bg-sky-400/15 text-sky-400 border-sky-400/30' },
};

function formatPrice(price, priceLabel) {
  if (price >= 1_000_000) return `${(price / 1_000_000).toFixed(1)} M zł`;
  if (price >= 1_000)     return `${(price / 1_000).toFixed(0)} K zł`;
  return `${price} ${priceLabel}`;
}

function SpecItem({ icon: Icon, value }) {
  return (
    <div className="flex items-center gap-2 bg-zinc-800/40 rounded-lg px-3 py-2">
      <Icon size={13} className="text-amber-400 shrink-0" />
      <span className="text-xs text-zinc-300 truncate">{value}</span>
    </div>
  );
}

export default function VehicleCard({ vehicle }) {
  const { name, brand, category, price, priceLabel, image, specs, tags, available } = vehicle;
  const badge = CATEGORY_BADGE[category] ?? CATEGORY_BADGE.car_rent;

  return (
    <div className="group relative bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl overflow-hidden flex flex-col hover:border-amber-400/20 transition-colors duration-300">

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={image}
          alt={`${brand} ${name}`}
          className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent" />
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full border text-[10px] font-semibold tracking-[0.12em] uppercase ${badge.cls}`}>
          {badge.label}
        </span>
        {!available && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full border border-zinc-600/60 bg-zinc-900/70 text-[10px] font-semibold tracking-[0.12em] uppercase text-zinc-400">
            Unavailable
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-4">
        <div>
          <p className="text-xs text-zinc-500 font-medium tracking-widest uppercase mb-0.5">{brand}</p>
          <h3 className="text-white font-black text-lg tracking-tight leading-tight">{name}</h3>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {tags.map((tag) => (
              <span key={tag} className="text-[10px] text-zinc-500 border border-zinc-700/60 rounded-full px-2 py-0.5 tracking-wide">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <SpecItem icon={Zap}      value={specs.power} />
          <SpecItem icon={Gauge}    value={specs.acceleration} />
          <SpecItem icon={Settings} value={specs.transmission} />
          <SpecItem icon={Layers}   value={specs.drive} />
        </div>

        <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] text-zinc-600 uppercase tracking-widest">From</p>
            <p className="text-white font-black text-xl leading-tight">
              {formatPrice(price, priceLabel)}
            </p>
          </div>
          <button
            disabled={!available}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 ${
              available
                ? 'bg-amber-400 hover:bg-amber-300 text-zinc-950 shadow-md shadow-amber-400/20 hover:shadow-amber-400/40 active:scale-95'
                : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
            }`}
          >
            {category === 'car_sale' ? 'Enquire' : 'Book Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
