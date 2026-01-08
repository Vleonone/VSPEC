/**
 * VSPEC Empty State Illustrations
 * Editorial comic style illustrations for empty states
 * 
 * STYLE GUIDE:
 * - Flat, hand-drawn look with intentional imperfections
 * - Monochrome (black/white/gray) + ONE accent color (#7C85ED)
 * - Simplified characters (1-3) with neutral expressions
 * - Calm, observational mood - NO playful emotions
 * - Minimalist composition with negative space
 */

interface IllustrationProps {
  width?: number;
  height?: number;
}

// COLOR SYSTEM
const colors = {
  // Monochrome base
  black: '#1A1A1A',
  darkGray: '#4A4A4A',
  gray: '#6B6B6B',
  lightGray: '#D4D4D4',
  white: '#FFFFFF',
  accent: '#7C85ED' // Blue-Violet - ONLY accent color
};

/**
 * PENDING ILLUSTRATION
 * Scene: Single character observing a document, waiting
 * Mood: Patient, attentive
 */
export function PendingIllustration({ width = 240, height = 180 }: IllustrationProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      {/* Character - standing, observing */}
      <g id="character">
        {/* Head */}
        <circle
          cx="120"
          cy="70"
          r="18"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
        />
        
        {/* Simple face - neutral/observing */}
        <circle cx="115" cy="68" r="1.5" fill={colors.black} />
        <circle cx="125" cy="68" r="1.5" fill={colors.black} />
        <path
          d="M 115 75 Q 120 76 125 75"
          stroke={colors.gray}
          strokeWidth="1.5"
          fill="none"
        />
        
        {/* Body - simple geometric */}
        <rect
          x="105"
          y="88"
          width="30"
          height="45"
          rx="4"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
        />
        
        {/* Arms - one raised slightly (observing gesture) */}
        <path
          d="M 105 95 L 85 105"
          stroke={colors.black}
          strokeWidth="2"
        />
        <path
          d="M 135 95 L 155 100"
          stroke={colors.black}
          strokeWidth="2"
        />
        
        {/* Legs */}
        <path
          d="M 112 133 L 110 155"
          stroke={colors.black}
          strokeWidth="2"
        />
        <path
          d="M 128 133 L 130 155"
          stroke={colors.black}
          strokeWidth="2"
        />
      </g>
      
      {/* Document icon - floating, with accent color */}
      <g id="document">
        <rect
          x="165"
          y="75"
          width="45"
          height="55"
          rx="3"
          fill={colors.white}
          stroke={colors.accent}
          strokeWidth="2"
          opacity="0.9"
        />
        
        {/* Document lines */}
        <line x1="173" y1="85" x2="202" y2="85" stroke={colors.lightGray} strokeWidth="1.5" />
        <line x1="173" y1="93" x2="195" y2="93" stroke={colors.lightGray} strokeWidth="1.5" />
        <line x1="173" y1="101" x2="202" y2="101" stroke={colors.lightGray} strokeWidth="1.5" />
        <line x1="173" y1="109" x2="190" y2="109" stroke={colors.lightGray} strokeWidth="1.5" />
      </g>
      
      {/* Thought indicator - simple dots */}
      <g id="thought-dots">
        <circle cx="145" cy="80" r="2" fill={colors.gray} opacity="0.6" />
        <circle cx="153" cy="78" r="2.5" fill={colors.gray} opacity="0.5" />
        <circle cx="162" cy="76" r="3" fill={colors.gray} opacity="0.4" />
      </g>
    </svg>
  );
}

/**
 * UNRESOLVED ILLUSTRATION
 * Scene: Character searching/looking, document in background
 * Mood: Thoughtful, exploring
 */
export function UnresolvedIllustration({ width = 240, height = 180 }: IllustrationProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      {/* Character - slightly bent, searching */}
      <g id="character">
        {/* Head - tilted slightly */}
        <ellipse
          cx="100"
          cy="75"
          rx="18"
          ry="19"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
          transform="rotate(-10 100 75)"
        />
        
        {/* Face - thinking expression */}
        <circle cx="96" cy="73" r="1.5" fill={colors.black} />
        <circle cx="106" cy="73" r="1.5" fill={colors.black} />
        <path
          d="M 96 81 Q 101 80 106 81"
          stroke={colors.gray}
          strokeWidth="1.5"
          fill="none"
        />
        
        {/* Body - leaning forward */}
        <path
          d="M 100 93 L 105 130"
          stroke={colors.black}
          strokeWidth="2"
        />
        <rect
          x="90"
          y="93"
          width="28"
          height="40"
          rx="4"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
          transform="rotate(5 104 113)"
        />
        
        {/* Arms - one reaching forward */}
        <path
          d="M 90 100 L 65 115"
          stroke={colors.black}
          strokeWidth="2"
        />
        <path
          d="M 118 100 L 140 108"
          stroke={colors.black}
          strokeWidth="2"
        />
        
        {/* Legs */}
        <path
          d="M 98 133 L 92 155"
          stroke={colors.black}
          strokeWidth="2"
        />
        <path
          d="M 112 133 L 118 155"
          stroke={colors.black}
          strokeWidth="2"
        />
      </g>
      
      {/* Empty folder/box - with accent outline */}
      <g id="empty-box">
        <rect
          x="160"
          y="95"
          width="55"
          height="45"
          rx="3"
          fill={colors.white}
          stroke={colors.accent}
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        
        {/* Empty indicator */}
        <circle
          cx="187.5"
          cy="117.5"
          r="12"
          fill="none"
          stroke={colors.lightGray}
          strokeWidth="1.5"
        />
        <line
          x1="182"
          y1="122"
          x2="193"
          y2="113"
          stroke={colors.lightGray}
          strokeWidth="1.5"
        />
      </g>
      
      {/* Question mark - subtle */}
      <text
        x="145"
        y="85"
        fontSize="24"
        fontFamily="Inter, sans-serif"
        fill={colors.gray}
        opacity="0.4"
      >
        ?
      </text>
    </svg>
  );
}

/**
 * NOT CANONICAL ILLUSTRATION
 * Scene: Two characters inspecting/verifying a document
 * Mood: Analytical, careful
 */
export function NotCanonicalIllustration({ width = 240, height = 180 }: IllustrationProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      {/* Character 1 - left, observing */}
      <g id="character-1">
        <circle
          cx="80"
          cy="85"
          r="16"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
        />
        <circle cx="76" cy="83" r="1.5" fill={colors.black} />
        <circle cx="84" cy="83" r="1.5" fill={colors.black} />
        <path d="M 76 90 L 84 90" stroke={colors.gray} strokeWidth="1.5" />
        
        <rect
          x="68"
          y="101"
          width="24"
          height="35"
          rx="3"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
        />
        
        <path d="M 68 108 L 52 118" stroke={colors.black} strokeWidth="2" />
        <path d="M 92 108 L 108 108" stroke={colors.black} strokeWidth="2" />
        
        <path d="M 74 136 L 72 152" stroke={colors.black} strokeWidth="2" />
        <path d="M 86 136 L 88 152" stroke={colors.black} strokeWidth="2" />
      </g>
      
      {/* Character 2 - right, checking */}
      <g id="character-2">
        <circle
          cx="160"
          cy="90"
          r="15"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
        />
        <circle cx="156" cy="88" r="1.5" fill={colors.black} />
        <circle cx="164" cy="88" r="1.5" fill={colors.black} />
        <path d="M 156 95 Q 160 94 164 95" stroke={colors.gray} strokeWidth="1.5" fill="none" />
        
        <rect
          x="150"
          y="105"
          width="20"
          height="30"
          rx="3"
          fill={colors.white}
          stroke={colors.black}
          strokeWidth="2"
        />
        
        <path d="M 150 112 L 135 120" stroke={colors.black} strokeWidth="2" />
        <path d="M 170 112 L 185 115" stroke={colors.black} strokeWidth="2" />
        
        <path d="M 156 135 L 155 150" stroke={colors.black} strokeWidth="2" />
        <path d="M 164 135 L 165 150" stroke={colors.black} strokeWidth="2" />
      </g>
      
      {/* Document being inspected - center, with accent warning */}
      <g id="document-under-review">
        <rect
          x="110"
          y="55"
          width="40"
          height="50"
          rx="3"
          fill={colors.white}
          stroke={colors.accent}
          strokeWidth="2.5"
        />
        
        {/* Warning indicator */}
        <circle
          cx="130"
          cy="80"
          r="8"
          fill={colors.accent}
          opacity="0.15"
        />
        <text
          x="130"
          y="84"
          fontSize="12"
          fontFamily="Inter, sans-serif"
          fontWeight="600"
          fill={colors.accent}
          textAnchor="middle"
        >
          !
        </text>
        
        {/* Document lines - incomplete */}
        <line x1="117" y1="65" x2="143" y2="65" stroke={colors.lightGray} strokeWidth="1.5" />
        <line x1="117" y1="72" x2="135" y2="72" stroke={colors.lightGray} strokeWidth="1.5" />
        <line x1="117" y1="92" x2="143" y2="92" stroke={colors.lightGray} strokeWidth="1.5" />
        <line x1="117" y1="99" x2="128" y2="99" stroke={colors.lightGray} strokeWidth="1.5" strokeDasharray="2 2" />
      </g>
    </svg>
  );
}

/**
 * LIST EMPTY ILLUSTRATION
 * Scene: Single character with clipboard, looking at empty list
 * Mood: Neutral, ready
 */
export function ListEmptyIllustration({ width = 200, height = 160 }: IllustrationProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        strokeLinecap: 'round',
        strokeLinejoin: 'round'
      }}
    >
      {/* Character with clipboard */}
      <g id="character">
        <circle cx="70" cy="60" r="15" fill={colors.white} stroke={colors.black} strokeWidth="2" />
        <circle cx="67" cy="58" r="1.5" fill={colors.black} />
        <circle cx="73" cy="58" r="1.5" fill={colors.black} />
        <path d="M 67 65 L 73 65" stroke={colors.gray} strokeWidth="1.5" />
        
        <rect x="60" y="75" width="20" height="30" rx="3" fill={colors.white} stroke={colors.black} strokeWidth="2" />
        
        <path d="M 60 82 L 45 90" stroke={colors.black} strokeWidth="2" />
        <path d="M 80 82 L 95 85" stroke={colors.black} strokeWidth="2" />
        
        <path d="M 66 105 L 65 125" stroke={colors.black} strokeWidth="2" />
        <path d="M 74 105 L 75 125" stroke={colors.black} strokeWidth="2" />
      </g>
      
      {/* Clipboard - empty */}
      <g id="clipboard">
        <rect x="115" y="50" width="60" height="75" rx="4" fill={colors.white} stroke={colors.black} strokeWidth="2" />
        <rect x="130" y="45" width="30" height="8" rx="2" fill={colors.gray} />
        
        {/* Empty list indicators with accent */}
        <line x1="125" y1="70" x2="165" y2="70" stroke={colors.lightGray} strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="125" y1="82" x2="165" y2="82" stroke={colors.lightGray} strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="125" y1="94" x2="165" y2="94" stroke={colors.lightGray} strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="125" y1="106" x2="165" y2="106" stroke={colors.lightGray} strokeWidth="1.5" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}