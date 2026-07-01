const reasons = [
  {
    icon: '⚡',
    title: 'Respons Instan',
    desc: 'Tidak ada lag, tidak ada proses panjang. Satu klik langsung aktif — dirancang untuk situasi darurat nyata.',
  },
  {
    icon: '🏘️',
    title: 'Untuk Semua Skala',
    desc: 'Cocok untuk perumahan kecil 20 unit hingga kompleks besar 2000+ unit. Sistem skalabel dan mudah dikonfigurasi.',
  },
  {
    icon: '🔒',
    title: 'Keamanan Berlapis',
    desc: 'Kode PIN + verifikasi wilayah mencegah penyalahgunaan. Data warga dienkripsi dan tidak dibagikan ke pihak ketiga.',
  },
  {
    icon: '☀️',
    title: 'Paket Solar Panel',
    desc: 'Tersedia paket bundling dengan panel surya untuk operasional speaker & CCTV yang mandiri energi — keberlanjutan jangka panjang.',
  },
  {
    icon: '🗺️',
    title: 'Navigasi Real-Time',
    desc: 'Integrasi maps memastikan satpam dan warga tiba di lokasi tanpa kebingungan, bahkan di malam hari.',
  },
  {
    icon: '🤖',
    title: 'AI Anomali Detection',
    desc: 'CCTV pintar yang tidak tidur — deteksi otomatis perilaku mencurigakan sebelum kejadian terjadi.',
  },
]

export default function WhySiAman() {
  return (
    <section id="keunggulan" className="py-24 bg-[#f0f6ff] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Kenapa Si Aman?
            </span>
            <h2 className="text-4xl font-extrabold text-blue-950 mb-6 leading-tight">
              Bukan Sekadar Aplikasi —<br />
              <span className="text-blue-600">Ekosistem Keamanan Lengkap</span>
            </h2>
            <p className="text-blue-700/70 text-lg leading-relaxed mb-8">
              Si Aman hadir sebagai solusi end-to-end: dari aplikasi mobile, speaker komplek, CCTV berbasis AI, hingga integrasi langsung dengan kepolisian. Satu platform, semua terlindungi.
            </p>

            {/* Comparison table */}
            <div className="rounded-2xl overflow-hidden border border-blue-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-blue-700 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Fitur</th>
                    <th className="text-center px-4 py-3 font-semibold">Cara Lama</th>
                    <th className="text-center px-4 py-3 font-semibold">Si Aman</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-blue-50">
                  {[
                    ['Notif ke warga', 'Manual (teriak/WA)', '✅ Otomatis'],
                    ['Speaker komplek', 'Tidak ada / manual', '✅ Terintegrasi'],
                    ['Koordinasi satpam', 'Telepon', '✅ Real-time maps'],
                    ['Lapor polisi', 'Datang ke kantor', '✅ 1 klik dari pos'],
                    ['Deteksi ancaman', 'Tidak ada', '✅ AI 24/7'],
                  ].map(([feat, lama, baru]) => (
                    <tr key={feat} className="hover:bg-blue-50/50">
                      <td className="px-4 py-3 font-medium text-blue-900">{feat}</td>
                      <td className="px-4 py-3 text-center text-red-400">{lama}</td>
                      <td className="px-4 py-3 text-center text-green-600 font-semibold">{baru}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right — reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="bg-white rounded-2xl p-5 border border-blue-100 hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="font-extrabold text-blue-900 mb-1.5 text-base">{r.title}</h3>
                <p className="text-sm text-blue-700/60 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
