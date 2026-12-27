// 절 머리 그림: elections/electoral-systems #plurality. 숫자는 본문의 44·41·15%와 아홉 석뿐이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const vote: ShortNode = { id: "vote", x: C[0], y: R[0], label: "세 정당", role: "44·41·15%", tone: "accent" };
const win: ShortNode = { id: "win", x: C[0], y: R[1], label: "1등만 의석", role: "9·0·0석" };
const gain: ShortNode = { id: "gain", x: C[1], y: R[1], label: "단독 과반", role: "가능성이 커짐" };
const move: ShortNode = { id: "move", x: C[1], y: R[2], label: "표 옮기기", role: "되는 후보 쪽" };
const local: ShortNode = { id: "local", x: C[0], y: R[2], label: "지역 정당", role: "1등이면 남음" };
const on = (node: ShortNode): ShortNode => ({ ...node, tone: "accent" });

export const PLURALITY_FLOW: ShortExplainerSpec = {
  id: "pl-es-plurality",
  tag: "1등만 뽑기",
  question: "어떤 표가 사라질까?",
  scenes: [
    {
      label: "남는 표",
      title: "44%를 얻은 정당이 아홉 석을 모두 가져간다",
      subtitle: "첫 그림의 예 (가정)",
      diagram: { nodes: [vote, on(win)], edges: [{ from: "vote", to: "win" }], pulses: [{ from: "vote", to: "win", kind: "request" }], highlight: ["win"] },
      takeaway: "**1등만 의석**을 받아 41%와 15%는 0석이다.",
      narration: "세 정당이 44·41·15%를 얻었다. 아홉 곳 모두에서 1등만 의석을 가져가면 결과는 9·0·0석이 되고, 41%와 15%의 표는 의석으로 이어지지 않는다.",
      mentions: ["1등만 의석", "9·0·0석"],
    },
    {
      label: "얻는 것",
      title: "대신 단독 과반이 생기기 쉬워진다",
      subtitle: "표를 빼는 이유",
      diagram: { nodes: [vote, win, on(gain)], edges: [{ from: "vote", to: "win" }, { from: "win", to: "gain" }], pulses: [{ from: "win", to: "gain", kind: "request" }], highlight: ["gain"] },
      takeaway: "**단독 과반**은 연립 협상과 거부권자를 줄인다.",
      narration: "한 정당이 득표율보다 많은 의석을 얻으면 단독 과반이 생길 가능성이 커진다. 협상 상대와 거부권자가 줄어 정부가 더 빨리 결정하도록 돕는다.",
      mentions: ["단독 과반"],
    },
    {
      label: "유권자",
      title: "규칙을 아는 유권자는 표를 옮길 수 있다",
      subtitle: "두 번째 효과",
      diagram: { nodes: [vote, win, gain, on(move)], edges: [{ from: "vote", to: "win" }, { from: "win", to: "gain" }, { from: "gain", to: "move" }], pulses: [{ from: "gain", to: "move", kind: "request" }], highlight: ["move"] },
      takeaway: "**표 옮기기**가 겹치면 정당 수가 주는 경향이 있다.",
      narration: "이길 가능성이 작은 후보에게 던진 표가 의석이 되지 않을 것 같으면 당선 가능성이 큰 후보 쪽으로 표 옮기기가 일어날 수 있다. 계산 규칙의 효과와 겹치면 정당 수가 줄어드는 경향이 나타난다.",
      mentions: ["표 옮기기"],
    },
    {
      label: "한계",
      title: "지지가 한 지역에 몰린 정당은 살아남는다",
      subtitle: "경향이지 법칙은 아니다",
      diagram: { nodes: [vote, win, gain, move, on(local)], edges: [{ from: "vote", to: "win" }, { from: "win", to: "gain" }, { from: "gain", to: "move" }, { from: "move", to: "local", dashed: true }], pulses: [{ from: "move", to: "local", kind: "request" }], highlight: ["local"] },
      takeaway: "**지역 정당**은 전국 득표가 작아도 남을 수 있다.",
      narration: "지지가 특정 지역에 몰린 지역 정당은 전국 득표가 작아도 그 지역에서 계속 1등을 하므로 사라지지 않는다. 표가 어디에 몰렸는지가 결과를 바꾼다.",
      mentions: ["지역 정당"],
    },
  ],
};
