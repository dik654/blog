// 장면 1 overview, 장면 2 spray-who-reorders, 장면 3 scheduled-fabric, 장면 4 same-diagnosis-opposite-answers,
// 장면 5 which-layer-open, 장면 6 inference-and-limits
// 장 흐름 between-servers의 "망 기초" 칸에서 갈라지는 글. 숫자는 본문의 가정 값과 당사자 측정값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-eth-cases",
  tag: "서버 사이 · 업체 사례",
  question: "회사들은 무엇을 바꿨나?",
  scenes: [
    {
      label: "출발",
      title: "서버 16대를 잇는 선택이 갈린다",
      subtitle: "1절 · 같은 진단",
      diagram: {
        nodes: [N("n0", "망 기초", "갈라짐", C[0], R[0], "muted"), N("n1", "서버 16대", "이더넷", C[1], R[0]), N("n2", "큰 흐름", "한쪽 쏠림", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**큰 흐름**이 해시로 쏠린다는 진단은 같다",
      narration: "망 기초에서 본 흐름을 따라 GPU 서버 16대를 이더넷으로 잇는다고 가정한다. 큰 흐름이 한쪽에 몰릴 때 각 회사가 스위치나 NIC, 전송 방식 중 무엇을 바꿨는지 비교한다.",
      mentions: ["망 기초", "서버 16대", "큰 흐름"],
    },
    {
      label: "살포",
      title: "패킷을 뿌리면 순서는 누가 맞출까",
      subtitle: "2절 · 위층·NIC·없애기",
      diagram: {
        nodes: [N("n0", "큰 흐름", "뿌림", C[0], R[0]), N("n1", "도착 순서", "뒤섞임", C[1], R[0], "warn"), N("n2", "맞추는 곳", "위층·NIC", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**맞추는 곳**은 응용을 고칠 수 있는지가 정한다",
      narration: "큰 흐름을 패킷으로 뿌리면 도착 순서가 섞여, 맞추는 곳이 위층이냐 NIC냐가 갈린다.",
      mentions: ["큰 흐름", "도착 순서", "맞추는 곳"],
    },
    {
      label: "스케줄",
      title: "보내기 전에 허락을 받는다",
      subtitle: "3절 · 스케줄드 패브릭",
      diagram: {
        nodes: [N("n0", "입구 스위치", "줄 세움", C[0], R[0]), N("n1", "크레딧", "허락", C[1], R[0], "accent"), N("n2", "출구 스위치", "재조립", C[1], R[1])],
        edges: [{ from: "n1", to: "n0" }, { from: "n0", to: "n2" }],
        pulses: [{ from: "n1", to: "n0", kind: "request" }, { from: "n0", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**크레딧**만큼 보내니 출구가 넘치지 않는다",
      narration: "입구 스위치가 크레딧을 받은 만큼만 보내고 출구 스위치가 순서를 맞춘다. NIC는 순서가 어긋난 패킷을 보지 않는다.",
      mentions: ["크레딧", "입구 스위치", "출구 스위치"],
    },
    {
      label: "반대 결론",
      title: "같은 진단에서 처방이 갈린다",
      subtitle: "4절 · 세 질문",
      diagram: {
        nodes: [N("n0", "큰 흐름", "같은 진단", C[0], R[0]), N("n1", "NIC 만들기", "첫째", C[1], R[0]), N("n2", "남의 작업", "섞이는가", C[0], R[1]), N("n3", "한 덩어리", "작업 크기", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }, { from: "n2", to: "n3" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n0", to: "n2", kind: "request" }, { from: "n2", to: "n3", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "**NIC 만들기**, **남의 작업**, **한 덩어리**가 가른다",
      narration: "큰 흐름의 진단은 같아도 NIC 만들기가 가능한지, 남의 작업이 섞이는지, 작업이 한 덩어리에 머무는지가 처방을 가른다.",
      mentions: ["큰 흐름", "NIC 만들기", "남의 작업", "한 덩어리"],
    },
    {
      label: "층",
      title: "어느 층이 열렸는지 물어야 한다",
      subtitle: "5절 · 이더넷 기반",
      diagram: {
        nodes: [N("n0", "스위치만", "범용", C[0], R[0]), N("n1", "전송까지", "표준", C[1], R[0]), N("n2", "바깥만", "이더넷", C[0], R[1], "warn"), N("n3", "네 질문", "층 확인", C[1], R[1], "accent")],
        edges: [{ from: "n2", to: "n3" }, { from: "n1", to: "n3" }],
        pulses: [{ from: "n2", to: "n3", kind: "request" }, { from: "n1", to: "n3", kind: "request" }],
        highlight: ["n3"],
      },
      takeaway: "**네 질문**으로 범용의 뜻을 가른다",
      narration: "스위치만 범용인 경우, 전송까지 표준인 경우, 바깥만 이더넷인 경우를 네 질문으로 구분한다.",
      mentions: ["스위치만", "전송까지", "바깥만", "네 질문"],
    },
    {
      label: "추론",
      title: "대부분 학습 망 사례다",
      subtitle: "6절 · 닿는 범위",
      diagram: {
        nodes: [N("n0", "학습 망", "대부분", C[0], R[0]), N("n1", "추론 언급", "두 곳", C[1], R[0], "warn"), N("n2", "성능 측정", "없음", C[1], R[1], "muted")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**추론 언급** 두 곳도 성능을 재지 않았다",
      narration: "사례 대부분은 학습 망이고 추론 언급은 두 곳뿐이며 둘 다 성능 측정이 아니다.",
      mentions: ["학습 망", "추론 언급", "성능 측정"],
    },
  ],
};
