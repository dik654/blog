// 장면 1 overview, 장면 2 pcs-task, 장면 3 detector, 장면 4 presence-head, 장면 5 video-tracker, 장면 6 data-engine.
// 27장 비전 흐름(chapter-vision)의 "출력 좌표" 칸에서 갈라지는 곁가지 글이다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { chain } from "./branch-chain.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sam3",
  ...chain({
    tag: "개념 분할",
    question: "‘버스’를 다 찾으려면?",
    zoom: { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 173 } },
    branch: true,
    nodes: [["out", "출력 좌표", "본 흐름"], ["name", "‘버스’", "이름 입력"], ["score", "채점", "위치×존재"], ["cond", "조건 표현", "이름 섞기"], ["exist", "존재 토큰", "있나만"], ["track", "궤적 잇기", "같은 버스"], ["data", "라벨 공장", "400만 구"]],
    scenes: [
      { label: "곁가지", title: "출력 좌표 칸에서 ‘이름으로 분할’이 갈라진다", subtitle: "1절 · 자리 대신 이름", show: 3, on: ["name"], takeaway: "**‘버스’**라는 이름이 입력이 된다", narration: "27장 출력 좌표 칸에서 갈라지는 곁가지다. 점 대신 ‘버스’라는 이름을 넣어 모든 버스의 마스크를 받는다.", mentions: ["출력 좌표", "‘버스’"] },
      { label: "채점", title: "없는 것을 없다고 하는지도 잰다", subtitle: "2절 · 두 지표의 곱", show: 3, on: ["score"], takeaway: "**채점**은 위치와 존재의 곱이다", narration: "‘소방차’처럼 없는 이름에는 빈 결과가 정답이라, 채점이 위치와 존재를 곱한다.", mentions: ["채점"] },
      { label: "융합", title: "이름이 이미지 표현을 바꾼다", subtitle: "3절 · cross-attention", show: 4, on: ["cond"], takeaway: "**조건 표현** 위에서 질의가 후보를 뽑는다", narration: "이미지 토큰이 이름을 참조해 조건 표현이 되고 질의가 후보를 낸다.", mentions: ["조건 표현"] },
      { label: "분리", title: "있는지는 토큰 하나가 따로 맡는다", subtitle: "4절 · 확률의 곱", show: 5, on: ["exist"], takeaway: "**존재 토큰**이 있음·없음만 판단한다", narration: "존재 토큰의 확률을 질의 점수에 곱해 최종 점수를 만든다.", mentions: ["존재 토큰"] },
      { label: "영상", title: "프레임을 넘어 같은 버스를 잇는다", subtitle: "5절 · 검출과 추적", show: 6, on: ["track"], takeaway: "**궤적 잇기**로 정체성을 유지한다", narration: "새 검출과 기존 궤적을 겹쳐 보는 궤적 잇기로 같은 버스를 따라간다.", mentions: ["궤적 잇기"] },
      { label: "데이터", title: "라벨은 모델 검수자를 섞어 만든다", subtitle: "6절 · 순환 위험", show: 7, on: ["data"], takeaway: "**라벨 공장**이 규모를 만든다", narration: "400만 개 명사구의 라벨은 모델과 사람이 나눠 검수하는 라벨 공장에서 나온다.", mentions: ["라벨 공장"] },
    ],
  }),
};
