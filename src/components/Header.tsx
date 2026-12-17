import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AppRoute, NavigateOptions, routeHref} from '../types/navigation';
import {KinetiqLogo} from './KinetiqLogo';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

const NAV_ITEMS: Array<{label: string; route: AppRoute}> = [
  {label: 'Home', route: '/'},
  {label: 'Formula', route: '/formula'},
  {label: 'Company', route: '/company'},
];

export function Header({currentRoute, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0E14]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        <a
          href={routeHref('/')}
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center py-2 rounded-md whitespace-nowrap shrink-0"
          aria-label="KINETIQ Home"
        >
          <KinetiqLogo className="h-[22px] sm:h-[26px] w-auto" />
        </a>

        {/* Desktop navigation matching approved mockup */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-10"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={routeHref(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[17px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F5F7FA]'
                    : 'text-[#C2CDD8] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[3px] rounded-full transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#39A9FF] opacity-100'
                      : 'bg-[#39A9FF]/50 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button (44px+ accessible touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-[#151C25] text-[#F5F7FA] hover:border-[#39A9FF]/60 transition-colors duration-150 shrink-0"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0D131B] px-5 py-4"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <li key={item.route}>
                  <a
                    href={routeHref(item.route)}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between min-h-[48px] px-4 rounded-lg text-[17px] font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#151C25] text-[#F5F7FA] border border-[#39A9FF]/40'
                        : 'text-[#C2CDD8] hover:text-[#F5F7FA] hover:bg-[#151C25]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-[15px] font-medium text-[#5CB8FF]">
                        Active
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
