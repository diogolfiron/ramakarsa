import React from "react";
import { Link } from "react-router-dom";
import {
  Car,
  Mail,
  MapPin,
  Phone,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import { companyInfo } from "../mock";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-[#D4AF37] to-[#C9A227] p-2 rounded-lg">
                <Car className="w-6 h-6 text-[#0B0B0B]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Ramakarsa Trans
                </h3>
                <p className="text-xs text-[#D4AF37]">Rental & Tour</p>
              </div>
            </div>
            <p className="text-[#E5E5E5] text-sm leading-relaxed">
              {companyInfo.tagline}
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-[#E5E5E5] hover:text-[#D4AF37] transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-[#E5E5E5] hover:text-[#D4AF37] transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-[#E5E5E5] hover:text-[#D4AF37] transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Layanan</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/mobil"
                  className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
                >
                  Rental Mobil
                </Link>
              </li>
              <li>
                <Link
                  to="/motor"
                  className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
                >
                  Rental Motor
                </Link>
              </li>
              <li>
                <Link
                  to="/open-trip"
                  className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
                >
                  Open Trip Wisata
                </Link>
              </li>
              <li>
                <Link
                  to="/tentang"
                  className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
                >
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span className="text-[#E5E5E5] text-sm">
                  {companyInfo.location}
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/6282234296557"
                  className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
                >
                  +62 822-3429-6557
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
                >
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">
              Jam Operasional
            </h4>
            <p className="text-[#E5E5E5] text-sm mb-4">
              {companyInfo.operationalHours}
            </p>
            <div className="bg-[#111111] border border-[#D4AF37]/20 rounded-lg p-4">
              <p className="text-[#D4AF37] font-semibold text-sm mb-2">
                Customer Service
              </p>
              <p className="text-[#E5E5E5] text-xs">
                Siap melayani pertanyaan dan pemesanan kapan saja
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#D4AF37]/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#E5E5E5] text-sm text-center md:text-left">
              © {currentYear} Ramakarsa Trans. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/syarat-ketentuan"
                className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
              >
                Syarat & Ketentuan
              </Link>
              <Link
                to="/kebijakan-privasi"
                className="text-[#E5E5E5] hover:text-[#D4AF37] text-sm transition-colors duration-300"
              >
                Kebijakan Privasi
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
