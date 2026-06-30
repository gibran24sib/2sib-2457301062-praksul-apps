import UseStateDemo from '../components/UseStateDemo.jsx'
import UseEffectDemo from '../components/UseEffectDemo.jsx'
import UseRefDemo from '../components/UseRefDemo.jsx'

export default function Hooks() {
  return (
    <main className="content">
      <input className="search" type="search" placeholder="Search Here..." />

      <section className="page-heading">
        <h1>React Hooks</h1>
        <p className="breadcrumb">Dashboard / Hooks</p>
      </section>

      <section className="basic-component">
        <h2 className="section-title">Tujuan Pembelajaran</h2>
        <div className="hooks-intro">
          <p>
            Tugas ini bertujuan agar Anda mampu memahami dan menerapkan React Hooks yaitu{' '}
            <strong>useState</strong>, <strong>useEffect</strong>, dan <strong>useRef</strong>.
          </p>
          <p>
            Setiap hook ditampilkan dengan demonstrasi interaktif dan penjelasan lengkap 5W+1H (What,
            Why, Who, When, Where, How).
          </p>
        </div>
      </section>

      <section className="hooks-section">
        <div className="hook-container">
          <div className="hook-header" style={{ borderLeftColor: '#ff6b6b' }}>
            <h2 className="hook-title">A. useState</h2>
            <p className="hook-subtitle">Mengelola state lokal di dalam komponen</p>
          </div>
          <UseStateDemo />
        </div>
      </section>

      <section className="hooks-section">
        <div className="hook-container">
          <div className="hook-header" style={{ borderLeftColor: '#4ecdc4' }}>
            <h2 className="hook-title">B. useEffect</h2>
            <p className="hook-subtitle">Menjalankan side effects setelah render</p>
          </div>
          <UseEffectDemo />
        </div>
      </section>

      <section className="hooks-section">
        <div className="hook-container">
          <div className="hook-header" style={{ borderLeftColor: '#ffe66d' }}>
            <h2 className="hook-title">C. useRef</h2>
            <p className="hook-subtitle">Mengakses DOM element secara langsung</p>
          </div>
          <UseRefDemo />
        </div>
      </section>

      <section className="basic-component hooks-summary">
        <h2 className="section-title">Ringkasan React Hooks</h2>
        <div className="summary-grid">
          <div className="summary-card">
            <h3>useState</h3>
            <ul>
              <li>Menambah state ke functional component</li>
              <li>Memicu re-render saat state berubah</li>
              <li>Syntax: const [state, setState] = useState(initialValue)</li>
              <li>Contoh: counter, form input, todo list</li>
            </ul>
          </div>

          <div className="summary-card">
            <h3>useEffect</h3>
            <ul>
              <li>Menjalankan side effects (fetch, DOM update, listeners)</li>
              <li>Berjalan setelah render selesai</li>
              <li>Dependency array mengontrol kapan effect jalan</li>
              <li>Contoh: fetch data, update title, setup timer</li>
            </ul>
          </div>

          <div className="summary-card">
            <h3>useRef</h3>
            <ul>
              <li>Menyimpan referensi ke elemen DOM</li>
              <li>Tidak menyebabkan re-render saat berubah</li>
              <li>Akses via .current property</li>
              <li>Contoh: focus input, play video, stopwatch</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
