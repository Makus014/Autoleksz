/** Pixel map of the UAE coast with a red pin on Dubai. Decorative; the place is named in the text beside it. */
const LAND = [
  [168, 16, 16],
  [160, 24, 32],
  [144, 32, 48],
  [120, 40, 80],
  [88, 48, 112],
  [56, 56, 144],
  [24, 64, 168],
  [8, 72, 176],
  [8, 80, 160],
  [16, 88, 136],
  [40, 96, 88],
] as const;

export default function ContactMap({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 208 120"
      width="100%"
      shapeRendering="crispEdges"
      className={className}
    >
      <rect x="0" y="0" width="208" height="120" fill="#3a6fc4" />
      {LAND.map(([x, y, width]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height="8" fill="#d9c58c" />
      ))}
      <rect x="144" y="32" width="8" height="8" fill="#b00000" />
      <rect x="146" y="34" width="4" height="4" fill="#ffffff" />
      <rect x="146" y="40" width="4" height="8" fill="#b00000" />
    </svg>
  );
}
