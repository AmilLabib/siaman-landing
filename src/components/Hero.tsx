export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600">
      {/* Background decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-60 -left-40 w-[700px] h-[700px] bg-blue-400/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-3xl" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left — Copy */}
        <div className="text-white space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 text-sm font-medium text-blue-200">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-ping-slow inline-block" />
            Platform Keamanan Komplek #1 Indonesia
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Satu Klik,{' '}
            <span className="text-blue-300">Seluruh Komplek</span>{' '}
            Siap Sigap
          </h1>

          <p className="text-lg text-blue-100/80 leading-relaxed max-w-xl">
            <strong className="text-white">Si Aman</strong> menghubungkan warga, satpam, dan aparat keamanan dalam satu sistem digital terintegrasi. Laporkan ancaman seketika, aktifkan speaker komplek, dan pantau CCTV — langsung dari genggaman.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#kontak"
              className="px-8 py-4 bg-white text-blue-700 font-bold rounded-2xl text-base hover:bg-blue-50 transition-all shadow-2xl shadow-blue-900/40 hover:-translate-y-1"
            >
              Mulai Gratis 14 Hari
            </a>
            <a
              href="#cara-kerja"
              className="px-8 py-4 bg-blue-500/20 border border-blue-400/40 text-white font-bold rounded-2xl text-base hover:bg-blue-500/30 transition-all backdrop-blur-sm hover:-translate-y-1"
            >
              Lihat Cara Kerja →
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-4 border-t border-white/10">
            {[
              { val: '1 Klik', label: 'Aktifkan Darurat' },
              { val: '< 10 dtk', label: 'Notifikasi Terkirim' },
              { val: '24/7', label: 'Pemantauan Aktif' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-white">{s.val}</p>
                <p className="text-sm text-blue-200/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — App Mockup */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative animate-float">
            {/* Phone frame */}
            <div className="w-72 bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/60 overflow-hidden border-4 border-white/20">
              {/* Status bar */}
              <div className="bg-blue-700 px-6 pt-4 pb-3 flex justify-between items-center">
                <span className="text-white text-xs font-semibold">09:41</span>
                <div className="w-20 h-5 bg-black rounded-full" />
                <div className="flex gap-1">
                  <div className="w-4 h-2.5 bg-white/80 rounded-sm" />
                  <div className="w-1 h-2.5 bg-white/40 rounded-sm" />
                </div>
              </div>

              {/* App header */}
              <div className="bg-blue-700 px-6 pb-5">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                    </svg>
                  </div>
                  <span className="text-white font-extrabold text-lg">Si Aman</span>
                </div>
                <p className="text-blue-200 text-xs">Selamat datang, Bpk. Ahmad 👋</p>
              </div>

              {/* Main SOS button area */}
              <div className="bg-gradient-to-b from-blue-50 to-white px-6 py-8 flex flex-col items-center gap-6">
                {/* Big SOS ring */}
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-44 h-44 bg-blue-100 rounded-full animate-ping-slow opacity-60" />
                  <div className="absolute w-36 h-36 bg-blue-200/60 rounded-full" />
                  <button className="relative z-10 w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full shadow-xl shadow-blue-400/50 flex flex-col items-center justify-center gap-1 border-4 border-white active:scale-95 transition-transform cursor-pointer">
                    <svg viewBox="0 0 24 24" fill="white" className="w-8 h-8">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <span className="text-white font-extrabold text-sm leading-none">LAPOR</span>
                    <span className="text-white font-extrabold text-sm leading-none">KEJADIAN</span>
                  </button>
                </div>

                <p className="text-center text-blue-700/60 text-xs font-medium px-4">
                  Tekan tombol, lalu masukkan kode 4 digit untuk mengirim sinyal darurat
                </p>

                {/* Feature grid */}
                <div className="w-full grid grid-cols-2 gap-2 mt-2">
                  {[
                    { icon: '📹', label: 'Pantau CCTV' },
                    { icon: '🚔', label: 'Lapor Polisi' },
                    { icon: '🛡️', label: 'Hubungi Satpam' },
                    { icon: '🗺️', label: 'Lihat Peta' },
                  ].map((f) => (
                    <div
                      key={f.label}
                      className="bg-blue-50 rounded-xl p-3 flex flex-col items-center gap-1 border border-blue-100"
                    >
                      <span className="text-xl">{f.icon}</span>
                      <span className="text-blue-800 text-xs font-semibold text-center leading-tight">{f.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating notification badge */}
            <div className="absolute -right-8 top-20 bg-white rounded-2xl shadow-xl p-3 w-52 border border-blue-100 animate-slide-up">
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800 leading-tight">Sinyal Darurat Aktif</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-tight">Rumah Bpk. Ahmad · Jl. Subroto No. 14</p>
                  <p className="text-xs text-red-500 font-semibold mt-1">2 detik lalu</p>
                </div>
              </div>
            </div>

            {/* Floating speaker badge */}
            <div className="absolute -left-10 bottom-28 bg-white rounded-2xl shadow-xl p-3 w-44 border border-blue-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Speaker Aktif</p>
                  <p className="text-xs text-gray-400">Toa komplek menyala</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1200 0 960 80 720 40C480 0 240 80 0 40V80Z" fill="#f0f6ff" />
        </svg>
      </div>
    </section>
  )
}
