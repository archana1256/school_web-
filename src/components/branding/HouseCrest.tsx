import type { HouseSymbol } from "@/types/house";

interface HouseCrestProps {
  symbol: HouseSymbol;
  color?: string;
  className?: string;
}

export default function HouseCrest({
  symbol,
  color = "#B49A70",
  className,
}: HouseCrestProps) {
  return (
    <svg
      viewBox="0 0 160 190"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Shield */}

      <path
        d="M80 8 L145 30 L138 103
           Q130 148 80 181
           Q30 148 22 103 L15 30 Z"
        stroke={color}
        strokeWidth="2"
      />

      {/* Inner Shield */}

      <path
        d="M80 19 L134 38 L127 101
           Q119 139 80 168
           Q41 139 33 101 L26 38 Z"
        stroke={color}
        strokeWidth="0.8"
      />

      <g
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {symbol === "lion" && (
          <>
            <path
              d="M49 116
                 Q30 85 49 55
                 L61 43 L80 52
                 L99 43 L111 55
                 Q130 85 111 116
                 L96 135 L80 144
                 L64 135 Z"
            />

            <path
              d="M61 64 L54 53
                 M99 64 L106 53
                 M58 79 L70 83
                 M102 79 L90 83
                 M70 104 L80 110
                 L90 104
                 M80 110 V123
                 M68 124 Q80 132 92 124"
            />

            <path
              d="M49 72 L43 89 L51 105
                 M111 72 L117 89 L109 105"
            />
          </>
        )}

        {symbol === "tree" && (
          <>
            <path
              d="M80 142 V53
                 M80 83 L52 62
                 M80 73 L108 51
                 M80 105 L47 88
                 M80 96 L113 77
                 M80 122 L61 109
                 M80 116 L99 103"
            />

            <path
              d="M80 38
                 Q61 36 53 52
                 Q31 49 32 73
                 Q24 94 46 106
                 Q49 124 68 126
                 M80 38
                 Q99 36 107 52
                 Q129 49 128 73
                 Q136 94 114 106
                 Q111 124 92 126"
            />

            <path d="M58 142 H102" />
          </>
        )}

        {symbol === "eagle" && (
          <>
            <path
              d="M80 75
                 Q53 51 30 44
                 L42 80 L65 99
                 L51 118 L80 110
                 L109 118 L95 99
                 L118 80 L130 44
                 Q107 51 80 75 Z"
            />

            <path
              d="M80 75 L86 60
                 L99 65 L90 72
                 M80 110 V140
                 M68 129 L80 140 L92 129"
            />

            <path
              d="M39 59 L63 81
                 M44 73 L66 92
                 M121 59 L97 81
                 M116 73 L94 92"
            />
          </>
        )}

        {symbol === "sun" && (
          <>
            <circle cx="80" cy="92" r="28" />

            <circle
              cx="80"
              cy="92"
              r="20"
              strokeWidth="0.8"
            />

            {Array.from(
              { length: 12 },
              (_, index) => {
                const angle =
                  (index * Math.PI) / 6;

                return (
                  <line
                    key={index}
                    x1={80 + Math.cos(angle) * 36}
                    y1={92 + Math.sin(angle) * 36}
                    x2={80 + Math.cos(angle) * 49}
                    y2={92 + Math.sin(angle) * 49}
                  />
                );
              }
            )}
          </>
        )}
      </g>

      {/* Decorative Base */}

      <path
        d="M63 151 L80 157 L97 151"
        stroke={color}
        strokeWidth="1"
      />
    </svg>
  );
}