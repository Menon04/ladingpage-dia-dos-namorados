export function WavyDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center py-10 ${className}`} aria-hidden>
      <svg width="220" height="28" viewBox="0 0 220 28" fill="none">
        <path
          d="M2 14 Q 22 2, 42 14 T 82 14 T 122 14 T 162 14 T 202 14"
          stroke="var(--rose)"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="110" cy="14" r="2.5" fill="var(--rose)" />
      </svg>
    </div>
  );
}

export function LeafDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center py-10 ${className}`} aria-hidden>
      <svg width="180" height="36" viewBox="0 0 180 36" fill="none">
        <path d="M10 18 H 75" stroke="var(--sage)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M105 18 H 170" stroke="var(--sage)" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M90 6 C 82 12, 82 24, 90 30 C 98 24, 98 12, 90 6 Z"
          stroke="var(--sage)"
          strokeWidth="1.5"
          fill="none"
        />
        <path d="M90 8 V 28" stroke="var(--sage)" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function HeartIcon({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M12 21s-7-4.5-9.5-9C0.7 8.5 2.5 4 6.5 4c2 0 3.5 1.2 4.5 2.5C12 5.2 13.5 4 15.5 4 19.5 4 21.3 8.5 19.5 12 17 16.5 12 21 12 21Z"
        fill="var(--rose)"
        stroke="var(--wine)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhotoPlaceholder({
  label = "photo",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-[oklch(0.92_0.03_60)] text-muted-foreground font-hand text-2xl ${className}`}
    >
      <div className="flex flex-col items-center gap-2 opacity-70">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="9" cy="11" r="1.6" fill="currentColor" />
          <path d="M21 17l-5-5-8 7" stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>
        <span>{label}</span>
      </div>
    </div>
  );
}

export function EnvelopeIllustration() {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" fill="none" aria-hidden>
      <rect
        x="8"
        y="14"
        width="104"
        height="68"
        rx="6"
        fill="var(--paper)"
        stroke="var(--wine)"
        strokeWidth="1.5"
      />
      <path
        d="M10 18 L60 54 L110 18"
        stroke="var(--wine)"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
      <path
        d="M60 60 c -3 -4, -10 -4, -10 2 c 0 5 10 9 10 9 s 10 -4 10 -9 c 0 -6 -7 -6 -10 -2 Z"
        fill="var(--rose)"
        stroke="var(--wine)"
        strokeWidth="1"
      />
    </svg>
  );
}
