import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: funnel(3절)의 건수 표. 숫자는 ../../grounded-qa-lora-walkthrough.tsx 머리 주석의 공유 숫자(모두 가정).
 * 조문 800 = 학습 법률 셋 600 + 시험에 통째로 뺀 법률 하나 200, 질문 600 × 3 = 1,800 → 1,350, 답 불가 +250, 최종 1,300 + 100.
 */
const LAWS = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "laws", label: "법률 4개", role, x: C[0], y: R[0], tone });
const TEST: ShortNode = { id: "test", label: "시험 법률", role: "통째로 뺀 200조", x: C[1], y: R[0], tone: "warn" };
const Q = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "q", label: "질문", role, x: C[0], y: R[1], tone });
const NOANS: ShortNode = { id: "noans", label: "답 불가", role: "근거 바꿔 +250", x: C[1], y: R[1], tone: "base" };
const DATA = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "data", label: "학습 자료", role, x: C[0], y: R[2], tone });
const LORA: ShortNode = { id: "lora", label: "LoRA 학습", role: "246스텝", x: C[0], y: R[3], tone: "accent" };
const JUDGE: ShortNode = { id: "judge", label: "합격 판정", role: "사람 시험 200", x: C[1], y: R[3], tone: "store" };

export const GROUNDED_QA_FUNNEL_SHORT: ShortExplainerSpec = {
  id: "grounded-qa-funnel",
  tag: "자료 1,300건에서 합격까지",
  question: "조문 800조는 어떤 길을 지나 학습 자료 1,300건이 될까?",
  scenes: [
    {
      label: "조문",
      title: "출발점은 조문 800조",
      subtitle: "공개 법령 모양의 가상 법률 넷",
      diagram: {
        nodes: [LAWS("조문 800조")],
        marks: [{ x: 144, y: 110, text: "공개 법령 모양의 가상 조문", anchor: "middle", tone: "muted" }, { x: 144, y: 150, text: "조 단위로 자른 조각", anchor: "middle", tone: "muted" }],
        highlight: ["laws"],
      },
      takeaway: "출발은 법률 4개, **800조**",
      narration: "법령 조각을 근거로 받아 그 안에서만 답하고 조문 번호를 밝히는 모델이 목표라서, 자료도 가상 법률 네 개의 조문 800조에서 출발합니다.",
      mentions: ["법률 4개"],
    },
    {
      label: "시험",
      title: "법률 하나는 통째로 시험 몫으로",
      subtitle: "조각을 무작위로 나누지 않습니다",
      diagram: {
        nodes: [LAWS("학습 600조", "base"), TEST],
        edges: [{ from: "laws", to: "test", label: "분리" }],
        pulses: [{ from: "laws", to: "test", kind: "payload" }],
        marks: [{ x: 144, y: 130, text: "조각 단위 무작위 분할은 금지", anchor: "middle", tone: "warn" }],
        highlight: ["test"],
      },
      takeaway: "법률 하나, **200조**는 시험에만 씁니다",
      narration: "법률 하나 200조는 학습에 한 번도 쓰지 않는 시험 법률로 분리합니다. 조각 단위로 무작위 분할하면 같은 법률의 이웃 조문이 양쪽에 섞여 점수가 부풀기 때문입니다.",
      mentions: ["시험 법률", "분리"],
    },
    {
      label: "질문",
      title: "조각마다 질문 셋, 그리고 왕복 검사",
      subtitle: "큰 모델이 질문을 쓰고 왕복 검색으로 거릅니다",
      diagram: {
        nodes: [LAWS("학습 600조", "base"), TEST, Q("1,800에서 1,350")],
        edges: [{ from: "laws", to: "test", dir: "none" }, { from: "laws", to: "q", label: "×3" }],
        pulses: [{ from: "laws", to: "q", kind: "request" }],
        highlight: ["q"],
      },
      takeaway: "질문 1,800건 중 **1,350건**이 왕복 검사를 지납니다",
      narration: "학습 조각 600개마다 질문을 셋씩 만들면 1,800건인데, 그 질문으로 다시 검색했을 때 원래 조각이 상위 셋에 없으면 버리니 1,350건이 남습니다.",
      mentions: ["질문"],
    },
    {
      label: "답 불가",
      title: "답할 수 없는 질문 250건 섞기",
      subtitle: "질문은 그대로, 근거만 다른 조각으로 바꿉니다",
      diagram: {
        nodes: [LAWS("학습 600조", "base"), TEST, Q("1,800에서 1,350"), NOANS],
        edges: [{ from: "laws", to: "test", dir: "none" }, { from: "laws", to: "q", label: "×3" }, { from: "q", to: "noans", label: "추가" }],
        pulses: [{ from: "q", to: "noans", kind: "payload" }],
        highlight: ["noans"],
      },
      takeaway: "정답 조각을 빼고 **250건**을 추가해 1,600건입니다",
      narration: "답 불가 질문 250건은 근거에서 정답 조각을 빼고 이웃 조문으로 채웁니다. 정답은 근거에 없다는 고정 문장이고, 1,350에 250을 더해 1,600건이 됩니다.",
      mentions: ["답 불가", "추가"],
    },
    {
      label: "학습 자료",
      title: "답을 쓰고, 기계와 사람이 검사",
      subtitle: "1,600건이 1,400건으로 줄어듭니다",
      diagram: {
        nodes: [LAWS("학습 600조", "base"), TEST, Q("1,800에서 1,350"), NOANS, DATA("1,300 + 100", "accent")],
        edges: [{ from: "laws", to: "test", dir: "none" }, { from: "laws", to: "q", label: "×3" }, { from: "q", to: "noans", label: "추가" }, { from: "q", to: "data", label: "검사" }],
        pulses: [{ from: "q", to: "data", kind: "payload" }],
        highlight: ["data"],
      },
      takeaway: "검사를 지나 학습 **1,300**건, 검증 100건이 남습니다",
      narration: "학습 자료는 큰 모델이 답을 쓰고 기계 검사, 중복 제거, 사람 표본 검수를 거치면 1,400건이 남습니다. 조 단위로 갈라 학습 1,300건과 검증 100건으로 나눕니다.",
      mentions: ["학습 자료", "검사"],
    },
    {
      label: "판정",
      title: "사람이 쓴 시험 200문항으로 판정",
      subtitle: "학습 뒤 기준선과 같은 시험으로 견줍니다",
      diagram: {
        nodes: [LAWS("학습 600조", "base"), TEST, Q("1,800에서 1,350"), NOANS, DATA("1,300 + 100"), LORA, JUDGE],
        edges: [{ from: "laws", to: "test", dir: "none" }, { from: "laws", to: "q", label: "×3" }, { from: "q", to: "noans", label: "추가" }, { from: "q", to: "data", label: "검사" }, { from: "data", to: "lora", label: "학습" }, { from: "lora", to: "judge", label: "채점" }],
        pulses: [{ from: "lora", to: "judge", kind: "payload" }],
        highlight: ["lora", "judge"],
      },
      takeaway: "지식은 검색이 넣고 학습은 **근거 안에서 답하는 버릇**을 넣습니다",
      narration: "학습 자료로 LoRA 학습을 246스텝 돌린 뒤, 사람이 직접 쓴 시험 200문항으로 합격 판정을 합니다. 지식은 검색이 넣고 학습은 근거 안에서 답하는 버릇을 넣습니다.",
      mentions: ["LoRA 학습", "합격 판정"],
    },
  ],
};
