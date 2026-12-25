import { useState, type ReactNode } from 'react';
import { FrameImage } from './FrameMedia';

const slidesMetadata = [
  { label: 'Дом с Алисой', href: '/case-alice' },
  { label: 'Кардиотека Bayer', href: '/case-bayer' },
  { label: 'Приложение для нейроинтерфейса', href: '/case-blue' },
];

export function Carousel({ arrows, slides }: { arrows: [string, string]; slides: ReactNode[] }) {
  const [current, setCurrent] = useState(1);
  const go = (step: number) => setCurrent((value) => (value + step + slides.length) % slides.length);
  return (
    <section aria-label="Карусель проектов" aria-roledescription="карусель" className="flex w-full flex-col items-center gap-[29.083px]"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        go(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className="relative h-[326.456px] w-full">
        <a className="absolute inset-0 isolate block overflow-clip rounded-[18px]" href={slidesMetadata[current].href} aria-label={`Открыть кейс «${slidesMetadata[current].label}»`}>
          {slides[current]}
        </a>
        {arrows.map((asset, index) => (
          <button key={asset} type="button" aria-label={index ? 'Следующий проект' : 'Предыдущий проект'}
            className={`absolute top-1/2 grid size-[133.055px] -translate-y-1/2 cursor-pointer place-items-center rounded-xl transition-transform duration-300 hover:scale-105 ${index ? 'right-0' : 'left-0'}`}
            onClick={() => go(index ? 1 : -1)}>
            <FrameImage src={asset} loading="eager" className={`size-full ${index ? 'rotate-180' : '-scale-y-100'}`} />
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{slidesMetadata[current].label} — {current + 1} из {slides.length}</p>
      <div className="flex items-center gap-[14.541px]">
        {slidesMetadata.map((slide, index) => (
          <button key={slide.href} type="button" aria-label={`Показать «${slide.label}»`} aria-pressed={index === current}
            onClick={() => setCurrent(index)} className="relative grid min-h-[48px] min-w-[36px] cursor-pointer place-items-start rounded-full">
            <span aria-hidden="true" className={`h-[34px] rounded-full ${index === current ? 'w-[58px] bg-[#ffa435]' : 'w-[34px] bg-black'}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
