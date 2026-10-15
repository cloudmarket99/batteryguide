"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Search, Pause, Play } from "lucide-react";

export function SearchBar() {
  const [q, setQ] = useState("");
  const router = useRouter();
  const hot = ["산업용 배터리", "UPS 교체", "사진 견적", "시동 불량", "긴급 출동"];
  return (
    <div className="mx-auto max-w-[560px]">
      <form
        onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q.trim())}`); }}
        className="search-ring relative flex h-14 items-center rounded-full px-6 shadow-[var(--dna-shadow-card)]"
        role="search"
      >
        <span className="absolute -top-3 left-6 rounded-full bg-ink px-3 py-0.5 text-[11px] font-bold text-white">오늘, HOT키워드</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="찾으시는 배터리 정보를 검색하세요"
          aria-label="통합검색"
          className="h-full flex-1 bg-transparent text-[15px] font-medium outline-none placeholder:text-ink-soft/70"
        />
        <button aria-label="검색" className="grid size-9 place-items-center rounded-full text-red"><Search size={20} /></button>
      </form>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {hot.map((h) => (
          <Link key={h} href={`/search?q=${encodeURIComponent(h)}`} className="rounded-full bg-tint px-3 py-1 text-[12px] font-medium text-ink-soft hover:text-brand">#{h}</Link>
        ))}
      </div>
    </div>
  );
}

export function HScroll({ children, title }: { children: React.ReactNode; title?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => ref.current?.scrollBy({ left: d * 320, behavior: "smooth" });
  return (
    <div className="relative" aria-label={title}>
      <button aria-label="이전" onClick={() => go(-1)} className="absolute -left-4 top-1/3 z-10 hidden size-9 place-items-center rounded-full bg-white shadow-md ring-1 ring-line md:grid"><ChevronLeft size={18} /></button>
      <div ref={ref} className="scroll-hide flex snap-x gap-4 overflow-x-auto scroll-smooth">{children}</div>
      <button aria-label="다음" onClick={() => go(1)} className="absolute -right-4 top-1/3 z-10 hidden size-9 place-items-center rounded-full bg-white shadow-md ring-1 ring-line md:grid"><ChevronRight size={18} /></button>
    </div>
  );
}

export type Slide = { eyebrow: string; title: string; sub: string; href: string; cls: string; img: string; };
export function Banners({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const n = slides.length;
  const s = slides[i];
  // autoplay via CSS-free interval kept simple
  useAuto(play, () => setI((v) => (v + 1) % n));
  return (
    <div className="relative">
      <div key={i} className={`relative flex min-h-[290px] overflow-hidden rounded-[36px] ${s.cls} p-8 text-white transition-all md:min-h-[360px] md:p-10`}>
        <div className="relative z-10 flex max-w-[55%] flex-col">
          <p className="text-[13px] font-bold opacity-90">{s.eyebrow}</p>
          <h3 className="mt-3 text-[28px] font-extrabold leading-tight md:text-[34px]">{s.title}</h3>
          <p className="mt-3 text-[14px] opacity-90">{s.sub}</p>
          <Link href={s.href} className="mt-auto pt-8 text-[13px] font-bold underline-offset-4 hover:underline">자세히보기 →</Link>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.img} alt="" className="absolute inset-y-0 right-0 h-full w-[52%] object-cover [mask-image:linear-gradient(90deg,transparent,#000_35%)]" />
      </div>
      <div className="mt-3 flex items-center gap-3 text-xs font-bold text-ink-soft">
        <button aria-label={play ? "일시정지" : "재생"} onClick={() => setPlay(!play)} className="grid size-6 place-items-center rounded-full ring-1 ring-line">{play ? <Pause size={11} /> : <Play size={11} />}</button>
        <span><b className="text-ink">{i + 1}</b> / {n}</span>
        <div className="flex gap-1.5">{slides.map((_, k) => <button key={k} aria-label={`${k + 1}번 슬라이드`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-brand" : "w-1.5 bg-line"}`} />)}</div>
        <div className="ml-auto flex gap-2">
          <button aria-label="이전" onClick={() => setI((i - 1 + n) % n)} className="grid size-8 place-items-center rounded-full bg-white ring-1 ring-line"><ChevronLeft size={16} /></button>
          <button aria-label="다음" onClick={() => setI((i + 1) % n)} className="grid size-8 place-items-center rounded-full bg-white ring-1 ring-line"><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}

function useAuto(on: boolean, fn: () => void) {
  useEffect(() => {
    if (!on) return;
    const t = setInterval(fn, 5500);
    return () => clearInterval(t);
  });
}

export type Tab = { key: string; label: string; items: { tag: string; title: string; date: string; href: string }[] };
export function NoticeTabs({ tabs }: { tabs: Tab[] }) {
  const [k, setK] = useState(tabs[0].key);
  const cur = tabs.find((t) => t.key === k)!;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2" role="tablist">
        <h2 className="mr-2 flex items-center gap-2 text-lg font-extrabold"><span className="grid size-5 place-items-center rounded-full bg-violet text-[10px] text-white">✓</span>알림 모아보기</h2>
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={t.key === k} onClick={() => setK(t.key)} className={`text-[15px] font-bold ${t.key === k ? "text-green" : "text-ink-soft hover:text-ink"}`}>{t.label}</button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cur.items.map((it) => (
          <Link key={it.href + it.title} href={it.href} className="flex min-h-[170px] flex-col rounded-[24px] bg-white p-5 shadow-[var(--dna-shadow-card)] ring-1 ring-line transition hover:-translate-y-0.5">
            <span className="text-[12px] font-bold text-brand">• {it.tag}</span>
            <p className="mt-3 line-clamp-3 text-[14px] font-medium leading-6">{it.title}</p>
            <span className="mt-auto border-t border-line pt-3 text-[12px] text-ink-soft">{it.date}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export type SvcTab = { label: string; items: { label: string; href: string }[] };
export function ServiceTabs({ tabs, icons }: { tabs: SvcTab[]; icons: React.ReactNode[] }) {
  const [k, setK] = useState(0);
  return (
    <div className="grid overflow-hidden rounded-[32px] bg-white shadow-[var(--dna-shadow-card)] ring-1 ring-line md:grid-cols-[240px_1fr]">
      <div className="flex gap-2 bg-tint p-3 md:flex-col" role="tablist">
        {tabs.map((t, idx) => (
          <button key={t.label} role="tab" aria-selected={idx === k} onClick={() => setK(idx)} className={`rounded-2xl px-5 py-3 text-left text-[15px] font-bold ${idx === k ? "bg-green text-white shadow" : "text-ink-soft hover:text-ink"}`}>{t.label}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 p-6 sm:grid-cols-3 lg:grid-cols-6">
        {tabs[k].items.map((it, idx) => (
          <Link key={it.label} href={it.href} className="flex flex-col items-center gap-3 rounded-2xl px-2 py-4 text-center text-[13px] font-medium hover:bg-tint">
            <span className="text-ink">{icons[(idx + k * 2) % icons.length]}</span>{it.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
