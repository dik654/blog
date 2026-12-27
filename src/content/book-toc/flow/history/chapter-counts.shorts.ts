import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 2장 숫자의 출처 · record-numbers/how-the-army-was-counted → record-numbers/what-the-total-cannot-tell → record-numbers/numbers-that-command
const draw = recordPath([
  ["세는 절차", "공간을 채움"],
  ["총계의 재료", "어림과 덧셈"],
  ["정해 둔 값", "치료의 대가"],
], { path: ["역사", "1권 사료 읽기", "숫자의 출처"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_COUNTS_SHORT: ShortExplainerSpec = {
  id: "hist-c-counts",
  tag: "2장 숫자의 출처",
  question: "옛 기록의 숫자는 모두 세어서 얻었을까?",
  scenes: [
    {
      label: "출발",
      title: "170만 명을 어떻게 셌을까",
      subtitle: "2장 숫자의 출처",
      diagram: draw(0, "병력 170만", ["육군 전체", "170만 명"], ["그다음 줄", "센 방법"], "compare"),
      takeaway: "**170만 명**이라는 수의 근거는 그다음 줄에 있다",
      narration: "헤로도토스가 페르시아 육군을 170만 명으로 적었다. 그다음 줄에는 사람들을 모아 한 공간을 채우고 비운 방법이 나온다.",
      mentions: ["170만 명", "그다음 줄"],
    },
    {
      label: "세는 절차",
      title: "1만 명이 섰던 자리를 다시 채운다",
      subtitle: "2.1 · 세는 절차",
      diagram: draw(1, "공간을 채움", ["첫 무리", "1만 명"], ["170만 명", "170번 분량"]),
      takeaway: "**1만 명**을 세운 뒤에는 같은 자리를 채워 가며 셌다",
      narration: "처음 1만 명이 빽빽이 선 자리에 담을 쌓았다. 170만 명이면 그 자리를 170번 채운 분량이다. 무리마다 얼마나 빽빽이 섰는지에 따라 오차가 쌓인다.",
      mentions: ["1만 명", "170번"],
    },
    {
      label: "총계의 재료",
      title: "끝자리가 자세해도 어림은 남는다",
      subtitle: "2.2 · 총계의 재료",
      diagram: draw(2, "추정도 포함", ["배 한 척", "인원 추정"], ["총계", "528만 3220"]),
      takeaway: "**총계**에는 배 한 척당 인원 같은 어림이 섞였다",
      narration: "헤로도토스가 적은 총계 528만 3220에는 배 한 척에 몇 명이 탔다고 쳤는지도 들어간다. 덧셈에서 생긴 끝자리만 보고 한 사람씩 셌다고 믿기는 어렵다.",
      mentions: ["총계", "528만 3220"],
    },
    {
      label: "정해 둔 값",
      title: "돌기둥에 새긴 액수는 무엇일까",
      subtitle: "2.3 · 정해 둔 값",
      diagram: draw(3, "지급 규정", ["소나 양 치료", "수의사 몫"], ["은 1/6세켈", "주라는 액수"]),
      takeaway: "**수의사 몫**을 정한 글만으로 실제 지급액은 모른다",
      narration: "함무라비 법전에서 소나 양을 고쳐 준 수의사 몫은 은 1/6세켈이다. 얼마를 주라는 규정이므로 실제로 건넨 돈은 거래 기록을 더 찾아야 안다.",
      mentions: ["수의사 몫", "은 1/6세켈"],
    },
  ],
};
