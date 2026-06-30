export default function InputField({ label, placeholder }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <input type="text" placeholder={placeholder} />
    </label>
  )
}
