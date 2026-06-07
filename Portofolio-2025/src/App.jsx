// App.jsx - File utama yang berisi SEMUA komponen website portofolio
// Dibuat untuk memenuhi syarat Ujian Praktik Akhir Semester ReactJS

import  { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import fotoProfil from './assets/jihad.jpg'

// =============================================
// DATA LOKAL - Semua data disimpan dalam array/object JavaScript
// Tidak menggunakan API eksternal atau fetch()
// =============================================

// Data skill - disimpan dalam array (sesuai syarat)
const dataSkill = [
  { id: 1, nama: 'HTML', icon: '🌐', level: 'Mahir', warna: '#e44d26' },
  { id: 2, nama: 'CSS', icon: '🎨', level: 'Mahir', warna: '#264de4' },
  { id: 3, nama: 'JavaScript', icon: '⚡', level: 'Menengah', warna: '#f7df1e' },
  { id: 4, nama: 'ReactJS', icon: '⚛️', level: 'Pemula', warna: '#61dafb' },
  { id: 5, nama: 'Git & GitHub', icon: '🐙', level: 'Pemula', warna: '#333333' },
  { id: 6, nama: 'Figma', icon: '🖌️', level: 'Pemula', warna: '#f24e1e' },
]

// Data project - disimpan dalam array of objects (sesuai syarat)
const dataProject = [
  {
    id: 1,
    nama: 'To Do List Hafalan Quran',
    deskripsi: 'Aplikasi pengingat dan pencatat hafalan Al-Quran yang membantu pengguna mengatur target hafalan harian. Dilengkapi fitur checklist, progres hafalan, dan status hafalan yang sudah diselesaikan.',
    teknologi: ['ReactJS', 'CSS'],
    emoji: '✅',
    link: ' https://jihad272800-ship-it.github.io/tugas-2026-SKL/'
  },
  {
    id: 2,
    nama: 'Daily Mood Tracker',
    deskripsi: 'Aplikasi pencatat mood harian yang membantu memantau kondisi emosional. Dilengkapi dengan laporan dan visualisasi perkembangan mood.',
    teknologi: ['HTML', 'CSS', 'JavaScript'],
    emoji: '🥳',
    link: 'https://dashboard-daily-mood-tracker.vercel.app/'
  },
  {
    id: 3,
    nama: 'Absensi Siswa',
    deskripsi: 'Sistem absensi digital untuk mencatat kehadiran siswa. Menampilkan rekap hadir, izin, dan alpa.',
    teknologi: ['ReactJS', 'CSS'],
    emoji: '📋',
    link: 'https://github.com/jihad272800-ship-it/tugas-skl-2.git'
  },
  {
    id: 4,
    nama: 'Pengumpulan Laptop',
    deskripsi: 'Website untuk mengumpulkan informasi tentang laptop yang dimiliki oleh siswa.',
    teknologi: ['ReactJS', 'Vite', 'CSS'],
    emoji: '🌟',
    link: 'https://github.com/jihad272800-ship-it/tugas-skl-3.git'
  },
]

// Data pendidikan - disimpan dalam array of objects
const dataPendidikan = [
  {
    id: 1,
    jenjang: 'SMA',
    namaSekolah: 'SMA IT HSI BOARDING SCHOOL',
    tahun: '2024 - Sekarang',
    deskripsi: 'Siswa kelas X1 di SMA IT HSI Boarding School. Aktif belajar teknologi dan pengembangan web serta mempelajari ilmu diyyah, bahasa arab & bahasa inggris dll .',
    emoji: '🎓',
  },
  {
    id: 1,
    jenjang: 'SMP',
    namaSekolah: 'SMP IDN TAHFIDZ BOARDING SCHOOL',
    tahun: '2021 - 2024',
    deskripsi: 'Alhamdulillah Lulus dengan nilai yg memuaskan, dan telah menyelesaikan hafalan 20 juz serta telah mempelajari ilmu diniyyah dengan baik dan juga telah mempelajari bahasa arab dengan baik.',
    emoji: '🎓',
  },
]

// =============================================
// KOMPONEN NAVBAR
// Navbar yang muncul di semua halaman
// =============================================
function Navbar() {
  // useLocation: untuk mengetahui halaman yang sedang aktif
  const location = useLocation()

  return (
    <nav className="navbar">
      {/* Logo / Brand */}
      <div className="navbar-brand">
        <span className="brand-icon">⚛️</span>
        <span className="brand-text">Jihad | Portofolio-2026</span>
      </div>

      {/* Menu navigasi menggunakan Link dari react-router-dom */}
      {/* Link tidak merefresh halaman (SPA) - berbeda dengan tag <a> biasa */}
      <ul className="navbar-menu">
        <li>
          <Link to="/" className={location.pathname === '/' ? 'nav-link aktif' : 'nav-link'}>
            🏠 Home
          </Link>
        </li>
        <li>
          <Link to="/about" className={location.pathname === '/about' ? 'nav-link aktif' : 'nav-link'}>
            👤 About
          </Link>
        </li>
        <li>
          <Link to="/project" className={location.pathname === '/project' ? 'nav-link aktif' : 'nav-link'}>
            💼 Project
          </Link>
        </li>
        <li>
          <Link to="/contact" className={location.pathname === '/contact' ? 'nav-link aktif' : 'nav-link'}>
            📧 Contact
          </Link>
        </li>
      </ul>
    </nav>
  )
}

// =============================================
// HALAMAN HOME
// Menampilkan: Hero, Skills, Education
// =============================================
function HalamanHome() {
  return (
    <div>
      {/* ---- HERO SECTION ---- */}
      <section className="hero-section">
        <div className="hero-konten">
          {/* Foto profil di kiri */}
          <div className="hero-foto-wrapper">
            <div className="hero-foto">
              <img src={fotoProfil} alt="Muhammad Jihad Rafiqi" className="foto-profil-img" />
            </div>
            <div className="foto-badge">Muhammad Jihad Rafiqi</div>
          </div>

          {/* Teks di kanan */}
          <div className="hero-teks">
            <p className="hero-sapaan">👋 Halo, Perkenalkan Saya</p>
            <h1 className="hero-nama">Muhammad Jihad Rafiqi</h1>
            <p className="hero-status">
              <span className="status-badge">🎓 Siswa Kelas X1</span>
              <span className="status-badge">🏫 SMA IT HSI BOARDING SCHOOL</span>
            </p>
            <p className="hero-deskripsi">
              Halo! Saya Muhammad Jihad Rafiqi, siswa kelas X1 di SMA IT HSI Boarding School.
              Saya punya semangat tinggi di bidang teknologi dan web development.
              Saat ini sedang mendalami ReactJS dan terus berkembang untuk menjadi
              developer yang handal. 🚀
            </p>
            {/* Tombol menggunakan Link untuk navigasi SPA */}
            <div className="hero-tombol">
              <Link to="/project" className="tombol-utama">Lihat Project Saya</Link>
              <Link to="/contact" className="tombol-sekunder">Hubungi Saya</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---- SKILLS SECTION ---- */}
      <section className="section-container">
        <div className="section-judul">
          <h2>⚡ My Skills</h2>
          <p>Teknologi yang sudah saya pelajari</p>
        </div>

        {/* Menggunakan .map() untuk menampilkan data skill dari array */}
        <div className="skill-grid">
          {dataSkill.map((skill) => (
            // key wajib ada saat menggunakan .map() di React
            <div key={skill.id} className="skill-card">
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-nama">{skill.nama}</h3>
              <span className="skill-level">{skill.level}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---- EDUCATION SECTION ---- */}
      <section className="section-container section-abu">
        <div className="section-judul">
          <h2>🎓 Education</h2>
          <p>Riwayat pendidikan saya</p>
        </div>

        {/* Menggunakan .map() untuk menampilkan data pendidikan */}
        <div className="pendidikan-grid">
          {dataPendidikan.map((edu) => (
            <div key={edu.id} className="pendidikan-card">
              <div className="pendidikan-emoji">{edu.emoji}</div>
              <div className="pendidikan-info">
                <span className="pendidikan-jenjang">{edu.jenjang}</span>
                <h3 className="pendidikan-nama">{edu.namaSekolah}</h3>
                <p className="pendidikan-tahun">📅 {edu.tahun}</p>
                <p className="pendidikan-deskripsi">{edu.deskripsi}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// =============================================
// HALAMAN ABOUT
// Menampilkan informasi tentang diri sendiri
// =============================================
function HalamanAbout() {
  return (
    <div>
      <section className="section-container">
        <div className="section-judul">
          <h2>👤 About Me</h2>
          <p>Kenalan lebih dekat dengan saya</p>
        </div>

        <div className="about-konten">
          {/* Foto di about */}
          <div className="about-foto">
            <img src={fotoProfil} alt="Muhammad Jihad Rafiqi" className="foto-profil-img besar" />
          </div>

          {/* Teks about */}
          <div className="about-teks">
            <h3>Halo! Saya Muhammad Jihad Rafiqi 👋</h3>
            <p>
              Saya adalah siswa kelas X1 di SMA IT HSI Boarding School.
              Punya ketertarikan besar di dunia teknologi dan selalu penasaran
              bagaimana sebuah website bisa dibangun dari nol.
            </p>
            <p>
              Perjalanan belajar saya dimulai dari HTML dan CSS, lalu berkembang
              ke JavaScript, dan sekarang sedang mendalami ReactJS. Setiap hari
              adalah kesempatan baru untuk belajar dan tumbuh.
            </p>
            <p>
              Saya percaya bahwa konsistensi adalah kunci. Portofolio ini adalah
              cerminan dari dedikasi dan semangat saya dalam dunia pemrograman.
              Mari berkolaborasi dan ciptakan sesuatu yang bermakna! 💪
            </p>

            {/* Info singkat dalam card kecil */}
            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-label">🏫 Sekolah</span>
                <span className="info-nilai">SMA IT HSI BOARDING SCHOOL</span>
              </div>
              <div className="info-item">
                <span className="info-label">📚 Kelas</span>
                <span className="info-nilai">X1</span>
              </div>
              <div className="info-item">
                <span className="info-label">🎯 Tujuan</span>
                <span className="info-nilai"> Menjadi yg lebih baik </span>
              </div>
              <div className="info-item">
                <span className="info-label">❤️ Hobi</span>
                <span className="info-nilai">Futsal DLL</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// =============================================
// HALAMAN PROJECT
// Menampilkan daftar project yang sudah dibuat
// =============================================
function HalamanProject() {
  return (
    <div>
      <section className="section-container">
        <div className="section-judul">
          <h2>💼 My Projects</h2>
          <p>Beberapa project yang sudah saya buat</p>
        </div>

        {/* Menggunakan .map() untuk menampilkan data project dari array of objects */}
        <div className="project-grid">
          {dataProject.map((project) => (
         <div key={project.id} className="project-card">
          <div className="project-emoji">{project.emoji}</div>

          <div className="project-info">
            <h3 className="project-nama">{project.nama}</h3>
             <p className="project-deskripsi">{project.deskripsi}</p>

                <div className="project-teknologi">
                 {project.teknologi.map((tek, index) => (
                 <span key={index} className="tag-teknologi">
                 {tek}
                </span>
                  ))}
                  </div>

                  <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  >
                   🚀 Lihat Website
                 </a>
             </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// =============================================
// HALAMAN CONTACT
// Form kontak dengan useState dan localStorage
// =============================================
function HalamanContact() {
  // useState: menyimpan data form (nama, email, pesan)
  // Nilai awal diambil dari localStorage agar tidak hilang saat refresh
  const [formData, setFormData] = useState({
    nama: localStorage.getItem('contact_nama') || '',
    email: localStorage.getItem('contact_email') || '',
    pesan: localStorage.getItem('contact_pesan') || '',
  })

  // State untuk menampilkan pesan sukses setelah submit
  const [pesanSukses, setPesanSukses] = useState(false)

  // Fungsi yang dijalankan setiap kali input berubah
  // Menyimpan data ke localStorage agar tidak hilang saat refresh
  function handleChange(event) {
    // Ambil nama input dan nilai barunya
    const namaInput = event.target.name
    const nilaiInput = event.target.value

    // Update state formData
    setFormData({
      ...formData,          // salin semua data lama
      [namaInput]: nilaiInput  // ganti hanya yang berubah
    })

    // Simpan ke localStorage
    localStorage.setItem('contact_' + namaInput, nilaiInput)
  }

  // Fungsi yang dijalankan saat form disubmit
  function handleSubmit(event) {
    event.preventDefault()  // cegah halaman reload

    // Tampilkan pesan sukses
    setPesanSukses(true)

    // Sembunyikan pesan sukses setelah 3 detik
    setTimeout(() => {
      setPesanSukses(false)
    }, 3000)
  }

  return (
    <div>
      <section className="section-container">
        <div className="section-judul">
          <h2>📧 Contact Me</h2>
          <p>Hubungi saya untuk kolaborasi atau pertanyaan</p>
        </div>

        <div className="contact-wrapper">
          {/* Info kontak di kiri */}
          <div className="contact-info">
            <h3>Mari Terhubung! 🤝</h3>
            <p>
              Saya terbuka untuk kolaborasi project, diskusi teknologi,
              atau sekedar ngobrol tentang web development.
            </p>

            <div className="kontak-item">
              <span>📧</span>
              <span>jihad272800@gmail.com</span>
            </div>
            <div className="kontak-item">
              <span>📱</span>
              <span>+62 851-3753-4313</span>
            </div>
            <div className="kontak-item">
              <span>📍</span>
              <span>Jakarta timur, Indonesia </span>
            </div>
            <div className="kontak-item">
              <span>🐙</span>
              <span>github.com/jihad272800-ship-it </span>
            </div>
          </div>

          {/* Form kontak di kanan */}
          <div className="contact-form-wrapper">
            {/* Tampilkan pesan sukses jika berhasil submit */}
            {pesanSukses && (
              <div className="pesan-sukses">
                ✅ Pesan berhasil dikirim! Terima kasih, saya akan segera membalas.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              {/* Input Nama */}
              <div className="form-group">
                <label htmlFor="nama">Nama Lengkap *</label>
                <input
                  type="text"
                  id="nama"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap kamu"
                  required
                />
              </div>

              {/* Input Email */}
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contoh@email.com"
                  required
                />
              </div>

              {/* Input Pesan */}
              <div className="form-group">
                <label htmlFor="pesan">Pesan *</label>
                <textarea
                  id="pesan"
                  name="pesan"
                  value={formData.pesan}
                  onChange={handleChange}
                  placeholder="Tulis pesanmu di sini..."
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="tombol-submit">
                📨 Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

// =============================================
// KOMPONEN FOOTER
// Footer sederhana yang muncul di semua halaman
// =============================================
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-konten">
        <p className="footer-nama">⚛️ Muhammad Jihad Rafiqi</p>
        <p className="footer-teks">Siswa Kelas X1 · SMA IT HSI BOARDING SCHOOL</p>
        <p className="footer-copyright">
          © 2026 · Dibuat dengan ❤️ menggunakan ReactJS + Vite
        </p>
      </div>
    </footer>
  )
}

// =============================================
// KOMPONEN APP (UTAMA)
// Mengatur routing dan layout keseluruhan
// =============================================
function App() {
  return (
    <div className="app-wrapper">
      {/* Navbar selalu tampil di semua halaman */}
      <Navbar />

      {/* Area konten utama */}
      <main className="main-konten">
        {/* Routes: menentukan komponen mana yang ditampilkan berdasarkan URL */}
        <Routes>
          {/* Route "/" = halaman home */}
          <Route path="/" element={<HalamanHome />} />

          {/* Route "/about" = halaman about */}
          <Route path="/about" element={<HalamanAbout />} />

          {/* Route "/project" = halaman project */}
          <Route path="/project" element={<HalamanProject />} />

          {/* Route "/contact" = halaman contact */}
          <Route path="/contact" element={<HalamanContact />} />
        </Routes>
      </main>

      {/* Footer selalu tampil di semua halaman */}
      <Footer />
    </div>
  )
}

// Export App sebagai default agar bisa diimport di main.jsx
export default App