import type { Metadata } from "next";
import { PageHero } from "@/components/sites/dansuim/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "이용약관" };

const SEC = [
  ["제1조 (목적)", `이 약관은 ${SITE.corp}이 제공하는 웹사이트 서비스의 이용 조건과 절차를 정함을 목적으로 합니다.`],
  ["제2조 (서비스의 내용)", "회사는 배터리 관련 정보 제공, 설치 사례 및 실용 정보 안내, 상담 연결 서비스를 제공합니다."],
  ["제3조 (이용자의 의무)", "이용자는 관련 법령과 이 약관을 준수하며, 서비스 운영을 방해하는 행위를 해서는 안 됩니다."],
  ["제4조 (면책)", "사이트의 정보는 일반 안내용이며, 실제 견적과 작업 범위는 현장 확인 후 계약으로 확정됩니다."],
];
export default function Terms() {
  return (<><PageHero title="이용약관" crumbs={[{ label: "이용약관" }]} tone="navy" desc="밧데리몬스터MAX 웹사이트 이용에 관한 기본 사항입니다." />
    <section className="container-dna max-w-3xl space-y-8 py-14">{SEC.map(([t, d]) => (<div key={t}><h2 className="text-xl font-extrabold">{t}</h2><p className="mt-2 leading-8 text-ink-soft">{d}</p></div>))}</section></>);
}
