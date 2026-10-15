import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Phone, Mail } from "lucide-react";
import { PageHero, Chip, catTone, SectionTitle, Card } from "@/components/sites/dansuim/ui";
import { info, IMG } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "실용 정보" };

export default function PracticalInfo() {
  return (
    <>
      <PageHero eyebrow="배터리 실용 정보" title={<>배터리 관리에 필요한<br />실용 정보를 정리했습니다.</>} image={IMG.car} crumbs={[{ label: "실용 정보" }]}
        desc="차량용 배터리 점검부터 산업용 배터리 설치 사진 견적, UPS 교체 전 확인할 항목까지 현장에서 바로 써먹을 수 있는 기준을 모았습니다." />
      <section className="container-dna py-12">
        <Card className="flex flex-wrap items-center justify-between gap-4 p-6"><div><p className="font-extrabold">빠른 상담</p><p className="text-sm text-ink-soft">산업용 배터리 설치, UPS 교체, 긴급 출동이 필요한 경우 담당자가 상담 범위를 빠르게 정리해드립니다.</p></div>
          <div className="flex gap-3 text-sm font-bold text-brand"><a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-1"><Phone size={15} />{SITE.phone}</a><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1"><Mail size={15} />{SITE.email}</a></div></Card>
        <div className="mt-12"><SectionTitle em="팁">실생활과 현장에서 바로 쓰는 배터리</SectionTitle></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {info.map((a, i) => (
            <Link key={a.slug} href={`/practical-info/${a.slug}`} className="group">
              <Card className="h-full overflow-hidden transition group-hover:-translate-y-1">
                <div className="relative aspect-[16/10]"><Image src={a.image} alt={a.title} fill sizes="400px" className="object-cover" /><span className="absolute left-3 top-3"><Chip tone={catTone(a.category)}>{a.category}</Chip></span></div>
                <div className="p-6"><p className="text-xs font-bold text-ink-soft">{String(i + 1).padStart(2, "0")} · {a.read}</p><h3 className="mt-1 text-lg font-extrabold leading-snug">{a.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-soft">{a.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">{a.points.map((p) => <span key={p} className="rounded-full bg-tint px-2.5 py-1 text-[11px] font-medium text-ink-soft">{p}</span>)}</div></div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
