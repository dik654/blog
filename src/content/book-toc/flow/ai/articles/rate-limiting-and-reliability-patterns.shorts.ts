import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 problem, 장면 2 retry-backoff, 장면 3 circuit-breaker-health-check, 장면 4 rate-limiting-algorithms,
// 장면 5 token-reservation, 장면 6 load-shedding-and-admission, 장면 7 graceful-degradation-and-failover
/**
 * 글 머리 큰 그림: ai/rate-limiting-and-reliability-patterns (4권 13장 13.4).
 * 질문 하나: 몰리고 실패하는 호출을 어떻게 버틸까?
 * 구체물: 요청 하나(실패와 몰림을 겪는 호출). 장 그림과 같은 분홍 원·C0·R0이다.
 * 장 그림의 칸 "과부하 방어"(C0·R2)를 확대한 것이라 zoom.origin이 그 칸 가운데(66, 173)다.
 */
const ZOOM = { path: ["4권 만들기", "호출 운영", "과부하 방어"], origin: { x: 66, y: 247 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-rate-limit",
  tag: "13.4 과부하 방어",
  question: "몰려도 버티려면?",
  scenes: [
    {
      label: "네 실패",
      title: "실패의 종류마다 다른 장치가 선다",
      subtitle: "하나로는 못 막는다",
      diagram: D({
        nodes: [REQ("호출 실패"), N("once", "한 번 실패", "재시도", C[0], R[1]), N("cont", "계속 실패", "차단", C[1], R[1]), N("flood", "몰림", "한도·버리기", C[0], R[2]), N("down", "전체 정지", "넘겨받기", C[1], R[2])],
        edges: [{ from: "req", to: "once" }, { from: "req", to: "cont" }, { from: "once", to: "flood", dir: "none" }, { from: "cont", to: "down", dir: "none" }],
        highlight: ["once", "cont", "flood", "down"],
      }),
      takeaway: "**요청 하나**의 실패는 네 가지로 갈린다",
      narration: "요청 하나가 겪는 일이 한 번 실패인지, 계속 실패인지, 몰림인지, 전체 정지인지에 따라 다른 장치를 겹쳐 쓴다.",
      mentions: ["요청 하나", "한 번 실패", "계속 실패", "몰림", "전체 정지"],
    },
    {
      label: "재시도",
      title: "간격을 두 배씩 벌리고 흩어 보낸다",
      subtitle: "200ms에서 1.6초까지",
      diagram: D({
        nodes: [REQ("일시 오류"), N("wait", "대기 시간", "두 배씩", C[0], R[1], "accent"), N("jit", "jitter", "시점 흩기", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "wait" }, { from: "wait", to: "jit" }],
        pulses: [{ from: "wait", to: "jit", kind: "request" }],
        highlight: ["wait", "jit"],
      }),
      takeaway: "**대기 시간**을 늘리고 **jitter**로 흩는다",
      narration: "요청 하나가 일시 오류를 만나면 대기 시간을 시도마다 두 배로 늘린다. jitter를 곱해 여러 client가 같은 순간 다시 몰리지 않게 한다.",
      mentions: ["대기 시간", "jitter", "요청 하나"],
    },
    {
      label: "차단",
      title: "실패가 이어지면 부르지도 않는다",
      subtitle: "closed → open → half-open",
      diagram: D({
        nodes: [REQ("실패 반복"), N("wait", "대기 시간", "두 배씩", C[0], R[1]), N("cb", "차단기", "바로 실패", C[1], R[1], "accent"), N("try", "시험 요청", "하나만", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "wait" }, { from: "wait", to: "cb" }, { from: "cb", to: "try" }],
        highlight: ["cb", "try"],
      }),
      takeaway: "**차단기**가 half-open으로 바뀌면 **시험 요청** 하나만 보낸다",
      narration: "차단기가 open 상태면 모든 요청을 즉시 실패로 처리한다. 대기 시간이 지나면 half-open 상태로 바뀌어 시험 요청 하나를 통과시킨다.",
      mentions: ["차단기", "시험 요청", "대기 시간"],
    },
    {
      label: "한도",
      title: "요청·토큰·동시 건수를 따로 센다",
      subtitle: "token bucket과 leaky bucket",
      diagram: D({
        nodes: [REQ("몰리는 호출"), N("cnt", "세는 것", "요청·토큰·동시", C[0], R[1], "accent"), N("bkt", "통 알고리즘", "채우고 꺼냄", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "cnt" }, { from: "cnt", to: "bkt" }],
        highlight: ["cnt", "bkt"],
      }),
      takeaway: "**세는 것**이 다르면 막는 부하도 다르다",
      narration: "요청 하나를 받기 전에 세는 것이 요청 수인지 token 수인지 동시 건수인지 고른다. 통 알고리즘은 평균 속도와 순간 burst를 함께 정한다.",
      mentions: ["세는 것", "통 알고리즘", "요청 하나"],
    },
    {
      label: "예약·정산",
      title: "최대치를 잡고 끝나면 차액을 돌려준다",
      subtitle: "5,000 예약, 1,200 사용",
      diagram: D({
        nodes: [REQ("1,000+4,000"), N("cnt", "세는 것", "token 수", C[0], R[1]), N("hold", "최대치 예약", "5,000", C[0], R[2], "accent"), N("set", "정산", "3,800 반환", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "cnt" }, { from: "cnt", to: "hold" }, { from: "hold", to: "set", dir: "both" }],
        pulses: [{ from: "set", to: "hold", kind: "payload" }],
        highlight: ["hold", "set"],
      }),
      takeaway: "**정산**이 없으면 **최대치 예약**만 쌓인다",
      narration: "요청 하나의 입력 1,000토큰에 출력 한도 4,000토큰을 더해 최대치 예약을 한다. 이 글이 제안한 정산 방식은 실제로 1,200토큰을 쓰면 남은 3,800토큰을 돌려준다.",
      mentions: ["최대치 예약", "정산", "요청 하나"],
    },
    {
      label: "버리기",
      title: "넘치면 덜 중요한 요청부터 포기한다",
      subtitle: "음수 priority부터",
      diagram: D({
        nodes: [REQ("priority −1"), N("adm", "문 앞 판정", "받을지 거절할지", C[0], R[1], "accent"), N("shed", "일부 버리기", "남은 것 보호", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "adm" }, { from: "adm", to: "shed" }],
        pulses: [{ from: "adm", to: "shed", kind: "request" }],
        highlight: ["adm", "shed"],
      }),
      takeaway: "**문 앞 판정**이 **일부 버리기**의 순서를 정한다",
      narration: "감당 범위를 넘으면 문 앞 판정에서 요청 하나를 받을지 정한다. 일부 버리기로 나머지를 지키며, 버려도 되는 음수 priority부터 거절한다.",
      mentions: ["문 앞 판정", "일부 버리기", "요청 하나"],
    },
    {
      label: "넘겨받기",
      title: "죽으면 예비로 옮기고, 안 되면 줄여서 답한다",
      subtitle: "failover와 degradation",
      diagram: D({
        nodes: [REQ("구성 요소 정지"), N("fo", "failover", "예비로 이동", C[0], R[1], "accent"), N("deg", "축소 응답", "인기 목록", C[1], R[1], "accent"), N("ha", "HA 목표", "계속 응답", C[0], R[2], "store")],
        edges: [{ from: "req", to: "fo" }, { from: "fo", to: "deg" }, { from: "fo", to: "ha", dir: "none" }],
        highlight: ["fo", "deg", "ha"],
      }),
      takeaway: "**failover**로 못 지키면 **축소 응답**을 낸다",
      narration: "구성 요소가 죽으면 failover로 예비에 트래픽을 옮겨 HA 목표를 지킨다. 전체 기능을 못 지키면 인기 목록 같은 축소 응답으로라도 계속 답한다.",
      mentions: ["failover", "축소 응답", "HA 목표"],
    },
  ],
};
