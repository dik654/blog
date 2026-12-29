import type { Article } from "../types";

export const fundamentalsArticles: Article[] = [
  {
    slug: "distributed-systems",
    title: "분산 시스템 이론",
    subcategory: "fundamentals",
    sections: [
      { id: "overview", title: "1. 출금 요청 한 건이 세 컴퓨터에 다르게 보이는 이유" },
      { id: "flp", title: "2. FLP에 따르면 끝나지 않는 실행이 하나는 있다" },
      { id: "cap", title: "3. CAP는 통신이 끊겼을 때 두 약속이 충돌하는 이유를 설명한다" },
      { id: "bft-theory", title: "4. 한 노드가 상대마다 다른 값을 보낼 수도 있다" },
      { id: "consensus-class", title: "5. 통신이 안정된 뒤에는 얼마나 기다려야 할까?" },
    ],
    component: () => import("@/pages/articles/blockchain/distributed-systems"),
  },
  {
    slug: "consensus-mechanisms",
    title: "PoW와 PoS는 영향력을 어떻게 제한할까?",
    subcategory: "fundamentals",
    sections: [
  {
    "id": "overview",
    "title": "1. 서명을 확인했는데도 왜 합의가 필요할까요?"
  },
  {
    "id": "black-box",
    "title": "2. 한 후보를 선택하려면 어떤 판단을 나눠야 할까요?"
  },
  {
    "id": "case",
    "title": "3. 같은 네 참여자의 영향력을 어떻게 비교할까요?"
  },
  {
    "id": "parts",
    "title": "4. 후보를 만드는 일과 검사하는 일은 왜 나눌까요?"
  },
  {
    "id": "why-parts",
    "title": "5. 이름 수로 투표하면 왜 안 될까요?"
  },
  {
    "id": "names",
    "title": "6. PoW와 PoS는 무엇을 다르게 비용으로 묶을까요?"
  },
  {
    "id": "trace",
    "title": "7. 같은 송금이 두 방식에서 어디까지 같고 어디서 갈릴까요?"
  },
  {
    "id": "pow",
    "title": "8. A가 이름을 100개 만들면 계산 몫도 늘까요?"
  },
  {
    "id": "pos",
    "title": "9. 지분 40이면 D가 매번 제안자가 될까요?"
  },
  {
    "id": "comparison",
    "title": "10. PoW와 PoS를 에너지와 속도만으로 비교하면 될까요?"
  }
],
    component: () => import("@/pages/articles/blockchain/consensus-mechanisms"),
  },
  {
    slug: "smr-theory",
    title: "상태 머신 복제 (SMR) 이론",
    subcategory: "fundamentals",
    sections: [
      { id: "overview", title: "세 복제본이 잔액을 똑같이 계산하려면" },
      { id: "total-order", title: "명령이 도착한 차례와 실행을 위해 넘기는 차례" },
      { id: "log-replication", title: "Raft는 로그의 앞부분과 리더의 임기를 함께 확인한다" },
      { id: "paxos", title: "Paxos의 새 제안은 언제 이전 값을 이어받을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/smr-theory"),
  },
  {
    slug: "crypto-theory",
    title: "암호학 프리미티브 이론",
    subcategory: "fundamentals",
    sections: [
  {
    "id": "overview",
    "title": "1. 잘 도착한 편지도 몰래 읽혔을 수 있습니다"
  },
  {
    "id": "black-box",
    "title": "2. 내용을 준비하고, 가리고, 확인한 뒤 실행합니다"
  },
  {
    "id": "worked-case",
    "title": "3. 7번 지시로 30원을 보냅니다"
  },
  {
    "id": "parts",
    "title": "4. 같은 편지 안에서도 숨길 부분과 드러낼 부분이 다릅니다"
  },
  {
    "id": "why-parts",
    "title": "5. 내용을 가리는 계산만으로는 부족합니다"
  },
  {
    "id": "names",
    "title": "6. 정상 동작과 공격 저항에는 서로 다른 이름이 붙습니다"
  },
  {
    "id": "request-trace",
    "title": "7. 7번 지시를 복원한 다음에도 처리 이력을 봅니다"
  },
  {
    "id": "source-interface",
    "title": "8. 표준은 평문 또는 실패를 반환하도록 정합니다"
  },
  {
    "id": "security-game",
    "title": "9. 한 번 맞힌 결과와 보안 주장은 다릅니다"
  },
  {
    "id": "assumption-composition",
    "title": "10. 계산의 가정과 실제 사용 조건을 함께 지켜야 합니다"
  },
  {
    "id": "crypto-release",
    "title": "11. 7번이 다시 도착해도 잔액은 70원이어야 합니다"
  }
],
    component: () => import("@/pages/articles/blockchain/crypto-theory"),
  },
];

export const bftArticles: Article[] = [
  /* ── 1. 이론 기초 ── */
  {
    slug: "bft-theory",
    title: "비잔틴 장애 모델 & 안전성 증명",
    subcategory: "bft-consensus",
    sections: [
  {
    "id": "overview",
    "title": "1. 한 주문을 두고 승인과 취소가 함께 확정되면 어떻게 될까?"
  },
  {
    "id": "black-box",
    "title": "2. 제안에 동의한 사람을 어떻게 셀까?"
  },
  {
    "id": "case",
    "title": "3. 네 명 중 한 명이 양쪽에 모두 동의한다"
  },
  {
    "id": "parts",
    "title": "4. 누가 어느 주문의 어떤 단계에 서명했을까?"
  },
  {
    "id": "why-parts",
    "title": "5. 기다리는 시간이 끝났다면 바로 새 결정을 내려도 될까?"
  },
  {
    "id": "names",
    "title": "6. 비잔틴 장애를 어디까지 허용할까?"
  },
  {
    "id": "byzantine-model",
    "title": "7. 주문 7의 어느 후보에 보낸 표인지 확인한다"
  },
  {
    "id": "faulty-threshold",
    "title": "8. 두 묶음에 공통으로 속한 사람 중 적어도 한 명은 정직해야 한다"
  },
  {
    "id": "timing-source",
    "title": "9. 통신이 끊겨도 안전 조건은 그대로다"
  },
  {
    "id": "safety-liveness",
    "title": "10. 새 대표는 이전 대표에게서 무엇을 이어받을까?"
  }
],
    component: () => import("@/pages/articles/blockchain/bft-theory"),
  },
  {
    slug: "pbft-deep",
    title: "복제본 하나가 거짓말해도 PBFT는 어떻게 같은 결과를 만들까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "복제본 하나가 거짓말해도 나머지는 같은 차례로 처리할 수 있을까?" },
      { id: "normal-case", title: "준비 표와 확정 표는 무엇을 각각 증명할까?" },
      { id: "view-recovery", title: "새 주 노드는 이전 증거를 보고 순번표를 다시 만든다" },
      { id: "release", title: "복제본이 실행 조건을 갖추면 고객도 성공으로 볼 수 있을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/pbft-deep"),
  },
  {
    slug: "tendermint-bft",
    title: "제안자가 바뀌어도 Tendermint는 어떻게 블록 하나만 결정할까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "제안자가 바뀌어도 어떻게 한 블록만 결정할까?" },
      { id: "protocol", title: "nil은 “지금은 특정 블록을 지지하지 않는다”는 표다" },
      { id: "locking", title: "새 제안만 보고 잠금을 버리면 결정이 둘로 갈릴 수 있다" },
      { id: "comparison", title: "충돌은 막더라도 투표가 멈출 수 있다" },
    ],
    component: () => import("@/pages/articles/blockchain/tendermint-bft"),
  },
  {
    slug: "hotstuff-deep",
    title: "HotStuff는 QC 사슬로 어떻게 안전하게 주 노드를 바꿀까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "주 노드가 자주 바뀌어도 이전 합의를 간단히 이어받을 수 있을까?" },
      { id: "qc-chain", title: "잠금은 투표할 수 있는 가지를 제한한다" },
      { id: "pacemaker", title: "주 노드를 바꿔도 안전하게 투표하는 규칙은 그대로다" },
      { id: "release", title: "QC를 복구해도 블록 본문과 실행 상태는 따로 확인한다" },
    ],
    component: () => import("@/pages/articles/blockchain/hotstuff-deep"),
  },
  {
    slug: "hotstuff2",
    title: "HotStuff-2는 합의를 두 단계로 줄이고도 어떻게 안전하게 진행할까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "합의 단계를 줄여도 뷰마다 Δ를 기다려야 할까?" },
      { id: "two-phase", title: "첫 인증서로는 블록을 확인하고 이중 인증서로는 첫 인증서를 확인한다" },
      { id: "view-sync", title: "직전 뷰의 증거가 없으면 표를 세고도 더 기다린다" },
      { id: "release", title: "두 경로의 비용을 따로 재고 마지막에 블록 실행을 확인한다" },
    ],
    component: () => import("@/pages/articles/blockchain/hotstuff2"),
  },
  {
    slug: "jolteon-ditto",
    title: "Jolteon과 Ditto는 멈춘 합의를 어떻게 비동기 경로로 전환할까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "주 노드가 멈추거나 통신 지연이 길어지면 어떻게 합의를 이어갈까?" },
      { id: "jolteon-path", title: "인증된 두 블록이 연속 라운드에서 부모와 자식으로 이어져야 한다" },
      { id: "timeout-path", title: "시간 초과 인증서는 다음 제안에서 고를 수 있는 부모의 하한을 정한다" },
      { id: "ditto-fallback", title: "Ditto는 잠금 상태를 검증한 후보만 MVBA에 넘긴다" },
      { id: "release", title: "논문에서 설명한 절차를 제품 코드에서 어디까지 확인할 수 있을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/jolteon-ditto"),
  },
  /* ── 리더 기반 BFT 비교 ── */
  {
    slug: "bft-comparison",
    title: "PBFT·HotStuff·Autobahn은 같은 장애를 어떻게 다르게 넘길까요?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "같은 요청과 장애" },
      { id: "pbft", title: "PBFT의 증거 인계" },
      { id: "hotstuff", title: "HotStuff의 QC 가지" },
      { id: "autobahn", title: "Autobahn의 lane과 cut" },
      { id: "comparison", title: "같은 조건에서 비교" },
    ],
    component: () => import("@/pages/articles/blockchain/bft-comparison"),
  },
  /* ── DAG 기반 합의 ── */
  {
    slug: "dag-consensus",
    title: "Narwhal·Bullshark는 병렬 거래를 어떻게 한 실행 순서로 만들까요?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "한 거래의 전체 흐름" },
      { id: "narwhal", title: "데이터 인증" },
      { id: "bullshark", title: "앵커 결정" },
      { id: "linearization", title: "선형화와 실행" },
      { id: "comparison", title: "경계 정리" },
    ],
    component: () => import("@/pages/articles/blockchain/dag-consensus"),
  },
  {
    slug: "narwhal-deep",
    title: "Narwhal은 거래 원문을 다시 보내지 않고 어떻게 가용성을 증명할까요?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "한 배치의 전체 흐름" },
      { id: "worker-header", title: "바이트와 헤더" },
      { id: "certificate-dag", title: "투표와 인증서" },
      { id: "release", title: "누락과 상태 경계" },
    ],
    component: () => import("@/pages/articles/blockchain/narwhal-deep"),
  },
  {
    slug: "bullshark-deep",
    title: "Bullshark는 인증서 DAG에서 어떻게 한 실행 순서를 고를까요?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "한 앵커의 전체 흐름" },
      { id: "wave-anchor", title: "지지와 앵커" },
      { id: "ordering", title: "이전 앵커와 하위 DAG" },
      { id: "release", title: "변형과 멈춤" },
    ],
    component: () => import("@/pages/articles/blockchain/bullshark-deep"),
  },
];
