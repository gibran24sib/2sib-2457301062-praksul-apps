export default function Modal({ title, children }) {
  return (
    <div className="component-modal">
      <h3>{title}</h3>
      <p>{children}</p>
      <button>Tutup</button>
    </div>
  )
}
