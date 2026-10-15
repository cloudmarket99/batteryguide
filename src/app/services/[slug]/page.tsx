import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero, Btn, SectionTitle, Card, Chip } from "@/components/sites/dansuim/ui";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  return { title: s?.title, description: s?.desc };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHero eyebrow={s.eyebrow} tone={s.tone} title={s.headline} desc={s.desc} image={s.image} crumbs={[{ label: "서비스", href: "/services" }, { label: s.title }]}>
        <Btn href="/contact" variant="light">상담 요청</Btn><Btn href="/install-gallery" variant="ghost">설치 사례 보기</Btn>
      </PageHero>
      <section className="container-dna py-12">
        <div className="flex flex-wrap gap-2">{s.tags.map((t) => <Chip key={t}>{t}</Chip>)}</div>
        <SectionTitle em="현장" sub="배터리는 같은 용량이라도 사용 환경과 운영 조건에 따라 필요한 기준이 달라집니다.">이런</SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">{s.cases.map((c, i) => (<Card key={c.t} className="p-7"><p className="text-3xl font-black text-brand/25">0{i + 1}</p><h3 className="mt-2 text-lg font-extrabold">{c.t}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{c.d}</p></Card>))}</div>
      </section>
      <section className="bg-tint py-14"><div className="container-dna grid gap-10 lg:grid-cols-2">
        <div><SectionTitle em="항목">상담 전 확인하면 좋은</SectionTitle>
          <ul className="grid gap-3">{s.checklist.map((c) => <li key={c} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 text-[15px] font-medium shadow-[var(--dna-shadow-card)]"><Check className="text-green" size={18} />{c}</li>)}</ul></div>
        <div><SectionTitle em="흐름">진행</SectionTitle>
          <ol className="space-y-4">{s.process.map((p, i) => (<li key={p.t} className="flex gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-sm font-extrabold text-white">{i + 1}</span><div><p className="font-extrabold">{p.t}</p><p className="mt-1 text-sm leading-6 text-ink-soft">{p.d}</p></div></li>))}</ol></div>
      </div></section>
      <section className="container-dna py-14"><SectionTitle em="질문">자주 묻는</SectionTitle>
        <div className="space-y-3">{s.faq.map((f) => (<details key={f.q} className="group rounded-3xl bg-white p-6 ring-1 ring-line"><summary className="cursor-pointer list-none font-extrabold">Q. {f.q}</summary><p className="mt-3 text-sm leading-7 text-ink-soft">{f.a}</p></details>))}</div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[32px] bg-navy p-8 text-white"><div><p className="text-lg font-extrabold">{s.title} 상담이 필요하신가요?</p><p className="text-sm text-white/70">설비 종류, 위치, 증상만 알려주셔도 상담을 시작할 수 있습니다.</p></div><a href={`tel:${SITE.phone}`} className="rounded-full bg-white px-6 py-3 font-extrabold text-brand">{SITE.phone}</a></div>
        <p className="mt-6 text-sm"><Link href="/services" className="font-bold text-brand">← 서비스 전체 보기</Link></p>
      </section>
    </>
  );
}
