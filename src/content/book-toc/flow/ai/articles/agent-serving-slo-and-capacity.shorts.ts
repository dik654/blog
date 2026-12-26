// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 why-tail, 장면 5 names,
// 장면 6 kv-residency, 장면 7 measure, 장면 8 evidence, 장면 9 economics
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-serving-slo-and-capacity(13장의 곁가지). 장 흐름(chapter:operate-serving)의
 * "부하 측정" 칸(C1·R1)에서 갈라지는 글이다. 글 전체를 지나가는 것은 8장 서버 한 대다. 숫자는 글의 값이다.
 */
const ZOOM = { path: ["2권 추론", "서빙 운영", "부하 측정"], origin: { x: 222, y: 89 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SRV = (role: string) => N("srv", "8장 서버", role, C[0], R[0], "accent");
const AGENT = (role: string) => N("agent", "에이전트", role, C[1], R[0]);
const SPEED = (role: string, tone: ShortNode["tone"] = "base") => N("speed", "속도 상한", role, C[0], R[1], tone);
const MEM = (role: string, tone: ShortNode["tone"] = "base") => N("mem", "메모리 상한", role, C[1], R[1], tone);
const CAP = (role: string, tone: ShortNode["tone"] = "store") => N("cap", "용량", role, C[0], R[2], tone);
const EXTRA = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base") => N(id, label, role, x, y, tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-agent-cap",
  tag: "13장 곁가지",
  question: "에이전트 몇 개?",
  scenes: [
    {
      label: "갈라짐",
      title: "합계 900을 내도 요청 하나는 9를 받는다",
      subtitle: "부하 측정에서 갈라짐",
      diagram: diagram([SRV("900 tok/s"), AGENT("몫 9"), CAP("? 개")], "srv", "agent", ["srv", "agent"]),
      takeaway: "**8장 서버**의 합계는 **에이전트** 속도가 아니다",
      narration: "부하를 재던 자리에서 갈라진다. 8장 서버가 동시 100개로 900 tok/s를 냈다면 에이전트 하나의 몫 9 tok/s가 체감이다. 용량이 ? 개인지 따진다.",
      mentions: ["8장 서버", "에이전트", "몫 9", "? 개"],
    },
    {
      label: "상자",
      title: "호출 기록과 속도 약속을 넣고 수를 얻는다",
      subtitle: "2절 · 측정의 입출력",
      diagram: diagram([SRV("측정 대상"), AGENT("호출 기록"), CAP("최대 동시 수"), EXTRA("slo", "속도 약속", "하한·상한", C[1], R[2], "store")], "slo", "cap", ["cap", "slo"]),
      takeaway: "**속도 약속**을 지키는 **용량**을 잰다",
      narration: "실제 에이전트의 호출 기록과 속도 약속을 넣으면, 약속을 지키며 동시에 돌릴 수 있는 용량과 그때의 총 출력 속도가 나온다.",
      mentions: ["호출 기록", "속도 약속", "용량"],
    },
    {
      label: "나누기",
      title: "동시 요청이 늘면 각자의 몫이 준다",
      subtitle: "3절 · 1개에서 64개",
      diagram: diagram([SRV("86.7→742"), AGENT("25→11.6"), SPEED("16~32 사이"), CAP("? 개")], "agent", "speed", ["speed"]),
      takeaway: "**속도 상한**은 평균으로 16과 32 사이다",
      narration: "32K 표에서 합계는 86.7에서 742까지 커지지만 몫은 16개에서 25, 64개에서 11.6이다. 평균으로 어림한 속도 상한은 16과 32 사이다.",
      mentions: ["속도 상한"],
    },
    {
      label: "느린 쪽",
      title: "짧은 답이 이어지니 느린 4분의 1을 본다",
      subtitle: "4절 · 평균이 아닌 이유",
      diagram: diagram([SRV("32K 표"), AGENT("짧은 답 반복"), SPEED("P25로 판정", "accent"), CAP("? 개")], "agent", "speed", ["speed", "agent"]),
      takeaway: "에이전트는 **P25로 판정**해야 체감이 맞다",
      narration: "에이전트는 짧은 답을 수십 번 연달아 받는다. 그래서 평균 대신 P25로 판정하고, 첫 토큰 기다림은 5~10초의 P95로 따로 둔다.",
      mentions: ["P25로 판정"],
    },
    {
      label: "이름",
      title: "등급마다 속도 하한과 첫 토큰 상한이 있다",
      subtitle: "5절 · AA의 정의",
      diagram: diagram([SRV("B300 8장"), AGENT("P25·P95"), SPEED("20 tok/s"), CAP("144개")], "speed", "cap", ["cap", "speed"]),
      takeaway: "1등급에서 B300 8장의 **용량**은 **144개**다",
      narration: "AA 1등급은 20 tok/s와 10초다. B300 8장은 이 조건에서 144개를 받았고 2등급 60 tok/s에서는 36개였다. 벤더 설정의 결과다.",
      mentions: ["용량", "144개", "20 tok/s", "B300 8장"],
    },
    {
      label: "메모리",
      title: "세션 기록이 풀을 넘으면 두 번째 벽이다",
      subtitle: "6절 · KV 상주",
      diagram: diagram([SRV("KV 362만"), AGENT("200K 문맥"), SPEED("16~32 사이"), MEM("18개", "warn"), CAP("작은 쪽", "accent")], "mem", "cap", ["mem", "cap"]),
      takeaway: "**용량**은 속도와 **메모리 상한** 중 **작은 쪽**이다",
      narration: "Kimi K2.5의 큰 KV 풀 3,621,504토큰에는 200K 문맥 세션이 18개 들어가니 메모리 상한은 18개다. 용량은 속도 상한과 견줘 작은 쪽이 정한다.",
      mentions: ["메모리 상한", "용량", "작은 쪽", "18개", "200K 문맥"],
    },
    {
      label: "재생",
      title: "문맥이 자라는 닫힌 루프로 직접 잰다",
      subtitle: "7절 · 재생 측정",
      diagram: diagram([SRV("측정 대상"), AGENT("닫힌 루프"), SPEED("P25 판정"), MEM("접두 캐시"), CAP("이분 탐색")], "mem", "cap", ["agent", "cap"]),
      takeaway: "**닫힌 루프** 재생 뒤 **이분 탐색**으로 찾는다",
      narration: "응답을 받고 도구 결과를 붙여 다음 요청을 보내는 닫힌 루프로 재생한다. 동시 수를 두 배씩 늘리다 이분 탐색으로 마지막 통과 지점을 찾는다.",
      mentions: ["닫힌 루프", "이분 탐색"],
    },
    {
      label: "원문",
      title: "공개 숫자는 조건과 출처를 함께 읽는다",
      subtitle: "8절 · 원문 대조",
      diagram: diagram([SRV("원문 장비"), AGENT("원문 기록"), SPEED("20·60·180"), MEM("접두 적중"), CAP("조건부 값"), EXTRA("src", "원문", "벤더·논문", C[1], R[2], "muted")], "src", "cap", ["src"]),
      takeaway: "**원문**의 **조건부 값**은 그대로 옮기지 않는다",
      narration: "AA의 등급은 20·60·180 tok/s다. 원문의 동시 수는 그 모델과 호출 기록에서 나온 조건부 값이라 다른 서버에 그대로 옮길 수 없다.",
      mentions: ["원문", "조건부 값", "20·60·180"],
    },
    {
      label: "비용",
      title: "지킨 처리량이 살 수 있는 가격을 정한다",
      subtitle: "9절 · 분모 바꾸기",
      diagram: diagram([SRV("8장"), AGENT("100:1 부하"), SPEED("X_SLO 400"), MEM("적중 95%"), CAP("총 출력"), EXTRA("price", "가격 상한", "약 229k$", C[0], R[3], "store")], "cap", "price", ["price"]),
      takeaway: "X_SLO 400이면 **가격 상한**은 **약 229k$**다",
      narration: "약속을 지키는 총 출력 X_SLO 400 tok/s면 3년 가동 50%의 가격 상한은 약 229k$다. 900을 넣으면 1.9배로 부푼다. 모두 가정 섞인 계산이다.",
      mentions: ["가격 상한", "약 229k$", "X_SLO 400"],
    },
  ],
};
