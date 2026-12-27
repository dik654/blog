import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 2권 주제와 전통 › 행동과 결과 › 예와 무위 · 도입 뒤 4.1 곡물 나누기 → 4.2 물길 다듬기
const diagram = claimDiagram([
  { label: "곡물 나누기", before: "곡물 100자루", after: "운영 몫 10자루" },
  { label: "물길 다듬기", before: "물 100단위", after: "뿌리에 60→85" },
], {
  path: ["2권 주제와 전통", "행동과 결과", "예와 무위"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_RITUAL_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-ritual",
  tag: "4장 예와 무위",
  question: "계획대로 하면 충분할까?",
  scenes: [
    {
      label: "첫 판단",
      title: "홍수 뒤 남은 곡물을 다 나눴다",
      subtitle: "(가정) 먹을 몫과 씨앗, 운영비",
      diagram: diagram(0, "공평하게 나눴다", [
        "홍수 뒤 곡물 100자루의 쓰임", "식량과 추가분", "50자루와 20자루", "씨앗과 운영 몫", "20자루와 10자루",
      ]),
      takeaway: "합계가 **100자루**여도 누가 먼저 자기 몫을 챙겼을까?",
      narration: "마을 회의에서 곡물 100자루의 쓰임새를 다 정했다. 운영 담당자가 자기 몫부터 떼어 둔 경우와 어려운 가구부터 불러 이야기를 들은 경우를 견줘 본다.",
      mentions: ["100자루"],
    },
    {
      label: "곡물 나누기",
      title: "담당자 몫부터 정한 회의라면",
      subtitle: "4.1 · 곡물 나누기 (가정)",
      diagram: diagram(1, "발언 순서도 본다", [
        "운영 몫 10자루가 같더라도", "담당자부터", "자기 몫 확보", "취약 가구부터", "의견 듣고 배분",
      ]),
      takeaway: "**10자루**를 정하기 전에 누구 말을 들었는지 살핀다.",
      narration: "운영 몫 10자루를 먼저 정했는지, 형편이 어려운 가구의 말을 먼저 들었는지에 따라 같은 배분의 의미도 달라진다. 유가의 예를 따른다고 할 때 형식에 가려진 실제 배분과 발언권까지 확인할 이유다.",
      mentions: ["10자루", "운영 몫"],
    },
    {
      label: "물길 다듬기",
      title: "물길을 보며 수문을 조절한다",
      subtitle: "4.2 · 물길 다듬기 (가정)",
      diagram: diagram(2, "물길에 맞춘다", [
        "물 100단위 중 뿌리에 닿은 양", "한꺼번에", "60단위", "40·30·30으로", "85단위",
      ]),
      takeaway: "수문을 조절하니 뿌리에 닿은 물이 **60에서 85**로 늘었다.",
      narration: "물 100단위를 한꺼번에 흘리면 60이 작물 뿌리에 닿는다. 처음에 40을 보내고 다음 두 번은 30씩 보내며 물길에 맞춰 수문을 조절하니 85가 닿았다. 도가의 무위가 방치를 뜻하는지 되묻게 된다.",
      mentions: ["60", "85"],
    },
  ],
};
