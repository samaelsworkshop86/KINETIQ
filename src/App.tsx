import {useCallback, useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {useDocumentMeta} from './hooks/useDocumentMeta';
import {CompanyPage} from './pages/CompanyPage';
import {FormulaPage} from './pages/FormulaPage';
import {HomePage} from './pages/HomePage';
import {AppRoute, NavigateOptions} from './types/navigation';

function resolveRoute(pathname: string): AppRoute {
  if (pathname === '/formula' || pathname.startsWith('/formula/')) {
    return '/formula';
  }
  if (pathname === '/company' || pathname.startsWith('/company/')) {
    return '/company';
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window !== 'undefined') {
      return resolveRoute(window.location.pathname);
    }
    return '/';
  });

  useDocumentMeta(route);

  const scrollToTarget = useCallback((sectionId?: string) => {
    if (sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
          return;
        }
        window.scrollTo({top: 0, behavior: 'auto'});
      });
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      const hashId = window.location.hash ? window.location.hash.slice(1) : undefined;
      setRoute(nextRoute);
      scrollToTarget(hashId);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToTarget]);

  // Handle direct load with hash
  useEffect(() => {
    if (window.location.hash) {
      scrollToTarget(window.location.hash.slice(1));
    }
  }, [scrollToTarget]);

  const navigate = useCallback(
    (nextRoute: AppRoute, options?: NavigateOptions) => {
      const hashPart = options?.sectionId ? `#${options.sectionId}` : '';
      const targetUrl = `${nextRoute}${hashPart}`;

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }

      setRoute(nextRoute);
      scrollToTarget(options?.sectionId);
    },
    [scrollToTarget],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#090D12] text-[#F5F7FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#39A9FF] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header currentRoute={route} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          {route === '/' && <HomePage onNavigate={navigate} />}
          {route === '/formula' && <FormulaPage onNavigate={navigate} />}
          {route === '/company' && <CompanyPage onNavigate={navigate} />}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
