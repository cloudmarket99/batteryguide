import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionTitle, Card } from "@/components/sites/dansuim/ui";
import { GUIDE, GROUPS } from "@/lib/guide";
import { IMG } from "@/lib/data";

export const metadata: Metadata = { title: "디자인 DNA 가이드", description: "밧데리몬스터MAX 포털형 디자인 시스템의 토큰, 컴포넌트, 페이지 패턴, 콘텐츠·품질 기준" };

export default function GuideHome() {
  return (
    <>
      <PageHero eyebrow="BATTERY MONSTER MAX DESIGN DNA" tone="violet" title={<>밧데리몬스터MAX 디자인 DNA,<br />한 곳에서 확인하세요.</>} image={IMG.main} crumbs={[{ label: "디자인 가이드" }]}
        desc={`포털형 디자인의 토큰, 컴포넌트, 페이지 패턴, 콘텐츠와 품질 기준 ${GUIDE.length}개 항목을 실제 화면 예시와 함께 정리했습니다.`} />
      <section className="container-dna py-14">
        {GROUPS.map((g) => {
          const items = GUIDE.filter((e) => e.group === g.key);
          return (
            <div key={g.key} id={g.key} className="mb-14">
              <SectionTitle sub={g.desc}>{g.label} <span className="text-base text-brand">{items.length}</span></SectionTitle>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((e) => (
                  <Link key={e.slug} href={`/guide/${e.slug}`}>
                    <Card className="h-full p-5 transition hover:-translate-y-1"><p className="text-xs font-bold text-brand">{g.label}</p><p className="mt-1 font-extrabold">{e.title}</p><p className="mt-2 line-clamp-2 text-[13px] leading-6 text-ink-soft">{e.summary}</p></Card>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
