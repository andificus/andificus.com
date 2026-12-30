export type MarkerVariant =
  | 'diamond'
  | 'orb'
  | 'aperture'
  | 'axis'
  | 'shield'
  | 'compass'

interface GeometricMarkerProps {
  variant: MarkerVariant
  size?: number
}

export default function GeometricMarker({
  variant,
  size = 22,
}: GeometricMarkerProps) {
  return (
    <span className="markerWrap" aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {variant === 'diamond' && (
          <>
            <path
              d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M12 7.5L16.5 12L12 16.5L7.5 12L12 7.5Z"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </>
        )}

        {variant === 'orb' && (
          <>
            <circle
              cx="12"
              cy="12"
              r="8.5"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <circle
              cx="12"
              cy="12"
              r="4.2"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <line
              x1="12"
              y1="1.5"
              x2="12"
              y2="5.5"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="12"
              y1="18.5"
              x2="12"
              y2="22.5"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="1.4" fill="currentColor" />
          </>
        )}

        {variant === 'aperture' && (
          <>
            <path
              d="M3 8V3H8M16 3H21V8M21 16V21H16M8 21H3V16"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M12 8.2L15.8 12L12 15.8L8.2 12L12 8.2Z"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            <circle cx="12" cy="12" r="1.3" fill="currentColor" />
          </>
        )}

        {variant === 'axis' && (
          <>
            <line
              x1="12"
              y1="2.5"
              x2="12"
              y2="21.5"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <line
              x1="2.5"
              y1="12"
              x2="21.5"
              y2="12"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <rect
              x="8.5"
              y="8.5"
              width="7"
              height="7"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <circle cx="12" cy="12" r="1.3" fill="currentColor" />
          </>
        )}

        {variant === 'shield' && (
          <>
            <path
              d="M12 2.5L20 6.5V13C20 17.2 16.6 20.1 12 21.5C7.4 20.1 4 17.2 4 13V6.5L12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M12 8L15.2 11.2L12 14.4L8.8 11.2L12 8Z"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <circle cx="12" cy="11.2" r="1.2" fill="currentColor" />
          </>
        )}

        {variant === 'compass' && (
          <>
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          </>
        )}
      </svg>
    </span>
  )
}
