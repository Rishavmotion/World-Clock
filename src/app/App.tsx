import { useState } from "react";
import { SystemIOsStatusBar } from "./components/SystemIOsStatusBar";
import { UserTimeCard } from "./components/UserTimeCard";
import { LocationTimeCard } from "./components/LocationTimeCard";
import { AddLocationDialog } from "./components/AddLocationDialog";
import { RotateCcw } from "lucide-react";

interface Location {
  id: string;
  city: string;
  country: string;
  timezone: string;
}

export default function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [previewTime, setPreviewTime] = useState<Date | null>(null);
  const [locations, setLocations] = useState<Location[]>([
    {
      id: "1",
      city: "Brisbane",
      country: "Australia",
      timezone: "Australia/Brisbane",
    },
    {
      id: "2",
      city: "Cape Town",
      country: "South Africa",
      timezone: "Africa/Johannesburg",
    },
  ]);

  // Detect user's timezone
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const handleAddLocation = (city: string, country: string, timezone: string) => {
    const newLocation: Location = {
      id: Date.now().toString(),
      city,
      country,
      timezone,
    };
    setLocations([...locations, newLocation]);
  };

  const handleRemoveLocation = (id: string) => {
    setLocations(locations.filter(loc => loc.id !== id));
  };

  const handlePreviewTimeChange = (time: Date | null) => {
    setPreviewTime(time);
  };

  const handleResetToNow = () => {
    setPreviewTime(null);
  };

  return (
    <div className="bg-gradient-to-b from-[#e2e4e5] to-[#dee8eb] min-h-screen w-full max-w-[430px] mx-auto relative">
      <SystemIOsStatusBar />
      
      <div className="px-[16px] pt-[76px] pb-[40px]">
        <h1 className="font-['IBM_Plex_Serif:Medium',sans-serif] leading-[20px] not-italic text-[36px] text-black text-center mb-[20px]">
          Today's Time
        </h1>

        {previewTime && (
          <div className="flex justify-center mb-[16px]">
            <button
              onClick={handleResetToNow}
              className="flex items-center gap-2 bg-[#404040] hover:bg-[#303030] text-white px-4 py-2 rounded-[8px] transition-colors font-['SF_Pro_Display:Medium',sans-serif] text-[14px]"
            >
              <RotateCcw className="size-4" />
              Back to Now
            </button>
          </div>
        )}

        <UserTimeCard userTimezone={userTimezone} previewTime={previewTime} />

        <h2 className="font-['IBM_Plex_Serif:Medium',sans-serif] leading-[20px] not-italic text-[32px] text-black text-center mt-[54px] mb-[20px]">
          What time is it in
        </h2>

        <div className="space-y-[16px]">
          {locations.map((location) => (
            <LocationTimeCard
              key={location.id}
              city={location.city}
              country={location.country}
              timezone={location.timezone}
              previewTime={previewTime}
              onPreviewTimeChange={handlePreviewTimeChange}
              onRemove={() => handleRemoveLocation(location.id)}
            />
          ))}
        </div>

        <button
          onClick={() => setDialogOpen(true)}
          className="mx-auto mt-[24px] flex items-center justify-center bg-[#c8cfd8] hover:bg-[#b8bfc8] rounded-[10px] size-[46px] transition-colors"
          aria-label="Add location"
        >
          <div className="relative">
            <div className="bg-[#404040] h-[26px] w-[6px]" />
            <div className="absolute top-[10px] left-[-10px] bg-[#404040] h-[6px] w-[26px]" />
          </div>
        </button>
      </div>

      <AddLocationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onAdd={handleAddLocation}
      />
    </div>
  );
}