import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1부 사료와 주장 · witness → counts → inference
const draw = recordPath([
  ["증언을 읽는 법", "저자의 기억"],
  ["숫자의 출처", "추정과 규정"],
  ["추론의 한계", "공백과 이름"],
], { path: ["역사", "사료 읽기", "사료와 주장"], origin: { x: 222, y: 25 } });

export const HISTORY_PART_SOURCE_READING_SHORT: ShortExplainerSpec = {
  id: "hist-p-source-reading",
  tag: "1부 사료와 주장",
  question: "전쟁사와 비문에는 누구의 판단이 섞였을까?",
  scenes: [
    {
      label: "출발",
      title: "한 줄을 읽을 때 저자도 함께 본다",
      subtitle: "1부 사료와 주장",
      diagram: draw(0, "옛 기록", ["책에 실린 말", "장군의 연설"], ["돌에 새긴 말", "왕의 판결"], "compare"),
      takeaway: "**장군의 연설**과 왕의 판결은 어떻게 우리에게 왔을까?",
      narration: "전쟁사에서 장군의 연설을 읽고 돌에 새긴 왕의 판결을 읽는다. 누가 적었고 지금 남은 글을 누가 정리했는지 모르면 두 문장을 어디까지 믿을지 가리기 어렵다.",
      mentions: ["장군의 연설", "왕의 판결"],
    },
    {
      label: "증언을 읽는 법",
      title: "당시의 말이 어떻게 글이 됐을까",
      subtitle: "1장 · 증언을 읽는 법",
      diagram: draw(1, "기억에서 글로", ["저자가 들은 말", "기억의 한계"], ["다시 쓴 연설", "원래 뜻에 가깝게"]),
      takeaway: "**다시 쓴 연설**에서 실제 발언을 한 마디씩 복원할 수는 없다",
      narration: "투키디데스는 기억의 한계 때문에 당시 했을 법한 말을 원래 뜻에 가깝게 옮겼다고 밝혔다. 다시 쓴 연설과 저자가 일일이 대조한 사건을 나눠 읽는다.",
      mentions: ["기억의 한계", "다시 쓴 연설"],
    },
    {
      label: "숫자의 출처",
      title: "병력과 치료비를 같은 방법으로 셌을까",
      subtitle: "2장 · 숫자의 출처",
      diagram: draw(2, "수의 쓰임", ["170만 명", "공간을 채운 수"], ["은 1/6세켈", "치료에 줄 값"], "compare"),
      takeaway: "**170만 명**은 어림이고 은 1/6세켈은 정해 둔 액수다",
      narration: "헤로도토스의 육군 170만 명은 1만 명이 들어선 공간을 다시 채워 얻었다는 수다. 함무라비 법전이 정한 수의사 보수 은 1/6세켈은 실제로 지급했다는 증거까지 되지는 않는다.",
      mentions: ["170만 명", "은 1/6세켈"],
    },
    {
      label: "추론의 한계",
      title: "비문에서 지운 곳을 번호로 메웠다",
      subtitle: "3장 · 추론의 한계",
      diagram: draw(3, "후대의 판단", ["비문", "지워진 다섯 단"], ["편집한 판본", "65조 → 100조"]),
      takeaway: "**지워진 다섯 단**과 편집자가 붙인 번호를 나눠 읽는다",
      narration: "함무라비 비문에서 지워진 다섯 단을 보고 편집자는 65조 다음을 100조로 잡았다. 번호가 건너뛴 만큼 조항이 사라졌다고 단정하기 어려운 이유다.",
      mentions: ["지워진 다섯 단", "65조", "100조"],
    },
  ],
};
