import svgPaths from "./svg-izob5ntumh";

function Frame1() {
  return (
    <div className="absolute bg-[#c8cfd8] h-[204px] left-[16px] overflow-clip rounded-[13px] top-[142px] w-[366px]">
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[69px] not-italic text-[20px] text-black text-center top-[160px]">You’re Time</p>
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[41px] left-[269.5px] not-italic text-[48px] text-black text-center top-[139px]">8:18 am</p>
      <p className="absolute font-['SF_Pro_Display:Regular',sans-serif] leading-[20px] left-[19px] not-italic text-[16px] text-black top-[139px]">(UTC+4)</p>
      <div className="absolute left-[245px] size-[106px] top-[12px]">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 106 106">
          <circle cx="53" cy="53" fill="var(--fill-0, #FEA921)" id="Ellipse 1" r="53" />
        </svg>
      </div>
    </div>
  );
}

function Time() {
  return (
    <div className="content-stretch flex h-full items-center justify-center px-[16px] py-[12px] relative shrink-0" data-name="Time">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#3c3c3c] text-[16px] text-center">9:25</p>
    </div>
  );
}

function Battery() {
  return (
    <div className="h-[13px] relative shrink-0 w-[27.328px]" data-name="Battery">
      <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 27.328 13">
        <g id="Battery">
          <rect height="12" id="Border" opacity="0.35" rx="3.8" stroke="var(--stroke-0, #3C3C3C)" width="24" x="0.5" y="0.5" />
          <path d={svgPaths.p3bbd9700} fill="var(--fill-0, #3C3C3C)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, #3C3C3C)" height="9" id="Capacity" rx="2.5" width="21" x="2" y="2" />
        </g>
      </svg>
    </div>
  );
}

function Levels() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[16px] py-[12px] relative shrink-0" data-name="Levels">
      <div className="h-[12.226px] relative shrink-0 w-[19.2px]" data-name="Cellular Connection">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 12.2264">
          <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="var(--fill-0, #3C3C3C)" fillRule="evenodd" id="Cellular Connection" />
        </svg>
      </div>
      <div className="h-[12.328px] relative shrink-0 w-[17.142px]" data-name="Wifi">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1417 12.3283">
          <path clipRule="evenodd" d={svgPaths.p18b35300} fill="var(--fill-0, #3C3C3C)" fillRule="evenodd" id="Wifi" />
        </svg>
      </div>
      <Battery />
    </div>
  );
}

function SystemIOsStatusBar() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex h-[40px] items-center justify-between left-1/2 top-0 w-[402px]" data-name="System / iOS / Status Bar">
      <Time />
      <Levels />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[183px] top-[79px]">
      <div className="absolute bg-[#d9d9d9] h-[35px] left-[183px] rounded-[6px] top-[79px] w-[12px]" />
      <div className="absolute bg-[#383838] h-[27px] left-[188px] rounded-[6px] top-[83px] w-[2px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-[#c8cfd8] h-[124px] left-[16px] overflow-clip rounded-[13px] top-[437px] w-[366px]">
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[49.5px] not-italic text-[20px] text-black text-center top-[19px]">{`Brisbane `}</p>
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Display:Light',sans-serif] leading-[20px] left-[39.5px] not-italic text-[16px] text-black text-center top-[39px]">Australia</p>
      <p className="-translate-x-1/2 absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[316px] not-italic text-[20px] text-black text-center top-[29px]">2:18 pm</p>
      <div className="absolute bg-gradient-to-r from-[#f0b0a1] from-[10.983%] h-[20px] left-[11px] rounded-[7px] to-[#743100] to-[117.49%] top-[87px] via-[#fe7f44] via-[51.399%] w-[346px]" />
      <Group />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[48px] top-[79px]">
      <div className="absolute bg-[#d9d9d9] h-[35px] left-[48px] rounded-[6px] top-[79px] w-[12px]" />
      <div className="absolute bg-[#383838] h-[27px] left-[53px] rounded-[6px] top-[83px] w-[2px]" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-[#c8cfd8] h-[124px] left-[16px] overflow-clip rounded-[13px] top-[578px] w-[366px]">
      <p className="absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[11px] not-italic text-[20px] text-black top-[19px]">{`Cape Town `}</p>
      <p className="absolute font-['SF_Pro_Display:Light',sans-serif] leading-[20px] left-[11px] not-italic text-[16px] text-black top-[39px]">South Africa</p>
      <p className="-translate-x-full absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[351px] not-italic text-[20px] text-black text-right top-[29px]">6:18 am</p>
      <div className="absolute bg-gradient-to-r from-[#f0b0a1] from-[10.983%] h-[20px] left-[11px] rounded-[7px] to-[#743100] to-[117.49%] top-[87px] via-[#fe7f44] via-[51.399%] w-[346px]" />
      <Group1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute bg-[#c8cfd8] left-[184px] overflow-clip rounded-[10px] size-[46px] top-[730px]">
      <div className="absolute bg-[#404040] h-[26px] left-[20px] top-[10px] w-[6px]" />
      <div className="absolute flex h-[6px] items-center justify-center left-[10px] top-[20px] w-[26px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="bg-[#404040] h-[26px] w-[6px]" />
        </div>
      </div>
    </div>
  );
}

export default function IPhone1617Pro() {
  return (
    <div className="bg-gradient-to-b from-[#e2e4e5] relative size-full to-[#dee8eb]" data-name="iPhone 16 & 17 Pro - 3">
      <Frame1 />
      <SystemIOsStatusBar />
      <p className="-translate-x-1/2 absolute font-['IBM_Plex_Serif:Medium',sans-serif] leading-[20px] left-[calc(50%-5.5px)] not-italic text-[36px] text-black text-center top-[76px]">Today’s Time</p>
      <p className="-translate-x-1/2 absolute font-['IBM_Plex_Serif:Medium',sans-serif] leading-[20px] left-[calc(50%-54.5px)] not-italic text-[32px] text-black text-center top-[400px]">What time is it in</p>
      <Frame />
      <Frame2 />
      <Frame3 />
    </div>
  );
}