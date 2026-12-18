"use client";

// Watermelon UI announcement-4 (npx shadcn add https://registry.watermelon.sh/r/announcement-4.json).
// Kept: the tinted bar, both blurred colour shapes, the dot, the glass button with the arrow and the close button.
// Changed: the text and link come from src/data/announcement.ts, so it renders nothing when that is null, past its
// `until` date, or dismissed (remembered by id); the button is a site link and the close button works.
import { useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { A } from "@/lib/router";
import { announcement, type Announcement } from "@/data/announcement";
import { today } from "@/data/consultation";

import { HiArrowRight } from "react-icons/hi2";

const KEY = "vyas-announcement-dismissed";
const dismissed = () => { try { return localStorage.getItem(KEY) } catch { return null } };
const showable = (n: Announcement | null): n is Announcement =>
  !!n && !(n.until && n.until < today()) && !(n.dismissible !== false && dismissed() === n.id);

export default function Announcement4({ notice = announcement }: { notice?: Announcement | null }) {
  const [open, setOpen] = useState(() => showable(notice));
  if (!open || !notice) return null;
  const close = () => {
    setOpen(false);
    try { localStorage.setItem(KEY, notice.id) } catch { /* storage unavailable: hidden for this visit only */ }
  };

  return (
    <div role="region" aria-label="Notice from the firm" className="flex h-full w-full items-center justify-center p-4 pb-0">
      <div className="border-primary/20 bg-primary/10 shadow-sxs relative isolate flex w-full items-center justify-center overflow-hidden rounded-sm border px-4 py-1.5 pr-12 tracking-tight">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-[max(-7rem,calc(50%-52rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
        >
          <div
            style={{
              clipPath:
                "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
            }}
            className="from-primary to-primary/60 aspect-[577/310] w-[36rem] bg-gradient-to-r opacity-30"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute top-1/2 left-[max(45rem,calc(50%+8rem))] -z-10 -translate-y-1/2 transform-gpu blur-2xl"
        >
          <div
            style={{
              clipPath:
                "polygon(74.8% 41.9%, 97.2% 73.2%, 100% 34.9%, 92.5% 0.4%, 87.5% 0%, 75% 28.6%, 58.5% 54.6%, 50.1% 56.8%, 46.9% 44%, 48.3% 17.4%, 24.7% 53.9%, 0% 27.9%, 11.9% 74.2%, 24.9% 54.1%, 68.6% 100%, 74.8% 41.9%)",
            }}
            className="from-primary to-primary/60 aspect-[577/310] w-[36rem] bg-gradient-to-r opacity-30"
          />
        </div>

        <div className="relative z-10 flex-col items-center space-y-2 text-sm sm:flex sm:flex-row sm:gap-3 sm:space-y-0">
          <div className="text-foreground text-md flex items-center gap-3 font-medium">
            {notice.text}
          </div>

          {notice.link && (
            <div className="group flex items-center gap-3">
              <div className="bg-primary hidden size-1 rounded-full sm:block" />

              <Button asChild className="text-foreground tetx-shadow-sm rounded-sm border border-white/20 bg-white/30 no-underline shadow-[inset_0_2px_4px_rgba(255,255,255,0.5),inset_0_-2px_5px_rgba(0,0,0,0.1),0_8px_20px_rgba(0,0,0,0.1)] hover:bg-white/50 dark:border-white/20 dark:bg-white/10 dark:shadow-[inset_0_2px_4px_rgba(255,255,255,0.1),inset_0_-2px_4px_rgba(0,0,0,0.3),0_8px_20px_rgba(0,0,0,0.25)]">
                <A to={notice.link.to}>
                  {notice.link.label}
                  <HiArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </A>
              </Button>
            </div>
          )}
        </div>

        {notice.dismissible !== false && (
          <Button
            variant="ghost"
            size="icon"
            onClick={close}
            aria-label="Dismiss this notice"
            className="text-foreground hover:text-foreground/70 absolute right-2 rounded-lg hover:bg-transparent dark:hover:bg-transparent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  );
}
