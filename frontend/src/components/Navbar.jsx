import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Car } from "lucide-react";
import { Button } from "./ui/button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Rental Mobil", path: "/mobil" },
    { name: "Rental Motor", path: "/motor" },
    { name: "Open Trip", path: "/open-trip" },
    { name: "Tentang", path: "/tentang" },
    { name: "Kontak", path: "/kontak" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0B0B0B]/95 backdrop-blur-lg shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-[#D4AF37] to-[#C9A227] p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
              <Car className="w-6 h-6 text-[#0B0B0B]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                Ramakarsa Trans
              </h1>
              <p className="text-xs text-[#D4AF37]">Rental & Tour</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-[#D4AF37] bg-[#D4AF37]/10"
                    : "text-[#E5E5E5] hover:text-[#D4AF37] hover:bg-[#D4AF37]/5"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button Desktop */}
          <div className="hidden md:block">
            <Button
              className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227] font-semibold px-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#D4AF37]/20"
              onClick={() =>
                window.open(
                  "https://wa.me/6282234296557?text=Halo%20Ramakarsa%20Trans,%20saya%20ingin%20bertanya%20tentang%20layanan%20Anda",
                  "_blank"
                )
              }
            >
              Booking Sekarang
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-[#D4AF37]/10 transition-colors duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#111111] border-t border-[#D4AF37]/20 animate-in slide-in-from-top-5 duration-300">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-[#D4AF37] bg-[#D4AF37]/10"
                    : "text-[#E5E5E5] hover:text-[#D4AF37] hover:bg-[#D4AF37]/5"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button
              className="w-full bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227] font-semibold mt-4"
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.open(
                  "https://wa.me/6282234296557?text=Halo%20Ramakarsa%20Trans,%20saya%20ingin%20bertanya%20tentang%20layanan%20Anda",
                  "_blank"
                );
              }}
            >
              Booking Sekarang
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
