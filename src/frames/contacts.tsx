import { useState } from 'react';
import { FrameImage } from '../FrameMedia';
const imgProperty1Default = "/assets/bb6750b1067ed9fe.svg";
const imgVector = "/assets/59ac4bc5360dcd9c.svg";
const imgVector1 = "/assets/e6099a3dd9e4e618.svg";

type FrameProps = {
  className?: string;
  property1?: "2" | "1";
};

function Frame({ className, property1 = "2" }: FrameProps) {
  const is1 = property1 === "1";
  return (
    <button className={className || "content-stretch cursor-pointer flex h-[107px] items-center relative rounded-[30px]"} id={is1 ? "node-1_16398" : "node-1_16395"}>
      <div className={`content-stretch flex items-center justify-center px-[10px] relative rounded-[30px] shrink-0 ${is1 ? "" : "bg-[#fea335]"}`} id={is1 ? "node-1_16399" : "node-1_16396"}>
        <p className={`[word-break:break-word] [font-family:var(--face-3270-semi-condensed-condensed)] leading-[normal] not-italic relative shrink-0 text-[24px] text-left whitespace-nowrap ${is1 ? "text-white" : "text-[#352508]"}`} id={is1 ? "node-1_16400" : "node-1_16397"}>
          Про меня
        </p>
      </div>
    </button>
  );
}

type Frame1Props = {
  className?: string;
  property1?: "Default";
};

function Frame1({ className, property1 = "Default" }: Frame1Props) {
  return (
    <div className={className || "relative size-[64px]"} data-node-id="1:16196">
      <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgProperty1Default} />
    </div>
  );
}

export default function Contacts() {
  const [pinned, setPinned] = useState(false);

  return (
    <div className="group/contacts bg-black content-stretch flex flex-col gap-[351.75px] items-center overflow-clip pb-[90px] pt-[160px] px-[106.5px] relative size-full" data-node-id="1:16719" data-name="contacts" data-portfolio-frame="contacts" data-box-pinned={pinned}>
      <div
        id="contacts-hire-me"
        data-node-id="1:16722"
        className="pointer-events-none absolute -right-[85px] top-[353px] w-[564px] translate-x-[400px] transition-transform duration-500 ease-out motion-reduce:transition-none group-data-[box-pinned=true]/contacts:translate-x-0 group-has-[a:focus-visible]/contacts:translate-x-0 [@media(hover:hover)]:group-has-[[data-box-trigger]:hover]/contacts:translate-x-0 max-[700px]:-right-[48px] max-[700px]:top-[460px] max-[700px]:w-[400px] max-[700px]:translate-x-[292px]"
      >
        <FrameImage
          alt="Кот в картонной коробке с табличкой «Hire me?»"
          className="block aspect-[3008/2832] w-full object-contain"
          loading="eager"
          src="/assets/contact-hire-me.webp"
        />
      </div>
      <button
        type="button"
        data-box-trigger
        aria-label="Показать коробку с котом"
        aria-controls="contacts-hire-me"
        aria-pressed={pinned}
        onClick={() => setPinned((value) => !value)}
        className="absolute right-0 top-[570px] z-10 h-[185px] w-[max(50px,calc(44px/var(--frame-scale,1)))] cursor-pointer rounded-l-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ffa435] max-[700px]:top-[586px] max-[700px]:h-[145px]"
      />
      <div className="content-stretch flex flex-col gap-[67.5px] items-center relative shrink-0 w-full" data-node-id="1:16721">
        <div className="content-stretch flex flex-col gap-[70.5px] items-start relative shrink-0" data-node-id="1:16723">
          <div className="content-stretch flex gap-[11.632px] items-center relative shrink-0" data-node-id="1:16724" data-box-trigger>
            <div className="h-[130.355px] relative shrink-0 w-[148.372px]" data-node-id="1:16725" data-name="Vector">
              <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
            </div>
            <div className="[word-break:break-word] content-stretch flex [font-family:var(--face-3270-semi-condensed-condensed)] items-center not-italic relative shrink-0 text-[53.173px] text-white whitespace-nowrap" data-node-id="1:16726">
              <p className="leading-[normal] relative shrink-0" data-node-id="1:16727">
                Телеграмм:
              </p>
              <a className="flex min-h-[max(44px,calc(44px/var(--frame-scale,1)))] cursor-pointer items-center rounded-sm relative shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffa435]" href="https://t.me/K37ly" data-node-id="1:16728" target="_blank" rel="noopener noreferrer">
                <p className="leading-[normal]">@K37LY</p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="1:16729" data-box-trigger>
            <div className="relative shrink-0 size-[130.356px]" data-node-id="1:16730" data-name="Vector">
              <div className="absolute inset-[-2.88%]">
                <FrameImage alt="" className="block max-w-none size-full" src={imgVector1} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex [font-family:var(--face-3270-semi-condensed-condensed)] items-center leading-[normal] not-italic relative shrink-0 text-[53.173px] text-white whitespace-nowrap" data-node-id="1:16731">
              <p className="relative shrink-0" data-node-id="1:16732">
                Номер:
              </p>
              <a className="flex min-h-[max(44px,calc(44px/var(--frame-scale,1)))] items-center rounded-sm relative shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffa435]" data-node-id="1:16733" href="tel:+79855453875">
                +8 985 545 38-75
              </a>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
