import { signalPath } from "./signal";

/**
 * The brand's only texture: hairline EEG channels like chart-recorder paper.
 * Synthetic signal. Use once per page, behind the product, never behind text.
 */
export default function EEGField({
  channels = 22,
  className = "",
  children,
}: {
  channels?: number;
  className?: string;
  children?: React.ReactNode;
}) {
  const W = 1200;
  const H = 900;
  const gap = H / (channels + 1);
  return (
    <div className={`relative overflow-hidden bg-raised ${className}`}>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: channels }, (_, i) => (
          <path
            key={i}
            d={signalPath(101 + i * 17, W, gap * (i + 1), gap * 0.42, 6)}
            fill="none"
            stroke="#c9ccce"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {children}
    </div>
  );
}
