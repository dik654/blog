// 절 머리 그림: overview, same-diagnosis-opposite-answers, inference-and-limits.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const ETH_OVERVIEW_HEAD: ShortExplainerSpec = {
  id: "eth-overview",
  tag: "첫 갈림길",
  question: "무엇을 사서 이을까?",
  scenes: [
    {
      label: "진단",
      title: "흐름이 적고 크면 해시가 치우친다",
      subtitle: "회사마다 비슷",
      diagram: {
        nodes: [N("n0", "큰 흐름", "적은 수", C[0], R[0]), N("n1", "해시", "한쪽으로", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**큰 흐름**은 **해시**로 고루 안 퍼진다",
      narration: "큰 흐름은 수가 적어 해시가 한쪽으로 치우친다.",
      mentions: ["큰 흐름", "해시"],
    },
    {
      label: "처방",
      title: "뿌리기와 허락받기로 갈린다",
      subtitle: "두 갈래",
      diagram: {
        nodes: [N("n0", "해시", "버림", C[1], R[0]), N("n1", "패킷 살포", "순서 문제", C[0], R[1], "accent"), N("n2", "허락받기", "안쪽 종속", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n0", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**패킷 살포**와 **허락받기**의 대가가 다르다",
      narration: "해시를 버리고 패킷 살포를 하면 순서가 문제이고, 허락받기는 스위치 안쪽이 한 칩 계열의 규약에 묶인다.",
      mentions: ["패킷 살포", "허락받기", "해시"],
    },
    {
      label: "읽는 법",
      title: "수치는 당사자가 잰 값이다",
      subtitle: "제3자 재현 없음",
      diagram: {
        nodes: [N("n0", "허락받기", "안쪽 종속", C[1], R[1]), N("n1", "수치", "당사자 측정", C[1], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**수치**는 조건이 달라 서로 못 견준다",
      narration: "허락받기 같은 처방의 수치는 모두 당사자 측정이며 제3자 재현은 찾지 못했다.",
      mentions: ["수치", "허락받기"],
    },
  ],
};

export const ETH_OPPOSITE_HEAD: ShortExplainerSpec = {
  id: "eth-opposite",
  tag: "반대 결론",
  question: "왜 정반대 답이 나올까?",
  scenes: [
    {
      label: "Meta",
      title: "DCQCN 없이 PFC만으로 운영",
      subtitle: "400G 망",
      diagram: {
        nodes: [N("n0", "Meta", "PFC만", C[0], R[0], "accent"), N("n1", "Oracle", "ECN+DCQCN", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Meta**와 **Oracle**은 정반대를 골랐다",
      narration: "Meta는 DCQCN 없이 PFC만으로, Oracle은 ECN 기반 DCQCN으로 운영한다.",
      mentions: ["Meta", "Oracle"],
    },
    {
      label: "Google",
      title: "Swift는 지연만으로 혼잡을 읽는다",
      subtitle: "스위치 안 고침",
      diagram: {
        nodes: [N("n0", "Swift", "지연만", C[0], R[1]), N("n1", "Oracle", "ECN+DCQCN", C[1], R[0])],
        edges: [{ from: "n1", to: "n0" }],
        pulses: [{ from: "n1", to: "n0", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Swift**는 스위치를 안 고치고 창을 정한다",
      narration: "Swift는 지연이 목표보다 크면 창을 줄인다. Oracle과 달리 ECN 없이 읽는다.",
      mentions: ["Swift", "Oracle"],
    },
    {
      label: "조건",
      title: "NIC·공유·작업 크기가 가른다",
      subtitle: "세 질문",
      diagram: {
        nodes: [N("n0", "Swift", "지연만", C[0], R[1]), N("n1", "세 질문", "조건 차이", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**세 질문**의 답이 다르면 처방도 다르다",
      narration: "NIC를 만들 수 있는지, 남의 작업이 섞이는지, 작업이 한 덩어리에 머무는지의 세 질문으로 Swift 같은 선택이 설명된다.",
      mentions: ["세 질문", "Swift"],
    },
  ],
};

export const ETH_LIMITS_HEAD: ShortExplainerSpec = {
  id: "eth-limits",
  tag: "추론과 한계",
  question: "추론에도 그대로 쓸까?",
  scenes: [
    {
      label: "언급",
      title: "추론 언급은 두 곳이다",
      subtitle: "AWS·Stellar",
      diagram: {
        nodes: [N("n0", "AWS 문서", "분리형 추론", C[0], R[0]), N("n1", "Stellar", "컨테이너", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**AWS 문서**와 **Stellar**는 성능을 재지 않았다",
      narration: "AWS 문서는 분리형 추론용 전송 라이브러리를 올렸고 Stellar는 설계 동기로 추론을 들었다.",
      mentions: ["AWS 문서", "Stellar"],
    },
    {
      label: "겹침",
      title: "섞인 망 조건은 추론과 닮았다",
      subtitle: "설계 조건",
      diagram: {
        nodes: [N("n0", "Stellar", "컨테이너", C[1], R[0]), N("n1", "Falcon·Swift", "섞인 망", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Falcon·Swift**는 공유 망을 전제한다",
      narration: "Falcon·Swift는 스토리지와 일반 서비스가 섞인 공유 망을 다뤄 Stellar처럼 추론과 조건이 겹친다. 다만 추론으로 잰 결과는 없다.",
      mentions: ["Falcon·Swift", "Stellar"],
    },
    {
      label: "미확인",
      title: "원문을 다시 못 연 것이 있다",
      subtitle: "Broadcom·Arista",
      diagram: {
        nodes: [N("n0", "Falcon·Swift", "섞인 망", C[1], R[1]), N("n1", "Broadcom", "조사 노트", C[0], R[0], "muted")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Broadcom** 페이지는 조사 노트를 따랐다",
      narration: "Falcon·Swift 원문은 열었지만 Broadcom과 Arista 페이지는 열리지 않아 앞선 조사 내용을 썼다.",
      mentions: ["Broadcom", "Falcon·Swift"],
    },
  ],
};
