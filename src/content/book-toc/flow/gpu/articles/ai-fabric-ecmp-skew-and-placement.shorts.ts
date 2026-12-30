// 장면 1 overview, 장면 2 few-big-flows, 장면 3 worked-example, 장면 4 wiring-and-placement, 장면 5 hash-tricks,
// 장면 6 host-side-pfc-causes, 장면 7 link-flaps-and-config-drift, 장면 8 small-cluster-checklist, 장면 9 unverified
// 장 흐름 between-servers의 "혼잡 제어" 칸에서 갈라지는 글. 숫자는 본문의 설명용 가정 값과 당사자 측정값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ecmp-skew",
  tag: "서버 사이 · 길 나누기",
  question: "링크가 남는데 왜 느릴까?",
  scenes: [
    {
      label: "증상",
      title: "링크는 남는데 대역은 3분의 2다",
      subtitle: "1절 · 두 서버",
      diagram: {
        nodes: [N("n0", "혼잡 제어", "갈라짐", C[0], R[0], "muted"), N("n1", "벤치마크", "2/3만", C[1], R[0], "warn"), N("n2", "링크 4개", "800G씩", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**링크 4개**의 총량은 충분한데 느리다",
      narration: "혼잡 제어를 살피다 보면 링크 4개 중 하나만 가득 차고 다른 하나는 절반이 비기도 한다. 이 예의 집합 통신 벤치마크에서는 예상 대역폭의 3분의 2만 나왔다.",
      mentions: ["혼잡 제어", "벤치마크", "링크 4개"],
    },
    {
      label: "해시",
      title: "흐름이 적고 크면 한쪽으로 쏠린다",
      subtitle: "2절 · ECMP",
      diagram: {
        nodes: [N("n0", "흐름 8개", "400G씩", C[0], R[0], "accent"), N("n1", "해시", "길 하나 고름", C[1], R[0]), N("n2", "링크 4개", "800G씩", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "같은 흐름은 **해시**가 늘 같은 길로 보낸다",
      narration: "해시는 흐름마다 주사위를 던지는 셈이라 흐름 8개처럼 적으면 링크 4개에 고르게 퍼지지 않는다.",
      mentions: ["해시", "흐름 8개", "링크 4개"],
    },
    {
      label: "한 번",
      title: "3·2·1·2로 쏠리면 1.5배 걸린다",
      subtitle: "3절 · 손 계산",
      diagram: {
        nodes: [N("n0", "흐름 8개", "400G씩", C[0], R[0], "accent"), N("n1", "링크 ①", "흐름 3", C[1], R[0], "warn"), N("n2", "링크 ③", "흐름 1", C[0], R[1], "muted"), N("n3", "시간 1.5배", "약 267G씩", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }, { from: "n1", to: "n3" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n0", to: "n2", kind: "request" }, { from: "n1", to: "n3", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "**링크 ①**에서는 흐름당 약 267G를 쓴다",
      narration: "흐름 8개 중 3개가 링크 ①에 몰리고 링크 ③에는 1개만 간다. 800G를 셋이 나누면 흐름당 약 267G다. 흐름마다 400G를 쓸 때보다 전송 시간이 1.5배로 늘어난다.",
      mentions: ["흐름 8개", "링크 ①", "링크 ③", "1.5배"],
    },
    {
      label: "배선",
      title: "같은 번호는 같은 리프에 꽂는다",
      subtitle: "4절 · 레일·배치·여유",
      diagram: {
        nodes: [N("n0", "흐름 8개", "400G씩", C[0], R[0], "accent"), N("n1", "레일 배선", "번호끼리", C[1], R[0], "accent"), N("n2", "올라감 0개", "8개에서", C[1], R[1], "store")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**레일 배선**이면 올라가는 흐름이 0개다",
      narration: "①~④를 L1에, ⑤~⑧을 L2에 꽂는 레일 배선이면 번호가 같은 흐름 8개가 리프 안에서 끝나 올라감 0개가 된다.",
      mentions: ["레일 배선", "흐름 8개", "올라감 0개"],
    },
    {
      label: "이름표",
      title: "해시가 읽는 칸을 바꿔 나눈다",
      subtitle: "5절 · QP·포트",
      diagram: {
        nodes: [N("n0", "흐름 8개", "400G씩", C[0], R[0], "accent"), N("n1", "QP 4개", "연결 늘림", C[1], R[0]), N("n2", "해시", "QP 번호까지", C[1], R[1]), N("n3", "1.77→1.37", "최대/평균", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }, { from: "n2", to: "n3", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "**QP 4개**씩이면 비가 1.37로 내려간다",
      narration: "해시 입력에 QP 번호를 넣고 QP 4개씩 늘리면 흐름이 32개가 되어 붐빔 비가 1.77→1.37로 내려간다. 흐름 8개의 쏠림은 줄 뿐 없어지지 않는다.",
      mentions: ["QP 4개", "해시", "흐름 8개", "1.77→1.37"],
    },
    {
      label: "서버 안",
      title: "멈춤 신호는 서버 안에서도 시작된다",
      subtitle: "6절 · PFC 원인",
      diagram: {
        nodes: [N("n0", "PCIe 겹침", "루프백+바깥", C[0], R[0], "warn"), N("n1", "NIC", "일시 정지", C[1], R[0], "accent"), N("n2", "ToR", "번짐", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**PCIe 겹침**이 **NIC**에 정지를 내게 한다",
      narration: "서버 안 PCIe 겹침 때문에 NIC가 일시 정지를 보내면 ToR로 번진다. 링크 그림에는 원인이 보이지 않는다.",
      mentions: ["PCIe 겹침", "NIC", "ToR"],
    },
    {
      label: "조용한 손실",
      title: "깜빡임과 설정 어긋남이 학습을 늦춘다",
      subtitle: "7절 · 기준선",
      diagram: {
        nodes: [N("n0", "깜빡임", "몇 초 끊김", C[0], R[0], "warn"), N("n1", "설정 변화", "재부팅 뒤", C[1], R[0], "warn"), N("n2", "기준선", "같아야 함", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n2" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n2", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**기준선**이 있어야 다른 하나를 찾는다",
      narration: "깜빡임은 링크가 몇 초 끊기는 일이고 설정 변화는 재부팅 뒤 값이 달라지는 일이다. 둘 다 같아야 할 값의 기준선과 비교해 찾는다.",
      mentions: ["깜빡임", "설정 변화", "기준선"],
    },
    {
      label: "점검 순서",
      title: "장비를 고치지 않는 수단부터 쓴다",
      subtitle: "8절 · 수십~수백 GPU",
      diagram: {
        nodes: [N("n0", "배선·배치", "첫 수단", C[0], R[0], "accent"), N("n1", "해시 분산", "남은 흐름", C[1], R[0]), N("n2", "계수 감시", "순서·깜빡임", C[0], R[1], "store")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**배선·배치**가 해시 분산보다 먼저다",
      narration: "배선·배치로 올라갈 일을 줄이고 남는 흐름은 해시 분산으로 나누며, 계수 감시로 어긋남을 잡는다.",
      mentions: ["배선·배치", "해시 분산", "계수 감시"],
    },
    {
      label: "확인 범위",
      title: "효과 수치는 당사자 자체 측정이다",
      subtitle: "9절 · 확인한 것",
      diagram: {
        nodes: [N("n0", "사례 수치", "자체 측정", C[0], R[0], "warn"), N("n1", "손 계산", "가정 값", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**사례 수치**와 **손 계산**은 근거가 다르다",
      narration: "사례 수치는 당사자 자체 측정이고 제3자 재현은 찾지 못했다. 3.85%와 1.5배는 가정에서 한 손 계산이다.",
      mentions: ["사례 수치", "손 계산"],
    },
  ],
};
