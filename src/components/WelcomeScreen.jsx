import PixelCat from "./PixelCat";
import SpeechBubble from "./SpeechBubble";

export default function WelcomeScreen({ onGetStarted, onSignIn }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-12">
      {/* Speech bubble */}
      <SpeechBubble text="Welcome" />

      {/* Mascot */}
      <PixelCat size={160} />

      {/* Buttons */}
      <div className="w-full flex flex-col gap-4">
        <button className="pixel-btn" onClick={onGetStarted}>
          GET STARTED
        </button>
        <button className="pixel-btn-outline" onClick={onSignIn}>
          SIGN IN
        </button>
      </div>
    </div>
  );
}
