import type { Article } from "../types";

export const filecoinArticles: Article[] = [
  /* ── 개요 & 합의 ── */
  {
    slug: "filecoin-lotus",
    title: "Lotus와 Curio가 파일 D7을 보관하고 돌려주는 과정",
    subcategory: "fil-overview",
    sections: [
      { id: "overview", title: "파일 D7의 경로" },
      { id: "process-map", title: "상태별 기록 담당" },
      { id: "artifact-handoff", title: "작업 배정과 복구" },
      { id: "operations", title: "다섯 단계의 완료 기록" },
      { id: "release-gate", title: "배포할 버전 조합" },
    ],
    component: () => import("@/pages/articles/blockchain/filecoin-lotus"),
  },
  {
    slug: "expected-consensus",
    title: "Filecoin은 어느 기록을 고를까? (Expected Consensus)",
    subcategory: "fil-overview",
    sections: [
      { id: "overview", title: "5 FIL 송금이 기록에 보이면 확정된 걸까?" },
      { id: "sortition", title: "저장 기여도가 10%이면 몇 번 당첨될까?" },
      { id: "tipset-weight", title: "어떤 블록을 묶고 어느 갈래를 고를까?" },
      { id: "release", title: "선택이 바뀌면 송금 기록은 어떻게 될까?" },
    ],
    component: () => import("@/pages/articles/filecoin/expected-consensus"),
  },
  {
    slug: "filecoin-f3",
    title: "Filecoin F3가 송금 기록을 확정하는 과정",
    subcategory: "fil-overview",
    sections: [
      { id: "overview", title: "송금 M5와 F3 확정 지점" },
      { id: "ec-f3-boundary", title: "EC 후보와 확정 기준점, 위원회" },
      { id: "cert-sync", title: "인증서 동기화와 체인 선택" },
      { id: "release", title: "확정 지연과 외부 처리 조건" },
    ],
    component: () => import("@/pages/articles/blockchain/filecoin-f3"),
  },

  /* ── Lotus 내부 (심층) ── */
  {
    slug: "lotus-chain",
    title: "Lotus 체인 동기화 & 블록 검증",
    subcategory: "fil-lotus",
    sections: [
      { id: "overview", title: "ChainSync 전체 흐름" },
      { id: "sync-stages", title: "Header·message 수집" },
      { id: "state-replay", title: "Tipset 상태 재실행" },
      { id: "head-reorg", title: "Head 변경·reorg" },
      { id: "release-gate", title: "릴리스 기준" },
    ],
    component: () => import("@/pages/articles/blockchain/lotus-chain"),
  },
  {
    slug: "lotus-miner",
    title: "Lotus 마이닝 & 섹터 관리",
    subcategory: "fil-lotus",
    sections: [
      { id: "overview", title: "마이닝 전체 흐름" },
      { id: "sealing-jobs", title: "Sector job·chain 단계" },
      { id: "proof-duties", title: "Winning·WindowPoSt" },
      { id: "scheduler", title: "스케줄러·deadline" },
      { id: "release-gate", title: "릴리스 기준" },
    ],
    component: () => import("@/pages/articles/blockchain/lotus-miner"),
  },
  {
    slug: "lotus-market",
    title: "Lotus 스토리지 딜 & 리트리벌",
    subcategory: "fil-lotus",
    sections: [
      { id: "overview", title: "딜 흐름 개요" },
      { id: "deal-artifact", title: "Deal artifact" },
      { id: "activation", title: "Sector activation" },
      { id: "retrieval", title: "Retrieval delivery" },
      { id: "release-gate", title: "릴리스 기준" },
    ],
    component: () => import("@/pages/articles/blockchain/lotus-market"),
  },
  {
    slug: "lotus-mpool",
    title: "Lotus 메시지 풀 & 가스",
    subcategory: "fil-lotus",
    sections: [
      { id: "overview", title: "Head에서 block 후보까지" },
      { id: "admission", title: "현재 head에서 접수" },
      { id: "nonce-packages", title: "Nonce chain과 후보 선택" },
      { id: "gas-estimate", title: "Gas 값을 해석하는 문맥" },
      { id: "release-gate", title: "Head 변경과 복구" },
    ],
    component: () => import("@/pages/articles/blockchain/lotus-mpool"),
  },
  {
    slug: "lotus-state",
    title: "Lotus 상태 관리 — Actor record·HAMT/AMT·snapshot",
    subcategory: "fil-lotus",
    sections: [
      { id: "overview", title: "State root 전체 흐름" },
      { id: "actor-record", title: "주소와 actor record" },
      { id: "hamt-amt", title: "HAMT·AMT 경로" },
      { id: "snapshot-flush", title: "Snapshot과 새 root" },
      { id: "release-gate", title: "잘못 읽지 않고 멈추기" },
    ],
    component: () => import("@/pages/articles/blockchain/lotus-state"),
  },
];
