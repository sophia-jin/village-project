import { useState } from 'react'
import NavBar from './NavBar'
import PixelVillager, { HAIR_COLORS, HAIR_STYLES, FACES } from './PixelVillager'

export default function CreateVillagerScreen({ data, onChange, onNext, onBack }) {
  const [hairStyle, setHairStyle] = useState(data.hairStyle || 0)
  const [hairColor, setHairColor] = useState(data.hairColor || 0)
  const [face, setFace] = useState(data.face || 0)

  const handleCreate = () => {
    onChange({ hairStyle, hairColor, face })
    onNext()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar onBack={onBack} />

      <div className="text-center mt-2 mb-4">
        <h2 className="font-pixel text-[11px] tracking-wide">CREATE YOUR VILLAGER!</h2>
      </div>

      {/* Villager preview */}
      <div className="flex justify-center mb-6">
        <div className="bg-white border-[3px] border-[#4A4A4A] rounded-lg p-4">
          <PixelVillager hairStyle={hairStyle} hairColor={hairColor} face={face} size={100} />
        </div>
      </div>

      {/* Customization options */}
      <div className="flex flex-col gap-5 px-10 overflow-y-auto flex-1">
        {/* Hair Style */}
        <div>
          <label className="font-pixel text-[9px] mb-2 block">HAIR STYLE</label>
          <div className="flex gap-2 flex-wrap">
            {HAIR_STYLES.map((_, i) => (
              <button
                key={i}
                className={`selection-item ${hairStyle === i ? 'selected' : ''}`}
                onClick={() => setHairStyle(i)}
              >
                <PixelVillager hairStyle={i} hairColor={hairColor} face={face} size={32} />
              </button>
            ))}
          </div>
        </div>

        {/* Hair Color */}
        <div>
          <label className="font-pixel text-[9px] mb-2 block">HAIR COLOR</label>
          <div className="flex gap-2 flex-wrap">
            {HAIR_COLORS.map((color, i) => (
              <button
                key={i}
                className={`color-swatch ${hairColor === i ? 'selected' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setHairColor(i)}
              />
            ))}
          </div>
        </div>

        {/* Face */}
        <div>
          <label className="font-pixel text-[9px] mb-2 block">FACE</label>
          <div className="flex gap-2 flex-wrap">
            {FACES.map((_, i) => (
              <button
                key={i}
                className={`selection-item ${face === i ? 'selected' : ''}`}
                onClick={() => setFace(i)}
              >
                <PixelVillager hairStyle={hairStyle} hairColor={hairColor} face={i} size={32} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Create button */}
      <div className="px-12 py-8">
        <button className="pixel-btn" onClick={handleCreate}>
          CREATE
        </button>
      </div>
    </div>
  )
}
