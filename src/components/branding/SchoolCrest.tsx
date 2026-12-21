interface SchoolCrestProps {
    className?: string;
  }
  
  export default function SchoolCrest({
    className,
  }: SchoolCrestProps) {
    return (
      <svg
        viewBox="0 0 120 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <g
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <path
            d="M60 8 L103 25 L99 76
               Q95 108 60 128
               Q25 108 21 76 L17 25 Z"
          />
  
          <path
            d="M60 16 L95 30 L91 75
               Q87 103 60 119
               Q33 103 29 75 L25 30 Z"
          />
  
          {/* Open Book */}
  
          <path
            d="M36 57
               Q48 51 60 60
               Q72 51 84 57
               V83
               Q72 77 60 86
               Q48 77 36 83 Z"
          />
  
          <path d="M60 60 V86" />
  
          <path
            d="M42 63 L54 67
               M42 71 L54 75
               M66 67 L78 63
               M66 75 L78 71"
          />
  
          {/* Architectural Symbol */}
  
          <path d="M49 43 L60 29 L71 43" />
          <path d="M54 43 H66" />
  
          {/* Laurel Branches */}
  
          <path d="M12 77 Q3 112 40 132" />
          <path d="M108 77 Q117 112 80 132" />
        </g>
  
        {[0, 1, 2, 3].map((index) => {
          const x = 12 + index * index * 1.5;
          const y = 85 + index * 11;
  
          return (
            <g key={index} fill="currentColor">
              <ellipse
                cx={x}
                cy={y}
                rx="3"
                ry="7"
                transform={`rotate(${
                  -30 - index * 12
                } ${x} ${y})`}
              />
  
              <ellipse
                cx={120 - x}
                cy={y}
                rx="3"
                ry="7"
                transform={`rotate(${
                  30 + index * 12
                } ${120 - x} ${y})`}
              />
            </g>
          );
        })}
      </svg>
    );
  }