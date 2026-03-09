const HAIR_COLORS = [
  '#2C2C2C', '#5B3A29', '#D4A574', '#F5A623', '#E8E8E8',
  '#5B9BD5', '#9B59B6', '#E74C3C', '#2ECC71', '#FF69B4',
]

const HAIR_STYLES = [
  // Each style is an array of rects [x, y, w, h]
  [ // Style 0 - Short
    [10, 2, 12, 4], [8, 4, 2, 4], [22, 4, 2, 4],
  ],
  [ // Style 1 - Long
    [10, 2, 12, 4], [8, 4, 2, 10], [22, 4, 2, 10], [8, 2, 2, 2], [22, 2, 2, 2],
  ],
  [ // Style 2 - Spiky
    [10, 2, 12, 4], [10, 0, 4, 2], [16, 0, 4, 2], [22, 0, 2, 4],
  ],
  [ // Style 3 - Bangs
    [8, 2, 16, 6], [8, 4, 2, 4],
  ],
  [ // Style 4 - Bun
    [10, 2, 12, 4], [12, 0, 8, 2], [14, -2, 4, 2],
  ],
]

const FACES = [
  // Each face is [leftEye, rightEye, mouth] descriptors
  { eyes: 'round', mouth: 'smile' },
  { eyes: 'dot', mouth: 'open' },
  { eyes: 'happy', mouth: 'cat' },
  { eyes: 'wink', mouth: 'smile' },
  { eyes: 'round', mouth: 'grin' },
]

function renderEyes(type, x, y) {
  switch (type) {
    case 'dot':
      return (
        <>
          <rect x={x} y={y} width="2" height="2" fill="#2C2C2C" />
          <rect x={x + 8} y={y} width="2" height="2" fill="#2C2C2C" />
        </>
      )
    case 'happy':
      return (
        <>
          <rect x={x} y={y} width="3" height="1" fill="#2C2C2C" />
          <rect x={x - 1} y={y - 1} width="1" height="1" fill="#2C2C2C" />
          <rect x={x + 3} y={y - 1} width="1" height="1" fill="#2C2C2C" />
          <rect x={x + 8} y={y} width="3" height="1" fill="#2C2C2C" />
          <rect x={x + 7} y={y - 1} width="1" height="1" fill="#2C2C2C" />
          <rect x={x + 11} y={y - 1} width="1" height="1" fill="#2C2C2C" />
        </>
      )
    case 'wink':
      return (
        <>
          <rect x={x} y={y} width="3" height="3" fill="#2C2C2C" />
          <rect x={x + 1} y={y} width="1" height="1" fill="#FFFFFF" />
          <rect x={x + 8} y={y + 1} width="3" height="1" fill="#2C2C2C" />
        </>
      )
    default: // round
      return (
        <>
          <rect x={x} y={y} width="3" height="3" fill="#2C2C2C" />
          <rect x={x + 1} y={y} width="1" height="1" fill="#FFFFFF" />
          <rect x={x + 8} y={y} width="3" height="3" fill="#2C2C2C" />
          <rect x={x + 9} y={y} width="1" height="1" fill="#FFFFFF" />
        </>
      )
  }
}

function renderMouth(type, x, y) {
  switch (type) {
    case 'open':
      return (
        <>
          <rect x={x} y={y} width="4" height="2" fill="#2C2C2C" />
          <rect x={x + 1} y={y} width="2" height="1" fill="#FF6B6B" />
        </>
      )
    case 'cat':
      return (
        <>
          <rect x={x - 1} y={y} width="1" height="1" fill="#2C2C2C" />
          <rect x={x + 4} y={y} width="1" height="1" fill="#2C2C2C" />
          <rect x={x} y={y + 1} width="4" height="1" fill="#2C2C2C" />
        </>
      )
    case 'grin':
      return (
        <>
          <rect x={x} y={y} width="4" height="1" fill="#2C2C2C" />
          <rect x={x + 1} y={y + 1} width="2" height="1" fill="#2C2C2C" />
        </>
      )
    default: // smile
      return (
        <>
          <rect x={x} y={y} width="1" height="1" fill="#2C2C2C" />
          <rect x={x + 3} y={y} width="1" height="1" fill="#2C2C2C" />
          <rect x={x + 1} y={y + 1} width="2" height="1" fill="#2C2C2C" />
        </>
      )
  }
}

export default function PixelVillager({ hairStyle = 0, hairColor = 0, face = 0, size = 120 }) {
  const color = HAIR_COLORS[hairColor] || HAIR_COLORS[0]
  const style = HAIR_STYLES[hairStyle] || HAIR_STYLES[0]
  const faceType = FACES[face] || FACES[0]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Skin / Head */}
      <rect x="10" y="6" width="12" height="12" fill="#FFD5A0" />

      {/* Hair */}
      {style.map((rect, i) => (
        <rect key={i} x={rect[0]} y={rect[1]} width={rect[2]} height={rect[3]} fill={color} />
      ))}

      {/* Eyes */}
      {renderEyes(faceType.eyes, 11, 10)}

      {/* Nose */}
      <rect x="15" y="13" width="2" height="1" fill="#FFBB88" />

      {/* Mouth */}
      {renderMouth(faceType.mouth, 14, 15)}

      {/* Cheeks */}
      <rect x="9" y="13" width="2" height="2" fill="#FFB6C1" opacity="0.5" />
      <rect x="21" y="13" width="2" height="2" fill="#FFB6C1" opacity="0.5" />

      {/* Body */}
      <rect x="10" y="18" width="12" height="8" fill="#5B9BD5" />
      <rect x="8" y="20" width="2" height="4" fill="#5B9BD5" />
      <rect x="22" y="20" width="2" height="4" fill="#5B9BD5" />

      {/* Feet */}
      <rect x="10" y="26" width="4" height="2" fill="#4A4A4A" />
      <rect x="18" y="26" width="4" height="2" fill="#4A4A4A" />
    </svg>
  )
}

export { HAIR_COLORS, HAIR_STYLES, FACES }
