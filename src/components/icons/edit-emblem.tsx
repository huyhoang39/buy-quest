type IconProps = {
  className?: string;
};

export function EditEmblem({ className }: IconProps) {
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
      {/* Scroll */}
      <path d="M15 16C15 12 19 10 23 10H43C47 10 49 13 49 17V47C49 51 46 54 42 54H22C18 54 15 51 15 47" />
      <path d="M15 16C19 20 23 20 27 16" />
      <path d="M15 47C19 43 23 43 27 47" />

      {/* Writing lines */}
      <path d="M23 27H39" />
      <path d="M23 34H35" />
      <path d="M23 41H31" />

      {/* Quill */}
      <path d="M36 39C37 27 45 14 56 8C57 20 51 34 40 42L34 48L36 39Z" />
      <path d="M37 45L52 19" />
      <path d="M43 34L43 27" />
      <path d="M48 27L45 23" />
    </svg>
  );
}
