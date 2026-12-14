"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";
import { Assets } from "@/lib/assets";
import { PLAY_STORE_URL } from "@/lib/constant";

export const huggedSocials = [
  { label: "Instagram", icon: Assets.socialAssets.instagram, href: "https://www.instagram.com/huggedfamily" },
  { label: "YouTube", icon: Assets.socialAssets.youtube, href: "https://www.youtube.com/@huggedfamily" },
  { label: "LinkedIn", icon: Assets.socialAssets.linkedin, href: "https://www.linkedin.com/company/huggedfamily" },
  { label: "Facebook", icon: Assets.socialAssets.facebook, href: "https://www.facebook.com/huggedfamily" },
];

export function Header({ onNavigate }: { onNavigate?: (id: string) => void } = {}) {\n  const handleNavigate = (id: string) => {\n    if (onNavigate) onNavigate(id);\n    else window.location.assign(`/#${id}`);\n  };
  const [menuOpen, setMenuOpen] = React.useState(false);
  const links = [
    ["Village", "village"], ["Feed", "feed"], ["Family", "families"],
    ["Guide", "resources"], ["Homeschooling", "homeschooling"],
    ["Webinars", "webinars"], ["Experts", "experts"], ["Meet", "meet"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#333333]/8 bg-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 md:px-10">
        <button type="button" aria-label="HUGGED home" onClick={() => handleNavigate("hero")} className="flex shrink-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5eb5a6]">
          <Image src={Assets.logo3D} width={40} height={40} alt="Hugged Logo" className="hidden rounded-full md:block" />
          <Image src={Assets.logoTM} width={100} height={100} alt="Hugged" className="w-full" />
        </button>

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-x-5 px-4">
            {links.map(([label, id]) => (
              <button type="button" key={id} onClick={() => handleNavigate(id)} className="whitespace-nowrap text-sm font-semibold text-black transition hover:text-[#ff6f61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5eb5a6]">{label}</button>
            ))}
            <Link href="/about" className="whitespace-nowrap text-sm font-semibold text-black transition hover:text-[#ff6f61]">About</Link>
            <Link href="/contact" className="whitespace-nowrap text-sm font-semibold text-black transition hover:text-[#ff6f61]">Contact</Link>
          </nav>
          <Link href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            <Button className="h-11 rounded-full bg-[#ff6f61] px-6 font-black text-white">Try HUGGED</Button>
          </Link>
        </div>

        <button type="button" className="grid size-11 place-items-center rounded-full border border-[#333333]/15 bg-white xl:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2 border-t border-[#333333]/10 bg-[#f8f4e3] p-4 xl:hidden">
          {links.map(([label, id]) => (
            <button type="button" key={id} onClick={() => { handleNavigate(id); setMenuOpen(false); }} className="rounded-xl bg-white px-4 py-3 text-left text-sm font-semibold text-[#333333]">{label}</button>
          ))}
          <Link href="/about" onClick={() => setMenuOpen(false)} className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#333333]">About</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#333333]">Contact</Link>
          <Link href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="col-span-2 rounded-xl bg-[#333333] px-4 py-3 text-sm font-bold text-white">Try HUGGED</Link>
        </nav>
      )}
    </header>
  );
}
