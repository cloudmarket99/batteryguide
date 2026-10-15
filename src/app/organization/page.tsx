import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, Card, SectionTitle } from "@/components/sites/dansuim/ui";
import { DEPTS } from "@/lib/site";
import { IMG } from "@/lib/data";

export const metadata: Metadata = { title: "조직도" };

export default function Organization() {
  const roots = DEPTS.filter((d) => !d.parent);
  const kids = (slug: string) => DEPTS.filter((d) => d.parent === slug);
  const Node = ({ slug, depth }: { slug: string; depth: number }) => {
    const d = DEPTS.find((x) => x.slug === slug)!;
    return (
      <li>
        <Link href={`/organization/${d.slug}`} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-line transition hover:bg-tint">
          <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">{d.code}</span>
          <span className="font-extrabold">{d.name}</span>
          <span className="ml-auto hidden text-xs text-ink-soft md:block">{d.desc.slice(0, 34)}…</span>
        </Link>
        {kids(slug).length > 0 && (
          <ul className="ml-6 mt-2 space-y-2 border-l-2 border-line pl-4">{kids(slug).map((k) => <Node key={k.slug} slug={k.slug} depth={depth + 1} />)}</ul>
        )}
      </li>
    );
  };
  return (
    <>
      <PageHero eyebrow="BATTERY MONSTER ORGANIZATION" tone="navy" title="서로 다른 전문성, 하나의 결과." image={IMG.about} crumbs={[{ label: "회사소개", href: "/about" }, { label: "조직도" }]}
        desc="역할을 나누고 결과를 연결하며 함께 일하는 조직입니다. 부서를 선택하면 담당 업무를 확인할 수 있습니다." />
      <section className="container-dna py-14">
        <SectionTitle em="조직도">밧데리몬스터MAX</SectionTitle>
        <ul className="space-y-4">{roots.map((r) => <Node key={r.slug} slug={r.slug} depth={0} />)}</ul>
        <div className="mt-12 grid gap-4 md:grid-cols-3">{DEPTS.filter((d) => d.parent === "management" || d.parent === "it").map((d) => (
          <Link key={d.slug} href={`/organization/${d.slug}`}><Card className="h-full p-6 transition hover:-translate-y-1"><p className="text-xs font-bold text-brand">{d.code}</p><p className="mt-1 text-lg font-extrabold">{d.name}</p><p className="mt-2 text-sm leading-6 text-ink-soft">{d.desc}</p></Card></Link>))}</div>
      </section>
    </>
  );
}
