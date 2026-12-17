import {AppRoute, NavigateOptions, routeHref} from '../types/navigation';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: NavigateOptions) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const go = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    sectionId?: string,
  ) => {
    event.preventDefault();
    onNavigate(route, {sectionId});
  };

  return (
    <footer className="bg-[#090D12] border-t border-white/15 text-[#C2CDD8]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-[17px] font-bold tracking-wide text-[#F5F7FA]">
              KINETIQ PERFORMANCE NUTRITION
            </p>
            <p className="text-base text-[#C2CDD8] mt-1">
              Unpublished draft concept. Name provisional pending trademark and domain checks.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={routeHref('/')}
              onClick={(e) => go(e, '/')}
              className="text-base font-medium text-[#F5F7FA] hover:text-[#5CB8FF] transition-colors whitespace-nowrap"
            >
              Home
            </a>
            <a
              href={routeHref('/formula')}
              onClick={(e) => go(e, '/formula')}
              className="text-base font-medium text-[#F5F7FA] hover:text-[#5CB8FF] transition-colors whitespace-nowrap"
            >
              Formula
            </a>
            <a
              href={routeHref('/company')}
              onClick={(e) => go(e, '/company')}
              className="text-base font-medium text-[#F5F7FA] hover:text-[#5CB8FF] transition-colors whitespace-nowrap"
            >
              Company
            </a>
            <a
              href={routeHref('/formula', 'faq')}
              onClick={(e) => go(e, '/formula', 'faq')}
              className="text-base font-medium text-[#C2CDD8] hover:text-[#F5F7FA] transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[16px]">
          <p className="text-[#C2CDD8]">
            © 2026 KINETIQ PERFORMANCE NUTRITION (Provisional Concept) · All rights reserved
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={routeHref('/company', 'privacy')}
              onClick={(e) => go(e, '/company', 'privacy')}
              className="text-[#C2CDD8] hover:text-[#F5F7FA] transition-colors whitespace-nowrap"
            >
              Privacy
            </a>
            <span aria-hidden="true" className="text-[#C2CDD8]/60">
              •
            </span>
            <a
              href={routeHref('/company', 'terms')}
              onClick={(e) => go(e, '/company', 'terms')}
              className="text-[#C2CDD8] hover:text-[#F5F7FA] transition-colors whitespace-nowrap"
            >
              Terms
            </a>
            <span aria-hidden="true" className="text-[#C2CDD8]/60">
              •
            </span>
            <a
              href={routeHref('/company', 'accessibility')}
              onClick={(e) => go(e, '/company', 'accessibility')}
              className="text-[#C2CDD8] hover:text-[#F5F7FA] transition-colors whitespace-nowrap"
            >
              Accessibility
            </a>
            <span aria-hidden="true" className="text-[#C2CDD8]/60">
              •
            </span>
            <a
              href={routeHref('/company', 'disclosures')}
              onClick={(e) => go(e, '/company', 'disclosures')}
              className="text-[#C2CDD8] hover:text-[#F5F7FA] transition-colors whitespace-nowrap"
            >
              Disclosures
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
