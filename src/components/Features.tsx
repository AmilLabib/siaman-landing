const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    tag: 'Utama',
    title: 'Tombol Darurat 1 Klik',
    desc: 'Tombol besar "LAPOR KEJADIAN" langsung terlihat saat buka aplikasi. Diproteksi kode 4 digit agar tidak ada laporan palsu. Sinyal dikirim ke seluruh warga dalam hitungan detik.',
    highlight: true,
    color: 'blue',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
      </svg>
    ),
    tag: 'Notifikasi',
    title: 'Notifikasi Warga & Speaker Komplek',
    desc: 'Semua penghuni terdaftar mendapat notifikasi HP seketika. Sistem sekaligus mengaktifkan toa/speaker komplek dengan pengumuman suara otomatis — efek jera langsung terasa.',
    highlight: false,
    color: 'blue',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z" />
      </svg>
    ),
    tag: 'Pemantauan',
    title: 'Pantau CCTV Komplek',
    desc: 'Akses langsung rekaman CCTV seluruh area komplek dari HP. Semua warga bisa memantau situasi secara real-time saat kejadian berlangsung.',
    highlight: false,
    color: 'sky',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        <circle cx="12" cy="9" r="1.5" fill="white" />
      </svg>
    ),
    tag: 'Navigasi',
    title: 'Maps Terintegrasi',
    desc: 'Warga dan satpam mendapat panduan navigasi real-time ke lokasi kejadian. Satpam bisa berbagi posisi langsung ke kepolisian untuk koordinasi yang lebih cepat.',
    highlight: false,
    color: 'indigo',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
      </svg>
    ),
    tag: 'Keamanan Pro',
    title: 'Lapor Polisi (Khusus PKD)',
    desc: 'Fitur eksklusif untuk Pos Keamanan Desa/Komplek. Pos bisa melaporkan jenis kejahatan (maling, kerusuhan, dll) lengkap dengan sinyal lokasi langsung ke kepolisian terdekat.',
    highlight: false,
    color: 'blue',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2a10 10 0 100 20A10 10 0 0012 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
        <path d="M12 3c1.3 0 2.6.27 3.76.76L14.5 5H9.5L8.24 3.76C9.4 3.27 10.7 3 12 3zM5.5 7h13L20 9.5H4L5.5 7zm.5 4h12l-1.5 7H7.5L6 11z" />
      </svg>
    ),
    tag: 'AI',
    title: 'Anomali Detection AI',
    desc: 'CCTV berbasis AI mendeteksi perilaku mencurigakan: orang bertopeng, mondar-mandir, melompat pagar, dll. Sistem langsung mengirim alert otomatis tanpa menunggu laporan manual.',
    highlight: false,
    color: 'violet',
  },
]

const colorMap: Record<string, { bg: string; icon: string; tag: string; border: string }> = {
  blue: {
    bg: 'bg-blue-600',
    icon: 'text-blue-600',
    tag: 'bg-blue-100 text-blue-700',
    border: 'border-blue-200 hover:border-blue-400',
  },
  sky: {
    bg: 'bg-sky-500',
    icon: 'text-sky-600',
    tag: 'bg-sky-100 text-sky-700',
    border: 'border-sky-200 hover:border-sky-400',
  },
  indigo: {
    bg: 'bg-indigo-600',
    icon: 'text-indigo-600',
    tag: 'bg-indigo-100 text-indigo-700',
    border: 'border-indigo-200 hover:border-indigo-400',
  },
  violet: {
    bg: 'bg-violet-600',
    icon: 'text-violet-600',
    tag: 'bg-violet-100 text-violet-700',
    border: 'border-violet-200 hover:border-violet-400',
  },
}

export default function Features() {
  return (
    <section id="fitur" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            Fitur Lengkap
          </span>
          <h2 className="text-4xl font-extrabold text-blue-950 mb-4">
            Semua yang Dibutuhkan{' '}
            <span className="text-blue-600">Komplek Aman</span>
          </h2>
          <p className="text-blue-700/60 text-lg max-w-2xl mx-auto">
            Si Aman bukan sekadar tombol darurat. Ini ekosistem keamanan lengkap dari level warga hingga aparat.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const c = colorMap[f.color]
            if (f.highlight) {
              return (
                <div
                  key={f.title}
                  className="relative bg-gradient-to-br from-blue-700 to-blue-500 rounded-3xl p-8 text-white overflow-hidden col-span-1 md:col-span-2 lg:col-span-1 shadow-xl shadow-blue-300/30"
                >
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
                  <div className="relative z-10">
                    <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-4">
                      ⭐ {f.tag}
                    </span>
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                      <div className="text-white">{f.icon}</div>
                    </div>
                    <h3 className="text-xl font-extrabold mb-3">{f.title}</h3>
                    <p className="text-blue-100/80 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              )
            }

            return (
              <div
                key={f.title}
                className={`bg-white border ${c.border} rounded-3xl p-7 group hover:-translate-y-1 transition-all duration-200 hover:shadow-lg`}
              >
                <span className={`inline-block px-3 py-1 ${c.tag} rounded-full text-xs font-bold mb-4`}>
                  {f.tag}
                </span>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${c.tag.split(' ')[0]} ${c.icon}`}>
                  {f.icon}
                </div>
                <h3 className="text-base font-extrabold text-blue-950 mb-2">{f.title}</h3>
                <p className="text-sm text-blue-700/60 leading-relaxed">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
