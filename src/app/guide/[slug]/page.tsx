import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { PageHero, SectionTitle, Card } from "@/components/sites/dansuim/ui";
import { Specimen } from "@/components/sites/dansuim/specimen";
import { GUIDE, GROUPS } from "@/lib/guide";

export const dynamicParams = false;
export function generateStaticParams() { return GUIDE.map((g) => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const g = GUIDE.find((x) => x.slug === slug);
  return { title: g ? `${g.title} · 디자인 가이드` : undefined, description: g?.summary };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = GUIDE.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const g = GUIDE[i]; const grp = GROUPS.find((x) => x.key === g.group)!;
  const prev = GUIDE[i - 1]; const next = GUIDE[i + 1];
  const same = GUIDE.filter((x) => x.group === g.group && x.slug !== g.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`${grp.label} · ${String(i + 1).padStart(2, "0")} / ${GUIDE.length}`} tone="violet" title={g.title} desc={g.summary}
        crumbs={[{ label: "디자인 가이드", href: "/guide" }, { label: grp.label, href: `/guide#${g.group}` }, { label: g.title }]} />
      <div className="container-dna py-12">
        <SectionTitle em="예시">실제</SectionTitle>
        <Specimen g={g} />
        <SectionTitle em="값">스펙</SectionTitle>
        <dl className="divide-y divide-line overflow-hidden rounded-3xl ring-1 ring-line">
          {g.specs.map(([k, v]) => <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[180px_1fr]"><dt className="font-bold text-brand">{k}</dt><dd className="font-mono text-sm">{v}</dd></div>)}
        </dl>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="p-7"><p className="flex items-center gap-2 font-extrabold text-green"><Check size={18} />Do</p><ul className="mt-3 space-y-2 text-sm leading-7">{g.dos.map((d) => <li key={d}>• {d}</li>)}</ul></Card>
          <Card className="p-7"><p className="flex items-center gap-2 font-extrabold text-red"><X size={18} />Don&apos;t</p><ul className="mt-3 space-y-2 text-sm leading-7">{g.donts.map((d) => <li key={d}>• {d}</li>)}</ul></Card>
        </div>
        {same.length > 0 && (<><SectionTitle em="가이드">같은 분류의</SectionTitle>
          <div className="grid gap-4 md:grid-cols-3">{same.map((s) => <Link key={s.slug} href={`/guide/${s.slug}`}><Card className="h-full p-5 transition hover:-translate-y-1"><p className="font-extrabold">{s.title}</p><p className="mt-1 line-clamp-2 text-[13px] text-ink-soft">{s.summary}</p></Card></Link>)}</div></>)}
        <nav className="mt-12 grid gap-4 sm:grid-cols-2">
          {prev ? <Link href={`/guide/${prev.slug}`} className="rounded-3xl p-5 ring-1 ring-line hover:bg-tint"><span className="text-xs text-ink-soft">← 이전</span><p className="font-bold">{prev.title}</p></Link> : <span />}
          {next ? <Link href={`/guide/${next.slug}`} className="rounded-3xl p-5 text-right ring-1 ring-line hover:bg-tint"><span className="text-xs text-ink-soft">다음 →</span><p className="font-bold">{next.title}</p></Link> : <span />}
        </nav>
      </div>
    </>
  );
}
