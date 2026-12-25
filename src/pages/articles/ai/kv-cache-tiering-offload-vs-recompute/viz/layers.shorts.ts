import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: connector(층별로 불러오면 질문 부분의 계산이 가려진다). 숫자는 ../../kv-cache-tiering-offload-vs-recompute.tsx 머리 주석의 공유 숫자:
 * 32층, 층마다 32 MiB = 1.34 ms(합 43 ms), 질문 512 token의 층당 계산 0.64 ms(합 20.5 ms), 통째로 63.5 ms 대 층별 43.5 ms. 이상적 겹침을 가정한 설명용 값이다.
 */
export const KV_LAYER_OVERLAP_SHORT: ShortExplainerSpec = {
  id: "kv-layer-overlap",
  tag: "KV 계층 · 연결부",
  question: "앞부분을 올리면서 질문 부분의 계산을 어떻게 가릴까?",
  scenes: [
    {
      label: "통째로",
      title: "다 올린 뒤에 계산을 시작하면 63.5 ms입니다",
      subtitle: "복사 43 ms 다음에 계산 20.5 ms",
      diagram: {
        nodes: [row("copy", "복사 선로", "32층을 모두 올림: 43 ms", 0, "accent"), row("calc", "질문 계산", "복사가 끝난 뒤: 20.5 ms", 1), row("sum", "합계", "43 + 20.5 = 63.5 ms", 2, "warn")],
        edges: [{ from: "copy", to: "calc" }, { from: "calc", to: "sum", dir: "none" }],
        pulses: [{ from: "copy", to: "calc", kind: "request" }],
        highlight: ["sum"],
      },
      takeaway: "두 시간이 **더해져** 63.5 ms가 됩니다",
      narration: "층 32개를 모두 올린 뒤에 질문 512 token을 계산하면 복사 선로 43 ms와 질문 계산 20.5 ms가 이어져 합계가 63.5 ms입니다.",
      mentions: ["복사 선로", "질문 계산", "합계"],
    },
    {
      label: "층 1",
      title: "층 하나를 올리는 데는 1.34 ms입니다",
      subtitle: "층마다 앞부분 KV 32 MiB",
      diagram: {
        nodes: [row("copy", "복사 선로", "층 1 올림: 1.34 ms", 0, "accent"), row("calc", "질문 계산", "아직 기다림", 1, "muted"), row("sum", "합계", "0 ms 지남", 2, "muted")],
        edges: [{ from: "copy", to: "calc", dashed: true }],
        pulses: [{ from: "copy", to: "calc", kind: "payload" }],
        highlight: ["copy"],
      },
      takeaway: "층 1이 올라오면 **그 층의 계산**을 시작할 수 있습니다",
      narration: "복사 선로가 층 1의 앞부분 KV를 1.34 ms에 올리면 질문 계산은 32층이 다 올라오기를 기다리지 않고 층 1부터 시작할 수 있습니다.",
      mentions: ["복사 선로", "질문 계산"],
    },
    {
      label: "겹침",
      title: "층 2를 올리는 동안 층 1을 계산합니다",
      subtitle: "계산 0.64 ms가 복사 1.34 ms 안에 숨습니다",
      diagram: {
        nodes: [row("copy", "복사 선로", "층 2 올림: 1.34 ms", 0, "accent"), row("calc", "질문 계산", "층 1 계산: 0.64 ms", 1, "accent"), row("sum", "합계", "복사만 흐름", 2, "muted")],
        edges: [{ from: "copy", to: "calc", dir: "none" }],
        pulses: [{ from: "copy", to: "calc", kind: "payload" }],
        highlight: ["calc"],
      },
      takeaway: "**질문 계산**이 복사 뒤에 숨습니다",
      narration: "복사 선로가 층 2를 올리는 1.34 ms 동안 질문 계산은 층 1을 0.64 ms에 끝냅니다. 복사가 계산보다 느려 합계에는 복사 시간만 남습니다.",
      mentions: ["복사 선로", "질문 계산", "합계"],
    },
    {
      label: "끝까지",
      title: "복사는 쉬지 않고 층 32까지 갑니다",
      subtitle: "32층 × 1.34 ms ≈ 43 ms",
      diagram: {
        nodes: [row("copy", "복사 선로", "층 32까지 쉬지 않음: 43 ms", 0, "accent"), row("calc", "질문 계산", "한 층씩 뒤따름", 1), row("sum", "합계", "복사가 정함: 43 ms", 2)],
        edges: [{ from: "copy", to: "calc", dir: "none" }, { from: "calc", to: "sum", dir: "none" }],
        highlight: ["sum"],
      },
      takeaway: "복사 43 ms가 **합계**를 정합니다",
      narration: "복사 선로가 32층을 쉬지 않고 올리면 43 ms이고 질문 계산은 한 층씩 뒤따라가므로, 합계는 복사 시간이 정합니다.",
      mentions: ["복사 선로", "합계"],
    },
    {
      label: "마지막",
      title: "마지막 층의 계산 0.64 ms만 뒤에 붙습니다",
      subtitle: "32 × 1.34 + 0.64 ≈ 43.5 ms",
      diagram: {
        nodes: [row("copy", "복사 선로", "43 ms에 끝남", 0), row("calc", "질문 계산", "층 32 계산: 0.64 ms", 1, "accent"), row("sum", "합계", "43 + 0.64 ≈ 43.5 ms", 2, "accent")],
        edges: [{ from: "copy", to: "calc" }, { from: "calc", to: "sum", dir: "none" }],
        pulses: [{ from: "copy", to: "calc", kind: "request" }],
        highlight: ["sum"],
      },
      takeaway: "63.5 ms가 **43.5 ms**로 줄어듭니다",
      narration: "복사가 끝난 뒤 남는 것은 마지막 층의 질문 계산 0.64 ms뿐이라 합계는 43.5 ms이고, 질문 계산 20 ms가 복사 뒤로 가려졌습니다.",
      mentions: ["질문 계산", "합계"],
    },
  ],
};
