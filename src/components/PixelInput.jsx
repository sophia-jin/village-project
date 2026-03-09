export default function PixelInput({ placeholder, value, onChange, type = 'text' }) {
  return (
    <div className="pixel-card">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
