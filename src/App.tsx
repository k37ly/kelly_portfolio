import { lazy, Suspense, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import Home from './frames/home';
import Projects from './frames/projects';
import CaseContents from './CaseContents';
import './portfolio.css';

const pages = {
  '/': { title: 'Алексей Пешков — портфолио', color: '#1b1a1a' },
  '/projects': { title: 'Рабочие проекты', color: '#1b1a1a', Frame: Projects },
  '/about': { title: 'Про меня', color: '#292526', Frame: lazy(() => import('./frames/about')) },
  '/contacts': { title: 'Контакты', color: '#1b1a1a', Frame: lazy(() => import('./frames/contacts')) },
  '/case-blue': { title: 'Приложение для нейроинтерфейса', color: '#0b0b17', Frame: lazy(() => import('./frames/blue')) },
  '/case-alice': { title: 'Дом с Алисой', color: '#060d17', Frame: lazy(() => import('./frames/alice')) },
  '/case-bayer': { title: 'Кардиотека Bayer', color: '#f0fafb', Frame: lazy(() => import('./frames/bayer')) },
  '/flow-blue': { title: 'Пользовательский путь — нейроинтерфейс', color: '#0b0b17', Frame: lazy(() => import('./frames/flowblue')) },
  '/flow-alice': { title: 'Пользовательский путь — Дом с Алисой', color: '#090e1d', Frame: lazy(() => import('./frames/flowalice')) },
};
type PagePath = keyof typeof pages;

const navigation = [
  { href: '/about', title: 'Про меня' },
  { href: '/projects', title: 'Рабочие проекты' },
  { href: '/contacts', title: 'Контакты' },
];

const caseFrames = { '/case-blue': 'blue', '/case-alice': 'alice', '/case-bayer': 'bayer' } as const;

function currentPath(): PagePath {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  return Object.hasOwn(pages, path) ? path as PagePath : '/';
}

function Header({ path }: { path: PagePath }) {
  const light = path === '/case-bayer';
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border border-white/15 ${light ? 'text-[#211f20]' : 'text-white'}`}>
      <nav aria-label="Главное меню" className="mx-auto flex h-full max-w-[1440px] items-center gap-[clamp(6px,3.05vw,44px)] px-[clamp(8px,3.125vw,45px)]">
        <a className="grid min-h-11 min-w-11 shrink-0 place-items-center rounded-full" href="/" aria-label="На главную" aria-current={path === '/' ? 'page' : undefined}>
          <img className="site-logo" src="/assets/bb6750b1067ed9fe.svg" width="64" height="64" alt="" />
        </a>
        {navigation.map(({ href, title }, index) => (
          <a key={href} href={href} aria-current={path === href ? 'page' : undefined}
            className={`flex min-h-11 items-center rounded-xl px-[clamp(3px,0.7vw,10px)] hover:text-[#ffa435] ${index === 2 ? 'ml-auto' : ''}`}>{title}</a>
        ))}
      </nav>
    </header>
  );
}

function ReferenceFrame({ path, children, zoomed = false }: { path: PagePath; children: ReactNode; zoomed?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(() => Math.min(window.innerWidth, 1440));
  const narrowLayout = width <= 700 && ['/projects', '/about', '/contacts'].includes(path);
  const base = narrowLayout ? 640 : 1440;
  const scale = zoomed ? Math.max(0.78, width / base) : width / base;
  useLayoutEffect(() => {
    if (!host.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(Math.min(entry.contentRect.width, 1440));
    });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={host} className={`relative mx-auto max-w-[1440px] ${zoomed ? 'overflow-x-auto' : 'overflow-x-clip'}`}
      tabIndex={zoomed ? 0 : undefined} aria-label={zoomed ? 'Увеличенная схема; прокрутите вправо для просмотра' : undefined}>
      <div className="reference-frame mx-auto" style={{ width: base, zoom: scale, '--frame-scale': scale } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}

function FlowControls({ path, zoomed, toggle }: { path: PagePath; zoomed: boolean; toggle: () => void }) {
  const blue = path === '/flow-blue';
  return (
    <div className="flow-controls z-20 flex items-center justify-end gap-2">
      <button type="button" className="min-h-11 cursor-pointer rounded-[18px] border border-white/30 px-3 text-base sm:hidden" onClick={toggle} aria-pressed={zoomed}>
        {zoomed ? 'Вся схема' : 'Увеличить'}
      </button>
      <a className={`flex min-h-11 items-center rounded-[18px] px-3 ${blue ? 'bg-[#60a2cd] text-[#0b0b17]' : 'bg-[#7846f1] text-white'}`}
        href={blue ? '/case-blue' : '/case-alice'} aria-label="Вернуться в кейс" data-flow-return>Вернутся в файл</a>
    </div>
  );
}

export default function App() {
  const [path, setPath] = useState(currentPath);
  const [zoomed, setZoomed] = useState(false);
  const main = useRef<HTMLElement>(null);
  const positions = useRef<Partial<Record<PagePath, number>>>({});
  const destinationScroll = useRef(0);
  const didNavigate = useRef(false);
  const page = pages[path];
  const Frame = 'Frame' in page ? page.Frame : null;
  const isFlow = path.startsWith('/flow-');
  const caseFrame = path in caseFrames ? caseFrames[path as keyof typeof caseFrames] : null;

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const onPop = () => {
      const next = currentPath();
      destinationScroll.current = positions.current[next] ?? 0;
      didNavigate.current = true;
      setZoomed(false);
      setPath(next);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    document.title = path === '/' ? page.title : `${page.title} — Алексей Пешков`;
    if (didNavigate.current) main.current?.focus({ preventScroll: true });
    window.scrollTo({ top: destinationScroll.current, behavior: 'instant' });
  }, [path, page.title]);

  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.shiftKey || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!target || target.target === '_blank' || target.hasAttribute('download')) return;
    const href = target.getAttribute('href') ?? '';
    if (href.startsWith('#')) {
      const section = document.getElementById(href.slice(1));
      if (!section) return;
      event.preventDefault();
      section.scrollIntoView({ block: 'start' });
      return;
    }
    if (!Object.hasOwn(pages, href)) return;
    event.preventDefault();
    const next = href as PagePath;
    positions.current[path] = window.scrollY;
    const returns = target.hasAttribute('data-flow-return');
    if (returns && history.state?.fromCase === next) {
      history.back();
      return;
    }
    destinationScroll.current = returns ? positions.current[next] ?? 0 : 0;
    if (next === path) {
      window.scrollTo({ top: 0 });
      return;
    }
    didNavigate.current = true;
    if (returns) history.replaceState(null, '', next);
    else history.pushState(next.startsWith('/flow-') ? { fromCase: path } : null, '', next);
    setZoomed(false);
    setPath(next);
  }

  return (
    <div className="min-h-dvh font-display text-white" style={{ backgroundColor: page.color }} onClick={navigate}>
      <Header path={path} />
      <main ref={main} id="main" className="relative min-h-dvh outline-none" tabIndex={-1}>
        {(path === '/contacts' || path === '/projects') && <h1 className="sr-only">{page.title}</h1>}
        {isFlow && <>
          <h1 className="sr-only">{page.title}</h1>
          <FlowControls path={path} zoomed={zoomed} toggle={() => setZoomed((value) => !value)} />
        </>}
        <Suspense fallback={<p className="px-6 pt-36" role="status">Загрузка страницы…</p>}>
          {Frame ? (
            <>
              <ReferenceFrame key={path} path={path} zoomed={zoomed}>
                <Frame />
                <RestoreScroll position={destinationScroll.current} />
              </ReferenceFrame>
              {caseFrame && <CaseContents key={caseFrame} caseFrame={caseFrame} />}
            </>
          ) : (
            <>
              <ReferenceFrame path="/"><Home /></ReferenceFrame>
              <section className="home-projects" aria-labelledby="home-projects-heading">
                <h2 id="home-projects-heading" className="mx-auto w-[85%] max-w-[1227px] text-[clamp(25px,4vw,60px)]">Мои проекты</h2>
                <ReferenceFrame path="/projects"><Projects /></ReferenceFrame>
              </section>
            </>
          )}
        </Suspense>
      </main>
    </div>
  );
}

function RestoreScroll({ position }: { position: number }) {
  useLayoutEffect(() => {
    if (position) window.scrollTo({ top: position, behavior: 'instant' });
  }, [position]);
  return null;
}
