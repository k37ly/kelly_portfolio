import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';

type DrawerState = 'closed' | 'preview' | 'pinned';
type Entry = { target: HTMLElement; title: string };

const accents = {
  bayer: 'aria-[current=location]:bg-[#cde9eb] aria-[current=location]:text-[#173c40]',
  alice: 'aria-[current=location]:bg-[#352350] aria-[current=location]:text-[#dec5ff]',
  blue: 'aria-[current=location]:bg-[#15364e] aria-[current=location]:text-[#a1dfff]',
};
type CaseFrame = keyof typeof accents;

function collectEntries(frame: Element, caseFrame: CaseFrame): Entry[] {
  const selector = 'h1, h2, h3, section[id], [data-toc-title]';
  const candidates = frame.querySelectorAll<HTMLElement>(selector);
  const representedHeadings = new Set<HTMLElement>();
  const entries: Entry[] = [];
  for (const target of candidates) {
    if (target.closest('[hidden], [aria-hidden="true"], [data-toc-ignore]') || !target.getClientRects().length) continue;
    if (representedHeadings.has(target)) continue;
    const isHeading = target.matches('h1, h2, h3');
    const heading = isHeading ? target : target.querySelector<HTMLElement>('h1, h2, h3');
    const labelledBy = target.getAttribute('aria-labelledby');
    const label = labelledBy?.split(/\s+/).map((id) => document.getElementById(id)?.textContent).join(' ');
    const title = (target.dataset.tocTitle?.trim() || label?.trim() || target.getAttribute('aria-label')?.trim()
      || heading?.textContent?.trim() || target.id.replace(/[-_]+/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!title || /^(заказчик|роль|время)(?:\s*:|$)/iu.test(title)) continue;
    if (heading && !isHeading && heading.textContent?.replace(/\s+/g, ' ').trim() === title) representedHeadings.add(heading);
    if (!target.id) {
      const nodeId = target.dataset.nodeId?.replace(/[^a-z0-9]+/gi, '-');
      const base = `${caseFrame}-toc-${nodeId || entries.length + 1}`;
      let id = base;
      for (let suffix = 2; document.getElementById(id); suffix++) id = `${base}-${suffix}`;
      target.id = id;
    }
    target.dataset.caseTocAnchor = '';
    entries.push({ target, title });
  }
  return entries;
}

export default function CaseContents({ caseFrame }: { caseFrame: CaseFrame }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeId, setActiveId] = useState('');
  const [drawer, setDrawer] = useState<DrawerState>('closed');
  const container = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const expanded = drawer !== 'closed';
  const light = caseFrame === 'bayer';
  const navId = `${caseFrame}-contents`;

  useLayoutEffect(() => {
    const frame = document.querySelector(`[data-portfolio-frame="${caseFrame}"]`);
    if (!frame) return;
    const sections = collectEntries(frame, caseFrame);
    setEntries(sections);
    let pending = 0;
    function updateActive() {
      pending = 0;
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 12;
      const root = document.documentElement;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      let active = sections[0];
      for (const heading of sections) {
        if (heading.target.getBoundingClientRect().top <= top || atEnd) active = heading;
      }
      setActiveId(active?.target.id ?? '');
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
  }, [caseFrame]);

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

  if (!entries.length) return null;

  return (
    <aside
      ref={container}
      aria-label="Навигация по кейсу"
      className={`fixed right-3 top-[calc(clamp(58px,7.8125vw,112.5px)+16px)] z-40 sm:right-5 ${light ? 'text-[#203439]' : 'text-[#f3efff]'}`}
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
        aria-controls={navId}
        aria-expanded={expanded}
        className={`relative z-10 grid size-12 cursor-pointer place-items-center rounded-full border shadow-md transition-colors ${light ? 'border-[#637f82]/35 bg-[#f0fafb] hover:bg-[#d9f1f2]' : 'border-white/25 bg-[#1a1c2e] hover:bg-[#2b2d43]'}`}
        onClick={() => setDrawer((state) => state === 'pinned' ? 'closed' : 'pinned')}
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d={drawer === 'pinned' ? 'M6 6l12 12M18 6L6 18' : 'M2 12h4l3-5 4 10 3-5h6'} />
        </svg>
      </button>
      <nav
        id={navId}
        aria-labelledby={`${navId}-label`}
        inert={!expanded}
        className={`absolute right-0 top-0 flex max-h-[calc(100dvh-clamp(58px,7.8125vw,112.5px)-32px)] w-[min(290px,calc(100vw-24px))] flex-col rounded-[24px] border shadow-xl backdrop-blur-lg transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${light ? 'border-white bg-[#f0fafb]/95' : 'border-white/20 bg-[#101120]/95'} ${expanded ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-3 opacity-0'}`}
      >
        <p id={`${navId}-label`} className="px-4 pt-3 pb-2 pr-14 text-lg leading-7">Оглавление</p>
        <ol className="min-h-0 space-y-1 overflow-y-auto overscroll-contain p-2 pt-0">
          {entries.map(({ target, title }) => (
            <li key={target.id}>
              <a
                href={`#${target.id}`}
                aria-current={target.id === activeId ? 'location' : undefined}
                className={`flex min-h-11 items-center gap-2.5 rounded-2xl px-3 py-2 text-base leading-snug focus-visible:outline-offset-[-2px] ${light ? 'hover:bg-[#e0eff0]' : 'hover:bg-white/10'} ${accents[caseFrame]}`}
                onClick={(event) => jump(event, target)}
              >
                <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${target.id === activeId ? 'bg-current' : light ? 'bg-[#658084]' : 'bg-[#9094aa]'}`} />
                <span className="min-w-0 [overflow-wrap:anywhere]">{title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}
