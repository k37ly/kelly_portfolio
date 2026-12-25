import { useEffect, useRef, useState } from 'react';
import { FrameImage } from './FrameMedia';

const portraitMask = 'url("/assets/a470a39fcbf86eb5.svg")';
const smoothStep = (t: number) => t * t * (3 - 2 * t);

export default function PortraitSlider() {
  const [value, setValue] = useState(0);
  const [playing, setPlaying] = useState(false);
  const animation = useRef(0);
  const progress = value / 100;
  const starTravel = 362.25 * progress;

  useEffect(() => () => cancelAnimationFrame(animation.current), []);

  function stop() {
    cancelAnimationFrame(animation.current);
    setPlaying(false);
  }

  function play() {
    if (playing) {
      stop();
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let start: number | undefined;
    setValue(0);
    setPlaying(true);
    function advance(now: number) {
      start ??= now;
      const seconds = (now - start) / 1000;
      const fraction = seconds < 2 ? 0
        : seconds < 6 ? smoothStep((seconds - 2) / 4)
        : seconds < 7 ? 1
        : seconds < 9 ? 1 - smoothStep((seconds - 7) / 2)
        : 0;
      setValue(fraction * 100);
      if (seconds < 9.5) animation.current = requestAnimationFrame(advance);
      else setPlaying(false);
    }
    animation.current = requestAnimationFrame(advance);
  }

  return (
    <div className="group/portrait relative h-[581.25px] w-[531px] shrink-0 drop-shadow-[0px_3px_1.5px_#00000085] [--portrait-hit:max(64px,calc(44px/var(--frame-scale,1)))] max-[700px]:z-10" data-node-id="1:16126">
      <div className="absolute contents left-[-15px] top-0" data-node-id="I1:16126;1:8195" data-name="Mask group">
        <div className="absolute h-[580.5px] left-[-110.25px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[95.25px_11.25px] mask-size-[535.5px_548.25px] top-[-11.25px] w-[752.736px]" data-node-id="I1:16126;1:8197" style={{ maskImage: 'url("/assets/5c1b68c235eb1741.svg")' }} data-name="image 304">
          <FrameImage alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/assets/dbd15b0d1badaded.png" />
        </div>
      </div>
      <div className="absolute contents inset-[10.97%_10.59%_12.9%_5.65%]" data-node-id="I1:16126;1:8198">
        <div
          className="absolute left-0 top-[39.75px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[30px_24px] mask-size-[444.75px_442.5px]"
          data-node-id="I1:16126;1:8200"
          style={{ maskImage: portraitMask, right: `${89.41 - 73.45 * progress}%`, aspectRatio: `${75 + 520 * progress} / 607` }}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <FrameImage alt="" loading="eager" className="absolute h-[99.94%] left-0 max-w-none top-0" style={{ width: `${892.06 * 75 / (75 + 520 * progress)}%` }} src="/assets/afb55f56470ac82c.png" />
          </div>
        </div>
        <div
          className="absolute right-0 top-[39.75px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[444.75px_442.5px]"
          data-node-id="I1:16126;1:8202"
          style={{ maskImage: portraitMask, left: `${10.59 + 72.74 * progress}%`, aspectRatio: `${633 - 515 * progress} / 607`, maskPosition: `${-26.25 - 386.25 * progress}px 24px` }}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <FrameImage
              alt=""
              loading="eager"
              className="absolute h-[99.94%] max-w-none top-0"
              style={{
                width: `${105.69 * 633 / (633 - 515 * progress)}%`,
                left: `${(-11.85 * 633 * (1 - progress) - 500 * 118 * progress) / (633 - 515 * progress)}%`,
              }}
              src="/assets/35386b3d25b7f08a.png"
            />
          </div>
        </div>
        <div className="absolute h-[442.5px] left-[30px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[444.75px_442.5px] top-[63.75px] w-[444.75px]" data-node-id="I1:16126;1:8203" style={{ maskImage: portraitMask }} data-name="Mask group">
          <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" style={{ opacity: 1 - progress }} src="/assets/c2755a0e3b05423c.svg" />
          <div className="absolute inset-0" style={{ opacity: progress }}>
            <FrameImage alt="" loading="eager" className="absolute block inset-0 max-w-none origin-top-left scale-75" src="/assets/984013c1304600c0.svg" />
          </div>
        </div>
      </div>
      <div className="absolute left-[30px] size-[442.5px] top-[63.75px]" data-node-id="I1:16126;1:8206">
        <div className="absolute inset-[-3.26%_-3.66%_-4.21%_-3.72%]">
          <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" style={{ opacity: 1 - progress }} src="/assets/76c0ad001023f8ed.svg" />
          <div className="absolute inset-0" style={{ opacity: progress }}>
            <FrameImage alt="" loading="eager" className="absolute block inset-0 max-w-none origin-top-left scale-75" src="/assets/e045bc7b0e33a9d1.svg" />
          </div>
        </div>
      </div>
      <div aria-hidden className="absolute bg-[#3b3733] inset-[96.39%_13.98%_0.77%_10.59%]" data-node-id="I1:16126;1:8207" />
      <div aria-hidden className="absolute inset-[96.39%_84.32%_0.77%_10.59%]" data-node-id="I1:16126;1:8208" style={{ backgroundImage: 'linear-gradient(90.22842623355287deg, rgb(94, 79, 89) 0.12152%, rgb(91, 78, 87) 40.503%, rgb(120, 68, 15) 87.847%)' }} />
      <div aria-hidden className="absolute bottom-[0.77%] left-[83.25px] top-[96.39%] bg-linear-to-r from-[#ba6929] to-[#ffcc67]" style={{ width: starTravel }} />
      <div aria-hidden className="pointer-events-none absolute left-[36.75px] size-[93.75px] top-[521.25px]" data-node-id="I1:16126;1:8209" data-name="ph:star-four-fill" style={{ translate: `${starTravel}px` }}>
        <div className="absolute inset-[0_0_-0.12%_0]">
          <FrameImage alt="" className="block max-w-none size-full" src="/assets/972d2e22e7bd12f9.svg" />
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={value}
        aria-label="Портрет: от фотографии к иллюстрации"
        aria-valuetext={value === 0 ? 'Фотография' : value === 100 ? 'Иллюстрация' : `${Math.round(value)}% иллюстрации`}
        className="absolute top-[568.125px] z-10 m-0 h-[var(--portrait-hit)] w-[calc(362.25px+var(--portrait-hit))] -translate-y-1/2 cursor-grab touch-pan-y appearance-none rounded-full bg-transparent [left:calc(83.625px_-_var(--portrait-hit)/2)] active:cursor-grabbing focus-visible:outline-[#ffcc67] [&::-moz-range-thumb]:size-[var(--portrait-hit)] [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:size-[var(--portrait-hit)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-transparent"
        onPointerDown={(event) => {
          stop();
          event.currentTarget.focus({ preventScroll: true });
        }}
        onChange={(event) => {
          stop();
          setValue(event.currentTarget.valueAsNumber);
        }}
      />
      <button
        type="button"
        aria-label={playing ? 'Остановить анимацию портрета' : 'Показать анимацию портрета'}
        aria-pressed={playing}
        className="pointer-events-none absolute right-2 top-2 z-10 grid size-[var(--portrait-hit)] cursor-pointer place-items-center rounded-full border border-[#c99559] bg-[#2c221d] text-[#ffdc97] opacity-0 group-hover/portrait:pointer-events-auto group-hover/portrait:opacity-100 group-focus-within/portrait:pointer-events-auto group-focus-within/portrait:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100 motion-reduce:hidden"
        onClick={play}
      >
        <svg aria-hidden="true" className="size-[calc(20px/var(--frame-scale,1))]" viewBox="0 0 24 24" fill="currentColor">
          <path d={playing ? 'M6 5h4v14H6zm8 0h4v14h-4z' : 'M8 5v14l12-7z'} />
        </svg>
      </button>
    </div>
  );
}
