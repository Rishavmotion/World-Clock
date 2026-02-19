import { useEffect, useState } from "react";

interface UserTimeCardProps {
  userTimezone: string;
  previewTime?: Date | null;
}

export function UserTimeCard({ userTimezone, previewTime }: UserTimeCardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const displayTime = previewTime || currentTime;

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: userTimezone,
    }).format(date).toLowerCase();
  };

  const getUTCOffset = () => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: userTimezone,
      timeZoneName: 'short',
    });
    const parts = formatter.formatToParts(displayTime);
    const timeZonePart = parts.find(part => part.type === 'timeZoneName');
    return timeZonePart?.value || '';
  };

  const getHour = () => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      hour12: false,
      timeZone: userTimezone,
    });
    return parseInt(formatter.format(displayTime));
  };

  // Calculate sun position (0-360 degrees) based on hour
  const getSunPosition = () => {
    const hour = getHour();
    // Sun rises at 6am (left) and sets at 6pm (right)
    // Map 0-23 hours to position
    if (hour >= 6 && hour < 18) {
      // Daytime: 6am = 0%, 12pm = 50%, 6pm = 100%
      return ((hour - 6) / 12) * 100;
    } else {
      // Nighttime: sun is hidden
      return -100;
    }
  };

  const isDaytime = getHour() >= 6 && getHour() < 18;

  return (
    <div className="relative bg-[#c8cfd8] h-[204px] overflow-clip rounded-[13px] w-full">
      <p className="absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[19px] not-italic text-black top-[160px] text-[16px]">
        Your Time
      </p>
      <p className="absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[41px] right-[50px] not-italic text-[48px] text-black top-[139px]">
        {formatTime(displayTime)}
      </p>
      <p className="absolute font-['SF_Pro_Display:Regular',sans-serif] leading-[20px] left-[19px] not-italic text-black top-[139px] text-[15px]">
        ({getUTCOffset()})
      </p>
      {isDaytime && (
        <div 
          className="absolute size-[106px] top-[12px] transition-all duration-1000 ease-in-out"
          style={{ left: `${getSunPosition()}%` }}
        >
          <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 106 106">
            <circle cx="53" cy="53" fill="#FEA921" r="53" />
          </svg>
        </div>
      )}
      {!isDaytime && (
        <div className="absolute size-[80px] top-[20px] right-[30px]">
          <svg className="absolute block inset-0" fill="none" preserveAspectRatio="none" viewBox="0 0 80 80">
            <circle cx="40" cy="40" fill="#E8E8E8" r="40" />
            <circle cx="50" cy="30" fill="#c8cfd8" r="35" />
          </svg>
        </div>
      )}
    </div>
  );
}