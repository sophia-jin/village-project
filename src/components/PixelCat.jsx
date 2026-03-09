import catImage from "../assets/cat.png";

export default function PixelCat({ size = 120, className = "welcome-cat" }) {
  return (
    <img
      src={catImage}
      alt="Village cat mascot"
      width={size}
      height={size}
      className={className}
      style={{ imageRendering: "pixelated", objectFit: "contain" }}
    />
  );
}
