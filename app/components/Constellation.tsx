const STARS = [
  { x: 112, y: 128, r: 1.2, gold: true,  twinkle: 'constellationTwinkleSlow' },
  { x: 248, y: 94,  r: 1.0, gold: false, twinkle: '' },
  { x: 382, y: 176, r: 1.3, gold: true,  twinkle: 'constellationTwinkleMid' },
  { x: 184, y: 274, r: 0.9, gold: false, twinkle: '' },
  { x: 312, y: 342, r: 1.1, gold: false, twinkle: 'constellationTwinkleFast' },
  { x: 136, y: 452, r: 1.2, gold: true,  twinkle: '' },
  { x: 266, y: 544, r: 0.9, gold: false, twinkle: 'constellationTwinkleSlow' },
  { x: 430, y: 618, r: 1.1, gold: true,  twinkle: '' },
  { x: 1086, y: 118, r: 1.2, gold: true,  twinkle: 'constellationTwinkleMid' },
  { x: 1228, y: 174, r: 0.9, gold: false, twinkle: '' },
  { x: 984,  y: 236, r: 1.3, gold: true,  twinkle: 'constellationTwinkleSlow' },
  { x: 1164, y: 318, r: 1.0, gold: false, twinkle: 'constellationTwinkleFast' },
  { x: 1296, y: 422, r: 1.2, gold: true,  twinkle: '' },
  { x: 1044, y: 486, r: 0.9, gold: false, twinkle: 'constellationTwinkleMid' },
  { x: 1188, y: 592, r: 1.1, gold: true,  twinkle: '' },
  { x: 892,  y: 656, r: 0.9, gold: false, twinkle: '' },
  { x: 720,  y: 78,  r: 1.3, gold: true,  twinkle: 'constellationTwinkleSlow' },
  { x: 562,  y: 116, r: 0.8, gold: false, twinkle: '' },
  { x: 878,  y: 116, r: 0.8, gold: false, twinkle: '' },
  { x: 720,  y: 720, r: 1.1, gold: true,  twinkle: 'constellationTwinkleFast' },
]

export default function Constellation() {
  return (
    <div className="constellationLayer" aria-hidden="true">
      <svg
        className="constellationSvg"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle celestial geometry arcs centered behind the monument */}
        <g opacity="0.06">
          <circle cx="720" cy="340" r="245" stroke="#D4A843" strokeWidth="0.75" strokeDasharray="3 10" />
          <circle cx="720" cy="340" r="365" stroke="#d9d9d9" strokeWidth="0.6" strokeDasharray="2 14" />
          <line x1="720" y1="20" x2="720" y2="780" stroke="#D4A843" strokeWidth="0.5" strokeOpacity="0.6" />
          <line x1="210" y1="340" x2="1230" y2="340" stroke="#d9d9d9" strokeWidth="0.5" strokeOpacity="0.45" />
        </g>

        {/* Faint star field with subtle drift */}
        <g className="constellationDriftGroup">
          <path
            d="M112 128L248 94L382 176M984 236L1086 118L1228 174M1044 486L1164 318L1296 422"
            stroke="#D4A843"
            strokeOpacity="0.05"
            strokeWidth="0.75"
          />

          {STARS.map((star, index) => (
            <circle
              key={index}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill={star.gold ? '#D4A843' : '#d9d9d9'}
              fillOpacity={star.gold ? 0.36 : 0.24}
              className={star.twinkle || undefined}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
