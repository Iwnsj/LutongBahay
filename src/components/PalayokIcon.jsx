/**
 * Custom clay pot (palayok) icon matching the Lutong Bahay app illustration:
 * soft warm circular backdrop, terracotta bowl & rim, curved highlight,
 * green leaf garnish on the rim, and three gently rising animated steam wisps.
 */
export default function PalayokIcon({ size = 40, className = '', title, animated = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`palayok-svg ${animated ? 'palayok-animated' : ''} ${className}`.trim()}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : 'true'}
    >
      {title ? <title>{title}</title> : null}
      {/* Warm circular backdrop */}
      <circle cx="32" cy="34" r="22" fill="#ECE2CE" />
      {/* Soft base shadow pill */}
      <rect x="17" y="53" width="30" height="4.8" rx="2.4" fill="#D2BFA7" />
      {/* Three wavy steam lines rising continuously */}
      <path
        className="palayok-steam palayok-steam-1"
        d="M24 22.5C22.4 19.6 25.6 16.5 24 13.5"
        stroke="#D2834A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className="palayok-steam palayok-steam-2"
        d="M32 20.5C30.4 17.6 33.6 14.5 32 11.5"
        stroke="#D2834A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className="palayok-steam palayok-steam-3"
        d="M40 22.5C38.4 19.6 41.6 16.5 40 13.5"
        stroke="#D2834A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Green leaf garnish peeking out on the top-right rim */}
      <path
        d="M42.5 27.5C45.2 24.4 50.2 24.6 51.8 28.4C49.4 31.8 45.2 31.4 42.5 27.5Z"
        fill="#4B7A3F"
      />
      {/* Clay bowl body */}
      <path
        d="M14 31.5H50C50 43.4 41.9 51.5 32 51.5C22.1 51.5 14 43.4 14 31.5Z"
        fill="#8E3A1D"
      />
      {/* Bowl rim */}
      <rect x="11" y="28" width="42" height="5.4" rx="2.7" fill="#B44724" />
      {/* Subtle curved highlight on bowl */}
      <path
        d="M20.5 39.5C24.5 42.3 39.5 42.3 43.5 39.5"
        stroke="#DDA07B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
