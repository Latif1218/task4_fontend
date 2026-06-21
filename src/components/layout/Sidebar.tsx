"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { LucideIcon } from "lucide-react";

interface SidebarLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

export default function Sidebar({ links, heading }: { links: SidebarLink[]; heading: string }) {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-r border-line bg-white md:w-60">
      <div className="px-5 py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
          {heading}
        </p>
      </div>
      <nav className="flex flex-col gap-1 px-3">
        {links.map((link) => {
          const active = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "flex items-center gap-3 rounded-card px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-ink text-canvas"
                  : "text-charcoal hover:bg-ink/5"
              )}
            >
              <Icon size={17} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
