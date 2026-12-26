import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #need — 결정과 미확정을 한 표에서 가르기 */
export const OPEN_ITEM_FLOW: ShortExplainerSpec = {
  id: "b300-open-items",
  tag: "B300 128 설계",
  question: "모르는 값은 어떻게?",
  scenes: [
    flowScene(
      { label: "한 행", title: "요구마다 값과 출처", subtitle: "요구사항표",
        takeaway: "**표의 한 행**은 값과 출처로 시작한다",
        narration: "요구사항표의 한 행은 먼저 값과 출처를 적는다. GPU 128개는 사업 조건으로 고정된 값이다.",
        mentions: ["표의 한 행", "GPU 128개"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["row", "표의 한 행", "값·출처", 1, 0, "accent"],
      ],
      ["req>row"],
      ["row"],
      "행마다 같은 칸을 둔다",
    ),
    flowScene(
      { label: "책임", title: "누가 언제 정했고 언제 바꾸나", subtitle: "행의 나머지 칸",
        takeaway: "**담당**과 변경 조건까지 있어야 근거가 된다",
        narration: "같은 행에 담당자와 결정일을 적는 담당 칸, 어떤 때 값을 바꿀지 적는 변경 조건 칸을 둔다.",
        mentions: ["담당", "변경 조건"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["row", "표의 한 행", "값·출처", 1, 0, "base"],
        ["who", "담당", "담당자·결정일", 1, 1, "accent"],
        ["when", "변경 조건", "언제 바꾸나", 0, 1, "accent"],
      ],
      ["req>row", "row>who", "who>when"],
      ["who", "when"],
    ),
    flowScene(
      { label: "미확정", title: "모르는 것은 모른다고 적는다", subtitle: "닫을 시험까지",
        takeaway: "**미확정**에는 닫을 시험을 붙인다",
        narration: "수량이 고정돼도 워크로드 근거는 미확정으로 남을 수 있다. 아는 척하지 않고 닫을 시험을 함께 적는다.",
        mentions: ["미확정", "닫을 시험"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["row", "표의 한 행", "값·출처", 1, 0, "base"],
        ["who", "담당", "담당자·결정일", 1, 1, "base"],
        ["when", "변경 조건", "언제 바꾸나", 0, 1, "base"],
        ["open", "미확정", "워크로드 근거", 0, 2, "accent"],
        ["close", "닫을 시험", "어느 시험?", 1, 2, "accent"],
      ],
      ["req>row", "row>who", "who>when", "when>open", "open>close"],
      ["open", "close"],
    ),
    flowScene(
      { label: "검토안", title: "당시 설계로 포장하지 않는다", subtitle: "공개 사양과 가정",
        takeaway: "다시 따져 본 것은 **검토안**이라고 밝힌다",
        narration: "이미 내려진 결정을 이 표로 다시 따진 것은 검토안이다. 당시에 그렇게 설계한 것처럼 말하지 않는다.",
        mentions: ["검토안"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["row", "표의 한 행", "값·출처", 1, 0, "base"],
        ["who", "담당", "담당자·결정일", 1, 1, "base"],
        ["when", "변경 조건", "언제 바꾸나", 0, 1, "base"],
        ["open", "미확정", "워크로드 근거", 0, 2, "warn"],
        ["close", "닫을 시험", "어느 시험?", 1, 2, "base"],
        ["alt", "검토안", "공개 사양+가정", 1, 3, "accent"],
      ],
      ["req>row", "row>who", "who>when", "when>open", "open>close", "close>alt"],
      ["alt"],
    ),
  ],
};
