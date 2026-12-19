import { lazy, useEffect, useRef, useState, type MutableRefObject, type ReactNode } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import FrontPage from '@/pages/FrontPage';
import { Layout } from './Layout';

const CoverStory = lazy(() => import('@/pages/CoverStory'));
const Technology = lazy(() => import('@/pages/Technology'));
const ProjectArticle = lazy(() => import('@/pages/ProjectArticle'));
const Skills = lazy(() => import('@/pages/Skills'));
const Achievements = lazy(() => import('@/pages/Achievements'));
const Journey = lazy(() => import('@/pages/Journey'));
const SundayColumn = lazy(() => import('@/pages/SundayColumn'));
const Classifieds = lazy(() => import('@/pages/Classifieds'));
const DesignSystem = lazy(() => import('@/pages/DesignSystem'));
const NotFound = lazy(() => import('@/pages/NotFound'));

interface RoutePageProps {
  title: string;
  isInitialMountRef: MutableRefObject<boolean>;
  children: ReactNode;
}

function RoutePage({ title, isInitialMountRef, onAnnounce, children }: RoutePageProps & { onAnnounce: (msg: string) => void }) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    onAnnounce(title);

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }

    const heading = document.getElementById('page-heading');
    if (heading instanceof HTMLElement) {
      heading.focus();
    }
  }, [title, pathname, isInitialMountRef, onAnnounce]);

  return <>{children}</>;
}

function AppRoutes() {
  const isInitialMountRef = useRef(true);
  const [routeAnnouncement, setRouteAnnouncement] = useState('');

  return (
    <>
      <div role="status" aria-live="polite" className="sr-only">
        {routeAnnouncement}
      </div>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <RoutePage title="The Nitya Times | Nitya Gosain, Developer" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <FrontPage />
              </RoutePage>
            }
          />
          <Route
            path="/cover-story"
            element={
              <RoutePage title="Cover Story — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <CoverStory />
              </RoutePage>
            }
          />
          <Route
            path="/technology"
            element={
              <RoutePage title="Technology — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <Technology />
              </RoutePage>
            }
          />
          <Route
            path="/technology/:projectId"
            element={
              <RoutePage title="Technology Dispatch — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <ProjectArticle />
              </RoutePage>
            }
          />
          <Route
            path="/skills"
            element={
              <RoutePage title="Skills — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <Skills />
              </RoutePage>
            }
          />
          <Route
            path="/achievements"
            element={
              <RoutePage title="Achievements — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <Achievements />
              </RoutePage>
            }
          />
          <Route
            path="/journey"
            element={
              <RoutePage title="My Journey — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <Journey />
              </RoutePage>
            }
          />
          <Route
            path="/sunday-column"
            element={
              <RoutePage title="The Sunday Column — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <SundayColumn />
              </RoutePage>
            }
          />
          <Route
            path="/classifieds"
            element={
              <RoutePage title="Classifieds — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <Classifieds />
              </RoutePage>
            }
          />
          <Route
            path="/design"
            element={
              <RoutePage title="Design System — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <DesignSystem />
              </RoutePage>
            }
          />
          <Route
            path="*"
            element={
              <RoutePage title="Page Not Found — The Nitya Times" isInitialMountRef={isInitialMountRef} onAnnounce={setRouteAnnouncement}>
                <NotFound />
              </RoutePage>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export function Router() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
