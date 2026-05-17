import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { vehicles } from '../data/mockData';
import VehicleCard from '../components/VehicleCard';
import FilterSidebar, { PRICE_MAX } from '../components/FilterSidebar';

const DEFAULT_FILTERS = { category: 'all', maxPrice: PRICE_MAX, search: '' };

export default function Catalog() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return vehicles.filter((v) => {
      if (filters.category !== 'all' && v.category !== filters.category) return false;
      if (v.price > filters.maxPrice) return false;
      if (q && !v.name.toLowerCase().includes(q) && !v.brand.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [filters]);

  return (
    <main className="pt-24 pb-20 px-6 min-h-screen bg-zinc-950">
      <div className="max-w-7xl mx-auto">

        {/* Page header */}
        <div className="mb-10">
          <p className="text-xs text-amber-400 font-semibold tracking-[0.2em] uppercase mb-2">
            Our Fleet
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Premium Vehicles
          </h1>
          <p className="text-zinc-500 mt-2 text-sm">
            {filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} available
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          <FilterSidebar filters={filters} onChange={setFilters} />

          {/* Grid */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="popLayout">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <p className="text-zinc-500 text-lg font-semibold mb-2">No vehicles found</p>
                  <p className="text-zinc-600 text-sm">Try adjusting your filters</p>
                </motion.div>
              ) : (
                <motion.div
                  key="grid"
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                >
                  <AnimatePresence mode="popLayout">
                    {filtered.map((vehicle) => (
                      <motion.div
                        key={vehicle.id}
                        layout
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.96 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <VehicleCard vehicle={vehicle} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
