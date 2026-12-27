import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 2권 형벌과 분쟁 › 사건의 두 갈래 › 형벌과 증명 · 도입 뒤 1.1 형벌의 목적 → 1.2 증명의 기준
const diagram = civicDiagram("사건 한 건", [
  { label: "형벌의 목적", before: "H의 이익 8", after: "기대 제재 9" },
  { label: "증명의 기준", before: "출입 카드 기록", after: "증거와 남은 의심" },
], {
  path: ["2권 형벌과 분쟁", "사건의 두 갈래", "형벌과 증명"],
  origin: { x: 222, y: 25 },
});

export const LAW_PUNISHMENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-punishment",
  tag: "1장 형벌과 증명",
  question: "처벌의 효과와 유죄 판단은 어떻게 다를까?",
  scenes: [
    {
      label: "출발",
      title: "H가 생각한 이익과 부담",
      subtitle: "(가정) 형벌의 여러 목적 중 억제 효과",
      diagram: diagram(0, "임의의 효용 단위", [
        "효용 단위", "가져간 물건", "이익 8", "제재를 받으면", "부담 30",
      ]),
      takeaway: "H가 물건을 가져가면 **이익 8**을 얻는다고 하자.",
      narration: "H가 문 닫은 가게에서 경보기를 끄고 물건을 가져가려 한다. 이익 8과 실제 제재를 받을 때의 부담 30을 임의의 효용 단위로 둔다. 범행을 억제할 수 있을지 따지려면 끝내 제재를 받을 확률도 필요하다.",
      mentions: ["이익 8", "부담 30"],
    },
    {
      label: "형벌의 목적",
      title: "제재를 받을 확률이 30%라면",
      subtitle: "1.1 · 형벌의 목적 (가정)",
      diagram: diagram(1, "억제 효과를 본다", [
        "부담 30", "집행까지", "30%", "기대 제재", "30 × 0.3 = 9",
      ]),
      takeaway: "**부담 30**에 30%를 곱한 기대 제재 9가 이익 8보다 크다.",
      narration: "적발부터 신원 확인, 유죄 판단, 집행까지 각 단계의 조건부 확률을 50%, 80%, 75%, 100%로 두면 곱은 30%다. 부담 30에 이를 곱한 기대 제재 9는 억제 모형의 값이다. H의 유죄를 입증하지 않는다.",
      mentions: ["부담 30", "30%", "기대 제재 9"],
    },
    {
      label: "증명의 기준",
      title: "H의 카드로 들어온 사람",
      subtitle: "1.2 · 증명의 기준 (가정)",
      diagram: diagram(2, "누가 가져갔나", [
        "H의 반론", "카드 기록", "다른 사람이 씀", "보관함", "여럿이 씀",
      ]),
      takeaway: "**카드 기록**이 있어도 쓴 사람이 누구인지 따져야 한다.",
      narration: "영상에 얼굴이 흐릿하게 찍혔고 H가 쓰는 보관함에서 물건이 나왔다. H는 다른 사람이 카드를 썼고 보관함도 함께 쓴다고 한다. 카드 기록과 나머지 증거를 종합해 무엇이 증명되는지 따진다.",
      mentions: ["카드 기록", "보관함"],
    },
  ],
};
