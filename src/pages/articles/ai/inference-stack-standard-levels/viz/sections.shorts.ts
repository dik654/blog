import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/inference-stack-standard-levels의 절 머리 흐름 그림. 숫자는 해당 절 본문의 값만 쓴다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const Q = N("q", "표준인가?", "한 번 물음", C[0], R[0], "accent");

/* 2절 three-levels */
export const STACK_LEVELS: ShortExplainerSpec = {
  id: "stack-three",
  tag: "2절 세 수준",
  question: "무엇이 표준인가?",
  scenes: [
    {
      label: "자원",
      title: "아래층은 파드 집합을 선언하는 자원이다",
      subtitle: "스펙과 적합성 시험",
      diagram: { nodes: [Q, N("low", "자원 모양", "표준 있음", C[0], R[3], "store")], edges: [{ from: "q", to: "low" }], pulses: [{ from: "q", to: "low", kind: "request" }], highlight: ["low"] },
      takeaway: "**자원 모양**에는 스펙과 시험이 있다",
      narration: "표준이냐는 물음을 먼저 가장 아래에 던진다. 자원 모양은 파드 집합을 풀 하나로 선언하는 것이고, 공개 스펙과 적합성 시험이 있다.",
      mentions: ["자원 모양"],
    },
    {
      label: "구현체",
      title: "가운데층은 요청마다 파드를 고른다",
      subtitle: "큐·캐시·어댑터를 본다",
      diagram: { nodes: [Q, N("mid", "고르는 구현", "공통", C[0], R[2], "store"), N("low", "자원 모양", "표준 있음", C[0], R[3], "store")], edges: [{ from: "mid", to: "low" }], highlight: ["mid"] },
      takeaway: "**고르는 구현**도 여러 상품에서 공통이다",
      narration: "그 위에서 고르는 구현이 요청마다 돈다. 큐 깊이와 캐시 여유, 어댑터 위치를 보는 같은 구현체를 여러 관리형 상품이 감싸 쓴다.",
      mentions: ["고르는 구현"],
      // 어댑터 위치는 고르는 기준 이름이라 상자로 그리지 않는다(3장면의 어댑터는 다른 뜻).
      textOnly: ["어댑터"],
    },
    {
      label: "운영",
      title: "위층은 공급자마다 이름도 모양도 다르다",
      subtitle: "어댑터로 떼어 낸다",
      diagram: { nodes: [Q, N("top", "운영 선언", "공급자마다", C[0], R[1], "warn"), N("mid", "고르는 구현", "공통", C[0], R[2], "store"), N("low", "자원 모양", "표준 있음", C[0], R[3], "store"), N("ad", "어댑터", "따로 씀", C[1], R[1])], edges: [{ from: "top", to: "ad" }], pulses: [{ from: "top", to: "ad", kind: "payload" }], highlight: ["top", "ad"] },
      takeaway: "**운영 선언**만 **어댑터**로 떼어 둔다",
      narration: "무엇을 얼마나 띄울지 적는 운영 선언과 인증, 용량 확보는 옮겨지지 않는다. 이 부분만 공급자별 어댑터로 떼어 두면 아래 두 층은 그대로 간다.",
      mentions: ["운영 선언", "어댑터"],
    },
  ],
};

/* 5절 version-pinning */
export const STACK_PIN: ShortExplainerSpec = {
  id: "stack-pin",
  tag: "5절 버전 핀",
  question: "하나만 올려도 될까?",
  scenes: [
    {
      label: "조합",
      title: "릴리스는 함께 돌려 본 묶음을 검증한다",
      subtitle: "이 절의 가정",
      diagram: { nodes: [N("a", "구성 요소 A", "버전 1", C[0], R[0]), N("b", "구성 요소 B", "버전 1", C[1], R[0]), N("set", "검증 조합", "A1과 B1", C[0], R[1], "store")], edges: [{ from: "a", to: "set" }], highlight: ["set"] },
      takeaway: "확인된 것은 **검증 조합** 하나다",
      narration: "구성 요소 A와 구성 요소 B가 각각 버전 1일 때 함께 돌려 본 묶음이 검증 조합이다. 버전 번호는 설명을 위해 붙였다.",
      mentions: ["구성 요소 A", "구성 요소 B", "검증 조합"],
    },
    {
      label: "하나만",
      title: "A만 올리면 아무도 안 돌려 본 조합이 된다",
      subtitle: "각각은 안정 버전이어도",
      diagram: { nodes: [N("a", "구성 요소 A", "버전 2", C[0], R[0], "accent"), N("b", "구성 요소 B", "버전 1", C[1], R[0]), N("set", "검증 조합", "A1과 B1", C[0], R[1], "muted"), N("new", "A2와 B1", "검증 안 됨", C[0], R[2], "warn")], edges: [{ from: "set", to: "new", dashed: true }], highlight: ["new"] },
      takeaway: "**A2와 B1**은 검증된 적이 없다",
      narration: "구성 요소 A만 버전 2로 올리면 A2와 B1이 된다. 두 버전이 각각 안정판이어도 이 짝은 아무도 돌려 보지 않았을 수 있다.",
      mentions: ["구성 요소 A", "A2와 B1"],
    },
    {
      label: "승격",
      title: "상위 버전은 따로 검증한 뒤 승격한다",
      subtitle: "드라이버 하한도 확인",
      diagram: { nodes: [N("a", "구성 요소 A", "버전 2", C[0], R[0], "accent"), N("b", "구성 요소 B", "버전 1", C[1], R[0]), N("set", "검증 조합", "핀 유지", C[0], R[1], "store"), N("new", "A2와 B1", "따로 시험", C[0], R[2]), N("node", "노드 전체", "드라이버", C[1], R[2], "warn")], edges: [{ from: "new", to: "node" }], highlight: ["node"] },
      takeaway: "드라이버 요구가 바뀌면 **노드 전체**가 걸린다",
      narration: "운영은 검증 조합에 핀해 두고 A2와 B1은 따로 시험한다. 새 버전이 드라이버 하한을 올리면 스택 하나를 올리는 일이 노드 전체로 번진다.",
      mentions: ["검증 조합", "A2와 B1", "노드 전체"],
    },
  ],
};

/* 6절 boundary */
export const STACK_BOUNDARY: ShortExplainerSpec = {
  id: "stack-boundary",
  tag: "6절 표준의 끝",
  question: "어디까지 표준인가?",
  scenes: [
    {
      label: "안쪽",
      title: "풀 선언은 클러스터 하나 안의 자원이다",
      subtitle: "여기까지는 표준",
      diagram: { nodes: [N("gw", "게이트웨이", "요청을 받음", C[0], R[0]), N("a", "클러스터 A", "풀 있음", C[0], R[2], "store")], edges: [{ from: "gw", to: "a" }], pulses: [{ from: "gw", to: "a", kind: "request" }] },
      takeaway: "**클러스터 A** 안에서는 표준이 통한다",
      narration: "게이트웨이가 받은 요청이 클러스터 A의 풀로 간다. 풀 선언과 파드 선택은 이 클러스터 안에서 표준을 따른다.",
      mentions: ["게이트웨이", "클러스터 A"],
    },
    {
      label: "바깥",
      title: "다른 클러스터의 풀을 내보내는 표준은 없다",
      subtitle: "아직 직접 만드는 연결",
      diagram: { nodes: [N("gw", "게이트웨이", "요청을 받음", C[0], R[0]), N("a", "클러스터 A", "풀 있음", C[0], R[2], "store"), N("b", "클러스터 B", "풀 있음", C[1], R[2], "store"), N("link", "직접 연결", "자기 자산", C[1], R[0], "warn")], edges: [{ from: "gw", to: "a" }, { from: "gw", to: "link" }, { from: "link", to: "b", dashed: true }], pulses: [{ from: "link", to: "b", kind: "request" }], highlight: ["link", "b"] },
      takeaway: "**직접 연결**은 팀의 자산으로 남는다",
      narration: "클러스터 B의 풀까지 보내려면 게이트웨이에서 직접 연결을 만들어야 한다. 아래 두 층을 표준으로 맞춰도 이 몫은 줄지 않는다.",
      mentions: ["클러스터 B", "게이트웨이", "직접 연결"],
    },
    {
      label: "미확인",
      title: "엔진별 성숙도는 열어 본 자료에 없다",
      subtitle: "쓸 기능마다 확인",
      diagram: { nodes: [N("gw", "게이트웨이", "요청을 받음", C[0], R[0]), N("a", "클러스터 A", "풀 있음", C[0], R[2], "store"), N("b", "클러스터 B", "풀 있음", C[1], R[2], "store"), N("link", "직접 연결", "자기 자산", C[1], R[0], "warn"), N("gap", "확인 못함", "엔진별 기능", C[0], R[3], "warn")], edges: [{ from: "a", to: "gap", dashed: true }], highlight: ["gap"] },
      takeaway: "기능의 성숙도는 **확인 못함**으로 둔다",
      narration: "분리 배치나 캐시 전송이 엔진마다 같은 수준인지는 확인 못함이다. 클러스터 A에서 되던 기능이라도 릴리스 노트를 다시 본다.",
      mentions: ["확인 못함", "클러스터 A"],
    },
  ],
};
