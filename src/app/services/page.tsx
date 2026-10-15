import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { PageHero, Btn, SectionTitle, Card } from "@/components/sites/dansuim/ui";
import { SERVICES } from "@/lib/services";
import { IMG } from "@/lib/data";

export const metadata: Metadata = { title: "서비스" };

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Battery Distribution" title="차량용·산업용 배터리 유통을 안정적으로 지원합니다." crumbs={[{ label: "서비스" }]} image={IMG.b2b}
        desc="자동차 배터리, 산업용 배터리 공급, UPS 배터리 교체를 필요한 수량과 일정에 맞춰 지원하는 배터리 유통 파트너입니다.">
        <Btn href="/services/industrial-battery" variant="light">산업용 배터리</Btn><Btn href="/contact" variant="ghost">상담 요청</Btn>
      </PageHero>
      <section className="container-dna py-14">
        <SectionTitle em="서비스" sub="필요한 배터리를, 필요한 일정에 맞춰 공급합니다.">밧데리몬스터MAX의</SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              <Card className="overflow-hidden transition hover:-translate-y-1">
                <div className="relative aspect-[4/3]"><Image src={s.image} alt={s.title} fill sizes="400px" className="object-cover" /></div>
                <div className="p-6"><p className="text-xs font-bold text-brand">{s.eyebrow}</p><h3 className="mt-1 text-xl font-extrabold">{s.title}</h3><p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-soft">{s.desc}</p></div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {["차량용 배터리 공급", "산업용 배터리 공급", "UPS 배터리 교체", "B2B 대량 발주"].map((t, i) => (
            <Card key={t} className="p-6"><p className="text-3xl font-black text-brand/30">0{i + 1}</p><p className="mt-2 font-extrabold">{t}</p></Card>
          ))}
        </div>
      </section>
    </>
  );
}
