import { useState, useEffect } from 'react'

export default function UseEffectDemo() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  // Effect 1: Fetch data saat komponen mount
  useEffect(() => {
    setLoading(true)
    // Simulasi fetch data dari API
    const timer = setTimeout(() => {
      setData({
        id: 1,
        title: 'Sample Data',
        description: 'Data ini didapat dari useEffect',
      })
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, []) // Dependency array kosong = hanya jalan saat mount

  // Effect 2: Log setiap kali count berubah
  useEffect(() => {
    console.log('Count berubah menjadi:', count)
    document.title = `Count: ${count}`

    return () => {
      document.title = 'Components'
    }
  }, [count]) // Dependency array berisi [count]

  // Effect 3: Timer
  useEffect(() => {
    let interval
    if (isRunning) {
      interval = setInterval(() => {
        setTime((t) => t + 1)
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning])

  return (
    <section className="use-effect-demo">
      <div className="demo-section">
        <h3>Fetch Data (Saat Mount)</h3>
        {loading ? (
          <div className="loading-box">Loading data...</div>
        ) : data ? (
          <div className="data-box">
            <h4>{data.title}</h4>
            <p>{data.description}</p>
            <small>Data berhasil dimuat</small>
          </div>
        ) : null}
      </div>

      <div className="demo-section">
        <h3>Count Logger</h3>
        <p className="count-display">{count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <p className="log-info">(Lihat console dan title browser)</p>
      </div>

      <div className="demo-section">
        <h3>Timer</h3>
        <div className="timer-box">
          <p className="timer-display">{time}s</p>
          <button onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? 'Stop' : 'Start'}
          </button>
          <button onClick={() => setTime(0)}>Reset</button>
        </div>
      </div>

      <div className="explanation">
        <h4>Penjelasan useEffect (5W+1H)</h4>
        <div className="explanation-grid">
          <div>
            <strong>What:</strong> useEffect mengeksekusi side effects: fetch data, update DOM, setup listeners
          </div>
          <div>
            <strong>Why:</strong> Diperlukan karena operasi asynchronous tidak boleh di render langsung
          </div>
          <div>
            <strong>Who:</strong> User yang melihat data yang dimuat, timer, dan perubahan title
          </div>
          <div>
            <strong>When:</strong> Dijalankan setelah render (Effect 1: sekali, Effect 2: setiap count berubah)
          </div>
          <div>
            <strong>Where:</strong> Pada halaman Hooks, section fetch data, logger, dan timer
          </div>
          <div>
            <strong>How:</strong> Dependency array mengontrol kapan effect jalan ([] = sekali, [dep] = setiap dep berubah)
          </div>
        </div>
      </div>
    </section>
  )
}
