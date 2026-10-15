import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/sites/dansuim/ui";
import { SearchResults, type Doc } from "@/components/sites/dansuim/search-results";
import { gallery, info } from "@/lib/data";
import { DEPTS } from "@/lib/site";
import { GUIDE } from "@/lib/guide";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = { title: "통합검색" };

export default function SearchPage() {
  const docs: Doc[] = [
    ...SERVICES.map((s) => ({ type: "서비스", title: s.title, desc: s.desc, href: `/services/${s.slug}` })),
    ...info.map((a) => ({ type: "실용정보", title: a.title, desc: a.summary, href: `/practical-info/${a.slug}` })),
    ...gallery.map((g) => ({ type: "설치사례", title: g.title.split("|")[0].trim(), desc: `${g.battery} ${g.summary}`, href: `/install-gallery/${g.slug}` })),
    ...DEPTS.map((d) => ({ type: "조직", title: d.name, desc: d.desc, href: `/organization/${d.slug}` })),
    ...GUIDE.map((e) => ({ type: "가이드", title: e.title, desc: e.summary, href: `/guide/${e.slug}` })),
  ];
  return (
    <>
      <PageHero eyebrow="SEARCH" title="통합검색" crumbs={[{ label: "통합검색" }]} desc="서비스, 실용 정보, 설치 사례, 조직, 디자인 가이드를 한 번에 찾아보세요." />
      <section className="container-dna py-12"><Suspense fallback={null}><SearchResults docs={docs} /></Suspense></section>
    </>
  );
}
