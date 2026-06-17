'use client'

interface TeaCupProps {
  speed: number // 0 = still, 1 = fastest
  size?: number
}

export function TeaCup({ speed, size = 120 }: TeaCupProps) {
  // Map speed 0-1 to animation duration 4s (slow) → 0.4s (fast)
  const duration = speed === 0 ? 0 : Math.max(0.4, 4 - speed * 3.6)
  const isAnimating = speed > 0

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Steam wisps */}
      {isAnimating && (
        <div
          className="absolute"
          style={{ bottom: size * 0.72, left: '50%', transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          <svg width="60" height="36" viewBox="0 0 60 36" fill="none">
            <path
              d="M15 32 Q12 22 16 14 Q20 6 15 0"
              stroke="#D2B48C"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              style={{
                animation: isAnimating ? `steam ${duration * 1.2}s ease-out infinite` : 'none',
                animationDelay: '0s',
              }}
            />
            <path
              d="M30 32 Q27 20 31 12 Q35 4 30 0"
              stroke="#C4956A"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              style={{
                animation: isAnimating ? `steam ${duration * 1.2}s ease-out infinite` : 'none',
                animationDelay: `${duration * 0.4}s`,
              }}
            />
            <path
              d="M45 32 Q42 22 46 14 Q50 6 45 0"
              stroke="#D2B48C"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              style={{
                animation: isAnimating ? `steam ${duration * 1.2}s ease-out infinite` : 'none',
                animationDelay: `${duration * 0.8}s`,
              }}
            />
          </svg>
        </div>
      )}

      {/* Spinning cup */}
      <div
        style={{
          animation: isAnimating ? `spin-tea ${duration}s linear infinite` : 'none',
          willChange: 'transform',
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Chai tea cup"
          role="img"
        >
          {/* Saucer */}
          <ellipse cx="60" cy="98" rx="42" ry="8" fill="#C4956A" opacity="0.35" />
          <ellipse cx="60" cy="96" rx="38" ry="6" fill="#D2B48C" />
          <ellipse cx="60" cy="95" rx="35" ry="4.5" fill="#E8C99A" />

          {/* Cup body */}
          <path
            d="M28 52 Q30 88 60 90 Q90 88 92 52 Z"
            fill="#C4956A"
          />
          <path
            d="M30 52 Q32 86 60 88 Q88 86 90 52 Z"
            fill="#D2B48C"
          />

          {/* Chai liquid inside */}
          <path
            d="M36 62 Q38 83 60 85 Q82 83 84 62 Z"
            fill="#8B4513"
            opacity="0.85"
          />
          <path
            d="M36 62 Q38 70 60 71 Q82 70 84 62 Z"
            fill="#A0784C"
            opacity="0.6"
          />

          {/* Cup rim */}
          <ellipse cx="60" cy="52" rx="32" ry="7" fill="#E8C99A" />
          <ellipse cx="60" cy="51" rx="30" ry="5.5" fill="#F2DEB8" />

          {/* Handle */}
          <path
            d="M92 60 Q108 60 108 72 Q108 84 92 82"
            stroke="#C4956A"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M92 62 Q104 62 104 72 Q104 82 92 80"
            stroke="#E8C99A"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Shine / highlight */}
          <ellipse cx="46" cy="62" rx="5" ry="9" fill="white" opacity="0.12" transform="rotate(-15 46 62)" />
        </svg>
      </div>
    </div>
  )
}
