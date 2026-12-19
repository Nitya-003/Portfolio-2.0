import { NavLink } from 'react-router-dom';
import { UI_COPY } from '@/data/content';

function MobileNavIcon({
  icon,
}: {
  icon: 'front' | 'tech' | 'skills' | 'journey' | 'contact';
}) {
  switch (icon) {
    case 'front':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
          <rect x="3" y="3" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6 7 H14 M6 10.5 H11 M6 13.5 H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'tech':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
          <path d="M7 6 L3.5 10 L7 14 M13 6 L16.5 10 L13 14 M11 5 L9 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'skills':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2.5" />
        </svg>
      );
    case 'journey':
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
          <path d="M3 15 C6 9, 14 11, 17 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="4" cy="14" r="2" fill="currentColor" />
          <circle cx="16.5" cy="5.5" r="2" fill="currentColor" />
        </svg>
      );
    case 'contact':
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
          <rect x="3" y="5" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3.5 6 L10 11 L16.5 6" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function MobileBottomBar() {
  return (
    <nav
      aria-label={UI_COPY.mobileBottomNavLabel}
      className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-rule-strong bg-paper/95 backdrop-blur-sm shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
    >
      <ul className="grid grid-cols-5">
        {UI_COPY.mobileNavItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `focus-ink relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 font-sans text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-ink bg-paper-alt/70' : 'text-ink-soft hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 top-0 h-[2.5px] bg-deep-sage"
                    />
                  ) : null}
                  <MobileNavIcon icon={item.icon} />
                  <span className="truncate">{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
