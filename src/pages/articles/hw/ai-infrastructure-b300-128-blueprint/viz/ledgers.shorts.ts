import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #black-box — 입력에서 여섯 설계 원장으로 */
export const LEDGER_FLOW: ShortExplainerSpec = {
  id: "b300-ledgers",
  tag: "B300 128 설계",
  question: "숫자는 어디로 가나?",
  scenes: [
    flowScene(
      { label: "입력", title: "목표가 숫자로 들어온다", subtitle: "모델·기한·사용자",
        takeaway: "목표 숫자가 먼저 **연산 노드**를 정한다",
        narration: "입력은 모델과 데이터, 목표 완료 시간, 사용자 수, 가용성, 예산, 확장 시점이다. 이 목표 숫자를 받아 첫 원장인 연산 노드를 적는다.",
        mentions: ["연산 노드", "목표 숫자"] },
      [
        ["req", "요청 하나", "목표 숫자", 0, 0, "base"],
        ["cpu", "연산 노드", "GPU 서버", 1, 0, "accent"],
      ],
      ["req>cpu"],
      ["cpu"],
      "첫 원장부터 적는다",
    ),
    flowScene(
      { label: "통신", title: "노드 사이와 데이터가 뒤따른다", subtitle: "통신과 저장",
        takeaway: "**노드 통신**과 데이터 이동이 따로 적힌다",
        narration: "노드를 여러 대 쓰면 노드 통신 원장이 생기고, 학습 데이터와 checkpoint를 옮기는 데이터 이동 원장이 저장 처리량을 정한다.",
        mentions: ["노드 통신", "데이터 이동"] },
      [
        ["req", "요청 하나", "목표 숫자", 0, 0, "base"],
        ["cpu", "연산 노드", "GPU 서버", 1, 0, "base"],
        ["net", "노드 통신", "집단 통신", 1, 1, "accent"],
        ["data", "데이터 이동", "저장 처리량", 0, 1, "accent"],
      ],
      ["req>cpu", "cpu>net", "net>data"],
      ["net", "data"],
    ),
    flowScene(
      { label: "시설", title: "전력과 운영 소프트웨어", subtitle: "장비가 놓일 곳",
        takeaway: "**전력·냉각**도 같은 가정에서 나온다",
        narration: "장비가 놓일 곳의 전력·냉각 원장과, 그 장비를 돌릴 운영 SW 원장이 붙는다.",
        mentions: ["전력·냉각", "운영 SW"] },
      [
        ["req", "요청 하나", "목표 숫자", 0, 0, "base"],
        ["cpu", "연산 노드", "GPU 서버", 1, 0, "base"],
        ["net", "노드 통신", "집단 통신", 1, 1, "base"],
        ["data", "데이터 이동", "저장 처리량", 0, 1, "base"],
        ["heat", "전력·냉각", "랙과 열 제거", 0, 2, "accent"],
        ["soft", "운영 SW", "소프트웨어", 1, 2, "accent"],
      ],
      ["req>cpu", "cpu>net", "net>data", "data>heat", "heat>soft"],
      ["heat", "soft"],
    ),
    flowScene(
      { label: "검수", title: "여섯 번째는 합격 확인", subtitle: "하나만 먼저 정할 수 없다",
        takeaway: "**연산 노드**를 늘리면 다른 원장도 따라 늘어난다",
        narration: "마지막 원장은 구축·검수다. 연산 노드를 늘리면 통신 포트와 케이블, 저장 처리량, 랙 수와 전력이 같이 늘어나므로 여섯 원장에 입력 근거와 모르는 값을 함께 적는다.",
        mentions: ["연산 노드", "구축·검수"] },
      [
        ["req", "요청 하나", "목표 숫자", 0, 0, "base"],
        ["cpu", "연산 노드", "GPU 서버", 1, 0, "accent"],
        ["net", "노드 통신", "집단 통신", 1, 1, "base"],
        ["data", "데이터 이동", "저장 처리량", 0, 1, "base"],
        ["heat", "전력·냉각", "랙과 열 제거", 0, 2, "base"],
        ["soft", "운영 SW", "소프트웨어", 1, 2, "base"],
        ["test", "구축·검수", "합격 항목", 1, 3, "accent"],
      ],
      ["req>cpu", "cpu>net", "net>data", "data>heat", "heat>soft", "soft>test"],
      ["test", "cpu"],
    ),
  ],
};
