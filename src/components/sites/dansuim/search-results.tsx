"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export type Doc = { type: string; title: string; desc: string; href: string };
const TYPES = ["전체", "서비스", "실용정보", "설치사례", "조직", "가이드"];

export function SearchResults({ docs }: { docs: Doc[] }) {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [t, setT] = useState("전체");
  const res = useMemo(() => {
    const k = q.trim().toLowerCase();
    if (!k) return [];
    return docs.filter((d) => (t === "전체" || d.type === t) && (d.title + " " + d.desc).toLowerCase().includes(k));
  }, [q, t, docs]);
  return (
    <div>
      <label className="search-ring flex h-14 max-w-xl items-center gap-3 rounded-full px-6">
        <Search size={18} className="text-ink-soft" />
        <input value={q} onChange={(e) => setQ(e.target.value)} autoFocus placeholder="검색어를 입력하세요" aria-label="검색어" className="flex-1 bg-transparent outline-none" />
      </label>
      <div className="mt-5 flex flex-wrap gap-2">{TYPES.map((x) => <button key={x} onClick={() => setT(x)} className={`rounded-full px-4 py-1.5 text-sm font-bold ${t === x ? "bg-brand text-white" : "bg-tint text-ink-soft"}`}>{x}</button>)}</div>
      <p className="mt-6 text-sm text-ink-soft">{q.trim() ? <>‘<b className="text-ink">{q}</b>’ 검색 결과 <b className="text-brand">{res.length}</b>건</> : "검색어를 입력하면 결과가 표시됩니다."}</p>
      <ul className="mt-4 divide-y divide-line">
        {res.slice(0, 60).map((d) => (
          <li key={d.href}><Link href={d.href} className="block py-4 hover:bg-tint/60"><span className="mr-2 rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">{d.type}</span><b>{d.title}</b><p className="mt-1 line-clamp-1 text-sm text-ink-soft">{d.desc}</p></Link></li>
        ))}
      </ul>
      {q.trim() && res.length === 0 && <p className="py-16 text-center text-ink-soft">검색 결과가 없습니다. 다른 키워드(예: 산업용 배터리, UPS)로 검색해 보세요.</p>}
    </div>
  );
}
