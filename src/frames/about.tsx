import { FrameImage, LoopingGif, DemoSlot } from '../FrameMedia';
const imgProperty1Default = "/assets/bb6750b1067ed9fe.svg";
const imgEllipse1 = "/assets/43614d2794c5ded0.png";
const imgEllipse7882 = "/assets/d7ab9b5a1464f25c.png";
const imgLineMdLink = "/assets/098385dfc214cbb1.svg";
const imgLineMdLink1 = "/assets/5304bd2f12781af0.svg";
const imgLineMdLink2 = "/assets/517a4374aa4d7198.svg";
const imgLineMdLink3 = "/assets/7043b141ae126307.svg";
const imgVector169 = "/assets/b2727d6c68805654.svg";
const imgG43 = "/assets/ac71df0a80b60952.svg";
const imgG28 = "/assets/75ea3c7b2597850d.svg";
const imgEllipse7881 = "/assets/6de8512098cafafe.svg";
const imgEllipse7883 = "/assets/6ec1523afa11c1a4.svg";
const img = "/assets/e1febfeccea3cd78.svg";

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

function Frame2({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[467.25px] h-[112.5px] items-center justify-center relative w-[1440px]"} data-node-id="1:16144">
      <div className="content-stretch flex gap-[44.25px] items-center relative shrink-0" data-node-id="1:16145">
        <Frame1 className="block cursor-pointer relative shrink-0 size-[64px]" />
        <Frame className="content-stretch cursor-pointer flex h-[107px] items-center relative rounded-[30px] shrink-0" property1="1" />
        <a className="content-stretch cursor-pointer flex h-[112px] items-center relative rounded-[30px] shrink-0" data-node-id="1:16148">
          <div className="content-stretch flex items-center justify-center px-[10px] relative rounded-[30px] shrink-0" data-node-id="I1:16148;1:16399">
            <p className="[word-break:break-word] [font-family:var(--face-3270-semi-condensed-condensed)] leading-[normal] not-italic relative shrink-0 text-[24px] text-left text-white whitespace-nowrap" data-node-id="I1:16148;1:16400">
              Рабочие проекты
            </p>
          </div>
        </a>
        <button className="content-stretch cursor-pointer flex h-[112px] items-center relative rounded-[30px] shrink-0 w-[257px]" data-node-id="1:16149" />
      </div>
      <div className="content-stretch flex items-center relative shrink-0" data-node-id="1:16150">
        <button className="content-stretch cursor-pointer flex h-[109px] items-center relative rounded-[30px] shrink-0" data-node-id="1:16151">
          <div className="content-stretch flex items-center justify-center px-[10px] relative rounded-[30px] shrink-0" data-node-id="I1:16151;1:16399">
            <div className="[word-break:break-word] cursor-pointer [font-family:var(--face-3270-semi-condensed-condensed)] leading-[0] not-italic relative shrink-0 text-[24px] text-left text-white whitespace-nowrap" data-node-id="I1:16151;1:16400">
              <p className="leading-[normal]">Контакты</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

export default function vPeshkovAlex() {
  return (
    <div className="bg-[#292526] relative size-full" data-node-id="1:16285" data-name="СV Peshkov Alex" data-portfolio-frame="about">
      
      <div className="absolute contents left-[156px] top-[171.05px]" data-node-id="1:16287">
        <div className="absolute left-[156.33px] size-[191.375px] top-[171.05px]" data-node-id="1:16288">
          <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" height="191.375" src={imgEllipse1} width="191.375" />
        </div>
        <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[17.011px] h-[189.958px] items-start justify-center left-[calc(16.67%+139.6px)] top-[171.76px] w-[914.357px]" data-node-id="1:16289">
          <div className="content-stretch flex flex-col [font-family:var(--face-onest-medium)] font-medium gap-[4.253px] items-start justify-center leading-[normal] relative shrink-0 w-full whitespace-nowrap" data-node-id="1:16290">
            <p className="relative shrink-0 text-[#ffa435] text-[25.517px]" data-node-id="1:16291">
              Продуктовый дизайнер
            </p>
            <h1 className="relative shrink-0 text-[#ffa435cc] text-[42.528px]" data-node-id="1:16292">
              Пешков Алексей
            </h1>
          </div>
          <div className="[font-family:var(--face-onest-regular)] font-normal leading-[0] relative shrink-0 text-[#ffa435cc] text-[21.264px] w-[914.357px] whitespace-pre-wrap" data-node-id="1:16293">
            <p className="leading-[normal] mb-0">{`Product Designer, с фокусом на анимации и исследованиях. `}</p>
            <p className="leading-[normal] mb-0">{`Спроектировал решения для Яндекса, Сбербанка и Bayer: от JTBD-приоритизации, CJM `}</p>
            <p className="leading-[normal]">и прототипов до UI Kit, usability testing и защиты решений.</p>
          </div>
        </div>
        <div className="absolute content-stretch flex gap-[102.067px] h-[62.98px] items-center left-[calc(16.67%+139.6px)] rounded-[25.517px] top-[calc(16.67%+52.5px)] w-[901.591px]" data-node-id="1:16294">
          <div className="content-stretch flex flex-col gap-[8.506px] items-start relative shrink-0" data-node-id="1:16295">
            <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0 w-full" data-node-id="1:16296">
              <div className="content-stretch flex gap-[4.253px] items-center relative shrink-0" data-node-id="1:16297" data-name="block">
                <div className="relative shrink-0 size-[25.517px]" data-node-id="1:16298" data-name="line-md:link">
                  <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgLineMdLink} />
                </div>
                <p className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#afafaf] text-[21.264px] whitespace-nowrap" data-node-id="1:16300">
                  Пдф CV:
                </p>
              </div>
              <a className="[word-break:break-word] block cursor-pointer [font-family:var(--face-onest-regular)] font-normal leading-[0] relative shrink-0 text-[#ebf4ff] text-[21.264px] whitespace-nowrap" href="https://drive.google.com/file/d/1P1bxXJEmfFwecHwHctrjdvU9vJqFjUW7/view?usp=sharing" data-node-id="1:16301" target="_blank" rel="noopener noreferrer">
                <p className="leading-[normal]">“ссылка на док”</p>
              </a>
            </div>
            <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0" data-node-id="1:16302">
              <div className="content-stretch flex gap-[4.253px] items-center relative shrink-0" data-node-id="1:16303" data-name="block">
                <div className="relative shrink-0 size-[25.517px]" data-node-id="1:16304" data-name="line-md:link">
                  <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgLineMdLink1} />
                </div>
                <p className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#afafaf] text-[21.264px] w-[123.331px]" data-node-id="1:16306">
                  Telegram:
                </p>
              </div>
              <a className="[word-break:break-word] block cursor-pointer [font-family:var(--face-onest-regular)] font-normal leading-[0] relative shrink-0 text-[#ebf4ff] text-[21.264px] whitespace-nowrap" href="https://t.me/K37ly" data-node-id="1:16307" target="_blank" rel="noopener noreferrer">
                <p className="leading-[normal]">@K37ly</p>
              </a>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8.506px] items-start relative shrink-0" data-node-id="1:16308">
            <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0" data-node-id="1:16309">
              <div className="content-stretch flex gap-[4.253px] items-center relative shrink-0" data-node-id="1:16310" data-name="block">
                <div className="relative shrink-0 size-[25.517px]" data-node-id="1:16311" data-name="line-md:link">
                  <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgLineMdLink2} />
                </div>
                <p className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#afafaf] text-[21.264px] w-[93.561px]" data-node-id="1:16313">
                  Телефон:
                </p>
              </div>
              <a className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#ebf4ff] text-[21.264px] whitespace-nowrap" data-node-id="1:16314" href="tel:+79855453875">
                +7(985)545-38-75
              </a>
            </div>
            <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0 w-full" data-node-id="1:16315">
              <div className="content-stretch flex gap-[4.253px] items-center relative shrink-0" data-node-id="1:16316" data-name="block">
                <div className="relative shrink-0 size-[25.517px]" data-node-id="1:16317" data-name="line-md:link">
                  <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgLineMdLink3} />
                </div>
                <p className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#afafaf] text-[21.264px] w-[93.561px]" data-node-id="1:16319">
                  Почта:
                </p>
              </div>
              <a className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#ebf4ff] text-[21.264px] whitespace-nowrap" data-node-id="1:16320" href="mailto:hotpotty96@gmail.com">
                hotpotty96@gmail.com
              </a>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col items-start justify-center left-[calc(50%+52.99px)] top-[calc(16.67%+172.64px)] w-[527.346px]" data-node-id="1:16321" data-name="list">
          <div className="content-stretch flex flex-col gap-[21px] items-start relative shrink-0 w-full" data-node-id="1:16322">
            <div className="content-stretch flex items-center justify-center pt-[4.253px] px-[6.379px] relative rounded-[4.253px] shrink-0" data-node-id="1:16323">
              <p className="[word-break:break-word] [font-family:var(--face-onest-medium)] font-medium leading-[normal] relative shrink-0 text-[#ffa435] text-[25.517px] tracking-[1%] uppercase whitespace-nowrap" data-node-id="1:16324">
                ОСНОВНЫЕ НАВЫКИ
              </p>
            </div>
            <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-node-id="1:16325">
              <div className="[word-break:break-word] [font-family:var(--face-onest-medium)] font-medium leading-[0] relative shrink-0 text-[#ebf4ff] text-[21.264px] w-full whitespace-pre-wrap" data-node-id="1:16326">
                <p className="leading-[1.3] mb-[4.252788066864014px]">{`UX/UI дизайн, Графический дизайн, `}</p>
                <p className="leading-[1.3]">2д графика, Проектирование, Исследования(JTBD/CJM), Проведение интервью и сегментаций, UT, презентация проектов, B2 англ</p>
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center pt-[4.253px] px-[6.379px] relative rounded-[4.253px] shrink-0" data-node-id="1:16327">
              <p className="[word-break:break-word] [font-family:var(--face-onest-medium)] font-medium leading-[normal] relative shrink-0 text-[#ffa435] text-[25.517px] tracking-[1%] uppercase whitespace-nowrap" data-node-id="1:16328">
                Программы
              </p>
            </div>
            <p className="[word-break:break-word] [font-family:var(--face-onest-medium)] font-medium leading-[1.3] min-w-full relative shrink-0 text-[#ebf4ff] text-[21.264px] w-[min-content] whitespace-pre-wrap" data-node-id="1:16329">{`Figma, Adobe Illustrator, Adobe Photoshop,  Adobe After Effect,  Adobe Animate,  Anime Studio Pro,  DragonFrame,  Adobe Premier ProЮ  TVPaint animation,  ToonBoom,  Blender,  Maya  `}</p>
            <div className="content-stretch flex items-center justify-center pt-[4.253px] px-[6.379px] relative rounded-[4.253px] shrink-0" data-node-id="1:16330">
              <p className="[word-break:break-word] [font-family:var(--face-onest-medium)] font-medium leading-[normal] relative shrink-0 text-[#ffa435] text-[25.517px] tracking-[1%] uppercase whitespace-nowrap" data-node-id="1:16331">
                Образование
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4.253px] items-start relative shrink-0 w-full" data-node-id="1:16332">
              <p className="[font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#afafaf] text-[21.264px] w-full" data-node-id="1:16333">
                2025 – 2026
              </p>
              <div className="[font-family:var(--face-onest-medium)] font-medium leading-[0] relative shrink-0 text-[#ebf4ff] text-[25.517px] w-full whitespace-pre-wrap" data-node-id="1:16334">
                <p className="leading-[normal] mb-0">{`Британская высшая школа дизайна `}</p>
                <p className="leading-[normal]">• UX/UI-дизайн</p>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[4.253px] items-start relative shrink-0 w-full" data-node-id="1:16335">
              <p className="[font-family:var(--face-onest-regular)] font-normal leading-[normal] relative shrink-0 text-[#afafaf] text-[21.264px] w-full" data-node-id="1:16336">
                2018 – 2022
              </p>
              <div className="[font-family:var(--face-onest-medium)] font-medium leading-[0] relative shrink-0 text-[#ebf4ff] text-[25.517px] w-full whitespace-pre-wrap" data-node-id="1:16337">
                <p className="leading-[normal] mb-0">{`Театральный художественно-технический колледж `}</p>
                <p className="leading-[normal]">• Мультипликатор</p>
              </div>
            </div>
          </div>
        </div>
        <div className="-translate-x-1/2 absolute h-0 left-[calc(50%+0.89px)] top-[calc(16.67%+152.79px)] w-[1129.115px]" data-node-id="1:16338">
          <div className="absolute inset-[-0.53px_0]">
            <FrameImage alt="" className="block max-w-none size-full" src={imgVector169} />
          </div>
        </div>
        <div className="absolute content-stretch flex h-[1176.826px] items-start left-[156px] top-[calc(16.67%+173.5px)] w-[537.978px]" data-node-id="1:16339">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[25.517px] items-start min-w-px relative" data-node-id="1:16340">
            <div className="content-stretch flex items-center justify-center pt-[4.253px] px-[6.379px] relative rounded-[4.253px] shrink-0" data-node-id="1:16341">
              <p className="[word-break:break-word] [font-family:var(--face-onest-medium)] font-medium leading-[normal] relative shrink-0 text-[#ffa435] text-[25.517px] tracking-[1%] uppercase whitespace-nowrap" data-node-id="1:16342">
                Проекты
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12.758px] items-start relative shrink-0 w-[537.978px]" data-node-id="1:16343" data-name="Демидково">
              <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0 w-full" data-node-id="1:16344">
                <div className="overflow-clip relative shrink-0 size-[57.5px]" data-node-id="1:16345" data-name="Logo_Bayer 2">
                  <div className="absolute contents inset-0" data-node-id="1:16346" data-name="g43">
                    <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgG43} />
                    <div className="absolute inset-[9.61%_8.95%_9.34%_10.13%]" data-node-id="1:16350" data-name="g28">
                      <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgG28} />
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4.253px] items-start leading-[normal] min-w-px relative" data-node-id="1:16360">
                  <p className="[font-family:var(--face-onest-regular)] font-normal relative shrink-0 text-[#afafaf] text-[21.264px] w-full whitespace-pre-wrap" data-node-id="1:16361">{`Bayer •  Май–Июль 2026`}</p>
                  <p className="[font-family:var(--face-onest-medium)] font-medium relative shrink-0 text-[#ebf4ff] text-[25.517px] w-full" data-node-id="1:16362">
                    Сайт Кардиотека
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[0] relative shrink-0 text-[#afafaf] text-[21.264px] w-full" data-node-id="1:16363">
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Проводил исследования по методологии pdupd</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Участвовал в интервью ца и полевых исследованиях</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Генерировал идеи и решения основываясь на выводах исследований</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Помогал продумывать user flow и UX приложения</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Участвовал в создании экранов wireframe и итоговых экранов</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Участвовал в создании итоговой презентации</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Генерация изображений для экранов и презентаций (Nano banana)</p>
                <p className="leading-[1.3] mb-[4.252788066864014px]">• Проводил Ют выделял изменения</p>
                <p className="leading-[1.3]">• Презентовал проект на всех этапах выступлений и итераций а так же итоговое, перед жюри и заказчиком</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[42.528px] items-start relative shrink-0 w-full" data-node-id="1:16364" data-name="list">
              <div className="content-stretch flex flex-col gap-[12.758px] items-start relative shrink-0 w-full" data-node-id="1:16365" data-name="Яндекс">
                <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0 w-full" data-node-id="1:16366">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:16367">
                    <div className="col-1 ml-0 mt-[2.94px] relative row-1 size-[62.75px]" data-node-id="1:16368">
                      <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse7881} />
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[7.34px] mt-0 place-items-start relative row-1" data-node-id="1:16369" data-name="Mask group">
                      <div className="col-1 h-[93.942px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.771px_13.211px] mask-size-[42.567px_63.117px] ml-[-4.77px] mt-[-13.21px] relative row-1 w-[82.199px]" data-node-id="1:16371" style={{ maskImage: `url("${imgEllipse7882}")` }}>
                        <FrameImage alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse7883} />
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4.253px] items-start leading-[normal] min-w-px relative" data-node-id="1:16372">
                    <p className="[font-family:var(--face-onest-regular)] font-normal relative shrink-0 text-[#afafaf] text-[21.264px] w-full" data-node-id="1:16373">
                      Яндекс • Март-Апрель 2026
                    </p>
                    <p className="[font-family:var(--face-onest-medium)] font-medium relative shrink-0 text-[#ebf4ff] text-[25.517px] w-full" data-node-id="1:16374">
                      Конструктор сценариев для Алисы
                    </p>
                  </div>
                </div>
                <div className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[0] relative shrink-0 text-[#afafaf] text-[21.264px] w-full whitespace-pre-wrap" data-node-id="1:16375">
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Провел пользовательское исследование: глубинные интервью, бенчмаркинг и анализ рынка</p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Выявил пользовательские потребности через исследования: глубинные интервью, деск‑ресерч, бенчмаркинг</p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">{`• Сформулировал и проверил UX-гипотезы на основе исследовательских инсайтов с JTBD и перевел их в понятные интерфейсные решения `}</p>
                  <p className="leading-[1.3]">• Участвовал в создании итоговой презентации</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[12.758px] items-start relative shrink-0 w-full" data-node-id="1:16376" data-name="Сбер">
                <div className="content-stretch flex gap-[17.011px] items-center relative shrink-0 w-full" data-node-id="1:16377">
                  <div className="bg-[#ffa435] overflow-clip relative rounded-[212.639px] shrink-0 size-[59.539px]" data-node-id="1:16378">
                    <div className="-translate-x-1/2 absolute h-[38.909px] left-[calc(50%+1.27px)] top-[12.04px] w-[60.216px]" data-node-id="1:16379" data-name="НДА">
                      <div className="absolute inset-[-2.38%_-1.98%_-2.38%_-1.54%]">
                        <FrameImage alt="" className="block max-w-none size-full" src={img} />
                      </div>
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4.253px] items-start leading-[normal] min-w-px relative" data-node-id="1:16380">
                    <p className="[font-family:var(--face-onest-regular)] font-normal relative shrink-0 text-[#afafaf] text-[21.264px] w-full" data-node-id="1:16381">{` Октябрь-Декабрь 2025`}</p>
                    <p className="[font-family:var(--face-onest-medium)] font-medium relative shrink-0 text-[#ebf4ff] text-[25.517px] w-full" data-node-id="1:16382">
                      Приложение для нейроинтефейса
                    </p>
                  </div>
                </div>
                <div className="[word-break:break-word] [font-family:var(--face-onest-regular)] font-normal leading-[0] relative shrink-0 text-[#afafaf] text-[21.264px] w-full whitespace-pre-wrap" data-node-id="1:16383">
                  <p className="leading-[1.3] mb-[4.252788066864014px]">
                    • Провел пользовательское исследование: глубинные интервью, бенчмаркинг и анализ рынка
                    <br aria-hidden />
                    {`• Синтезировал исследовательские данные              в майндсеты, CJM и UX-гипотезы`}
                  </p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Сделал дизайн устройства</p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Генерировал идеи и решения основываясь на выводах исследований</p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Помогал продумывать user flow и UX приложения</p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Участвовал в создании экранов wireframe и итоговых экранов</p>
                  <p className="leading-[1.3] mb-[4.252788066864014px]">• Участвовал в создании итоговой презентации</p>
                  <p className="leading-[1.3]">• Генерация изображений для экранов и презентаций (Nano banana)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}