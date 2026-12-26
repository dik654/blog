import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/region-agnostic-inference-routing의 절 머리 흐름 그림. 숫자는 해당 절 본문의 값만 쓴다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const EDGE = (role: string) => N("edge", "엣지", role, C[0], R[0]);
const MODEL = (role: string) => N("model", "모델 선택", role, C[0], R[1]);
const REGION = (role: string) => N("region", "리전·클러스터", role, C[0], R[2]);
const POD = (role: string) => N("pod", "파드·엔진", role, C[0], R[3], "accent");

/* 3절 six-choices */
export const REGION_SIX: ShortExplainerSpec = {
  id: "region-six",
  tag: "3절 여섯 단계",
  question: "단계마다 무엇을 정할까?",
  scenes: [
    {
      label: "신원",
      title: "엣지는 누구인지와 허용 범위만 정한다",
      subtitle: "GPU와는 무관",
      diagram: { nodes: [EDGE("키·정책"), N("req", "요청 하나", "들어옴", C[1], R[0]), N("tenant", "테넌트 정책", "요청에 붙임", C[1], R[2], "store")], edges: [{ from: "req", to: "edge" }], highlight: ["edge"] },
      takeaway: "**엣지**는 키와 정책을 확인한다",
      narration: "요청은 먼저 엣지를 지난다. 여기서는 키를 확인해 누구인지와 무엇이 허용되는지를 붙일 뿐 GPU는 보지 않는다.",
      mentions: ["엣지"],
    },
    {
      label: "스냅샷",
      title: "모델 이름표를 실제 스냅샷으로 푼다",
      subtitle: "지원 못 하는 후보를 뺀다",
      diagram: { nodes: [EDGE("키·정책"), MODEL("스냅샷 고름")], edges: [{ from: "edge", to: "model" }], pulses: [{ from: "edge", to: "model", kind: "request" }], highlight: ["model"] },
      takeaway: "**모델 선택**은 지역과 쌍으로 본다",
      narration: "모델 선택은 요청이 쓰는 기능을 지원하지 않는 스냅샷을 뺀다. 허용 지역에 떠 있지 않으면 고를 수 없으니 스냅샷만 따로 정하지 않는다.",
      mentions: ["모델 선택"],
      // 지역은 다음 장면에서 상자로 나온다.
    },
    {
      label: "리전",
      title: "리전과 클러스터가 후보를 더 자른다",
      subtitle: "표준은 아직 없음",
      diagram: { nodes: [EDGE("키·정책"), MODEL("스냅샷 고름"), REGION("후보 자름")], edges: [{ from: "model", to: "region" }], pulses: [{ from: "model", to: "region", kind: "request" }], highlight: ["region"] },
      takeaway: "**리전·클러스터** 연결은 직접 만든다",
      narration: "리전·클러스터 단계에서 상주 제약 같은 조건으로 후보를 자른다. 다른 클러스터의 풀을 가리키는 연결에는 아직 공개 표준이 없다.",
      mentions: ["리전·클러스터"],
    },
    {
      label: "파드",
      title: "마지막에 파드가 정해지고 토큰이 나온다",
      subtitle: "시간은 여기서 흐른다",
      diagram: { nodes: [EDGE("키·정책"), MODEL("스냅샷 고름"), REGION("후보 자름"), POD("큐·입력 읽기"), N("epp", "파드 선택기", "지표를 봄", C[1], R[3], "store")], edges: [{ from: "region", to: "pod" }, { from: "epp", to: "pod" }], pulses: [{ from: "region", to: "pod", kind: "request" }], highlight: ["pod", "epp"] },
      takeaway: "**파드 선택기**가 큐와 캐시를 보고 고른다",
      narration: "파드 선택기는 파드가 내보내는 큐 길이와 캐시 사용률을 보고 파드·엔진을 고른다. 앞 단계의 합보다 여기서 기다리는 시간이 훨씬 크게 흔들린다.",
      mentions: ["파드 선택기", "파드·엔진"],
    },
  ],
};

/* 6절 boundary */
export const REGION_BOUNDARY: ShortExplainerSpec = {
  id: "region-boundary",
  tag: "6절 정리",
  question: "라우팅이 줄일 몫은?",
  scenes: [
    {
      label: "고르기",
      title: "고르는 시간은 16ms다",
      subtitle: "설명용 가정",
      diagram: { nodes: [N("pick", "여섯 선택", "16ms", C[0], R[0], "accent"), N("a", "모델·리전", "후보 자름", C[0], R[2], "muted"), N("b", "게이트웨이 둘", "전달", C[1], R[2], "muted")], edges: [{ from: "pick", to: "a", dashed: true }] },
      takeaway: "**여섯 선택**의 몫은 16ms다",
      narration: "앞 절의 예시 값에서 여섯 선택에 쓴 시간은 16ms였다. 엣지와 모델·리전 선택, 게이트웨이 둘의 처리를 더한 값이며 모두 가정이다.",
      mentions: ["여섯 선택", "16ms", "모델·리전", "게이트웨이 둘"],
    },
    {
      label: "만들기",
      title: "나머지 220ms는 엔진 안에 있다",
      subtitle: "큐 대기와 입력 읽기",
      diagram: { nodes: [N("pick", "여섯 선택", "16ms", C[0], R[0]), N("eng", "엔진 안", "220ms", C[0], R[1], "accent")], edges: [{ from: "pick", to: "eng" }], pulses: [{ from: "pick", to: "eng", kind: "request" }], highlight: ["eng"] },
      takeaway: "라우팅은 **엔진 안**이 작은 곳을 고른다",
      narration: "큐 대기 40ms와 prefill 180ms를 합친 220ms가 엔진 안의 시간이다. 라우팅은 자기 시간을 줄이기보다 이 몫이 작은 곳을 골라야 한다.",
      mentions: ["엔진 안", "220ms"],
    },
    {
      label: "밖",
      title: "배치와 원장은 다른 글의 몫이다",
      subtitle: "이 글의 범위 밖",
      diagram: { nodes: [N("pick", "여섯 선택", "16ms", C[0], R[0]), N("eng", "엔진 안", "220ms", C[0], R[1]), N("place", "배치·원장", "범위 밖", C[1], R[0], "muted"), N("kv", "캐시 이동", "안 다룸", C[1], R[1], "warn")], edges: [{ from: "pick", to: "place", dashed: true }], highlight: ["place", "kv"] },
      takeaway: "리전 간 **캐시 이동**은 가정만 두었다",
      narration: "배치·원장 설계는 범위 밖이다. 리전 사이 캐시 이동은 이득보다 전송 비용이 크기 쉽다고 가정했을 뿐이라 자기 환경에서 비교해야 한다.",
      mentions: ["배치·원장", "캐시 이동"],
    },
  ],
};
