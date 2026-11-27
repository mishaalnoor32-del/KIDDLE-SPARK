import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingPage } from './pages/LandingPage';
import type { AppRoute } from './types/kiddiespark';
import { useProfiles, useStars } from './utils/storage';

const SetupPage = lazy(() =>
  import('./pages/SetupPage').then((m) => ({ default: m.SetupPage }))
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const AlphabetPage = lazy(() =>
  import('./pages/AlphabetPage').then((m) => ({ default: m.AlphabetPage }))
);
const NumbersPage = lazy(() =>
  import('./pages/NumbersPage').then((m) => ({ default: m.NumbersPage }))
);
const ReadingPage = lazy(() =>
  import('./pages/ReadingPage').then((m) => ({ default: m.ReadingPage }))
);
const TracingPage = lazy(() =>
  import('./pages/TracingPage').then((m) => ({ default: m.TracingPage }))
);
const ColoringPage = lazy(() =>
  import('./pages/ColoringPage').then((m) => ({ default: m.ColoringPage }))
);
const ShapesPage = lazy(() =>
  import('./pages/ShapesPage').then((m) => ({ default: m.ShapesPage }))
);

const VALID_ROUTES = new Set<AppRoute>([
  '/',
  '/setup',
  '/dashboard',
  '/alphabet',
  '/numbers',
  '/reading',
  '/tracing',
  '/coloring',
  '/shapes',
]);

function getInitialRoute(): AppRoute {
  const path = window.location.pathname as AppRoute;
  return VALID_ROUTES.has(path) ? path : '/';
}

function LoadingFallback() {
  return (
    <div
      className="min-h-dvh flex items-center justify-center bg-background"
      role="status"
      aria-label="Loading KiddieSpark"
    >
      <div className="text-5xl animate-bounce" aria-hidden="true">
        🧸
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getInitialRoute);
  const { profiles, activeProfile, setActive, loading } = useProfiles();
  const stars = useStars(activeProfile?.id);

  const navigate = useCallback((next: AppRoute, replace = false) => {
    setRoute(next);
    if (window.location.pathname !== next) {
      if (replace) {
        window.history.replaceState(null, '', next);
      } else {
        window.history.pushState(null, '', next);
      }
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!VALID_ROUTES.has(window.location.pathname as AppRoute)) {
      window.history.replaceState(null, '', '/');
    }
    const onPopState = () => {
      const path = window.location.pathname as AppRoute;
      if (VALID_ROUTES.has(path)) {
        setRoute(path);
      } else {
        window.history.replaceState(null, '', '/');
        setRoute('/');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (loading) return;
    if (route !== '/' && route !== '/setup' && !activeProfile) {
      navigate('/setup', true);
    }
  }, [loading, route, activeProfile, navigate]);

  if (loading) {
    return <LoadingFallback />;
  }

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <LandingPage
            activeProfile={activeProfile}
            hasProfiles={profiles.length > 0}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/setup':
        return (
          <SetupPage
            profiles={profiles}
            activeProfile={activeProfile}
            onSelectProfile={setActive}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/dashboard':
        if (!activeProfile) {
          return (
            <SetupPage
              profiles={profiles}
              activeProfile={activeProfile}
              onSelectProfile={setActive}
              onNavigate={(r) => navigate(r)}
            />
          );
        }
        return (
          <DashboardPage
            activeProfile={activeProfile}
            stars={stars}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/alphabet':
        return (
          <AlphabetPage
            activeProfile={activeProfile}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/numbers':
        return (
          <NumbersPage
            activeProfile={activeProfile}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/reading':
        return (
          <ReadingPage
            activeProfile={activeProfile}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/tracing':
        return (
          <TracingPage
            activeProfile={activeProfile}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/coloring':
        return (
          <ColoringPage
            activeProfile={activeProfile}
            onNavigate={(r) => navigate(r)}
          />
        );
      case '/shapes':
        return (
          <ShapesPage
            activeProfile={activeProfile}
            onNavigate={(r) => navigate(r)}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<LoadingFallback />}>{renderPage()}</Suspense>
      </MotionConfig>
    </ErrorBoundary>
  );
}
