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

    if (currentNormalized !== targetNormalized || window.location.hash !== url.hash) {
      window.history.pushState(null, '', `${url.pathname}${url.hash}`);
    }
    if (currentNormalized !== targetNormalized) setPathname(url.pathname);

    window.requestAnimationFrame(() => {
      const target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
      (target ?? document.getElementById('main'))?.focus({ preventScroll: true });
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0 });
    });
  }, []);

  const project = matchProject(pathname);

  return (
    <Layout onNavigate={navigate}>
      {project ? <ProjectPage project={project} onNavigate={navigate} /> : <HomePage onNavigate={navigate} />}
    </Layout>
  );
}
