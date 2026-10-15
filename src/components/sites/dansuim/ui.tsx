import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ChevronRight, Home, BatteryCharging } from "lucide-react";

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-1 text-[13px] text-ink-soft">
      <Link href="/" className="inline-flex items-center gap-1 hover:text-brand"><Home size={14} />홈</Link>
      {items.map((it, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          <ChevronRight size={14} className="opacity-50" />
          {it.href ? <Link href={it.href} className="hover:text-brand">{it.label}</Link> : <span className="font-medium text-ink">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

const HERO_BG = {
  brand: "from-[#1f5fe0] to-[#1546b0]",
  violet: "from-[#7a4fe0] to-[#4b2a9c]",
  teal: "from-[#1fa59b] to-[#127a8a]",
  navy: "from-[#12254d] to-[#0a1836]",
};

export function PageHero({ eyebrow, title, desc, crumbs, tone = "brand", image, children }: {
  eyebrow?: string; title: ReactNode; desc?: ReactNode;
  crumbs: { label: string; href?: string }[]; tone?: keyof typeof HERO_BG; image?: string; children?: ReactNode;
}) {
  return (
    <section className="bg-tint pb-2 pt-6">
      <div className="container-dna">
        <Crumbs items={crumbs} />
        <div className={`relative mt-5 overflow-hidden rounded-[40px] bg-gradient-to-br ${HERO_BG[tone]} px-7 py-12 text-white shadow-[var(--dna-shadow-float)] md:px-14 md:py-16`}>
          {image && (
            <>
              <Image src={image} alt="" fill sizes="1200px" className="object-cover opacity-30 mix-blend-luminosity" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </>
          )}
          <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-white/10" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 right-40 size-56 rounded-full bg-white/10" />
          <div className="relative">
            {eyebrow && <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-white/75">{eyebrow}</p>}
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight md:text-[42px]">{title}</h1>
            {desc && <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/85 md:text-base">{desc}</p>}
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Btn({ href, children, variant = "solid", className = "" }: {
  href: string; children: ReactNode; variant?: "solid" | "light" | "ghost" | "outline"; className?: string;
}) {
  const v = {
    solid: "bg-brand text-white hover:bg-brand-deep",
    light: "bg-white text-brand hover:bg-white/90",
    ghost: "border border-white/60 text-white hover:bg-white/10",
    outline: "border border-line text-ink hover:border-brand hover:text-brand",
  }[variant];
  const cls = `inline-flex h-11 items-center gap-1.5 rounded-full px-6 text-sm font-bold transition ${v} ${className}`;
  return /^https?:/.test(href)
    ? <a href={href} className={cls} target="_blank" rel="noreferrer">{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}

export function SectionTitle({ children, em, sub }: { children?: ReactNode; em?: string; sub?: ReactNode }) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl font-extrabold tracking-tight md:text-[28px]">{children}{em && <span className="text-brand"> {em}</span>}</h2>
      {sub && <p className="mt-2 text-[15px] leading-7 text-ink-soft">{sub}</p>}
    </div>
  );
}

export function Chip({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "violet" | "teal" | "green" | "red" | "gray" }) {
  const t = { brand: "bg-brand", violet: "bg-violet", teal: "bg-teal", green: "bg-green", red: "bg-red", gray: "bg-ink-soft" }[tone];
  return <span className={`inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-bold text-white ${t}`}>{children}</span>;
}

export function catTone(c: string): "brand" | "violet" | "teal" | "green" | "red" {
  if (c.includes("차량")) return "teal";
  if (c.includes("산업")) return "brand";
  if (c.includes("UPS")) return "violet";
  if (c.includes("계절")) return "green";
  return "red";
}

export function Cover({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 400px" }: { src: string; alt: string; className?: string; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[28px] bg-white shadow-[var(--dna-shadow-card)] ring-1 ring-line ${className}`}>{children}</div>;
}

export function IconBadge({ children }: { children: ReactNode }) {
  return <span className="grid size-12 place-items-center rounded-2xl bg-tint text-brand"><BatteryCharging className="hidden" />{children}</span>;
}
