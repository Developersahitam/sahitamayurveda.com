export default function PlaceholderImage({
  label = "IMAGE PLACEHOLDER",
  aspectRatio = "16:9", // '16:9', '4:3', '1:1', '3:2', '3:4'
  textureTheme = "botanical", // 'botanical' | 'sanctuary' | 'doctor' | 'portrait' | 'herbs'
  className = "",
  caption = "",
}) {
  const aspectClassMap = {
    "16:9": "aspect-video",
    "4:3": "aspect-[4/3]",
    "1:1": "aspect-square",
    "3:2": "aspect-[3/2]",
    "3:4": "aspect-[3/4]",
    "2:3": "aspect-[2/3]",
  };

  const selectedAspect = aspectClassMap[aspectRatio] || "aspect-[4/3]";

  return (
    <div
      className={`relative w-full ${selectedAspect} rounded-brand overflow-hidden border border-wood/15 bg-beige/60 flex flex-col items-center justify-center p-6 text-center shadow-card group transition-all duration-300 hover:border-olive/30 ${className}`}
      role="img"
      aria-label={`${label} (${aspectRatio} aspect ratio)`}
    >
      {/* Background subtle textured lines */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#344B33 0.75px, transparent 0.75px), radial-gradient(#52341D 0.75px, #E4DBCA 0.75px)`,
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
        }}
      />

      {/* Subtle organic floral icon placeholder */}
      <div className="relative z-10 w-12 h-12 rounded-full bg-bone/90 border border-wood/20 flex items-center justify-center text-olive mb-3 shadow-sm group-hover:scale-105 transition-transform">
        <svg
          className="w-6 h-6 text-olive/80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a9 9 0 0 1 9 9c0 4.97-4.03 9-9 9s-9-4.03-9-9a9 9 0 0 1 9-9Z" />
          <path d="M12 6c0 3.31-2.69 6-6 6" />
          <path d="M12 6c0 3.31 2.69 6 6 6" />
          <path d="M12 18c0-3.31-2.69-6-6-6" />
          <path d="M12 18c0-3.31 2.69-6 6-6" />
        </svg>
      </div>

      {/* Label and Ratio badge */}
      <div className="relative z-10 max-w-[85%]">
        <span className="inline-block font-eyebrow text-wood tracking-tracked text-[11px] uppercase bg-bone/80 px-2.5 py-0.5 rounded border border-wood/15 mb-1.5 shadow-sm">
          {aspectRatio} Placeholder
        </span>
        <h4 className="font-body-bold text-deep-brown text-sm md:text-base leading-snug">
          {label}
        </h4>
        {caption && (
          <p className="font-small text-taupe text-xs mt-1 italic">
            {caption}
          </p>
        )}
      </div>

      <div className="absolute bottom-2 right-2 text-[10px] font-mono text-taupe/50">
        Sahitam Heritage Archive
      </div>
    </div>
  );
}
