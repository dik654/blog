import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 4장 숫자의 의미 · institutions/media-attention-and-public-belief → institutions/how-to-read-a-country
const draw = choicePath([
  ["광고 효과", "노출과 구분"],
  ["수출의 몫", "부품값 제외"],
], { path: ["경제학", "3권 제도와 생활", "숫자의 의미"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_EVIDENCE_SHORT: ShortExplainerSpec = {
  id: "econ-c-evidence",
  tag: "4장 숫자의 의미",
  question: "크게 보이는 숫자에서 무엇을 다시 세어야 할까?",
  scenes: [
    {
      label: "출발",
      title: "반복해서 보이면 글 수도 많을까",
      subtitle: "4장 숫자의 의미 (가정)",
      diagram: draw(0, "게시물 100개", ["화면에 뽑힌 글", "10개"], ["반복 노출", "같은 글도 여러 번"]),
      takeaway: "같은 글을 다시 보면 **노출**은 늘어도 글 수는 그대로다",
      narration: "(가정) 게시물 100개 중 10개만 골라 반복 노출한다. 얼마나 자주 보였는지와 서로 다른 몇 사람이 봤는지는 따로 세야 한다.",
      mentions: ["게시물 100개", "반복 노출"],
    },
    {
      label: "광고 효과",
      title: "노출에서 구매까지 분모가 바뀐다",
      subtitle: "4.1 · 광고 효과 (가정)",
      diagram: draw(1, "광고 1000회", ["클릭 20번", "노출의 2%"], ["구매 2건", "클릭의 10%"]),
      takeaway: "광고를 **1000회** 보여 주고 클릭 20번과 구매 2건을 기록했다",
      narration: "(가정) 노출을 기준으로 클릭 비율은 2%이고 클릭을 기준으로 구매 비율은 10%다. 광고가 구매를 늘렸는지 알려면 비교 대상이 더 필요하다.",
      mentions: ["1000회", "구매 2건"],
    },
    {
      label: "수출의 몫",
      title: "나라가 팔아 받은 돈이 모두 남을까",
      subtitle: "4.2 · 수출의 몫 (가정)",
      diagram: draw(2, "같은 외화 단위", ["수출 100", "수입 부품 60"], ["국내 잔액", "40"]),
      takeaway: "국내에 남은 **40**을 누가 받았는지는 따로 봐야 한다",
      narration: "(가정) 한 나라의 생산 과정에서 수출 100을 기록했다. 수입 부품 60을 빼고 다른 중간재가 없다고 두면 국내 잔액은 40이다. 가계의 소득과 기업의 상환 능력은 따로 살핀다.",
      mentions: ["수출 100", "국내 잔액"],
    },
  ],
};
