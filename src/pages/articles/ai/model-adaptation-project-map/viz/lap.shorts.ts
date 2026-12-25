import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: lap(5절, 열두 걸음과 걸음마다 남는 파일). 여덟 상자는 열두 걸음을 파일이 남는 자리로 묶은 것이다.
 * 파일 이름은 가상 프로젝트(가상의 도서관 규정 도우미)의 것이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const EVAL = N("eval", "평가셋", "eval.jsonl", C[0], R[0], "store");
const BASE = N("base", "기준선", "baseline.json", C[1], R[0], "store");
const RAW = N("raw", "모은 자료", "raw/", C[1], R[1]);
const SPLIT = N("split", "분할", "train·dev·test", C[0], R[1]);
const CHAT = N("chat", "학습 형식", "chat.jsonl", C[0], R[2]);
const ADAPT = N("adapt", "어댑터", "adapter/", C[1], R[2], "accent");
const REPORT = N("report", "평가 결과", "report.md", C[1], R[3], "store");
const SHIP = N("ship", "내보내기", "merged/", C[0], R[3], "accent");

export const ADAPTATION_LAP_SHORT: ShortExplainerSpec = {
  id: "adaptation-lap-files",
  tag: "1장 · 한 바퀴",
  question: "프로젝트 한 바퀴를 돌면 어떤 파일이 어떤 순서로 남을까?",
  scenes: [
    {
      label: "평가셋",
      title: "맨 처음 남는 파일은 평가셋입니다",
      subtitle: "학습 자료보다 먼저 만듭니다",
      diagram: { nodes: [EVAL], marks: [{ x: 144, y: 80, text: "질문 · 정답 · 근거 조문", anchor: "middle", tone: "base" }, { x: 144, y: 108, text: "한 줄에 한 문항", anchor: "middle", tone: "muted" }], highlight: ["eval"] },
      takeaway: "**eval.jsonl**을 학습 자료보다 먼저 만듭니다",
      narration: "질문과 정답과 근거 조문이 한 줄에 들어 있는 평가셋 100문항이 첫 파일입니다. 이 파일이 있어야 이후 어느 걸음에서든 좋아졌는지 말할 수 있습니다.",
      mentions: ["평가셋", "eval.jsonl"],
    },
    {
      label: "기준선",
      title: "공개 모델을 그대로 풀게 한 점수가 기준선",
      subtitle: "프롬프트만 쓴 점수가 비교의 출발점입니다",
      diagram: {
        nodes: [EVAL, BASE],
        edges: [{ from: "eval", to: "base" }],
        pulses: [{ from: "eval", to: "base", kind: "payload" }],
        marks: [{ x: 144, y: 80, text: "프롬프트만 쓴 점수 54점", anchor: "middle", tone: "base" }],
        highlight: ["base"],
      },
      takeaway: "기준선은 **54점**(가정), 이 값을 넘어야 학습이 이긴 것입니다",
      narration: "수단을 쓰기 전에 모델 이름과 판과 프롬프트와 점수를 한 파일에 적어 둡니다. 나중에 학습한 모델이 이 점수를 못 넘으면 학습은 하지 않은 것과 같습니다.",
      mentions: ["기준선", "54점"],
    },
    {
      label: "자료",
      title: "모은 자료는 훈련·검증·시험으로 어떻게 가를까요?",
      subtitle: "평가셋과 겹치는 글은 이때 뺍니다",
      diagram: {
        nodes: [EVAL, BASE, RAW, SPLIT],
        edges: [{ from: "base", to: "raw", label: "수집" }, { from: "raw", to: "split", label: "분할" }],
        pulses: [{ from: "raw", to: "split", kind: "payload" }],
        highlight: ["raw", "split"],
      },
      takeaway: "시험 몫은 **학습에 들어가기 전**에 따로 뺍니다",
      narration: "모은 자료를 훈련, 검증, 시험으로 나누되 평가셋과 같은 문장이 훈련에 섞여 있으면 빼야 합니다. 이 분할을 학습 뒤로 미루면 점수가 부풀어 오릅니다.",
      mentions: ["모은 자료", "분할"],
    },
    {
      label: "학습",
      title: "형식을 맞춘 자료로 어댑터를 학습합니다",
      subtitle: "모델의 채팅 템플릿대로 파일 한 줄을 만듭니다",
      diagram: {
        nodes: [EVAL, BASE, RAW, SPLIT, CHAT, ADAPT],
        edges: [{ from: "split", to: "chat", label: "템플릿" }, { from: "chat", to: "adapt", label: "학습" }],
        pulses: [{ from: "chat", to: "adapt", kind: "payload" }],
        highlight: ["chat", "adapt"],
      },
      takeaway: "학습 파일은 **모델의 템플릿**을 따라야 합니다",
      narration: "분할한 자료를 모델이 기대하는 채팅 템플릿으로 바꾼 것이 학습 형식 파일이고, 이 파일로 어댑터를 학습하면 가중치 전체가 아니라 작은 변화량만 남습니다.",
      mentions: ["학습 형식", "어댑터"],
    },
    {
      label: "합격",
      title: "같은 평가셋으로 다시 재 보고 나서 내보내기",
      subtitle: "기준선보다 오르면 합쳐서 서빙합니다",
      diagram: {
        nodes: [EVAL, BASE, RAW, SPLIT, CHAT, ADAPT, REPORT, SHIP],
        edges: [{ from: "adapt", to: "report", label: "다시 재기" }, { from: "report", to: "ship", label: "합격" }],
        pulses: [{ from: "adapt", to: "report", kind: "payload" }],
        highlight: ["report", "ship"],
      },
      takeaway: "기준선과 **같은 평가셋**으로 잰 뒤에만 내보냅니다",
      narration: "어댑터를 같은 평가셋으로 다시 재서 평가 결과 파일을 남기고, 기준선보다 올랐을 때만 병합하거나 변환해 내보내기를 합니다. 파일 여덟 개가 한 바퀴가 남긴 흔적입니다.",
      mentions: ["평가 결과", "내보내기"],
    },
  ],
};
