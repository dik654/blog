// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 tier-names, 장면 5 telecom, 장면 6 mmr, 장면 7 landing
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-site-tier-telecom-entry(2권 4부 15장 15.2). 장 층(chapter:datacenter-build)의 "터와 등급" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 위 주석의 목록과 같다.
 * 무대 틀: AI 랙 한 대(분홍 원이 출발)는 C0·R0, 터와 등급은 C1·R0에 모든 장면에서 있고, 그 절이 다루는 것 둘을 아래 줄에 놓는다.
 * 숫자는 모두 글에 있는 값이다. 인허가 3개월, UPS 250kW, 경로 가용도 99.9%는 가정이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "터와 등급"], origin: { x: 222, y: 99 } } as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

function scene(label: string, title: string, subtitle: string, rack: string, site: string, boxes: readonly [Box, Box], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "rack", label: "AI 랙 한 대", role: rack, x: C[0], y: R[0], tone: "accent" },
    { id: "site", label: "터와 등급", role: site, x: C[1], y: R[0], tone: "accent" },
    ...boxes.map(([id, name, role, tone], i): ShortNode => ({ id, label: name, role, x: i === 0 ? C[1] : C[0], y: R[2], tone: tone ?? "base" })),
  ];
  const path = ["rack", "site", ...boxes.map((box) => box[0])];
  const edges = path.slice(1).map((to, i) => ({ from: path[i], to }));
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "request" as const }], zoom: ZOOM, highlight: boxes.map((box) => box[0]) },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-site",
  tag: "터와 등급",
  question: "어떤 땅에 지을까?",
  scenes: [
    scene("일정", "땅 계약보다 전기 요청이 9개월 먼저다", "1절 · 일정의 시작",
      "건물이 필요", "전기가 먼저", [["ask", "전기 요청", "T−36개월"], ["dig", "착공", "T−27개월"]],
      "**전기 요청**이 **착공**보다 9개월 앞선다",
      "터와 등급을 정하기 전에 일정을 본다. 100MW 센터는 전기 요청이 T−36개월, 착공이 T−27개월이다(인허가 3개월 가정).",
      ["터와 등급", "전기 요청", "착공", "T−36개월"]),
    scene("다섯", "터는 바꿀 수 없는 것부터 거른다", "2절 · 거르는 순서",
      "들일 땅이 필요", "다섯 질문", [["first", "전기·통신", "먼저 거름"], ["rest", "물·땅·등급", "그다음"]],
      "**전기·통신**부터 거르고 **등급**은 뒤다",
      "터는 전기·통신을 먼저, 물·땅·등급을 그다음에 본다. 바꿀 수 없는 것일수록 앞이다.",
      ["전기·통신", "물·땅·등급", "등급"]),
    scene("대수", "1,000kW를 받치는 UPS가 4대에서 10대가 된다", "3절 · 등급과 설비",
      "부하 1,000kW", "이중화 수준", [["n", "N 4대", "1,000kW"], ["nn", "2(N+1)", "10대 250%", "accent"]],
      "**N 4대**가 **2(N+1)**에서는 10대다",
      "모듈 하나 250kW(가정)면 N 4대가 필요하고 2(N+1)은 10대, 설치 250%다. 터와 등급을 정할 때 면적이 함께 커진다.",
      ["N 4대", "2(N+1)", "10대", "터와 등급"]),
    scene("이름", "Tier는 두 틀이 네 단계로 나눈다", "4절 · 등급 이름",
      "등급을 읽음", "네 단계", [["up", "Uptime", "Tier I~IV"], ["tia", "TIA-942", "Rated 1~4"]],
      "**Uptime**과 **TIA-942**는 다른 틀이다",
      "Uptime은 Tier I~IV, TIA-942는 Rated 1~4로 나눈다. 둘 다 네 단계지만 같은 것으로 놓지 않는다.",
      ["Uptime", "TIA-942", "Tier I~IV", "Rated 1~4"]),
    scene("관로", "회선이 둘이어도 관로가 하나면 하나다", "5절 · 통신 인입",
      "회선이 필요", "경로를 가름", [["sep", "따로 관로", "0.53분"], ["same", "같은 관로", "525.6분", "warn"]],
      "**따로 관로**면 연 0.53분, **같은 관로**면 525.6분",
      "경로 하나 99.9%(가정)면 따로 관로를 쓰는 두 회선은 함께 끊기는 시간이 연 약 0.53분이고, 같은 관로면 525.6분 그대로다.",
      ["따로 관로", "같은 관로", "0.53분", "525.6분"]),
    scene("MMR", "회선은 MMR에서 랙과 만난다", "6절 · 통신사 중립",
      "선을 고름", "회선의 만남", [["mmr", "MMR", "통신사 중립"], ["xc", "크로스커넥트", "한 가닥"]],
      "**MMR**에서 **크로스커넥트**로 붙는다",
      "MMR은 여러 통신사 회선이 모이는 방이다. 입주사는 크로스커넥트 한 가닥으로 통신사나 다른 입주사에 붙는다.",
      ["MMR", "크로스커넥트", "통신사"]),
    scene("바다", "바다로 나가는 길은 동남권에 몰려 있다", "7절 · 육양국",
      "길의 끝을 봄", "지방의 한계", [["land", "육양국", "부산 6 등"], ["new", "새만금", "착공 전", "warn"]],
      "**육양국**은 몰려 있고 **새만금**은 착공 전이다",
      "한 칼럼 기준 육양국은 부산 6·거제 1·태안 1이다. 새만금 육양국은 2026-07 투자협약 단계이고 착공은 아직이다.",
      ["육양국", "새만금", "부산 6", "착공"]),
  ],
};
