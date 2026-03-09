export const BubbleDirection = {
  UP: "up",
  DOWN: "down",
  LEFT: "left",
  RIGHT: "right",
};

export default function SpeechBubble({
  text,
  direction = BubbleDirection.DOWN,
}) {
  return (
    <div className={`speech-bubble speech-bubble-${direction}`}>
      <span>{text}</span>
    </div>
  );
}
