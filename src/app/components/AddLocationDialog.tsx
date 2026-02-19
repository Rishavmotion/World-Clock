import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface AddLocationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (city: string, country: string, timezone: string) => void;
}

// Common timezones for quick selection
const COMMON_TIMEZONES = [
  { city: "New York", country: "USA", timezone: "America/New_York" },
  { city: "Los Angeles", country: "USA", timezone: "America/Los_Angeles" },
  { city: "London", country: "UK", timezone: "Europe/London" },
  { city: "Paris", country: "France", timezone: "Europe/Paris" },
  { city: "Tokyo", country: "Japan", timezone: "Asia/Tokyo" },
  { city: "Sydney", country: "Australia", timezone: "Australia/Sydney" },
  { city: "Dubai", country: "UAE", timezone: "Asia/Dubai" },
  { city: "Singapore", country: "Singapore", timezone: "Asia/Singapore" },
  { city: "Hong Kong", country: "China", timezone: "Asia/Hong_Kong" },
  { city: "Mumbai", country: "India", timezone: "Asia/Kolkata" },
  { city: "São Paulo", country: "Brazil", timezone: "America/Sao_Paulo" },
  { city: "Moscow", country: "Russia", timezone: "Europe/Moscow" },
];

export function AddLocationDialog({ open, onOpenChange, onAdd }: AddLocationDialogProps) {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [timezone, setTimezone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city && country && timezone) {
      onAdd(city, country, timezone);
      setCity("");
      setCountry("");
      setTimezone("");
      onOpenChange(false);
    }
  };

  const handleQuickAdd = (location: typeof COMMON_TIMEZONES[0]) => {
    onAdd(location.city, location.country, location.timezone);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-[#e2e4e5]">
        <DialogHeader>
          <DialogTitle className="font-['IBM_Plex_Serif:Medium',sans-serif] text-[24px]">
            Add Location
          </DialogTitle>
          <DialogDescription className="font-['SF_Pro_Display:Light',sans-serif] text-[14px] text-black/70">
            Add a new location to your list.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-['SF_Pro_Display:Medium',sans-serif] text-[16px]">
              Quick Add
            </h3>
            <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {COMMON_TIMEZONES.map((location) => (
                <button
                  key={location.timezone}
                  onClick={() => handleQuickAdd(location)}
                  className="bg-[#c8cfd8] hover:bg-[#b8bfc8] p-2 rounded-[8px] text-left transition-colors"
                >
                  <div className="font-['SF_Pro_Display:Medium',sans-serif] text-[14px]">
                    {location.city}
                  </div>
                  <div className="font-['SF_Pro_Display:Light',sans-serif] text-[12px] text-black/70">
                    {location.country}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-black/10 pt-4">
            <h3 className="font-['SF_Pro_Display:Medium',sans-serif] text-[16px] mb-3">
              Custom Location
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Brisbane"
                  className="bg-white"
                />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g., Australia"
                  className="bg-white"
                />
              </div>
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Input
                  id="timezone"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  placeholder="e.g., Australia/Brisbane"
                  className="bg-white"
                />
              </div>
              <Button type="submit" className="w-full bg-[#404040] hover:bg-[#303030]">
                Add Location
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}