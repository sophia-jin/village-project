export default function NavBar({ onBack }) {
  return (
    <div className="flex items-center justify-between px-4 py-4">
      <button onClick={onBack} className="w-8 h-8 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" style={{ imageRendering: 'pixelated' }}>
          <rect x="4" y="4" width="4" height="4" fill="#2C2C2C" />
          <rect x="4" y="8" width="4" height="4" fill="#2C2C2C" />
          <rect x="4" y="12" width="4" height="4" fill="#2C2C2C" />
          <rect x="8" y="8" width="4" height="4" fill="#2C2C2C" />
          <rect x="8" y="12" width="4" height="4" fill="#2C2C2C" />
          <rect x="12" y="8" width="8" height="8" fill="#2C2C2C" />
        </svg>
      </button>
      <button className="w-8 h-8 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" style={{ imageRendering: 'pixelated' }}>
          <rect x="2" y="4" width="20" height="3" fill="#F5A623" rx="1" />
          <rect x="2" y="9" width="16" height="10" fill="#F5A623" rx="1" />
          <rect x="4" y="11" width="4" height="2" fill="#FFD5A0" />
          <rect x="10" y="11" width="4" height="2" fill="#FFD5A0" />
        </svg>
      </button>
    </div>
  )
}
