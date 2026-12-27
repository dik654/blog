import type { CategoryBook } from "./types";

/** domain-reading-paths의 정치 분류 네 개를 읽는 순서대로 담는다. */
export const POLITICS_BOOK: CategoryBook = {
  category: "polity",
  title: "정치 목차",
  description:
    "차를 어느 쪽으로 몰지는 각자 정할 수 없다. 이렇게 함께 정할 일이 생기면 누가 결정하고, 누가 막고, 누가 그 결정대로 움직일지 두 권에 걸쳐 살핀다.",
  goals: [
    { goal: "국가가 필요한 까닭과 권력에 한계를 두는 방법을 알고 싶다", volume: "pol-decisions" },
    { goal: "선거 결과가 정책과 현장에서 무엇을 바꾸는지 살피고 싶다", volume: "pol-representation" },
  ],
  volumes: [
    {
      id: "pol-decisions",
      title: "공동 결정",
      question: "함께 정한 일을 누가 강제하고, 그 힘은 누가 막을까?",
      howToRead: [
        "1장에서는 점심 메뉴를 고르는 일과 차가 다닐 방향을 정하는 일이 왜 다른지부터 본다.",
        "2장에서는 명령 하나와 예산안 하나를 두고 어떤 기관이 결정을 막을 수 있는지 따라간다.",
      ],
      guides: [
        {
          kind: "article",
          route: "polity/collective-choice-problem",
          label: "각자 고르면 되는데 왜 함께 정할까?",
        },
      ],
      parts: [
        {
          id: "pol-limits",
          title: "힘과 견제",
          summary: "차가 다닐 방향처럼 함께 정할 일이 생기면 누가 결정을 집행하고 그 힘을 어디까지 맡을지 따져야 한다.",
          chapters: [
            {
              id: "pol-state",
              title: "국가와 정당성",
              summary: "다 함께 이익을 얻어도 혼자서는 비용을 내기 어려운 이유를 찾고, 강제력을 한곳에 모은 뒤의 문제를 짚는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "collective-choice-problem",
                  "state-and-legitimacy",
                ],
              },
            },
            {
              id: "pol-checks",
              title: "헌정과 정부 형태",
              summary: "언론사를 닫으라는 명령을 누가 막을 수 있는지, 예산안이 부결된 뒤에도 정부가 남는지 살핀다.",
              source: {
                kind: "list",
                main: [
                  "constitution/constitutionalism-and-separation",
                  "constitution/government-forms",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "pol-representation",
      title: "대표와 집행",
      question: "누가 결정할 자리에 앉고 그 결정을 어떻게 지킬까?",
      howToRead: [
        "1장에서는 아홉 석을 두 가지 방식으로 나눠 본다. 표결 순서와 정당이 선택을 바꾸는 이유도 짚는다.",
        "2장에서는 차량 점검을 맡은 검사관의 하루를 살핀 뒤, 두 나라가 순찰선을 늘리지 않기로 한 약속을 어떻게 지킬지 묻는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "elections/electoral-systems",
          label: "같은 표로 의석을 다르게 나누는 두 방식",
        },
      ],
      parts: [
        {
          id: "pol-practice",
          title: "표에서 현장까지",
          summary: "대표를 뽑아 결정을 내리고도 그 결정이 현장에서 달라지는 까닭을 살핀다.",
          chapters: [
            {
              id: "pol-votes",
              title: "선거와 대표",
              summary: "표를 의석으로 바꾸는 규칙, 표결 순서, 후보들이 공약을 모으는 방식에 따라 결과가 어떻게 달라질까?",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "elections/electoral-systems",
                  "elections/voting-paradoxes",
                  "elections/parties-and-interest-groups",
                ],
              },
            },
            {
              id: "pol-enforcement",
              title: "집행과 국제질서",
              summary: "차량을 점검하는 기관과 순찰선을 제한하기로 한 두 나라를 비교해, 결정이 지켜지는 조건을 찾는다.",
              source: {
                kind: "list",
                main: [
                  "governance/bureaucracy-and-implementation",
                  "governance/international-anarchy",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
