'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function PrivacyPolicy() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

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
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">Beranda</Link>
              <Link href="/privacy" className="text-blue-600 font-medium">Privacy</Link>
              <Link href="/terms" className="text-gray-700 hover:text-blue-600 transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Kebijakan Privasi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">RALINE CELLULAR</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <div className="prose prose-lg max-w-none">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Eye className="h-6 w-6 text-blue-600 mr-3" />
                  Pendahuluan
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Selamat datang di RALINE CELLULAR. Kami menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. 
                  Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda 
                  ketika menggunakan layanan kami, termasuk BRI LINK, voucher data internet, pulsa, kuota internet, transfer antar bank, 
                  tarik tunai, penjualan aksesoris handphone, sparepart, jual beli handphone, dan service handphone.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Database className="h-6 w-6 text-blue-600 mr-3" />
                  Data yang Kami Kumpulkan
                </h2>
                <div className="space-y-4 text-gray-600">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Informasi Pribadi:</h3>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Nama lengkap</li>
                      <li>Nomor telepon</li>
                      <li>Alamat email</li>
                      <li>Alamat lengkap</li>
                      <li>Informasi identifikasi (KTP/SIM untuk transaksi tertentu)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Informasi Transaksi:</h3>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Riwayat pembelian pulsa dan data</li>
                      <li>Informasi pembayaran</li>
                      <li>Riwayat service handphone</li>
                      <li>Informasi perangkat yang diservice</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Informasi Teknis:</h3>
                    <ul className="list-disc pl-6 space-y-1">
                      <li>Alamat IP</li>
                      <li>Jenis perangkat</li>
                      <li>Informasi browser</li>
                      <li>Data lokasi (dengan persetujuan Anda)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Lock className="h-6 w-6 text-blue-600 mr-3" />
                  Penggunaan Data
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>Kami menggunakan data pribadi Anda untuk:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Memproses transaksi pembelian pulsa, data internet, dan layanan lainnya</li>
                    <li>Menyediakan layanan perbankan melalui BRI LINK</li>
                    <li>Mengelola service handphone dan garansi</li>
                    <li>Mengirimkan konfirmasi transaksi dan notifikasi penting</li>
                    <li>Memberikan layanan pelanggan dan dukungan teknis</li>
                    <li>Meningkatkan kualitas layanan kami</li>
                    <li>Memenuhi kewajiban hukum dan peraturan yang berlaku</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <UserCheck className="h-6 w-6 text-blue-600 mr-3" />
                  Perlindungan Data
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>Kami melindungi data pribadi Anda dengan:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Enkripsi data sensitif</li>
                    <li>Akses terbatas untuk data pribadi</li>
                    <li>Keamanan fisik dan digital lokasi penyimpanan data</li>
                    <li>Pemantauan keamanan berkelanjutan</li>
                    <li>Kebijakan retensi data yang jelas</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Berbagi Data dengan Pihak Ketiga</h2>
                <p className="text-gray-600 leading-relaxed">
                  Kami tidak menjual atau menyewakan data pribadi Anda kepada pihak ketiga. Kami hanya akan berbagi data dalam 
                  keadaan berikut:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-600">
                  <li>Dengan persetujuan eksplisit dari Anda</li>
                  <li>Untuk memproses transaksi (misalnya dengan operator seluler atau bank)</li>
                  <li>Untuk memenuhi kewajiban hukum</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan kami atau pelanggan lain</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hak Anda</h2>
                <p className="text-gray-600 leading-relaxed">
                  Anda memiliki hak untuk:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-600">
                  <li>Mengakses data pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbaiki data yang tidak akurat</li>
                  <li>Menghapus data pribadi Anda (dengan batasan tertentu)</li>
                  <li>Menolak pemrosesan data pribadi Anda</li>
                  <li>Meminta salinan data pribadi Anda</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Kebijakan Retensi Data</h2>
                <p className="text-gray-600 leading-relaxed">
                  Kami menyimpan data pribadi Anda hanya selama diperlukan untuk tujuan yang dikumpulkan, 
                  atau sesuai dengan persyaratan hukum yang berlaku. Data transaksi biasanya disimpan 
                  selama 5 tahun untuk keperluan akuntansi dan kepatuhan.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Kebijakan</h2>
                <p className="text-gray-600 leading-relaxed">
                  Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan diberitahukan 
                  melalui website atau email Anda. Penggunaan layanan kami setelah perubahan berarti Anda 
                  menerima kebijakan yang diperbarui.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
                <div className="bg-blue-50 rounded-lg p-6">
                  <p className="text-gray-600 mb-4">
                    Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak Anda, 
                    silakan hubungi kami:
                  </p>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Email:</strong> privacy@ralinecellular.com</p>
                    <p><strong>Telepon:</strong> +62 812-5899-9888</p>
                    <p><strong>Alamat:</strong> Jl. Masjid Nurul Iman No.20A, RT.10/RW.2, Duri Kosambi, Kecamatan Cengkareng, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11750</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  Kebijakan Privasi ini berlaku efektif sejak 1 Januari 2024 dan terakhir diperbarui pada {new Date().toLocaleDateString('id-ID')}.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="text-center mt-8">
            <Link href="/">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}