import type { CategoryBook } from "./types";

/** domain-reading-paths의 법 분류 네 개를 읽는 순서대로 담는다. */
export const LAW_BOOK: CategoryBook = {
  category: "legal-system",
  title: "법 목차",
  description:
    "10만 원을 내라는 두 문서 중 어느 쪽이 법에 근거한 요구일까? 가상 사건을 따라 규칙을 해석하고 손해와 책임을 따진 뒤, 소송을 하거나 합의할 때의 계산을 비교한다.",
  goals: [
    { goal: "법의 효력과 사람 사이의 권리를 구분하고 싶다", volume: "law-rules" },
    { goal: "가상 사건을 형사 절차와 민사 분쟁으로 나눠 보고 싶다", volume: "law-disputes" },
  ],
  volumes: [
    {
      id: "law-rules",
      title: "규범과 권리",
      question: "어떤 문장이 법으로 통하고 개별 사건에서 어떤 권리가 생길까?",
      howToRead: [
        "1장에서는 10만 원을 요구하는 고지서와 개인 문자를 비교한다. 가상 사례를 통해 법의 효력과 해석이 갈리는 자리를 짚는다.",
        "2장에서는 계약을 어긴 사람, 땅의 소유자, 사고로 피해를 입은 사람의 처지에서 누가 무엇을 요구할 수 있는지 묻는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "legal-system/what-makes-law-law",
          label: "같은 10만 원을 요구한 두 문서",
        },
      ],
      parts: [
        {
          id: "law-application",
          title: "문장과 사건",
          summary: "규칙을 누가 정했는지 확인하고, 그 문장을 한 사건에 적용해 누구의 권리와 책임이 걸렸는지 짚는다.",
          chapters: [
            {
              id: "law-validity",
              title: "효력과 해석",
              summary: "고지서의 근거를 찾고, 빙판길의 속도 제한과 공원의 차량 출입 금지를 해석한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "what-makes-law-law",
                  "rules-standards-and-interpretation",
                  "precedent-and-legal-change",
                ],
              },
            },
            {
              id: "law-rights",
              title: "사람 사이의 법",
              summary: "약속한 상대에게 요구하는 이행과 소유자가 주장하는 권리를 구분한 뒤 사고 비용의 부담을 살핀다.",
              source: {
                kind: "list",
                main: [
                  "private-law/contract-and-enforceable-promise",
                  "private-law/property-and-entitlement",
                  "private-law/tort-and-accident-cost",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "law-disputes",
      title: "형벌과 분쟁",
      question: "가게에서 물건이 사라지면 누가 무엇을 증명하고 손해를 다툴까?",
      howToRead: [
        "1장에서는 가게의 물건을 가져간 사람을 왜 벌하는지 묻고, H가 그 사람이라고 판단할 증거를 따진다.",
        "2장에서는 가게 주인 M과 경보기 업체 V의 다툼으로 돌아간다. 재판 전망과 소송 비용에 따라 양쪽이 동의할 수 있는 금액도 달라진다.",
      ],
      guides: [
        {
          kind: "article",
          route: "criminal-law/crime-and-punishment-purpose",
          label: "가게 주인이 물건값을 돌려받아도 남는 질문",
        },
      ],
      parts: [
        {
          id: "law-shop",
          title: "사건의 두 갈래",
          summary: "한 사건에서 H의 형사 책임을 묻는 일과 가게 주인 M이 경보기 업체 V에 손해를 청구하는 일을 나눠 본다.",
          chapters: [
            {
              id: "law-punishment",
              title: "형벌과 증명",
              summary: "형벌로 무엇을 이루려는지 묻고 출입 카드와 영상만으로 H가 했다고 단정해도 되는지 살핀다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "criminal-law/crime-and-punishment-purpose",
                  "criminal-law/procedure-and-proof",
                ],
              },
            },
            {
              id: "law-settlement",
              title: "합의와 재판",
              summary: "손해를 1,200만 원으로 잡은 가상 사례에서 재판까지 간다면 양쪽이 각각 얼마를 기대할지 따진다.",
              source: {
                kind: "list",
                main: [
                  "dispute-resolution/settlement-and-access",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
