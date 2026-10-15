import Image from "next/image";
import type { Metadata } from "next";
import { PageHero, Btn, SectionTitle, Card } from "@/components/sites/dansuim/ui";
import { BRANDS, SITE } from "@/lib/site";
import { IMG } from "@/lib/data";

export const metadata: Metadata = { title: "회사소개" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="자동차·산업용·UPS 배터리 전문" title={<>원칙을 지키는 결단,<br />결과로 증명하는 회사입니다.</>} image={IMG.about} crumbs={[{ label: "회사소개" }]}
        desc="밧데리몬스터MAX는 경기도 김포를 본사로 UPS, 비상발전기, 통신장비, 신재생에너지 ESS 등 산업용 축전지의 설치와 교체, 폐배터리 수집·운반까지 지원합니다.">
        <Btn href="/contact" variant="light">상담 요청</Btn>
      </PageHero>
      <section className="container-dna grid gap-5 py-12 md:grid-cols-3">
        {[["Gimpo", "경기 김포 본사"], ["B2B", "법인·기관 중심"], ["Trust", "장기 신뢰 지향"]].map(([a, b]) => (
          <Card key={a} className="p-7 text-center"><p className="text-3xl font-black text-brand">{a}</p><p className="mt-1 font-bold text-ink-soft">{b}</p></Card>
        ))}
        <div className="relative aspect-[16/7] overflow-hidden rounded-[36px] md:col-span-3"><Image src="/sites/dansuim/about-site.jpeg" alt="밧데리몬스터MAX 사업장" fill sizes="1200px" className="object-cover" /></div>
      </section>
      <section className="bg-tint py-14"><div className="container-dna grid items-center gap-10 lg:grid-cols-[320px_1fr]">
        <div className="grid aspect-square place-items-center rounded-[48px] bg-gradient-to-br from-[#e5322d] to-[#7a4fe0] text-white shadow-[var(--dna-shadow-float)]"><div className="text-center"><p className="text-6xl font-black">MAX</p><p className="mt-2 text-sm tracking-[0.3em]">BATTERY MONSTER</p></div></div>
        <div><p className="text-sm font-bold text-brand">밧데리몬스터 산업용 배터리 솔루션</p>
          <h2 className="mt-2 text-3xl font-extrabold">정전과 비상 상황에도 전력이 끊기지 않게.</h2>
          <p className="mt-4 leading-8 text-ink-soft">리튬·연축전지 등 규격에 맞는 정품 배터리를 사용해 정전 및 비상 상황 시 전력 공급을 안정적으로 유지합니다. 수명이 다한 폐배터리는 자원순환법 및 환경법 제반 규정을 준수하여 안전하게 수집·운반하고 적법하게 처리합니다.</p>
          <p className="mt-3 rounded-2xl bg-white p-4 text-sm font-medium ring-1 ring-line">{SITE.permit}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">{[["산업용 축전지 설치", "UPS, 비상발전기, 통신장비, 신재생에너지 ESS 등 현장에 맞는 정품 축전지를 설치하고 교체합니다."], ["폐배터리 수집·운반", "허가를 보유한 수집·운반으로 폐배터리를 안전하게 반출하고 적법 처리합니다."], ["안전수칙 준수", "전문 자격과 인허가를 보유한 엔지니어가 작업 전 안전수칙과 시방서를 준수합니다."]].map(([t, d], i) => (
            <Card key={t} className="p-5"><p className="font-black text-brand/30">0{i + 1}</p><p className="mt-1 font-extrabold">{t}</p><p className="mt-2 text-[13px] leading-6 text-ink-soft">{d}</p></Card>))}</div></div>
      </div></section>
      <section className="container-dna py-14"><SectionTitle em="운영" sub="배터리 업무는 제품 가격만으로 판단하기 어렵습니다. 사용 환경, 설치 난이도, 유지보수 가능성을 함께 검토합니다.">납품, 설치, 사후관리까지 하나의 흐름으로</SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">{[["공급망", "정품 중심의 배터리 공급과 로트 관리를 통해 납품 품질을 일정하게 유지합니다."], ["현장성", "차량, 산업 설비, UPS 환경을 구분해 설치 조건과 안전 절차를 먼저 확인합니다."], ["운영 관리", "교체 이력과 점검 주기를 관리해 예기치 못한 정지 시간을 줄입니다."]].map(([t, d], i) => (
          <Card key={t} className="p-7"><p className="text-3xl font-black text-brand/25">0{i + 1}</p><h3 className="mt-2 text-lg font-extrabold">{t}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{d}</p></Card>))}</div>
        <div className="mt-12 rounded-[32px] bg-white p-8 ring-1 ring-line"><p className="font-extrabold">Battery Brands — 검증된 제조사의 배터리를 취급합니다.</p>
          <div className="mt-6 grid grid-cols-3 items-center gap-6 md:grid-cols-6">{BRANDS.map((b) => <Image key={b.name} src={b.src} alt={b.name} width={110} height={36} className="mx-auto h-8 w-auto object-contain" />)}</div></div>
      </section>
      <section className="bg-navy py-14 text-white"><div className="container-dna"><p className="text-sm font-bold text-[#ffd84d]">Vision 2030</p><h2 className="mt-2 text-3xl font-extrabold">배터리 운영의 기준을 만드는 에너지 파트너.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{[["운영 표준화", "점검, 교체, 납품 기준을 일관된 프로세스로 관리"], ["데이터 기반 관리", "교체 이력과 수명 정보를 누적해 예방 중심으로 전환"], ["파트너 네트워크", "기업, 기관, 현장 파트너와 장기 협업 구조 구축"]].map(([t, d], i) => (
          <div key={t} className="rounded-3xl bg-white/10 p-6"><p className="text-4xl font-black text-white/30">{i + 1}</p><p className="mt-1 font-extrabold">{t}</p><p className="mt-2 text-sm text-white/70">{d}</p></div>))}</div></div></section>
    </>
  );
}
