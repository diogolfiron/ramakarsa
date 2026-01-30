import React from 'react';
import { ShieldCheck, Award, Users, Clock, CheckCircle, Target } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { companyInfo } from '../mock';

const Tentang = () => {
  const stats = [
    { icon: Users, label: 'Pelanggan Puas', value: '1000+' },
    { icon: Car, label: 'Unit Kendaraan', value: '50+' },
    { icon: MapPin, label: 'Destinasi Wisata', value: '20+' },
    { icon: Award, label: 'Tahun Pengalaman', value: '5+' }
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B0B0B] via-[#111111] to-[#0B0B0B] border-b border-[#D4AF37]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Tentang Ramakarsa Trans</h1>
          <p className="text-[#E5E5E5] text-lg max-w-3xl mx-auto">
            {companyInfo.tagline}
          </p>
        </div>
      </div>

      {/* Company Description */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="aspect-video rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1729736839335-d27be0bef534?q=85" 
                alt="Ramakarsa Trans"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Siapa Kami?</h2>
            <p className="text-[#E5E5E5] text-lg leading-relaxed mb-6">
              {companyInfo.description}
            </p>
            <p className="text-[#E5E5E5] text-lg leading-relaxed mb-6">
              Berlokasi di Banyuwangi, kami melayani berbagai kebutuhan transportasi untuk wisatawan lokal maupun mancanegara. 
              Dengan armada yang selalu dirawat dan dikontrol secara berkala, kami memastikan setiap perjalanan Anda aman dan nyaman.
            </p>
            <div className="flex items-start space-x-3 mb-4">
              <Target className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Visi Kami</h3>
                <p className="text-[#E5E5E5]">
                  Menjadi penyedia layanan rental kendaraan dan wisata terpercaya di Banyuwangi dengan pelayanan terbaik.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Misi Kami</h3>
                <p className="text-[#E5E5E5]">
                  Memberikan pengalaman perjalanan yang tak terlupakan dengan kendaraan berkualitas, harga terjangkau, dan pelayanan profesional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#111111] border-y border-[#D4AF37]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
                  <p className="text-[#E5E5E5]">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Layanan Kami</h2>
          <p className="text-[#E5E5E5] text-lg max-w-2xl mx-auto">
            Kami menyediakan berbagai layanan untuk kebutuhan transportasi dan wisata Anda
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyInfo.services.map((service, index) => (
            <Card key={index} className="bg-[#111111] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300">
              <CardContent className="p-6 flex items-center space-x-4">
                <CheckCircle className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
                <p className="text-white font-medium">{service}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-[#111111] border-t border-[#D4AF37]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Mengapa Pilih Ramakarsa Trans?</h2>
            <p className="text-[#E5E5E5] text-lg max-w-2xl mx-auto">
              Komitmen kami adalah kepuasan dan keamanan Anda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyInfo.whyChooseUs.map((item, index) => {
              const iconMap = {
                DollarSign: Award,
                ShieldCheck: ShieldCheck,
                UserCheck: Users,
                MessageCircle: CheckCircle,
                Clock: Clock,
                Award: Award
              };
              const Icon = iconMap[item.icon] || Award;
              return (
                <Card key={index} className="bg-[#0B0B0B] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-6">
                    <div className="bg-[#D4AF37]/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-[#D4AF37]" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-[#E5E5E5]">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const Car = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
  </svg>
);

const MapPin = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export default Tentang;