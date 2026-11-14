import { BookOpen, Eye, Plus, Search, Timer, type LucideIcon } from "lucide-react";
import { AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import type { ClubStatus, MockupContent } from "@/types/content";
import { MemberAvatar } from "./MemberAvatar";
import { PhoneFrame } from "./PhoneFrame";
import { StatusBadge } from "./StatusBadge";

const STATUS: Record<ClubStatus, { icon: LucideIcon; label: string }> = {
  reading: { icon: BookOpen, label: "Reading" },
  countdown: { icon: Timer, label: "Countdown" },
  revealed: { icon: Eye, label: "Revealed" },
};

/** The list of clubs a reader belongs to, with each club's current state. */
export function ClubsPhone({ data }: { data: MockupContent }) {
  return (
    <PhoneFrame label={`Kawe app: a list of ${data.clubs.length} book clubs, each showing its book, members and current chapter`}>
      <div className="space-y-2.5 px-3 pb-4 pt-1">
        <div className="flex items-center justify-between px-1">
          <p className="text-[15px] font-semibold">Your clubs</p>
          <span className="grid size-7 place-items-center rounded-full bg-white text-ink-2">
            <Search className="size-3.5" />
          </span>
        </div>

        {data.clubs.map((club) => {
          const status = STATUS[club.status];
          return (
            <div key={club.name} className="rounded-2xl bg-white p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold">{club.name}</p>
                  <p className="truncate text-[10px] text-ink-3">{club.book}</p>
                </div>
                <StatusBadge icon={status.icon}>{status.label}</StatusBadge>
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <AvatarGroup className="*:data-[slot=avatar]:ring-white">
                  {club.members.map((tone, i) => (
                    <MemberAvatar key={i} tone={tone} />
                  ))}
                  {club.extraMembers > 0 && (
                    <AvatarGroupCount className="size-6 bg-cotton text-[9px] text-ink-2 ring-white">+{club.extraMembers}</AvatarGroupCount>
                  )}
                </AvatarGroup>
                <span className="text-[10px] font-medium text-ink-2">{club.detail}</span>
              </div>
            </div>
          );
        })}

        <div className="flex items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line py-3 text-[11px] font-semibold text-adire">
          <Plus className="size-3.5" strokeWidth={3} />
          Start or join a club
        </div>
      </div>
    </PhoneFrame>
  );
}
