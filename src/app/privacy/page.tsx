import type { Metadata } from "next";
import { PageHero } from "@/components/sites/dansuim/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "개인정보처리방침" };

const SEC = [
  ["1. 수집하는 개인정보", "전화·이메일 상담 과정에서 성함, 연락처, 설치 지역, 설비 정보 등 상담에 필요한 최소한의 정보를 수집할 수 있습니다."],
  ["2. 이용 목적", "상담 응대, 견적 산출, 납품·설치 일정 조율, 사후관리 안내를 위해서만 이용합니다."],
  ["3. 보유 및 이용 기간", "수집 목적이 달성되면 지체 없이 파기하며, 관련 법령에 따라 보존이 필요한 정보는 해당 기간 동안 보관합니다."],
  ["4. 제3자 제공", "법령에 근거가 있거나 이용자의 동의가 있는 경우를 제외하고 개인정보를 외부에 제공하지 않습니다."],
  ["5. 문의", `개인정보 관련 문의는 ${SITE.email} 또는 ${SITE.phone}로 연락해 주세요.`],
];
export default function Privacy() {
  return (<><PageHero title="개인정보처리방침" crumbs={[{ label: "개인정보처리방침" }]} tone="navy" desc={`${SITE.corp}은 이용자의 개인정보를 소중히 다룹니다.`} />
    <section className="container-dna max-w-3xl space-y-8 py-14">{SEC.map(([t, d]) => (<div key={t}><h2 className="text-xl font-extrabold">{t}</h2><p className="mt-2 leading-8 text-ink-soft">{d}</p></div>))}</section></>);
}
