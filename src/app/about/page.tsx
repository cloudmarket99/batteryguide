import Image from "next/image";
import type { Metadata } from "next";
import { PageHero, Btn, SectionTitle, Card } from "@/components/sites/dansuim/ui";
import { BRANDS } from "@/lib/site";
import { IMG } from "@/lib/data";

export const metadata: Metadata = { title: "회사소개" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="자동차·산업용·UPS 배터리 전문" title={<>원칙을 지키는 결단,<br />결과로 증명하는 회사입니다.</>} image={IMG.about} crumbs={[{ label: "회사소개" }]}
        desc="(주)단심은 경기도 용인을 거점으로 기업과 기관의 배터리 운영을 지원합니다. 필요한 순간에 정확한 판단과 책임 있는 실행으로 오래 신뢰할 수 있는 거래를 만들어갑니다.">
        <Btn href="/contact" variant="light">상담 요청</Btn>
      </PageHero>
      <section className="container-dna grid gap-5 py-12 md:grid-cols-3">
        {[["Yongin", "경기 용인 기반"], ["B2B", "법인·기관 중심"], ["Trust", "장기 신뢰 지향"]].map(([a, b]) => (
          <Card key={a} className="p-7 text-center"><p className="text-3xl font-black text-brand">{a}</p><p className="mt-1 font-bold text-ink-soft">{b}</p></Card>
        ))}
        <div className="relative aspect-[16/7] overflow-hidden rounded-[36px] md:col-span-3"><Image src="/sites/dansuim/about-site.jpeg" alt="용인 사업장 전경" fill sizes="1200px" className="object-cover" /></div>
      </section>
      <section className="bg-tint py-14"><div className="container-dna grid items-center gap-10 lg:grid-cols-[320px_1fr]">
        <div className="grid aspect-square place-items-center rounded-[48px] bg-gradient-to-br from-[#e5322d] to-[#7a4fe0] text-white shadow-[var(--dna-shadow-float)]"><div className="text-center"><p className="text-8xl font-black">丹心</p><p className="mt-2 tracking-[0.3em]">DANSUIM · 단심</p></div></div>
        <div><p className="text-sm font-bold text-brand">단심 이름의 뜻</p>
          <h2 className="mt-2 text-3xl font-extrabold">단심(丹心), 변하지 않는 참된 마음.</h2>
          <p className="mt-4 leading-8 text-ink-soft">단심은 ‘붉을 단(丹)’과 ‘마음 심(心)’이 만난 이름으로, 거짓 없이 한결같은 참된 마음을 뜻합니다. 주식회사 단심은 이 이름의 의미를 고객과 현장을 대하는 기준으로 삼았습니다.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">{[["정직한 안내", "제품 규격과 현장 조건을 확인한 뒤 필요한 범위와 판단 기준을 분명하게 설명합니다."], ["책임 있는 실행", "정품 공급부터 납품, 설치, 교체와 사후관리까지 약속한 과정을 이어갑니다."], ["한결같은 관계", "한 번의 거래보다 고객의 배터리 운영을 오래 함께 관리하는 신뢰를 중요하게 생각합니다."]].map(([t, d], i) => (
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
