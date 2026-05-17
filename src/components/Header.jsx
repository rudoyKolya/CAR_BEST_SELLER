import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV = [
  { id: 'home',    label: 'Home' },
  { id: 'catalog', label: 'Fleet' },
  { id: 'quiz',    label: 'Find My Ride' },
];

export default function Header({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-zinc-950/70 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

        {/* Logo */}
        <button
          onClick={() => setPage('home')}
          className="flex items-center gap-2 shrink-0 group"
        >
          <span className="text-xl font-black tracking-widest text-white group-hover:text-amber-400 transition-colors duration-300">
            LUXE
          </span>
          <span className="text-amber-400 text-xl font-thin tracking-widest">//</span>
          <span className="text-xl font-black tracking-widest text-amber-400">
            DRIVE
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-lg ${
                page === item.id
                  ? 'text-amber-400'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {page === item.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg bg-amber-400/10 border border-amber-400/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+48221234567"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-amber-400/30 text-amber-400 text-sm font-medium tracking-wide hover:bg-amber-400/10 transition-all duration-200"
          >
            <Phone size={15} strokeWidth={2} />
            <span>Contact VIP</span>
          </a>

          {/* Mobile burger */}
          <button
            className="md:hidden text-zinc-400 hover:text-white transition-colors p-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-zinc-950/95 border-t border-white/5"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {NAV.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setPage(item.id); setMenuOpen(false); }}
                  className={`text-left px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-colors duration-200 ${
                    page === item.id
                      ? 'text-amber-400 bg-amber-400/10'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:+48221234567"
                className="flex items-center gap-2 px-4 py-3 mt-1 rounded-lg border border-amber-400/30 text-amber-400 text-sm font-medium"
              >
                <Phone size={15} />
                +48 22 123 45 67
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
