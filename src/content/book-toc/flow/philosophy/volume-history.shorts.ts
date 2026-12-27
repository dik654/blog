import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 3권 철학사 · 도입 뒤 1부 물음과 전승 → 2부 근대와 그 이후 → 3부 유럽의 논쟁
const diagram = claimDiagram([
  { label: "물음과 전승", before: "시장 소식 네 건", after: "시장 소식의 출처" },
  { label: "근대와 그 이후", before: "국가의 지도", after: "계절별 이용 기록" },
  { label: "유럽의 논쟁", before: "세 단어의 공지", after: "앞뒤 메시지 여섯" },
], {
  path: ["철학", "3권 철학사"],
  origin: { x: 66, y: 99 },
});

export const PHILOSOPHY_HISTORY_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-history",
  tag: "3권 철학사",
  question: "어떤 기록이 근거가 될까?",
  scenes: [
    {
      label: "첫 판단",
      title: "같은 소식을 여러 번 들었다",
      subtitle: "당사자의 말과 그것을 옮긴 기록",
      diagram: diagram(0, "기록이 늘었다", [
        "시장이 열렸다는 소식", "보이는 표지", "직접 확인", "상인의 말", "전해 들은 소식",
      ]),
      takeaway: "**기록**이 늘면 독립된 근거도 늘어날까?",
      narration: "하나의 시장 소식이 여러 기록에 등장한다고 해 보자. 기록마다 새로운 근거가 있는지 확인하려면 누구에게서 들었고 어떤 과정을 거쳐 남았는지 짚어야 한다.",
      mentions: ["기록"],
    },
    {
      label: "1부",
      title: "한 상인의 말을 여러 번 들었다면",
      subtitle: "1부 · 물음과 전승 (가정)",
      diagram: diagram(1, "출처부터 묻는다", [
        "시장 소식의 출처", "직접 본 표지", "오늘의 날짜?", "상인의 증언", "어디서 들었나?",
      ]),
      takeaway: "**시장 소식** 네 건이 같은 출처에서 왔을 수도 있다.",
      narration: "고전 인도에서 지식의 통로를 두고 벌어진 논쟁에 시장 소식 네 건을 대입해 본다. 같은 출처를 반복한다면 기록이 늘어도 독립된 증거가 네 배로 늘지는 않는다.",
      mentions: ["시장 소식", "출처"],
    },
    {
      label: "2부",
      title: "지도에는 땅이 비었다고 적혀 있다",
      subtitle: "2부 · 근대와 그 이후 (가정)",
      diagram: diagram(2, "빠진 말을 묻는다", [
        "같은 땅을 나타낸 두 지도", "국가의 지도", "빈 땅", "공동체 지도", "계절별 이용",
      ]),
      takeaway: "**계절별 이용 기록**을 더하니 보이지 않던 활동이 드러난다.",
      narration: "남긴 기록을 읽었다면 빠진 말도 찾아보자. 국가의 지도에 빈 땅이라 적힌 곳도 원주민 공동체의 계절별 이용 기록을 펼치면 경작과 채집을 쉬는 때가 따로 보인다.",
      mentions: ["계절별 이용 기록", "국가의 지도"],
    },
    {
      label: "3부",
      title: "18세기 말 유럽으로 돌아간다",
      subtitle: "3부 · 유럽의 논쟁 (가정)",
      diagram: diagram(3, "해석을 고친다", [
        "내일 회의 그대로", "첫 해석", "안건까지 유지", "다시 읽기", "시간만 유지?",
      ]),
      takeaway: "**앞뒤 메시지**를 보니 ‘그대로’는 시간만 가리킬 수 있다.",
      narration: "18세기 말로 돌아가 유럽의 자유와 해석 논쟁을 읽는다. ‘내일 회의 그대로’를 모든 안건까지 같다는 뜻으로 읽었다가 앞뒤 메시지 여섯 개를 보고 회의 시간만 유지한다는 뜻으로 해석하는 경우를 생각해 보자.",
      mentions: ["앞뒤 메시지", "해석"],
    },
  ],
};
