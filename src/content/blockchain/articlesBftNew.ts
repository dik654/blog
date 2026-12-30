import type { Article } from "../types";

export const bftNewArticles: Article[] = [
  {
    slug: "longest-chain",
    title: "더 무거운 분기는 장부를 어떻게 바꿀까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "한 분기의 전체 흐름" },
      { id: "chain-selection", title: "후보 선택과 장부 교체" },
      { id: "finality", title: "확인 깊이와 남은 위험" },
      { id: "release", title: "공통 접두사의 전제" },
    ],
    component: () => import("@/pages/articles/blockchain/longest-chain"),
  },
  {
    slug: "avalanche-consensus",
    title: "Avalanche에서 한 노드는 언제 블록을 선택할까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "다섯 명의 응답에서 한 노드의 결정까지" },
      { id: "sampling-poll", title: "B가 세 표를 얻을 때와 네 표를 얻을 때" },
      { id: "confidence", title: "조사가 한 번 실패하면 어떤 기록이 남을까?" },
      { id: "limits", title: "한 노드의 결정으로 어디까지 알 수 있을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/avalanche-consensus"),
  },
  {
    slug: "tusk",
    title: "Tusk는 건너뛴 지도자를 어떻게 되찾을까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "L2를 먼저 확정했는데 왜 L1부터 출력할까?" },
      { id: "wave-commit", title: "공통 동전이 고른 지도자를 몇 명이 지지했을까?" },
      { id: "causal-order", title: "L2에서 부모를 따라가면 건너뛴 L1이 나온다" },
      { id: "limits", title: "출력 순서가 같으면 모든 노드가 계속 확정할 수 있을까?" },
    ],
    component: () => import("@/pages/articles/blockchain/tusk"),
  },
  {
    slug: "autobahn-deep",
    title: "Autobahn은 합의가 멈춘 동안 밀린 거래를 어떻게 따라잡을까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "Autobahn은 합의가 멈춘 동안 쌓인 거래를 어떻게 따라잡을까?" },
      { id: "lanes-cut", title: "PoA가 있는데도 왜 한 위치에 자동차가 두 대 생길 수 있을까?" },
      { id: "commit-recovery", title: "빠른 확정과 느린 확정은 왜 서로 다른 증거를 남길까?" },
      { id: "release", title: "끝점 목록 하나로 따라잡는데도 왜 복구 시간은 0초가 아닐까?" },
    ],
    component: () => import("@/pages/articles/blockchain/autobahn-deep"),
  },
  {
    slug: "mysticeti",
    title: "Mysticeti는 별도 인증서 없이 어떻게 블록을 확정할까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "‘인증서 없는 DAG’에서는 왜 기다리는 시간이 줄어들까?" },
      { id: "uncertified-votes", title: "블록 셋이 L을 가리키면 바로 확정할 수 있을까?" },
      { id: "decision-linearize", title: "L4를 확정해도 왜 L3을 기다려야 할까?" },
      { id: "release", title: "빠른 실행 결과를 받으면 거래가 모두 끝난 걸까?" },
    ],
    component: () => import("@/pages/articles/blockchain/mysticeti"),
  },
  {
    slug: "gossipbft",
    title: "GossiPBFT는 메시지 수신을 어떻게 결정으로 바꿀까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "Gossip이 메시지를 퍼뜨리면 GPBFT가 투표권을 센다" },
      { id: "quorum-phase", title: "전체 투표권 120 중 79는 부족하고 80부터 통과한다" },
      { id: "recovery", title: "후보의 근거가 부족하면 bottom에 투표해 다음 라운드를 연다" },
      { id: "release", title: "통신이 끊겨도 충돌은 0건이어야 하고 회복 뒤에는 하나를 결정해야 한다" },
    ],
    component: () => import("@/pages/articles/blockchain/gossipbft"),
  },
  {
    slug: "consensus-comparison",
    title: "합의 방식마다 송금 완료를 어떻게 확인할까?",
    subcategory: "bft-consensus",
    sections: [
      { id: "overview", title: "송금 요청 하나의 네 경로" },
      { id: "evidence", title: "참가 자격과 결정 근거" },
      { id: "security", title: "통신 단절과 복구" },
      { id: "performance", title: "대기 시간과 처리량" },
      { id: "use-cases", title: "채택 전 확인할 조건" },
    ],
    component: () => import("@/pages/articles/blockchain/consensus-comparison"),
  },
];
