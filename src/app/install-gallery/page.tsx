import type { Metadata } from "next";
import { PageHero, Btn } from "@/components/sites/dansuim/ui";
import { GalleryList } from "@/components/sites/dansuim/gallery-list";
import { gallery, galleryImage, IMG } from "@/lib/data";

export const metadata: Metadata = { title: "설치 사례" };

export default function InstallGallery() {
  const items = gallery.map((g) => ({ slug: g.slug, title: g.title, date: g.date, summary: g.summary, model: g.model || g.battery, no: g.site || "", img: g.img || galleryImage(g.slug) }));
  return (
    <>
      <PageHero eyebrow="산업용 배터리 현장 기록" title={<>산업용 배터리 설치 현장을<br />사례로 확인하세요.</>} image={IMG.factory} crumbs={[{ label: "설치 사례" }]}
        desc="산업용 배터리 설치와 UPS 배터리 교체 과정에서 확인한 현장 조건과 작업 내용을 정리했습니다.">
        <Btn href="/contact" variant="light">산업용 배터리 설치 문의</Btn>
      </PageHero>
      <section className="container-dna py-12"><GalleryList items={items} /></section>
    </>
  );
}
