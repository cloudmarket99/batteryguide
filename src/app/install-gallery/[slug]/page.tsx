import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Crumbs, Chip, Btn, Card } from "@/components/sites/dansuim/ui";
import { gallery, galleryImage, galleryShort, proImage, galleryIndex } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return gallery.map((g) => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const g = gallery.find((x) => x.slug === slug);
  return { title: g?.title.split("|")[0].trim(), description: g?.summary };
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const g = gallery.find((x) => x.slug === slug);
  if (!g) notFound();
  const idx = galleryIndex(slug); const { model } = galleryShort(g);
  const prev = gallery[idx + 1]; const next = gallery[idx - 1];
  const steps = g.steps.split(",").map((s) => s.trim());
  const photos = ["기존 UPS 배터리 상태 확인", "노후 산업용 배터리 분리", "신품 산업용 배터리 설치"];
  return (
    <article className="container-dna max-w-4xl py-10">
      <Crumbs items={[{ label: "설치 사례", href: "/install-gallery" }, { label: g.title.split("|")[0].trim() }]} />
      <div className="mt-6 flex items-center gap-3"><Chip>{g.category}</Chip><span className="text-sm text-ink-soft">{g.date.replaceAll("-", ".")}</span></div>
      <h1 className="mt-3 text-2xl font-extrabold leading-tight md:text-4xl">{g.title}</h1>
      <p className="mt-4 text-[17px] leading-8 text-ink-soft">{g.summary}</p>
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[36px]"><Image src={galleryImage(slug)} alt={g.title} fill sizes="900px" className="object-cover" priority /></div>
      <section className="mt-10"><h2 className="text-2xl font-extrabold">핵심 요약 <span className="text-sm font-bold text-brand">Summary</span></h2>
        <dl className="mt-4 divide-y divide-line overflow-hidden rounded-3xl ring-1 ring-line">
          {[["작업 구분", g.work], ["현장 표기", `OO 현장 설치 사례 ${galleryShort(g).no}`], ["적용 배터리", g.battery || model || "현장 규격 산업용 배터리"], ["진행 단계", g.steps]].map(([k, v]) => (
            <div key={k} className="grid gap-1 px-6 py-4 sm:grid-cols-[140px_1fr]"><dt className="font-bold text-brand">{k}</dt><dd>{v}</dd></div>))}
        </dl></section>
      <section className="mt-10"><h2 className="text-2xl font-extrabold">작업 기준 <span className="text-sm font-bold text-brand">Work Standard</span></h2>
        <ul className="mt-4 space-y-3 leading-8 text-ink-soft">
          <li>• 작업 전 UPS 배터리 상태, 랙 내부 공간, 단자 체결 상태를 먼저 확인합니다.</li>
          <li>• 배터리 분리와 설치 과정에서는 전원 차단, 잔류 전압 확인, 작업 동선 정리를 함께 진행합니다.</li>
          <li>• 신품 배터리는 규격과 수량을 확인한 뒤 배선 방향과 극성을 맞춰 설치합니다.</li>
          <li>• 설치 후에는 연결부 흔들림, 케이블 정리 상태, 장비 동작 여부를 다시 점검합니다.</li></ul></section>
      <section className="mt-10"><h2 className="text-2xl font-extrabold">설치 작업 과정 <span className="text-sm font-bold text-brand">Installation Process</span></h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">{photos.map((p, i) => (
          <Card key={p} className="overflow-hidden"><div className="relative aspect-[4/3]"><Image src={proImage(idx * 3 + i + 7)} alt={p} fill sizes="300px" className="object-cover" /></div>
            <div className="p-4"><p className="text-xs font-bold text-brand">STEP {i + 1}</p><p className="font-extrabold">{p}</p></div></Card>))}</div>
        <ol className="mt-6 flex flex-wrap gap-2">{steps.map((s, i) => <li key={s} className="rounded-full bg-tint px-3.5 py-1.5 text-sm font-medium"><b className="text-brand">{i + 1}</b> {s}</li>)}</ol>
        <p className="mt-3 text-xs text-ink-soft">※ 본 사이트의 사진은 밧데리몬스터MAX 제공 현장 이미지 세트에서 구성한 예시 이미지이며, 원본 현장 사진과 다를 수 있습니다.</p></section>
      <section className="mt-12 rounded-[32px] bg-navy p-8 text-white"><p className="text-lg font-extrabold">산업용 배터리 설치 문의</p><p className="mt-1 text-sm text-white/70">설비 종류, 위치, 증상만 알려주셔도 상담을 시작할 수 있습니다.</p>
        <div className="mt-5 flex flex-wrap gap-3"><Btn href={`tel:${SITE.phone}`} variant="light"><Phone size={15} />{SITE.phone}</Btn><Btn href="/services/industrial-battery" variant="ghost">서비스 보기</Btn></div></section>
      <nav className="mt-10 grid gap-4 sm:grid-cols-2">
        {prev ? <Link href={`/install-gallery/${prev.slug}`} className="rounded-3xl p-5 ring-1 ring-line hover:bg-tint"><span className="text-xs text-ink-soft">← 이전 사례</span><p className="mt-1 line-clamp-1 font-bold">{prev.title.split("|")[0]}</p></Link> : <span />}
        {next ? <Link href={`/install-gallery/${next.slug}`} className="rounded-3xl p-5 text-right ring-1 ring-line hover:bg-tint"><span className="text-xs text-ink-soft">다음 사례 →</span><p className="mt-1 line-clamp-1 font-bold">{next.title.split("|")[0]}</p></Link> : <span />}
      </nav>
    </article>
  );
}
