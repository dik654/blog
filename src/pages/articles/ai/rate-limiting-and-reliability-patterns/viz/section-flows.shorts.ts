import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/rate-limiting-and-reliability-patterns의 절 머리 흐름 그림. 기존 그림이 절의 한 조각만 보이는
 * problem, rate-limiting-algorithms, load-shedding-and-admission 절에 둔다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

export const RL_PROBLEM: ShortExplainerSpec = {
  id: "rl-problem",
  tag: "1절 방어 겹",
  question: "실패마다 장치가 다를까?",
  scenes: [
    {
      label: "일시",
      title: "한 번 스친 실패는 다시 보낸다",
      subtitle: "backoff를 둔 재시도",
      diagram: { nodes: [REQ("일시 실패"), N("re", "재시도", "간격 벌리기", C[0], R[1], "accent")], edges: [{ from: "req", to: "re" }], pulses: [{ from: "req", to: "re", kind: "request" }] },
      takeaway: "**요청 하나**의 일시 실패에는 **재시도**",
      narration: "요청 하나가 순간 오류를 만났다면 간격을 벌려 재시도한다. 상대가 살아 있으면 통할 수 있다.",
      mentions: ["요청 하나", "재시도"],
    },
    {
      label: "지속",
      title: "계속 실패하면 보내는 것을 멈춘다",
      subtitle: "circuit breaker",
      diagram: { nodes: [REQ("계속 실패"), N("re", "재시도", "간격 벌리기", C[0], R[1]), N("cb", "차단", "바로 실패", C[1], R[1], "accent")], edges: [{ from: "req", to: "re" }, { from: "re", to: "cb" }], highlight: ["cb"] },
      takeaway: "**차단**이 죽은 backend의 낭비를 막는다",
      narration: "재시도해도 계속 실패하면 차단이 열려 이후 요청을 바로 실패시킨다. backend가 회복할 틈이 생긴다.",
      mentions: ["차단", "재시도"],
    },
    {
      label: "몰림",
      title: "감당 못 할 트래픽은 받기 전에 줄인다",
      subtitle: "rate limiting·load shedding",
      diagram: { nodes: [REQ("몰리는 호출"), N("re", "재시도", "간격 벌리기", C[0], R[1]), N("cb", "차단", "바로 실패", C[1], R[1]), N("lim", "한도·버리기", "문 앞에서", C[0], R[2], "accent")], edges: [{ from: "req", to: "re" }, { from: "re", to: "cb" }, { from: "re", to: "lim" }], highlight: ["lim"] },
      takeaway: "**한도·버리기**는 backend에 닿기 전에 선다",
      narration: "처리할 수 있는 양보다 많으면 한도·버리기로 일부를 거절해 남은 요청을 지킨다.",
      mentions: ["한도·버리기"],
    },
    {
      label: "정지",
      title: "통째로 죽으면 예비로 넘긴다",
      subtitle: "failover·graceful degradation",
      diagram: { nodes: [REQ("구성 요소 정지"), N("re", "재시도", "간격 벌리기", C[0], R[1]), N("cb", "차단", "바로 실패", C[1], R[1]), N("lim", "한도·버리기", "문 앞에서", C[0], R[2]), N("fo", "넘겨받기", "예비·축소", C[1], R[2], "accent")], edges: [{ from: "req", to: "re" }, { from: "re", to: "cb" }, { from: "re", to: "lim" }, { from: "cb", to: "fo" }], highlight: ["fo"] },
      takeaway: "**넘겨받기**가 안 되면 기능을 줄인다",
      narration: "구성 요소 전체가 멈추면 넘겨받기로 예비에 트래픽을 옮기고, 그래도 안 되면 일부 기능을 줄여 응답한다.",
      mentions: ["넘겨받기"],
    },
  ],
};

export const RL_LIMITS: ShortExplainerSpec = {
  id: "rl-limits",
  tag: "4절 무엇을 세나",
  question: "무엇에 상한을 걸까?",
  scenes: [
    {
      label: "세 가지",
      title: "건수, token 수, 동시 진행 수를 센다",
      subtitle: "보는 신호가 다르다",
      diagram: { nodes: [REQ("호출 도착"), N("n", "요청 수", "초당 몇 건", C[0], R[1]), N("t", "token 수", "초당 처리량", C[1], R[1]), N("c", "동시 건수", "진행 중", C[0], R[2])], edges: [{ from: "req", to: "n" }, { from: "req", to: "t" }, { from: "n", to: "c", dir: "none" }] },
      takeaway: "**요청 수**만 봐서는 긴 요청을 놓친다",
      narration: "요청 하나가 같아도 token 수가 크게 다르고, 오래 걸리면 초당 요청 수가 적어도 동시 건수가 쌓인다.",
      mentions: ["요청 하나", "요청 수", "token 수", "동시 건수"],
    },
    {
      label: "통",
      title: "token bucket은 모아 둔 만큼 몰아 받는다",
      subtitle: "r=10, 최대 30",
      diagram: { nodes: [REQ("호출 도착"), N("n", "요청 수", "초당 몇 건", C[0], R[1]), N("tb", "token bucket", "30까지 burst", C[1], R[1], "accent")], edges: [{ from: "req", to: "n" }, { from: "n", to: "tb" }], highlight: ["tb"] },
      takeaway: "**token bucket**은 순간 몰림을 허용한다",
      narration: "token bucket은 초당 10개를 채우고 30개까지 담는다. 통이 가득이면 한꺼번에 30건도 받는다.",
      mentions: ["token bucket"],
    },
    {
      label: "줄",
      title: "leaky bucket은 몰림을 대기로 바꾼다",
      subtitle: "정한 속도로만 내보냄",
      diagram: { nodes: [REQ("호출 도착"), N("n", "요청 수", "초당 몇 건", C[0], R[1]), N("tb", "token bucket", "30까지 burst", C[1], R[1]), N("lb", "leaky bucket", "일정 속도", C[1], R[2], "accent")], edges: [{ from: "req", to: "n" }, { from: "n", to: "tb" }, { from: "tb", to: "lb", dir: "none" }], highlight: ["lb"] },
      takeaway: "**leaky bucket**은 넘치면 버리거나 늦춘다",
      narration: "leaky bucket은 요청을 큐에 담아 정한 속도로만 흘려보내고, 큐가 넘치면 버리거나 늦춘다.",
      mentions: ["leaky bucket"],
    },
  ],
};

export const RL_SHED: ShortExplainerSpec = {
  id: "rl-shed",
  tag: "6절 버리는 순서",
  question: "누구부터 거절하나?",
  scenes: [
    {
      label: "등급",
      title: "요청에 미리 등급을 붙여 둔다",
      subtitle: "값이 클수록 중요",
      diagram: { nodes: [REQ("priority 값"), N("lvl", "등급", "5·0·−1", C[0], R[1], "accent")], edges: [{ from: "req", to: "lvl" }] },
      takeaway: "**등급**이 있어야 순서를 기계가 정한다",
      narration: "요청 하나마다 정수 priority로 등급을 붙인다. 값이 클수록 중요하고 음수는 버려도 되는 요청이다.",
      mentions: ["요청 하나", "등급"],
    },
    {
      label: "문 앞",
      title: "포화면 음수 요청부터 바로 거절한다",
      subtitle: "포화도 1.0 이상",
      diagram: { nodes: [REQ("priority 값"), N("lvl", "등급", "5·0·−1", C[0], R[1]), N("gate", "문 앞 판정", "포화 1.0", C[1], R[1], "accent"), N("no", "거절", "음수부터", C[1], R[2], "warn")], edges: [{ from: "req", to: "lvl" }, { from: "lvl", to: "gate" }, { from: "gate", to: "no" }], highlight: ["gate", "no"] },
      takeaway: "**거절**은 스케줄러에 들어가기 전에 한다",
      narration: "문 앞 판정은 pool 포화도가 1.0 이상이면 음수 요청을 거절한다. 0 이상은 이 검사를 건너뛴다.",
      mentions: ["문 앞 판정", "거절"],
    },
    {
      label: "재전송",
      title: "거절하면 언제 다시 올지 알려 준다",
      subtitle: "바로 재전송하면 포화가 그대로",
      diagram: { nodes: [REQ("priority 값"), N("lvl", "등급", "5·0·−1", C[0], R[1]), N("gate", "문 앞 판정", "포화 1.0", C[1], R[1]), N("no", "거절", "음수부터", C[1], R[2], "warn"), N("back", "backoff 안내", "간격 벌리기", C[0], R[2], "accent")], edges: [{ from: "req", to: "lvl" }, { from: "lvl", to: "gate" }, { from: "gate", to: "no" }, { from: "no", to: "back" }], highlight: ["back"] },
      takeaway: "**backoff 안내**가 있어야 버린 효과가 남는다",
      narration: "거절당한 쪽이 곧바로 다시 보내면 포화가 풀리지 않는다. backoff 안내로 간격을 벌리게 한다.",
      mentions: ["backoff 안내"],
    },
  ],
};
