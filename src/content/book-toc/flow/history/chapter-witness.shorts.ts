import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1장 증언을 읽는 법 · speeches-were-reconstructed → told-but-not-believed → the-writer-was-there
const draw = recordPath([
  ["연설과 사건", "다시 쓴 말"],
  ["전언과 믿음", "출처가 다른 셋"],
  ["목격한 범위", "저자의 자리"],
], { path: ["역사", "1권 사료 읽기", "증언을 읽는 법"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_WITNESS_SHORT: ShortExplainerSpec = {
  id: "hist-c-witness",
  tag: "1장 증언을 읽는 법",
  question: "같은 전쟁사의 문장을 모두 같은 무게로 읽을까?",
  scenes: [
    {
      label: "출발",
      title: "장군이 정말 이렇게 말했을까",
      subtitle: "1장 증언을 읽는 법",
      diagram: draw(0, "전쟁사 한 대목", ["연설문", "장군의 말"], ["서문", "기록 방법"]),
      takeaway: "**연설문**을 인용하기 전에 서문을 펼친다",
      narration: "전쟁사에 길게 실린 연설문을 보면 장군의 말을 그대로 들은 듯하다. 서문에는 저자가 어떤 말은 되살리고 어떤 사건은 대조했는지 적혀 있다.",
      mentions: ["연설문", "서문"],
    },
    {
      label: "연설과 사건",
      title: "저자는 말과 사건을 달리 적었다",
      subtitle: "1.1 · 연설과 사건",
      diagram: draw(1, "다시 쓴 말", ["연설", "기억에 한계"], ["사건", "증언을 대조"], "compare"),
      takeaway: "투키디데스는 **연설**을 다시 쓰고 사건은 대조했다",
      narration: "투키디데스는 연설을 한 마디씩 기억하기 어려워 그때 했을 법한 말을 원래 뜻에 가깝게 썼다고 밝혔다. 사건은 직접 본 일과 남에게 들은 증언까지 따져 적었다.",
      mentions: ["연설", "사건"],
    },
    {
      label: "전언과 믿음",
      title: "아르고스가 빠진 까닭은 셋이다",
      subtitle: "1.2 · 전언과 믿음",
      diagram: draw(2, "서로 다른 셋", ["아르고스", "연합 불참"], ["세 설명", "출처가 다름"]),
      takeaway: "**세 설명**을 전한 저자가 셋을 다 믿었다는 뜻일까?",
      narration: "헤로도토스는 아르고스가 연합에 참여하지 않은 이유를 세 갈래로 전한다. 세 설명마다 누구의 말인지 표시했지만 어느 쪽이 맞는다고 확정하지 않았다.",
      mentions: ["아르고스", "세 설명"],
    },
    {
      label: "목격한 범위",
      title: "전쟁 당사자가 본 자리도 달라졌다",
      subtitle: "1.3 · 목격한 범위",
      diagram: draw(3, "저자의 자리", ["요세푸스", "로마에 맞섬"], ["그 뒤", "현장에 있어야 함"]),
      takeaway: "**요세푸스**가 언제 어느 쪽에 있었는지 먼저 짚는다",
      narration: "요세푸스는 처음에는 로마에 맞서 싸웠고 그 뒤에는 원치 않아도 현장에 있어야 했다고 썼다. 직접 봤다는 말도 그때 어느 편에 있었는지 살피며 읽어야 한다.",
      mentions: ["요세푸스", "로마"],
    },
  ],
};
