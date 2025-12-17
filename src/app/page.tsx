'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Phone, Smartphone, CreditCard, Wifi, BanknoteIcon, Settings, ShoppingBag, Wrench, MapPin, Mail, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const services = [
    {
      icon: <CreditCard className="h-8 w-8 text-blue-600" />,
      title: "BRI LINK",
      description: "Layanan perbankan dan pembayaran digital terpercaya"
    },
    {
      icon: <Wifi className="h-8 w-8 text-green-600" />,
      title: "Voucher Data Internet",
      description: "Berbagai pilihan paket data murah dan cepat"
    },
    {
      icon: <Phone className="h-8 w-8 text-purple-600" />,
      title: "Pulsa & Kuota Internet",
      description: "Isi ulang pulsa dan kuota semua operator"
    },
    {
      icon: <BanknoteIcon className="h-8 w-8 text-orange-600" />,
      title: "Transfer & Tarik Tunai",
      description: "Layanan transfer antar bank dan tarik tunai"
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-pink-600" />,
      title: "Aksesoris Handphone",
      description: "Aksesoris HP terlengkap dan berkualitas"
    },
    {
      icon: <Smartphone className="h-8 w-8 text-indigo-600" />,
      title: "Jual Beli Handphone",
      description: "Beli dan tukar tambah HP dengan harga terbaik"
    },
    {
      icon: <Settings className="h-8 w-8 text-red-600" />,
      title: "Service Handphone",
      description: "Perbaikan semua jenis kerusakan handphone"
    },
    {
      icon: <Wrench className="h-8 w-8 text-teal-600" />,
      title: "Sparepart Handphone",
      description: "Sparepart original untuk semua merk HP"
    }
  ]

  const features = [
    "Harga bersaing",
    "Pelayanan ramah",
    "Produk original",
    "Garansi resmi",
    "Layanan cepat",
    "Teknisi profesional"
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="RALINE CELLULAR" className="h-10 w-10 rounded-lg" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                RALINE CELLULAR
              </h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Beranda</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Layanan</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Kontak</a>
              <a href="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-blue-600 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Solusi Lengkap
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Digital Anda
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                RALINE CELLULAR - Pusat layanan digital terpercaya untuk pulsa, data internet, perbankan, dan service handphone profesional.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Hubungi Kami
                </Button>
                <Button variant="outline" size="lg">
                  <MapPin className="mr-2 h-5 w-5" />
                  Kunjungi Toko
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img 
                  src="/logo.png" 
                  alt="RALINE CELLULAR" 
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-2xl blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-8 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-700">{feature}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Layanan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Berbagai layanan digital untuk memenuhi kebutuhan teknologi Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-4xl font-bold mb-6">
              Butuh Solusi Digital Cepat?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Hubungi kami sekarang untuk layanan terbaik dan harga kompetitif
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                <Phone className="mr-2 h-5 w-5" />
                +62 812-5899-9888
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Mail className="mr-2 h-5 w-5" />
                Kirim Email
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600">
              Kunjungi toko kami atau hubungi untuk informasi lebih lanjut
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 h-full">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                    Informasi Kontak
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Alamat</h3>
                      <p className="text-gray-600">
                        Jl. Masjid Nurul Iman No.20A, RT.10/RW.2, Duri Kosambi, Kecamatan Cengkareng, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11750
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Phone className="h-6 w-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Telepon</h3>
                      <p className="text-gray-600">+62 812-5899-9888</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="h-6 w-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <p className="text-gray-600">info@ralinecellular.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 h-full bg-gradient-to-br from-blue-50 to-purple-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                    Jam Operasional
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="font-medium text-gray-700">Senin - Minggu</span>
                    <span className="text-gray-600">08:00 - 22:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Hari Raya</span>
                    <span className="text-gray-600">Libur</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img src="/logo.png" alt="RALINE CELLULAR" className="h-10 w-10 rounded-lg" />
                <h3 className="text-2xl font-bold">RALINE CELLULAR</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Solusi lengkap untuk kebutuhan digital Anda. Pulsa, data internet, perbankan, dan service handphone profesional.
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                  <Phone className="h-4 w-4 mr-2" />
                  +62 812-5899-9888
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">BRI LINK</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pulsa & Data</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Service HP</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Aksesoris</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 RALINE CELLULAR. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}