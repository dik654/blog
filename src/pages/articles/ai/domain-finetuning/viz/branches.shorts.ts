// 본문 대응: domain-finetuning #branches
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const BRANCHES_SHORT: ShortExplainerSpec = {
  id: "domain-branch",
  tag: "6절 다음 글",
  question: "어느 글로 갈까?",
  scenes: [
    {
      label: "언어",
      title: "corpus가 weight를 바꾸는 법",
      subtitle: "continued",
      diagram: {
        nodes: [
          {"id": "m", "label": "적응 지도", "role": "이 글의 범위", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "언어 패턴", "role": "pretraining", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "m", "to": "a"}],
        pulses: [{ "from": "m", "to": "a", "kind": "payload" as const }],
        highlight: ["a"],
      },
      takeaway: "**언어 패턴**은 corpus 글에서 푼다",
      narration: "적응 지도에서 언어 패턴 문제는 corpus mixture가 weight와 forgetting을 어떻게 바꾸는지로 이어진다.",
      mentions: ["적응 지도", "언어 패턴"],
    },
    {
      label: "행동",
      title: "demonstration과 loss mask",
      subtitle: "task fine-tuning",
      diagram: {
        nodes: [
          {"id": "m", "label": "적응 지도", "role": "이 글의 범위", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "언어 패턴", "role": "pretraining", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "출력 행동", "role": "task 학습", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "m", "to": "a"}, {"from": "m", "to": "b"}],
        pulses: [{ "from": "m", "to": "b", "kind": "payload" as const }],
        highlight: ["b"],
      },
      takeaway: "**출력 행동**은 task fine-tuning이 연다",
      narration: "출력 행동은 demonstration과 loss mask가 어떻게 가르치는지를 다루는 글로 간다.",
      mentions: ["출력 행동"],
    },
    {
      label: "근거",
      title: "group·time·rights의 범위",
      subtitle: "데이터 경계",
      diagram: {
        nodes: [
          {"id": "m", "label": "적응 지도", "role": "이 글의 범위", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "언어 패턴", "role": "pretraining", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "출력 행동", "role": "task 학습", "x": 158, "y": 76, "tone": "base"},
          {"id": "c", "label": "근거 경계", "role": "데이터 관리", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "m", "to": "a"}, {"from": "m", "to": "b"}, {"from": "a", "to": "c"}],
        pulses: [{ "from": "a", "to": "c", "kind": "payload" as const }],
        highlight: ["c"],
      },
      takeaway: "**근거 경계**가 주장할 범위를 정한다",
      narration: "근거 경계에서는 group, time, rights가 주장할 수 있는 범위를 어떻게 제한하는지 본다.",
      mentions: ["근거 경계"],
    },
  ],
};
