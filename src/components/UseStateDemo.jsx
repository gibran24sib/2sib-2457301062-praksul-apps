import { useState } from 'react'

export default function UseStateDemo() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [items, setItems] = useState([])

  const handleAddItem = () => {
    if (name.trim()) {
      setItems([...items, { id: Date.now(), text: name }])
      setName('')
    }
  }

  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <section className="use-state-demo">
      <div className="demo-section">
        <h3>Counter</h3>
        <div className="counter-box">
          <p className="counter-display">{count}</p>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setCount(count - 1)}>Decrement</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>

      <div className="demo-section">
        <h3>Todo List</h3>
        <div className="form-group">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan item..."
            onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
          />
          <button onClick={handleAddItem}>Tambah</button>
        </div>

        <ul className="item-list">
          {items.map((item) => (
            <li key={item.id} className="item-row">
              <span>{item.text}</span>
              <button onClick={() => handleDeleteItem(item.id)} className="btn-delete">
                Hapus
              </button>
            </li>
          ))}
        </ul>
        {items.length === 0 && <p className="empty-state">Tidak ada item</p>}
      </div>

      <div className="explanation">
        <h4>Penjelasan useState (5W+1H)</h4>
        <div className="explanation-grid">
          <div>
            <strong>What:</strong> useState digunakan untuk mengelola state lokal (count, name, items)
          </div>
          <div>
            <strong>Why:</strong> Diperlukan agar komponen dapat merespons perubahan data dan re-render
          </div>
          <div>
            <strong>Who:</strong> Pengguna yang berinteraksi dengan counter dan todo list
          </div>
          <div>
            <strong>When:</strong> State berubah saat user klik tombol atau input text
          </div>
          <div>
            <strong>Where:</strong> Digunakan di bagian counter, input field, dan todo list
          </div>
          <div>
            <strong>How:</strong> Setiap perubahan state trigger re-render komponen dengan data terbaru
          </div>
        </div>
      </div>
    </section>
  )
}
