// 본문 대응: #boundary — 금지, 증명, 형벌 목적의 순서와 다음 물음.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const law = { id: "law", label: "사전 법률", role: "금지를 정함", tone: "store", x: C[0], y: R[0] } as const;
const proof = { id: "proof", label: "유죄 증명", role: "행위·책임", x: C[1], y: R[0] } as const;
const aim = { id: "aim", label: "형벌의 목적", role: "종류와 정도", x: C[1], y: R[1] } as const;
const next = { id: "next", label: "증명의 문턱", role: "다음 글", tone: "accent", x: C[0], y: R[1] } as const;
const first = { from: "law", to: "proof" } as const;
const second = { from: "proof", to: "aim" } as const;

export const BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "pl-cp-end",
  tag: "남은 물음",
  question: "목적을 알면 유죄일까?",
  scenes: [
    {
      label: "증명",
      title: "금지 다음에 증명",
      subtitle: "공적 필요는 증거가 아니다",
      diagram: { nodes: [law, proof, { ...aim, tone: "muted" }], edges: [first], pulses: [{ ...first, kind: "request" }], highlight: ["proof"] },
      takeaway: "**사전 법률**이 있어도 **유죄 증명**은 따로다.",
      narration: "사전 법률이 금지를 정한 뒤, 절차의 유죄 증명이 H의 행위와 책임을 확인한다.",
      mentions: ["사전 법률", "유죄 증명"],
    },
    {
      label: "목적",
      title: "유죄 뒤의 형벌",
      subtitle: "억제 계산은 가설 하나",
      diagram: { nodes: [law, proof, aim], edges: [first, second], pulses: [{ ...second, kind: "request" }], highlight: ["aim"] },
      takeaway: "**형벌의 목적**은 유죄 뒤에 형을 이끈다.",
      narration: "유죄가 나온 뒤에야 형벌의 목적이 형의 종류와 정도를 이끈다. 억제 계산은 그 마지막 자리에서 정책 가설 하나를 검사할 뿐이다.",
      mentions: ["형벌의 목적"],
    },
    {
      label: "다음",
      title: "얼마나 확실해야 할까?",
      subtitle: "두 오류를 어떻게 다룰까",
      diagram: { nodes: [law, proof, aim, next], edges: [first, second], highlight: ["next"] },
      takeaway: "**증명의 문턱**은 두 오류를 어떻게 다룰지에 달렸다.",
      narration: "다음 글은 증명의 문턱을 묻는다. 무고한 사람을 벌하는 오류와 유죄인 사람을 놓치는 오류를 어떻게 다루느냐에 따라 달라진다.",
      mentions: ["증명의 문턱"],
    },
  ],
};
