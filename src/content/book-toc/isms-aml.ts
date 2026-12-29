import type { CategoryBook } from "./types";

export const ISMS_AML_BOOK: CategoryBook = {
  category: "isms-aml",
  chapterNumbering: "book",
  title: "정보보호와 자금세탁방지",
  description: "퇴사자의 계정 하나와 고객의 출금 요청 한 건을 따라간다. 정한 대로 처리했는지, 나중에 다른 담당자도 기록으로 같은 결론에 이를 수 있는지 확인한다.",
  goals: [
    { goal: "서비스에서 일어난 일을 심사 때 다시 확인하고 싶다", volume: "service-records" },
    { goal: "고객의 거래를 어떤 근거로 판단했는지 알고 싶다", volume: "transaction-review" },
  ],
  volumes: [
    {
      id: "service-records",
      title: "서비스 운영 기록",
      question: "어제 퇴사한 사람이 오늘 고객 정보를 열어 볼 수 있을까?",
      howToRead: [
        "퇴사자 명단에서 계정 하나를 고른다. 정해 둔 절차와 실제로 권한을 거둔 시각을 나란히 놓는다.",
        "이 계정이 다루던 자료를 따라간다. 복구한 사본에도 같은 접근 제한과 보관 기준을 적용했는지 본다.",
      ],
      guides: [{ kind: "article", route: "isms-aml/isms-overview", label: "심사 범위에 어떤 시스템이 들어갈까?" }],
      parts: [
        {
          id: "account-trace",
          title: "계정 하나를 따라가는 심사",
          summary: "퇴사 처리 한 건을 골라 계정과 권한이 언제 바뀌었는지 확인한다.",
          chapters: [
            {
              id: "audit-sample",
              title: "운영 기록으로 확인하는 관리체계",
              summary: "서비스 범위를 정하고 표본을 고른 뒤 원래 기록으로 돌아가 처리 결과를 확인한다.",
              opening: "practice",
              source: { kind: "list", main: ["isms-overview", "isms-audit-checklist", "isms-practical-guide"] },
            },
            {
              id: "who-can-read",
              title: "로그인과 조회 권한",
              summary: "계정 상태, 자료를 볼 권한, 요청에 쓰인 토큰과 보낸 사람의 관계를 구별한다.",
              source: { kind: "list", main: ["isms-auth-management", "isms-access-control", "sender-bound-tokens-dpop-mtls"] },
            },
          ],
        },
        {
          id: "data-trace",
          title: "자료가 지나간 자리",
          summary: "조회 경로에서 보호한 자료를 복구할 때와 지울 때 어떤 조건을 다시 확인할지 살핀다.",
          chapters: [
            {
              id: "protected-route",
              title: "경로와 배포본, 저장된 자료",
              summary: "자료를 읽은 서버가 어디인지, 어떤 코드를 실행했고 어떤 정보가 저장됐는지 확인한다.",
              source: { kind: "list", main: ["isms-security-infra", "isms-dev-security", "isms-encryption"] },
            },
            {
              id: "return-to-service",
              title: "사고 기록과 복구 시험",
              summary: "사고의 범위를 좁히고 백업에서 되살린 자료를 서비스가 다시 읽을 수 있는지 확인한다.",
              source: { kind: "list", main: ["isms-incident-response", "isms-backup-recovery"] },
            },
            {
              id: "privacy-promise",
              title: "이용자에게 알린 내용과 실제 처리",
              summary: "화면의 안내를 실제 수집 항목과 대조한다. 목적을 다한 정보가 어디에 남았는지 찾아본다.",
              source: { kind: "list", main: ["isms-privacy-policy", "isms-privacy-lifecycle"] },
            },
          ],
        },
      ],
    },
    {
      id: "transaction-review",
      title: "거래 판단과 자산 보호",
      question: "출금 한 건에 경보가 떴을 때 무엇을 더 알아봐야 할까?",
      howToRead: [
        "사업자가 미리 정한 위험 기준과 지금 확인할 수 있는 거래 사실을 구별한다.",
        "고객의 거래를 검토한 기록, 출금을 승인한 기록, 시장의 주문 기록이 각각 어떤 질문에 답하는지 비교한다.",
      ],
      guides: [{ kind: "article", route: "isms-aml/aml-compliance", label: "경보 한 건은 누구에게 전달될까?" }],
      parts: [
        {
          id: "customer-trace",
          title: "고객과 거래의 맥락",
          summary: "어떤 거래를 더 살펴볼지 정한다. 경보 한 건에서 출발해 담당자가 살핀 근거를 따라간다.",
          chapters: [
            {
              id: "risk-priority",
              title: "자금세탁방지 업무의 우선순위",
              summary: "담당자를 정하고 업무별 위험과 이미 마련한 대책을 함께 본다.",
              opening: "big-picture",
              source: { kind: "list", main: ["aml-compliance", "aml-rba-deep"] },
            },
            {
              id: "alert-review",
              title: "경보에서 보고 판단까지",
              summary: "평소 거래 목적과 이번 거래의 차이를 설명할 근거를 모으고 보고 여부를 검토한다.",
              source: { kind: "list", main: ["aml-cdd-deep", "aml-fds-deep", "aml-str-reporting"] },
            },
          ],
        },
        {
          id: "asset-trace",
          title: "이용자 자산과 시장",
          summary: "출금을 처리한 기록과 사업자가 보관한 자산을 확인한 뒤 거래가 이뤄진 시장으로 시야를 넓힌다.",
          chapters: [
            {
              id: "custody-and-orders",
              title: "지갑과 장부, 주문 기록",
              summary: "누가 출금을 승인했는지, 돌려줄 수량이 맞는지, 어떤 주문들이 체결됐는지 서로 다른 기록에서 확인한다.",
              source: { kind: "list", main: ["vasp-wallet-security", "vasp-custody-management", "vasp-unfair-trading"] },
            },
          ],
        },
      ],
    },
  ],
};
