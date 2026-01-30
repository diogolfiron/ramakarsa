import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent } from "../components/ui/card";
import { companyInfo, whatsappNumber } from "../mock";
import { useToast } from "../hooks/use-toast";

const Kontak = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const waMessage = `Halo Ramakarsa Trans,\n\nNama: ${formData.name}\nTelepon: ${formData.phone}\nEmail: ${formData.email}\nLayanan: ${formData.service}\nPesan: ${formData.message}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waMessage)}`,
      "_blank"
    );
    toast({
      title: "Mengarahkan ke WhatsApp",
      description:
        "Anda akan diarahkan ke WhatsApp untuk melanjutkan percakapan.",
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B0B0B] via-[#111111] to-[#0B0B0B] border-b border-[#D4AF37]/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hubungi Kami
          </h1>
          <p className="text-[#E5E5E5] text-lg max-w-3xl mx-auto">
            Kami siap membantu Anda. Hubungi kami untuk informasi lebih lanjut
            atau booking.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">
              Informasi Kontak
            </h2>

            <div className="space-y-6 mb-8">
              <Card className="bg-[#111111] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300">
                <CardContent className="p-6 flex items-start space-x-4">
                  <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Alamat</h3>
                    <p className="text-[#E5E5E5]">{companyInfo.address}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#111111] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300">
                <CardContent className="p-6 flex items-start space-x-4">
                  <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">
                      Telepon / WhatsApp
                    </h3>
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      className="text-[#D4AF37] hover:text-[#C9A227] transition-colors"
                    >
                      +6282234296557
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#111111] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300">
                <CardContent className="p-6 flex items-start space-x-4">
                  <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <a
                      href={`mailto:${companyInfo.email}`}
                      className="text-[#D4AF37] hover:text-[#C9A227] transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#111111] border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300">
                <CardContent className="p-6 flex items-start space-x-4">
                  <div className="bg-[#D4AF37]/10 p-3 rounded-lg">
                    <Clock className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">
                      Jam Operasional
                    </h3>
                    <p className="text-[#E5E5E5]">
                      {companyInfo.operationalHours}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick WhatsApp Button */}
            <Button
              size="lg"
              className="w-full bg-[#25D366] hover:bg-[#20BA59] text-white font-semibold py-6 transition-all duration-300 hover:scale-105"
              onClick={() =>
                window.open(
                  `https://wa.me/${whatsappNumber}?text=Halo%20Ramakarsa%20Trans`,
                  "_blank"
                )
              }
            >
              <MessageCircle className="mr-3 w-6 h-6" />
              Chat Langsung via WhatsApp
            </Button>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">Kirim Pesan</h2>
            <Card className="bg-[#111111] border-[#D4AF37]/20">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-white font-medium mb-2"
                    >
                      Nama Lengkap *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-[#0B0B0B] border-[#D4AF37]/20 text-white focus:border-[#D4AF37]"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-white font-medium mb-2"
                    >
                      Nomor Telepon *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-[#0B0B0B] border-[#D4AF37]/20 text-white focus:border-[#D4AF37]"
                      placeholder="6282234296557"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-white font-medium mb-2"
                    >
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-[#0B0B0B] border-[#D4AF37]/20 text-white focus:border-[#D4AF37]"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-white font-medium mb-2"
                    >
                      Layanan yang Diminati *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-[#0B0B0B] border border-[#D4AF37]/20 text-white rounded-lg px-3 py-2 focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="">Pilih layanan</option>
                      <option value="Rental Mobil">Rental Mobil</option>
                      <option value="Rental Motor">Rental Motor</option>
                      <option value="Open Trip">Open Trip Wisata</option>
                      <option value="Custom Trip">Custom Trip</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-white font-medium mb-2"
                    >
                      Pesan *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="bg-[#0B0B0B] border-[#D4AF37]/20 text-white focus:border-[#D4AF37]"
                      placeholder="Tuliskan pertanyaan atau kebutuhan Anda..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#D4AF37] text-[#0B0B0B] hover:bg-[#C9A227] font-semibold py-6 transition-all duration-300 hover:scale-105"
                  >
                    <Send className="mr-3 w-5 h-5" />
                    Kirim via WhatsApp
                  </Button>
                  <p className="text-[#E5E5E5] text-sm text-center">
                    Form ini akan mengarahkan Anda ke WhatsApp untuk melanjutkan
                    percakapan
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Lokasi Kami
          </h2>
          <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d492.3471759750229!2d114.35181538951888!3d-8.225922764806361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sid!2sid!4v1768997137628!5m2!1sid!2sid"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Ramakarsa Trans"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kontak;
