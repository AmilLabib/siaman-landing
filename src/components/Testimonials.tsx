const testimonials = [
  {
    name: 'Bpk. Hendra Susanto',
    role: 'Ketua RT · Perumahan Griya Asri, Semarang',
    avatar: 'HS',
    color: 'bg-blue-600',
    text: 'Sebelum pakai Si Aman, kalau ada maling susah koordinasinya. Sekarang satu klik langsung semua warga tahu. Sudah 3 kali kejadian maling berhasil digagalkan karena respon cepat dari notifikasi Si Aman.',
    rating: 5,
  },
  {
    name: 'Ibu Ratna Dewi',
    role: 'Pemilik Unit · Cluster Harmoni, Bekasi',
    avatar: 'RD',
    color: 'bg-sky-600',
    text: 'Yang bikin saya tenang itu fitur CCTV real-time. Waktu saya lagi di kantor tapi anak di rumah, saya tetap bisa pantau situasi komplek. Speaker otomatisnya juga efektif banget buat bikin jera.',
    rating: 5,
  },
  {
    name: 'Pak Agus Wibowo',
    role: 'Kepala Satpam · Perumahan Bukit Indah, Tangerang',
    avatar: 'AW',
    color: 'bg-indigo-600',
    text: 'Koordinasi sama polisi jadi jauh lebih mudah. Dulu harus telepon, sekarang tinggal klik dari pos dan lokasi langsung terkirim ke pihak berwajib. Fitur maps-nya sangat membantu kami bergerak cepat.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-950 via-blue-800 to-blue-700 relative overflow-hidden">
      {/* bg decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-200 rounded-full text-sm font-semibold mb-4">
            Cerita Pengguna
          </span>
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Dipercaya Ratusan{' '}
            <span className="text-blue-300">Komplek Seluruh Indonesia</span>
          </h2>
          <p className="text-blue-200/70 text-lg max-w-xl mx-auto">
            Bukan janji — ini pengalaman nyata warga dan satpam yang sudah merasakan manfaat Si Aman.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-7 hover:bg-white/15 transition-all hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="#fbbf24" className="w-4 h-4">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-blue-100/90 text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 ${t.color} rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-blue-300/70 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof strip */}
        <div className="mt-14 flex flex-wrap justify-center gap-x-12 gap-y-6">
          {[
            { val: '500+', label: 'Komplek Terdaftar' },
            { val: '50.000+', label: 'Warga Aktif' },
            { val: '1.200+', label: 'Kejahatan Dicegah' },
            { val: '98%', label: 'Tingkat Kepuasan' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-white">{s.val}</p>
              <p className="text-blue-300/70 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
