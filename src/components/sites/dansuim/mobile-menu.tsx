"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button aria-label={open ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full bg-tint">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full max-h-[80vh] overflow-auto border-b border-line bg-white p-5 shadow-xl">
          {NAV.map((n) => (
            <div key={n.label} className="border-b border-line py-3">
              <Link href={n.href} onClick={() => setOpen(false)} className="text-base font-extrabold">{n.label}</Link>
              <div className="mt-2 flex flex-wrap gap-2">
                {n.children.map((c) => (
                  <Link key={c.label} href={c.href} onClick={() => setOpen(false)} className="rounded-full bg-tint px-3 py-1.5 text-[13px] text-ink-soft">{c.label}</Link>
                ))}
              </div>
            </div>
          ))}
          <a href={`tel:${SITE.phone}`} className="mt-4 block rounded-full bg-brand py-3 text-center font-bold text-white">전화 상담 {SITE.phone}</a>
        </div>
      )}
    </div>
  );
}
