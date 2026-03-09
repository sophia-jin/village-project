import NavBar from './NavBar'
import PixelCat from './PixelCat'
import SpeechBubble from './SpeechBubble'
import PixelInput from './PixelInput'

export default function DetailsScreen({ data, onChange, onNext, onBack }) {
  const canProceed = data.birthday && data.location

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar onBack={onBack} />

      {/* Mascot with speech bubble */}
      <div className="flex items-start px-6 mt-2">
        <PixelCat size={120} className="flex-shrink-0" />
        <div className="ml-2 mt-2">
          <SpeechBubble text="i'm still so curious :0" />
        </div>
      </div>

      {/* Form fields */}
      <div className="flex flex-col gap-4 px-12 mt-8">
        <PixelInput
          placeholder="birthday (MM/DD/YYYY)"
          value={data.birthday}
          onChange={(val) => onChange({ birthday: val })}
        />
        <PixelInput
          placeholder="mbti"
          value={data.mbti}
          onChange={(val) => onChange({ mbti: val })}
        />
        <PixelInput
          placeholder="location"
          value={data.location}
          onChange={(val) => onChange({ location: val })}
        />
      </div>

      {/* Next button */}
      <div className="flex-1" />
      <div className="px-12 pb-12">
        <button
          className="pixel-btn"
          onClick={onNext}
          disabled={!canProceed}
          style={{ opacity: canProceed ? 1 : 0.5 }}
        >
          NEXT →
        </button>
      </div>
    </div>
  )
}
