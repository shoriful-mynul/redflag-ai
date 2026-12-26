export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2.5L4.5 7.2V15.5C4.5 22.3 9.4 28.2 16 29.6C22.6 28.2 27.5 22.3 27.5 15.5V7.2L16 2.5Z"
        fill="#0D1526"
        stroke="#DC2626"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 9.5V22.5"
        stroke="#EF4444"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12.5 10H21.2L18.7 13.6L21.2 17.2H12.5"
        fill="#DC2626"
        fillOpacity="0.22"
        stroke="#EF4444"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
