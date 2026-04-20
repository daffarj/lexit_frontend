import { Link } from 'react-router';
import { Heart, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A2E4A] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#3BBFAD] to-[#2A9989] rounded-2xl flex items-center justify-center shadow-lg">
                <span className="font-bold text-2xl text-white">L</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl">Lexit</span>
                <span className="text-xs text-[#3BBFAD] -mt-1">Dyslexia Care</span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Baca Lebih Mudah, Tumbuh Lebih Berani
            </p>
            <div className="flex gap-2 pt-2">
              <div className="w-10 h-10 bg-[#3BBFAD] rounded-xl flex items-center justify-center text-xs font-mono">
                SDG 3
              </div>
              <div className="w-10 h-10 bg-[#F5A623] rounded-xl flex items-center justify-center text-xs font-mono">
                SDG 4
              </div>
              <div className="w-10 h-10 bg-[#6FCF97] rounded-xl flex items-center justify-center text-xs font-mono">
                SDG 10
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-[#F5A623]">Navigasi</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/features" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Fitur
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Cara Kerja
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Tentang
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Harga
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold mb-4 text-[#F5A623]">Sumber Daya</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Panduan Orang Tua
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Artikel Disleksia
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Konsultasi Psikolog
                </a>
              </li>
              <li>
                <Link to="/design-system" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  Design System
                </Link>
              </li>
              <li>
                <Link to="/laravel-guide" className="text-sm text-gray-300 hover:text-[#3BBFAD] transition-colors">
                  📋 Panduan Laravel Blade
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-[#F5A623]">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <Mail size={16} className="text-[#3BBFAD] mt-0.5" />
                <span>support@lexit.id</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <Phone size={16} className="text-[#3BBFAD] mt-0.5" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <MapPin size={16} className="text-[#3BBFAD] mt-0.5" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2026 Lexit by Tim Lavan. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-[#3BBFAD] transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="hover:text-[#3BBFAD] transition-colors">
              Syarat & Ketentuan
            </a>
            <span className="flex items-center gap-1">
              Sesuai UU No. 8/2016
            </span>
          </div>
          <p className="text-sm text-gray-400 flex items-center gap-1">
            Made with <Heart size={14} className="text-[#F5A623]" /> for Indonesian children
          </p>
        </div>
      </div>
    </footer>
  );
}