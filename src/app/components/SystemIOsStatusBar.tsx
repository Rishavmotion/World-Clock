import { useEffect, useState } from "react";
import svgPaths from "../../imports/svg-izob5ntumh";

function Battery() {
  return (
    <div className="h-[13px] relative shrink-0 w-[27.328px]">
      <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 27.328 13">
        <g>
          <rect height="12" opacity="0.35" rx="3.8" stroke="#3C3C3C" width="24" x="0.5" y="0.5" />
          <path d={svgPaths.p3bbd9700} fill="#3C3C3C" opacity="0.4" />
          <rect fill="#3C3C3C" height="9" rx="2.5" width="21" x="2" y="2" />
        </g>
      </svg>
    </div>
  );
}

function Levels() {
  return (
    <div className="content-stretch flex gap-[10px] h-full items-center justify-center px-[16px] py-[12px] relative shrink-0">
      <div className="h-[12.226px] relative shrink-0 w-[19.2px]">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2 12.2264">
          <path clipRule="evenodd" d={svgPaths.p1e09e400} fill="#3C3C3C" fillRule="evenodd" />
        </svg>
      </div>
      <div className="h-[12.328px] relative shrink-0 w-[17.142px]">
        <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 17.1417 12.3283">
          <path clipRule="evenodd" d={svgPaths.p18b35300} fill="#3C3C3C" fillRule="evenodd" />
        </svg>
      </div>
      <Battery />
    </div>
  );
}

function Time() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(time);

  return (
    <div className="content-stretch flex h-full items-center justify-center px-[16px] py-[12px] relative shrink-0">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#3c3c3c] text-[16px] text-center">
        {formattedTime}
      </p>
    </div>
  );
}

export function SystemIOsStatusBar() {
  return (
    <div className="absolute content-stretch flex h-[40px] items-center justify-between left-0 right-0 top-0 px-4">
      <Time />
      <Levels />
    </div>
  );
}
