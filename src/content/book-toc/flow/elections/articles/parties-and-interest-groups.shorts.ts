// 장면 1 overview, 장면 2 why-parties, 장면 3 competition, 장면 4 who-organizes, 장면 5 rent-seeking, 장면 6 capture, 장면 7 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: elections/parties-and-interest-groups(2권 1부 1장 1.3). 장 그림의 "정당과 단체" 칸(66,99)을 확대한다.
 * 대표 칸 "공동 결정"은 왼쪽 위에 남고, 분홍 원이 절마다 다음 칸으로 옮겨 간다. 수치는 모두 글의 설명용 사례·모형값이다.
 */
const ZOOM = {
  path: ["2권 대표와 집행", "선거와 대표", "정당과 단체"],
  origin: { x: 66, y: 99 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

const STEPS = [
  { id: "s1", label: "후보 공약", role: "12×4=48칸", x: C[1], y: R[0] },
  { id: "s2", label: "정당 공약", role: "3×4=12칸", x: C[1], y: R[1] },
  { id: "s3", label: "두 큰 정당", role: "가운데 쪽", x: C[0], y: R[1] },
  { id: "s4", label: "기업 조직", role: "100억 원 몫", x: C[0], y: R[2] },
  { id: "s5", label: "면허 경합", role: "지출 900억", x: C[1], y: R[2] },
  { id: "s6", label: "규제기관", role: "업계 자료", x: C[1], y: R[3] },
  { id: "s7", label: "재진입 통로", role: "있는가?", x: C[0], y: R[3] },
] as const;

/** 앞 장면의 칸은 그대로 두고 이번 절의 칸 하나를 더한다. */
function diagram(step: number, state: string, first = false) {
  const nodes: ShortNode[] = [
    { id: "state", label: "공동 결정", role: state, x: C[0], y: R[0], tone: "accent" },
    ...STEPS.slice(0, step).map((s, i) => ({ ...s, tone: (i === step - 1 ? "accent" : "base") as ShortNode["tone"] })),
  ];
  const ids = nodes.map((n) => n.id);
  return {
    nodes,
    edges: ids.slice(1).map((to, i) => ({ from: ids[i], to, dashed: i < step - 1 })),
    pulses: [{ from: ids[step - 1], to: ids[step], kind: "request" as const }],
    highlight: [ids[step]],
    ...(first ? { marks: [{ x: 144, y: 126, text: "후보 12명 × 쟁점 4개" }] } : {}),
    ...(first ? { zoom: ZOOM } : {}),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-parties",
  tag: "1.3 정당과 단체",
  question: "줄인 뒤 빠진 요구는?",
  scenes: [
    {
      label: "출발",
      title: "후보를 하나씩 보면 48칸이다",
      subtitle: "(가정) 가상의 도시 선거",
      diagram: diagram(1, "후보 12명", true),
      takeaway: "**후보 공약**을 하나씩 확인하기에는 48칸이 많다",
      narration: "후보 12명의 후보 공약을 교통비, 주차, 도로 예산, 운송 면허에 걸쳐 확인하면 48칸이다. 공동 결정에 앞서 이 선택지를 줄여야 한다.",
      mentions: ["후보 공약", "48칸", "공동 결정"],
    },
    {
      label: "압축",
      title: "세 묶음으로 줄이자 면허가 빠진다",
      subtitle: "1절 · 면허 누락은 가정",
      diagram: diagram(2, "세 정당"),
      takeaway: "**정당 공약**은 12칸이고 면허는 핵심에서 빠진다",
      narration: "세 정당의 정당 공약으로 묶으면 확인할 칸은 12칸이다. 운송 면허는 어느 묶음도 분명히 다루지 않았다고 둔다.",
      mentions: ["정당 공약", "12칸", "세 정당"],
    },
    {
      label: "가운데",
      title: "두 큰 정당은 가운데로 밀린다",
      subtitle: "2절 · 한 축 모형 (가정)",
      diagram: diagram(3, "선택지 경쟁"),
      takeaway: "**두 큰 정당**에 **가운데 쪽**으로 가는 힘이 생긴다",
      narration: "정책 축 하나에서 유권자가 가까운 정당을 고른다면 두 큰 정당은 가운데 쪽으로 밀린다. 실제 정책이 늘 같아진다는 결론은 아니다.",
      mentions: ["두 큰 정당", "가운데 쪽"],
    },
    {
      label: "조직",
      title: "빠진 면허는 조직된 쪽에서 돌아온다",
      subtitle: "3절 · 100억 원 대 2,000원",
      diagram: diagram(4, "면허 재등장"),
      takeaway: "**기업 조직**이 먼저 움직일 가능성이 크다",
      narration: "신청 기업 한 곳의 기대 몫은 100억 원 몫이고 시민 한 사람의 부담은 2,000원이다. 기존 연락망까지 있는 기업 조직이 먼저 움직일 가능성이 크다.",
      mentions: ["기업 조직", "100억 원 몫"],
    },
    {
      label: "경합",
      title: "다투는 데에도 돈이 든다",
      subtitle: "4절 · 대칭 경합 모형값",
      diagram: diagram(5, "특혜 다툼"),
      takeaway: "**면허 경합**의 지출 합계는 모형에서 900억 원이다",
      narration: "열 곳이 1,000억 원 면허를 놓고 다투는 면허 경합에서는 지출 900억 원이 나온다. 강한 가정 아래의 값이며 실제 로비 지출의 예측이 아니다.",
      mentions: ["면허 경합", "900억"],
    },
    {
      label: "정보",
      title: "규칙을 만들 자료도 한쪽에서 온다",
      subtitle: "5절 · 의존은 증거가 아니다",
      diagram: diagram(6, "규칙 만들기"),
      takeaway: "**규제기관**이 **업계 자료**에 기대면 시야가 기울 수 있다",
      narration: "규제기관이 업계 자료에 계속 기대면 보는 범위가 업계를 닮을 수 있다. 그것만으로 포획이 입증되지는 않는다.",
      mentions: ["규제기관", "업계 자료"],
    },
    {
      label: "통로",
      title: "없애기보다 돌아올 통로를 본다",
      subtitle: "6절 · 판단할 질문",
      diagram: diagram(7, "다시 점검"),
      takeaway: "빠진 요구의 **재진입 통로**가 있는가",
      narration: "새 정당과 후보, 공개 의견 수렴, 반론 확인 같은 재진입 통로가 있는가를 살핀다. 그래야 공동 결정에서 빠진 면허 쟁점이 다시 들어올 수 있다.",
      mentions: ["재진입 통로", "공동 결정"],
    },
  ],
};
