import svgPaths from "./svg-jc6tsmy3vb";

export default function MaskGroup() {
  return (
    <div className="relative size-full" data-name="Mask group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1345.04 1555.77">
        <g clipPath="url(#clip0_81_1036)" id="Mask group">
          <mask height="1302" id="mask0_81_1036" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="1036" x="193" y="138">
            <path d={svgPaths.p30ce600} fill="url(#paint0_linear_81_1036)" id="Vector" />
          </mask>
          <g mask="url(#mask0_81_1036)">
            <g filter="url(#filter0_ii_81_1036)" id="Vector_2">
              <path d={svgPaths.p30ce600} fill="url(#paint1_radial_81_1036)" />
              <path d={svgPaths.p30ce600} fill="var(--fill-1, #1F2E7E)" fillOpacity="0.2" />
            </g>
          </g>
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1379.04" id="filter0_ii_81_1036" width="1144.36" x="148.578" y="138.559">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dx="-44.658" dy="78.1515" />
            <feGaussianBlur stdDeviation="94.8983" />
            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
            <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.87 0" />
            <feBlend in2="shape" mode="lighten" result="effect1_innerShadow_81_1036" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dx="64.1219" dy="37.4036" />
            <feGaussianBlur stdDeviation="37.4036" />
            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.168627 0 0 0 0 0.180392 0 0 0 0 0.239216 0 0 0 0.9 0" />
            <feBlend in2="effect1_innerShadow_81_1036" mode="multiply" result="effect2_innerShadow_81_1036" />
          </filter>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_81_1036" x1="875.114" x2="593.136" y1="1533.97" y2="625.374">
            <stop offset="0.515679" stopOpacity="0" />
            <stop offset="1" />
          </linearGradient>
          <radialGradient cx="0" cy="0" gradientTransform="matrix(140.247 454.041 -662.963 1107.11 310.704 72.0338)" gradientUnits="userSpaceOnUse" id="paint1_radial_81_1036" r="1">
            <stop stopColor="#949494" />
            <stop offset="0.635171" stopColor="#181818" />
            <stop offset="1" stopColor="#1D1D1D" />
          </radialGradient>
          <clipPath id="clip0_81_1036">
            <rect fill="white" height="1555.77" width="1345.04" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}