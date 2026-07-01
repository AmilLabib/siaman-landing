import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    complex: '',
    units: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="kontak" className="py-24 bg-[#f0f6ff] relative overflow-hidden">
      <div className="absolute -bottom-40 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — info */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
              Hubungi Kami
            </span>
            <h2 className="text-4xl font-extrabold text-blue-950 mb-4 leading-tight">
              Siap Amankan Komplek Anda?{' '}
              <span className="text-blue-600">Mari Ngobrol</span>
            </h2>
            <p className="text-blue-700/70 text-lg leading-relaxed mb-10">
              Isi form di samping dan tim kami akan menghubungi Anda dalam 1x24 jam untuk demo gratis dan konsultasi tanpa tekanan.
            </p>

            {/* Contact info cards */}
            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  ),
                  label: 'Email',
                  value: 'halo@siaman.id',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  ),
                  label: 'WhatsApp',
                  value: '+62 811-2345-6789',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  ),
                  label: 'Kantor',
                  value: 'Jl. Pemuda No. 42, Semarang, Jawa Tengah',
                },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4 bg-white rounded-2xl p-4 border border-blue-100">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 flex-shrink-0">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs text-blue-500 font-semibold">{c.label}</p>
                    <p className="text-sm font-semibold text-blue-900">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-white rounded-3xl border border-blue-100 shadow-xl shadow-blue-100/30 p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth={2.5} className="w-10 h-10">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-blue-950 mb-2">Terima Kasih!</h3>
                <p className="text-blue-700/60">
                  Pesan Anda sudah kami terima. Tim Si Aman akan menghubungi Anda dalam 1x24 jam untuk demo gratis.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-extrabold text-blue-950 mb-6">
                  Jadwalkan Demo Gratis 🚀
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-blue-700 mb-1.5">Nama Lengkap *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Bpk. Ahmad Fauzi"
                      className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-blue-700 mb-1.5">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="email@contoh.com"
                      className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-blue-700 mb-1.5">No. WhatsApp *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+62 812..."
                      className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-blue-700 mb-1.5">Jumlah Unit *</label>
                    <select
                      name="units"
                      required
                      value={form.units}
                      onChange={handleChange}
                      className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                      <option value="">Pilih skala</option>
                      <option value="<50">Kurang dari 50 unit</option>
                      <option value="50-200">50 – 200 unit</option>
                      <option value="200-500">200 – 500 unit</option>
                      <option value=">500">Lebih dari 500 unit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-blue-700 mb-1.5">Nama Perumahan / Komplek *</label>
                  <input
                    type="text"
                    name="complex"
                    required
                    value={form.complex}
                    onChange={handleChange}
                    placeholder="Perumahan Griya Asri, Semarang"
                    className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-blue-700 mb-1.5">Pesan / Pertanyaan</label>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Ceritakan kebutuhan keamanan komplek Anda..."
                    className="w-full border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-900 placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-extrabold rounded-xl hover:bg-blue-700 transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-300/40 text-base"
                >
                  Kirim & Jadwalkan Demo Gratis →
                </button>

                <p className="text-xs text-center text-blue-400">
                  🔒 Data Anda aman. Kami tidak pernah menjual data ke pihak ketiga.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
