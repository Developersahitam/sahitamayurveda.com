export default function OrganicDivider({ className = "" }) {
  return (
    <div
      className={`w-full flex items-center justify-center py-6 md:py-8 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-48 md:w-64 h-4 text-wood/30"
        viewBox="0 0 260 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 8.5C32.5 13.5 65.5 3.5 98 8.5C130.5 13.5 162.5 3.5 195 8.5C216 11.5 240 6 258 7.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeDasharray="1 0"
        />
        {/* Subtle center organic leaf/lotus motif dot */}
        <circle cx="130" cy="8.5" r="1.75" fill="currentColor" />
      </svg>
    </div>
  );
}
