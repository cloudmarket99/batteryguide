import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Crumbs, Chip, Btn, Card } from "@/components/sites/dansuim/ui";
import { gallery } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return gallery.map((g) => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const g = gallery.find((x) => x.slug === slug);
  return { title: g?.title, description: g?.summary };
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = gallery.find((x) => x.slug === slug);
  if (!g) notFound();
  const idx = gallery.findIndex((x) => x.slug === slug);
  const prev = gallery[idx + 1]; const next = gallery[idx - 1];
  const steps = g.steps.split(",").map((s) => s.trim()).filter(Boolean);
  const photos = g.images && g.images.length > 0 ? g.images : [g.img];
  return (
    <article className="container-dna max-w-4xl py-10">
      <Crumbs items={[{ label: "설치 사례", href: "/install-gallery" }, { label: g.site || g.title }]} />
      <div className="mt-6 flex items-center gap-3"><Chip>{g.category}</Chip><span className="text-sm text-ink-soft">{g.date.replaceAll("-", ".")}</span></div>
      <h1 className="mt-3 text-2xl font-extrabold leading-tight md:text-4xl">{g.title}</h1>
      <p className="mt-4 text-[17px] leading-8 text-ink-soft">{g.summary}</p>
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[36px]"><Image src={g.img} alt={g.title} fill sizes="900px" className="object-cover" priority /></div>

      {g.tldr && g.tldr.length > 0 && (
        <section className="mt-10 rounded-[28px] bg-tint p-6 md:p-8">
          <h2 className="text-xl font-extrabold">TL;DR <span className="text-sm font-bold text-brand">3줄 요약</span></h2>
          <ul className="mt-3 space-y-2 leading-7">{g.tldr.map((t, i) => <li key={i}>• {t}</li>)}</ul>
        </section>)}

      <section className="mt-10"><h2 className="text-2xl font-extrabold">핵심 요약 <span className="text-sm font-bold text-brand">Summary</span></h2>
        <dl className="mt-4 divide-y divide-line overflow-hidden rounded-3xl ring-1 ring-line">
          {[["작업 구분", g.work], ["설치 현장", g.site || "-"], ["적용 배터리", g.battery], ["진행 단계", g.steps]].map(([k, v]) => (
            <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[140px_1fr]"><dt className="font-bold text-brand">{k}</dt><dd>{v}</dd></div>))}
        </dl></section>

      <section className="mt-10"><h2 className="text-2xl font-extrabold">작업 기준 <span className="text-sm font-bold text-brand">Work Standard</span></h2>
        <ul className="mt-4 space-y-3 leading-8 text-ink-soft">
          <li>• 작업 전 UPS 배터리 상태, 랙 내부 공간, 단자 체결 상태를 먼저 확인합니다.</li>
          <li>• 배터리 분리와 설치 과정에서는 전원 차단, 잔류 전압 확인, 작업 동선 정리를 함께 진행합니다.</li>
          <li>• 신품 배터리는 규격과 수량을 확인한 뒤 배선 방향과 극성을 맞춰 설치합니다.</li>
          <li>• 설치 후에는 연결부 흔들림, 케이블 정리 상태, 장비 동작 여부를 다시 점검합니다.</li></ul></section>

      {g.story && g.story.map((s) => (
        <section key={s.h} className="mt-10">
          <h2 className="text-2xl font-extrabold">{s.h}</h2>
          <p className="mt-3 leading-8 text-ink-soft">{s.p}</p>
          {s.list && s.list.length > 0 && (
            <ul className="mt-4 space-y-2">{s.list.map((c) => (
              <li key={c} className="rounded-2xl bg-white px-5 py-3 ring-1 ring-line">✓ {c}</li>))}</ul>)}
        </section>))}

      <section className="mt-10"><h2 className="text-2xl font-extrabold">설치 전·후 현장 사진 <span className="text-sm font-bold text-brand">Photos ({photos.length}장)</span></h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">{photos.map((src, i) => (
          <Card key={src + i} className="overflow-hidden"><div className="relative aspect-[4/3]"><Image src={src} alt={`${g.site || g.title} 현장 사진 ${i + 1}`} fill sizes="450px" className="object-cover" loading="lazy" /></div>
            <div className="p-4"><p className="text-xs font-bold text-brand">PHOTO {i + 1}</p><p className="font-extrabold">{i === 0 ? "교체 후 배터리 랙 전체" : `설치 현장 기록 ${i + 1}`}</p></div></Card>))}</div>
        <ol className="mt-6 flex flex-wrap gap-2">{steps.map((s, i) => <li key={s} className="rounded-full bg-tint px-3.5 py-1.5 text-sm font-medium"><b className="text-brand">{i + 1}</b> {s}</li>)}</ol></section>

      {g.faq && g.faq.length > 0 && (
        <section className="mt-10"><h2 className="text-2xl font-extrabold">자주 묻는 질문 <span className="text-sm font-bold text-brand">FAQ</span></h2>
          <div className="mt-4 space-y-4">{g.faq.map((f) => (
            <div key={f.q} className="rounded-3xl p-6 ring-1 ring-line"><p className="font-extrabold">Q. {f.q}</p><p className="mt-2 leading-7 text-ink-soft">A. {f.a}</p></div>))}</div></section>)}

      {g.tags && g.tags.length > 0 && (
        <section className="mt-8 flex flex-wrap items-center gap-2"><b className="mr-2">태그</b>{g.tags.map((t) => <span key={t} className="rounded-full bg-tint px-3 py-1.5 text-sm font-medium">#{t}</span>)}</section>)}

      <section className="mt-12 rounded-[32px] bg-navy p-8 text-white"><p className="text-lg font-extrabold">산업용 배터리 설치 문의</p><p className="mt-1 text-sm text-white/70">{g.cta || "설비 종류, 위치, 증상만 알려주셔도 상담을 시작할 수 있습니다."}</p>
        <div className="mt-5 flex flex-wrap gap-3"><Btn href={`tel:${SITE.phone}`} variant="light"><Phone size={15} />{SITE.phone}</Btn><Btn href="/services/industrial-battery" variant="ghost">서비스 보기</Btn></div></section>

      {g.source_url && <p className="mt-6 text-xs text-ink-soft">원본 출처: <a className="underline" href={g.source_url} target="_blank" rel="noopener">밧데리몬스터 설치사례 — {g.source_title}</a>를 바탕으로 재구성했습니다.</p>}

      <nav className="mt-10 grid gap-4 sm:grid-cols-2">
        {prev ? <Link href={`/install-gallery/${prev.slug}`} className="rounded-3xl p-5 ring-1 ring-line hover:bg-tint"><span className="text-xs text-ink-soft">← 이전 사례</span><p className="mt-1 line-clamp-1 font-bold">{prev.title}</p></Link> : <span />}
        {next ? <Link href={`/install-gallery/${next.slug}`} className="rounded-3xl p-5 text-right ring-1 ring-line hover:bg-tint"><span className="text-xs text-ink-soft">다음 사례 →</span><p className="mt-1 line-clamp-1 font-bold">{next.title}</p></Link> : <span />}
      </nav>
    </article>
  );
}
