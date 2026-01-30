import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Car, Users, Fuel, Settings, CheckCircle, MessageCircle, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { vehicles } from '../mock';

const VehicleDetail = () => {
  const { id } = useParams();
  const vehicle = vehicles.find(v => v.id === parseInt(id));

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Kendaraan tidak ditemukan</h2>
          <Link to="/">
            <Button className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227]">
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsAppBooking = () => {
    const message = `Halo Ramakarsa Trans, saya ingin menyewa ${vehicle.name}. Mohon info lebih lanjut.`;
    window.open(`https://wa.me/6282234296557?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link to={vehicle.type === 'mobil' ? '/mobil' : '/motor'}>
          <Button variant="outline" className="mb-8 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10">
            <ArrowLeft className="mr-2 w-4 h-4" />
            Kembali
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div>
            <div className="aspect-video rounded-2xl overflow-hidden mb-6">
              <img 
                src={vehicle.image} 
                alt={vehicle.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details Section */}
          <div>
            <div className="mb-6">
              <span className="inline-block px-4 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full text-[#D4AF37] text-sm font-medium mb-4">
                {vehicle.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{vehicle.name}</h1>
              <p className="text-[#E5E5E5] text-lg leading-relaxed">{vehicle.description}</p>
            </div>

            {/* Specifications */}
            <Card className="bg-[#111111] border-[#D4AF37]/20 mb-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Spesifikasi</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <p className="text-xs text-[#E5E5E5]">Kapasitas</p>
                      <p className="text-white font-semibold">{vehicle.capacity}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Settings className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <p className="text-xs text-[#E5E5E5]">Transmisi</p>
                      <p className="text-white font-semibold">{vehicle.transmission}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Fuel className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <p className="text-xs text-[#E5E5E5]">Bahan Bakar</p>
                      <p className="text-white font-semibold">{vehicle.fuel}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="bg-[#111111] border-[#D4AF37]/20 mb-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Fitur & Fasilitas</h3>
                <div className="grid grid-cols-2 gap-3">
                  {vehicle.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-[#D4AF37]" />
                      <span className="text-[#E5E5E5]">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card className="bg-gradient-to-br from-[#D4AF37]/10 to-[#C9A227]/5 border-[#D4AF37]/30 mb-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Harga Sewa</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[#E5E5E5]">Harian</span>
                    <span className="text-2xl font-bold text-[#D4AF37]">Rp {vehicle.pricePerDay.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#E5E5E5]">Mingguan (7 hari)</span>
                    <span className="text-xl font-semibold text-white">Rp {vehicle.pricePerWeek.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#E5E5E5]">Bulanan (30 hari)</span>
                    <span className="text-xl font-semibold text-white">Rp {vehicle.pricePerMonth.toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Button */}
            <Button
              size="lg"
              className="w-full bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227] font-semibold py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#D4AF37]/30"
              onClick={handleWhatsAppBooking}
            >
              <MessageCircle className="mr-3 w-6 h-6" />
              Booking via WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetail;