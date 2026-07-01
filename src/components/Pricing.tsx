import { useState } from 'react'

const plans = [
  {
    name: 'Basic',
    subtitle: 'Mulai Cerdas',
    price: { monthly: 299_000, yearly: 249_000 },
    unit: '/bulan/komplek',
    description: 'Untuk perumahan yang baru mulai digitalisasi keamanan.',
    color: 'border-blue-200',
    badge: null,
    features: [
      '✅ Aplikasi Si Aman (unlimited warga)',
      '✅ Tombol darurat 1 klik',
      '✅ Notifikasi push ke seluruh warga',
      '✅ Fitur personalisasi profil warga',
      '✅ Hubungi satpam via app',
      '✅ Service centre support',
      '❌ Integrasi speaker/toa',
      '❌ Pantau CCTV',
      '❌ AI Anomali Detection',
    ],
    cta: 'Mulai Basic',
    ctaStyle: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
  },
  {
    name: 'Pro',
    subtitle: 'Paling Populer',
    price: { monthly: 799_000, yearly: 649_000 },
    unit: '/bulan/komplek',
    description: 'Solusi lengkap untuk keamanan komplek modern.',
    color: 'border-blue-600',
    badge: '🔥 Terpopuler',
    features: [
      '✅ Semua fitur Basic',
      '✅ Integrasi speaker/toa komplek',
      '✅ Pantau CCTV komplek real-time',
      '✅ Maps terintegrasi (warga & satpam)',
      '✅ Fitur Lapor Polisi (PKD)',
      '✅ Verifikasi pos keamanan',
      '✅ Prioritas dukungan teknis',
      '❌ AI Anomali Detection',
      '❌ Hardware bundling',
    ],
    cta: 'Mulai Pro',
    ctaStyle: 'bg-blue-600 text-white hover:bg-blue-700',
  },
  {
    name: 'Enterprise',
    subtitle: 'Serba Ada',
    price: { monthly: null, yearly: null },
    unit: 'Harga custom',
    description: 'Bundling lengkap hardware + software untuk keamanan tertinggi.',
    color: 'border-indigo-300',
    badge: '⚡ Full Package',
    features: [
      '✅ Semua fitur Pro',
      '✅ AI Anomali Detection (CCTV pintar)',
      '✅ Paket hardware: Toa + CCTV',
      '✅ Opsi panel surya terintegrasi',
      '✅ Instalasi & konfigurasi on-site',
      '✅ Integrasi kepolisian terdekat',
      '✅ Dedicated account manager',
      '✅ SLA respons < 4 jam',
      '✅ Custom branding komplek',
    ],
    cta: 'Hubungi Kami',
    ctaStyle: 'bg-indigo-600 text-white hover:bg-indigo-700',
  },
]

function formatRupiah(n: number) {
  return 'Rp ' + n.toLocaleString('id-ID')
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="harga" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-80 bg-blue-50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            Paket & Harga
          </span>
          <h2 className="text-4xl font-extrabold text-blue-950 mb-4">
            Pilih Paket yang{' '}
            <span className="text-blue-600">Sesuai Komplek Anda</span>
          </h2>
          <p className="text-blue-700/60 text-lg max-w-xl mx-auto mb-8">
            Mulai dari aplikasi saja, hingga bundling hardware lengkap dengan panel surya.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 bg-blue-50 rounded-full p-1.5 border border-blue-100">
            <button
              onClick={() => setYearly(false)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                !yearly ? 'bg-white text-blue-700 shadow-md' : 'text-blue-500 hover:text-blue-700'
              }`}
            >
              Bulanan
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${
                yearly ? 'bg-white text-blue-700 shadow-md' : 'text-blue-500 hover:text-blue-700'
              }`}
            >
              Tahunan
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
                Hemat 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border-2 ${plan.color} p-7 bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                plan.badge === '🔥 Terpopuler' ? 'shadow-xl shadow-blue-200/50 scale-[1.02]' : ''
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
                    plan.badge.includes('Terpopuler') ? 'bg-blue-600' : 'bg-indigo-600'
                  }`}>
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">{plan.subtitle}</p>
                <h3 className="text-2xl font-extrabold text-blue-950 mb-2">{plan.name}</h3>
                <p className="text-sm text-blue-700/60 leading-relaxed">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6">
                {plan.price.monthly ? (
                  <>
                    <span className="text-4xl font-extrabold text-blue-900">
                      {formatRupiah(yearly ? plan.price.yearly! : plan.price.monthly)}
                    </span>
                    <span className="text-sm text-blue-500 ml-1">{plan.unit}</span>
                    {yearly && (
                      <p className="text-xs text-green-600 font-semibold mt-1">
                        Hemat {formatRupiah((plan.price.monthly - plan.price.yearly!) * 12)}/tahun
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-extrabold text-blue-900">Custom</span>
                    <p className="text-sm text-blue-500 mt-1">Sesuai kebutuhan komplek</p>
                  </>
                )}
              </div>

              {/* CTA */}
              <a
                href="#kontak"
                className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm mb-7 transition-all hover:-translate-y-0.5 ${plan.ctaStyle}`}
              >
                {plan.cta} →
              </a>

              {/* Features */}
              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className={`text-sm flex items-start gap-2 ${f.startsWith('❌') ? 'text-gray-400' : 'text-blue-800'}`}>
                    <span className="mt-0.5 flex-shrink-0">{f.slice(0, 2)}</span>
                    <span>{f.slice(3)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hardware add-on note */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-1">
              <h3 className="text-lg font-extrabold text-blue-900 mb-2">
                🛒 Bundling Hardware Tersedia
              </h3>
              <p className="text-sm text-blue-700/70 leading-relaxed">
                Tidak punya infrastruktur? Kami menyediakan paket lengkap: <strong>Toa/Speaker</strong> + <strong>CCTV</strong> + <strong>Panel Surya</strong> — instalasi profesional, garansi hardware, dan pemeliharaan berkala. Cocok untuk perumahan yang baru dibangun maupun renovasi keamanan.
              </p>
            </div>
            <a
              href="#kontak"
              className="px-7 py-3.5 bg-blue-700 text-white font-bold rounded-xl hover:bg-blue-800 transition-all whitespace-nowrap shadow-lg shadow-blue-300/30"
            >
              Minta Penawaran
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
