/**
 * Eight bespoke minimal architectural SVG emblems — one for each GhostCode Dynamics service.
 * React subtly on parent `.group:hover` using pure CSS transforms for 60fps efficiency.
 */
export function CapabilityEmblem({ id }) {
  switch (id) {
    case "web":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <rect x="8" y="14" width="48" height="36" rx="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="8" y1="24" x2="56" y2="24" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="15" cy="19" r="1.4" fill="currentColor" />
          <circle cx="20" cy="19" r="1.4" fill="currentColor" fillOpacity="0.5" />
          <rect
            x="14"
            y="30"
            width="16"
            height="14"
            rx="2"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeOpacity="0.5"
            strokeWidth="1"
            className="origin-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <line x1="35" y1="33" x2="50" y2="33" stroke="currentColor" strokeWidth="1.2" />
          <line x1="35" y1="39" x2="45" y2="39" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      );

    case "mobile":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <rect
            x="20"
            y="8"
            width="24"
            height="48"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
          />
          <line x1="27" y1="14" x2="37" y2="14" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <rect
            x="25"
            y="22"
            width="14"
            height="18"
            rx="2"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <circle cx="32" cy="49" r="2" fill="currentColor" />
        </svg>
      );

    case "software":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <rect
            x="12"
            y="14"
            width="40"
            height="12"
            rx="2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
          />
          <rect x="12" y="29" width="40" height="12" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
          <rect
            x="12"
            y="44"
            width="28"
            height="8"
            rx="2.5"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            className="transition-transform duration-500 ease-out group-hover:translate-x-1"
          />
          <circle cx="48" cy="48" r="2.2" fill="currentColor" />
        </svg>
      );

    case "security":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <path
            d="M32 9 L50 16 V31 C50 42.5 42 51.5 32 55 C22 51.5 14 42.5 14 31 V16 L32 9 Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M32 18 L42 22 V30 C42 36.8 37.6 42.4 32 44.6 C26.4 42.4 22 36.8 22 30 V22 L32 18 Z"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.55"
            strokeWidth="1"
            className="origin-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <circle cx="32" cy="31" r="3" fill="currentColor" />
        </svg>
      );

    case "api":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <circle cx="14" cy="32" r="5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="50" cy="18" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="50" cy="46" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="19" y1="30" x2="45" y2="20" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="19" y1="34" x2="45" y2="44" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="2.6" fill="currentColor" className="origin-center transition-transform duration-500 ease-out group-hover:scale-125" />
        </svg>
      );

    case "ecommerce":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <path d="M14 22 H50 L46 50 H18 Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path
            d="M24 22 V17 A8 8 0 0 1 40 17 V22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
          />
          <line x1="25" y1="34" x2="39" y2="34" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
        </svg>
      );

    case "marketing":
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <rect x="12" y="38" width="8" height="14" rx="2" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="28" y="28" width="8" height="24" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.2" />
          <rect
            x="44"
            y="14"
            width="8"
            height="38"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.2"
            className="origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-105"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className="h-11 w-11 text-[#9187F2]" aria-hidden="true">
          <circle
            cx="28"
            cy="28"
            r="14"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.2"
            className="origin-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <line x1="38.5" y1="38.5" x2="52" y2="52" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="28" cy="28" r="3" fill="currentColor" />
        </svg>
      );
  }
}
