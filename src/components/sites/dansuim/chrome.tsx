import Link from "next/link";
import Image from "next/image";
import { Phone, Search } from "lucide-react";
import { SITE, NAV } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export function TopBar() {
  return (
    <div className="hidden border-b border-line bg-white text-[12px] text-ink-soft md:block">
      <div className="container-dna flex h-9 items-center justify-end gap-4">
        <Link href="/about" className="hover:text-brand">밧데리몬스터MAX소개</Link>
        <Link href="/organization" className="hover:text-brand">조직도</Link>
        <Link href="/contact" className="hover:text-brand">문의</Link>
        <Link href="/search" className="inline-flex items-center gap-1 hover:text-brand"><Search size={13} />통합검색</Link>
        <Link href="/contact" className="inline-flex h-6 items-center gap-1 rounded-full bg-brand px-3 font-bold text-white hover:bg-brand-deep">
          도매·창업 문의
        </Link>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-dna relative flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label="밧데리몬스터MAX 홈">
          <Image src={SITE.logo} alt="밧데리몬스터MAX" width={40} height={40} className="size-10 rounded-lg object-contain" priority />
          <span className="text-xl font-extrabold tracking-tight">밧데리몬스터MAX <span className="text-[10px] font-bold tracking-[0.2em] text-ink-soft">BATTERY MONSTER MAX</span></span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="주 메뉴">
          {NAV.map((n) => (
            <div key={n.label} className="group relative">
              <Link href={n.href} className="block px-5 py-6 text-[16px] font-bold hover:text-brand">{n.label}</Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-48 -translate-x-1/2 rounded-3xl bg-white p-3 opacity-0 shadow-[var(--dna-shadow-float)] ring-1 ring-line transition group-hover:visible group-hover:opacity-100">
                {n.children.map((c) => (
                  <Link key={c.href + c.label} href={c.href} className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-ink-soft hover:bg-tint hover:text-brand">{c.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${SITE.phone}`} className="hidden items-center gap-2 rounded-full bg-tint px-4 py-2 text-sm font-extrabold text-brand md:inline-flex"><Phone size={15} />{SITE.phone}</a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="container-dna py-14">
        <div className="grid gap-4 md:grid-cols-4">
          {["서비스 안내", "설치 사례", "실용 정보", "관련 사이트"].map((l) => (
            <div key={l} className="flex h-11 items-center justify-between rounded-full border border-white/20 px-5 text-sm font-bold text-white">
              {l}<span aria-hidden>⌃</span>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-sm font-bold text-[#ffd84d]">
          <Link href="/privacy">개인정보처리방침</Link>
          <Link href="/terms">이용약관</Link>
          <Link href="/contact">문의하기</Link>
          <Link href="/guide">디자인 가이드</Link>
          <Link href="/search">통합검색</Link>
        </div>
        <address className="mt-6 text-[13px] not-italic leading-7 text-white/70">
          {SITE.corp} 본사 : {SITE.address}<br />
          온라인 사업부 : {SITE.addressOnline}<br />
          배터리 도매 &amp; 창업문의 : {SITE.contactPerson} | TEL : {SITE.phone} | FAX : {SITE.fax} | E-mail : {SITE.email}<br />
          {SITE.permit}<br />
          {SITE.docNo}
        </address>
        <p className="mt-6 text-xs text-white/50">COPYRIGHT © 2026 BATTERY MONSTER MAX. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}
