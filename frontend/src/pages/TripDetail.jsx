import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Users, CheckCircle, MessageCircle, ArrowLeft, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { openTrips } from '../mock';

const TripDetail = () => {
  const { id } = useParams();
  const trip = openTrips.find(t => t.id === parseInt(id));

  if (!trip) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Trip tidak ditemukan</h2>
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
    const message = `Halo Ramakarsa Trans, saya ingin booking ${trip.name}. Mohon info jadwal dan ketersediaan.`;
    window.open(`https://wa.me/6282234296557?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link to="/open-trip">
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
                src={trip.image} 
                alt={trip.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Highlights */}
            <Card className="bg-[#111111] border-[#D4AF37]/20">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Highlight Trip</h3>
                <div className="space-y-3">
                  {trip.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="text-[#E5E5E5]">{highlight}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Details Section */}
          <div>
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{trip.name}</h1>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center space-x-2 text-[#E5E5E5]">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  <span>{trip.destination}</span>
                </div>
                <div className="flex items-center space-x-2 text-[#E5E5E5]">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                  <span>{trip.duration}</span>
                </div>
                <div className="flex items-center space-x-2 text-[#E5E5E5]">
                  <Users className="w-5 h-5 text-[#D4AF37]" />
                  <span>Min {trip.minPax} - Max {trip.maxPax} orang</span>
                </div>
              </div>
            </div>

            {/* Pricing */}
            <Card className="bg-gradient-to-br from-[#D4AF37]/10 to-[#C9A227]/5 border-[#D4AF37]/30 mb-6">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#E5E5E5] mb-1">Harga per orang</p>
                    <p className="text-4xl font-bold text-[#D4AF37]">Rp {trip.price.toLocaleString('id-ID')}</p>
                    <p className="text-sm text-[#E5E5E5] mt-1">Minimal {trip.minPax} peserta</p>
                  </div>
                  <Calendar className="w-16 h-16 text-[#D4AF37]/30" />
                </div>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card className="bg-[#111111] border-[#D4AF37]/20 mb-6">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Itinerary</h3>
                <div className="space-y-3">
                  {trip.itinerary.map((item, index) => (
                    <div key={index} className="flex space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                        <span className="text-[#D4AF37] font-semibold text-sm">{index + 1}</span>
                      </div>
                      <p className="text-[#E5E5E5] pt-1">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Include & Exclude */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <Card className="bg-[#111111] border-[#D4AF37]/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Termasuk</h3>
                  <div className="space-y-2">
                    {trip.include.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-[#E5E5E5] text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-[#111111] border-[#D4AF37]/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Tidak Termasuk</h3>
                  <div className="space-y-2">
                    {trip.exclude.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-4 h-4 rounded-full border-2 border-red-500"></div>
                        <span className="text-[#E5E5E5] text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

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

export default TripDetail;