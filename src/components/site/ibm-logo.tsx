/** IBM's striped wordmark, approximated: bold "IBM" cut by eight horizontal gaps. */
export function IbmLogo({ className }: { className?: string }) {
  const gaps = Array.from({ length: 7 }, (_, i) => 4.6 + i * 4.6);
  return (
    <svg viewBox="0 0 100 40" className={className} aria-hidden="true">
      <defs>
        <mask id="ibm-stripes">
          <rect width="100" height="40" fill="#fff" />
          {gaps.map((y) => (
            <rect key={y} x="0" y={y - 1.1} width="100" height="2.2" fill="#000" />
          ))}
        </mask>
      </defs>
      <text
        x="50"
        y="36"
        textAnchor="middle"
        fontFamily="'Arial Black', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="900"
        fontSize="44"
        letterSpacing="-1"
        fill="#1F70C1"
        mask="url(#ibm-stripes)"
        textLength="96"
        lengthAdjust="spacingAndGlyphs"
      >
        IBM
      </text>
    </svg>
  );
}
