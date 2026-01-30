import React from "react";
import { Link } from "react-router-dom";
import {
  Car,
  Bike,
  MapPin,
  Star,
  ShieldCheck,
  Clock,
  Award,
  MessageCircle,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { vehicles, openTrips, testimonials, companyInfo } from "../mock";

const Home = () => {
  const featuredVehicles = vehicles.slice(0, 3);
  const featuredTrips = openTrips.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1768360612035-8bf84c9fbc0a?q=85)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/95 via-[#0B0B0B]/80 to-[#0B0B0B]/50"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full">
              <p className="text-[#D4AF37] text-sm font-medium">
                Rental Terpercaya di Banyuwangi
              </p>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Rental Mobil, Motor &{" "}
              <span className="text-[#D4AF37]">Open Trip</span>
            </h1>
            <p className="text-xl text-[#E5E5E5] mb-8 leading-relaxed">
              Jelajahi keindahan Banyuwangi dengan kendaraan terawat dan paket
              wisata terbaik. Harga transparan, pelayanan profesional, booking
              mudah via WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227] font-semibold px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#D4AF37]/30"
                onClick={() =>
                  window.open(
                    "https://wa.me/6282234296557?text=Halo%20Ramakarsa%20Trans,%20saya%20ingin%20booking",
                    "_blank"
                  )
                }
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Booking Sekarang
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10 font-semibold px-8 py-6 text-lg transition-all duration-300"
                onClick={() =>
                  document
                    .getElementById("layanan")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Lihat Layanan
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#D4AF37] rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#D4AF37] rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Mengapa Pilih Kami?
            </h2>
            <p className="text-[#E5E5E5] text-lg max-w-2xl mx-auto">
              Komitmen kami adalah memberikan layanan terbaik dengan harga
              terjangkau
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyInfo.whyChooseUs.map((item, index) => {
              const iconMap = {
                DollarSign: Award,
                ShieldCheck: ShieldCheck,
                UserCheck: CheckCircle,
                MessageCircle: MessageCircle,
                Clock: Clock,
                Award: Star,
              };
              const Icon = iconMap[item.icon] || Award;
              return (
                <Card
                  key={index}
                  className="bg-[#0B0B0B] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-105 group"
                >
                  <CardContent className="p-6">
                    <div className="bg-[#D4AF37]/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-[#D4AF37]" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#E5E5E5]">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-20 bg-[#0B0B0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Layanan Kami
            </h2>
            <p className="text-[#E5E5E5] text-lg max-w-2xl mx-auto">
              Pilihan lengkap untuk kebutuhan transportasi dan wisata Anda
            </p>
          </div>

          {/* Featured Vehicles */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-white flex items-center">
                <Car className="w-8 h-8 text-[#D4AF37] mr-3" />
                Rental Kendaraan
              </h3>
              <Link to="/mobil">
                <Button
                  variant="outline"
                  className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10"
                >
                  Lihat Semua
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredVehicles.map((vehicle) => (
                <Card
                  key={vehicle.id}
                  className="bg-[#111111] border-[#D4AF37]/20 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-105 group"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xl font-semibold text-white">
                        {vehicle.name}
                      </h4>
                      <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 rounded-full">
                        {vehicle.category}
                      </span>
                    </div>
                    <p className="text-[#E5E5E5] text-sm mb-4">
                      {vehicle.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-[#D4AF37]">
                          Rp {vehicle.pricePerDay.toLocaleString("id-ID")}
                        </p>
                        <p className="text-xs text-[#E5E5E5]">per hari</p>
                      </div>
                      <Link to={`/kendaraan/${vehicle.id}`}>
                        <Button
                          size="sm"
                          className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227]"
                        >
                          Detail
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Featured Open Trips */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-white flex items-center">
                <MapPin className="w-8 h-8 text-[#D4AF37] mr-3" />
                Open Trip Wisata
              </h3>
              <Link to="/open-trip">
                <Button
                  variant="outline"
                  className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10"
                >
                  Lihat Semua
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredTrips.map((trip) => (
                <Card
                  key={trip.id}
                  className="bg-[#111111] border-[#D4AF37]/20 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-105 group"
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={trip.image}
                      alt={trip.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-[#0B0B0B]/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <p className="text-[#D4AF37] text-sm font-semibold">
                        {trip.duration}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h4 className="text-xl font-semibold text-white mb-2">
                      {trip.name}
                    </h4>
                    <p className="text-[#E5E5E5] text-sm mb-4 line-clamp-2">
                      {trip.highlights.join(" • ")}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-[#D4AF37]">
                          Rp {trip.price.toLocaleString("id-ID")}
                        </p>
                        <p className="text-xs text-[#E5E5E5]">
                          per orang (min {trip.minPax} pax)
                        </p>
                      </div>
                      <Link to={`/trip/${trip.id}`}>
                        <Button
                          size="sm"
                          className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227]"
                        >
                          Detail
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Testimoni Pelanggan
            </h2>
            <p className="text-[#E5E5E5] text-lg max-w-2xl mx-auto">
              Kepuasan pelanggan adalah prioritas kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial) => (
              <Card
                key={testimonial.id}
                className="bg-[#0B0B0B] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <h4 className="text-white font-semibold">
                        {testimonial.name}
                      </h4>
                      <p className="text-[#E5E5E5] text-sm">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]"
                      />
                    ))}
                  </div>
                  <p className="text-[#E5E5E5] italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0B0B0B] via-[#111111] to-[#0B0B0B] border-y border-[#D4AF37]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Jelajahi Banyuwangi?
          </h2>
          <p className="text-[#E5E5E5] text-xl mb-8">
            Booking sekarang dan dapatkan harga terbaik untuk perjalanan Anda
          </p>
          <Button
            size="lg"
            className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227] font-semibold px-12 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#D4AF37]/30"
            onClick={() =>
              window.open(
                "https://wa.me/6282234296557?text=Halo%20Ramakarsa%20Trans,%20saya%20ingin%20booking",
                "_blank"
              )
            }
          >
            <MessageCircle className="mr-3 w-6 h-6" />
            Chat via WhatsApp
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
