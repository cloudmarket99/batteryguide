import Link from "next/link";
import Image from "next/image";
import { Car, Factory, BatteryCharging, Siren, Camera, GalleryHorizontalEnd, Phone, Building2, ClipboardList, Truck, Wrench, ShieldCheck, Gauge, Recycle, Handshake, Newspaper, Mail, MapPin, Users } from "lucide-react";
import { SITE, BRANDS } from "@/lib/site";
import { info, gallery, IMG, proImage, landingImage, galleryImage, galleryShort } from "@/lib/data";
import { SearchBar, HScroll, Banners, NoticeTabs, ServiceTabs } from "@/components/sites/dansuim/home-client";
import { Chip, catTone, SectionTitle } from "@/components/sites/dansuim/ui";

const QUICK = [
  { label: "차량용 배터리", href: "/services/car-battery", icon: Car },
  { label: "산업용 배터리 설치", href: "/services/industrial-battery", icon: Factory },
  { label: "UPS·비상전원", href: "/services/emergency-power", icon: BatteryCharging },
  { label: "긴급 출동 상담", href: "/contact", icon: Siren },
  { label: "사진 견적", href: "/practical-info/photo-estimate-industrial-battery", icon: Camera },
  { label: "설치 사례", href: "/install-gallery", icon: GalleryHorizontalEnd },
  { label: "조직도", href: "/organization", icon: Users },
  { label: "디자인 가이드", href: "/guide", icon: ClipboardList },
];

export default function Home() {
  const news = info.slice(0, 8);
  const recent = gallery.slice(0, 4);
  const tabs = [
    { key: "g", label: "설치사례", items: recent.map((g) => ({ tag: "설치사례", title: g.title.split("|")[0].trim(), date: g.date, href: `/install-gallery/${g.slug}` })) },
    { key: "i", label: "실용정보", items: info.slice(0, 4).map((x) => ({ tag: x.category, title: x.title, date: "2026-07-18", href: `/practical-info/${x.slug}` })) },
    { key: "s", label: "서비스", items: [
      { tag: "서비스", title: "산업용 배터리 설치, 상담부터 전압 확인까지", date: "상시", href: "/services/industrial-battery" },
      { tag: "서비스", title: "차량용 배터리 교체와 공급을 운영 기준에 맞춰 지원합니다", date: "상시", href: "/services/car-battery" },
      { tag: "서비스", title: "비상전원전력장치 공급과 정기 점검 안내", date: "상시", href: "/services/emergency-power" },
      { tag: "서비스", title: "법인·기관 납품 관리와 교체 이력 관리", date: "상시", href: "/about" },
    ]},
    { key: "o", label: "조직·채용", items: [
      { tag: "조직", title: "밧데리몬스터MAX 조직도 — 경영·전산 부서 업무 안내", date: "상시", href: "/organization" },
      { tag: "조직", title: "기술·현장운영부서 업무 소개", date: "상시", href: "/organization/field-operations" },
      { tag: "조직", title: "프론트엔드부서 업무 소개", date: "상시", href: "/organization/frontend" },
      { tag: "문의", title: "협업·납품 문의는 고객센터로 연락 주세요", date: "상시", href: "/contact" },
    ]},
  ];
  const svcIcons = [<Car key="a" size={30} />, <Factory key="b" size={30} />, <Camera key="c" size={30} />, <Wrench key="d" size={30} />, <Truck key="e" size={30} />, <ShieldCheck key="f" size={30} />, <Gauge key="g" size={30} />, <Recycle key="h" size={30} />];
  const svcTabs = [
    { label: "서비스 안내", items: [
      { label: "차량용 배터리", href: "/services/car-battery" }, { label: "산업용 배터리", href: "/services/industrial-battery" },
      { label: "비상전원장치", href: "/services/emergency-power" }, { label: "법인 납품", href: "/about" },
      { label: "출장 교체", href: "/services/car-battery" }, { label: "폐배터리 처리", href: "/practical-info/battery-disposal-basic" } ] },
    { label: "견적·상담", items: [
      { label: "사진 견적", href: "/practical-info/photo-estimate-industrial-battery" }, { label: "전화 상담", href: "/contact" },
      { label: "라벨 읽기", href: "/practical-info/battery-label-reading" }, { label: "반입 동선", href: "/practical-info/industrial-battery-access-route" },
      { label: "브랜드 선택", href: "/practical-info/battery-brand-choice" }, { label: "문의하기", href: "/contact" } ] },
    { label: "사후관리", items: [
      { label: "정기 점검", href: "/practical-info/regular-inspection-cycle" }, { label: "UPS 교체 시기", href: "/practical-info/ups-replacement-timing" },
      { label: "보증 기록", href: "/practical-info/battery-warranty-record" }, { label: "보관 요령", href: "/practical-info/battery-storage-tip" },
      { label: "열 징후", href: "/practical-info/battery-heat-sign" }, { label: "소음 경고", href: "/practical-info/battery-noise-warning" } ] },
  ];
  return (
    <>
      {/* 1. 검색 + 퀵메뉴 */}
      <section className="bg-gradient-to-b from-tint to-white pb-10 pt-14">
        <div className="container-dna">
          <SearchBar />
          <div className="mt-12">
            <HScroll title="바로가기">
              {QUICK.map(({ label, href, icon: Icon }) => (
                <Link key={label} href={href} className="flex w-[130px] shrink-0 snap-start flex-col items-center gap-3 text-center text-[13px] font-bold">
                  <span className="grid size-[76px] place-items-center rounded-full bg-white text-brand shadow-[var(--dna-shadow-card)] ring-1 ring-line"><Icon size={30} /></span>
                  {label}
                </Link>
              ))}
            </HScroll>
          </div>
        </div>
      </section>

      {/* 2. 메인 배너 + 대표 인사 */}
      <section className="relative pb-6">
        <div className="container-dna grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Banners slides={[
            { eyebrow: "Corporate Battery Operations", title: "기업 배터리 운영을\n멈추지 않게", sub: "공급 · 설치 · 사후관리를 하나의 흐름으로", href: "/about", cls: "bg-gradient-to-br from-[#1f5fe0] to-[#173fa0]", img: IMG.hero },
            { eyebrow: "UPS · 데이터센터", title: "산업용 배터리 설치,\n현장 조건부터 확인", sub: "사진 견적으로 설치 범위를 빠르게 정리합니다", href: "/services/industrial-battery", cls: "bg-gradient-to-br from-[#7a4fe0] to-[#4b2a9c]", img: proImage(0) },
            { eyebrow: "Vehicle Battery", title: "법인 차량 교체 주기,\n이력으로 관리", sub: "차량용 배터리 출장 교체 상담", href: "/services/car-battery", cls: "bg-gradient-to-br from-[#1fa59b] to-[#127a8a]", img: IMG.car },
          ]} />
          <div className="relative overflow-hidden rounded-[40px] bg-white p-8 shadow-[var(--dna-shadow-float)] ring-1 ring-line">
            <p className="text-[12px] leading-5 text-ink-soft">UPS·ESS·통신장비 배터리를<br />안전하게 설치하고 교체합니다.</p>
            <p className="mt-3 text-2xl font-extrabold">도매·창업 문의 <span className="text-brand">{SITE.contactPerson}</span>입니다.</p>
            <ul className="mt-4 space-y-1 text-[13px] text-ink-soft"><li>· 산업용 축전지 설치·교체</li><li>· 폐배터리 수집·운반 및 적법 처리</li></ul>
            <Image src={IMG.main} alt="밧데리몬스터MAX 현장" width={260} height={260} className="absolute bottom-16 right-5 h-[150px] w-[120px] rounded-2xl object-cover" />
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 gap-1 bg-white/90 px-4 py-3 text-center text-[12px] font-bold backdrop-blur">
              {[{ l: "회사소개", h: "/about", i: Building2 }, { l: "조직도", h: "/organization", i: Users }, { l: "문의", h: "/contact", i: Mail }, { l: "오시는길", h: "/contact", i: MapPin }].map(({ l, h, i: I }) => (
                <Link key={l} href={h} className="flex flex-col items-center gap-1 hover:text-brand"><I size={16} />{l}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 새소식 */}
      <section className="py-14">
        <div className="container-dna">
          <div className="flex items-end justify-between"><SectionTitle>새소식</SectionTitle><Link href="/practical-info" className="mb-7 text-sm font-bold text-brand">전체보기 →</Link></div>
          <HScroll title="새소식">
            {news.map((n) => (
              <Link key={n.slug} href={`/practical-info/${n.slug}`} className="group w-[220px] shrink-0 snap-start">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={n.image} alt={n.title} fill sizes="220px" className="object-cover transition group-hover:scale-105" />
                  <span className="absolute bottom-2 left-2"><Chip tone={catTone(n.category)}>{n.category}</Chip></span>
                </div>
                <p className="mt-3 line-clamp-2 text-[14px] font-medium leading-6">{n.title}</p>
              </Link>
            ))}
          </HScroll>
        </div>
      </section>

      {/* 4. 알림 모아보기 + 프로모션 */}
      <section className="pb-14">
        <div className="container-dna grid gap-6 lg:grid-cols-[1fr_300px]">
          <NoticeTabs tabs={tabs} />
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1f5fe0] via-[#2f7be8] to-[#1fa59b] p-7 text-white">
            <div>
              <p className="text-[13px] font-bold opacity-90">산업용 배터리 설치</p>
              <p className="mt-2 text-2xl font-extrabold leading-snug">사진 견적<br />지금 접수</p>
              <p className="mt-3 text-[12px] opacity-90">배터리 라벨 · 랙 전체 · 반입 동선<br />사진 3장이면 상담이 빨라집니다.</p>
            </div>
            <a href={`tel:${SITE.phone}`} className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-extrabold text-brand"><Phone size={15} />{SITE.phone}</a>
          </div>
        </div>
      </section>

      {/* 5. 서비스 탭 패널 */}
      <section className="pb-14">
        <div className="container-dna"><ServiceTabs tabs={svcTabs} icons={svcIcons} /></div>
      </section>

      {/* 6. 밧데리몬스터MAX과 소통해요 */}
      <section className="overflow-hidden pb-20">
        <div className="container-dna grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-extrabold md:text-[28px]">밧데리몬스터MAX과 <span className="text-brand">소통해요.</span></h2>
            <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[{ t: "밧데리몬스터MAX 공식 채널 안내", i: IMG.main }, { t: "UPS 배터리 교체 현장", i: landingImage(2) }, { t: "법인 납품 관리 소식", i: IMG.b2b }, { t: "설치 영상 · 현장 기록", i: landingImage(5) }].map((c, k) => (
                <div key={c.t}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl"><Image src={c.i} alt={c.t} fill sizes="200px" className="object-cover" /><span className="absolute left-2 top-2 grid size-7 place-items-center rounded-full bg-white text-[11px] font-extrabold text-brand shadow">{["공", "블", "F", "▶"][k]}</span></div>
                  <p className="mt-2 text-[12px] leading-5 text-ink-soft">{c.t}</p>
                </div>
              ))}
            </div>
          </div>
          <Link href="/practical-info" className="relative block aspect-[4/5] max-w-[420px] justify-self-end overflow-hidden rounded-[48px] shadow-[var(--dna-shadow-float)]">
            <Image src={IMG.industrial} alt="밧데리몬스터MAX 소식지" fill sizes="420px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <div className="absolute right-5 top-4 text-right text-white"><p className="text-sm font-bold">2026</p><p className="text-xs opacity-80">No. 287</p></div>
            <div className="absolute inset-x-6 bottom-8 text-white"><p className="text-[56px] font-black leading-none">10<span className="text-2xl">월</span></p><p className="mt-2 text-lg font-extrabold">밧데리몬스터MAX소식지</p><p className="text-xs opacity-80">현장 기록과 배터리 실용 정보</p></div>
          </Link>
        </div>
      </section>

      {/* 7. 내 마음이, 밧데리몬스터MAX (navy) */}
      <section className="bg-navy py-16 text-white">
        <div className="container-dna grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-extrabold">내 마음이, 밧데리몬스터MAX <span className="text-red">♡</span></h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-3">
              {recent.slice(0, 3).map((g) => (
                <Link key={g.slug} href={`/install-gallery/${g.slug}`} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/20">
                    <Image src={galleryImage(g.slug)} alt={g.title} fill sizes="260px" className="object-cover transition group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-gradient-to-br from-[#e5322d] to-[#7a4fe0] px-2.5 py-1 text-[11px] font-bold">설치 사례 {galleryShort(g).no}</span>
                    <span className="absolute inset-x-3 bottom-3 line-clamp-2 text-[13px] font-bold drop-shadow">{galleryShort(g).model || "산업용 배터리 교체"}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center text-center">
            <p className="text-xl font-extrabold">너에게 감, 밧데리몬스터MAX</p>
            <p className="text-sm text-white/60">밧데리몬스터MAX 바로가기</p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-[12px] text-white/80">
              {[{ l: "서비스 안내", i: Newspaper, h: "/services" }, { l: "조직도", i: Users, h: "/organization" }, { l: "도매·창업", i: Handshake, h: "/contact" }].map(({ l, i: I, h }) => (
                <a key={l} href={h} className="flex flex-col items-center gap-2 rounded-2xl p-3 hover:bg-white/10"><I size={26} />{l}</a>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-3 items-center gap-4 rounded-2xl bg-white/95 p-4">
              {BRANDS.slice(0, 6).map((b) => (<Image key={b.name} src={b.src} alt={b.name} width={80} height={28} className="mx-auto h-6 w-auto object-contain" />))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
