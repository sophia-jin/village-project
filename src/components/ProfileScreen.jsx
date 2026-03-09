import NavBar from "./NavBar";
import PixelCat from "./PixelCat";
import SpeechBubble, { BubbleDirection } from "./SpeechBubble";
import PixelInput from "./PixelInput";

export default function ProfileScreen({ data, onChange, onNext, onBack }) {
  const canProceed = data.name && data.pronouns && data.phone;

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar onBack={onBack} />

      {/* Mascot with speech bubble */}
      <div className="flex items-start px-6 mt-2">
        <PixelCat size={120} className="flex-shrink-0" />
        <div className="ml-2 mt-2">
          <SpeechBubble
            text="tell us about yourself!"
            direction={BubbleDirection.LEFT}
          />
        </div>
      </div>

      {/* Form fields */}
      <div className="flex flex-col gap-4 px-12 mt-8">
        <PixelInput
          placeholder="your name"
          value={data.name}
          onChange={(val) => onChange({ name: val })}
        />
        <PixelInput
          placeholder="pronouns"
          value={data.pronouns}
          onChange={(val) => onChange({ pronouns: val })}
        />
        <PixelInput
          placeholder="phone number"
          value={data.phone}
          onChange={(val) => onChange({ phone: val })}
          type="tel"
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
  );
}
