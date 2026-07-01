import { UtensilsCrossed, MapPin, Phone, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0a0a0a] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg">Tyagan</span>
                <span className="text-amber-400 text-[10px] tracking-[0.2em] uppercase">
                  Ki Rasoi
                </span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Serving authentic North Indian vegetarian cuisine with love and
              tradition since 2015.
            </p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-amber-400 hover:border-amber-500/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {['Home', 'Menu', 'Specials', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-500 hover:text-amber-400 text-sm transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>House 1687, Shahjahanpur 82, Sector 23, Sonipat Locality, Sonipat</span>
              </li>
              <li className="flex items-center gap-2.5 text-gray-500 text-sm">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2.5 text-gray-500 text-sm">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>Mon - Sun: 11:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between text-gray-500">
                <span>Monday</span>
                <span className="text-gray-400">11AM - 11PM</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Tuesday</span>
                <span className="text-gray-400">11AM - 11PM</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Wednesday</span>
                <span className="text-gray-400">11AM - 11PM</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Thursday</span>
                <span className="text-gray-400">11AM - 11PM</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Friday</span>
                <span className="text-amber-400 font-medium">11AM - 12AM</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Weekends</span>
                <span className="text-amber-400 font-medium">10AM - 12AM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © 2025 Tyagan Ki Rasoi. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-amber-400 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 hover:text-amber-400 text-xs transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
