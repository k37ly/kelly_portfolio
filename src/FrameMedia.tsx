import { useEffect, useState, type ComponentPropsWithoutRef } from 'react';

type ImageProps = ComponentPropsWithoutRef<'img'>;

export function FrameImage({ alt = '', className, loading = 'lazy', ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className={`${className ?? ''} grid place-items-center bg-[#333] text-white`} role="img" aria-label={alt || 'Изображение недоступно'}>—</span>;
  }
  return <img {...props} alt={alt} className={className} loading={loading} decoding="async" onError={() => setFailed(true)} />;
}

export function NdaCoverMark() {
  return (
    <FrameImage
      src="/assets/45ddf59b4ca27261.svg"
      alt="НДА"
      loading="eager"
      className="mt-[0.12em] size-[0.89em] shrink-0 brightness-[1.6]"
    />
  );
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

const demoSources: Record<string, string> = {
  'alice-11188': '/media/alice/4.mp4',
  'alice-11191': '/media/alice/8.mp4',
  'alice-11213': '/media/alice/11.mp4',
  'alice-11216': '/media/alice/6.mp4',
  'alice-11239': '/media/alice/2.mp4',
  'alice-11242': '/media/alice/7.mp4',
};

export function DemoSlot({ slot, className, ...props }: ComponentPropsWithoutRef<'div'> & { slot: string }) {
  const [failed, setFailed] = useState(false);
  const [motion] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const src = demoSources[slot];
  return (
    <div {...props} className={`${className ?? ''} overflow-clip`}>
      {src && !failed ? /\.gif(?:$|\?)/i.test(src) ? (
        motion && <FrameImage src={src} alt="Анимация интерфейса" className="size-full object-contain" />
      ) : (
        <video aria-label="Демонстрация интерфейса" className="block size-full bg-black object-contain" src={src} preload="metadata" autoPlay={motion} controls={!motion} loop muted playsInline onError={() => setFailed(true)} />
      ) : failed ? (
        <span className="grid size-full place-items-center bg-black px-2 text-center font-display text-sm text-white" role="status">Видео недоступно</span>
      ) : (
        <span className="sr-only">Исходный файл демонстрации не приложен.</span>
      )}
    </div>
  );
}
