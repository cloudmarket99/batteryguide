import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import { PageHero, Btn, Card, SectionTitle } from "@/components/sites/dansuim/ui";
import { SITE } from "@/lib/site";
import { IMG } from "@/lib/data";

export const metadata: Metadata = { title: "문의 · 오시는 길" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Industrial Battery Installation" title="배터리 설치 상담을 전화로 빠르게 안내합니다." image={IMG.main} crumbs={[{ label: "문의" }]}
        desc="설비 유형, 설치 위치와 현재 증상을 전화로 알려주시면 담당자가 필요한 배터리 규격, 교체 범위와 다음 절차를 안내해드립니다.">
        <Btn href={`tel:${SITE.phone}`} variant="light"><Phone size={16} />전화 상담 {SITE.phone}</Btn>
      </PageHero>
      <section className="container-dna grid gap-6 py-14 md:grid-cols-2">
        <Card className="p-8"><SectionTitle em="정보">연락처</SectionTitle>
          <ul className="space-y-4 text-[15px]">
            <li className="flex gap-3"><Phone className="text-brand" size={20} /><span><b>대표번호</b><br />{SITE.phone}</span></li>
            <li className="flex gap-3"><Mail className="text-brand" size={20} /><span><b>이메일</b><br />{SITE.email}</span></li>
            <li className="flex gap-3"><MapPin className="text-brand" size={20} /><span><b>본사</b><br />{SITE.address}</span></li>
            <li className="flex gap-3"><MapPin className="text-brand" size={20} /><span><b>온라인 사업부</b><br />{SITE.addressOnline}</span></li>
            <li className="flex gap-3"><Phone className="text-brand" size={20} /><span><b>배터리 도매 &amp; 창업문의</b><br />{SITE.contactPerson} | FAX {SITE.fax}</span></li>
          </ul></Card>
        <Card className="p-8"><SectionTitle em="정보">전화 전 확인하면 좋은</SectionTitle>
          <ol className="space-y-3">{["설비 종류와 현재 배터리 모델", "필요 수량 또는 용량", "설치 지역과 현장 진입 조건", "희망 교체 일정과 정전 가능 시간"].map((t, i) => (
            <li key={t} className="flex items-center gap-3 rounded-2xl bg-tint px-4 py-3"><span className="grid size-7 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>{t}</li>))}</ol>
          <p className="mt-5 text-sm text-ink-soft">배터리 수량을 몰라도 괜찮습니다. 설비 종류, 위치와 증상만 알려주셔도 상담을 시작할 수 있습니다.</p></Card>
        <div className="md:col-span-2 grid gap-4 sm:grid-cols-4">{["산업용 배터리 설치", "UPS 배터리 교체", "차량용 배터리", "법인 정기관리"].map((t, i) => (<Card key={t} className="p-5 text-center"><p className="font-black text-brand/30">0{i + 1}</p><p className="font-extrabold">{t}</p></Card>))}</div>
      </section>
    </>
  );
}
