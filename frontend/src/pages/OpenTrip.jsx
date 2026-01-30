import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { openTrips } from '../mock';

const OpenTrip = () => {
  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B0B0B] via-[#111111] to-[#0B0B0B] border-b border-[#D4AF37]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <MapPin className="w-10 h-10 text-[#D4AF37] mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Open Trip Wisata</h1>
          </div>
          <p className="text-[#E5E5E5] text-lg max-w-3xl">
            Jelajahi keindahan Banyuwangi dengan paket wisata terbaik. Dari Kawah Ijen hingga pantai eksotis.
          </p>
        </div>
      </div>

      {/* Trip List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {openTrips.map((trip) => (
            <Card key={trip.id} className="bg-[#111111] border-[#D4AF37]/20 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-105 group">
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={trip.image} 
                  alt={trip.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[#0B0B0B]/80 backdrop-blur-sm px-3 py-1 rounded-full">
                  <p className="text-[#D4AF37] text-sm font-semibold">{trip.duration}</p>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{trip.name}</h3>
                <p className="text-[#E5E5E5] text-sm mb-4 line-clamp-2">{trip.highlights.join(' • ')}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-[#D4AF37]">Rp {trip.price.toLocaleString('id-ID')}</p>
                    <p className="text-xs text-[#E5E5E5]">per orang (min {trip.minPax} pax)</p>
                  </div>
                  <Link to={`/trip/${trip.id}`}>
                    <Button size="sm" className="bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227]">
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
  );
};

export default OpenTrip;