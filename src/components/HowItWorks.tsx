const steps = [
  {
    number: '01',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    title: 'Tekan Tombol Darurat',
    desc: 'Satu klik pada tombol "LAPOR KEJADIAN" yang besar dan mudah ditemukan di halaman utama aplikasi.',
    color: 'from-blue-600 to-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    number: '02',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
      </svg>
    ),
    title: 'Masukkan Kode 4 Digit',
    desc: 'Verifikasi identitas dengan kode PIN pribadi untuk mencegah sinyal palsu dan memastikan keabsahan laporan.',
    color: 'from-blue-500 to-blue-400',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
  {
    number: '03',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
      </svg>
    ),
    title: 'Notifikasi Terkirim ke Semua Warga',
    desc: 'Seluruh penghuni komplek menerima push notification: "Rumah Bpk. X terdapat indikasi maling di Jl. Subroto No. 14".',
    color: 'from-blue-400 to-sky-400',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
  },
  {
    number: '04',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
      </svg>
    ),
    title: 'Speaker & Toa Komplek Aktif',
    desc: 'Sistem otomatis mengaktifkan speaker/toa dengan pengumuman suara — pelaku tahu seluruh komplek sudah waspada.',
    color: 'from-sky-500 to-indigo-500',
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
  },
  {
    number: '05',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /><circle cx="12" cy="9" r="2" fill="white" />
      </svg>
    ),
    title: 'Satpam & Polisi Diarahkan via Maps',
    desc: 'Satpam terdekat dan kepolisian mendapat sinyal lokasi real-time beserta navigasi langsung menuju titik kejadian.',
    color: 'from-indigo-500 to-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
  },
]

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="py-24 bg-[#f0f6ff] relative overflow-hidden">
      {/* subtle bg decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            Cara Kerja
          </span>
          <h2 className="text-4xl font-extrabold text-blue-950 mb-4">
            Dari Ancaman ke Respons —{' '}
            <span className="text-blue-600">Dalam Hitungan Detik</span>
          </h2>
          <p className="text-blue-700/60 text-lg max-w-2xl mx-auto">
            Sistem Si Aman dirancang semudah mungkin. Tidak perlu aplikasi rumit — cukup satu tombol dan semuanya berjalan otomatis.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center group">
                {/* Icon circle */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-lg mb-4 group-hover:-translate-y-1 transition-transform`}
                >
                  {step.icon}
                </div>

                {/* Number badge */}
                <span className="text-xs font-bold text-blue-400 mb-2 tracking-widest">{step.number}</span>

                {/* Card */}
                <div className={`${step.bg} border ${step.border} rounded-2xl p-4 w-full`}>
                  <h3 className="text-sm font-bold text-blue-900 mb-2 leading-snug">{step.title}</h3>
                  <p className="text-xs text-blue-700/70 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 bg-gradient-to-r from-blue-700 to-blue-500 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-300/30">
          <div className="text-white">
            <h3 className="text-xl font-extrabold mb-1">Lihat Demonya Langsung</h3>
            <p className="text-blue-100/80 text-sm">Kami siap demo langsung ke perumahan Anda, gratis dan tanpa komitmen.</p>
          </div>
          <a
            href="#kontak"
            className="px-8 py-3.5 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-all whitespace-nowrap shadow-lg"
          >
            Jadwalkan Demo →
          </a>
        </div>
      </div>
    </section>
  )
}
