/**
 * Crisp inline vector brand icons for the 10 GhostCode Dynamics stack pills.
 * Zero external CDN dependencies, instant paint, true brand hues.
 */
export function TechIcon({ name }) {
  switch (name) {
    case "React":
    case "React Native":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" />
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0d0d12" stroke="#e4e4ee" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M8.5 16V8l8.1 9.8" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="15.5" y1="8" x2="15.5" y2="12.5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <polygon points="12,2.5 20.5,7.4 20.5,16.6 12,21.5 3.5,16.6 3.5,7.4" fill="#5FA04E" fillOpacity="0.2" stroke="#68BD50" strokeWidth="1.4" />
          <path d="M12 7.5l4.2 2.4v4.2L12 16.5l-4.2-2.4V9.9L12 7.5z" fill="#68BD50" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <path d="M12 2.5C9.2 6.8 7 10.1 7 13.7c0 3 2.1 5.4 4.5 6.2L12 21.5l.5-1.6c2.4-.8 4.5-3.2 4.5-6.2 0-3.6-2.2-6.9-5-11.2z" fill="#47A248" />
          <line x1="12" y1="6.5" x2="12" y2="19.5" stroke="#d9f3da" strokeOpacity="0.7" strokeWidth="0.9" />
        </svg>
      );

    case "Redis":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <polygon points="12,4 21,8.5 12,13 3,8.5" fill="#DC382D" />
          <polygon points="3,11.5 12,16 21,11.5 21,13.8 12,18.3 3,13.8" fill="#B32B22" />
          <polygon points="3,15.5 12,20 21,15.5 21,17.4 12,21.5 3,17.4" fill="#8C2019" />
        </svg>
      );

    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="6" y="10" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="9" y="10" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="12" y="10" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="9" y="7" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="12" y="7" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <path d="M3.2 13.4h14.6c1.2-.2 2.2-.8 2.8-1.6-.9-.3-1.6-.1-2.2.3-.4 0-1 .1-1.3.1-.3 4.2-3 7.3-7.8 7.3-4.2 0-6.8-2.4-6.1-6.1z" fill="#2496ED" />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0d0d12" stroke="#e4e4ee" strokeOpacity="0.28" strokeWidth="1" />
          <polygon points="12,6.8 17.5,16.2 6.5,16.2" fill="#FFFFFF" />
        </svg>
      );

    case "Render":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#46E3B7" fillOpacity="0.16" stroke="#7c89f5" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M12.2 7.2a4.8 4.8 0 0 0-4.7 4.8v4.8h3.3v-3.2c0-1 .8-1.8 1.8-1.8H16a4.6 4.6 0 0 0-3.8-4.6z" fill="#8b95ff" />
        </svg>
      );

    default:
      // Linux penguin emblem (minimal geometric silhouette)
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="13.5" rx="6" ry="7" fill="#18181f" stroke="#ececf2" strokeOpacity="0.35" strokeWidth="0.8" />
          <ellipse cx="12" cy="14.6" rx="3.8" ry="4.6" fill="#F4F4F8" />
          <circle cx="10.2" cy="8.2" r="1.1" fill="#F4F4F8" />
          <circle cx="13.8" cy="8.2" r="1.1" fill="#F4F4F8" />
          <circle cx="10.4" cy="8.2" r="0.5" fill="#08080A" />
          <circle cx="13.6" cy="8.2" r="0.5" fill="#08080A" />
          <polygon points="10.2,9.8 13.8,9.8 12,11.6" fill="#F5A623" />
          <ellipse cx="8.8" cy="19.6" rx="2.3" ry="1.2" fill="#F5A623" />
          <ellipse cx="15.2" cy="19.6" rx="2.3" ry="1.2" fill="#F5A623" />
        </svg>
      );
  }
}
