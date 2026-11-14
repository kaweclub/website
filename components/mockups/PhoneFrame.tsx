import { BatteryFull, SignalHigh, Wifi } from "lucide-react";
import { IPHONE_SCREEN as S, Iphone17Pro } from "@/components/ui/iphone-17-pro";

// Where the screen sits inside the drawing, as percentages, so the live HTML lines up at any size.
const screenBox = {
  left: `${(S.x / S.viewWidth) * 100}%`,
  top: `${(S.y / S.viewHeight) * 100}%`,
  width: `${(S.width / S.viewWidth) * 100}%`,
  height: `${(S.height / S.viewHeight) * 100}%`,
  borderRadius: `${(S.radius / S.width) * 100}% / ${(S.radius / S.height) * 100}%`,
};

/**
 * An iPhone 17 Pro (Eldora UI frame) with a live HTML screen behind it.
 * The screen is ~270 × 588px, with a status bar either side of the Dynamic Island
 * and a home indicator at the bottom. `label` describes the screen for screen readers.
 */
export function PhoneFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    // text-night: the phone sets its own text colour, so it reads correctly on dark sections too.
    <div role="img" aria-label={label} className="theme-light relative aspect-[1/2] w-[314px] shrink-0 text-night drop-shadow-[0_30px_40px_rgba(21,18,46,0.3)]">
      <div aria-hidden="true" className="absolute flex flex-col overflow-hidden bg-cotton" style={screenBox}>
        {/* Status bar, split around the Dynamic Island */}
        <div className="flex h-10 shrink-0 items-center justify-between px-7 pt-1 text-[12px] font-semibold">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <SignalHigh className="size-3.5" strokeWidth={2.5} />
            <Wifi className="size-3.5" strokeWidth={2.5} />
            <BatteryFull className="size-4" strokeWidth={2} />
          </span>
        </div>
        <div className="min-h-0 flex-1">{children}</div>
        {/* Home indicator */}
        <div className="flex h-6 shrink-0 items-center justify-center">
          <span className="h-1 w-28 rounded-full bg-night/80" />
        </div>
      </div>
      <Iphone17Pro aria-hidden="true" screenColor="transparent" className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}
