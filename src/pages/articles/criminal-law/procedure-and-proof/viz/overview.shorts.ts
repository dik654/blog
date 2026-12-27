// 본문 대응: #overview — 의심할 이유에서 벌할 수 있다는 결론까지의 거리.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const clue = { id: "clue", label: "출입 카드 등", role: "가상 증거", tone: "store", x: C[0], y: R[0] } as const;
const doubt = { id: "doubt", label: "H를 의심", role: "가장 유력", x: C[0], y: R[1] } as const;
const reply = { id: "reply", label: "H의 반론", role: "남이 썼다", tone: "warn", x: C[1], y: R[0] } as const;
const bar = { id: "bar", label: "증명 기준", role: "법이 정한 정도", tone: "accent", x: C[1], y: R[1] } as const;
const suspect = { from: "clue", to: "doubt" } as const;
const answer = { from: "reply", to: "bar" } as const;
const judge = { from: "doubt", to: "bar" } as const;

export const PROOF_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "pl-proof-top",
  tag: "의심과 증명",
  question: "의심되면 벌해도 될까?",
  scenes: [
    {
      label: "의심",
      title: "H가 가장 유력해 보인다",
      subtitle: "(가정) 카드 기록·영상·물건",
      diagram: { nodes: [clue, doubt], edges: [suspect], pulses: [{ ...suspect, kind: "request" }], highlight: ["doubt"] },
      takeaway: "**가상 증거**로 **H를 의심**할 수는 있다.",
      narration: "출입 카드 기록과 흐릿한 영상, 보관함의 물건은 모두 가상 증거다. 수사기관은 이를 보고 H를 의심할 수 있다.",
      mentions: ["가상 증거", "H를 의심", "출입 카드"],
    },
    {
      label: "반론",
      title: "다른 설명이 남아 있다",
      subtitle: "카드도 보관함도 남이 썼다면?",
      diagram: { nodes: [clue, doubt, reply], edges: [suspect], highlight: ["reply"] },
      takeaway: "**H의 반론**은 증거와 함께 놓고 살핀다.",
      narration: "H의 반론은 카드를 남이 썼고 보관함도 함께 쓴다는 것이다. 아직 어느 쪽이 맞는지 정해지지 않았다.",
      mentions: ["H의 반론", "남이 썼"],
    },
    {
      label: "문턱",
      title: "법이 요구하는 정도까지",
      subtitle: "제일 의심스러운지와 다른 물음",
      diagram: { nodes: [clue, doubt, reply, bar], edges: [suspect, judge, answer], pulses: [{ ...judge, kind: "request" }], highlight: ["bar"] },
      takeaway: "벌하려면 **증명 기준**을 따로 넘어야 한다.",
      narration: "재판은 허용되는 증거 전체가 증명 기준, 곧 법이 정한 정도에 닿는지 묻는다. 가장 유력하다는 말로는 끝나지 않는다.",
      mentions: ["증명 기준", "법이 정한 정도", "가장 유력"],
    },
  ],
};
