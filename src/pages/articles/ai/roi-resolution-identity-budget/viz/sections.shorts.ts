import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #resolution-gate — 편집 전 네 가지 확인과 근거의 범위. */
export const ROI_GATE: ShortExplainerSpec = {
  id: "roi-gate",
  tag: "편집 전 점검",
  question: "무엇부터 확인하나?",
  scenes: branchSteps([
    {
      label: "토큰",
      title: "대상이 토큰을 충분히 받는지 본다",
      subtitle: "첫째",
      add: [["size", "대상 픽셀", "먼저 확인", 0, 0], ["tok", "토큰", "충분한가", 1, 1]],
      link: [["size", "tok"]],
      focus: ["tok"],
      takeaway: "**대상 픽셀**이 토큰 수를 정한다",
      narration: "대상 픽셀 수부터 보고 토큰이 충분한지 판단한다.",
    },
    {
      label: "구간",
      title: "노이즈 구간과 픽셀 예산 안인지 본다",
      subtitle: "둘째와 셋째",
      add: [["noise", "노이즈 구간", "모델별", 1, 2], ["budget", "픽셀 예산", "크롭 크기", 0, 2]],
      link: [["tok", "noise"], ["noise", "budget"]],
      focus: ["budget"],
      takeaway: "**노이즈 구간**과 **픽셀 예산**은 재서 안다",
      narration: "노이즈 구간은 내 모델에서 재고 픽셀 예산은 문서나 코드에서 확인한다.",
    },
    {
      label: "마스크",
      title: "마스크가 동작에 맞는 크기인지 본다",
      subtitle: "넷째와 근거 범위",
      add: [["mask", "마스크 크기", "동작별", 0, 3]],
      link: [["budget", "mask"]],
      focus: ["mask"],
      takeaway: "**마스크 크기**까지 보되 기준값은 직접 잰다",
      narration: "마스크 크기까지 확인한다. 항목별 기준값은 이 글에 없고 논문은 초록만 읽었다.",
    },
  ]),
};
