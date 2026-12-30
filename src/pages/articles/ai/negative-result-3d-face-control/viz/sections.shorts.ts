import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #negative-gate — 입력에서 출력 쪽으로 가는 점검표. */
export const FACE_NEGATIVE_GATE: ShortExplainerSpec = {
  id: "face-gate",
  tag: "점검표",
  question: "어디서 끊겼나?",
  scenes: branchSteps([
    {
      label: "입력",
      title: "기준을 먼저 적고 메쉬부터 확인한다",
      subtitle: "법선·제어 신호",
      add: [["rule", "합격 기준", "실험 전", 0, 0], ["input", "메쉬·맵", "렌더에서", 1, 1]],
      link: [["rule", "input"]],
      focus: ["input"],
      takeaway: "**합격 기준**을 적고 **메쉬·맵**부터 본다",
      narration: "면 법선을 세고, 제어 신호는 렌더러에서 직접 꺼낸다.",
    },
    {
      label: "출력",
      title: "전달률과 시드 대조, 검출을 차례로 본다",
      subtitle: "앞 줄 통과 때만",
      add: [["out", "전달률", "시드와 비교", 0, 1], ["det", "검출률", "강도별", 0, 2]],
      link: [["input", "out"], ["out", "det"]],
      focus: ["out", "det"],
      takeaway: "**전달률**·**검출률**까지 통과해야 한다",
      narration: "η를 시드만 바꾼 대조와 견주고, 검출이 무너지는 구간은 뺀다.",
    },
    {
      label: "남김",
      title: "실패한 경로도 지우지 않는다",
      subtitle: "범위는 한 경로",
      add: [["keep", "실패 기록", "한 경로", 1, 2, "store"]],
      link: [["det", "keep"]],
      focus: ["keep"],
      takeaway: "**실패 기록**이 같은 라운드의 반복을 막는다",
      narration: "표는 한 경로의 결과다. 3D 형태 제어 전체의 가부가 아니다.",
    },
  ]),
};
