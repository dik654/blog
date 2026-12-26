// 본문 대응: domain-finetuning #diagnose
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const DIAGNOSE_SHORT: ShortExplainerSpec = {
  id: "domain-diagnose",
  tag: "2절 진단",
  question: "왜 틀렸는지 가르려면?",
  scenes: [
    {
      label: "넣기",
      title: "현재 문서만 넣어 본다",
      subtitle: "한 번에 하나",
      diagram: {
        nodes: [
          {"id": "f", "label": "오답 하나", "role": "같은 sample", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "현재 문서", "role": "사실 문제?", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "f", "to": "a"}],
        pulses: [{ "from": "f", "to": "a", "kind": "payload" as const }],
        highlight: ["a"],
      },
      takeaway: "**현재 문서**로 답이 고쳐지면 사실 문제다",
      narration: "오답 하나에 현재 문서만 넣어 본다. 답이 바로잡히면 weight가 아니라 사실이 빠졌던 것이다.",
      mentions: ["오답 하나", "현재 문서"],
    },
    {
      label: "지시",
      title: "출력 지시만 바꿔 본다",
      subtitle: "두 번째 반례",
      diagram: {
        nodes: [
          {"id": "f", "label": "오답 하나", "role": "같은 sample", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "현재 문서", "role": "사실 문제?", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "출력 지시", "role": "행동 문제?", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "f", "to": "a"}, {"from": "f", "to": "b"}],
        pulses: [{ "from": "f", "to": "b", "kind": "payload" as const }],
        highlight: ["b"],
      },
      takeaway: "**출력 지시**로 달라지면 행동 쪽이다",
      narration: "출력 지시만 바꿔 결과가 달라지는지 본다. JSON schema처럼 형식을 어기는 문제는 SFT 후보로 넘어간다.",
      mentions: ["출력 지시"],
    },
    {
      label: "제약",
      title: "실행 조건은 따로 잰다",
      subtitle: "지식 문제가 아님",
      diagram: {
        nodes: [
          {"id": "f", "label": "오답 하나", "role": "같은 sample", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "현재 문서", "role": "사실 문제?", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "출력 지시", "role": "행동 문제?", "x": 158, "y": 76, "tone": "base"},
          {"id": "c", "label": "runtime 제약", "role": "VRAM·지연", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "f", "to": "a"}, {"from": "f", "to": "b"}, {"from": "a", "to": "c"}],
        pulses: [{ "from": "a", "to": "c", "kind": "payload" as const }],
        highlight: ["c"],
      },
      takeaway: "**runtime 제약**은 지식 문제가 아니다",
      narration: "VRAM과 latency 같은 runtime 제약은 serving 설정과 update 범위를 따로 본다. 여러 문제가 겹치면 조합할 수 있다.",
      mentions: ["runtime 제약"],
    },
  ],
};
