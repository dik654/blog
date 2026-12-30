/**
 * 글(article) 계약 밖의 독립 페이지 목록.
 *
 * 앱 라우트(src/App.tsx), 정적 route 생성(scripts/generate-static-routes.mjs), 브라우저 sweep
 * (scripts/sweep-routes.mjs --standalone)이 이 목록 하나를 함께 읽습니다. node가 직접 import하므로
 * `@/` 별칭과 React를 쓰지 않습니다.
 */
export interface StandalonePage {
  /** 앱 라우트 경로(basename 제외). 예: "/cs/ai/map" */
  path: string;
  title: string;
  /** 이 페이지로 가는 링크를 보일 카테고리 slug */
  category: string;
  /** 글 상단에 이 페이지로 가는 링크를 보일 글 route key(`카테고리/글`) */
  entryArticles: readonly string[];
  /** 링크에 쓰는 한 줄 설명 */
  blurb: string;
}

export const STANDALONE_PAGES: readonly StandalonePage[] = [
  {
    path: "/cs/ai/map",
    title: "AI 추론 인프라 큰 그림 지도",
    category: "ai",
    entryArticles: ["ai/llm-token-big-picture"],
    blurb: "질문 카드로 서비스를 띄우고 요청을 보낸 뒤 결과를 측정하고 개선하는 순서를 짚어 본다. 요청이 거치는 단계도 함께 살펴본다.",
  },
  {
    path: "/cs/cloud/map",
    title: "네트워크·서버 운영 큰 그림 지도",
    category: "cloud",
    entryArticles: [
      "cloud/linux-network-interface-route-netfilter-dns",
      "cloud/linux-server-interview-incident-map",
      "gpu/hw-network",
      "cloud/l2-switching-vlan-stp-lacp",
      "cloud/ip-addressing-arp-routing-basics",
      "cloud/firewall-policy-nat-ha",
      "cloud/l4-l7-load-balancing",
      "cloud/server-bringup-raid-lvm",
      "cloud/ops-automation-partial-failure",
      "cloud/network-device-monitoring-snmp-syslog",
      "cloud/network-fault-isolation",
    ],
    blurb: "연결하고 나누고 길을 정하고, 막고 열고, 서버를 올려 지켜보고 고장을 좁히는 순서를 질문 카드로 먼저 훑습니다.",
  },
];

export function standalonePagesForCategory(category: string): readonly StandalonePage[] {
  return STANDALONE_PAGES.filter((page) => page.category === category);
}

export function standalonePagesForArticle(route: string): readonly StandalonePage[] {
  return STANDALONE_PAGES.filter((page) => page.entryArticles.includes(route));
}
