import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { normalizePathname } from '../data/seoConfig';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

function scrollToTarget(hash?: string) {
  if (hash) {
    const id = hash.replace(/^#/, '');
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePathname(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
      scrollToTarget(window.location.hash || undefined);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === 'undefined') return;
    const url = new URL(to, window.location.origin);
    const nextPath = normalizePathname(url.pathname);
    const currentPath = normalizePathname(window.location.pathname);
    const fullTarget = `${nextPath}${url.search}${url.hash}`;

    if (nextPath !== currentPath || url.hash !== window.location.hash) {
      if (options?.replace) {
        window.history.replaceState({}, '', fullTarget);
      } else {
        window.history.pushState({}, '', fullTarget);
      }
    }

    setPathname(nextPath);
    scrollToTarget(url.hash || undefined);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function AppLink({ to, onClick, target, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      target === '_blank' ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('mailto:') || to.startsWith('tel:')) {
      return;
    }

    event.preventDefault();
    navigate(to);
  }

  return <a href={to} target={target} onClick={handleClick} {...rest} />;
}
