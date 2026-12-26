import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #limits — 역설계와 현장 결정, 실제 설계와의 구분 */
export const LIMIT_FLOW: ShortExplainerSpec = {
  id: "b300-limits",
  tag: "B300 128 설계",
  question: "무엇이 아직 비었나?",
  scenes: [
    flowScene(
      { label: "역설계", title: "공개 기준에 가정을 얹었다", subtitle: "실제 견적이 아니다",
        takeaway: "16노드 계산은 **역설계**이지 견적이 아니다",
        narration: "이 16노드 계산은 공개 HGX 기준과 설명용 가정을 합친 역설계다.",
        mentions: ["역설계", "16노드 계산"] },
      [
        ["req", "요청 하나", "16노드 계산", 0, 0, "base"],
        ["rev", "역설계", "공개+가정", 1, 0, "accent"],
      ],
      ["req>rev"],
      ["rev"],
      "공개 자료로 다시 계산",
    ),
    flowScene(
      { label: "현장 결정", title: "제품·망·냉각의 선택", subtitle: "장비·망·냉각",
        takeaway: "**현장 결정**이 나야 다음이 열린다",
        narration: "DGX인지 OEM HGX인지, Ethernet인지 InfiniBand인지, 공랭인지 액랭인지가 현장 결정으로 남아 있다.",
        mentions: ["현장 결정"] },
      [
        ["req", "요청 하나", "16노드 계산", 0, 0, "base"],
        ["rev", "역설계", "공개+가정", 1, 0, "base"],
        ["pick", "현장 결정", "제품·망·냉각", 1, 1, "accent"],
      ],
      ["req>rev", "rev>pick"],
      ["pick"],
    ),
    flowScene(
      { label: "견적", title: "그제야 나오는 항목", subtitle: "번호·가격·납기",
        takeaway: "**견적 항목**은 확정 뒤에야 나온다",
        narration: "확정이 되면 부품 번호·가격·납기·지원 범위 같은 견적 항목이 나온다.",
        mentions: ["견적 항목"] },
      [
        ["req", "요청 하나", "16노드 계산", 0, 0, "base"],
        ["rev", "역설계", "공개+가정", 1, 0, "base"],
        ["pick", "현장 결정", "제품·망·냉각", 1, 1, "warn"],
        ["quote", "견적 항목", "번호·가격·납기", 0, 1, "accent"],
      ],
      ["req>rev", "rev>pick", "pick>quote"],
      ["quote"],
    ),
    flowScene(
      { label: "구분", title: "실제 설계와 검토안은 다르다", subtitle: "증거의 경계",
        takeaway: "**실제 설계**와 따로 만든 안을 섞지 않는다",
        narration: "실제 설계는 증거가 있는 범위까지만 말한다. 공개 자료로 따로 만든 안인 요구사항·BOM 검토안은 그것과 구분한다.",
        mentions: ["실제 설계", "따로 만든 안"] },
      [
        ["req", "요청 하나", "16노드 계산", 0, 0, "base"],
        ["rev", "역설계", "공개+가정", 1, 0, "base"],
        ["pick", "현장 결정", "제품·망·냉각", 1, 1, "warn"],
        ["quote", "견적 항목", "번호·가격·납기", 0, 1, "base"],
        ["own", "실제 설계", "증거가 있는 것", 0, 2, "accent"],
        ["redo", "따로 만든 안", "요구·BOM", 1, 2, "accent"],
      ],
      ["req>rev", "rev>pick", "pick>quote", "quote>own", "own>redo"],
      ["own", "redo"],
    ),
  ],
};
