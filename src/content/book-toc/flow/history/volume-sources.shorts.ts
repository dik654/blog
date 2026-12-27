import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1권 사료 읽기 · source-reading
const draw = recordPath([
  ["사료와 주장", "어림의 근거"],
], { path: ["역사", "사료 읽기"], origin: { x: 222, y: 25 } });

export const HISTORY_VOLUME_SOURCES_SHORT: ShortExplainerSpec = {
  id: "hist-v-sources",
  tag: "1권 사료 읽기",
  question: "병력 170만 명을 어느 정도로 정확하게 읽을까?",
  scenes: [
    {
      label: "출발",
      title: "페르시아 육군이 170만 명이었다는 기록",
      subtitle: "1권 사료 읽기",
      diagram: draw(0, "170만 명", ["페르시아 육군", "170만 명"], ["의문", "한 명씩 셌나"]),
      takeaway: "**170만 명**이라는 숫자를 남긴 사람이 무엇을 셌을까?",
      narration: "헤로도토스는 페르시아 육군을 170만 명이라고 적었다. 전해 들은 수인지, 사람마다 확인한 수인지 가리려면 숫자 앞뒤의 문장까지 읽어야 한다.",
      mentions: ["페르시아 육군", "170만 명"],
    },
    {
      label: "사료와 주장",
      title: "첫 무리가 서 있던 자리를 다음 무리가 채운다",
      subtitle: "1부 · 사료와 주장",
      diagram: draw(1, "채움의 횟수", ["처음 1만 명", "공간을 표시"], ["다음 무리", "같은 곳을 채움"]),
      takeaway: "**처음 1만 명**이 섰던 자리가 눈금이 됐다",
      narration: "기록에 따르면 처음 1만 명을 빽빽이 세워 공간을 표시한 뒤, 다음 무리가 같은 곳을 채웠다. 몇 번 채웠는지가 사람 수로 바뀐 셈이다.",
      mentions: ["처음 1만 명", "다음 무리", "공간을 표시"],
    },
    {
      label: "정리",
      title: "같은 넓이에 선 사람이 늘 같았을까",
      subtitle: "판단의 한계",
      diagram: draw(1, "무리마다 오차", ["같은 넓이", "채운 횟수"], ["다른 밀도", "인원 차이"]),
      takeaway: "**같은 넓이**에 섰어도 인원 차이가 날 수 있다",
      narration: "같은 넓이에 선 사람들도 무리마다 간격이 다르면 인원 차이가 난다. 사료에 적힌 방법을 알면 왜 170만 명을 한 사람 단위의 집계로 읽기 힘든지도 보인다.",
      mentions: ["같은 넓이", "인원 차이"],
    },
  ],
};
