import { Search, SlidersHorizontal } from 'lucide-react';
import { vehicles } from '../data/mockData';

const CATEGORIES = [
  { id: 'all',      label: 'All' },
  { id: 'car_rent', label: 'Car Rental' },
  { id: 'car_sale', label: 'For Sale' },
  { id: 'quad',     label: 'Quads' },
];

const ALL_PRICES = vehicles.map((v) => v.price);
const PRICE_MIN = Math.min(...ALL_PRICES);
const PRICE_MAX = Math.max(...ALL_PRICES);

function formatSliderPrice(val) {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)} M zł`;
  if (val >= 1_000)     return `${(val / 1_000).toFixed(0)} K zł`;
  return `${val} zł`;
}

export default function FilterSidebar({ filters, onChange }) {
  const { category, maxPrice, search } = filters;

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-zinc-900/50 border border-white/5 rounded-2xl p-5 lg:sticky lg:top-24 flex flex-col gap-6">

        {/* Header */}
        <div className="flex items-center gap-2 text-zinc-400">
          <SlidersHorizontal size={15} className="text-amber-400" />
          <span className="text-sm font-semibold tracking-wide">Filters</span>
        </div>

        {/* Search */}
        <div>
          <label className="block text-[10px] font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">
            Search
          </label>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Brand or model…"
              value={search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              className="w-full bg-zinc-800/60 border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all duration-200"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-[10px] font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-2">
            Category
          </label>
          <div className="flex flex-col gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onChange({ ...filters, category: cat.id })}
                className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-medium tracking-wide transition-all duration-150 ${
                  category === cat.id
                    ? 'bg-amber-400/10 border border-amber-400/20 text-amber-400'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price range */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-semibold tracking-[0.15em] uppercase text-zinc-500">
              Max Price
            </label>
            <span className="text-xs text-amber-400 font-semibold">{formatSliderPrice(maxPrice)}</span>
          </div>
          <input
            type="range"
            min={PRICE_MIN}
            max={PRICE_MAX}
            step={100}
            value={maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-600 mt-1">
            <span>{formatSliderPrice(PRICE_MIN)}</span>
            <span>{formatSliderPrice(PRICE_MAX)}</span>
          </div>
        </div>

        {/* Reset */}
        <button
          onClick={() => onChange({ category: 'all', maxPrice: PRICE_MAX, search: '' })}
          className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors duration-200 text-left tracking-wide"
        >
          Reset filters
        </button>
      </div>
    </aside>
  );
}

export { PRICE_MAX };
