"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Hammer,
  HeartPulse,
  Salad,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: LayoutDashboard },
  { href: "/rebuild", label: "Rebuild", icon: Hammer },
  { href: "/rehab", label: "Rehab", icon: HeartPulse },
  { href: "/diet", label: "Diet", icon: Salad },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                active ? "text-teal-700" : "text-slate-500"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "text-teal-600" : ""}`} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
