import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: QueryGeneration.tsx "1:N·N:1을 라벨 그래프로 보존"(LABEL_GRAPH_SHORT)과
 * Distillation.tsx "Teacher score cache"(TEACHER_CACHE_SHORT).
 * 숫자: positive 1개 + negative 15개 = 후보 16개(RETRIEVAL_NEGATIVE_COUNT=15). 나머지는 이름만 쓴다.
 */

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const LABEL_GRAPH_SHORT: ShortExplainerSpec = {
  id: "retrieval-label-graph",
  tag: "질의-문서 라벨 그래프",
  question: "1:1 라벨만 두면 무엇을 놓칠까?",
  scenes: [
    {
      label: "1:1",
      title: "질의 하나에 문서 하나를 붙입니다",
      subtitle: "기본 단위",
      diagram: {
        nodes: [N("q", "질의 A", "합성한 질문", C[0], R[0]), N("d1", "문서 1", "라벨된 positive", C[1], R[0], "store"), N("d2", "문서 2", "아직 라벨 없음", C[0], R[1], "muted")],
        edges: [{ from: "q", to: "d1" }],
        pulses: [{ from: "q", to: "d1", kind: "payload" }],
        highlight: ["d1"],
      },
      takeaway: "질의 하나에 **문서 1**이 positive입니다",
      narration: "합성한 질의 A에는 이 질의를 만든 문서 1이 positive로 붙습니다. 이것이 기본 단위입니다.",
      mentions: ["질의 A", "문서 1"],
    },
    {
      label: "누락",
      title: "라벨에 없는 관련 문서가 negative가 됩니다",
      subtitle: "1:1만 학습할 때",
      diagram: {
        nodes: [N("q", "질의 A", "합성한 질문", C[0], R[0], "muted"), N("d1", "문서 1", "라벨된 positive", C[1], R[0], "muted"), N("d2", "문서 2", "관련인데 라벨 없음", C[0], R[1], "warn")],
        edges: [{ from: "q", to: "d1" }, { from: "q", to: "d2", dashed: true, label: "negative?" }],
        highlight: ["d2"],
      },
      takeaway: "**문서 2**를 negative로 오인하기 쉽습니다",
      narration: "문서 2도 질의 A에 답하지만 라벨이 없으면 mining이 이를 negative로 골라 학습이 관련 문서를 밀어냅니다.",
      mentions: ["문서 2"],
    },
    {
      label: "1:N",
      title: "positive를 집합으로 보존합니다",
      subtitle: "하나의 질의, 여러 relevant 문서",
      diagram: {
        nodes: [N("q", "질의 A", "합성한 질문", C[0], R[0], "muted"), N("d1", "문서 1", "positive", C[1], R[0], "store"), N("d2", "문서 2", "positive 집합", C[0], R[1], "store")],
        edges: [{ from: "q", to: "d1" }, { from: "q", to: "d2" }],
        pulses: [{ from: "q", to: "d2", kind: "payload" }],
        highlight: ["d2"],
      },
      takeaway: "**문서 2**를 positive set에 남깁니다",
      narration: "한 질의에 relevant 문서가 여럿이면 하나만 남기지 않고 positive set으로 보존해 문서 2가 negative로 새지 않게 합니다.",
      mentions: ["문서 2"],
    },
    {
      label: "N:1",
      title: "한 문서에 여러 질의를 만듭니다",
      subtitle: "문서가 답하는 intent 여러 개",
      diagram: {
        nodes: [N("q", "질의 A", "사실형", C[0], R[0], "muted"), N("d1", "문서 1", "positive", C[1], R[0], "store"), N("d2", "문서 2", "positive 집합", C[0], R[1], "muted"), N("q2", "질의 B", "논평형", C[1], R[1], "accent")],
        edges: [{ from: "q", to: "d1" }, { from: "q", to: "d2" }, { from: "q2", to: "d1", label: "같은 문서" }],
        pulses: [{ from: "q2", to: "d1", kind: "payload" }],
        highlight: ["q2"],
      },
      takeaway: "**질의 B**도 **문서 1**을 가리킵니다",
      narration: "문서 1이 답할 수 있는 intent와 질의 style을 여러 개 만들면 서로 다른 질의 A와 질의 B가 같은 문서 1로 이어집니다.",
      mentions: ["질의 B", "문서 1"],
    },
    {
      label: "손실",
      title: "그래프를 보존해도 합치는 방식은 따로 고릅니다",
      subtitle: "positive가 많을수록 좋다고 일반화하지 않습니다",
      diagram: {
        nodes: [N("d2", "문서 2", "positive 집합", C[0], R[1], "muted"), N("d1", "문서 1", "positive", C[1], R[1], "muted"), N("loss", "손실 결합", "positive 합침", C[0], R[2], "accent"), N("sens", "objective", "민감도 다름", C[1], R[2], "warn")],
        edges: [{ from: "d2", to: "loss" }, { from: "d1", to: "sens", dir: "none", dashed: true }, { from: "loss", to: "sens", dir: "none" }],
        highlight: ["loss", "sens"],
      },
      takeaway: "**손실 결합** 방식은 **objective**마다 민감도가 다릅니다",
      narration: "positive를 loss에서 어떻게 합칠지는 별도 선택이고, 비교 연구도 objective에 따라 민감도가 다르다고 보고하므로 많을수록 좋다고 일반화하지 않습니다.",
      mentions: ["손실 결합", "objective"],
    },
  ],
};

export const TEACHER_CACHE_SHORT: ShortExplainerSpec = {
  id: "retrieval-teacher-cache",
  tag: "teacher score cache",
  question: "teacher 없이 student는 어떻게 teacher의 점수를 받을까?",
  scenes: [
    {
      label: "후보",
      title: "query마다 후보 16개를 준비합니다",
      subtitle: "positive 1개 + negative 15개",
      diagram: {
        nodes: [N("cand", "후보 16개", "pos 1 · neg 15", C[0], R[0], "store"), N("teacher", "teacher", "미리 계산", C[1], R[0]), N("order", "후보 순서", "고정해 둠", C[0], R[1], "muted")],
        edges: [{ from: "cand", to: "teacher", dir: "forward" }, { from: "cand", to: "order", dir: "none" }],
        pulses: [{ from: "cand", to: "teacher", kind: "payload" }],
        highlight: ["teacher"],
      },
      takeaway: "**후보 16개**를 **teacher**에게 먼저 보입니다",
      narration: "query마다 positive 하나와 negative 15개가 정해지면 후보 16개를 teacher에게 먼저 보여 줍니다.",
      mentions: ["후보 16개", "teacher"],
    },
    {
      label: "점수",
      title: "teacher가 후보마다 점수를 하나씩 냅니다",
      subtitle: "relevance score",
      diagram: {
        nodes: [N("cand", "후보 16개", "pos 1 · neg 15", C[0], R[0], "muted"), N("teacher", "teacher", "미리 계산", C[1], R[0]), N("tscore", "teacher 점수", "scalar 16개", C[1], R[1], "accent")],
        edges: [{ from: "cand", to: "teacher" }, { from: "teacher", to: "tscore" }],
        pulses: [{ from: "teacher", to: "tscore", kind: "payload" }],
        highlight: ["tscore"],
      },
      takeaway: "**teacher 점수**는 후보당 scalar 하나입니다",
      narration: "teacher는 후보마다 relevance 점수 하나를 내서 모두 16개의 scalar를 얻습니다.",
      mentions: ["teacher 점수"],
    },
    {
      label: "저장",
      title: "embedding 전체가 아니라 scalar만 저장합니다",
      subtitle: "query당 16개",
      diagram: {
        nodes: [N("cand", "후보 16개", "pos 1 · neg 15", C[0], R[0], "muted"), N("teacher", "teacher", "미리 계산", C[1], R[0], "muted"), N("tscore", "teacher 점수", "scalar 16개", C[1], R[1], "muted"), N("file", "학습 파일", "후보 순서대로", C[1], R[2], "store")],
        edges: [{ from: "cand", to: "teacher" }, { from: "teacher", to: "tscore" }, { from: "tscore", to: "file", label: "저장" }],
        pulses: [{ from: "tscore", to: "file", kind: "payload" }],
        highlight: ["file"],
      },
      takeaway: "**학습 파일**에는 scalar 16개만 남습니다",
      narration: "학습 파일에는 teacher embedding이 아니라 query당 scalar 16개만 후보 순서대로 저장합니다.",
      mentions: ["학습 파일"],
    },
    {
      label: "학습",
      title: "학습 중에는 teacher가 필요 없습니다",
      subtitle: "teacher forward와 VRAM이 사라집니다",
      diagram: {
        nodes: [N("cand", "후보 16개", "pos 1 · neg 15", C[0], R[0], "accent"), N("teacher", "teacher", "학습 중 없음", C[1], R[0], "muted"), N("sscore", "student 점수", "cosine 16개", C[0], R[1], "accent"), N("file", "학습 파일", "후보 순서대로", C[1], R[2], "store")],
        edges: [{ from: "cand", to: "sscore" }],
        pulses: [{ from: "cand", to: "sscore", kind: "payload" }],
        highlight: ["sscore"],
      },
      takeaway: "**student 점수**만 새로 계산합니다",
      narration: "student 학습 중에는 teacher forward와 teacher VRAM이 사라지고, student가 같은 후보 16개의 cosine 점수를 계산합니다.",
      mentions: ["student 점수", "teacher"],
    },
    {
      label: "손실",
      title: "두 점수를 같은 후보 위에서 맞춥니다",
      subtitle: "KL 손실",
      diagram: {
        nodes: [N("sscore", "student 점수", "cosine 16개", C[0], R[1], "muted"), N("file", "학습 파일", "후보 순서대로", C[1], R[1], "muted"), N("loss", "KL 손실", "같은 16개 위", C[0], R[2], "accent")],
        edges: [{ from: "sscore", to: "loss" }, { from: "file", to: "loss" }],
        pulses: [{ from: "sscore", to: "loss", kind: "payload" }, { from: "file", to: "loss", kind: "payload" }],
        highlight: ["loss"],
      },
      takeaway: "**KL 손실**이 두 분포를 같은 후보에서 비교합니다",
      narration: "student 점수와 학습 파일에서 읽은 점수를 같은 temperature의 분포로 바꿔 KL 손실로 맞춥니다. 후보 목록과 순서가 같아야 합니다.",
      mentions: ["KL 손실", "student 점수", "학습 파일"],
    },
  ],
};
