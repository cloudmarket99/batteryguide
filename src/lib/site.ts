export const SITE = {
  name: "밧데리몬스터MAX",
  nameEn: "BATTERY MONSTER MAX",
  corp: "밧데리몬스터MAX",
  phone: "010-3700-3859",
  fax: "0303-0537-6320",
  email: "maxdm8404@daum.net",
  address: "경기도 김포시 금포로 1517, 2층(운양동)",
  addressOnline: "서울 서초구 방배동 770 오릭스오피스텔 1004호",
  contactPerson: "김정배",
  permit: "지정폐기물(폐배터리) 수집·운반 허가번호: 제 2026-한강청-수집운반-제419호",
  docNo: "BM-BATT-260042 / MAY 2026",
  origin: "",
  logo: "/sites/dansuim/logo.png",
};

export const NAV = [
  { label: "회사소개", href: "/about", children: [
    { label: "밧데리몬스터MAX 소개", href: "/about" },
    { label: "조직도", href: "/organization" },
    { label: "오시는 길", href: "/contact" },
  ]},
  { label: "서비스", href: "/services", children: [
    { label: "서비스 전체", href: "/services" },
    { label: "비상전원전력장치", href: "/services/emergency-power" },
    { label: "차량용 배터리", href: "/services/car-battery" },
    { label: "산업용 배터리", href: "/services/industrial-battery" },
  ]},
  { label: "설치 사례", href: "/install-gallery", children: [
    { label: "설치 사례 목록", href: "/install-gallery" },
    { label: "UPS 배터리 교체", href: "/install-gallery?type=ups" },
  ]},
  { label: "실용 정보", href: "/practical-info", children: [
    { label: "배터리 팁 모음", href: "/practical-info" },
    { label: "차량 배터리", href: "/practical-info?c=차량 배터리" },
    { label: "산업용 배터리", href: "/practical-info?c=산업용 배터리" },
  ]},
  { label: "디자인 가이드", href: "/guide", children: [
    { label: "가이드 홈", href: "/guide" },
    { label: "파운데이션", href: "/guide?g=foundation" },
    { label: "컴포넌트", href: "/guide?g=component" },
  ]},
];

export const BRANDS = [
  { name: "Delkor", src: "/sites/dansuim/brand-logos/delkor.svg" },
  { name: "Rocket", src: "/sites/dansuim/brand-logos/rocket.png" },
  { name: "Hankook", src: "/sites/dansuim/brand-logos/hankook.svg" },
  { name: "X-PRO", src: "/sites/dansuim/brand-logos/xpro.png" },
  { name: "VARTA", src: "/sites/dansuim/brand-logos/varta.svg" },
  { name: "Energizer", src: "/sites/dansuim/brand-logos/energizer.svg" },
];

export type Dept = { slug: string; code: string; name: string; desc: string; parent?: string };
export const DEPTS: Dept[] = [
  { slug: "ceo", code: "CEO", name: "CEO", desc: "회사의 비전과 최종 의사결정을 책임지고 전체 조직의 방향을 제시합니다." },
  { slug: "management", code: "MGT", name: "경영부서", desc: "CEO의 경영 방향을 구체적인 사업 계획과 조직 운영 기준으로 전환합니다." },
  { slug: "management-support", code: "MGT-01", name: "경영지원부서", desc: "회사의 안정적인 운영을 위해 행정, 재무와 내부 지원 업무를 관리합니다.", parent: "management" },
  { slug: "sales-customer-care", code: "MGT-02", name: "영업·고객지원부서", desc: "고객 요구를 파악하고 상담, 견적과 납품 일정을 일관되게 관리합니다.", parent: "management" },
  { slug: "field-operations", code: "MGT-03", name: "기술·현장운영부서", desc: "현장 조건을 확인하고 배터리 공급, 교체와 설치 업무를 안전하게 수행합니다.", parent: "management" },
  { slug: "it", code: "IT", name: "전산부서", desc: "쇼핑몰 운영, 인프라 관리와 서비스 개발을 연결하는 전산 조직입니다." },
  { slug: "commerce", code: "IT-01", name: "쇼핑몰 관리부서", desc: "상품 콘텐츠와 쇼핑몰 운영을 함께 관리해 정확하고 편리한 구매 경험을 만듭니다.", parent: "it" },
  { slug: "content-production", code: "IT-01A", name: "콘텐츠 제작부", desc: "상품과 서비스의 특징을 고객이 이해하기 쉬운 이미지와 문장으로 전달합니다.", parent: "commerce" },
  { slug: "shop-management", code: "IT-01B", name: "쇼핑몰관리부", desc: "쿠팡, 네이버 스마트스토어, 지마켓, 옥션, 11번가와 자사몰의 상품·주문·고객 접점을 운영합니다.", parent: "commerce" },
  { slug: "devops-network", code: "IT-02", name: "DevOps 네트워크 관리부서", desc: "서비스가 안정적으로 운영되도록 하드웨어, 소프트웨어와 네트워크 환경을 관리합니다.", parent: "it" },
  { slug: "hardware", code: "IT-02A", name: "하드웨어 부서", desc: "업무와 서비스 운영에 필요한 장비의 도입, 구성과 유지관리를 담당합니다.", parent: "devops-network" },
  { slug: "software", code: "IT-02B", name: "소프트웨어 부서", desc: "NGINX, Harvester, Docker, Kubernetes와 관측 도구를 이해하고 서비스 운영 환경을 안정적으로 관리합니다.", parent: "devops-network" },
  { slug: "development", code: "IT-03", name: "개발부서", desc: "고객과 운영 조직이 사용하는 디지털 서비스를 설계하고 지속적으로 개선합니다.", parent: "it" },
  { slug: "backend", code: "IT-03A", name: "백엔드부서", desc: "서비스 데이터, API와 핵심 비즈니스 로직을 안정적으로 설계하고 운영합니다.", parent: "development" },
  { slug: "frontend", code: "IT-03B", name: "프론트엔드부서", desc: "UI·UX 디자인, 웹 페이지, 앱 디자인·개발과 코드·프레임워크를 다루며 사용자 경험을 설계하고 구현합니다.", parent: "development" },
  { slug: "frontend/design", code: "IT-03B-1", name: "UI·UX 디자인", desc: "사용자의 흐름과 화면 규칙을 설계해 일관된 브랜드 경험을 만듭니다.", parent: "frontend" },
  { slug: "frontend/web", code: "IT-03B-2", name: "웹 페이지", desc: "반응형 웹 화면을 구현하고 검색·접근성·성능 기준을 지킵니다.", parent: "frontend" },
  { slug: "frontend/app", code: "IT-03B-3", name: "앱 디자인·개발", desc: "모바일 환경에 맞는 화면과 기능을 설계하고 개발합니다.", parent: "frontend" },
  { slug: "frontend/frameworks", code: "IT-03B-4", name: "코드·프레임워크", desc: "공통 컴포넌트와 프레임워크 기준을 정리해 개발 생산성과 품질을 높입니다.", parent: "frontend" },
];
