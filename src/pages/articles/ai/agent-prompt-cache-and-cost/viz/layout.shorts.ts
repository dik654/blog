import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: what-breaks(6절, 바꾼 자리 뒤가 모두 무효) → layout(7절, 바뀌지 않는 것에서 바뀌는 것 순서).
 * 사례: 40턴 작업의 요청 하나. 앞에서 뒤로 도구 정의, 시스템 지시, 오래 가는 기록, 이번 턴 입력 순이고 숫자는 쓰지 않는다.
 * 왼쪽 줄이 요청의 앞→뒤 순서이고 오른쪽 줄은 바꾼 것이다. tone이 warn이면 새로 계산(캐시 잃음), store면 적중이다.
 */
const TOOLS = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "tools", label: "도구 정의", role, x: C[0], y: R[0], tone });
const SYS = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sys", label: "시스템 지시", role, x: C[0], y: R[1], tone });
const HIST = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "hist", label: "오래 가는 기록", role, x: C[0], y: R[2], tone });
const TURN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "turn", label: "이번 턴 입력", role, x: C[0], y: R[3], tone });
const DOWN = [
  { from: "tools", to: "sys" },
  { from: "sys", to: "hist" },
  { from: "hist", to: "turn" },
] as const;

export const CACHE_LAYOUT_SHORT: ShortExplainerSpec = {
  id: "cache-layout-order",
  tag: "6장 · 캐시를 깨는 자리",
  question: "무엇을 바꾸면 앞부분에서 어디까지 잃을까?",
  scenes: [
    {
      label: "순서",
      title: "요청은 도구와 지시가 맨 앞에 옵니다",
      subtitle: "캐시는 앞에서부터 한 덩어리입니다",
      diagram: {
        nodes: [TOOLS("맨 앞"), SYS("그 다음")],
        edges: [DOWN[0]],
        highlight: ["tools", "sys"],
      },
      takeaway: "**도구 정의**가 맨 앞이고 시스템 지시가 뒤따릅니다",
      narration: "요청은 도구 정의, 시스템 지시, 메시지 순으로 이어집니다. 캐시는 이 앞부분 전체를 한 덩어리로 덮습니다.",
      mentions: ["도구 정의", "시스템 지시"],
    },
    {
      label: "메시지",
      title: "그 뒤에 쌓인 기록과 이번 턴이 옵니다",
      subtitle: "자주 바뀌는 것일수록 뒤에 있습니다",
      diagram: {
        nodes: [TOOLS("맨 앞"), SYS("그 다음"), HIST("확정된 결과"), TURN("새 결과·시각")],
        edges: [...DOWN],
        highlight: ["hist", "turn"],
      },
      takeaway: "바뀌는 값은 **이번 턴 입력**에 둡니다",
      narration: "시스템 지시 뒤에 이미 확정된 기록이 오고 맨 뒤에 이번 턴의 새 결과와 현재 시각이 옵니다. 앞이 바뀌면 뒤가 모두 새로 계산되므로 이 순서가 중요합니다.",
      mentions: ["이번 턴 입력"],
    },
    {
      label: "도구",
      title: "도구 하나를 바꾸면 전부 잃습니다",
      subtitle: "맨 앞이 바뀌면 뒤가 모두 새로 계산됩니다",
      diagram: {
        nodes: [TOOLS("하나를 뺌", "warn"), SYS("새로 계산", "warn"), HIST("새로 계산", "warn"), TURN("새로 계산", "warn")],
        edges: [...DOWN],
        pulses: [{ from: "tools", to: "sys", kind: "request" }],
        marks: [{ x: 222, y: 25, text: "도구 변경", anchor: "middle", tone: "warn" }],
        highlight: ["tools"],
      },
      takeaway: "**도구 정의**가 바뀌면 넷 다 다시 씁니다",
      narration: "도구 정의 하나를 빼면 맨 앞이 달라져서 시스템 지시와 기록과 이번 턴이 모두 쓰기 값으로 다시 계산됩니다. 그 요청 하나가 적중했을 때의 8.2배입니다.",
      mentions: ["도구 정의"],
    },
    {
      label: "시각",
      title: "지시에 현재 시각을 넣으면 매 턴 깨집니다",
      subtitle: "도구는 남고 지시 이후가 사라집니다",
      diagram: {
        nodes: [TOOLS("그대로", "store"), SYS("시각이 들어감", "warn"), HIST("새로 계산", "warn"), TURN("새로 계산", "warn")],
        edges: [...DOWN],
        pulses: [{ from: "sys", to: "hist", kind: "request" }],
        marks: [{ x: 222, y: 99, text: "매 턴 다름", anchor: "middle", tone: "warn" }],
        highlight: ["sys"],
      },
      takeaway: "지시의 **시각** 한 줄이 기록까지 매 턴 깹니다",
      narration: "시스템 지시에 현재 시각을 넣으면 요청마다 그 글이 달라져 지시 이후의 기록과 이번 턴이 매번 새로 계산됩니다. 도구 정의만 적중합니다.",
      mentions: ["시스템 지시", "도구 정의"],
    },
    {
      label: "맨 뒤",
      title: "시각을 맨 뒤에 두면 앞이 그대로 적중합니다",
      subtitle: "바뀌는 값은 이번 턴 입력에만 둡니다",
      diagram: {
        nodes: [TOOLS("적중", "store"), SYS("적중", "store"), HIST("적중", "store"), TURN("시각을 둠", "accent")],
        edges: [...DOWN],
        pulses: [{ from: "hist", to: "turn", kind: "payload" }],
        marks: [{ x: 222, y: 247, text: "여기만 새로 계산", anchor: "middle", tone: "accent" }],
        highlight: ["turn"],
      },
      takeaway: "바뀌는 값을 **맨 뒤**에 두면 앞 셋이 적중합니다",
      narration: "같은 시각을 맨 뒤 이번 턴 입력에 두면 앞의 도구와 지시와 기록은 한 글자도 달라지지 않아 적중합니다. 새로 계산하는 것은 이번 턴 입력뿐입니다.",
      mentions: ["이번 턴 입력", "적중"],
    },
  ],
};
