// 장면 1 overview, 장면 2 gates, 장면 3 rack-overflow, 장면 4 korea-gates, 장면 5 responses, 장면 6 read-status, 장면 7 reading-order
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-ai-build-korea-map(2권 4부 46장 15.1). 장 층(chapter:datacenter-build)의 "한국 지도" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절: 위 주석의 목록과 같다.
 * 무대 틀: AI 랙 한 대(분홍 원이 출발)는 C0·R0, 한국 지도는 C1·R0에 모든 장면에서 있고, 그 절이 다루는 것 둘을 아래 줄에 놓는다.
 * 숫자는 모두 글에 있는 값이다. 랙 1.5t는 가정이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "한국 지도"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

function scene(label: string, title: string, subtitle: string, rack: string, map: string, boxes: readonly [Box, Box], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "rack", label: "AI 랙 한 대", role: rack, x: C[0], y: R[0], tone: "accent" },
    { id: "map", label: "한국 지도", role: map, x: C[1], y: R[0], tone: "accent" },
    ...boxes.map(([id, name, role, tone], i): ShortNode => ({ id, label: name, role, x: i === 0 ? C[1] : C[0], y: R[2], tone: tone ?? "base" })),
  ];
  const path = ["rack", "map", ...boxes.map((box) => box[0])];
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
  id: "flow-dc-map",
  tag: "한국 지도",
  question: "전기는 누가 정할까?",
  scenes: [
    scene("반쪽", "다 지은 센터에 전기는 절반만 계약됐다", "1절 · 안양의 한 센터",
      "전기를 기다림", "건물 밖 조건", [["built", "수전 90MW", "건물 완공"], ["deal", "계약 45MW", "절반만 켬", "warn"]],
      "**수전 90MW** 건물에 **계약 45MW**",
      "한국 지도 위의 첫 사례는 안양의 센터다. 수전 90MW로 지었지만 계약 45MW에 그쳐 건물의 절반만 켤 수 있었다(보도 기준).",
      ["한국 지도", "수전 90MW", "계약 45MW"]),
    scene("여섯 문", "센터 하나가 서려면 여섯 문을 지난다", "2절 · 열쇠를 쥔 쪽",
      "문 앞에 섬", "문 여섯", [["six", "여섯 문", "전기~장비"], ["slow", "느린 문", "일정을 쥠", "warn"]],
      "**여섯 문** 가운데 **느린 문**이 일정을 정한다",
      "전기, 허가, 건물, 냉각과 물, 통신, 장비가 여섯 문이다. 여섯이 모두 열려야 가동하므로 가장 느린 문이 날짜를 정한다.",
      ["여섯 문", "느린 문"]),
    scene("랙", "AI 랙은 여러 문의 옛 가정을 한꺼번에 넘는다", "3절 · 전기와 바닥",
      "120~135kW", "옛 가정과 비교", [["pow", "전력", "24배(계산)"], ["load", "바닥", "20.4kPa"]],
      "랙 한 대가 **전력**도 **바닥**도 넘는다",
      "AI 랙 한 대의 전력은 공급자 공개값 120~135kW로, 흔한 4~5kW 랙의 24배(120÷5, 계산)다. 1.5t(가정)이면 바닥은 20.4kPa를 받는다.",
      ["AI 랙 한 대", "전력", "바닥", "24배", "20.4kPa"]),
    scene("한국", "가장 오래 닫혀 있는 문은 전기다", "4절 · 문마다 걸리는 것",
      "평가를 기다림", "수도권 병목", [["grid", "계통 평가", "10MW 이상"], ["line", "송전선", "착수~운전 21년", "warn"]],
      "**계통 평가**와 **송전선**이 시간을 쥔다",
      "10MW 이상의 전기를 새로 쓰려면 계통 평가를 통과해야 한다. 새 송전선은 더 느려서, 345kV 선로 하나가 착수부터 첫 운전까지 21년 걸렸다.",
      ["계통 평가", "송전선", "10MW", "21년"]),
    scene("대응", "사업자는 옮기고 제도는 규칙을 바꾼다", "5절 · 문을 여는 방식",
      "갈 곳을 찾음", "비수도권으로", [["move", "착공 이동", "울산·포항"], ["law", "특별법", "시행 전", "warn"]],
      "**착공 이동**이 먼저고 **특별법**은 아직이다",
      "사업자는 울산·포항·해남·동해처럼 비수도권에서 착공한다. AI 데이터센터 특별법은 공포됐지만 2027년 3월 10일 시행 전이다.",
      ["착공 이동", "특별법", "울산·포항", "시행 전"]),
    scene("상태", "발표와 가동 사이에는 상태가 여럿 있다", "6절 · 기사 읽기",
      "언제 켜지나", "기사 속 사업", [["state", "다섯 상태", "발표~가동"], ["date", "시행일", "공포와 다름"]],
      "**다섯 상태**와 **시행일**을 가려 읽는다",
      "기사 속 사업은 발표, 인허가, 착공, 준공, 가동의 다섯 상태 가운데 어디인지부터 본다. 제도는 공포일과 시행일이 따로다.",
      ["다섯 상태", "발표", "가동", "시행일"]),
    scene("다음", "건물 안에서 밖으로 나가며 문을 하나씩 푼다", "7절 · 읽는 순서",
      "일정을 따짐", "먼저 따질 전기", [["inside", "바닥·수냉", "건물 안"], ["outside", "심사·점검", "건물 밖"]],
      "**바닥·수냉** 다음에 **심사·점검**을 읽는다",
      "바닥·수냉 글이 건물 안을, 심사·점검 글이 건물 밖을 푼다. 한국 지도에서 먼저 따질 것은 전기 일정이다.",
      ["바닥·수냉", "심사·점검", "한국 지도", "전기"]),
  ],
};
