// 장면 1 overview, 2 black-box, 3 small-case, 4 why-columns, 5 names-and-rules, 6 node-case, 7 limits
// 장 흐름 split-across-gpus의 "배치 고르기" 칸에서 갈라지는 글.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-arch-matrix",
  tag: "여러 GPU · 구조 표",
  question: "모델 구조가 장비를 정할까?",
  scenes: [
    {
      label: "갈림",
      title: "같은 8장인데 에이전트 수가 갈린다",
      subtitle: "1절 · 갈라짐",
      diagram: {
        nodes: [N("n0", "배치 고르기", "갈라짐", C[0], R[0], "muted"), N("n1", "Kimi K2.5", "약 1개", C[1], R[0], "warn"), N("n2", "Qwen3.6-35B", "136개", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "같은 서버라도 모델에 따라 128K 대화가 **1개**에서 **136개**까지 들어간다",
      narration: "배치 고르기 단계에서 GPU 8장에 128K 대화를 몇 개 올려 둘지 비교한다. 기본 설정에서 Kimi K2.5는 1개가 들어간다. Qwen3.6-35B-A3B는 한 장에 17개씩 총 136개가 들어간다.",
      mentions: ["배치 고르기", "Kimi K2.5", "Qwen3.6-35B"],
    },
    {
      label: "상자",
      title: "config와 GPU 사양이 다섯 숫자를 낸다",
      subtitle: "2절 · 입출력",
      diagram: {
        nodes: [N("n0", "config", "층·head", C[0], R[0]), N("n1", "GPU 사양", "86.4GB", C[1], R[0]), N("n2", "다섯 숫자", "출력", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "입력 둘에서 **다섯 숫자**가 나온다",
      narration: "config와 GPU 사양을 넣으면 가중치, 읽기, 기록, 나눔, 네트워크의 다섯 숫자가 나온다.",
      mentions: ["config", "GPU 사양", "다섯 숫자"],
    },
    {
      label: "한 행",
      title: "Kimi K2.5를 끝까지 계산한다",
      subtitle: "3절 · 128K",
      diagram: {
        nodes: [N("n0", "595.2GB", "가중치", C[0], R[0]), N("n1", "9.2GB", "에이전트 기록", C[1], R[0], "accent"), N("n2", "약 1개", "8장 복제", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**8장 복제** 때문에 **약 1개**다",
      narration: "가중치 595.2GB를 올리면 자리가 작고, 9.2GB 기록이 8장 복제라 약 1개가 들어간다.",
      mentions: ["595.2GB", "9.2GB", "약 1개"],
    },
    {
      label: "원인",
      title: "구조의 세 선택이 갈라놓는다",
      subtitle: "4절 · expert·head·층",
      diagram: {
        nodes: [N("n0", "expert 선택", "읽는 byte", C[0], R[0]), N("n1", "head 수", "기록·조각", C[1], R[0], "accent"), N("n2", "고정 state", "길이 둔감", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**head 수**가 기록 크기와 조각 수를 정한다",
      narration: "expert 선택은 읽는 byte를, head 수는 기록을, 고정 state는 길이 민감도를 정한다.",
      mentions: ["expert 선택", "head 수", "고정 state"],
    },
    {
      label: "규칙",
      title: "나누는 축은 head와 token이다",
      subtitle: "5절 · 통신 규칙",
      diagram: {
        nodes: [N("n0", "TP", "노드 안", C[0], R[0]), N("n1", "DCP", "token 축", C[1], R[0], "accent"), N("n2", "PP 경계", "노드 사이", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "노드 사이에는 **PP 경계**나 복제본만 둔다",
      narration: "TP와 DCP는 노드 안에 두고 노드 사이에는 PP 경계를 둔다.",
      mentions: ["TP", "DCP", "PP 경계"],
    },
    {
      label: "대입",
      title: "여섯 모델을 하나씩 놓고 128K 대화가 몇 개씩 들어갈지 계산한다",
      subtitle: "6절 · 배치",
      diagram: {
        nodes: [N("n0", "기본 배치", "K2.5 1개", C[0], R[0]), N("n1", "DCP8·FP8", "약 21개분", C[1], R[0], "accent"), N("n2", "2노드 PP", "약 171개분", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**2노드 PP**로 저장 공간이 늘어도 한 요청의 처리 속도까지 오르지는 않는다",
      narration: "K2.5는 기본 배치에서 긴 대화 1개가 들어간다. DCP8·FP8로 바꾸면 약 21개분, 여기에 2노드 PP를 적용하면 약 171개분의 공간이 생긴다. 요청 하나는 두 노드를 차례로 지난다.",
      mentions: ["기본 배치", "DCP8·FP8", "2노드 PP"],
    },
    {
      label: "경계",
      title: "표는 kernel과 속도를 보장하지 않는다",
      subtitle: "7절 · 한계",
      diagram: {
        nodes: [N("n0", "다섯 숫자", "들어가는가", C[0], R[0]), N("n1", "kernel 버그", "열림", C[1], R[0], "warn"), N("n2", "실측 속도", "초당 65~101개", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "들어가도 **실측 속도**는 따로 재야 한다",
      narration: "다섯 숫자로 용량이 맞는지 확인한 뒤에도 kernel 버그와 속도는 별도로 살펴야 한다. 이 예에서 단일 스트림의 실측 속도는 초당 65~101토큰이다.",
      mentions: ["다섯 숫자", "kernel 버그", "실측 속도"],
    },
  ],
};
