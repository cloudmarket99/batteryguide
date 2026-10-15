import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, Phone } from "lucide-react";
import { Crumbs, Chip, catTone, Btn, Card } from "@/components/sites/dansuim/ui";
import { info } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return info.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const a = info.find((x) => x.slug === slug);
  return { title: a?.title, description: a?.summary };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const a = info.find((x) => x.slug === slug);
  if (!a) notFound();
  const rel = info.filter((x) => x.slug !== a.slug && x.category === a.category).concat(info.filter((x) => x.category !== a.category)).slice(0, 3);
  return (
    <article className="container-dna max-w-4xl py-10">
      <Crumbs items={[{ label: "실용 정보", href: "/practical-info" }, { label: a.title }]} />
      <div className="mt-6 flex items-center gap-3"><Chip tone={catTone(a.category)}>{a.category}</Chip><span className="text-sm text-ink-soft">{a.read}</span></div>
      <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">{a.title}</h1>
      <p className="mt-4 text-[17px] leading-8 text-ink-soft">{a.summary}</p>
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[36px]"><Image src={a.image} alt={a.title} fill sizes="900px" className="object-cover" priority /></div>
      <p className="mt-8 rounded-3xl bg-tint p-6 font-medium leading-8">{a.lead}</p>
      {a.sections.map((s) => (<section key={s.h} className="mt-10"><h2 className="text-2xl font-extrabold">{s.h}</h2><p className="mt-3 leading-8 text-ink-soft">{s.p}</p></section>))}
      {a.checklist.length > 0 && (<section className="mt-10"><h2 className="text-2xl font-extrabold">바로 확인할 체크리스트</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">{a.checklist.map((c, i) => (<li key={c} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 ring-1 ring-line"><span className="grid size-7 place-items-center rounded-full bg-green text-xs font-bold text-white">{i + 1}</span>{c}</li>))}</ol></section>)}
      {a.points.length > 0 && (<section className="mt-8 flex flex-wrap items-center gap-2"><b className="mr-2">핵심 포인트</b>{a.points.map((p) => <span key={p} className="inline-flex items-center gap-1 rounded-full bg-tint px-3 py-1.5 text-sm font-medium"><Check size={13} className="text-green" />{p}</span>)}</section>)}
      {a.keywords && a.keywords.length > 0 && (<section className="mt-4 flex flex-wrap items-center gap-2"><b className="mr-2 text-sm text-ink-soft">관련 검색어</b>{a.keywords.map((k) => <span key={k} className="rounded-full px-3 py-1.5 text-sm text-ink-soft ring-1 ring-line">{k}</span>)}</section>)}
      <section className="mt-12 rounded-[32px] bg-navy p-8 text-white"><p className="text-lg font-extrabold">상담 연락처</p><p className="mt-1 text-sm text-white/70">글을 보다가 바로 확인이 필요하면 아래 연락처로 문의해 주세요.</p>
        <div className="mt-5 flex flex-wrap gap-3"><Btn href={`tel:${SITE.phone}`} variant="light"><Phone size={15} />전화 상담 {SITE.phone}</Btn><Btn href="/contact" variant="ghost">문의 남기기</Btn></div></section>
      <section className="mt-14"><h2 className="text-xl font-extrabold">함께 보면 좋은 글</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">{rel.map((r) => (<Link key={r.slug} href={`/practical-info/${r.slug}`}><Card className="h-full p-5 transition hover:-translate-y-1"><Chip tone={catTone(r.category)}>{r.category}</Chip><p className="mt-2 font-extrabold leading-snug">{r.title}</p><p className="mt-2 line-clamp-2 text-sm text-ink-soft">{r.summary}</p></Card></Link>))}</div></section>
    </article>
  );
}
