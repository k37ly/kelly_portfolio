import { useEffect, useState, type ComponentPropsWithoutRef } from 'react';

type ImageProps = ComponentPropsWithoutRef<'img'>;

export function FrameImage({ alt = '', className, loading = 'lazy', ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className={`${className ?? ''} grid place-items-center bg-[#333] text-white`} role="img" aria-label={alt || 'Изображение недоступно'}>—</span>;
  }
  return <img {...props} alt={alt} className={className} loading={loading} decoding="async" onError={() => setFailed(true)} />;
}

export function LoopingGif({ altText, ...props }: ImageProps & { altText: string }) {
  const [reduceMotion, setReduceMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const src = reduceMotion ? props.src?.replace(/\.png$/, '-still.png') : props.src;
  return <FrameImage key={src} {...props} src={src} alt={altText} />;
}

// Add the original files to public/media, then register their paths by slot.
// Example: 'alice-11188': '/media/alice-scenario.mp4'
const demoSources: Record<string, string> = {};

export function DemoSlot({ slot, className, ...props }: ComponentPropsWithoutRef<'div'> & { slot: string }) {
  const [failed, setFailed] = useState(false);
  const [motion] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const src = demoSources[slot];
  return (
    <div {...props} className={`${className ?? ''} overflow-clip`}>
      {src && !failed ? /\.gif(?:$|\?)/i.test(src) ? (
        motion && <FrameImage src={src} alt="Анимация интерфейса" className="size-full object-contain" />
      ) : (
        <video aria-label="Демонстрация интерфейса" className="size-full object-contain" src={src} autoPlay={motion} controls={!motion} loop muted playsInline onError={() => setFailed(true)} />
      ) : (
        <span className="sr-only">Исходный файл демонстрации не приложен.</span>
      )}
    </div>
  );
}
