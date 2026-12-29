"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleUserRound } from "lucide-react";
import { HomeEmblem } from "@/components/icons/home-emblem";
import { EditEmblem } from "@/components/icons/edit-emblem";

const navItems = [
  { label: "Home", href: "/", icon: HomeEmblem },
  { label: "Edit", href: "/edit", icon: EditEmblem },
];

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="grid grid-cols-[1fr_auto] items-center px-10 py-4 sm:px-20 sm:py-10 md:grid-cols-[1fr_auto_1fr]">
      {/* App name */}
      <div className="text-primary hidden text-4xl font-medium md:block">
        Buy Quest
      </div>

      {/* Navigation */}
      <nav className="relative flex items-center gap-10">
        <div className="bg-primary/20 absolute top-13.5 -left-1/3 h-px w-[160%]"></div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex size-11 items-center justify-center rounded-full transition-colors sm:size-20 ${
                isActive
                  ? "nav-active-ring text-primary"
                  : "text-muted hover:text-a-card"
              }`}
            >
              <Icon className="size-16" />
            </Link>
          );
        })}
      </nav>

      {/* User avatar placeholder */}
      <div className="flex justify-end">
        <button
          type="button"
          aria-label="User profile"
          className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:bg-white/5"
        >
          <CircleUserRound className="size-6" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}
