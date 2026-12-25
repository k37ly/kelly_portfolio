import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';

type DrawerState = 'closed' | 'preview' | 'pinned';

export default function BayerContents() {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [activeId, setActiveId] = useState('');
  const [drawer, setDrawer] = useState<DrawerState>('closed');
  const container = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const expanded = drawer !== 'closed';

  useLayoutEffect(() => {
    const frame = document.querySelector('[data-portfolio-frame="bayer"]');
    if (!frame) return;
    const sections = Array.from(frame.querySelectorAll<HTMLElement>('h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]'));
    setHeadings(sections);
    let pending = 0;
    function updateActive() {
      pending = 0;
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 12;
      const root = document.documentElement;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      let active = sections[0];
      for (const heading of sections) {
        if (heading.getBoundingClientRect().top <= top || atEnd) active = heading;
      }
      setActiveId(active?.id ?? '');
    }
    function scheduleUpdate() {
      if (!pending) pending = requestAnimationFrame(updateActive);
    }
    updateActive();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(frame);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(pending);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (container.current?.contains(document.activeElement)) toggle.current?.focus();
      setDrawer('closed');
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setDrawer('closed');
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [expanded]);

  function jump(event: MouseEvent<HTMLAnchorElement>, heading: HTMLElement) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
    setDrawer('closed');
  }

  return (
    <aside
      ref={container}
      aria-label="Навигация по кейсу"
      className="fixed right-3 top-[calc(clamp(58px,7.8125vw,112.5px)+16px)] z-40 text-[#203439] sm:right-5"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setDrawer((state) => state === 'closed' ? 'preview' : state);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && !container.current?.contains(document.activeElement)) {
          setDrawer((state) => state === 'preview' ? 'closed' : state);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
          setDrawer((state) => state === 'preview' ? 'closed' : state);
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-label={drawer === 'pinned' ? 'Свернуть оглавление' : 'Оглавление'}
        aria-controls="bayer-contents"
        aria-expanded={expanded}
        className="relative z-10 grid size-12 cursor-pointer place-items-center rounded-full border border-[#637f82]/35 bg-[#f0fafb] shadow-md transition-colors hover:bg-[#d9f1f2]"
        onClick={() => setDrawer((state) => state === 'pinned' ? 'closed' : 'pinned')}
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d={drawer === 'pinned' ? 'M6 6l12 12M18 6L6 18' : 'M2 12h4l3-5 4 10 3-5h6'} />
        </svg>
      </button>
      <nav
        id="bayer-contents"
        aria-labelledby="bayer-contents-label"
        inert={!expanded}
        className={`absolute right-0 top-0 flex max-h-[calc(100dvh-clamp(58px,7.8125vw,112.5px)-32px)] w-[min(290px,calc(100vw-24px))] flex-col rounded-[24px] border border-white bg-[#f0fafb]/95 shadow-xl backdrop-blur-lg transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${expanded ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-3 opacity-0'}`}
      >
        <p id="bayer-contents-label" className="px-4 pt-3 pb-2 pr-14 text-lg leading-7">Оглавление</p>
        <ol className="min-h-0 space-y-1 overflow-y-auto overscroll-contain p-2 pt-0">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={heading.id === activeId ? 'location' : undefined}
                className="flex min-h-11 items-center gap-2.5 rounded-2xl px-3 py-2 text-base leading-snug break-words hover:bg-[#e0eff0] focus-visible:outline-offset-[-2px] aria-[current=location]:bg-[#cde9eb] aria-[current=location]:text-[#173c40]"
                onClick={(event) => jump(event, heading)}
              >
                <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${heading.id === activeId ? 'bg-[#24636a]' : 'bg-[#658084]'}`} />
                <span className="min-w-0">{heading.textContent?.replace(/\s+/g, ' ').trim()}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
