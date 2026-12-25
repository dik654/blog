import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: choose(병합 대 얹어 두기) → merge → gguf → engines → verify → versions.
 * 사례: 근거 문단을 보고 답하는 문답 LoRA(가상). 크기는 본문 adapter-files 절의 견적(가정)이다.
 */
const BASE: ShortNode = { id: "base", label: "기반 모델", role: "16비트 가중치", x: C[0], y: R[0], tone: "base" };
const ADAPTER: ShortNode = { id: "adapter", label: "어댑터", role: "수십 MB", x: C[1], y: R[0], tone: "accent" };
const MERGED = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "merged", label: "한 모델", role: "병합한 16비트", x: C[0], y: R[1], tone });
const SMALL = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "small", label: "작은 파일", role: "GGUF 4비트대", x: C[0], y: R[2], tone });
const ENGINE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "engine", label: "서빙 엔진", role, x: C[1], y: R[1], tone });
const EVAL = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "eval", label: "평가셋", role: "같은 시험", x: C[1], y: R[2], tone });
const OLD: ShortNode = { id: "old", label: "이전 판", role: "그대로 보관", x: C[1], y: R[3], tone: "store" };

export const EXPORT_SHORT: ShortExplainerSpec = {
  id: "adapter-export",
  tag: "내보내기",
  question: "학습이 끝난 어댑터는 어떤 길로 서버에 올라가고, 어디서 다시 재야 할까?",
  scenes: [
    {
      label: "두 파일",
      title: "학습이 끝나면 기반 모델과 어댑터가 따로 남는다",
      subtitle: "어댑터는 수십 MB뿐이다",
      diagram: { nodes: [BASE, ADAPTER, EVAL("muted")], highlight: ["base", "adapter"] },
      takeaway: "**기반 모델**은 그대로이고 **어댑터**만 새 파일입니다",
      narration: "학습이 끝나면 기반 모델은 그대로 있고 새로 생긴 것은 어댑터 폴더 하나입니다. 이 둘을 서버에 어떻게 올리느냐가 이 글의 질문입니다.",
      mentions: ["기반 모델", "어댑터"],
    },
    {
      label: "병합",
      title: "첫 번째 길은 어댑터를 기반 가중치에 더해 한 모델로 만드는 것",
      subtitle: "되돌릴 수 없는 합치기",
      diagram: {
        nodes: [BASE, ADAPTER, MERGED()],
        edges: [{ from: "base", to: "merged", label: "더함" }, { from: "adapter", to: "merged", dashed: true }],
        pulses: [{ from: "base", to: "merged", kind: "payload" }],
        highlight: ["merged"],
      },
      takeaway: "**병합**하면 기반과 어댑터가 한 모델이 됩니다",
      narration: "기반 모델 가중치에 어댑터의 변화량을 더하면 모델이 한 벌만 남고, 평범한 모델처럼 다룰 수 있습니다. 대신 어댑터만 떼어 내거나 바꿔 끼우는 일은 못 합니다.",
      mentions: ["병합", "한 모델", "기반 모델", "어댑터"],
    },
    {
      label: "양자화",
      title: "한 모델을 GGUF로 바꾸고 4비트대로 줄이면 작은 파일이 된다",
      subtitle: "변환 한 번, 양자화 한 번",
      diagram: {
        nodes: [BASE, ADAPTER, MERGED("muted"), SMALL()],
        edges: [{ from: "base", to: "merged", dir: "none" }, { from: "adapter", to: "merged", dir: "none", dashed: true }, { from: "merged", to: "small", label: "변환·양자화" }],
        pulses: [{ from: "merged", to: "small", kind: "payload" }],
        highlight: ["small"],
      },
      takeaway: "**작은 파일**은 병합한 모델에서 만듭니다",
      narration: "병합한 모델에 변환·양자화를 거치면, 즉 GGUF 파일로 바꾸고 비트 수를 줄이면 작은 장비에 올릴 수 있는 크기가 됩니다. 이 줄이기에서 품질이 얼마나 빠졌는지는 나중에 잽니다.",
      mentions: ["작은 파일", "한 모델", "변환·양자화"],
    },
    {
      label: "얹어 두기",
      title: "두 번째 길은 기반 하나에 어댑터를 얹은 채로 서빙하는 것",
      subtitle: "요청이 어댑터 이름을 단다",
      diagram: {
        nodes: [BASE, ADAPTER, MERGED("muted"), SMALL("muted"), ENGINE("기반 + 어댑터")],
        edges: [{ from: "adapter", to: "engine", label: "적재" }, { from: "base", to: "engine", dashed: true }],
        pulses: [{ from: "adapter", to: "engine", kind: "payload" }],
        marks: [{ x: 222, y: 134, text: "요청의 모델 이름", tone: "accent", anchor: "middle" }],
        highlight: ["engine"],
      },
      takeaway: "**서빙 엔진**이 어댑터를 적재하고 이름으로 고릅니다",
      narration: "서빙 엔진에 기반 모델을 올리고 어댑터를 따로 적재해 두면, 요청의 모델 이름으로 어느 어댑터를 쓸지 고릅니다. 어댑터를 바꿔도 기반은 다시 올리지 않습니다.",
      mentions: ["서빙 엔진", "어댑터", "요청의 모델 이름"],
    },
    {
      label: "다시 재기",
      title: "두 길의 끝에서 같은 평가셋으로 다시 잰다",
      subtitle: "학습 직후 점수는 쓰지 않는다",
      diagram: {
        nodes: [MERGED("muted"), SMALL("muted"), ENGINE("기반 + 어댑터", "muted"), EVAL()],
        edges: [{ from: "small", to: "eval" }, { from: "engine", to: "eval" }],
        pulses: [{ from: "small", to: "eval", kind: "request" }, { from: "engine", to: "eval", kind: "request", delay: 0.5 }],
        highlight: ["eval"],
      },
      takeaway: "**평가셋**을 서빙하는 모양 그대로 다시 풉니다",
      narration: "작은 파일이든 어댑터를 얹은 서빙 엔진이든, 실제로 나갈 모양 그대로 같은 평가셋을 다시 풀어 점수를 냅니다. 학습 직후에 잰 점수는 이 모양에 대한 점수가 아닙니다.",
      mentions: ["평가셋", "작은 파일", "서빙 엔진"],
    },
    {
      label: "되돌리기",
      title: "합격선에 못 미치면 이전 판을 그대로 둔다",
      subtitle: "새 판은 옆에 올리고 이름을 따로 단다",
      diagram: {
        nodes: [SMALL("muted"), ENGINE("기반 + 어댑터", "muted"), EVAL("muted"), OLD],
        edges: [{ from: "eval", to: "old", label: "불합격" }],
        pulses: [{ from: "eval", to: "old", kind: "request" }],
        highlight: ["old"],
      },
      takeaway: "**이전 판**을 지우지 않아야 되돌릴 수 있습니다",
      narration: "평가셋으로 다시 잰 점수가 합격선 아래면 새 판은 내리고 이전 판이 계속 서빙합니다. 이전 판을 지우지 않고 이름에 판을 달아 두었다면 되돌리는 일은 이름 하나를 바꾸는 것입니다.",
      mentions: ["이전 판", "평가셋"],
    },
  ],
};
