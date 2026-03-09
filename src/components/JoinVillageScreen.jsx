import { useState } from 'react'
import NavBar from './NavBar'
import PixelInput from './PixelInput'

export default function JoinVillageScreen({ data, onChange, onBack, onComplete }) {
  const [villageCode, setVillageCode] = useState(data.villageCode || '')
  const [villageName, setVillageName] = useState(data.villageName || '')
  const [mode, setMode] = useState(null) // null, 'join', or 'create'

  const handleJoin = () => {
    onChange({ villageCode })
    onComplete({ villageCode })
  }

  const handleCreate = () => {
    onChange({ villageName })
    onComplete({ villageName })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar onBack={onBack} />

      <div className="flex flex-col gap-6 px-10 mt-8 flex-1">
        {/* Join existing village */}
        <div>
          <h3 className="font-pixel text-[9px] mb-3">JOIN EXISTING VILLAGE</h3>
          <PixelInput
            placeholder="village secret code"
            value={villageCode}
            onChange={(val) => {
              setVillageCode(val)
              setMode('join')
            }}
          />
        </div>

        {villageCode && mode === 'join' && (
          <button className="pixel-btn" onClick={handleJoin}>
            JOIN
          </button>
        )}

        {/* Divider */}
        <div className="flex items-center gap-4 my-2">
          <div className="flex-1 h-[2px] bg-[#4A4A4A]" />
          <span className="font-pixel text-[9px] text-[#4A4A4A]">OR</span>
          <div className="flex-1 h-[2px] bg-[#4A4A4A]" />
        </div>

        {/* Create village */}
        <div>
          <PixelInput
            placeholder="enter village name"
            value={villageName}
            onChange={(val) => {
              setVillageName(val)
              setMode('create')
            }}
          />
        </div>

        <button
          className="pixel-btn"
          onClick={mode === 'create' ? handleCreate : handleJoin}
          disabled={!villageCode && !villageName}
          style={{ opacity: villageCode || villageName ? 1 : 0.5 }}
        >
          {mode === 'create' || (!villageCode && villageName) ? 'CREATE VILLAGE' : 'JOIN'}
        </button>
      </div>
    </div>
  )
}
