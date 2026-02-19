import { useEffect, useState, useRef, useCallback } from "react";
import { X } from "lucide-react";

interface LocationTimeCardProps {
  city: string;
  country: string;
  timezone: string;
  previewTime?: Date | null;
  onPreviewTimeChange?: (time: Date | null) => void;
  onRemove?: () => void;
}

export function LocationTimeCard({ 
  city, 
  country, 
  timezone, 
  previewTime,
  onPreviewTimeChange,
  onRemove 
}: LocationTimeCardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isDragging, setIsDragging] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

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
      timeZone: timezone,
    }).format(date).toLowerCase();
  };

  const getHour = (date: Date) => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      hour12: false,
      timeZone: timezone,
    });
    return parseInt(formatter.format(date));
  };

  const getMinute = (date: Date) => {
    const formatter = new Intl.DateTimeFormat('en-US', {
      minute: 'numeric',
      timeZone: timezone,
    });
    return parseInt(formatter.format(date));
  };

  // Calculate indicator position based on hour (0-23)
  const getIndicatorPosition = () => {
    const hour = getHour(displayTime);
    const minute = getMinute(displayTime);
    // Map 0-23 hours + minutes to 0-100% position
    return ((hour + minute / 60) / 24) * 100;
  };

  const calculateTimeFromPosition = (clientX: number) => {
    if (!barRef.current) return null;
    
    const rect = barRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = x / rect.width;
    
    // Get current time in this timezone
    const now = new Date();
    const currentHour = getHour(now);
    const currentMinute = getMinute(now);
    const currentTimeInMinutes = currentHour * 60 + currentMinute;
    
    // Calculate target time in minutes (0-1440)
    const targetTimeInMinutes = percentage * 24 * 60;
    
    // Calculate offset from current time
    const offsetMinutes = targetTimeInMinutes - currentTimeInMinutes;
    
    // Create new time by adding offset to current time
    const newTime = new Date(now.getTime() + offsetMinutes * 60 * 1000);
    
    return newTime;
  };

  const handleInteractionStart = useCallback((clientX: number) => {
    setIsDragging(true);
    const newTime = calculateTimeFromPosition(clientX);
    if (newTime && onPreviewTimeChange) {
      onPreviewTimeChange(newTime);
    }
  }, [onPreviewTimeChange]);

  const handleInteractionMove = useCallback((clientX: number) => {
    const newTime = calculateTimeFromPosition(clientX);
    if (newTime && onPreviewTimeChange) {
      onPreviewTimeChange(newTime);
    }
  }, [onPreviewTimeChange]);

  const handleInteractionEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    handleInteractionStart(e.clientX);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      handleInteractionMove(e.clientX);
    };

    const handleMouseUp = () => {
      handleInteractionEnd();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleInteractionMove, handleInteractionEnd]);

  // Touch events for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    handleInteractionStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleInteractionMove(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    handleInteractionEnd();
  };

  return (
    <div className="relative bg-[#c8cfd8] h-[124px] overflow-clip rounded-[13px] w-full">
      {onRemove && (
        <button
          onClick={onRemove}
          className="absolute right-[8px] top-[8px] z-10 bg-white/50 hover:bg-white/80 rounded-full p-1 transition-colors"
          aria-label="Remove location"
        >
          <X className="size-4 text-black" />
        </button>
      )}
      <p className="absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] left-[11px] not-italic text-[20px] text-black top-[19px]">
        {city}
      </p>
      <p className="absolute font-['SF_Pro_Display:Light',sans-serif] leading-[20px] left-[11px] not-italic text-[16px] text-black top-[39px]">
        {country}
      </p>
      <p className="absolute font-['SF_Pro_Display:Medium',sans-serif] leading-[20px] right-[11px] not-italic text-[20px] text-black text-right top-[29px]">
        {formatTime(displayTime)}
      </p>
      
      {/* Time of day gradient bar */}
      <div 
        className="absolute bg-gradient-to-r from-[#f0b0a1] from-[10.983%] h-[20px] left-[11px] rounded-[7px] to-[#743100] to-[117.49%] top-[87px] via-[#fe7f44] via-[51.399%] w-[calc(100%-22px)] cursor-pointer select-none"
        ref={barRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />
      
      {/* Time indicator */}
      <div 
        className={`absolute top-[79px] ${isDragging ? 'transition-none' : 'transition-all duration-300 ease-out'}`}
        style={{ left: `calc(11px + (100% - 22px) * ${getIndicatorPosition() / 100} - 6px)` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className={`bg-[#d9d9d9] h-[35px] rounded-[6px] w-[12px] cursor-grab ${isDragging ? 'cursor-grabbing scale-110' : ''} transition-transform`} />
        <div className="absolute bg-[#383838] h-[27px] left-[5px] rounded-[6px] top-[4px] w-[2px] pointer-events-none" />
      </div>
    </div>
  );
}