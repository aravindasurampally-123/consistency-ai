export default function BrandLogo({ dark = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-9 w-9 shrink-0 rounded-[10px] shadow-sm"
      >
        <defs>
          <linearGradient
            id={dark ? 'caiLogoGradDark' : 'caiLogoGradLight'}
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#4FB3F0" />
          </linearGradient>
        </defs>
        <rect
          width="40"
          height="40"
          rx="10"
          fill={`url(#${dark ? 'caiLogoGradDark' : 'caiLogoGradLight'})`}
        />
        <path
          d="M20 9.5L32 15.8L20 22L8 15.8L20 9.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M12.5 19.8V26.2C12.5 28.8 15.9 31.2 20 31.2C24.1 31.2 27.5 28.8 27.5 26.2V19.8L20 23.7L12.5 19.8Z"
          fill="#FFFFFF"
          fillOpacity="0.88"
        />
        <path
          d="M31 16.5V26"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="31"
          cy="27.2"
          r="1.9"
          fill="#4FB3F0"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
      </svg>
      <span
        className={`font-[Plus_Jakarta_Sans,Inter,sans-serif] text-xl font-extrabold tracking-tight leading-none ${
          dark ? 'text-white' : 'text-[#0B1220]'
        }`}
      >
        Consistency<span className={dark ? 'text-[#4FB3F0]' : 'text-[#2563EB]'}>.AI</span>
      </span>
    </span>
  )
}
