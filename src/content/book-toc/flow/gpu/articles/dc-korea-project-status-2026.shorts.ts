// 장면 1 overview, 장면 2 ladder, 장면 3 ulsan, 장면 4 haenam, 장면 5 saemangeum, 장면 6 donghae, 장면 7 stalled, 장면 8 capital, 장면 9 calendar-2027
/**
 * 글 머리 큰 그림: gpu/dc-korea-project-status-2026. 16장(한국에서 짓고 계약한다)의 "전력 심사" 칸에서 갈라지는 사례 글이다. 주인공 "요청 하나"는 장 층과 같은 자리에 있다. 값은 2026-12-25 기준 본문 값이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CH = N("ch", "전력 심사", "16장의 칸", 1, 0, "muted");
const ZOOM = { path: ["2권 추론", "한국 계약", "사업 현황"], origin: { x: 222, y: 25 } } as const;

type Pair = readonly [label: string, role: string];
function scene(label: string, title: string, subtitle: string, reqRole: string, a: Pair, b: Pair, takeaway: string, narration: string, mentions: readonly string[]) {
  return {
    label, title, subtitle,
    diagram: {
      nodes: [N("req", "요청 하나", reqRole, 0, 0, "accent"), CH, N("a", a[0], a[1], 0, 1), N("b", b[0], b[1], 1, 1, "accent")],
      edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }],
      pulses: [{ from: "a", to: "b", kind: "payload" as const }],
      zoom: ZOOM,
      highlight: ["b"],
    },
    takeaway, narration, mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-dck",
  tag: "국내 사업 현황",
  question: "발표는 가동일까?",
  scenes: [
    {
      label: "기사",
      title: "착공 기사 뒤에서 무엇을 더 확인할까",
      subtitle: "1절 · 전력 심사 칸에서 갈라짐",
      diagram: {
        nodes: [N("req", "요청 하나", "센터를 기다림", 0, 0, "accent"), CH, N("me", "착공 기사", "가동은 아님", 1, 1, "warn")],
        edges: [{ from: "req", to: "ch" }, { from: "ch", to: "me", label: "갈라짐", dashed: true }],
        zoom: ZOOM,
        highlight: ["me"],
      },
      takeaway: "**요청 하나**가 기다리는 것은 **착공 기사** 뒤의 가동이다",
      narration: "이 글은 16장의 전력 심사 칸에서 갈라진다. 요청 하나를 받을 센터는 착공 기사만으로는 언제 도는지 알 수 없다.",
      mentions: ["전력 심사", "요청 하나", "착공 기사"],
    },
    scene("상태", "같은 날짜도 다른 사건이다", "2절 · 읽는 법", "상태를 읽음", ["여섯 날", "발표~가동"], ["말한 사람", "공식·주장"], "**여섯 날** 가운데 어느 날인지 표시한다", "발표부터 가동까지 여섯 날 가운데 어느 날인지와 말한 사람을 함께 적는다.", ["여섯 날", "말한 사람"]),
    scene("울산", "기공식 뒤에도 평가가 남는다", "3절 · 울산", "확장분을 기다림", ["기공식", "2025-08-29"], ["계통 평가", "새 용량에 필요"], "**기공식** 뒤에도 **계통 평가**가 남는다", "울산은 기공식을 했지만 정부 자료의 새 센터는 계통 평가를 지나야 인허가를 신청할 수 있다. 같은 사업의 확장분인지는 확인하지 못했다.", ["기공식", "계통 평가"]),
    scene("해남", "착공식 날 전기는 신청 상태였다", "4절 · 해남", "전기를 기다림", ["착공식", "2026-08-03"], ["전기 신청", "승인과 다름"], "**착공식**의 **전기 신청**은 승인이 아니다", "해남은 착공식을 열었고 전기 신청이 끝났다고 보도됐지만 그 뒤의 답은 확인하지 못했다.", ["착공식", "전기 신청"]),
    scene("새만금", "열 달 사이 100MW가 165MW가 됐다", "5절 · 새만금", "착공을 기다림", ["서류 셋", "MOU·협약·허가"], ["착공 예정", "2027년 3월"], "**서류 셋**이 있어도 **착공 예정**이다", "새만금은 서류 셋이 확인되지만 착공 예정은 2027년 3월이고 가동 날짜는 없다.", ["서류 셋", "착공 예정"]),
    scene("동해", "2.4GW 중 첫 건물은 100MW다", "6절 · 동해", "첫 건물 대기", ["계획 2.4GW", "두 구간"], ["첫 100MW", "약 4.2%"], "**계획 2.4GW**를 현재 공급으로 읽지 않는다", "동해의 계획 2.4GW 가운데 첫 100MW는 2028년 2분기 목표로 약 4.2%다.", ["계획 2.4GW", "첫 100MW"]),
    scene("멈춤", "멈춘 곳에는 다른 이유가 있다", "7절 · 멈춰 선 곳", "갈 곳이 막힘", ["발표에서 멈춤", "스타게이트"], ["동네와 규정", "주택가·업종"], "**발표에서 멈춤**과 **동네와 규정**은 다르다", "스타게이트는 발표에서 멈춤이고, 주택가 센터와 당진은 동네와 규정에 걸렸다.", ["발표에서 멈춤", "동네와 규정"]),
    scene("투자", "MW로 나눈 값은 견줄 수 없다", "8절 · 수도권과 지방", "크기를 견줌", ["MW당 투자", "71억~500억"], ["포함 범위", "서로 다름"], "**MW당 투자**는 **포함 범위**가 달라 못 견준다", "투자액을 나눈 MW당 투자는 포함 범위가 사업마다 달라 효율 차이로 읽을 수 없다.", ["MW당 투자", "포함 범위"]),
    scene("일정", "남은 날짜는 모두 목표다", "9절 · 2027년 이후", "날짜를 확인", ["2027~2028년", "준공·가동"], ["다시 확인", "칸이 찼는지"], "**2027~2028년** 날짜는 **다시 확인**한다", "2027~2028년에 걸린 날짜는 목표라서 실제로 채워졌는지 다시 확인해야 요청 하나를 맡길 수 있다.", ["2027~2028년", "다시 확인", "요청 하나"]),
  ],
};
