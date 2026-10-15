import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero, Card, SectionTitle, Btn } from "@/components/sites/dansuim/ui";
import { DEPTS, SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return DEPTS.map((d) => ({ slug: d.slug.split("/") })); }

const find = (slug: string[]) => DEPTS.find((d) => d.slug === slug.join("/"));
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params; const d = find(slug);
  return { title: d?.name, description: d?.desc };
}

const STEPS = ["현황을 확인합니다", "기준을 정합니다", "실행하고 공유합니다"];

export default async function Dept({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params; const d = find(slug);
  if (!d) notFound();
  const trail: typeof DEPTS = []; let cur: typeof d | undefined = d;
  while (cur) { trail.unshift(cur); cur = DEPTS.find((x) => x.slug === cur!.parent); }
  const kids = DEPTS.filter((x) => x.parent === d.slug);
  const tone = d.code.startsWith("IT") ? "violet" : d.code === "CEO" ? "navy" : "brand";
  return (
    <>
      <PageHero eyebrow={`${d.code} / BATTERY MONSTER ORGANIZATION`} tone={tone} title={d.name} desc={d.desc}
        crumbs={[{ label: "조직도", href: "/organization" }, ...trail.map((t, i) => ({ label: t.name, href: i < trail.length - 1 ? `/organization/${t.slug}` : undefined }))]} />
      <section className="container-dna py-14">
        <SectionTitle em="업무">주요 담당</SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">{[`${d.name}의 목표 수립`, `${d.name}의 실행과 점검`, `${d.name}의 협업과 공유`].map((t, i) => (
          <Card key={t} className="p-7"><p className="text-3xl font-black text-brand/25">0{i + 1}</p><h3 className="mt-2 text-lg font-extrabold">{t}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{["필요를 확인하고 우선순위를 정해 부서 목표로 연결합니다.", "결과를 확인하고 개선 사항을 다음 업무에 반영합니다.", "관련 부서와 정보를 공유해 고객 응대의 일관성을 유지합니다."][i]}</p></Card>))}</div>
        <SectionTitle em="과정">일하는</SectionTitle>
        <ol className="grid gap-4 md:grid-cols-3">{STEPS.map((s, i) => (<li key={s} className="rounded-3xl bg-tint p-6"><span className="text-sm font-black text-brand">STEP 0{i + 1}</span><p className="mt-1 font-extrabold">{s}</p></li>))}</ol>
        {kids.length > 0 && (<><SectionTitle em="조직">소속</SectionTitle>
          <div className="grid gap-4 md:grid-cols-2">{kids.map((k) => (<Link key={k.slug} href={`/organization/${k.slug}`}><Card className="p-6 transition hover:-translate-y-1"><p className="text-xs font-bold text-brand">{k.code}</p><p className="text-lg font-extrabold">{k.name}</p><p className="mt-1 text-sm text-ink-soft">{k.desc}</p></Card></Link>))}</div></>)}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[32px] bg-navy p-8 text-white"><div><p className="text-lg font-extrabold">부서 업무에 대해 문의하세요.</p><p className="text-sm text-white/70">문의 내용을 확인하고 관련 부서의 업무로 연결해드립니다.</p></div><Btn href={`tel:${SITE.phone}`} variant="light">{SITE.phone}</Btn></div>
      </section>
    </>
  );
}
