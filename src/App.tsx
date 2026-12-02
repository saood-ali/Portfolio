import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { Layout } from './components/Layout';
import { getPageMeta, matchProject } from './lib/meta';
import { HomePage } from './pages/HomePage';
import { ProjectPage } from './pages/ProjectPage';

export function App({ initialPath }: { initialPath?: string }) {
  const [pathname, setPathname] = useState<string>(() =>
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (desc) desc.content = meta.description;
  }, [pathname]);

  const navigate = useCallback((href: string, event?: MouseEvent<HTMLAnchorElement>) => {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) return;
    event?.preventDefault();

    const url = new URL(href, window.location.origin);
    const currentNormalized = window.location.pathname.replace(/\/+$/, '') || '/';
    const targetNormalized = url.pathname.replace(/\/+$/, '') || '/';

    if (currentNormalized !== targetNormalized) {
      window.history.pushState({}, '', `${url.pathname}${url.hash}`);
      setPathname(url.pathname);
    } else if (url.hash) {
      window.history.replaceState({}, '', `${url.pathname}${url.hash}`);
    }

    window.requestAnimationFrame(() => {
      if (url.hash) {
        const target = document.getElementById(url.hash.slice(1));
        if (target) {
          target.scrollIntoView();
          return;
        }
      }
      window.scrollTo({ top: 0 });
    });
  }, []);

  const project = matchProject(pathname);

  return (
    <Layout onNavigate={navigate}>
      {project ? <ProjectPage project={project} onNavigate={navigate} /> : <HomePage onNavigate={navigate} />}
    </Layout>
  );
}
