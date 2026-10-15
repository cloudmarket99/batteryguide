"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Chip } from "./ui";

export type GItem = { slug: string; title: string; date: string; summary: string; model: string; no: string; img: string };
const PER = 12;

export function GalleryList({ items }: { items: GItem[] }) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const list = useMemo(() => items.filter((g) => (g.title + g.model).toLowerCase().includes(q.toLowerCase())), [items, q]);
  const pages = Math.max(1, Math.ceil(list.length / PER));
  const cur = Math.min(page, pages);
  const view = list.slice((cur - 1) * PER, cur * PER);
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">총 <b className="text-brand">{list.length}</b>건의 설치 사례</p>
        <label className="search-ring flex h-11 w-full max-w-sm items-center gap-2 rounded-full px-4">
          <Search size={16} className="text-ink-soft" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="모델명으로 검색 (예: ITX200)" aria-label="설치 사례 검색" className="flex-1 bg-transparent text-sm outline-none" />
        </label>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {view.map((g) => (
          <Link key={g.slug} href={`/install-gallery/${g.slug}`} className="group overflow-hidden rounded-[28px] bg-white shadow-[var(--dna-shadow-card)] ring-1 ring-line transition hover:-translate-y-1">
            <div className="relative aspect-[16/10]"><Image src={g.img} alt={g.title} fill sizes="400px" className="object-cover transition group-hover:scale-105" /><span className="absolute left-3 top-3"><Chip>산업용 배터리</Chip></span></div>
            <div className="p-5"><p className="text-xs text-ink-soft">{g.date}</p><h3 className="mt-1 line-clamp-2 font-extrabold leading-snug">{g.title.split("|")[0].trim()}</h3><p className="mt-2 line-clamp-2 text-[13px] leading-6 text-ink-soft">{g.summary}</p><p className="mt-3 text-sm font-bold text-brand">자세히 보기 →</p></div>
          </Link>
        ))}
      </div>
      {view.length === 0 && <p className="py-20 text-center text-ink-soft">검색 결과가 없습니다.</p>}
      <div className="mt-10 flex items-center justify-center gap-1.5">
        <button aria-label="이전 페이지" disabled={cur === 1} onClick={() => setPage(cur - 1)} className="grid size-9 place-items-center rounded-full ring-1 ring-line disabled:opacity-30"><ChevronLeft size={16} /></button>
        {Array.from({ length: pages }, (_, i) => i + 1).filter((p) => Math.abs(p - cur) <= 2 || p === 1 || p === pages).map((p, i, a) => (
          <span key={p} className="flex items-center gap-1.5">{i > 0 && a[i - 1] !== p - 1 && <span className="text-ink-soft">…</span>}
            <button onClick={() => setPage(p)} aria-current={p === cur} className={`size-9 rounded-full text-sm font-bold ${p === cur ? "bg-brand text-white" : "ring-1 ring-line hover:text-brand"}`}>{p}</button></span>
        ))}
        <button aria-label="다음 페이지" disabled={cur === pages} onClick={() => setPage(cur + 1)} className="grid size-9 place-items-center rounded-full ring-1 ring-line disabled:opacity-30"><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}
