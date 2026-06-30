import { useRef, useState } from 'react'

export default function UseRefDemo() {
  const inputRef = useRef(null)
  const videoRef = useRef(null)
  const [focusCount, setFocusCount] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleFocusInput = () => {
    inputRef.current?.focus()
    setFocusCount(focusCount + 1)
  }

  const handlePlayVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleGetInputValue = () => {
    if (inputRef.current) {
      alert(`Input value: ${inputRef.current.value}`)
    }
  }

  return (
    <section className="use-ref-demo">
      <div className="demo-section">
        <h3>Focus Input</h3>
        <p>Klik tombol untuk fokus ke input field</p>
        <input ref={inputRef} type="text" placeholder="Saya akan di-focus" />
        <button onClick={handleFocusInput}>Focus Input</button>
        <p className="ref-info">Kali di-focus: {focusCount}</p>
      </div>

      <div className="demo-section">
        <h3>Get Input Value (Direct Access)</h3>
        <input ref={inputRef} type="text" placeholder="Ketik sesuatu..." />
        <button onClick={handleGetInputValue}>Ambil Nilai Input</button>
      </div>

      <div className="demo-section">
        <h3>Video Control</h3>
        <video
          ref={videoRef}
          width="200"
          height="150"
          style={{ backgroundColor: '#000', borderRadius: '8px' }}
        >
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        </video>
        <button onClick={handlePlayVideo}>{isPlaying ? 'Pause' : 'Play'}</button>
      </div>

      <div className="explanation">
        <h4>Penjelasan useRef (5W+1H)</h4>
        <div className="explanation-grid">
          <div>
            <strong>What:</strong> useRef menyimpan referensi ke elemen DOM tanpa menyebabkan re-render
          </div>
          <div>
            <strong>Why:</strong> Diperlukan untuk akses langsung ke DOM seperti focus, play video, atau input value
          </div>
          <div>
            <strong>Who:</strong> User yang fokus ke input, melihat counter, dan mengontrol video
          </div>
          <div>
            <strong>When:</strong> useRef diakses saat user klik tombol (bukan saat render)
          </div>
          <div>
            <strong>Where:</strong> Pada section input focus, get value, dan video control
          </div>
          <div>
            <strong>How:</strong> useRef.current menyimpan elemen, memungkinkan imperative actions tanpa state
          </div>
        </div>
      </div>
    </section>
  )
}
