import svgPaths from "../../imports/svg-bxqeeplt81";

/**
 * Signup Page Background Blob
 * Low saturation blue-purple organic shape for VSPEC signup background
 * Based on imported Vector component with adjusted colors
 */
export default function SignupBackgroundBlob() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main blob - positioned at bottom right */}
      <div 
        className="absolute" 
        style={{
          bottom: '-10%',
          right: '-5%',
          width: '60%',
          height: '60%',
          opacity: 0.15
        }}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 857.198 745.42">
          <g filter="url(#filter0_signup_blob)" id="SignupBlob">
            <path d={svgPaths.p22e29c80} fill="url(#paint0_radial_signup_blob)" />
            <path d={svgPaths.p22e29c80} fill="rgba(124, 133, 237, 0.06)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="745.42" id="filter0_signup_blob" width="927.041" x="-25.1903" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="87.6049" />
              <feGaussianBlur stdDeviation="9.73387" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_signup_blob" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_signup_blob" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-44.658" dy="78.1515" />
              <feGaussianBlur stdDeviation="94.8983" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0" />
              <feBlend in2="shape" mode="lighten" result="effect2_innerShadow_signup_blob" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="64.1205" dy="37.4036" />
              <feGaussianBlur stdDeviation="37.4036" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.486 0 0 0 0 0.522 0 0 0 0 0.929 0 0 0 0.3 0" />
              <feBlend in2="effect2_innerShadow_signup_blob" mode="multiply" result="effect3_innerShadow_signup_blob" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="matrix(14.1904 227.36 -732.639 429.854 296.759 -52.0993)" gradientUnits="userSpaceOnUse" id="paint0_radial_signup_blob" r="1">
              <stop stopColor="rgba(200, 204, 242, 0.4)" />
              <stop offset="0.635171" stopColor="rgba(124, 133, 237, 0.15)" />
              <stop offset="1" stopColor="rgba(106, 116, 217, 0.12)" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Secondary blob - positioned at top left */}
      <div 
        className="absolute" 
        style={{
          top: '-15%',
          left: '-8%',
          width: '50%',
          height: '50%',
          opacity: 0.1,
          transform: 'rotate(180deg)'
        }}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 857.198 745.42">
          <g filter="url(#filter0_signup_blob2)" id="SignupBlob2">
            <path d={svgPaths.p22e29c80} fill="url(#paint0_radial_signup_blob2)" />
            <path d={svgPaths.p22e29c80} fill="rgba(124, 133, 237, 0.04)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="745.42" id="filter0_signup_blob2" width="927.041" x="-25.1903" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="87.6049" />
              <feGaussianBlur stdDeviation="9.73387" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_signup_blob2" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_signup_blob2" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-44.658" dy="78.1515" />
              <feGaussianBlur stdDeviation="94.8983" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0" />
              <feBlend in2="shape" mode="lighten" result="effect2_innerShadow_signup_blob2" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="64.1205" dy="37.4036" />
              <feGaussianBlur stdDeviation="37.4036" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.486 0 0 0 0 0.522 0 0 0 0 0.929 0 0 0 0.25 0" />
              <feBlend in2="effect2_innerShadow_signup_blob2" mode="multiply" result="effect3_innerShadow_signup_blob2" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="matrix(14.1904 227.36 -732.639 429.854 296.759 -52.0993)" gradientUnits="userSpaceOnUse" id="paint0_radial_signup_blob2" r="1">
              <stop stopColor="rgba(210, 213, 245, 0.35)" />
              <stop offset="0.635171" stopColor="rgba(124, 133, 237, 0.12)" />
              <stop offset="1" stopColor="rgba(106, 116, 217, 0.08)" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}