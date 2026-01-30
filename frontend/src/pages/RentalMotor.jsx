import React from 'react';
import { Link } from 'react-router-dom';
import { Bike } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { vehicles } from '../mock';

const RentalMotor = () => {
  const motorcycles = vehicles.filter(v => v.type === 'motor');

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B0B0B] via-[#111111] to-[#0B0B0B] border-b border-[#D4AF37]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <Bike className="w-10 h-10 text-[#D4AF37] mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">Rental Motor</h1>
          </div>
          <p className="text-[#E5E5E5] text-lg max-w-3xl">
            Jelajahi Banyuwangi dengan motor matic terbaik. Praktis, irit, dan nyaman untuk perjalanan Anda.
          </p>
        </div>
      </div>

      {/* Vehicle List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {motorcycles.map((vehicle) => (
            <Card key={vehicle.id} className="bg-[#111111] border-[#D4AF37]/20 overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-105 group">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-white">{vehicle.name}</h3>
                  <span className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1 rounded-full">{vehicle.category}</span>
                </div>
                <p className="text-[#E5E5E5] text-sm mb-4">{vehicle.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-[#D4AF37]">Rp {vehicle.pricePerDay.toLocaleString('id-ID')}</p>
                    <p className="text-xs text-[#E5E5E5]">per hari</p>
                  </div>
                  <Link to={`/kendaraan/${vehicle.id}`}>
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

export default RentalMotor;