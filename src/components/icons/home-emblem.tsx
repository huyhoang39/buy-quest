type IconProps = {
  className?: string;
};

export function HomeEmblem({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* House */}
      <path d="M10 30L32 12L54 30" />
      <path d="M17 26V52H47V26" />
      <path d="M27 52V38H37V52" />

      {/* Compass detail */}
      <path d="M32 4L35 11L32 15L29 11Z" />
      <path d="M32 15V20" />

      {/* Decorative details */}
      <path d="M17 32L22 28" />
      <path d="M47 32L42 28" />
    </svg>
  );
}
