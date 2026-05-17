import { Camera, Send, Tv2, MapPin, Phone, Mail } from 'lucide-react';

const LINKS = {
  fleet: [
    { label: 'Car Rental' },
    { label: 'Car Sales' },
    { label: 'Quad Bike Rentals' },
    { label: 'Find My Ride' },
  ],
  company: [
    { label: 'About Us' },
    { label: 'Rental Terms' },
    { label: 'Insurance' },
    { label: 'Contact' },
  ],
};

const SOCIALS = [
  { icon: Camera, label: 'Instagram', href: '#' },
  { icon: Send,   label: 'Telegram',  href: '#' },
  { icon: Tv2,    label: 'YouTube',   href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-2xl font-black tracking-widest text-white">LUXE</span>
              <span className="text-amber-400 text-xl font-thin">//</span>
              <span className="text-2xl font-black tracking-widest text-amber-400">DRIVE</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Premium car rental, supercar sales and quad bike adventures across Poland.
              Luxury and sport — wherever you need it.
            </p>
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-zinc-500 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Fleet */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-5">
              Fleet
            </h4>
            <ul className="space-y-3">
              {LINKS.fleet.map(({ label }) => (
                <li key={label}>
                  <a href="#" className="text-sm text-zinc-400 hover:text-amber-400 transition-colors duration-200">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {LINKS.company.map(({ label }) => (
                <li key={label}>
                  <a href="#" className="text-sm text-zinc-400 hover:text-amber-400 transition-colors duration-200">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-zinc-500 mb-5">
              VIP Office
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-zinc-400">
                <MapPin size={15} className="text-amber-400 mt-0.5 shrink-0" />
                <span>Lwowska 10, 00-658 Warszawa, Poland</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-400">
                <Phone size={15} className="text-amber-400 shrink-0" />
                <a href="tel:+48221234567" className="hover:text-amber-400 transition-colors duration-200">
                  +48 22 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-zinc-400">
                <Mail size={15} className="text-amber-400 shrink-0" />
                <a href="mailto:vip@luxedrive.pl" className="hover:text-amber-400 transition-colors duration-200">
                  vip@luxedrive.pl
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            © 2024 LUXE // DRIVE. All rights reserved. Warsaw, Poland.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors duration-200">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
