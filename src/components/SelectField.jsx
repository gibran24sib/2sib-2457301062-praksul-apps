export default function SelectField({ label, options }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <select>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}
