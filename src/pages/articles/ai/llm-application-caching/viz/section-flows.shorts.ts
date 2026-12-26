import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/llm-application-caching의 절 머리 흐름 그림. 나머지 절은 기존 그림이 절 전체를 보이므로
 * cache-key-ttl-staleness(열쇠 그림은 key만 보인다)와 hit-miss-rate 절에만 둔다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

export const LC_FRESH: ShortExplainerSpec = {
  id: "lc-fresh",
  tag: "4절 낡지 않게",
  question: "낡은 답을 어떻게 막나?",
  scenes: [
    {
      label: "열쇠",
      title: "조건을 모두 담은 열쇠로 찾는다",
      subtitle: "문자열·model·옵션",
      diagram: { nodes: [REQ("환율 질문"), N("key", "cache key", "조건 모두", C[0], R[1], "accent")], edges: [{ from: "req", to: "key" }], pulses: [{ from: "req", to: "key", kind: "request" }] },
      takeaway: "**cache key**에서 빠진 조건은 남의 답이 된다",
      narration: "요청 하나의 문자열과 model, temperature까지 cache key에 담는다. 하나라도 빠지면 다른 조건의 응답을 같은 것으로 돌려준다.",
      mentions: ["요청 하나", "cache key"],
    },
    {
      label: "원본 변경",
      title: "원본이 바뀌면 저장한 값을 지운다",
      subtitle: "명시적 무효화",
      diagram: { nodes: [REQ("환율 질문"), N("key", "cache key", "조건 모두", C[0], R[1]), N("src", "원본 변경", "환율 갱신", C[1], R[0], "warn"), N("inv", "무효화", "항목 삭제", C[1], R[1], "accent")], edges: [{ from: "req", to: "key" }, { from: "src", to: "inv" }, { from: "inv", to: "key" }], highlight: ["src", "inv"] },
      takeaway: "**원본 변경**에는 **무효화**로 바로 지운다",
      narration: "원본 변경을 아는 즉시 무효화해 그 항목을 지우거나 쓸 수 없게 표시한다. 빠뜨리면 옛 값이 계속 나간다.",
      mentions: ["원본 변경", "무효화"],
    },
    {
      label: "수명",
      title: "알 수 없는 변경은 수명이 잘라 낸다",
      subtitle: "TTL이 지나면 miss",
      diagram: { nodes: [REQ("환율 질문"), N("key", "cache key", "조건 모두", C[0], R[1]), N("src", "원본 변경", "환율 갱신", C[1], R[0], "warn"), N("inv", "무효화", "항목 삭제", C[1], R[1]), N("ttl", "수명 TTL", "몇 분 또는 며칠", C[0], R[2], "accent")], edges: [{ from: "req", to: "key" }, { from: "src", to: "inv" }, { from: "inv", to: "key" }, { from: "key", to: "ttl" }], highlight: ["ttl"] },
      takeaway: "**수명 TTL**이 짧으면 miss, 길면 낡음",
      narration: "수명 TTL은 값이 유효하다고 보는 최대 시간이다. 환율처럼 자주 바뀌는 값은 짧게, 거의 안 바뀌는 문서는 길게 잡는다.",
      mentions: ["수명 TTL"],
    },
  ],
};

export const LC_HITRATE: ShortExplainerSpec = {
  id: "lc-hitrate",
  tag: "5절 hit 비율",
  question: "캐시가 얼마나 도왔나?",
  scenes: [
    {
      label: "조회",
      title: "조회마다 hit 아니면 miss로 갈린다",
      subtitle: "같은 시간 창에서 센다",
      diagram: { nodes: [REQ("하루 10,000건"), N("hit", "hit", "저장 값 사용", C[0], R[1], "accent"), N("miss", "miss", "다시 계산", C[1], R[1])], edges: [{ from: "req", to: "hit" }, { from: "req", to: "miss" }] },
      takeaway: "**요청 하나**마다 **hit** 아니면 **miss**다",
      narration: "요청 하나가 저장 값을 찾으면 hit, 못 찾아 다시 계산하면 miss다. 같은 기간의 둘을 모두 센다.",
      mentions: ["요청 하나", "hit", "miss"],
    },
    {
      label: "합산",
      title: "6,200을 1만으로 나누면 62%다",
      subtitle: "3,800건은 miss",
      diagram: { nodes: [REQ("하루 10,000건"), N("hit", "hit", "6,200", C[0], R[1], "accent"), N("miss", "miss", "3,800", C[1], R[1]), N("rate", "hit 비율", "62%", C[0], R[2], "accent")], edges: [{ from: "req", to: "hit" }, { from: "req", to: "miss" }, { from: "hit", to: "rate" }, { from: "miss", to: "rate" }], highlight: ["rate"] },
      takeaway: "**hit 비율**은 62%, 분모는 전체 조회다",
      narration: "hit 6,200건과 miss 3,800건을 더해 전체 조회를 만들고 그중 hit이 차지하는 몫이 hit 비율이다.",
      mentions: ["hit 비율"],
    },
    {
      label: "읽는 법",
      title: "비율이 올라도 좋아진 것은 아닐 수 있다",
      subtitle: "오답·낡음도 함께 본다",
      diagram: { nodes: [REQ("하루 10,000건"), N("hit", "hit", "6,200", C[0], R[1]), N("miss", "miss", "3,800", C[1], R[1]), N("rate", "hit 비율", "62%", C[0], R[2]), N("risk", "오답·낡음", "함께 확인", C[1], R[2], "warn")], edges: [{ from: "req", to: "hit" }, { from: "req", to: "miss" }, { from: "hit", to: "rate" }, { from: "miss", to: "rate" }, { from: "rate", to: "risk", dir: "none" }], highlight: ["risk"] },
      takeaway: "**hit 비율**은 **오답·낡음**과 같이 읽는다",
      narration: "기준을 낮추거나 수명을 늘리면 hit 비율이 오르지만 오답·낡음 위험도 오른다. 트래픽의 모양이 다르면 목표도 다르다.",
      mentions: ["hit 비율", "오답·낡음"],
    },
  ],
};
