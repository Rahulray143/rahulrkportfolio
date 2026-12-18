/**
 * Animated ECG-style waveform rendered as SVG.
 * Uses a repeating path with stroke-dash animation. Respects
 * prefers-reduced-motion via the global CSS override.
 */
export default function EcgWaveform({
  className = "",
  stroke = "currentColor",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0,60 L120,60 L140,60 L150,40 L160,80 L170,20 L180,60 L220,60 L260,60 L280,60 L290,44 L300,76 L310,24 L320,60 L380,60 L460,60 L480,60 L490,42 L500,78 L510,22 L520,60 L600,60 L680,60 L700,60 L710,44 L720,76 L730,24 L740,60 L800,60 L880,60 L900,60 L910,42 L920,78 L930,22 L940,60 L1000,60 L1080,60 L1100,60 L1110,44 L1120,76 L1130,24 L1140,60 L1200,60"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1200"
        className="animate-ecg"
      />
    </svg>
  );
}
