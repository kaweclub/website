import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { AvatarTone } from "@/types/content";

const tones: Record<AvatarTone, string> = {
  osun: "bg-osun-deep",
  adire: "bg-adire",
  night: "bg-midnight",
  ink: "bg-dusk",
};

interface MemberAvatarProps {
  tone: AvatarTone;
  /** Initial shown in the circle. Leave empty for a plain colour dot (e.g. in a stacked group). */
  initial?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
}

/**
 * A sample reader's avatar: a brand-coloured circle with their initial.
 * Hidden from screen readers: the name always sits next to it, so the initial would be read twice ("A Ada").
 */
export function MemberAvatar({ tone, initial, size = "sm", className }: MemberAvatarProps) {
  return (
    <Avatar aria-hidden="true" size={size} className={cn("after:border-transparent dark:ring-1 dark:ring-cream/25", className)}>
      <AvatarFallback className={cn("text-[10px] font-semibold text-paper", tones[tone])}>{initial}</AvatarFallback>
    </Avatar>
  );
}
