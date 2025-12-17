'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText, Shield, AlertCircle, CheckCircle, Users } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function TermsAndConditions() {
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
              <Link href="/privacy" className="text-gray-700 hover:text-blue-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="text-blue-600 font-medium">Terms</Link>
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
              <FileText className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Syarat dan Ketentuan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">RALINE CELLULAR</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ketentuan penggunaan layanan dan produk yang disediakan oleh RALINE CELLULAR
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
                  <Shield className="h-6 w-6 text-blue-600 mr-3" />
                  Penerimaan Syarat dan Ketentuan
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Dengan mengakses dan menggunakan layanan RALINE CELLULAR, Anda setuju untuk terikat oleh 
                  Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, 
                  Anda tidak boleh menggunakan layanan kami.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Users className="h-6 w-6 text-blue-600 mr-3" />
                  Definisi
                </h2>
                <div className="space-y-3 text-gray-600">
                  <p><strong>"RALINE CELLULAR"</strong> merujuk pada bisnis yang berlokasi di Jl. Masjid Nurul Iman No.20A, Duri Kosambi, Jakarta Barat.</p>
                  <p><strong>"Layanan"</strong> mencakup semua produk dan jasa yang kami sediakan termasuk BRI LINK, voucher data internet, pulsa, kuota internet, transfer antar bank, tarik tunai, penjualan aksesoris handphone, sparepart, jual beli handphone, dan service handphone.</p>
                  <p><strong>"Pelanggan"</strong> merujuk pada individu atau entitas yang menggunakan layanan kami.</p>
                  <p><strong>"Produk"</strong> merujuk pada semua barang yang dijual termasuk handphone, aksesoris, dan sparepart.</p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                  Layanan yang Tersedia
                </h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Layanan Keuangan:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>BRI LINK - Layanan perbankan dan pembayaran</li>
                    <li>Transfer antar bank</li>
                    <li>Tarik tunai</li>
                    <li>Pembayaran tagihan</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-4">Layanan Telekomunikasi:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Penjualan pulsa semua operator</li>
                    <li>Voucher data internet</li>
                    <li>Kuota internet berbagai provider</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-4">Layanan Handphone:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Jual beli handphone baru dan bekas</li>
                    <li>Service handphone semua merk</li>
                    <li>Penjualan aksesoris handphone terlengkap</li>
                    <li>Penjualan sparepart handphone</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertCircle className="h-6 w-6 text-blue-600 mr-3" />
                  Kewajiban Pelanggan
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>Sebagai pelanggan, Anda setuju untuk:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Memberikan informasi yang akurat dan lengkap</li>
                    <li>Memenuhi syarat usia minimum 18 tahun untuk transaksi tertentu</li>
                    <li>Menunjukkan identitas yang valid (KTP/SIM) untuk transaksi besar</li>
                    <li>Mematuhi semua peraturan yang berlaku</li>
                    <li>Tidak menggunakan layanan untuk aktivitas ilegal</li>
                    <li>Melakukan pembayaran tepat waktu</li>
                    <li>Memeriksa kondisi produk sebelum pembelian</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Kebijakan Pembayaran</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Metode Pembayaran:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Tunai</li>
                    <li>Transfer bank</li>
                    <li>E-wallet (yang tersedia)</li>
                    <li>Debit/Kredit card (jika tersedia)</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-4">Ketentuan Pembayaran:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Pembayaran harus dilunasi saat transaksi</li>
                    <li>Harga yang tertera adalah harga final</li>
                    <li>Kami berhak menolak pembayaran jika dicurigai palsu</li>
                    <li>Biaya tambahan mungkin berlaku untuk layanan tertentu</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Kebijakan Pengembalian dan Garansi</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Pengembalian Produk:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Produk dapat dikembalikan dalam 24 jam jika ada cacat pabrik</li>
                    <li>Produk harus dalam kondisi lengkap dan tidak rusak</li>
                    <li>Segel garansi tidak boleh rusak</li>
                    <li>Struk pembelian asli harus disertakan</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-4">Garansi Service:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Garansi service 1-3 bulan tergantung jenis kerusakan</li>
                    <li>Garansi tidak berlaku untuk kerusakan akibat kesalahan pengguna</li>
                    <li>Garansi void jika segel rusak atau pernah dibuka tempat lain</li>
                  </ul>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Batasan Tanggung Jawab</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  RALINE CELLULAR tidak bertanggung jawab atas:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Kehilangan data selama proses service handphone</li>
                  <li>Keterlambatan layanan dari pihak ketiga (operator, bank)</li>
                  <li>Kerusakan akibat penggunaan yang tidak tepat</li>
                  <li>Kerugian tidak langsung atau konsekuensial</li>
                  <li>Gangguan layanan di luar kendali kami</li>
                </ul>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Privasi dan Keamanan Data</h2>
                <p className="text-gray-600 leading-relaxed">
                  Kami melindungi data pribadi Anda sesuai dengan Kebijakan Privasi kami. 
                  Dengan menggunakan layanan kami, Anda setuju dengan pengumpulan dan penggunaan data 
                  sebagaimana dijelaskan dalam Kebijakan Privasi.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Perubahan Layanan dan Harga</h2>
                <p className="text-gray-600 leading-relaxed">
                  Kami berhak mengubah layanan, harga, dan syarat ketentuan sewaktu-waktu dengan 
                  pemberitahuan terlebih dahulu. Perubahan akan berlaku efektif setelah diumumkan 
                  melalui website atau lokasi kami.
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Penyelesaian Sengketa</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Setiap sengketa yang timbul dari penggunaan layanan kami akan diselesaikan secara:
                </p>
                <ol className="list-decimal pl-6 space-y-2 text-gray-600">
                  <li>Musyawarah dan mufakat terlebih dahulu</li>
                  <li>Mediasi jika musyawarah tidak berhasil</li>
                  <li>Penyelesaian melalui pengadilan di wilayah Jakarta Barat</li>
                </ol>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Kontak Informasi</h2>
                <div className="bg-blue-50 rounded-lg p-6">
                  <p className="text-gray-600 mb-4">
                    Untuk pertanyaan atau informasi lebih lanjut mengenai Syarat dan Ketentuan ini, hubungi:
                  </p>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Nama:</strong> RALINE CELLULAR</p>
                    <p><strong>Alamat:</strong> Jl. Masjid Nurul Iman No.20A, RT.10/RW.2, Duri Kosambi, Kecamatan Cengkareng, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11750</p>
                    <p><strong>Telepon:</strong> +62 812-5899-9888</p>
                    <p><strong>Email:</strong> info@ralinecellular.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  Syarat dan Ketentuan ini berlaku efektif sejak 1 Januari 2024 dan terakhir diperbarui pada {new Date().toLocaleDateString('id-ID')}.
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