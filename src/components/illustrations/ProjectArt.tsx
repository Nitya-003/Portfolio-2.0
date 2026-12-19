import { useId } from 'react';

export type ProjectArtId =
  | 'taskpilot'
  | 'nulllearn'
  | 'crudeflow'
  | 'fraudshield'
  | 'legal-ease'
  | 'careerz'
  | 'cropchain'
  | 'share-it';

export interface ProjectArtProps {
  projectId: string;
  title?: string;
  className?: string;
}

export function ProjectArt({ projectId, title, className = '' }: ProjectArtProps) {
  const uid = useId().replace(/:/g, '');
  const washId = `proj-wash-${uid}`;

  const renderArtwork = () => {
    switch (projectId) {
      case 'taskpilot':
        return (
          <>
            {/* Watercolor wash backdrop */}
            <ellipse
              cx="120"
              cy="92"
              rx="92"
              ry="62"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.16"
              filter={`url(#${washId})`}
            />
            {/* Desktop computer monitor */}
            <rect
              x="92"
              y="34"
              width="102"
              height="68"
              rx="5"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="100"
              y="42"
              width="86"
              height="52"
              rx="2"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            {/* DAG nodes inside screen */}
            <circle
              cx="116"
              cy="60"
              r="5.5"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle
              cx="143"
              cy="54"
              r="5.5"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.6"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle
              cx="143"
              cy="75"
              r="5.5"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle
              cx="170"
              cy="64"
              r="5.5"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.4"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M121.5 58 L137.5 55 M121 63 L137.5 73 M148.5 56 L164.5 62 M148.5 73 L164.5 66"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Monitor stand */}
            <path
              d="M134 102 L131 116 L155 116 L152 102 M118 116 L168 116"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Tiny robot assistant */}
            <g>
              <path d="M56 71 L56 61" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <circle
                cx="56"
                cy="58"
                r="3.2"
                fill="var(--color-accent-rose, #D9A5A6)"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <rect
                x="38"
                y="71"
                width="36"
                height="28"
                rx="6"
                fill="var(--color-paper-tint, #E6D8BC)"
                stroke="currentColor"
                strokeWidth="1.9"
              />
              <circle cx="49" cy="83" r="2.6" fill="currentColor" />
              <circle cx="63" cy="83" r="2.6" fill="currentColor" />
              <path
                d="M50 91 Q56 95 62 91"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <rect
                x="42"
                y="99"
                width="28"
                height="24"
                rx="4"
                fill="var(--color-accent-soft, #9DB09A)"
                fillOpacity="0.55"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              {/* Robot arm pointing */}
              <path
                d="M70 107 C80 104, 84 96, 90 93"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            {/* Floating task checklist */}
            <g transform="rotate(4 202 105)">
              <rect
                x="178"
                y="78"
                width="44"
                height="52"
                rx="2"
                fill="var(--color-ivory, #FBF6EA)"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M185 90 L189 94 L194 87 M198 92 L214 92 M185 104 L189 108 L194 101 M198 106 L214 106 M185 118 L193 118 M198 118 L211 118"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </>
        );

      case 'nulllearn':
        return (
          <>
            <ellipse
              cx="120"
              cy="88"
              rx="88"
              ry="58"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.14"
              filter={`url(#${washId})`}
            />
            {/* Interlinked blockchain cubes */}
            {[
              { x: 34, y: 42 },
              { x: 34, y: 92 },
              { x: 174, y: 68 },
            ].map((b, i) => (
              <g key={i}>
                <polygon
                  points={`${b.x},${b.y + 8} ${b.x + 16},${b.y} ${b.x + 32},${b.y + 8} ${b.x + 16},${b.y + 16}`}
                  fill="var(--color-paper-alt, #F3EAD3)"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <polygon
                  points={`${b.x},${b.y + 8} ${b.x + 16},${b.y + 16} ${b.x + 16},${b.y + 32} ${b.x},${b.y + 24}`}
                  fill="var(--color-paper-tint, #E6D8BC)"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <polygon
                  points={`${b.x + 16},${b.y + 16} ${b.x + 32},${b.y + 8} ${b.x + 32},${b.y + 24} ${b.x + 16},${b.y + 32}`}
                  fill="var(--color-accent-soft, #9DB09A)"
                  fillOpacity="0.4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {/* Dashed chain links */}
            <path
              d="M66 56 L96 72 M66 106 L96 96 M146 84 L174 84"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            {/* Central digital shield */}
            <path
              d="M120 40 L150 52 L147 88 C146 105, 134 118, 120 126 C106 118, 94 105, 93 88 L90 52 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Neural network nodes inside shield */}
            <circle cx="109" cy="70" r="4" fill="var(--color-accent-soft, #9DB09A)" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="131" cy="70" r="4" fill="var(--color-accent-soft, #9DB09A)" stroke="currentColor" strokeWidth="1.3" />
            <circle
              cx="120"
              cy="90"
              r="4.5"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.5"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M113 70 L127 70 M111 74 L118 86 M129 74 L122 86"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            {/* Eraser / unlearning swipe */}
            <g transform="rotate(-18 134 98)">
              <rect
                x="122"
                y="92"
                width="24"
                height="13"
                rx="2"
                fill="var(--color-accent-rose, #D9A5A6)"
                fillOpacity="0.7"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path d="M132 92 L132 105" stroke="currentColor" strokeWidth="1.2" />
            </g>
            <path
              d="M108 104 Q118 102 126 106"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1.2"
              strokeDasharray="2 3"
              strokeLinecap="round"
            />
          </>
        );

      case 'crudeflow':
        return (
          <>
            <ellipse
              cx="120"
              cy="88"
              rx="92"
              ry="58"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.14"
              filter={`url(#${washId})`}
            />
            {/* Refinery towers & storage tank */}
            <rect
              x="28"
              y="52"
              width="14"
              height="52"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <rect
              x="47"
              y="40"
              width="16"
              height="64"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <path
              d="M28 66 L42 66 M47 54 L63 54 M47 72 L63 72"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            {/* Pipelines */}
            <path
              d="M63 88 L112 88 C122 88, 122 72, 132 72 L152 72"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M63 88 L112 88 C122 88, 122 72, 132 72 L152 72"
              stroke="var(--color-ivory, #FBF6EA)"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {/* Tanker silhouette on waves */}
            <path
              d="M42 122 L120 122 L129 109 L51 109 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <rect
              x="95"
              y="98"
              width="18"
              height="11"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M24 128 Q46 122 68 128 T112 128 T156 128"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Intelligence dashboard card */}
            <rect
              x="146"
              y="36"
              width="70"
              height="56"
              rx="3"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M154 78 L166 64 L178 70 L194 50 L208 57"
              stroke="var(--color-accent-rose, #D9A5A6)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M154 46 L186 46 M154 83 L208 83"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </>
        );

      case 'fraudshield':
        return (
          <>
            <ellipse
              cx="120"
              cy="88"
              rx="88"
              ry="58"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.16"
              filter={`url(#${washId})`}
            />
            {/* Financial ledger sheets */}
            <rect
              x="44"
              y="40"
              width="74"
              height="88"
              rx="2"
              transform="rotate(-5 81 84)"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <rect
              x="56"
              y="36"
              width="74"
              height="88"
              rx="2"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M66 52 L116 52 M66 64 L108 64 M66 76 L114 76 M66 88 L98 88"
              stroke="currentColor"
              strokeOpacity="0.6"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Anomaly spike pattern */}
            <path
              d="M66 108 L78 106 L84 95 L91 112 L98 104 L118 104"
              stroke="var(--color-accent-rose, #D9A5A6)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Shield */}
            <path
              d="M168 42 L198 52 L196 84 C195 100, 183 112, 168 118 C153 112, 141 100, 140 84 L138 52 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M156 80 L165 89 L181 70"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Magnifying glass */}
            <circle
              cx="116"
              cy="92"
              r="18"
              fill="var(--color-paper-card, #FCF8EF)"
              fillOpacity="0.7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M129 105 L145 122"
              stroke="var(--color-accent-warm, #7A5A3C)"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          </>
        );

      case 'legal-ease':
        return (
          <>
            <ellipse
              cx="120"
              cy="84"
              rx="78"
              ry="50"
              fill="var(--color-paper-tint, #E6D8BC)"
              fillOpacity="0.4"
            />
            <path
              d="M66 36 L146 36 L146 118 L66 118 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M78 52 L132 52 M78 64 L132 64 M78 76 L118 76 M78 88 L126 88"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            {/* Highlighted clause bar */}
            <rect
              x="76"
              y="96"
              width="52"
              height="10"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.5"
            />
            {/* Fountain pen nib */}
            <path
              d="M142 108 L174 44 L182 48 L150 112 L139 116 Z"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </>
        );

      case 'careerz':
        return (
          <>
            <ellipse
              cx="120"
              cy="84"
              rx="78"
              ry="50"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.2"
            />
            {/* Editorial compass */}
            <circle
              cx="94"
              cy="82"
              r="34"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="94"
              cy="82"
              r="26"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <polygon
              points="94,58 100,82 94,106 88,82"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.7"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Signpost */}
            <path d="M160 44 L160 120" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M136 52 L182 52 L190 60 L182 68 L136 68 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M186 76 L140 76 L132 84 L140 92 L186 92 Z"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </>
        );

      case 'cropchain':
        return (
          <>
            <ellipse
              cx="120"
              cy="84"
              rx="78"
              ry="50"
              fill="var(--color-accent-olive, #6B6B3F)"
              fillOpacity="0.16"
            />
            {/* Wheat sprig */}
            <path
              d="M72 118 C72 86, 76 58, 84 36"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            {[46, 62, 78].map((y, idx) => (
              <g key={idx}>
                <ellipse
                  cx={70}
                  cy={y}
                  rx="7"
                  ry="4"
                  transform={`rotate(-28 70 ${y})`}
                  fill="var(--color-paper-tint, #E6D8BC)"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <ellipse
                  cx={86}
                  cy={y + 4}
                  rx="7"
                  ry="4"
                  transform={`rotate(28 86 ${y + 4})`}
                  fill="var(--color-accent-soft, #9DB09A)"
                  fillOpacity="0.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </g>
            ))}
            {/* QR batch seal & crate */}
            <rect
              x="122"
              y="54"
              width="58"
              height="58"
              rx="3"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <rect x="131" y="63" width="14" height="14" stroke="currentColor" strokeWidth="1.6" />
            <rect x="157" y="63" width="14" height="14" stroke="currentColor" strokeWidth="1.6" />
            <rect x="131" y="89" width="14" height="14" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M157 89 L169 89 L169 101 M152 80 L152 94"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        );

      case 'share-it':
      default:
        return (
          <>
            <ellipse
              cx="120"
              cy="84"
              rx="78"
              ry="50"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.16"
            />
            {/* Sealed envelope */}
            <rect
              x="44"
              y="56"
              width="92"
              height="60"
              rx="3"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            <path
              d="M44 58 L90 92 L136 58"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle
              cx="90"
              cy="91"
              r="8.5"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.72"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            {/* Padlock */}
            <path
              d="M158 72 L158 60 C158 51, 178 51, 178 60 L178 72"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <rect
              x="148"
              y="72"
              width="40"
              height="34"
              rx="4"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle cx="168" cy="87" r="3" fill="currentColor" />
            <path d="M168 90 L168 97" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`text-ink select-none ${className}`}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <filter id={washId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2" />
        </filter>
      </defs>
      {renderArtwork()}
    </svg>
  );
}
