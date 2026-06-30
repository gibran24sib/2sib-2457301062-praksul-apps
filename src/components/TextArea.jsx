export default function TextArea({ label, placeholder }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <textarea placeholder={placeholder}></textarea>
    </label>
  )
}
