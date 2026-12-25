import { FrameImage, LoopingGif, DemoSlot } from '../FrameMedia';
const imgProperty1Default = "/assets/bb6750b1067ed9fe.svg";
const img94C84Be3F692A2810F34A0C1Ed093708437Dfaf492Fe94162A58ECf6C81160F6B1Copy1 = "/assets/6fa16fa9f9ce0bff.png";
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
  return (
    <div className="bg-black content-stretch flex flex-col gap-[351.75px] items-center pb-[90px] pt-[160px] px-[106.5px] relative size-full" data-node-id="1:16719" data-name="contacts" data-portfolio-frame="contacts">
      
      <div className="content-stretch flex flex-col gap-[67.5px] items-center relative shrink-0 w-full" data-node-id="1:16721">
        <div className="absolute h-[531px] left-[786.75px] top-[197.25px] w-[1039.5px]" data-node-id="1:16722" data-name="94c84be3f692a2810f34a0c1ed093708_43кнууне7dfaf49-2fe9-4162-a58e-cf6c81160f6b (1) copy 2">
          <div className="absolute inset-[0_0.87%_0_44.88%]" data-node-id="I1:16722;1:8389" data-name="94c84be3f692a2810f34a0c1ed093708_43кнууне7dfaf49-2fe9-4162-a58e-cf6c81160f6b (1) copy 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <FrameImage alt="" className="absolute h-[143.5%] left-[-1.4%] max-w-none top-[-13.84%] w-[108.84%]" src={img94C84Be3F692A2810F34A0C1Ed093708437Dfaf492Fe94162A58ECf6C81160F6B1Copy1} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[70.5px] items-start relative shrink-0" data-node-id="1:16723">
          <div className="content-stretch flex gap-[11.632px] items-center relative shrink-0" data-node-id="1:16724">
            <div className="h-[130.355px] relative shrink-0 w-[148.372px]" data-node-id="1:16725" data-name="Vector">
              <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
            </div>
            <div className="[word-break:break-word] content-stretch flex [font-family:var(--face-3270-semi-condensed-condensed)] items-center not-italic relative shrink-0 text-[53.173px] text-white whitespace-nowrap" data-node-id="1:16726">
              <p className="leading-[normal] relative shrink-0" data-node-id="1:16727">
                Телеграмм:
              </p>
              <a className="block cursor-pointer leading-[0] relative shrink-0" href="https://t.me/K37ly" data-node-id="1:16728" target="_blank" rel="noopener noreferrer">
                <p className="leading-[normal]">@K37LY</p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="1:16729">
            <div className="relative shrink-0 size-[130.356px]" data-node-id="1:16730" data-name="Vector">
              <div className="absolute inset-[-2.88%]">
                <FrameImage alt="" className="block max-w-none size-full" src={imgVector1} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex [font-family:var(--face-3270-semi-condensed-condensed)] items-center leading-[normal] not-italic relative shrink-0 text-[53.173px] text-white whitespace-nowrap" data-node-id="1:16731">
              <p className="relative shrink-0" data-node-id="1:16732">
                Номер:
              </p>
              <a className="relative shrink-0" data-node-id="1:16733" href="tel:+79855453875">
                +8 985 545 38-75
              </a>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}