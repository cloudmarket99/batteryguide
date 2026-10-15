import galleryJson from "@/data/gallery.json";
import infoJson from "@/data/info.json";
import imagesJson from "@/data/images.json";

export type GalleryStory = { h: string; p: string; list?: string[] };
export type GalleryFaq = { q: string; a: string };
export type GalleryItem = {
  slug: string; category: string; date: string; title: string; summary: string;
  work: string; battery: string; steps: string; img: string;
  images?: string[]; site?: string; brand?: string; model?: string; facility?: string;
  tldr?: string[]; story?: GalleryStory[]; checklist?: string[]; faq?: GalleryFaq[];
  tags?: string[]; cta?: string; source_url?: string; source_title?: string;
};
export type InfoSection = { h: string; p: string };
export type InfoItem = {
  slug: string; category: string; read: string; title: string; summary: string;
  lead: string; sections: InfoSection[]; checklist: string[]; points: string[]; image: string;
  keywords?: string[];
};

export const gallery = galleryJson as GalleryItem[];
export const info = infoJson as InfoItem[];

const BASE = "/sites/dansuim/images/btmon/";
const pro = imagesJson.pro as string[];
const landing = imagesJson.landing as string[];

/** Deterministic photo from the supplied btmon image set. */
export function proImage(i: number) {
  return BASE + pro[((i % pro.length) + pro.length) % pro.length];
}
export function landingImage(i: number) {
  return BASE + landing[((i % landing.length) + landing.length) % landing.length];
}
export const IMG = {
  hero: BASE + "battery-monster-hero-Dhnn6LnF.jpg",
  about: BASE + "battery-monster-about-jwt6TZuB.jpg",
  b2b: BASE + "battery-monster-b2b-supply-CeDgQT-1.jpg",
  car: BASE + "battery-monster-car-service-499l7P0m.jpg",
  industrial: BASE + "battery-monster-industrial-BCnEFjSG.jpg",
  main: BASE + "battetymonster-main-visual1.jpeg",
  factory: BASE + "case-factory-facility.jpeg",
};

export function galleryIndex(slug: string) {
  return Math.max(0, gallery.findIndex((g) => g.slug === slug));
}
export function galleryImage(slug: string) {
  const g = gallery.find((x) => x.slug === slug);
  if (g?.img) return g.img;
  return proImage(galleryIndex(slug));
}

/** "OO 현장 산업용 배터리 교체 사례 9 (ITX200_20EA) | UPS ..." → short label + model (legacy titles) */
export function galleryShort(g: GalleryItem) {
  const m = g.title.match(/사례\s*(\d+)\s*(?:\(([^)]*)\))?/);
  return { no: m?.[1] ?? "", model: g.model || m?.[2] || g.battery || "" };
}
