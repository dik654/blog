export type ArticleTopologyAction = "keep" | "split" | "merge" | "rename" | "delete";
export type ArticleTopologyDecisionStatus = "reviewed" | "planned" | "implemented";

export interface ArticleTopologyDecision {
  action: ArticleTopologyAction;
  status: ArticleTopologyDecisionStatus;
  reviewedAt: string;
  rationale: string;
  sharedGate?: string;
  targetRoutes?: readonly string[];
}

const KEEP = (rationale: string): ArticleTopologyDecision => ({
  action: "keep",
  status: "reviewed",
  reviewedAt: "2026-08-27",
  rationale,
  sharedGate:
    "같은 fixture와 artifact identity에서 stage별 correctness·failure·cost를 비교하고 마지막 acceptance·rollback을 하나의 release/evaluation gate로 판정합니다.",
});

const KEEP_2026_11_03 = (
  rationale: string,
  sharedGate: string,
): ArticleTopologyDecision => ({
  action: "keep",
  status: "reviewed",
  reviewedAt: "2026-11-03",
  rationale,
  sharedGate,
});

const KEEP_2026_12_27 = (
  rationale: string,
  sharedGate: string,
): ArticleTopologyDecision => ({
  action: "keep",
  status: "reviewed",
  reviewedAt: "2026-12-27",
  rationale,
  sharedGate,
});

export const ARTICLE_TOPOLOGY_DECISIONS: Readonly<Record<string, ArticleTopologyDecision>> = {
  "ai/code-mode-runtime-contracts": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "model이 만든 code 한 편이 capability, result 공개, 부분 effect 재시도를 차례로 지나는 흐름을 끝까지 따라가므로 한 글로 둡니다.",
    "sharedGate": "각 경계에서 code가 쓸 수 있는 권한과 이미 일어난 effect를 구분해 재시도를 판정합니다."
  },
  "ai/evaluation-datasets-and-pipelines": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "golden set을 채우는 일과 offline·shadow·A/B 판정은 같은 평가 예시를 이어 쓰는 한 흐름이므로 한 글로 둡니다.",
    "sharedGate": "한 변경이 slice와 회귀 검사를 통과했는지를 단계마다 같은 근거로 판정합니다."
  },
  "ai/prompt-engineering": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "요청 계약과 형식 강제, repair 종료, 실패율 측정은 같은 요청 하나의 판정을 이어 가므로 한 글로 둡니다.",
    "sharedGate": "형식이 맞는 것과 내용이 맞는 것을 나눠 같은 요청으로 잽니다."
  },
  "ai/agent-frameworks": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "환불 요청 한 건이 중단 뒤 다시 이어지는 과정을 직접 구현과 LangGraph 두 방식으로 끝까지 따라가므로 한 글로 둡니다.",
    "sharedGate": "중단과 재실행에서 같은 환불이 두 번 실행되지 않는지를 두 방식 모두에서 확인합니다."
  },
  "ai/qwen-korean-reasoning-posttraining": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "SFT, Dr.GRPO, oracle reward를 같은 한국어 추론 과제의 앞뒤 단계로 이어 설명하므로 한 글로 둡니다.",
    "sharedGate": "각 단계가 앞 단계의 산출물을 받아 어떤 검사로 다음 단계에 넘기는지 확인합니다."
  },
  "blockchain/reth-trie": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Reth Trie & 상태 루트 계산",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/reth-cli": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Reth CLI & 노드 빌더",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/prysm-validator-client": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Validator client: 한 duty의 안전 경로",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/prysm-sync-committee": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Sync Committee: 한 서명에서 헤더까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/prysm-p2p-libp2p": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Prysm P2P: 후보에서 합의 피어까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/prysm-gossipsub": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Prysm Gossipsub: 토픽과 메시지 검증",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/smr-theory": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 상태 머신 복제 (SMR) 이론",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/pos-theory": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 저장 증명 이론: PoR, PoRep, PoSt",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/distributional-semantics": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 분포 의미론: 동시 발생 행렬에서 단어 벡터까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/erasure-coding": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 이레이저 코딩 이론: RS, 2D 코딩, DAS",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "blockchain/cometbft-crypto": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: CometBFT v0.40 crypto: vote signature·Merkle·TMHash",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/lstm-timeseries": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: LSTM 시계열 예측: window 설계부터 검증까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/resnet": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: ResNet: 잔차 연결이 깊은 네트워크를 학습시키는 법",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/compression-pipeline": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 모델 경량화 파이프라인",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/seq2seq": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-12-26",
    rationale: "인코더가 넘긴 상태로 디코더가 번역문을 쓰는 한 가지 사례다. 같은 원문과 두 번역을 따라가야 학습과 생성에서 앞 토큰이 달라지는 이유를 비교할 수 있다.",
    sharedGate: "Thank you를 읽은 뒤 고마워에서 문장을 끝내는 경우와 요를 더 쓰는 경우를 모두 추적한다. 마지막 상태로 원문을 압축하면서 생기는 한계도 같은 예로 살핀다.",
  },
  "ai/claw-tool-system": {
    action: "keep",
    rationale:
      "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 도구 시스템과 디스패치: 등록부터 권한 판정까지",
    sharedGate:
      "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    status: "reviewed",
    reviewedAt: "2026-11-16",
  },
  "ai/vision-transformer": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Vision Transformer: Image에서 Patch Sequence까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/feature-engineering": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 피처 엔지니어링: 업무 가정을 모델 입력으로",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/grammar-constrained-generation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-12-26",
    rationale: "배열 [0]을 만들고 [0 뒤에 올 기호를 고르는 한 가지 예를 쓴다. 기호와 문자열, 생성 규칙을 한 흐름으로 설명해야 후보를 미리 거르는 근거가 드러난다.",
    sharedGate: "다섯 기호로 만든 문법에서 [0 뒤에는 닫는 대괄호와 쉼표만 온다. 토큰의 바이트 검사와 요청별 권한 검사는 뒤의 두 글에서 이어 간다.",
  },
  "ai/cfg-pushdown-automata": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: CFG와 PDA: recursive nesting을 stack으로 기억하기",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "gpu/cuda-perf-analysis": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: CUDA 성능 분석: timing, Roofline, profiler",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/mixture-of-experts": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Mixture-of-Experts: router·Top-k·load·system cost를 함께 읽기",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/motif-3-architecture": {
    "action": "keep",
    "rationale": "한 토큰이 쓰는 매개변수에서 시작해 어텐션과 잔차 경로, 전문가, 교사 모델을 차례로 본다. 마지막 절에서 이 구조와 학습 과정을 근거로 구성 요소 실험과 완성 모델의 성적을 구분한다.",
    "sharedGate": "314B와 13.2B가 각각 전체와 토큰당 활성 매개변수를 가리키는지 확인한다. 네 잔차 경로, 교사 일곱, 손실 3.2에 도달할 때의 토큰 수 차이 9.2%를 원 보고서와 대조한다.",
    "status": "reviewed",
    "reviewedAt": "2026-12-27"
  },
  "ai/attention-theory": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 어텐션 메커니즘 이론: Bahdanau에서 Transformer까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "markets/bond-pricing-and-yield-curve": {
    "action": "keep",
    "rationale": "이자를 세 번 받는 채권 한 장의 미래 현금흐름에서 출발한다. 가격과 만기수익률을 서로 바꿔 구하고 금리가 움직일 때 같은 채권의 가격이 얼마나 변하는지 본다.",
    "sharedGate": "액면 100만 원에 매년 3만 원을 받고 3년 뒤 원금을 돌려받는 사례를 연 5%로 할인해 약 94만 6천 원인지 확인한다.",
    "status": "reviewed",
    "reviewedAt": "2026-12-27"
  },
  "blockchain/cometbft-types": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: CometBFT 타입: Block · Vote · Validator",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/serving-benchmark-methodology": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 서빙 성능은 부하를 단계적으로 높여 정상 구간에서 비교합니다",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/inference-runtime-anatomy": {
    "action": "keep",
    "rationale": "프로세스 생성, weight 적재, profile 측정, 메모리 예산, 첫 요청 준비는 runtime 기동 하나의 경로입니다. 디스크 읽기와 상주량, allocator와 driver 측정의 차이를 이 경로에서 설명해야 같은 숫자를 잘못 합치지 않습니다.",
    "sharedGate": "고정 pool 예산 72−17.5−4.5−1=49 GB와 rank별 읽기 가정을 본문·그림에서 맞춥니다. 최신 확장 pool과 profile의 입력 범위를 구분하고 eager가 요청 지연 전체를 균일하게 만든다고 설명하지 않습니다.",
    "status": "reviewed",
    "reviewedAt": "2026-12-01"
  },
  "gpu/warp-specialization-and-async-pipelines": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Warp specialization 과 asynchronous pipeline: TMA, wgmma, stage ring",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/vla-embodiment-gap": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: VLA Embodiment Gap: 의미에서 물리 행동까지",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/in-context-lora": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: In-Context LoRA: reference·target을 한 context로 이어붙이기",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "risk/risk-diversification-and-pricing": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 나눠서 없앨 수 있는 위험에는 아무도 대가를 주지 않습니다",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "money/money-as-a-claim": {
    "action": "keep",
    "rationale": "같은 1만 원도 지급을 약속한 주체가 누구인지에 따라 장부에 다르게 남는다. 물물교환에서 공통 단위가 하는 일을 먼저 알아야 은행 예금이 거래에 쓰이는 이유를 설명할 수 있다. 두 그래프의 공통 코드를 더했지만 여섯 절이 답하는 질문은 같다.",
    "sharedGate": "물건 10종과 100종의 교환 비율 수를 각각 45개와 9개, 4,950개와 99개로 대조한다. 통장 잔액은 예금자에게 자산이고 은행에는 부채라는 관계를 결제 전후에도 확인한다.",
    "status": "reviewed",
    "reviewedAt": "2026-12-27"
  },
  "money/time-value-and-discounting": {
    "action": "keep",
    "rationale": "지금 받는 금액과 나중에 받는 금액을 같은 시점에서 비교한다. 단리와 복리의 차이를 계산하고 그 계산을 거꾸로 따라가며 할인과 현재가치를 설명한다.",
    "sharedGate": "100만 원을 연 5%로 3년 굴린 예에서 단리와 복리의 차이가 7,625원인지 계산한다. 10년 뒤 1억 원의 현재가치를 3%와 8%로 할인한 예도 대조한다.",
    "status": "reviewed",
    "reviewedAt": "2026-12-27"
  },
  "gpu/gpu-data-movement-optimization": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Data movement 최적화: byte 절감과 overlap",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/diffusion-models": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Diffusion 기초: noise pair·prediction target·score",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "gpu/warp-stall-reasons-and-issue-utilization": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Warp stall reason 읽기: scoreboard, barrier, not selected, issue slot",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "gpu/megakernel-design-tradeoffs": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Megakernel: 전역 scheduling 의 이득과 자원 공유 비용",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "constitution/government-forms": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 같은 권력분립에서 왜 다른 체계가 나옵니까",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/parallelism-strategy-and-placement": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: Parallelism 전략은 통신 대 계산 비율을 topology 안에서 최소화하는 배치입니다",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/llm-monitoring-observability-and-drift": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: LLM 운영 관측: trace·token/latency 분해·drift monitoring",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/llm-dataset-engineering-and-cleaning": {
    "action": "keep",
    "rationale": "본문은 그대로 두고 읽기를 돕는 Viz만 더해 파일 줄 수가 검토 기준을 넘었습니다. 글의 질문과 학습 단위는 바뀌지 않았습니다. 질문: 데이터셋 엔지니어링은 필터링·dedup·mixture로 학습 데이터 품질을 만듭니다",
    "sharedGate": "본문의 사례 숫자와 새 Viz의 숫자가 같은 계산으로 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/perceptron": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "퍼셉트론 한 개의 가중치 갱신을 같은 사례로 끝까지 추적해 결정 경계·수렴 전제·논리 게이트·XOR 한계·다층 확장으로 이어 가는 단일 사슬이다. 한계 절이 다층 절의 질문을 만들어 나누면 같은 사례를 다시 세워야 한다.",
    sharedGate:
      "원 논문과 교재 수준의 정리까지만 근거로 삼고 수렴 정리의 전제(선형 분리 가능·margin)를 벗어난 일반화를 하지 않는다.",
  },
  "ai/neural-network": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "XOR 한 경로를 affine 합성·비선형성·shape·출력 확률 계약·MNIST 진단까지 따라가는 글이다. 각 절이 같은 forward 경로의 다음 층을 열어 쪼개면 앞 절의 수치를 다시 가져와야 한다.",
    sharedGate:
      "MNIST 결과는 이 글의 설정에서 나온 값으로만 쓰고 일반 정확도 주장으로 넓히지 않는다.",
  },
  "ai/training-memory-budget": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "같은 모델에서 가중치와 기울기, Adam이 보관하는 값, 활성값을 센다. 체크포인팅과 상태 분할로 어느 항목이 줄었는지 확인하려면 나누기 전의 합계가 필요하다.",
    "sharedGate": "혼합 정밀도 Adam의 한 구성을 가정하면 매개변수 하나당 16바이트다. 매개변수 1,000개의 모델 상태와 활성값의 크기를 따로 구한다. 실제 최고 사용량은 실행 중에 측정한다."
  },
  "ai/spiking-neural-networks": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "막전위 한 trace가 LIF 동역학·surrogate gradient·BPTT·하드웨어 경계까지 이어지는 단일 사례 글이다. stage 9개는 같은 trace의 시간 축 단계라 나누면 같은 전압 기록을 반복해야 한다.",
    sharedGate:
      "저전력 주장은 event 희소성·하드웨어 조건과 함께만 쓰고 뇌 비유를 메커니즘 증거로 쓰지 않는다.",
  },
  "circuits/lumped-circuit-and-conservation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "전류·전압을 정의한 뒤 같은 세 저항망의 해를 구하고 원문의 보존 법칙과 에너지 검산까지 잇습니다. 여러 절은 이 한 풀이를 점차 여는 단계입니다.",
    "sharedGate": "6 V·6/3/3 mA와 4.8 V·7.2/2.4/4.8 mA의 갈림길·고리 조건을 대조하고 최초 회로의 72=36+18+18 mW를 검산합니다."
  },
  "ai/claw-bash": KEEP("Parse→classify→authorize→execute→release가 한 Bash effect의 단일 실행 계약을 이룹니다."),
  "ai/claw-cli": KEEP("입력 dispatch→slash parse→stream reducer→초기화가 하나의 CLI control-plane 경로입니다."),
  "ai/claw-compaction": KEEP("Trigger→projection→budget→state 보존→fidelity 검증이 하나의 compaction 수명주기입니다."),
  "ai/claw-overview": KEEP("독립 구현 snapshot을 crate map에서 parity fixture까지 추적하는 의도적인 overview arc입니다."),
  "ai/claw-permissions": KEEP("권한 상한→분류→결정→승인→강제→검증이 하나의 authorization pipeline입니다."),
  "ai/claw-session": KEEP("식별→turn 실행→commit→recovery/fork→control이 같은 session state의 수명주기입니다."),
  "ai/claw-worker-boot": KEEP("Readiness gate→terminal observation→prompt delivery가 한 worker startup trust 판정입니다."),
  "ai/llm-serving-ops": KEEP("Gateway routing·GPU capacity·deployment·SLO control이 한 online serving contract의 연속 단계입니다."),
  "ai/knowledge-distillation": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "고정 teacher가 만든 신호에서 logit 또는 feature 경로를 선택하고 student objective를 구성한 뒤 student 단독 평가로 끝내는 하나의 증류 계약입니다. 절이 많아도 같은 teacher·student 사례와 승인 기준을 공유하므로 쪼개면 전달 신호와 최종 평가의 관계가 끊깁니다.",
    sharedGate:
      "logit 차이 4의 temperature odds, 큰-T gradient scale, 384→1024 feature projection을 각각 검산하고, 어떤 경로를 택해도 teacher를 제거한 student의 독립 test quality와 runtime으로 최종 승인합니다.",
  },
  "ai/on-policy-distillation": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "Student가 방문한 prefix를 teacher가 다시 채점하는 한 바퀴 안에서 state mismatch·feedback·multi-teacher 경계를 비교하는 단일 on-policy 질문입니다. 네 영역을 나누면 같은 prefix가 어느 정책에서 나왔는지 추적할 수 없습니다.",
    sharedGate:
      "고정 dataset의 A→B와 student 방문 상태 A→X를 구분하고, teacher feedback receipt와 최종 student 평가가 같은 prefix provenance로 연결되는지 확인합니다.",
  },
  "ai/self-distillation": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "고정된 직전 세대와 학습 중인 다음 세대를 분리하고 bias inheritance를 검사한 뒤 중단 여부를 정하는 하나의 세대 계약입니다. 세대 생성과 중단 조건을 분리하면 어느 teacher snapshot에서 편향이 이어졌는지 잃습니다.",
    sharedGate:
      "G0는 고정하고 G1만 갱신하며, 같은 예측 비율과 정답 accuracy·worst slice를 함께 비교해 다음 세대 진행 여부를 판정합니다.",
  },
  "ai/sequence-distillation": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "Teacher 문자열 생성·검수·student tokenizer 재인코딩·response token loss가 같은 생성 receipt를 공유하는 단일 sequence-distillation 경로입니다. dataset 생성과 학습을 쪼개면 문자열 출처와 loss 대상 token의 연결이 끊깁니다.",
    sharedGate:
      "같은 prompt 묶음에서 teacher 문자열과 receipt를 만들고 검수 통과 문자열만 student tokenizer로 다시 encode하며, prompt token을 제외한 response token loss와 coverage를 함께 확인합니다.",
  },
  "ai/multiview-fusion": KEEP("Episode contract에서 representation fusion과 missing-view intervention까지 하나의 fusion 선택 질문입니다."),
  "ai/deepfake-detection": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "clip-042 한 건이 파생본 누수 검사, source-independent split, 조건별 loss, 검증 주장으로 이어지는 하나의 평가 경로입니다. 전처리·주파수·영상 집계·자료 거버넌스는 별도 자식 글로 두고 이 글은 평가 단위와 주장 범위만 소유합니다.",
    sharedGate:
      "group 042-C의 split 교집합이 1에서 0이 되는지와, support 60·30·10 및 domain loss 0.10·0.30·0.80에서 전체 평균 0.23·worst-domain 0.80이 나오는지 검산합니다.",
  },
  "ai/deepfake-preprocessing-lineage": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "clip-042의 평가 시각 열 개가 decode·얼굴 위치·인물 추적·crop을 지나 여섯 detector 입력과 네 실패 기록으로 바뀌는 하나의 전처리 추적입니다. 모델 성능과 자료 거버넌스는 부모·이웃 글에 남기고 이 글은 관측 coverage와 입력 출처만 소유합니다.",
    sharedGate:
      "같은 평가 분모 10에서 얼굴 위치 8·인물 추적 7·유효 crop 6이 각각 coverage 0.80·0.70·0.60이 되는지와 성공·실패 영수증이 원본 시각으로 돌아가는지 확인합니다.",
  },
  "ai/deepfake-frequency-evidence": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "clip-042의 같은 얼굴 입력이 여덟 밝기 값의 주파수 계산, 네 손상 cell, 열 개 샘플의 분기별 오류 교집합으로 이어지는 하나의 근거 범위 추적입니다. 영상 집계와 배포 판단은 이웃 글에 남기고 이 글은 조건부 주파수 단서와 공동 오류만 소유합니다.",
    sharedGate:
      "+1·−1 여덟 칸의 k=4 크기가 8인지, 생성기 A의 설명용 peak가 원본 0.84에서 흐림 0.11로 줄어드는지, RGB 오류 3·주파수 오류 4·공동 오류 2에서 공동 오류율 0.20이 나오는지 검산합니다.",
  },
  "ai/deepfake-video-decisions": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "앞 글에서 고정한 clip-042의 열 개 평가 시각과 여섯 유효 crop이 프레임 점수, 세 집계 결과, 후보 비교 영수증, coverage 우선 판정으로 이어지는 하나의 영상 판정 추적입니다. 자료 권한과 생성 조건 coverage는 다음 글에 남기고 이 글은 영상 단위 판정 계약만 소유합니다.",
    sharedGate:
      "여섯 점수 합 2.37에서 전체 평균 0.395·최댓값 0.82·상위 두 개 평균 0.79가 되는지와, 보정값 0.72가 점수 문턱을 넘더라도 coverage 6/10=0.60이 최소 0.70보다 작아 증거 부족이 되는지 확인합니다.",
  },
  "ai/deepfake-dataset-governance": {
    action: "keep" as const,
    status: "implemented" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "같은 clip-042와 person-C가 사용 범위 기록, 다섯 artifact의 parent chain, generator×codec coverage, 자료 release 주장 변경으로 이어지는 하나의 근거 범위 추적입니다. 제품 선택이나 법률 판단은 별도 실무 글에 남기고 이 글은 출처와 독립 원본 수가 주장 범위를 제한하는 원리만 소유합니다.",
    sharedGate:
      "Generator-Z·social codec·256 px의 파일 60개가 독립 원본 10개로 접히는지와, group 042-C를 제외하면 support가 10에서 9로 줄어 설명용 최소값 10을 밑도는지 검산합니다.",
  },
  "ai/open-r1": KEEP("Reasoning data cold start→SFT→online GRPO→evaluation이 하나의 recipe reproduction arc입니다."),
  "ai/openclaw-assistant": KEEP("Inbound event가 route·session·runtime·resource·sandbox를 거쳐 reply receipt가 되는 단일 trace입니다."),
  "ai/qwen-korean-consistency": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-08-27",
    rationale: "현상 진단·개입 선택과 post-hoc lm_head 편집, SFT/RL policy update는 parameter effect·전제·평가가 다른 독립 학습 단위입니다.",
    targetRoutes: ["ai/qwen-korean-consistency", "ai/smoothie-qwen-weight-editing", "ai/qwen-korean-reasoning-posttraining"],
  },
  "ai/rag-pipeline": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-08-27",
    rationale: "전체 ingestion→grounded answer lifecycle과 BM25→HNSW→RRF→cross-encoder candidate funnel은 서로 다른 선수 지식·수식·failure mode를 가집니다.",
    targetRoutes: ["ai/rag-pipeline", "ai/retrieval-ranking-funnel"],
  },
  "ai/query-transformation-and-adaptive-retrieval": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "q-732 한 건의 첫 검색 실패가 대화 맥락 복원, 변환 선택, 주장별 근거 판정, 재검색, 종료 기록으로 이어지는 하나의 적응형 검색 경로입니다. HyDE와 step-back은 같은 실패 진단에서 선택하지 않은 대안의 경계를 설명하고, Self-RAG와 CRAG는 같은 검색 상태를 누가 최종 변경하는지 비교하므로 현재 질문에서 분리하면 선택 기준과 한 요청의 계보가 끊깁니다.",
    sharedGate:
      "q-732가 설정 위치와 보안 영향으로 분해되고 d-17·d-04가 질문별 후보 계보와 함께 남는지, 충분성 통과와 max_iter 도달이 서로 다른 종료 이유로 기록되는지, Self-RAG와 CRAG의 검색 상태 writer가 중복되지 않는지 확인합니다.",
  },
  "ai/smoothie-qwen-weight-editing": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-09-12",
    rationale:
      "260줄·concept 2개로 merge 임계선에 걸리지만, ai/qwen-korean-consistency에서 이미 implemented 상태로 갈라 낸 분할의 산출물입니다. post-hoc lm_head weight 편집은 재학습 없이 checkpoint를 고치는 개입이라 전제(학습 종료)·비용·평가 방법이 SFT/RL 경로와 다르고, 되돌리면 그 분할 근거가 무효가 됩니다. 주제가 좁아 짧은 것이지 미완성이 아닙니다.",
    sharedGate:
      "tokenizer에서 고른 token 집합과 scaling 계수를 고정하고, 편집 전후 checkpoint를 같은 프롬프트 집합에 돌려 목표 문자 억제율과 일반 성능 회귀를 함께 판정합니다.",
  },
  "ai/sequence-modeling-tabular": KEEP("Cutoff-safe sample에서 flat baseline·attention·shuffle diagnostic까지 한 model-necessity 실험입니다."),
  "ai/retrieval-embedding-distillation-pipeline": KEEP("Corpus curation→label graph→distillation→slice evaluation이 한 retrieval embedding production pipeline입니다."),
  "ai/moe-decode-kernel-roofline": KEEP("Roofline bound에서 kernel·runtime·MTP를 거쳐 end-to-end receipt를 만드는 한 optimization case study입니다."),
  "ai/skills-anatomy": KEEP("Skill boundary→authoring→loading→invocation/evaluation이 하나의 skill 수명주기입니다."),
  "ai/time-features": KEEP("Lag·window·cyclic feature가 같은 forecast-origin contract와 rolling evaluation 아래 결합됩니다."),
  "ai/tabular-deep-learning": KEEP("같은 row·split·탐색 예산에서 강한 GBDT 기준선과 열 표현 학습의 추가 가치를 비교하는 하나의 모델 선택 실험입니다."),
  "ai/training-pipeline": KEEP("Dataset input에서 update·resume·metric provenance까지 하나의 reproducible training run입니다."),
  "ai/image-training-stages": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-25",
    rationale:
      "같은 출발 checkpoint에서 해상도만 바꾼 가지와 임시 label만 추가한 가지를 따로 진행해, 어떤 변화가 결과를 바꾸었는지 분리하는 하나의 대조 실험입니다. 두 개념을 나누면 같은 기준 run과 원인 분리 비교를 두 글에서 반복해야 합니다.",
    sharedGate:
      "run img-cls-07의 기준 batch 256을 유지한 채 160px→320px 전환과, u-042의 약한 변형 확률 0.96이 기준 0.95를 넘어 임시 label이 되고 강한 변형 확률 0.72에서 loss 0.3285를 만드는 경로를 독립적으로 검산합니다.",
  },
  "ai/domain-finetuning": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "도메인 적응의 공통 판단 지도와 continued pretraining, task fine-tuning, 데이터 경계는 각각 바꾸는 상태·계산·실패 조건이 다릅니다. 부모 글은 한 요청에서 상태 위치와 최소 개입을 고르는 지도만 소유하고, corpus→checkpoint, demonstration→행동, group·rights→주장 범위는 세 자식 글에서 독립적으로 추적합니다.",
    targetRoutes: [
      "ai/domain-finetuning",
      "ai/continued-pretraining",
      "ai/domain-task-finetuning",
      "ai/domain-data-governance",
    ],
  },
  "ai/embedding-model-fine-tuning": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-12-01",
    rationale:
      "같은 세 개의 query·document 쌍을 점수 행렬, 정답 확률, InfoNCE gradient, 다음 검색 순위까지 이어서 추적하는 단일 학습 경로입니다. 역할 접두어, Matryoshka 차원 축소, int8 양자화는 이 경로의 학습·서빙 계약이 어디에서 달라지는지 보여 주는 경계이므로 별도 글로 떼면 같은 embedding과 평가 기준을 반복해야 합니다.",
    sharedGate:
      "Q1 행의 logit [2, 1, 0]에서 정답 확률 0.6652·loss 0.4076·gradient [-0.3348, 0.2447, 0.0900]을 검산하고, 예시 다음 상태 [2.6, 0.7, -0.2]가 정답 확률 0.8262·loss 0.1909로 바뀌는지 같은 쌍으로 확인합니다. 오답 추출 전 원본 계열을 나누고, 정답 0.80의 relative margin 5%가 0.76임을 확인합니다.",
  },
  "ai/transfer-learning-practice": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "concept 10개·5단계·closure 1,459줄이지만, pretrained handoff에서 freeze 범위·업데이트 크기·domain shift 적응까지 같은 checkpoint를 얼마나 바꿀지 결정하는 하나의 연속 선택입니다. 나누면 데이터와 기준 모델, 평가 계약을 각 글에서 다시 세워야 합니다.",
    sharedGate:
      "같은 pretrained checkpoint·dataset split·평가 지표에서 fixed feature, 부분 해제, 전체 fine-tuning과 domain adaptation을 비교하고, 각 단계가 바꾼 parameter 범위와 학습률을 함께 기록합니다.",
  },
  "ai/lr-scheduling": KEEP("Optimizer update clock에서 schedule value·resume state까지 하나의 재현 가능한 learning-rate trajectory입니다."),
  "ai/lr-decay-policies": KEEP("같은 learning-rate 감소를 clock-driven policy와 validation-driven state machine으로 비교하고 stopping 순서까지 정합니다."),
  "ai/cosine-restart-scheduling": KEEP("Cycle-local progress 계산에서 warm restart state와 동일 budget 비교까지 하나의 cosine schedule 검증입니다."),
  "ai/one-cycle-scheduling": KEEP("Range test로 후보를 만들고 별도 실제 run의 rise·decay budget과 rollback gate까지 연결하는 한 실행 정책입니다."),
  "ai/warmup-scheduling": KEEP("Warmup과 main schedule의 길이·local cursor·경계값을 맞추고 실제 update magnitude로 확인하는 한 composition 계약입니다."),
  "ai/regularization-practice": KEEP("관측한 train–validation gap에서 대체 원인을 배제하고 한 regularization 축의 paired ablation까지 이어지는 하나의 진단 절차입니다."),
  "ai/dropout-regularization": KEEP("한 activation의 Bernoulli mask·inverted scaling·추가 분산·train/eval mode를 같은 확률 연산으로 추적합니다."),
  "ai/weight-decay": KEEP("Plain SGD 등가에서 AdamW의 분리된 shrink와 parameter-group coverage까지 하나의 parameter update 경계입니다."),
  "ai/early-stopping": KEEP("Validation event별 best·bad counter 갱신에서 stop event와 반환 artifact를 구분하는 하나의 상태 기계입니다."),
  "ai/label-smoothing": KEEP("One-hot과 uniform 질량의 결합에서 soft-target loss와 다른 target regularizer 조합까지 하나의 probability 재분배 과정입니다."),
  "ai/transformer-architecture": KEEP("Token input→visibility→block→output policy→scaling이 Transformer의 단일 기준 구조를 형성합니다. 2026-08-29 보강으로 concept가 14개로 늘었지만 decoder-only 정의·width/depth·attention logit/matrix·head dim·FFN·residual stream·RMSNorm이 모두 같은 block 구조의 facet이며, causal mask는 attention-visibility, sequence mixer 대안은 linear-attention-and-state-space-models로 이미 분리돼 있습니다."),
  "ai/tokenizer": KEEP("BPE→Unigram→byte-level tokenization에서 token id·embedding matrix lookup까지 텍스트를 모델 입력으로 바꾸는 하나의 전처리 arc입니다."),
  "ai/vae": KEEP("Latent model→pathwise gradient→ELBO→collapse diagnosis→variant 경계가 하나의 VAE 학습 arc입니다."),
  "ai/vllm-paged-attention": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "요청의KV기록이35→38→49로늘고앞32개를다른요청과공유하는상태를추적합니다. 주소표·추가할당·참조수·hash제거·커널읽기는같은기록의수명과유효성을맞추는역할이므로한글에서원문까지연결합니다.",
    "sharedGate": "block16에서3→3→4개,position37은block2/offset5,공유앞32·tailCoW와ref2→1→0을실제v0.27.1코드의partial-hit확장및해제경계와대조합니다."
  },
  "ai/vllm-spec-decode": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "같은 A·B·B·A 요청이 큰 모델 실행 감소에서 시작해 확률 보정·첫 거부·점수 index·출력과 유효 KV·전체 시간 손익으로 이어지는 한 generation cycle을 설명합니다. EAGLE·MTP와 동적 깊이는 이 검증 계약에서 달라지는 후보 준비 방법과 운영 선택으로 접어 두며, 자세한 변형 구조는 별도 정본으로 연결합니다.",
    "sharedGate": "p(.7,.3)/q(.4,.6), 후보 A·B·B·A·비교값 .6/.4/.8/.2·결과 A·B·A와 A=2/Y=3, history 4→7·computed 3→8→6 및 E[Y]=2.7731·시간비 1.848733/.840333을 6+4 문제·13개 인과 절·5장면에 맞춥니다. pinned 전체 5소스와 11패널, 의미를 식 안에 붙인 5개 수식, 390/1440 화면과 실제 TypeScript·source byte 동일성을 확인합니다."
  },
  "ai/retrieval-ranking-funnel": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-08-29",
    rationale:
      "BM25→HNSW→RRF→cross-encoder의 candidate 생성·병합·재순위 funnel이 하나의 학습 단위입니다. 2026-08-29 보강으로 concept가 9개로 늘었지만 hybrid depth budget·ColBERT late interaction·precision/MRR 평가가 모두 같은 funnel의 각 단계이며, RAG 전체 lifecycle은 rag-pipeline, ingestion/chunking은 rag-ingestion-and-chunking으로 이미 분리돼 있습니다.",
    sharedGate:
      "같은 query·corpus fixture에서 candidate depth·재순위 방식별 recall@k·precision@k·MRR과 latency를 한 receipt로 비교합니다.",
  },
  "ai/lora-finetuning": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "LoRA·QLoRA가 한 linear layer의 갱신 상태와 정밀도 경로를 바꾸는 원리와, 실제 학습 data·checkpoint 재개·merge·requantization을 승인하는 운영 절차는 질문과 상태 소유권이 다릅니다. 개념 글은 base와 adapter 계산을 닫고, 실무 글은 그 개념 anchor에서 시작해 학습·배포 계보를 추적합니다.",
    sharedGate:
      "같은 base revision·adapter 설정을 공유하되 개념 글은 shape·rank·precision·memory 장부로, 실무 글은 token mask·resume 좌표·artifact checksum·parity·rollback으로 각각 완료를 판정합니다.",
    targetRoutes: ["ai/lora-finetuning", "ai/lora-training-and-release"],
  },
  "ai/lora-training-and-release": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "한 adapter 학습 실행이 token 직렬화, 중단 복구, unmerged·merged·requantized 산출물 승격으로 이어지는 단일 운영 계보입니다. 각 단계의 checksum과 실행 좌표를 같은 candidate 기록으로 연결해야 실패 지점과 rollback 대상을 찾을 수 있습니다.",
    sharedGate:
      "Step 1,800→1,801 재개 좌표와 base·adapter hash, merge 전후 logit 오차, 재양자화 설정·새 checksum을 함께 남기고 어느 gate라도 실패하면 이전 승인 artifact로 되돌립니다.",
  },
  "ai/multi-agent-implementation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-12-01",
    rationale:
      "배포 후보 하나의 단일-agent 기준선에서 작업 분리, worker receipt, join, reducer와 재실행 안전성, framework 매핑, 설비 제어 경계까지 같은 완료 계약을 따라갑니다. 실제 최상위 절은 다섯 개이며 시각화 내부 장면을 section으로 센 휴리스틱 때문에 분리 후보가 되었지만, 글을 나누면 receipt와 join·side effect 검증의 연결이 끊깁니다.",
    sharedGate:
      "동일한 input snapshot·tool·model·quality gate에서 single/multi time·cost·quality를 비교하고, 필수 receipt coverage·artifact checksum 충돌·전역 validator·retry idempotency를 모두 통과해야 완료로 판정합니다. 편광필름 사례는 판단 수집과 최종 판정 권한의 경계를 보여 주는 설계 예로 유지합니다.",
  },
  "ai/prediction-time-feature-availability": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "환자 p-17의 10시 예측 한 건에서 사건 시각, 시스템 도착, 원본별 허용, 집계값 완성 시각과 재현 receipt까지 같은 입력 경계를 추적합니다. 시각화 안의 장면용 section까지 휴리스틱이 세어 분리 후보가 되었지만, 글을 나누면 도착 판정과 그 판정을 증명하는 lineage가 끊깁니다.",
    sharedGate:
      "원본마다 event_at과 available_at이 입력 마감 이하인지 검사하고, 동일 시각은 snapshot offset으로 순서를 고정하며, 제외된 기록의 missing fallback revision까지 같은 예측 receipt에 남깁니다.",
  },
  "ai/regression-metrics": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "배송 지연 [0,0,0,100]이라는 한 사례에서 잔차, 절댓값·제곱 비용, 중앙값·평균, 예측 구간의 포함률·폭을 차례로 추적합니다. 네 절은 서로 다른 지표를 나열하는 것이 아니라 같은 수치가 비용 선택에 따라 다른 최적 예측과 구간 판정을 만드는 하나의 질문을 닫습니다.",
    sharedGate:
      "예측 0분과 25분의 MAE·RMSE를 같은 네 평가 단위에서 검산하고, 표본 중앙값 0·평균 25와 [0,30]·[0,100] 구간의 포함률·폭을 같은 설명용 기록으로 연결합니다.",
  },
  "ai/ranking-metrics": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "‘서울 야간 소아과’ 검색 한 번에서 결과 목록을 고정하고 미판정 문서 D를 추가 판정한 뒤 RR·Recall·NDCG를 계산하고, 질의 종류별 평균과 요청 횟수별 평균으로 확장합니다. 네 절은 목록·판정·채점·사용자 집단이라는 실제 의존 순서를 하나의 평가 계약으로 연결합니다.",
    sharedGate:
      "D 판정 전후의 기존·후보 NDCG .956/.665→.658/1.000을 검산하고, head 99회·tail 1회에서 질의 종류별 평균 기존/후보 .829/.8155와 요청 횟수별 평균 .66142/.99631을 같은 설명용 기록으로 연결합니다.",
  },
  "ai/metric-selection-protocol": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "release-27 한 건이 학습, 정책 후보 측정, 필수 기준을 적용한 선택, 출시 결정 기록 고정, 독립 최종 승인을 지나는 순서를 추적합니다. 각 절은 제품을 나열하지 않고 학습 산출물·행동 기준·실행 설정을 묶은 policy-grid-v4의 P17·P24-H·P24-L·P29에서 어떤 자료가 어떤 값을 바꿀 수 있는지를 하나의 출시 판단으로 연결합니다.",
    sharedGate:
      "P17과 P24-L만 최저 집단 recall≥.80·p95≤100ms를 통과하고 비용 38인 P17이 비용 42인 P24-L보다 낮아 선택됩니다. 전체 고객 사례 200,000건과 언어 집단별 positive 5,000건, 사례당 요청 1개를 고정합니다. 1,000건으로 정규화한 TP102·FN18·FP50·TN830에서 전체 recall .85와 18×2+50×0.1=41을 검산합니다. 최저 집단은 4,100/5,000=.82이고 Wilson 하한 .809입니다. 비용은 고객 사례 bootstrap, 지연은 40,000건씩 5회 실행의 계층적 run-case bootstrap으로 구분합니다. outer-v3의 비용 상한 42.2≤45·모든 집단 recall 하한의 최솟값 .809≥.80·p95 상한 99≤100ms를 확인해 재조정 없이 승인합니다. 표본이 부족하면 보류하고, 거절 뒤에는 새 outer 자료를 사용합니다.",
  },
  "ai/vllm-scheduler": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-06",
    "rationale": "한 번의 GPU 실행에 들어갈 후보를 같은 예산5 안에서 고르고 부족한 자원을 되돌리는 경로를 따라갑니다. 공정성과 CPU/GPU 중첩은 이 반복을 여러 번 운영할 때의 별도 측정 조건으로 붙어 있으므로 하나의 스케줄링 문제로 유지합니다.",
    "sharedGate": "실행중출력1·1 뒤남은3을입력12에배정하여상한4라도실제4조각이되는것을검산하고선점재계산·큐재삽입·VTC절대차이한계의 단위를 구분합니다."
  },
  "ai/xml-prompting": KEEP("Role framing→serialization→parser/schema/security validation→format evaluation이 한 XML prompt contract입니다."),
  "blockchain/cometbft-abci": KEEP("PrepareProposal→ProcessProposal→FinalizeBlock→Commit이 ABCI state transition 순서와 일치합니다."),
  "blockchain/cometbft": KEEP("한 transaction이 RPC admission에서 mempool·proposal·prevote·precommit·FinalizeBlock·application Commit까지 이동하는 동안 상태를 쓰는 주체와 남는 영수증을 하나의 부모 지도에서 연결합니다."),
  "blockchain/cometbft-consensus": KEEP("Height/round/step 입력에서 safety·liveness·accountability까지 한 consensus state machine입니다."),
  "blockchain/da-theory": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "D0~D3을 복원용 조각까지 늘리고 commitment·분산·표본·복원으로 이어지는 메커니즘과 EIP-4844·PeerDAS·Celestia의 구조 비교는 하나의 개념 질문입니다. 버전·layout·setup·peer 조건을 고정하고 장애·restart·rollback·ADR을 판정하는 절차는 대상 환경의 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 설명용 (8,4) 코드에서 D1·P4·P6·P7 네 유효 조각으로 D0~D3을 복원하고, EIP-4844 전체 sidecar·PeerDAS 1차원 column·Celestia 2차원 square를 구분합니다. 실제 client 변경의 typed outcome·자원 정리·restart·rollback과 비용 판단은 포함하지 않습니다.",
    targetRoutes: ["blockchain/da-theory", "blockchain/da-validation"],
  },
  "blockchain/da-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "같은 run manifest에서 정상·숨김·마감 초과·bad proof·wrong parity·wrong index·duplicate·restart를 재생하고 typed outcome·복원 root·자원 정리·rollback 재통과를 확인한 뒤 비용을 비교하는 하나의 운영 판단 경로입니다.",
    sharedGate:
      "Base와 candidate에 동일한 D0~D3·encoded pieces·commitment·peer 응답·deadline·fault schedule을 재생합니다. Fixture parity, bounded inflight·buffer·custody state, restart와 rollback 재통과를 먼저 확인하고 그 뒤에만 bandwidth·CPU·memory·p95를 비교합니다. 대상 환경 결과가 없으면 proposed로 남깁니다.",
  },
  "blockchain/railgun": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "값 10 note를 6과 4로 나누는 Wallet→JoinSplit→Broadcaster→contract 상태 전이는 한 개념 질문입니다. Contract·circuit·key·wallet engine 변경의 manifest, 부정 fixture, 중단·복구·호환 rollback과 ADR은 대상 환경의 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 contract 30da515와 circuits-v2 0aa2d13에서 note·nullifier 식, historical-root membership, key/signature, 10=6+4 balance, boundParams hash, contract의 first-use nullifier와 tree update를 추적합니다. 실제 deployment·artifact·engine 변경의 성능·복구·채택 판단은 포함하지 않습니다.",
    targetRoutes: ["blockchain/railgun", "blockchain/railgun-validation"],
  },
  "blockchain/railgun-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "같은 manifest와 note fixture에서 정상 transfer, replayed nullifier, wrong root, balance·domain·ciphertext·key mutation, wallet sync와 submission 중단을 재생하고 on-chain state·wallet mirror·호환 rollback을 확인한 뒤 비용을 비교하는 하나의 운영 판단 경로입니다.",
    sharedGate:
      "Chain·contract/proxy/source·circuit/zkey/vkey·engine·fixture를 고정합니다. State/proof/event/wallet parity, idempotent submission, event rebuild와 compatible client rollback을 먼저 확인하고 그 뒤에만 prove·sync·submit p95·RSS·gas를 비교합니다. 대상 환경 결과가 없으면 proposed로 남깁니다.",
  },
  "blockchain/helios": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "q-7 한 요청이 신뢰 경로와 RPC 경로를 지나가는 전체 지도는 이 글에 남기고, Checkpoint에서 Store를 만드는 과정과 이후 consensus·update·state·execution·types·config의 내부 메커니즘은 각각 독립된 질문을 닫는 하위 글로 분리했습니다.",
    sharedGate:
      "전체 글은 Checkpoint C, 검증된 Header H, 요청 R, Proof P가 어느 경계에서 이어지는지만 추적합니다. 각 하위 글의 구현 세부를 대신 설명하지 않으며, 대상 환경의 배포·성능·복구 결정도 포함하지 않습니다.",
    targetRoutes: [
      "blockchain/helios-bootstrap",
      "blockchain/helios-consensus",
      "blockchain/helios-update",
      "blockchain/helios-state",
      "blockchain/helios-execution",
      "blockchain/helios-types",
      "blockchain/helios-config",
    ],
  },
  "blockchain/helios-bootstrap": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "Checkpoint C를 받아 Header H와 current committee K의 Merkle 경로를 검증하고 첫 메모리 Store S1을 공개하는 하나의 부트스트랩 질문입니다. 첫 update는 다음 글로 이어지는 경계만 표시하며 운영 승인 절차를 섞지 않습니다.",
    sharedGate:
      "a16z/helios 43a8c9f3의 bootstrap·verify_bootstrap·apply_bootstrap 경로를 근거로 Header tree hash와 committee proof를 검증합니다. 확인한 범위는 메모리의 LightClientStore 교체까지이며 디스크 영속성·재시작 원자성·배포 rollback은 주장하지 않습니다.",
  },
  "blockchain/helios-execution": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "검증된 block H의 state에서 slot 5를 읽는 eth_call 한 건으로 block pinning, ProofDB miss·proof 보충, 같은 입력 replay와 output 반환을 닫습니다. Balance·storage·code·receipt·log·broadcast는 이 흐름에서 갈라지는 method별 근거만 비교하고 운영 도입 판단은 섞지 않습니다.",
    sharedGate:
      "a16z/helios 0.11.1 commit 204c998a의 EthereumEvm·ProofDB·Node·RpcExecutionProvider를 고정합니다. Access list는 prefetch hint이고 state 신뢰는 block-pinned proof가 만듭니다. Call 결과를 inclusion으로, receipt inclusion을 finality로, broadcast hash를 propagation 보장으로 확대하지 않습니다.",
  },
  "blockchain/helios-types": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "Beacon API JSON 한 건 U1422를 transport decode, Base·Electra type 선택, SSZ/Merkle proof, period·domain·BLS 검증, GenericUpdate 후보 반환까지 추적하는 하나의 개념 질문입니다. Store field 변경과 환경별 성능·운영 판단은 다른 글이 소유하므로 이 글에 섞지 않습니다.",
    sharedGate:
      "a16z/helios 0.11.1 commit 204c998a와 Ethereum consensus-specs v1.6.1 mainnet preset을 고정합니다. HTTP JSON decode 성공을 SSZ proof나 BLS 성공으로 확대하지 않고, verify 결과와 LightClientStore mutation을 분리합니다.",
  },
  "blockchain/helios-config": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "run-17 하나에서 Config 병합, checkpoint 선택, JSON-RPC와 sync의 겹친 시작, Service readiness, FileDB·fallback 실패, rollback과 proposed ADR까지 추적하는 하나의 운영 판단 경로입니다. Proof·Store 메커니즘은 직속 개념 글 anchor로 보내고 이 글에서는 다시 설명하지 않습니다.",
    sharedGate:
      "a16z/helios 0.12.0 commit 2af9b418을 구현 기준선으로 고정합니다. 현재 구현 [O], 배포 정책 [A], 대상 환경 측정 [M]을 분리하고 socket listening을 readiness로, external fallback plurality를 protocol trust로 확대하지 않습니다.",
  },
  "blockchain/kohaku-provider": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "공통 interface→Helios 기본/우회 경로→TxLog 정규화→TxSigner 분리는 한 getLogs 메커니즘입니다. Exact bundle 비교, failure injection, receipt waiting, rollback과 ADR은 환경별 판단이므로 실무 글로 분리했습니다.",
    sharedGate:
      "ethereum/kohaku @kohaku-eth/provider 0.1.0-alpha.13 commit b4ad096e를 구현 기준선으로 고정합니다. 같은 반환 타입을 같은 검증 경로로 확대하지 않고 대상 환경 결과는 [M] 미측정으로 남깁니다.",
    targetRoutes: ["blockchain/kohaku-provider", "blockchain/kohaku-provider-validation"],
  },
  "blockchain/kohaku-provider-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "고정 bundle과 fixture, method별 value·error·provenance, receipt waiting, failure·rollback·ADR이 하나의 운영 채택 판단입니다.",
    sharedGate:
      "개념 글의 provider-interface·getlogs-route·normalization·failure-boundary anchor를 재사용합니다. 실험하지 않은 결과는 proposed·미측정으로 남기고 timeout을 transaction 실패나 in-flight RPC 취소로 확대하지 않습니다.",
  },
  "blockchain/webcat-frontend-integrity": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "사용자가 app.js 하나를 받는 사례에서 HTTPS의 공백, 2/3 합의 enrollment preload, signed manifest·bundle, browser-local 검증과 차단, 공식 threat-model 경계까지 같은 증거 사슬로 추적합니다. 특정 환경의 key custody·배포 승인·성능 판단은 이 개념 글의 범위가 아니므로 별도 실무 글로 보냅니다.",
    sharedGate:
      "2026-10-29에 확인한 WEBCAT 공식 concepts·preload·user·threat-model 문서와 2026-03-03 alpha 발표에만 사실을 귀속합니다. HTTPS 성공을 developer-approved bytes로, 프로젝트 threat model을 독립 audit 결과나 production 안정성으로 확대하지 않습니다.",
  },
  "blockchain/prysm-ssz": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "DemoRecord 하나가 schema에서 canonical bytes, bounded decode, chunk와 list root, container root, generalized index와 proof로 이어지는 단일 표현 경로입니다. 절 수는 많지만 직렬화와 commitment를 나누면 같은 field order·limit·offset을 다시 설명해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.6.1 commit 5fa6edcc, Prysm v7.3.1 commit 96d418cd와 methodical-ssz commit 932cc738을 고정합니다. DemoRecord·hash는 설명용 fixture이며 SSZ root 검증을 signature·state transition·canonical chain 판정으로 확대하지 않습니다.",
  },
  "blockchain/prysm-bls": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "직전 SSZ object root 하나가 consensus domain, point validation, Sign·Verify, 같은-root aggregate와 서로 다른-root randomized batch로 이어지는 단일 서명 경로입니다. Aggregate와 batch의 차이는 이 경로 안에서 나란히 봐야 입력과 실패 의미가 분명해지므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.6.1 commit 5fa6edcc, Prysm v7.3.1 commit 96d418cd와 BLST v0.3.16 commit e7f90de5를 고정합니다. Zero domain·scalar 42·산출 bytes는 설명용 fixture이며 BLS PASS를 consensus state validity나 대상 환경 처리량으로 확대하지 않습니다.",
  },
  "blockchain/prysm-beacon-state": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Parent state A를 B로 복사하고 balance index 5 하나를 바꾸는 같은 사례가 state ID별 값 격리, dirty field·element, SSZ chunk, field root와 state root로 이어집니다. Fork upgrade는 같은 root를 해석하는 schema 경계를 닫습니다. 절은 11개지만 이 경로를 나누면 값 소유권과 commitment parity의 관계를 반복해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.6.1 commit 5fa6edcc와 Prysm v7.3.1 commit 96d418cd를 고정합니다. 32 ETH→31 ETH와 R₀·R₁은 설명용 fixture이며 incremental root의 처리량·메모리 절감이나 대상 환경 배포 판단으로 확대하지 않습니다.",
  },
  "blockchain/prysm-slot-processing": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Slot 30 상태를 빈 Slot 31·32를 거쳐 block 33의 pre-state로 전진시키는 한 사례가 state root 기록, header 보완, epoch 경계, slot 증가, fork upgrade와 process-local cache 재사용으로 이어집니다. 절은 11개지만 이 순서를 나누면 같은 시작 상태와 목표 Slot을 반복해야 하고, protocol state transition과 구현 cache의 경계도 흐려지므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.7.0-beta.4 commit aa16bb4c와 Prysm v7.3.1 commit 96d418cd를 고정합니다. Slot 30→33은 설명용 fixture이며 SkipSlotCache는 크기 8의 process-local 최적화일 뿐 재시작 가능한 저장소나 consensus state로 확대하지 않습니다.",
  },
  "blockchain/prysm-attestation": KEEP("Observe→sign→subnet route→aggregate→pool inclusion이 attestation의 실제 수명주기입니다."),
  "blockchain/prysm-beacon-db": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "같은 slot 64의 경쟁 block 두 개를 root 원본과 slot·parent index에 저장하는 사례가 transaction 밖 batch 준비, SaveROBlocks의 block 전용 atomic 범위, slot read view, 별도 state/checkpoint transaction, cache error 경계와 historical pruning으로 이어집니다. 이를 나누면 같은 root·slot identity와 함수별 원자성 차이를 반복해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "OffchainLabs Prysm v7.3.1 commit 96d418cd와 bbolt v1.4.3을 고정합니다. Slot 64와 축약 root는 설명용 fixture입니다. Cache-only visibility와 pruning context 취소는 source에서 도출한 검증 질문이며 실제 장애 재현 결과가 아닙니다.",
  },
  "blockchain/prysm-state-cache": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Target block root 0x105의 post-state를 hot LRU·epoch FIFO·DB에서 찾고, miss 뒤 같은 branch의 저장 state 100부터 block 102·105를 replay하는 한 재구성 경로입니다. Copy 소유권, summary와 ancestor 탐색, block 순서, replay 비용, 저장 순서와 stored-block 신뢰 경계는 모두 같은 StateByRoot 호출을 설명합니다. 이를 나누면 같은 block-root identity와 branch fixture를 반복해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "OffchainLabs Prysm v7.3.1 commit 96d418cd와 Ethereum consensus-specs commit aa16bb4c를 고정합니다. Slot 100·102·105와 축약 root는 설명용 fixture이고 5 slot step·2 block transition은 호출 횟수이지 latency 측정값이 아닙니다. Cache hit를 canonicality나 finality로, state-generation fast path를 미검증 network block validator로 확대하지 않습니다.",
  },
  "blockchain/prysm-beacon-api": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "GET /eth/v1/beacon/states/head/root 한 요청이 REST route registration, state ID 해석, HeadBlock의 state root, HeadState와 optimistic·finality metadata, JSON response와 오류 mapping으로 이어집니다. 모두 같은 handler 호출을 설명하므로 나누면 symbolic head와 root identity를 반복해야 합니다. Validator duty·SSE·API 노출 정책은 이 개념 글에서 제외합니다.",
    sharedGate:
      "OffchainLabs Prysm v7.3.1 commit 96d418cd와 Ethereum Beacon APIs v4.0.0 commit 88fc9402를 고정합니다. Head A·B와 Sₐ·Bₐ는 설명용 표기입니다. 분리된 head lookup은 source fact지만 요청 중 reorg 혼합 response의 실제 발생과 빈도는 측정하지 않았습니다. REST와 gRPC registration, state root와 block root, optimistic과 finalized의 입력을 합치지 않습니다.",
  },
  "blockchain/prysm-engine-api": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "설명용 parent H₀에서 execution payload E₁을 만들고 beacon block B₁에 넣는 한 수명주기를 forkchoiceUpdated, getPayload, newPayload와 선택된 execution head까지 추적합니다. 절은 14개지만 같은 payload identity와 build handle을 공유합니다. 메서드별로 나누면 payload build·회수·실행 판정과 consensus head 반영의 경계가 끊기므로 한 개념 글로 유지합니다.",
    sharedGate:
      "OffchainLabs Prysm v7.3.1 commit 96d418cd와 Ethereum Execution APIs v1.0.0-beta.7 commit 5aebdfdd를 고정합니다. H₀·P₁·E₁·B₁은 설명용 식별자이며 실제 hash나 block height가 아닙니다. ACCEPTED·SYNCING·INVALID·VALID을 같은 완료 상태로 합치지 않고, version·capability·JWT·restart parity를 확인하기 전 성능 우위를 주장하지 않습니다.",
  },
  "blockchain/commonware-deep-dive": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Commonware bridge 예제의 Random(42) 블록 하나가 PutBlock 성공 확인, digest 제안, GetBlock 검증, Simplex finalization과 PutFinalization 응답으로 이어지는 단일 경로입니다. Runtime·Application·Indexer·Simplex·인증 P2P의 책임을 같은 객체 이동 안에서 비교하므로 이를 나누면 블록 원문·digest·certificate의 서로 다른 완료 상태를 다시 조립해야 합니다.",
    sharedGate:
      "Commonware v2026.9.0 commit d476a2361ce6840d2b9d0aa6fb30a924429046d4를 고정합니다. 숫자 42는 설명용 가정이고 공식 bridge 예제는 ALPHA입니다. PutBlock·GetBlock·PutFinalization 응답을 disk durability, Application 상태 실행이나 client success로 확대하지 않으며, Simplex 내부 vote·certificate와 운영 복구·제품 선택은 별도 글이 소유합니다.",
  },
  "blockchain/commonware-simplex": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "부모 Commonware 전체 구조 글이 indexer 저장 확인 뒤 넘긴 Random(42) digest를 그대로 이어받아 proposal, 세 notarize vote, notarization, validator별 local certification, journal sync, 세 finalize vote와 finalization certificate까지 한 객체로 추적합니다. 이를 certificate 종류나 component별로 나누면 notarization과 local verdict, finalization의 서로 다른 완료 상태를 다시 조립해야 합니다.",
    sharedGate:
      "Commonware v2026.9.0 commit d476a2361ce6840d2b9d0aa6fb30a924429046d4를 고정합니다. n=4, f=1과 validator D의 지연, A·B·C의 certify=true는 설명용 가정입니다. Finalization을 Application state commit·외부 저장 성공·client success로 확대하지 않고, certify=false와 channel RecvError를 같은 실패로 합치지 않습니다.",
  },
  "blockchain/commonware-crypto-p2p": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Channel 7의 payload m7 하나를 static-key bouncer, Syn·SynAck·Ack, Alice local router admission, connected relay, encrypted stream, Bob peer actor와 bounded channel inbox를 거쳐 Receiver 반환까지 추적합니다. Session, local submission, node-local receipt와 Application acceptance는 다른 상태지만 같은 payload의 한 전달 수명주기입니다. 이를 나누면 최초 send 결과와 최종 receipt의 차이를 다시 조립해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Commonware v2026.9.0 commit d476a2361ce6840d2b9d0aa6fb30a924429046d4를 고정합니다. Alice·Bob, channel 7과 m7은 설명용 식별자입니다. Handshake 성공을 payload authorization으로, local mailbox admission을 remote acknowledgement로, Bob Receiver 반환을 consensus order·disk durability·업무 side effect 성공으로 확대하지 않습니다.",
  },
  "blockchain/commonware-broadcast": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Descriptor digest d7 하나를 Bob의 subscribe, Alice의 broadcast와 local Feedback, Engine send·decode, waiter 응답, latest-primary eligibility와 peer별 cache eviction까지 추적합니다. Local admission, node-local typed item receipt와 cache residence가 다른 상태이지만 모두 같은 digest의 전달 수명주기를 설명합니다. 이를 나누면 sender·waiter·shared item의 관계를 다시 조립해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Commonware broadcast v2026.9.0 commit d476a2361ce6840d2b9d0aa6fb30a924429046d4를 고정합니다. Descriptor·d7·Alice·Bob은 설명용 식별자입니다. Feedback을 recipient acknowledgement로, subscribe completion을 sender authorization·total order·disk durability·application acceptance로, cache reference count를 quorum이나 durable replica 수로 확대하지 않습니다.",
  },
  "blockchain/commonware-storage": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "외부 Application이 만든 Alice·Bob update 두 개를 batch-7이라는 한 식별자로 고정해 stage, merkleize, ancestry 검사, apply, sync와 Current proof까지 추적합니다. MMR layout과 Any·Current proof, stale sibling, durability가 서로 다른 개념이지만 모두 candidate root R7이 언제 visible·durable·verifiable state가 되는지 답하는 같은 수명주기입니다. 이를 나누면 candidate·canonical·durable root의 경계를 여러 글에서 다시 조립해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Commonware storage v2026.9.0 commit d476a2361ce6840d2b9d0aa6fb30a924429046d4를 고정합니다. Alice=10·Bob=15, batch-7과 R6·R7은 설명용 식별자이며 실제 protocol field나 측정값이 아닙니다. MMR inclusion을 Current value·consensus finality·disk durability로 확대하지 않고, merkleize·apply·commit·sync와 외부 client success를 같은 완료 상태로 합치지 않습니다.",
  },
  "blockchain/prysm-epoch-processing": KEEP("Finality·reward/penalty·registry update가 protocol-defined epoch transition의 순차 sub-step입니다."),
  "blockchain/prysm-block-processing": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Slot 352의 Fulu block 하나를 consensus와 Engine의 병렬 검증에서 시작해 ordered state transition, operation 적용, state-root·signature·data availability 검증, optimistic 후보 등록까지 추적하는 단일 block 처리 경로입니다. Concept 수는 9개지만 모두 같은 pre-state·block·Engine 응답을 공유합니다. 이를 나누면 VALID와 SYNCING의 차이, 후보 등록과 head 선택의 차이를 각 글에서 다시 세워야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.7.0-beta.4 commit aa16bb4c, Prysm v7.3.1 commit 96d418cd와 Execution APIs v1.0.0-beta.7 commit 5aebdfdd를 고정합니다. Slot 352·proposer 17·SYNCING은 설명용 fixture이며 후보 등록을 head 선택이나 finality로 확대하지 않습니다. Fork-choice 알고리즘과 Engine API 전체 계약은 각각 별도 글이 소유합니다.",
  },
  "blockchain/prysm-block-proposal": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Fulu slot 353 proposal 하나를 proposer lookahead 조회, validator client의 RANDAO request, beacon node의 parent·consensus pool·execution payload 조립, state-root backfill, proposer signature·local slashing gate와 block·sidecar publish까지 추적하는 단일 owner-handoff 경로입니다. Duty·assembly·signing을 나누면 같은 candidate identity가 프로세스 사이를 어떻게 이동하는지 다시 조립해야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.7.0-beta.4 commit aa16bb4c와 Prysm v7.3.1 commit 96d418cd를 고정합니다. Slot 353·lookahead[1]=17·parent P352·local payload L353은 설명용 fixture이고 proposal 지연은 미측정입니다. Gloas v4 proposal, 운영 failover·retry·release 판단, fork-choice head와 finality는 이 글의 범위가 아닙니다.",
  },
  "blockchain/prysm-forkchoice": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Fulu slot 353의 같은 justified root J320 아래 A353·B353 두 후보를 입력으로 current·next vote rotation, direct balance delta, timely proposer boost, subtree weight, viable best descendant와 NewSlot reset까지 추적하는 단일 head-selection 경로입니다. Vote·boost·weight·head를 나누면 같은 store snapshot과 boost 수명을 각 글에서 다시 세워야 하므로 한 개념 글로 유지합니다.",
    sharedGate:
      "Ethereum consensus-specs v1.7.0-beta.4 commit aa16bb4c와 Prysm v7.3.1 commit 96d418cd를 고정합니다. J320·A353·B353과 96·80·3,200 weight unit은 설명용 fixture이며 처리 지연은 미측정입니다. Fulu pre-Gloas 흐름만 추적하고 Gloas payload-content 선택, crash recovery·release 검증과 finality는 별도 글이 소유합니다.",
  },
  "blockchain/prysm-finality": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Epoch 11 target participation 64/96을 입력으로 unique effective-balance 합산, 3W≥2T 판정, 0001→0011 justification history, update 전 epoch 10 checkpoint finalization, fork-choice prune와 weak-subjectivity local verification까지 추적하는 한 finality 경로입니다. Threshold·bits·checkpoint를 나누면 같은 old/new BeaconState를 각 글에서 다시 세워야 하므로 한 개념 글로 유지합니다. 환경별 release gate·rollback·checkpoint-provider 운영은 이 글에 섞지 않습니다.",
    sharedGate:
      "Ethereum consensus-specs v1.7.0-beta.4 commit aa16bb4c와 Prysm v7.3.1 commit 96d418cd를 고정합니다. Epoch 10·11, 0001과 64/96은 설명용 fixture이며 finalization latency는 미측정입니다. Finality를 block archive·data availability·application success로 확대하지 않고, weak-subjectivity verifier의 local canonical 확인과 checkpoint provider trust를 구분합니다.",
  },
  "blockchain/prysm-sync": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Checkpoint origin slot 96, local HeadSlot 100, finalized target 128, current slot 140인 한 사례에서 state·block pairing, finalized·non-finalized 두 phase, BlocksByRange와 네 lookahead FSM, ordered fetchedData, blockchain receiver, markSynced와 gossip gate까지 추적하는 단일 동기화 경로입니다. Queue와 receiver를 나누어 별도 글로 만들면 같은 range identity와 HeadSlot 소유권을 다시 세워야 하므로 한 개념 글로 유지합니다. 환경별 batch·timeout·peer 수·release·rollback 판단은 이 글에 섞지 않습니다.",
    sharedGate:
      "Ethereum consensus-specs v1.7.0-beta.4 commit aa16bb4c와 Prysm v7.3.1 commit 96d418cd를 고정합니다. Slot 96·100·128·140과 4-slot batch는 설명용 fixture이며 처리량·동기화 시간은 미측정입니다. Queue stateSent를 chain commit으로, internal state·block pairing을 checkpoint provider 신뢰로, initial sync와 live gossip을 동시에 쓰는 경로로 확대하지 않습니다.",
  },
  "blockchain/reth-alloy-primitives": KEEP("Semantic type→canonical encode/decode→hash/address derivation이 한 Alloy codec 경계입니다."),
  "blockchain/lsm-tree": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "A@41·52·60 한 키의 쓰기, 시점별 읽기, snapshot을 보존하는 compaction과 debt·stall까지는 한 메커니즘 사슬입니다. 특정 엔진 설정을 비교하는 실험·복구·ADR은 환경별 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 snapshot 55에서 A=9, snapshot 61에서 없음이 되는 규칙과 20+20+60/20=5, (80-60)MB/s와 1,000/20=50초를 검산합니다. 운영 설정·SLO·rollback 판단은 포함하지 않습니다.",
    targetRoutes: ["blockchain/lsm-tree", "blockchain/lsm-engine-validation"],
  },
  "blockchain/lsm-engine-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "고정 manifest에서 같은 operation trace를 재생하고 crash 뒤 oracle을 대조한 다음 비용을 측정해 ADR로 남기는 하나의 운영 판단 경로입니다. 상태 소유권·실험·복구·결정은 같은 run receipt를 공유하므로 다시 나누면 증거 연결이 끊깁니다.",
    sharedGate:
      "Engine commit·options·자료 digest·seed·장치·filesystem을 고정하고 WAL·flush·MANIFEST·compaction install 경계의 key·tombstone·snapshot parity를 먼저 통과합니다. 통과한 run에서만 증폭·stall·p99·recovery를 비교하며 실제 결과가 없으면 proposed·미측정으로 남깁니다.",
  },
  "blockchain/bplus-tree": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "4KiB page의 fanout과 높이, 35의 point·range 조회, 25 삽입의 split과 parent downlink, generic delete 불변식까지는 한 page-index 메커니즘입니다. Source·format·comparator를 고정한 경계 입력·중간 종료·reopen·측정·ADR은 환경별 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 (4096−96)/24=166, 100만/200=5,000 leaves와 fanout160에서 32 parents·1 root·3-page path를 검산하고, [20,40]의 key35 조회와 [35,62] sibling walk, capacity4에 25를 넣는 split을 끝까지 추적합니다. 운영 승인과 성능 수치는 포함하지 않습니다.",
    targetRoutes: ["blockchain/bplus-tree", "blockchain/bplus-index-validation"],
  },
  "blockchain/bplus-index-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "고정 manifest에서 같은 operation trace를 candidate와 ordered-map oracle에 재생하고 경계 변화·중간 종료·reopen을 대조한 뒤 비용을 측정해 ADR로 남기는 하나의 운영 판단 경로입니다. 상태 소유권·복구·결정은 같은 run receipt를 공유하므로 다시 나누면 증거가 끊깁니다.",
    sharedGate:
      "Source SHA·page format·comparator·duplicate policy·sync·filesystem·장비·trace를 고정하고 capacity 경계와 root growth, 대상 구현의 delete path, parent/root/meta 공개 전후를 대조합니다. 모든 key·range·graph 불변식을 통과한 run에서만 page read/write·height·space·p99를 비교하며 결과가 없으면 proposed·미측정으로 남깁니다.",
  },
  "blockchain/mdbx-internals": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "Mapped file·page fault, txid100 reader와 txid101 writer의 Copy-on-Write path, meta publish, reader generation·page reclamation과 DUPSORT ordering까지는 한 transaction 메커니즘입니다. Release·sync·filesystem·storage를 고정한 중단·재실행·복구·측정·ADR은 환경별 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 root1→branch8→leaf42와 새 path root2→branch18→leaf52, active reader txids 100·103의 reclamation horizon, key A values [2,5,9]를 끝까지 추적합니다. Crash 결과·성능 수치·운영 승인은 포함하지 않습니다.",
    targetRoutes: ["blockchain/mdbx-internals", "blockchain/mdbx-validation"],
  },
  "blockchain/mdbx-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "한 run manifest에서 정상 commit receipt, data page·meta·sync 경계 중단, reopen generation·rows 대조, long reader·map-full·DUPSORT 경계와 비용을 연결해 ADR로 남기는 하나의 운영 판단 경로입니다. 상태 소유권·복구·결정은 같은 artifact를 공유하므로 다시 나누면 증거가 끊깁니다.",
    sharedGate:
      "libmdbx v0.14.3 f7a3a93, build·sync·geometry·filesystem·device·trace를 고정하고 process kill과 power-loss model을 구분합니다. Txid·root·rows·DUPSORT parity를 통과한 run에서만 latency·RSS·map growth를 비교하며 결과가 없으면 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-blob-admission": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-27",
    rationale:
      "Untrusted transaction T₀를 stateless→state provider→account→sidecar 검증으로 판정하고 Valid·Invalid·Error 뒤 Pool insertion·capacity까지 넘기는 하나의 admission state machine입니다. Blob 생성·결속은 부모 글, 보관과 reorg는 이웃 글이 맡으므로 이 경로를 다시 나누면 한 요청의 검사 비용과 typed outcome이 끊깁니다.",
    sharedGate:
      "Reth v2.8.1과 ChainSpec·node settings·KZG backend를 고정하고 각 gate의 입력, Invalid/Error 구분, Pool insertion과 sidecar 저장 경계를 같은 transaction trace에서 확인합니다. Moving main의 함수명이나 대상 환경의 처리량을 일반화하지 않습니다.",
  },
  "blockchain/reth-blob-storage": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-27",
    rationale:
      "T₀의 검증된 sidecar를 transaction hash H₀로 분리 보관하고 cache→file 조회, canonical block 추적, finality 삭제와 restart 초기화까지 잇는 하나의 local artifact lifecycle입니다. Admission과 reorg 판단은 이웃 글이 맡으므로 이 경로를 나누면 같은 S₀의 저장·조회·정리 상태가 끊깁니다.",
    sharedGate:
      "Reth v2.8.1 source와 backend·filesystem·Pool 설정을 고정하고 failed insert, cache/file 불일치, decode error, cleanup 실패와 restart directory 초기화를 구분합니다. Source에 없는 digest·generation·atomic receipt를 보장으로 추가하지 않고 local retention을 protocol availability나 영구 보존으로 확대하지 않습니다.",
  },
  "blockchain/reth-blob-reorg-release": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-28",
    rationale:
      "Old canonical chain에는 있고 new chain에는 없는 Blob transaction body를 고르고 local BlobStore의 sidecar를 다시 붙인 뒤, new canonical state를 먼저 반영해 Pool admission을 다시 수행하고 tracker·finality cleanup까지 잇는 하나의 개념 경로입니다. 특정 환경의 release 판단은 이 글에서 분리합니다.",
    sharedGate:
      "Reth v2.8.1 source commit·ChainSpec·Pool backend를 고정하고 old−new 차집합, get_blob hit·miss, try_from_eip4844, update-first 순서, tracker 교체와 finality 삭제를 같은 T₀·H₀·S₀ fixture로 추적합니다. Source에 없는 receipt·generation·network fetch를 구현 사실로 추가하지 않고 EL local retention을 CL availability·archive SLA로 일반화하지 않습니다.",
  },
  "blockchain/reth-db": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "블록 1,000을 기준으로 MDBX·static files·RocksDB의 소유 자료, write route, 순차 commit, startup repair와 한 query의 보이는 frontier까지는 Reth Storage V2의 한 메커니즘 사슬입니다. Migration phase에 fault를 주입하고 rollback·RTO·ADR을 판단하는 작업은 환경별 운영 결정이므로 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 MDBX-visible tip 999, static·RocksDB→MDBX commit 순서, 시작 시 ahead prune·behind rebuild와 블록 1,000 query frontier를 같은 설명용 상태로 추적합니다. Migration 성공·성능·운영 승인은 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-db", "blockchain/reth-db-validation"],
  },
  "blockchain/reth-db-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "V1 oracle와 V2 candidate를 같은 chain fixture에 고정하고 official migration phase마다 종료·재시작한 뒤 세 backend parity, rollback, 비용과 ADR을 잇는 하나의 운영 판단입니다. 다시 나누면 같은 run receipt의 fault·복구·결정 연결이 끊깁니다.",
    sharedGate:
      "v2.8.1/SHA·StorageSettings·prune·filesystem·MDBX/static/Rocks snapshot을 고정하고 tip/hash·state root·receipts·indices·Provider query parity를 먼저 통과합니다. 통과한 run에서만 migration 시간·space peak·restart/query latency를 비교하며 결과가 없으면 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-eip1559": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "Parent 30M/18M/20 gwei에서 next base fee 20.5 gwei와 Alice의 effective tip·burn을 계산하고 ChainSpec→Alloy→소비 경계를 추적하는 부분은 하나의 합의 메커니즘입니다. Fork·정수·세 실행 경로를 비교하고 rollback·비용·ADR을 판단하는 일은 대상 환경의 운영 변경이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 EIP-1559, Reth v2.8.1과 Alloy v2.5.0에 고정하고 숫자는 설명용 fixture로만 사용합니다. 대상 환경의 성능·복구 결과나 release 승인은 주장하지 않습니다.",
    targetRoutes: [
      "blockchain/reth-eip1559",
      "blockchain/reth-eip1559-validation",
    ],
  },
  "blockchain/reth-eip1559-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "한 run manifest에서 EIP·Reth·Alloy·ChainSpec·parent·transaction을 고정하고 fork·target·integer·transaction cap을 payload·consensus·TxPool 경로에 재생한 뒤 rollback과 ADR까지 연결하는 하나의 운영 판단입니다. 이를 나누면 같은 1 wei mismatch의 발견과 복구 증거가 끊깁니다.",
    sharedGate:
      "Header·eligibility·receipt·balance·rollback parity를 먼저 통과합니다. 통과한 run에서만 계산 비용과 payload wait를 비교하며 현재 대상 환경 결과는 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-eip4844": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "Blob B₀에서 C₀·π₀·h₀를 만들고 transaction과 sidecar로 나눈 뒤 개수·reference·KZG proof 세 조건으로 다시 결속하는 하나의 제출 검증 메커니즘입니다. Pool 입장, 저장 수명, Blob fee, reorg 재편입은 별도 자식 글이 맡으므로 이 글을 다시 나누면 같은 index 0 사례의 생성과 검증이 끊깁니다.",
    sharedGate:
      "EIP-4844 v0, Reth v2.8.1과 Alloy v2.5.0에 고정해 B₀ 131,072 bytes, C₀·π₀ 48 bytes, h₀ 32 bytes와 세 검증 조건만 설명합니다. EIP-7594 v1, 장기 데이터 가용성, 롤업 실행 정확성이나 대상 환경 성능으로 확대하지 않습니다.",
  },
  "blockchain/reth-payload-builder": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-28",
    rationale:
      "forkchoiceUpdated에서 payloadId·active job·현재 txpool 실행·best 교체·getPayload resolve까지는 한 후보 생성 메커니즘입니다. Release·설정 변경에서 fault를 재생하고 rollback·SLO·ADR을 판단하는 작업은 환경별 운영 결정이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 Reth v2.8.1 commit d763342f와 고정 Engine API snapshot을 사용합니다. Parent·attributes는 job identity에 고정되지만 build 시도마다 현재 txpool iterator를 새로 얻는 실제 경계를 유지하며 대상 환경의 성능이나 release 승인을 주장하지 않습니다.",
    targetRoutes: [
      "blockchain/reth-payload-builder",
      "blockchain/reth-payload-builder-validation",
    ],
  },
  "blockchain/reth-payload-builder-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-28",
    rationale:
      "한 run manifest에서 release·ChainSpec·parent·attributes·raw transaction·clock을 고정하고 request·resource·execution·resolve·restart fault를 재생한 뒤 rollback과 ADR까지 연결하는 하나의 운영 판단입니다. 나누면 같은 result bundle의 발견과 복구 증거가 끊깁니다.",
    sharedGate:
      "Payload bytes·roots·receipts·typed status·restart·rollback parity를 먼저 통과합니다. 통과한 run에서만 build·resolve latency와 resource·value를 비교하며 현재 대상 환경 결과는 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-provider": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "H1000의 account A와 slot K 한 조회에서 state selector, retained memory/history/pending source, memory→DB snapshot 순서, execution overlay와 history fallback, typed failure까지는 한 읽기 메커니즘입니다. Flush·reorg·prune fault와 rollback·SLO·ADR은 대상 환경의 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 영속 tip 995와 memory 996~1,000, DB balance 10·overlay 7을 같은 H1000 anchor에서 추적하고 account deletion·slot zero·normal absence·StateAtBlockPruned를 구분합니다. 대상 node의 성능이나 release 승인은 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-provider", "blockchain/reth-provider-validation"],
  },
  "blockchain/reth-provider-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "한 run manifest에서 latest·retained·historical·pending 기준선을 만들고 flush overlap·partial persistence·reorg·prune·missing evidence·restart를 재생한 뒤 격리·rollback·비용·ADR까지 연결하는 하나의 운영 판단입니다. 같은 hash query receipt를 나누면 fault와 최종 결정의 연결이 끊깁니다.",
    sharedGate:
      "Reth v2.8.1/SHA·Storage V1/V2·prune/persistence·fixture·filesystem·workload를 고정하고 value·root·proof·typed outcome과 restart·rollback parity를 먼저 통과합니다. 통과한 run에서만 p50/p95/p99·CPU·I/O·RTO를 비교하며 현재 결과는 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-pipeline": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "Checkpoint 99에서 target 250까지 stage dependency, bounded batch, output·checkpoint commit과 reverse unwind를 추적하는 부분은 하나의 Pipeline 메커니즘입니다. Commit 경계 종료·invalid input·reorg fault와 rollback·SLO·ADR은 대상 환경의 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 Reth v2.8.1의 default stage set과 Pipeline runner에 고정하고 99·250·64는 설명용 가정으로만 사용합니다. 운영 fault 결과나 처리량 우위는 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-pipeline", "blockchain/reth-pipeline-validation"],
  },
  "blockchain/reth-pipeline-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "한 run manifest에서 stage별 golden receipt를 만들고 commit 전후 종료, invalid input, 250→140 unwind를 재생한 뒤 격리·rollback·비용·ADR까지 연결하는 하나의 운영 판단입니다. 같은 run evidence를 다시 나누면 fault와 결정의 연결이 끊깁니다.",
    sharedGate:
      "Reth v2.8.1/SHA·stage set·threshold·prune·fixture·storage snapshot·runtime을 고정하고 output·checkpoint·root·restart·rollback parity를 먼저 통과합니다. 통과한 run에서만 blocks/s·CPU·I/O·RTO를 비교하며 결과가 없으면 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-block-execution": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-28",
    rationale:
      "부모 상태와 활성 fork를 고정하고 pre·본문 순서의 transactions·post를 실행해 BlockExecutionResult와 BundleState를 만든 뒤 별도 commitment 검증으로 넘기는 부분은 하나의 메커니즘입니다. Release 비교·장애 주입·rollback·SLO·ADR은 대상 환경의 운영 판단이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 Reth v2.8.1 commit d763342f, Alloy EVM 0.39.0과 revm-database 43.0.1에 고정합니다. 두 송금과 수수료는 설명용 fixture이며 대상 환경의 성능이나 복구 결과를 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-block-execution", "blockchain/reth-block-execution-validation"],
  },
  "blockchain/reth-block-execution-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-28",
    rationale:
      "한 run manifest에서 정상·REVERT·invalid·state edge·fork·commitment mismatch·crash·reorg를 재생하고 candidate 격리·rollback·재진입·ADR까지 연결하는 하나의 운영 판단입니다. 같은 evidence bundle을 나누면 첫 divergence와 복구 증거가 끊깁니다.",
    sharedGate:
      "Result·BundleState·post-validation·state root와 restart·rollback parity를 먼저 통과합니다. 통과한 run에서만 latency·CPU·memory·DB read를 비교하며 현재 대상 환경 결과는 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-net": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "후보 endpoint가 ECIES identity, Hello capability와 ETH Status를 거쳐 active session이 되고 종료 뒤 자원을 회수하는 과정은 하나의 피어 세션 메커니즘입니다. Release·설정 변경을 비교하고 장애·rollback·ADR을 판단하는 일은 대상 환경의 운영 결정이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 Reth v2.8.1 commit d763342f와 devp2p snapshot 2c19a28에 고정합니다. Capability 집합은 Reth 통합 테스트의 입력이며 endpoint와 chain 호환성은 흐름을 설명하기 위한 가정입니다. 대상 환경의 성능이나 복구 결과는 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-net", "blockchain/reth-net-validation"],
  },
  "blockchain/reth-net-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "한 run manifest에서 후보·identity·capability·Status·자료 교환 결과를 기준선과 대조하고 fault, restart, rollback, 재진입과 ADR까지 연결하는 하나의 운영 판단입니다. 같은 session receipt를 나누면 첫 차이와 복구 증거의 연결이 끊깁니다.",
    sharedGate:
      "Reth tag·commit·features·network config·ChainSpec·peer corpus·clock·seed·fault schedule을 고정하고 active outcome, 종료 이유, slot·queue 정리와 rollback parity를 먼저 통과합니다. 통과한 run에서만 latency·CPU·memory·goodput을 비교하며 현재 결과는 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-precompiles": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "주소 0x02의 CALL이 활성 fork registry, SHA-256 gas gate와 output 변환을 지나는 과정은 하나의 메커니즘입니다. Release·dependency·backend를 비교하고 장애·rollback·ADR을 판단하는 일은 대상 환경의 운영 결정이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 Reth v2.8.1 commit d763342f와 revm-precompile·handler 43.0.3에 고정합니다. abc 3 bytes·frame gas 100·비용 72·남은 gas 28은 설명용 fixture이며 대상 환경의 성능이나 복구 결과를 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-precompiles", "blockchain/reth-precompiles-validation"],
  },
  "blockchain/reth-precompiles-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "한 run manifest에서 fork registry, gas 경계, 정상·malformed vector, backend fault·restart를 재생하고 candidate 격리·rollback·재진입·ADR까지 연결하는 하나의 운영 판단입니다.",
    sharedGate:
      "Registry·status·gas·output·fault·restart·rollback parity를 먼저 통과합니다. 통과한 run에서만 latency·calls/s·CPU·memory를 비교하며 현재 대상 환경 결과는 proposed·미측정으로 남깁니다.",
  },
  "blockchain/reth-rpc": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "지갑의 getBalance와 합의 클라이언트의 newPayloadV4를 같은 실행 클라이언트에 넣고, listener 분리·public state read·JWT before dispatch·PayloadStatus·forkchoice handoff·경계별 실패까지 한 좌표에서 추적합니다.",
    sharedGate:
      "Reth v2.8.1 commit d763342f와 Execution APIs commit 03911ffc에서 확인한 protocol·source 경계만 설명합니다. Rate limit·방화벽·SLO·release gate는 대상 환경의 실무 판단으로 분리합니다.",
  },
  "blockchain/reth-exex": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "103~105가 103′~105′로 바뀌는 한 reorg를 notification old/new branch, manager channel delivery, 파생 DB·ExExHead 확정, FinishedHeight, WAL finalization, slow-consumer backpressure와 persisted-head catch-up까지 이어서 추적합니다. 모두 같은 canonical 변화가 서로 다른 상태 owner를 통과하는 연속 메커니즘이므로 한 개념 글에서 설명합니다.",
    sharedGate:
      "Reth v2.8.1 commit d763342f에서 확인한 ExEx source 경계만 설명합니다. Node-level delivered를 extension durable commit으로 확대하지 않고, 외부 효과·대상 환경 queue 임계값·배포·장애 대응·release 판단은 별도 실무 범위로 남깁니다.",
  },
  "blockchain/reth-mev": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-30",
    rationale:
      "Parent P 위의 local payload L과 설명용 external bids 5·9·7이 준비되는 한 slot을 역할 분리, 병렬 readiness, Builder API header/body exchange, context validation, deadline-aware selection, blinded 서명과 non-delivery까지 이어서 추적합니다. 모두 같은 proposal decision을 서로 다른 owner가 통과시키는 연속 메커니즘이므로 한 개념 글에서 설명합니다.",
    sharedGate:
      "Builder specifications 78a5546d, mev-boost 203bb965, rbuilder 6037fa72에서 확인한 규격·source 경계만 설명합니다. 설명용 value를 실측 수익으로 확대하지 않고 relay 선택·cutoff·수익·배포·release 판단은 별도 실무 범위로 남깁니다.",
  },
  "blockchain/reth-sync": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-29",
    rationale:
      "CL이 모르는 head를 보낸 한 사례가 SYNCING·자료 요청·짧은 구간 다운로드 또는 backfill·stage checkpoint·unwind·live 복귀·ExEx 알림 경계까지 이어집니다. 절 수는 많지만 모두 같은 후보 block의 연속된 상태 전이이므로 나누면 각 글에서 시작 상태와 writer 교대를 다시 설명해야 합니다.",
    sharedGate:
      "Reth v2.8.1 commit d763342f와 고정 Engine API snapshot에서 확인한 상태 전이까지만 설명합니다. 특정 하드웨어의 동기화 시간·처리량·운영 배포 판단은 이 개념 글의 결론으로 사용하지 않습니다.",
  },
  "blockchain/reth-txpool": {
    action: "split",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "Alice T7·T8와 Bob T4가 validator outcome, 네 subpool, sender-head ordering, canonical commit과 reorg 재주입을 지나는 과정은 한 TxPool 메커니즘입니다. 공격 입력·restart·resource pressure를 재생하고 rollback·비용·ADR을 판단하는 일은 대상 환경의 운영 결정이므로 별도 실무 글로 분리했습니다.",
    sharedGate:
      "개념 글은 Reth v2.8.1 source에 고정하고 Valid·Invalid·Error, Pending·BaseFee·Queued·Blob, sender별 nonce dependency와 old-only transaction 재검증을 설명합니다. 대상 환경의 처리량·메모리·복구 결과나 release 승인은 주장하지 않습니다.",
    targetRoutes: ["blockchain/reth-txpool", "blockchain/reth-txpool-validation"],
  },
  "blockchain/reth-txpool-validation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-27",
    rationale:
      "한 run manifest에서 transaction별 golden receipt를 만들고 invalid input·nonce gap·replacement flood·fee repricing·reorg·restart·resource pressure를 재생한 뒤 격리·rollback·재진입·ADR까지 잇는 하나의 운영 판단입니다. 이를 다시 나누면 같은 거래 hash의 fault와 복구 증거가 끊깁니다.",
    sharedGate:
      "Reth v2.8.1/SHA·ChainSpec·PoolConfig·head schedule·raw corpus·runtime을 고정하고 validation outcome·subpool reason·sender dependency·builder sequence·restart·rollback parity를 먼저 통과합니다. 통과한 run에서만 latency·throughput·memory를 비교하며 현재 결과는 proposed·미측정으로 남깁니다.",
  },
  "crypto/mpc": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "같은 4,3,5의 조각을 덧셈·곱셈·재공유·고정 원문까지 연결하고 결과 공개가 드러내는 관계를 함께 설명합니다. DKG는 별도 목적의 같은 합산 모형으로 비교하고 Shamir·보간·Paillier의 일반 정본은 재사용합니다.",
    "sharedGate": "고정 원문 split/recombine·4,489개 한 조각 분포와 세 실제 프로세스의 35 출력, 독립 차수·상수항·반례를 검토합니다. 390/1440 수식·네 장면·12패널 및 6+4와 실행 경계를 확인합니다."
  },
  "gpu/cuda-basics": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "실제본문의64개사례와S→B→0…7흐름을확인하고역할표·원문근거·관측경계만보강했습니다. 64개·thread37·lane5·주소148B·유효768B. CC6.0+sector범위와원본50000/256설정을분리.",
    "sharedGate": "기초6·심화4답anchor대조,고정원문SHA,28수치검산,390/1440코드패널및화면실제검수.실측성능을주장하지않습니다."
  },
  "gpu/gpu-arch-hopper": KEEP("TMA·cluster·precision feature를 같은 Hopper compatibility gate 아래 비교하는 generation overview입니다."),
  "gpu/hw-gpu-comparison": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-28",
    rationale: "GPU 한 장에 가중치가 들어간 뒤에도 요청별 기록을 담을 공간이 더 필요하다. 같은 작업을 소비자용과 데이터센터용 카드에 맡겨 이 여유와 통신 비용을 비교해야 가격과 성능을 해석할 수 있다.",
    sharedGate: "표기 용량 24 GB에서 가중치 22 GB를 뺀 2 GB로 여덟 요청까지 처리할 수 있는지 본다. 정확한 모델명, 정밀도, 배치, 서비스 목표를 맞춘 뒤 메모리와 소프트웨어 지원, 전력 한도, DCGM·Xid 기록과 실측 결과를 비교한다.",
  },
  "gpu/b300-switchless-network": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-11-02",
    rationale: "물리 port, full-mesh 수량, 두 logical /30, peer-aware GID, exact HCA, collective와 cable-loss는 8노드 고정 topology의 종속된 한 acceptance path입니다.",
    sharedGate: "28개 physical edge·56개 logical path가 manifest와 맞고 2→4→8노드에서 intended RDMA transport, correctness 0 error, p95 baseline과 physical cable-loss 영향을 통과하는지 확인합니다.",
  },
  "gpu/gpu-interconnects": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-11-02",
    rationale: "PCIe·NVLink·NVSwitch는 1 GiB buffer가 같은 GPU domain, 같은 host, remote host로 갈 때 실제 통과하는 경로를 비교하는 한 질문입니다. 편도 raw rate·pair topology·node 밖 HCA 경계를 나누면 같은 transfer 사례와 병목 판정을 각 글에서 다시 세워야 합니다.",
    sharedGate: "같은 GPU·GPU/NIC pair에서 negotiated PCIe speed·width, PIX/PXB/PHB/SYS·NUMA 경로, P2P capability와 message-size별 bandwidth·latency를 대조합니다. Remote path는 network raw ceiling과 application p95·p99를 따로 기록하고, topology 표기를 실측값으로 대신하지 않습니다.",
  },
  "gpu/rdma-roce": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-08",
    rationale: "Memory registration에서 queue pair·GID·RoCE packet·GPUDirect까지는 한 remote memory operation의 control path와 data path입니다. 분리하면 같은 timeout을 여러 층에서 중복 설명하게 됩니다.",
    sharedGate: "동일한 endpoint·GID·MTU·queue 설정에서 RDMA read/write를 재현하고 NIC·PFC/ECN·drop/retry counter를 같은 시각에 수집해 ping 성공과 RDMA 성공을 구분합니다.",
  },
  "gpu/gpu-collective-network": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-12",
    rationale: "Rank 계약, node 내부 경로, node 밖 fabric과 NCCL 측정은 collective 한 번이 가장 느린 rank 때문에 끝나지 않는 사건의 연속 단계입니다. 2026-10-12에 더한 NVLS 절은 새 concept가 아니라 busbw 보정식의 point-to-point 전제가 깨지는 사례라 같은 측정 단계에 둡니다(section 9→10). 개별 transport의 상세는 interconnect·RDMA 글로 재사용합니다.",
    sharedGate: "같은 rank placement·message size·collective에서 2→4→전체 node로 늘리며 NCCL correctness·algbw·busbw와 NIC/switch counter를 대조하고 느린 rank와 재시도 경로를 분리합니다.",
  },
  "gpu/hw-memory": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-28",
    rationale: "프로세서의 읽기 요청이 모듈에 닿는 경로로 채널 구성, 대역폭과 지연을 설명한다. 오류 기록이 실제로 어느 모듈을 가리키는지까지 확인해야 장애가 난 서버를 다시 쓸지 결정할 수 있다.",
    sharedGate: "모듈 16개와 채널 8개의 배치를 대조하고 같은 장비의 슬롯, 용량, 속도, 랭크와 NUMA 위치별 대역폭을 확인한다. 정정한 오류가 늘어난 슬롯을 찾아 격리하고 교체한 뒤 다시 부하를 걸어 결과를 확인한다.",
  },
  "gpu/hw-network": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-08",
    rationale: "Frame에서 Ethernet path·goodput·queue와 장애 counter까지는 application request가 link-up 상태에서도 손실되는 한 경로입니다. RDMA와 collective의 특수 계약은 별도 글로 유지합니다.",
    sharedGate: "동일 flow의 address·route·MTU·link·queue를 확인하고 application goodput과 NIC error/drop/retransmit counter를 같은 구간에서 수집해 nominal link rate와 실제 전달률을 구분합니다.",
  },
  "gpu/hw-nvme-storage": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-28",
    rationale: "같은 명령이 장치에서 호스트까지 가는 길을 따라가면 장착 규격과 전송 대역폭, 대기시간이 각각 어디서 한계를 갖는지 알 수 있다. 장시간 부하에서 열과 쓰기 수명이 달라지는 조건도 같은 장치로 시험한다.",
    sharedGate: "모델과 펌웨어, 네임스페이스, PCIe 연결 폭을 기록한다. 사전 부하 뒤 지속 전송률과 지연 시간의 99백분위수, 온도, 마모도, 오류 기록을 함께 읽고 온도에 따른 속도 제한과 통로의 한계를 구분한다.",
  },
  "gpu/hw-storage-comparison": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-28",
    rationale: "다시 만들 수 있는 임시 자료와 반드시 복구할 기록을 나눈 뒤 저장 장치를 고른다. 연결 방식, 쓰기 수명, 고장 중 성능과 복원 시험은 모두 작업 중단으로 잃을 자료의 범위를 따지는 데 필요하다.",
    sharedGate: "같은 파일 목록과 클라이언트 수, 입출력 패턴을 두고 캐시가 비었을 때와 찼을 때, 정상·고장·재구축 중의 성능을 나눠 잰다. 노드 하나를 잃은 뒤 마지막으로 완성한 체크포인트를 복원해 데이터 손실과 복구 시간을 확인한다.",
  },
  "gpu/hw-server-vs-desktop": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-28",
    rationale: "같은 작업을 멈추지 않고 이어 가려면 어떤 장비가 필요한지 묻는다. 메모리와 확장 장치에 필요한 자원을 계산한 뒤 운영체제가 멈췄을 때 복구할 수 있는지도 확인한다.",
    sharedGate: "같은 장비에서 GPU·NIC·NVMe의 실제 PCIe 연결 폭과 NUMA 위치, 메모리 오류 기록, BMC 원격 제어를 살핀다. A와 B 전원 경로가 독립적인지 확인하고 한 경로에 장애가 났을 때 복구 과정을 재현한다.",
  },
  "gpu/hw-power-cooling": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-01",
    rationale: "Wall power가 열로 바뀌고 A/B feed와 air/liquid path로 빠져나가는 과정은 rack 한 개의 N−1 운영 한계를 구하는 단일 energy-flow 질문입니다. 전기와 냉각을 떼면 같은 부하의 보존 관계가 사라집니다.",
    sharedGate: "고정 workload에서 wall·PDU power, inlet·component temperature, clock·throttle과 유효 작업량을 동기화하고 feed·fan·pump 하나를 잃은 뒤 남은 전력·열 제거 경계와 복구를 확인합니다. 전력 제한 예제의 50J/건과 44.4J/건은 같은 구간의 서버 입력과 정상 완료율로 계산합니다.",
  },
  "gpu/cuda-persistent-kernels": KEEP("Persistent thread 정의→work queue 계약→static/dynamic 배분→release gate가 하나의 device-side scheduling 학습 단위입니다. CUTLASS tile scheduler는 이 정의의 구체 사례로만 링크하며 별도 prerequisite로 만들지 않아 순환을 피합니다."),
  "gpu/cuda-register-pressure": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "보존할값의수요가배치상한과spill경로및실제시간으로이어지는하나의질문입니다.",
    "sharedGate": "같은37/128·320의1280예약·12/4blocks·75/62.5%를본문·Viz·원문대입·문제에서맞추고,96/256·spill바이트·tail분모를독립계산합니다.",
    "targetRoutes": [
      "gpu/cuda-register-pressure"
    ]
  },
  "isms-aml/isms-security-infra": {
    action: "rename",
    status: "implemented",
    reviewedAt: "2026-08-27",
    rationale: "UTM·firewall·IDS/IPS·SIEM 제품 나열보다 zone enforcement→detection/observation→correlation→release라는 실제 arc가 제목의 중심이어야 합니다.",
    targetRoutes: ["isms-aml/isms-security-infra"],
  },
  "ai/model-vram-budgeting": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-08-29",
    rationale:
      "Weight footprint에서 KV cache, runtime headroom을 거쳐 device sweet spot 판정까지가 하나의 VRAM 예산 계산 절차입니다. 2026-08-29 보강으로 owned concept가 9개, section이 10개로 늘었지만 quantization level tradeoff·2-way GPU 분배·dense vs MoE decode bandwidth는 모두 같은 예산 계산의 서로 다른 입력 축이며, tensor/pipeline parallel 세부 구현은 ai/tensor-and-pipeline-parallel-inference, MoE routing 세부는 ai/moe-routing-and-load-balancing으로 이미 분리돼 있습니다.",
    sharedGate:
      "같은 model config·hardware profile에서 quantization level·GPU 구성별 VRAM 소요와 device capacity 대비 여유를 한 receipt로 비교합니다.",
  },
  "ai/qwen38-flash-next-architecture": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-24",
    rationale:
      "closure 1,715줄 중 808줄이 6개 Viz이고 본문은 6 section·concept 7개로 keep 범위다. 선택·배선·조회·회계·요청 상태는 같은 공개 config 하나를 읽는 연속된 질문이라 나누면 각 글이 config 설명을 중복하게 된다. 2026-09-24 재검토에서 줄 수 변화는 JSX 단어 중간 줄바꿈 정리 1줄뿐임을 확인했다.",
    sharedGate:
      "Qwen3.8-Flash-Next 공개 config revision과 transformers qwen4_exp f62dc9bf2c90 스냅샷 하나만 근거로 삼는다. 서빙 런타임 구현과 실측이 필요한 주제는 이 글에 넣지 않고 별도 글로 분리한다.",
  },
  "gpu/consumer-gpu-moe-communication-gap": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-08",
    rationale:
      "개조·인터커넥트·MoE 통신·완화 기법은 48GB 4090으로 MoE를 서빙할 때 용량 증가가 통신 병목을 해결하지 못하는 한 사건의 연속 단계입니다. 현장 드릴은 같은 카드의 inventory·전력·오류·실제 serving trace로 그 경계를 닫습니다.",
    sharedGate:
      "카드 스펙과 link bandwidth는 공식 문서와 PCIe 규격으로만 계산하고, 개조 상태의 power·temperature·error와 target MoE tail latency를 실물에서 확인하지 않은 안정성·수율·처리량은 주장하지 않습니다.",
  },
  "gpu/nvidia-nca-aiio-study-guide": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-08",
    rationale:
      "현행 시험 범위, 목표별 evidence map과 P0 실습 순서는 ‘자격의 폭을 현장 증거로 바꾸는가’라는 한 판단을 이룹니다. 개별 hardware·network·storage·facility의 깊이는 기존 정본으로 연결해 중복하지 않습니다.",
    sharedGate:
      "공식 Study Guide의 목표마다 16-GPU 사례 설명, 실제 명령 또는 계산, 정상·실패 판독과 P0 산출물 링크가 있고 Associate 자격과 실제 구축 경험의 주장이 분리되는지 확인합니다.",
  },
  "ai/dinov3-self-supervised-backbone": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "closure 1,771줄 중 상당 부분이 6개 상호작용 Viz와 모바일 정적 흐름이고 본문은 6 section·concept 7개입니다. 직속 부모인 Vision Transformer의 patch sequence에서 시작해 두 학습 목표·dense 저하·Gram anchoring·사후 적응·평가 경계까지 한 이미지의 연속 상태를 추적하므로, 나누면 각 글이 teacher와 손실 구성을 반복해야 합니다. 2026-10-25 전체 재작성 뒤에도 한 질문을 닫는 단위가 유지됨을 확인했습니다.",
    sharedGate:
      "DINOv3 기술 보고서와 facebookresearch/dinov3 커밋 11c58638 스냅샷만 근거로 삼는다. 다른 자기지도 방법과의 벤치마크 비교나 재현 실측은 이 글에 넣지 않는다.",
  },
  "ai/sam3-promptable-concept-segmentation": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위이며 closure 대부분이 6개 Viz다. 과제 정의·채점·구조·영상·데이터는 '개념 이름으로 분할한다'는 한 질문의 연속 단계라 나누면 각 글이 과제 정의를 다시 세워야 한다.",
    sharedGate:
      "SAM 3 논문과 facebookresearch/sam3 커밋 660a5e9e 스냅샷만 근거로 삼는다. 다른 분할 모델과의 벤치마크 비교나 자체 실측은 이 글에 넣지 않는다.",
  },
  "ai/image-embedding-pipeline": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "closure 1,385줄 중 상당 부분이 6개 상호작용 Viz이며 본문은 6 section·concept 7개입니다. 2026-10-26 재작성 뒤에도 같은 사진이 전처리·token 출력·pooling·거리·generation 계약·평가를 지나는 한 경로를 추적하므로, 나누면 각 글이 입력과 벡터 계약을 다시 세워야 합니다.",
    sharedGate:
      "reference 구현 스냅샷과 공개 논문만 근거로 삼고, 특정 데이터셋의 검색 성능 실측은 이 글에서 주장하지 않는다.",
  },
  "ai/image-text-contrastive-pretraining": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "closure 1,309줄 중 상당 부분이 5개 상호작용 Viz이며 본문은 6 section·concept 7개입니다. 2026-10-26 재작성 뒤에도 paired batch의 같은 similarity matrix를 softmax와 sigmoid가 다르게 읽고 batch·zero-shot으로 이어지는 한 경로이므로, 나누면 비교의 공통 입력과 경계를 반복해야 합니다.",
    sharedGate:
      "원 논문 두 편과 transformers 커밋 f62dc9bf2c90 구현만 근거로 삼고, 두 손실의 성능 우열을 자체 실측으로 주장하지 않는다.",
  },
  "ai/vision-backbone-selection": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-25",
    rationale:
      "본문 6 section·concept 8개·closure 1,428줄에서 같은 상품 사진 요청을 입력·출력 계약→후보 경계→paired probe→재색인 비용→결정 기록까지 추적합니다. 각 절을 나누면 같은 요청과 비교 조건을 반복해야 하므로 한 글로 유지합니다.",
    sharedGate:
      "계열 비교는 각 원 논문의 자기보고를 정성 요약한 범위로만 쓰고, 특정 모델 간 벤치마크 수치나 자체 실측을 이 글에서 주장하지 않는다.",
  },
  "ai/multi-component-finetuning-vram": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 상주 집합·원장·어댑터 한계·사전계산·판정은 하나의 예산 계산 절차를 이루는 단계라 나누면 각 글이 같은 네 갈래 구분을 다시 세워야 한다.",
    sharedGate:
      "diffusers 커밋 82f175e0 학습 예제와 명시한 예시 구성의 산술만 근거로 삼고, 특정 모델의 실측 VRAM 수치를 주장하지 않는다.",
  },
  "gpu/ai-accelerator-vendor-comparison": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-28",
    rationale: "70B 모델을 실행하는 한 요청에 가중치와 캐시가 들어가는지부터 확인한다. 후보의 전력, 연결 방식, 소프트웨어 조건과 응답 시간을 같은 요청으로 비교해야 선택의 근거가 남는다.",
    sharedGate: "동일한 모델과 토크나이저 해시, BF16, 문맥 32K와 동시 요청 8개를 쓴다. 정확도와 기능을 확인하고 컴파일·대체 실행 기록, 첫 토큰 지연과 이후 토큰 간격의 95백분위수, 처리량, 전력, 복구 결과를 대조한다. 실행하지 않은 시험은 측정값으로 쓰지 않는다.",
  },
  "gpu/server-cpu-lineup-comparison": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-28",
    rationale:
      "여러 가속기와 네트워크 장치를 한 호스트에 연결하는 사례로 레인과 메모리 채널을 센다. 실제 전처리 작업에서 필요한 코어와 소켓 간 통신까지 살펴야 같은 코어 수를 가진 CPU를 구분할 수 있다.",
    sharedGate:
      "필요한 176레인을 보드 배선도와 대조하고 lscpu, lspci, numactl 결과에서 GPU와 NIC의 연결 폭과 메모리 위치를 확인한다. 공개 사양과 호스트 부하를 걸어 얻은 측정값을 구분한다.",
  },
  "gpu/datacenter-site-readiness": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-08",
    rationale:
      "반입·하중·전력·냉각·내진은 rack이 하역장부터 설치 위치로 이동해 통전되는 한 site-readiness 절차입니다. 분야별 계산은 다르지만 같은 drawing revision과 hold point에서 함께 닫혀야 합니다.",
    sharedGate:
      "포장 치수·중량, 이동 경로, floor load, single-line diagram과 cooling connection을 같은 approved drawing revision에 묶고, 공개 예시를 현장 허용치나 규정 승인으로 확대하지 않습니다.",
  },
  "saas/edge-request-defense-pipeline": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 층별 비용 기울기가 글 전체의 단일 논지라 층을 나누면 각 글이 같은 비용 논증을 다시 세워야 한다.",
    sharedGate:
      "사업자 공개 문서와 프로토콜 규격에 적힌 범위만 근거로 삼고, 비공개 모델·신호와 제품별 설정값은 이 글에서 확정하지 않는다.",
  },
  "saas/anycast-delivery-continuity": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 경로·서버·판정·변경 네 층이 하나의 장애 시간 합을 나눠 갖는 구조라 나누면 각 글이 같은 시간 분해를 다시 세워야 한다.",
    sharedGate:
      "인용 논문의 측정 대상과 사업자 공개 문서의 범위를 벗어난 일반화를 하지 않고 검사 주기·단계 비율의 구체 값을 권고하지 않는다.",
  },
  "saas/private-access-inbound-closure": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 두 축이 서로를 보완해야 결론이 서는 구조라 나누면 각 글이 나머지 축을 다시 세워야 한다.",
    sharedGate:
      "사업자 공개 문서와 인용 문헌의 범위를 벗어난 제품 일반화를 하지 않고 자격 증명 수명·판정 신호의 구체 값을 권고하지 않는다.",
  },
  "ai/onprem-k8s-inference-platform": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "본문은 7 section·concept 7개로 keep 범위다. 선택의 자리·복제 단위·고정 총량이 하나의 이전 결정을 함께 떠받치는 구조라 나누면 각 글이 같은 전제를 다시 세워야 한다. 2026-10-14에 더한 2단 scheduling 절은 같은 선택기가 요청마다 무엇을 보는지(prefix hash 사슬·tokenizer 일치)를 닫는 절이라 새 concept 없이 이 글에 둔다.",
    sharedGate:
      "공개 프로젝트 문서에 적힌 구조까지만 근거로 삼고 구현별 성능·성숙도 평가와 구체 설정값 권고를 하지 않는다.",
  },
  "ai/generative-measurement-controls": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 네 가지 검증이 하나의 절차를 이루고 서로를 근거로 삼아 나누면 각 글이 같은 검증 틀을 다시 세워야 한다.",
    sharedGate:
      "수치는 모두 '가정'이라고 밝힌 설명용 값이며 측정 결과가 아니고, 임계값은 표본 규모의 한계를 함께 밝힌다.",
  },
  "ai/masked-edit-verb-routing": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 동작 분류·모델 성향·마스크 극성·지표 스케일이 하나의 라우팅 결정을 함께 떠받치므로 나누면 각 글이 같은 표를 다시 세워야 한다.",
    sharedGate:
      "수치는 '가정'이라고 밝힌 설명용 값이며 절대 임계값이나 모델 실력 평가로 일반화하지 않는다.",
  },
  "ai/removal-is-not-inpainting": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 범주 판정·대체 도구·도구 계약·조합 기각이 하나의 결론을 함께 떠받치므로 나누면 각 글이 같은 실패 사례를 다시 세워야 한다.",
    sharedGate:
      "정량 실패율을 주장하지 않고, 설계와 문헌 초록으로 확인한 범위까지만 기각 조건을 서술한다.",
  },
  "ai/roi-resolution-identity-budget": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 토큰 예산·유효 구간·크롭·마스크·확대 지표가 모두 하나의 해상도 결정을 떠받치므로 나누면 각 글이 같은 예산 논증을 다시 세워야 한다.",
    sharedGate:
      "수치는 설명용 가정이며 토큰 계산은 관계만 보이고 확대 순위는 소스 의존임을 밝힌다.",
  },
  "ai/reference-identity-pose-separation": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 결합 발견·대체 경로·자세 신호 한계·역할 분리가 하나의 구성을 함께 만들므로 나누면 각 글이 같은 제거 실험을 다시 세워야 한다.",
    sharedGate:
      "세기·구간의 구체 값은 주장하지 않고 직접 재는 순서만 제시한다.",
  },
  "ai/generative-identity-diversity": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 세 번의 정정이 하나의 서사로 이어지고 각 절이 앞 절의 결론을 뒤집는 구조라 나누면 그 연결이 끊긴다.",
    sharedGate:
      "수치는 설명용 가정이며 증류 원인은 실험 설계로 가르는 순서만 제시한다.",
  },
  "ai/negative-result-3d-face-control": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-09-11",
    rationale:
      "본문은 6 section·concept 7개로 keep 범위다. 세 라운드가 하나의 합격 기준을 공유하고 각 절이 앞 절의 결과를 재해석하는 구조라 나누면 그 연결이 끊긴다.",
    sharedGate:
      "3차원 형태 제어 일반이 불가능하다는 주장이 아니며 수치는 설명용 가정임을 밝힌다.",
  },
  "firms/why-firms-exist": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "회사에서 직접 처리할 일의 수는 외부에 맡길 때와 회사 안에서 조정할 때의 비용을 함께 놓아야 정할 수 있다.",
    "sharedGate": "여섯 가지 일을 나누어 맡긴 모든 경우를 비교한다. 3개와 4개의 총비용이 모두 18일 때 큰 쪽을 택하는 가정을 바꾸면 어떻게 달라지는지 살핀다."
  },
  "firms/scale-and-cost-structure": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "같은 부품 주문을 어떤 설비에 맡길지 결정하려면 준비 비용과 개당 비용을 합쳐 수량별로 비교해야 한다.",
    "sharedGate": "주문 10개와 80개에서 두 방식의 비용이 같은지 확인하고 11개와 81개에서 더 싼 쪽이 바뀌는지 다시 계산한다."
  },
  "firms/market-power-and-markup": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-27",
    "rationale": "값을 내렸을 때 이익이 늘어나는지 알려면 추가 주문으로 생긴 매출과 비용을 같은 수량에서 비교해야 한다.",
    "sharedGate": "3개를 10에 팔 때 이익 9와 4개를 9에 팔 때 이익 8을 검산한다. 추가 매출 6이 추가 비용 7에 못 미치는 이유를 기존 세 개의 가격 변화로 설명한다."
  },
  "devices/pn-junction-and-rectification": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 접합에서 확산과 고정 이온의 전기장이 평형을 만든 뒤 같은 장벽에 세 전압을 거는 단일 경로입니다. 전류식과 방향 비대칭은 이 경로의 계산입니다.",
    "sharedGate": "0/.251 mA/12.03 mA/−1 pA와 47.869배를 검산하고 Shockley의 면적당 성분을 총 단자 전류로 옮기는 면적 조건을 확인합니다."
  },
  "devices/mos-capacitor-and-inversion": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "절연된 전극의 전기장과 실리콘의 전자 공급 경로를 분리해 한 표면의 상태와 전하 수를 구합니다. 소자의 명칭은 구조의 역할을 이해한 뒤 붙입니다.",
    "sharedGate": "C0.3453 pF,Q−0.17265 pC,N1.0776×10⁶,5 nm에서0.6906 pF를 계산하고 정적 반전 전하의 공급 조건을 확인합니다."
  },
  "devices/mosfet-regions-and-transfer": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 채널의 입구·출구 전하가 달라지는 이유에서 시작해 선형식과 포화식의 연결 및 근사 한계까지 따라갑니다. 같은 소자의 영역 비교이므로 하나의 글로 유지합니다.",
    "sharedGate": "0.18/.48/.5/.5 mA,0.8Vov에서96%,게이트2 V의1.125 mA를 검산하고 포화 경계의 고전계 근사 한계를 설명합니다."
  },
  "devices/switching-energy-and-leakage": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 출력의 충전·방전 왕복에서 공급·저장·발열을 맞추고 같은 왕복의 초당 횟수로 평균 전력을 구합니다. 누설은 같은 공급선에서 별도 원인의 항으로 더합니다.",
    "sharedGate": "Q33 pC,공급108.9 pJ,충전·방전 각각54.45 pJ,동적10.89 µW·합14.19 µW,5 pF의5.445 µW를 검산합니다."
  },
  "circuits/resistance-and-power-dissipation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "등가저항으로 전체를 계산한 뒤 원래 연결로 돌아와 개별 발열과 실제 부품 정격을 읽는 한 부품 선택 과정입니다.",
    "sharedGate": "회로를 줄여 전원 7.2 mA를 구한 뒤 세 부품의 전력 합 86.4 mW를 검산하고 Vishay 표준 100 mW·확장 125 mW의 조건을 구분합니다."
  },
  "circuits/storage-elements-and-transients": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "저장 상태가 한 번의 스위치 뒤 어떻게 이어지는지 같은 공급·저항 조건으로 비교합니다. 전압과 전류의 서로 다른 연속성을 비교하려고 두 첫 차수 회로를 한 글에서 다룹니다.",
    "sharedGate": "RC 1 ms의 3.16 V와 RL 1 ms의 3.16 mA, 에너지12.5 µJ, RC 1% 도착4.605 ms를 검산하고 R 두 배의 반대 시간 상수 변화를 설명합니다."
  },
  "circuits/steady-state-and-impedance": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 RC의 시간 파형을 복소 진폭으로 옮겨 한 번 계산하고 실제 파형의 크기와 지연으로 돌아오는 단일 경로입니다.",
    "sharedGate": "ZC=−j1000 Ω, 전체 크기1414 Ω, 전류3.54 mA, 출력3.54 V·−45°·지연0.785 ms를 같은 입력에서 대조합니다."
  },
  "circuits/frequency-shaping-and-bode": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 RC의 주파수 응답식을 여러 속도와 로그 눈금에 반복 적용합니다. 출력점 변경은 같은 분배 법칙에서 통과 방향이 바뀌는 경계를 확인합니다.",
    "sharedGate": "fc159.15 Hz, 0.995/0.707/0.0995, 경계→열 배의 −17.03 dB와 고주파 −20 dB/dec 근사를 구분합니다."
  },
  "circuits/feedback-gain-and-stability": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 음의 되먹임 연결에서 안정된 배율과 변하는 입력의 지연을 함께 판단합니다. 두 극은 별도 주제를 확장하는 대신 직류 해만으로 알 수 없는 경계를 보입니다.",
    "sharedGate": "정적 배율100/11·100/51, 교차78.154·212.590 rad/s, 위상 여유59.282°·27.885°와 단극 비교95.739°를 검산합니다."
  },
  "semiconductors/wafer-and-planar-process": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 단면을 만드는 두 개방 단계가 각각 원자 입구와 전극 자리를 맡는 이유를 추적합니다. 원문 보호 조건과 거리 계산을 같은 단면에서 연결하기 위해 단일 글로 유지합니다.",
    "sharedGate": "104µm·12µm,대안110µm·15µm,큰 접촉창2µm에서정렬3µm를뺀−1µm를검산하고 원문 청구항1(e)의 덮개 보존과 대조합니다."
  },
  "semiconductors/lithography-and-resolution": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 연결 창을 빛으로 기록하고 아래 층에 옮기는 과정에서 크기와 상대 위치를 별도로 검사합니다. 같은 창을 유지해야 CD와 오버레이를 혼동하는 이유와 한계가 드러나므로 한 글로 유지합니다.",
    "sharedGate": "CD96.5·72.375·48.25nm과 정렬여유40/10/−10nm을 검산하고 ASML공식Rayleigh식과 두 층 정렬 정의에 같은 값을 적용합니다."
  },
  "semiconductors/doping-and-thermal-budget": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 원자 분포를 두 번 가열하여 누적 열 예산·폭·깊이별 농도·접합 깊이를 연결합니다. 공급을 유지하는 비교도 같은 경계 조건을 바꿔 무엇을 다시 계산해야 하는지 보여 줍니다.",
    "sharedGate": "B1=3.6e−11,B2=7.2e−11cm²,a120→207.846nm,표면0.57735·240nm깊이0.0183→0.1522·접합257.516→418.585nm를 검산합니다."
  },
  "semiconductors/interconnect-and-rc-delay": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 출력이 시작·끝 용량을 충전하는 두 경로에서 원문의π식과 저항별 합을 비교합니다. 길이·재료 변화는 동일 회로의 항별 민감도이므로 함께 읽어 전체 지연과 한 항의 제곱 증가를 구별합니다.",
    "sharedGate": "25+49=60+14=74ps,무배선10ps,길이2배158ps,저항만69.8·용량만44·둘다41.3ps와 단일극50%시간6.931ps를 검산합니다."
  },
  "semiconductors/yield-defect-and-packaging": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "동일1000개후보에서결함0개확률과뒤단계조건부비율을연결합니다. 면적·밀도변경은첫확률의민감도이며패키지시험은분모가바뀌는지점을보여주므로단일수율흐름으로유지합니다.",
    "sharedGate": "e−0.1=0.904837,면적4의0.67032·밀도0.2의0.818731,기댓값904.837→886.741을 검산하고P(A)P(B|A)의분모를대조합니다."
  },
  "embedded/mcu-memory-map-and-registers": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "주소와 값의 역할, 값 준비·핀 기능·출력 허용의 독립 조건을 먼저 그린 뒤 실제 SDK 함수에 gpio5를 대입합니다. CTRL override를 모두 보존한다는 오해를 고치고 SET/CLR의 한계와 SIO 원자 별칭 예외를 설명했습니다.",
    "sharedGate": "0x20 및 세 SIO 주소·CTRL주소를 검산하고 두 SET 쓰기의0x61과 전체 덮어쓰기 손실을 비교했습니다."
  },
  "embedded/interrupts-and-latency-budget": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "핀 쪽 사건과 NVIC pending을 별도로 그리고 같은 사건을 소거→콜백→일반 작업으로 추적합니다. SDK가 콜백 전에 소거하는 사실과 이중 소거의 새 에지 손실 가능성을 교정했습니다. ISR 카운터로 합쳐진 사건을 복원할 수 없는 한계와 관측 최댓값/보장 상한도 구별했습니다.",
    "sharedGate": "정수몫2/8=0,8<<(4*2)=0x800; ISR73·읽기113·완료493·여유507, 대기600에서1053·초과53을 검산했습니다."
  },
  "embedded/timers-and-sampling": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "정한 목표 시각과 실제 변환 시각을 나누고 aliasing의 두 입력을 같은 샘플에 대응했습니다. 실제 time.c의 부호 분기와 adc_read의 START_ONCE→READY→result에 같은 사례를 넣었습니다.",
    "sharedGate": "10 ms 간격, 중심1.65 V·진폭1 V의30/70 Hz가 같은 이상 샘플을 만듭니다. 목표10000 µs·시작10400·종료10420에서 다음 목표20000/20420을 비교합니다. PicoSDK2.2.0 a1438dff time.c500–509·171–191, adc.h175–182와 RP2040§4.6·4.9; 고정 원문3파일 및 LICENSE 동일. cos12값·전압6값·시각9계산·원문SHA4 동일 가정 수치와 실제 보드 실행은 구분합니다."
  },
  "embedded/serial-buses-and-tradeoffs": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "요청·응답 역할을 먼저 그리고 실제 i2c_write/read의 nostop·restart_on_next·STOP·반환 길이1/4를 따라갑니다. 측정 주기 안의 상승 시간을 중복 가산하던 경계를 바로잡았습니다.",
    "sharedGate": "7비트 센서0x48의 위치0x10에서12/34/56/78을 받는 가정. 주소W90/R91,7묶음63클록,400kHz157.5us,추가스트레칭200→357.5us. NXP UM10204Rev7§3.1.6·3.1.10그림13과 PicoSDK a1438dff i2c.c133–164·218–246·287–315·338–345. 고정원문2파일+LICENSE 동일. 주소비트·클록시간·SPI40us·UART347.2us·쓰기/읽기분기검산 가정 수치와 실제 보드 실행은 구분합니다."
  },
  "embedded/scheduling-and-real-time": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "작업 준비·실행·완료를 먼저 그리고 실제 준비 목록 선택과 절대 목표 계산에 대입했습니다. CPU 실행C와 대기 포함 응답R을 구분하고 우선순위 상속이 남은2ms를 없애지 않는 이유를 설명했습니다.",
    "sharedGate": "한 코어 제어C1/P5/prio3·센서C2/P10/D4/prio2·로그C3/P50/prio1. CPU46%,센서완료3/5ms. 이전목표0/현재3 또는12/증분10. FreeRTOSV11.2.0 commit0adc196d tasks.c194–209·2385–2428·6652–6690, 헤더·MIT라이선스 원본3개 SHA 동일. 실보드 벤치마크/전원차단 실행아님."
  },
  "embedded/firmware-update-and-recovery": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "시험 요청·실제 기능 검사·확정·재시작을 분리했습니다. 실제 MCUboot 상태 표와 pending/confirmed·boot_set_next 및 진행 복원에 같은 v1/v2를 대입했습니다. 기대 해시 신뢰,키 보호,보안 카운터와 복귀 충돌을 보강했습니다.",
    "sharedGate": "가정4MiB4096KiB=256+1536+1536+768. v1보존·v2TEST·미확정REVERT/확정NONE. scratch조각 v2보관→v1이동→v2배치. MCUbootv2.2.0 commit2d61c318 bootutil_public.c105–150·523–570·684–698·729–743,swap_scratch.c50–122·618–778;헤더·설계문서·Apache라이선스 원본5개 SHA 동일. 실보드 벤치마크/전원차단 실행아님."
  },
  "labor/wage-floor-natural-experiment": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-28",
    "rationale": "한 가게가 일할 시간을 정하는 사례로 임금 총액의 변화와 한계비용, 최저시급의 효과를 비교한다. 같은 사례에서 정수 선택과 연속 모형을 구분한 뒤 실제 고용 자료로 결론을 어디까지 내릴 수 있는지 살핀다.",
    "sharedGate": "연속 모형의 수입 13n−n²/2, 정수 예의 12.5n−n²/2, 임금 총액 n max(F, n+3)과 경계 19/3·8·13을 대조한다. 논문 표 3의 행별 표본과 반올림, 표 7의 로그계수와 비교 추세 가정을 본문과 그림, 연습문제에서 확인한다."
  },
  "labor/measuring-the-spread": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-28",
    rationale:
      "열 사람이 100달러를 나누는 두 사례로 로렌츠 곡선을 그리고 넓이로 지니계수를 구한다. 두 곡선이 교차하는 지점을 함께 봐야 한 숫자로 비교할 때 어떤 차이가 사라지는지 알 수 있다.",
    sharedGate:
      "로렌츠의 218쪽 사례에서 다섯 사람의 누적액이 모두 40달러인지, 넓이 비가 0.120과 0.144인지 확인한다. 214쪽 프로이센 표의 누적값과 넓이 비 0.357과 0.394도 그림과 식, 연습문제에서 대조한다.",
  },
  "macro/why-per-head-stalls": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "인구와 식량이 늘어나는 속도를 비교하고 한 사람에게 돌아가는 몫을 계산한다. 뒤의 절은 같은 예에서 어느 가정이 바뀌면 결과가 달라지는지 묻는다.",
    sharedGate:
      "인구와 식량을 각각 700만 명과 700만 명분으로 시작한다. 25년마다 인구가 두 배, 식량은 700만 명분씩 늘면 100년 뒤 한 사람 몫이 처음의 5/16이 되는지 계산한다.",
  },
  "macro/what-the-price-level-hides": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "같은 거래를 돈이 쓰인 횟수와 상품별 거래액으로 각각 더한다. 두 합계가 같아도 물가 변화의 원인을 하나로 정할 수 없는 이유를 살핀다.",
    sharedGate:
      "500만 달러에 연 20회를 곱한 결과와 빵·석탄·옷감 거래액을 합한 결과가 모두 1억 달러인지 확인한다.",
  },
  "macro/who-counts-as-unemployed": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "한 사람이 구직을 멈추면 인원수와 비율이 어떻게 달라지는지 살핀다. 같은 사례에 네 지표를 적용해야 각 분모에 누가 들어가는지 비교할 수 있다.",
    sharedGate:
      "취업자 60명과 실업자 9명에 취업자 중 시간 관련 불완전취업 7명, 잠재 노동력 8명을 표시한다. LU1과 LU2의 분모는 69명, LU3과 LU4의 분모는 77명인지 확인한다.",
  },
  "macro/what-ricardo-assumed": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-27",
    rationale:
      "네 가지 노동량으로 교역 방향을 설명하려면 물건은 이동해도 자본은 쉽게 움직일 수 없다는 가정이 어디에 쓰이는지 확인해야 한다.",
    sharedGate:
      "영국 100·120과 포르투갈 90·80의 단위를 통일해 상대 비용을 비교한다. 자본도 옮길 수 있다고 가정하면 어떤 결론을 다시 따져야 하는지 찾는다.",
  },
  "testimony/speeches-were-reconstructed": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "한 문단에 적힌 두 방법과 그 뒤의 두 어긋남이 '이 책의 어느 문장을 어디까지 믿을 수 있는가'라는 한 질문을 푼다. 연설 쪽만 떼면 재구성이 예외처럼 보이고, 사건 쪽만 떼면 저자가 왜 두 방법을 나눠 썼는지가 사라진다.",
    sharedGate:
      "1권 22절의 같은 문단에서 연설 칸의 두 제약과 사건 칸의 세 단계, 어긋남의 두 원인이 본문·Viz·연습문제에서 일치하는지로 판정한다.",
  },
  "testimony/told-but-not-believed": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "세 설명·꼬리표·두 의무·범위 선언이 '믿지 않으면서 적은 문장을 어떻게 읽는가'라는 한 질문의 네 부품이다. 꼬리표를 떼면 세 설명이 모순으로 보이고, 범위 선언을 떼면 두 의무의 분리가 한 대목의 변명과 구별되지 않는다.",
    sharedGate:
      "7권 148~152절의 같은 세 설명과 152절의 두 의무·범위 문장이 본문·Viz·연습문제에서 일치하는지로 판정한다.",
  },
  "testimony/the-writer-was-there": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "목격의 한계·치우침 공개·나눠 읽기·증인·독자 제약이 '당사자의 기록을 어디까지 믿을 수 있는가'라는 한 질문의 다섯 부품이다. 목격의 한계를 떼면 나머지 네 장치가 왜 필요한지가 사라지고, 증인과 독자를 떼면 나눠 읽기 요청이 저자의 선의에만 기대게 된다.",
    sharedGate:
      "서문 1·4·8·11·12절의 같은 진술(두 실패와 동기, 자기 소개, 나눠 읽기 요청, 티투스 증언, 겪어 아는 독자)이 본문·Viz·연습문제에서 일치하는지로 판정한다.",
  },
  "record-numbers/how-the-army-was-counted": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "숫자의 출처·절차·해상도·단위 오차가 '적힌 수를 어디까지 쓸 수 있는가'라는 한 질문의 네 부품이다. 절차를 떼면 해상도를 계산할 근거가 없고, 단위 오차를 떼면 절차를 아는 것이 곧 신뢰라는 오독이 남는다.",
    sharedGate:
      "7권 60절의 같은 절차(1만 명·원·배꼽 높이 담·채움 되풀이)와 170만이 본문·Viz·연습문제에서 일치하고, 1만 × 170 = 1,700,000의 환산이 어긋나지 않는지로 판정한다.",
  },
  "record-numbers/what-the-total-cannot-tell": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "재료·종류 표시·끝자리·검산이 '계산이 적힌 총계를 어디까지 쓸 수 있는가'라는 한 질문의 네 부품이다. 재료를 떼면 끝자리의 출처를 되짚을 수 없고, 검산을 떼면 계산을 적어 두는 일의 값이 드러나지 않는다.",
    sharedGate:
      "7권 184~187절의 같은 재료와 소계(241,400 · 36,210 · 240,000 · 517,610 · 2,317,610 · 2,641,610 · 5,283,220)가 본문·Viz·연습문제에서 일치하고, 5,283,220 ÷ 48 = 110,067 나머지 4가 어긋나지 않는지로 판정한다.",
  },
  "record-numbers/numbers-that-command": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "답의 꼴·같은 사다리·네 종류·물가 읽기가 '명령하는 숫자에서 무엇을 읽을 수 있는가'라는 한 질문의 네 부품이다. 사다리를 떼면 두 조항의 신분별 금액 기준을 비교할 수 없고, 물가 읽기를 떼면 측정 숫자와 섞어 쓰는 오독이 남는다.",
    sharedGate:
      "196~199·209~217·221~223조의 같은 금액(1마나·값의 절반·10·5·2·5·3·2)과 202조의 채찍 60대, 273조의 하루 품삯이 본문·Viz·연습문제에서 일치하는지로 판정한다.",
  },
  "inference-from-sources/ruins-mislead": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "치우친 걸름·방향·규칙·적용이 '남은 것에서 지난 일을 어떻게 추정하는가'라는 한 질문의 네 부품이다. 방향을 떼면 규칙이 한쪽만 막는 것으로 읽히고, 적용을 떼면 같은 규칙이 전해지는 수를 따지는 데에도 쓰인다는 사실이 사라진다.",
    sharedGate:
      "1권 10절의 같은 사고실험(기초만 남음·두 배)과 같은 수치(1,200척·120명·50명)가 본문·Viz·연습문제에서 일치하고, (120+50)÷2 = 85가 어긋나지 않는지로 판정한다.",
  },
  "inference-from-sources/the-gap-was-made": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "지움·번호·공백의 범위·돌아온 조각이 '사람이 만든 공백에서 무엇을 읽을 수 있는가'라는 한 질문의 네 부품이다. 번호를 떼면 복원 판단이 이름표에 실린다는 사실이 사라지고, 돌아온 조각을 떼면 공백이 메워질 때의 자격 문제가 남지 않는다.",
    sharedGate:
      "Johns 판의 같은 기술(다섯 단 지움·다시 다듬음·열일곱째 단의 첫 글자·35개 조항 추정·아시리아 사본의 세 조항)이 본문·Viz·연습문제에서 일치하고, 65와 100의 차이는 35지만 사이의 빈 번호는 34개임을 구분하는지로 판정한다.",
  },
  "inference-from-sources/naming-the-past": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-03",
    rationale:
      "여러 이름·이름에서 떠오른 기대·붙은 구조·번역어가 '읽는 쪽이 무엇을 들여오는가'라는 한 질문의 네 부품이다. 기대를 떼면 이름의 차이가 호칭 문제로만 보이고, 구조와 번역어를 떼면 들여오는 일이 표제에서 끝나는 것처럼 읽힌다.",
    sharedGate:
      "Johns 판의 같은 대목(본문 끝의 '올바름의 판결들', 머리말의 열두 장과 Ninu ilu sirum, 아시리아의 이름, 표제와 1~282조 번호)이 본문·Viz·연습문제에서 일치하는지로 판정한다.",
  },
  "business/business-model-cashflow": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "한 판매자가 상품을 사는 날부터 대금을 받는 날까지 따라가야 매출과 현금 잔액이 달라지는 이유를 알 수 있다. 같은 주문을 중개했을 때 누가 매출을 얼마로 잡는지도 이 거래를 기준으로 비교한다.",
    "reviewedAt": "2026-12-28",
    "sharedGate": "100건을 팔기 7일 전에 지급한 120만 원이 판매 뒤 14일까지 총 21일간 묶인다. 고객 결제액 200만 원에서 수수료 6만 원을 뺀 194만 원이 입금되는지, 중개 계약에서는 누가 상품을 통제하는지 본문과 그림에서 확인한다."
  },
  "business/shop-unit-economics": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "커피 한 잔에서 남는 돈으로 월 고정비를 채우는 계산을 끝까지 따라간다. 배달 주문과 점주 노동, 개업비까지 같은 가게의 손익을 기준으로 살핀다.",
    "reviewedAt": "2026-12-28",
    "sharedGate": "잔당 6천 원에서 재료·포장·결제 비용 2천 원을 빼면 4천 원이 남는다. 월 고정비 800만 원을 채우려면 2천 잔이 필요하고 1,500잔이면 200만 원이 모자란다. 개업비 회수는 따로 계산한다."
  },
  "business/shop-site-selection": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "한 점포 후보의 통행량을 구매 건수로 환산하고 필요한 주문 수와 비교한다. 같은 후보지의 용도와 설비까지 확인해야 그곳에서 실제로 가게를 열 수 있는지 판단할 수 있다.",
    "reviewedAt": "2026-12-28",
    "sharedGate": "하루 통행인 1천 명 중 5%가 들어오고 그중 40%가 사면 20건이다. 수요가 10건으로 줄 때와 비교하고 관찰 시간대, 영업 허용 용도, 설비 조건이 같은지 확인한다."
  },
  "business/shop-fitout-and-opening": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "한 점포에서 배기 공사가 추가된 사례로 개업 비용과 일정이 바뀌는 과정을 살핀다. 계약할 때부터 개업 후와 퇴거 시점까지 비용을 누가 부담하는지도 함께 확인한다.",
    "reviewedAt": "2026-12-28",
    "sharedGate": "기본 공사비 4천만 원과 추가 800만 원의 합계가 세 차례 지급액 1천만 원, 2천만 원, 1천800만 원의 합계와 같은지 확인한다. 매출이 없는 30일의 임차료와 퇴거 때의 비용은 따로 본다."
  },
  "property/commercial-lease-and-rent": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "상가 임대차의 경제적 본질은 임차인이 일정 기간 공간을 쓰는 대신 고정 현금흐름과 원상복구 의무를 부담하고, 임대인은 공실·수선·보증금 반환 위험을 지는 교환입니다.",
    "reviewedAt": "2026-10-04",
    "sharedGate": "3절의 가정 금액과 단위가 7절의 경로와 8·9절 원문 적용, 연습문제에서 일치하는지 확인합니다. 3천만 원을 맡긴 점주는 3년 뒤 정산 잔액을 청구할 수 있습니다."
  },
  "property/shop-transfer-and-goodwill": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "점포 양도 대금은 시설·재고·고객 관계의 가치와 임대차 지위, 영업 허가·채무 인수 여부가 섞여 보이므로 각각의 소유자와 동의권자, 인도 시점을 분리해야 합니다.",
    "reviewedAt": "2026-10-04",
    "sharedGate": "3절의 가정 금액과 단위가 7절의 경로와 8·9절 원문 적용, 연습문제에서 일치하는지 확인합니다. 3천300만 원을 시설·재고·영업 기회로 나눠 실사합니다."
  },
  "property/shop-closure-and-restoration": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "점포 폐업은 영업 중단, 직원·고객·공급자·세금 채무, 임대차 종료, 시설 철거와 원상복구, 보증금 반환을 서로 다른 상대방과 순서대로 정산하는 과정입니다.",
    "reviewedAt": "2026-10-04",
    "sharedGate": "3절의 가정 금액과 단위가 7절의 경로와 8·9절 원문 적용, 연습문제에서 일치하는지 확인합니다. 3천만 원 보증금에서 실제 채무와 복구액을 확인한 뒤 잔액을 받습니다."
  },
  "business/franchise-incentives": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "한 점포가 매출을 올렸을 때 본부와 점주의 장부에 어떻게 나뉘어 기록되는지 따라간다. 수수료와 재료 구매 조건에 따라 두 주체가 어떤 선택을 할지 같은 매출로 비교한다.",
    "reviewedAt": "2026-12-28",
    "sharedGate": "월매출 3천만 원의 5%인 로열티 150만 원을 본부의 수입과 점주의 비용으로 각각 기록한다. 재료비와 수수료가 바뀌었을 때 어느 장부의 잔액이 달라지는지 그림과 연습문제에서 맞춰 본다."
  },
  "property/land-development-residual": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "개발 가능성은 등기상의 소유와 다르며 허가·용적·기반시설·분양가격·금융비용의 조건을 거꾸로 계산한 잔여액이 토지에 지불할 수 있는 값의 상한을 만듭니다.",
    "reviewedAt": "2026-10-04",
    "sharedGate": "3절의 가정 금액과 단위가 7절의 경로와 8·9절 원문 적용, 연습문제에서 일치하는지 확인합니다. 100억 원에서 비용 70억 원과 요구 이익 15억 원을 빼면 15억 원입니다."
  },
  "business/supply-chain-bargaining": {
    "action": "keep",
    "status": "reviewed",
    "rationale": "한 제품의 최종 가격이 부품, 조립, 물류와 판매에 어떻게 나뉘는지 따라간다. 주문 조건이 달라지면 규격과 판매처를 정하는 힘에 따라 각 단계가 부담할 비용도 바뀐다.",
    "reviewedAt": "2026-12-28",
    "sharedGate": "최종 가격 100달러와 조립국 수출액 60달러를 나눠 본다. 다른 투입이 없다는 가정에서 수입 부품 40달러를 뺀 국내 몫은 20달러다. 가상의 관세 6달러를 누구에게 넘기는지 경우별로 대조한다."
  },
  "markets/funds-etfs-and-etns": {
    "rationale": "순자산을 나눈 값과 거래소에서 사고판 값을 구분한다. 가격이 비슷해 보여도 투자자가 가진 권리와 지급을 책임지는 주체가 어떻게 다른지 비교한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "순자산 1억 원을 1만 좌로 나눈 값은 1만 원이다. 매수가 1만 100원과 매도가 1만 1천 원을 기준으로 비용 차감 전 이익이 900원, 수익률이 약 8.91%인지 계산한다.",
    "action": "keep"
  },
  "markets/forwards-and-futures": {
    "rationale": "밀값을 미리 정한 빵집의 자금 계획은 같은 거래를 선도와 선물로 나눠 가격을 언제 정산하는지 비교해야 세울 수 있다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "톤당 30만 원으로 100톤을 정해 놓고 현물 가격이 35만 원과 25만 원일 때 차액의 방향을 확인한다. 현물 구입비와 중간 정산액을 분리한다.",
    "action": "keep"
  },
  "markets/options-and-asymmetric-payoffs": {
    "rationale": "행사하는 편이 유리한 옵션에서 손실을 볼 수 있는지는 행사로 받는 금액과 이미 지불한 구입비를 같은 단위로 맞춰야 판단할 수 있다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "행사가 100과 구입비 8을 놓고 만기 주가 108에서 손익이 0인지 확인한다. 주가 120에서 행사 가치 20과 순이익 12를 구분한 뒤 100주로 환산한다.",
    "action": "keep"
  },
  "markets/swaps-and-credit-risk": {
    "rationale": "변동금리 대출의 이자를 고정할 수 있는지는 대출과 스왑에서 같은 기준으로 오가는 이자를 맞춰 봐야 알 수 있다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "원금 10억 원을 기준으로 6000만 원과 4000만 원의 차이를 구한다. 기준금리가 어긋날 때 가산 금리 1%가 남는 경우를 대조한다.",
    "action": "keep"
  },
  "risk/margin-collateral-and-leverage": {
    "rationale": "하나의 수치 사례에서 담보와 증거금은 최종 손익보다 먼저 현금을 요구한다의 지급·조건·한계를 순서대로 추적합니다.",
    "reviewedAt": "2026-10-04",
    "status": "implemented",
    "sharedGate": "층위0의 숫자를 층위4와 원문 적용5·6 및 연습문제에서 같은 단위로 계산하고, 손익·현금시점·국가별 범위를 일치시킵니다.",
    "action": "keep"
  },
  "macro/global-capital-and-policy": {
    "rationale": "원화로 벌어 달러로 갚는 회사의 상환 부담이 어디서 왔는지 밝히려면 원금과 이자, 환율을 같은 장부에서 대조해야 한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "1억 달러를 원화로 환산한 차이 200억 원과 연 이자 72억 원의 증가분 32억 원을 나눠 적는다. 새 차입으로 잘못 읽은 금액은 환산 전 장부에 맞춰 고친다.",
    "action": "keep"
  },
  "macro/narratives-and-market-regimes": {
    "rationale": "연간 전망을 근거로 주가가 올랐을 때 실제로 회사가 얼마를 벌었는지 보려면 자금 유입과 첫해 현금을 구별해야 한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "전망 150과 첫해 현금 105를 대조하고, 회사 가치가 1000에서 1875로 올라간 경우에도 지분율이 변하면 한 주의 가치가 달라지는지 계산한다.",
    "action": "keep"
  },
  "institutions/insurance-risk-pooling": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "보험은 많은 가입자의 보험료를 모아 일부의 약정 손실을 지급하는 위험 풀이고, 가격에는 예상 사고액뿐 아니라 운영비·자본·불확실성이 포함되며 대형 공통 충격은 다시 밖으로 넘겨야 합니다.",
    "sharedGate": "1천 명이 한 해 10만 원씩 내면 총 1억 원입니다(가정). 그해 20명에게 각 300만 원을 지급한다면 총 6천만 원이 나갑니다. 돈의 차이는 4천만 원입니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "institutions/healthcare-payment-systems": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "의료제도는 재원을 누가 모으고 위험을 누가 묶으며 어떤 가격표로 의료기관에 지급하는지를 분리해야 비교할 수 있고, 환자의 진료비 지불액만으로 의료 서비스의 총비용을 알 수 없습니다.",
    "sharedGate": "한 번의 진료에 의료기관이 받는 총액을 10만 원, 환자가 내는 금액을 2만 원, 공동 재원에서 지급하는 금액을 8만 원으로 놓습니다(가정). 이는 특정 국가의 본인부담률이 아닙니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "institutions/how-to-read-a-country": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "국가의 생산·자금·생활·권력·정보를 같은 질문으로 추적하고, 통계의 지역 범위와 시점을 확인한 뒤 이야기를 검증합니다.", "sharedGate": "(가정) 수출 100·수입 중간재 60·외화 부채 30·정부 적자 5의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "infrastructure/electricity-grid-and-power": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "전력 시장은 전기를 생산하는 설비, 같은 순간 수요와 공급을 맞추는 운영자, 송배전망을 소유하는 주체, 요금을 내는 사용자의 장부가 겹칩니다.",
    "sharedGate": "오후 한 시간 동안 한 발전소는 100MWh를 만들 수 있고, 먼 공장으로 보내는 길은 그 시간에 80MWh까지만 통과시킨다고 놓습니다(가정). 공장이 원하는 양은 100MWh입니다. 손실과 다른 이용자는 우선 생략합니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "infrastructure/food-chain-and-prices": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "식품의 소비자가격은 농가 출하 가격에 가공·저장·운송·소매의 비용과 협상력을 더한 결과이며 각 단계의 재고와 폐기 위험이 다릅니다.",
    "sharedGate": "같은 품질의 식품 한 단위가 모두 판매된다고 놓습니다(가정). 농가 출하액 100원에 선별·저장 단계 30원, 운송 단계 20원, 소매 단계 50원이 더해져 소비자가 200원을 냅니다. 세금은 생략하고 추가 금액에는 각 단계의 비용과 이익이 함께 들어 있습니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "infrastructure/water-utility-and-tariffs": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "수도는 취수한 물의 양뿐 아니라 정수·배관·누수·위생 처리와 저소득층 접근을 함께 지불해야 하는 공공 서비스입니다.",
    "sharedGate": "한 해 정수·운영에 60, 배관 교체에 30이 필요하다고 놓습니다(가정). 서비스에 필요한 자원은 합계 90입니다. 정부가 취약 가구를 대신해 요금 10을 내면 가구는 80, 정부는 10을 내서 공급자가 90을 받습니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "infrastructure/transport-access-and-land-value": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "교통 투자는 차량 속도뿐 아니라 사람이 일자리·학교·서비스에 도달하는 범위와 그 이익이 임대료로 이동하는 과정을 함께 바꿉니다.",
    "sharedGate": "통근이 편도 60분에서 35분으로 줄고 한 달에 20일 출근한다고 놓습니다(가정). 편도 절약은 25분, 한 달 편도 합계는 500분입니다. 같은 조건으로 귀가한다면 왕복 합계는 1,000분, 약 16시간 40분입니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "infrastructure/housing-land-and-supply": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "주택 가격과 임대료는 토지 사용권, 인허가, 기반 시설, 건설비, 금융과 지역 일자리 수요가 서로 제약하면서 형성됩니다.",
    "sharedGate": "완성한 집의 예상 판매대금을 10억 원으로 놓습니다(가정). 공사 5억 원, 금융·허가·관련 비용 1억 원, 사업자가 요구하는 정상 이익 1억 원이 필요하면 토지에 지불할 수 있는 금액은 3억 원입니다. 세금과 시간 차이를 이 합계에 반영했다고 단순화합니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "infrastructure/climate-risk-and-exposure": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "홍수·폭염 등 위험을 평가할 때는 자연 현상의 강도, 노출된 사람과 자산, 취약성과 대응 능력을 분리해야 손실과 투자 판단이 가능합니다.",
    "sharedGate": "동일한 홍수가 난 두 지역을 가정합니다. A에는 자산가치 100이 놓여 있고 10%가 손상돼 손실은 10입니다. B에는 자산 300이 있고 20%가 손상돼 손실은 60입니다. 모두 설명용 값이며 단위는 같은 금액 단위입니다(가정). 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "institutions/public-budget-and-taxes": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "공공 예산은 세입·차입으로 모은 돈을 서비스와 이전지출, 투자, 이자에 배분한 약속이며 부담자와 수혜자가 다른 시점과 집단에 걸칩니다.",
    "sharedGate": "세금 80, 새로 빌린 돈 20이 들어온다고 놓습니다(가정). 의료 40, 교육 30, 도로 건설 20, 이자 10을 지급하면 총지출은 100입니다. 기존 빚의 원금 상환과 다른 수입은 없다고 단순화합니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "institutions/education-skills-and-signals": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "교육비 지출은 학습자의 실제 능력 향상, 고용주가 믿는 자격 신호, 직업 연결과 기회 접근에 서로 다른 경로로 영향을 줍니다.",
    "sharedGate": "교육비가 1천만 원이고 취업을 1년 늦추며 그동안 받을 수 있었던 소득이 2천만 원이라고 놓습니다(가정). 교육 뒤 연 임금이 200만 원 높아진다면 학비만 나눠 얻은 5년은 비용의 일부만 회수하는 계산입니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "institutions/media-attention-and-public-belief": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "플랫폼·언론은 정보를 선택·배치하고 관심을 광고주에게 판매하며, 사람의 믿음은 관측 정보뿐 아니라 반복 노출과 신뢰 관계를 통해 바뀝니다.",
    "sharedGate": "게시물 100개 가운데 선택된 10개가 이용자 화면에서 반복 노출된다고 놓습니다(가정). 광고주는 그 화면에서 광고 1천 회 노출을 1만 원에 샀다고도 놓습니다. 실제 플랫폼의 선택 방식이나 단가는 아닙니다. 이 사례를 4절에서 재사용하고 5·6절 원문에 적용했는지 확인합니다."
  },
  "business/shop-daily-operations": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "하루 주문 20건을 결제 내역, 재고, 급여와 통장 기록에서 차례대로 확인한다. 같은 영업일의 기록을 함께 봐야 수량 차이와 지급일 차이가 생긴 원인을 구분할 수 있다.",
    "sharedGate": "20건에 8천 원씩 받은 16만 원에서 수수료 3,200원을 뺀 입금액은 15만 6,800원이다. 재료 25개는 판매 20개, 폐기 1개, 잔여 4개로 맞춘다. 근무 4시간과 실제 정산 시점을 그림과 의사코드에서 대조한다."
  },
  "institutions/population-migration-and-care": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "인구의 출입 장부, 연령 구성, 실제 취업과 돌봄시간을 구분해야 노동·소비·공공서비스의 변화를 읽을 수 있습니다.", "sharedGate": "(가정) 인구 100·출생 2·사망 1·전입 3·전출 2, 20/60/20의 연령 구성, 하루 8시간 중 돌봄 4시간의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "institutions/culture-norms-and-coordination": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "문화의 설명은 국적별 성격 분류가 아니라 공유한 기대·관측·규칙·권리가 실제 협력을 만드는 경로를 확인하는 일입니다.", "sharedGate": "(가정) 가게 10곳×월 2만원, 공동청소비 16만원, 잔액 4만원의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "institutions/evidence-measurement-and-causality": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "측정의 신뢰성, 비교 집단의 적절성, 결과를 일반화할 범위는 서로 다른 질문이며 각각의 근거가 필요합니다.", "sharedGate": "(가정) 각 10가구 A10→8·B10→9kWh/가구·일, 반복측정 8.0·8.1·7.9의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "infrastructure/materials-waste-and-circularity": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "수거율과 실제 회수량, 처리비용과 재원 이전, 재생재료와 새 원료 대체를 구분해야 순환의 효과를 계산할 수 있습니다.", "sharedGate": "(가정) 발생 100kg·수거 80kg·수율 75%·회수 60kg, 처리총비용 12만원·판매수입 6만원의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "gpu/amd-gpu-execution-and-hip": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "실제본문의64개사례와S→B→0…7흐름을확인하고역할표·원문근거·관측경계만보강했습니다. 64개·CDNAwave64·lane37·주소148B. HIP7warpSize32/64근거,CDNA4LDS160KB와원본1024×1024를대조.",
    "sharedGate": "기초6·심화4답anchor대조,고정원문SHA,28수치검산,390/1440코드패널및화면실제검수.실측성능을주장하지않습니다."
  },
  "gpu/hbm-stack-and-memory-requests": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "실제본문의64개사례와S→B→0…7흐름을확인하고역할표·원문근거·관측경계만보강했습니다. HBM3 16×64bit·HBM4 32×64bit, 가정1.024/2.048TB/s·.75ns물량비율.적층높이와데이터폭분리.",
    "sharedGate": "기초6·심화4답anchor대조,고정원문SHA,28수치검산,390/1440코드패널및화면실제검수.실측성능을주장하지않습니다."
  },
  "gpu/gpu-memory-hierarchy-and-roofline": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "실제본문의64개사례와S→B→0…7흐름을확인하고역할표·원문근거·관측경계만보강했습니다. 1/12FLOP/B·83.3GFLOP/s·.768ns물량비율·500KB진행중량.2009Roofline실제논문링크교정 및DRAM경계명시.",
    "sharedGate": "기초6·심화4답anchor대조,고정원문SHA,28수치검산,390/1440코드패널및화면실제검수.실측성능을주장하지않습니다."
  },
  "markets/financial-products-and-claims": {
    "rationale": "거래 상대와 지급 시점을 표시한 장부로 예금과 대출, 투자상품을 읽는다. 원리금과 상환 조건이 달라져 실제 지급액이 달라지는 과정을 같은 원금으로 비교한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "원금 1천만 원을 1년간 연 6%에 빌려 만기에 한 번에 갚으면 이자는 60만 원이다. 매월 말 원금을 균등하게 갚고 월 0.5%로 계산할 때 이자가 32만 5천 원인지 대조한다.",
    "action": "keep"
  },
  "markets/securitization-and-tranches": {
    "rationale": "대출에서 나온 돈을 누가 받을 수 있는지와 손실을 누가 먼저 떠안는지를 같은 장부로 추적한다. 손실이 커질 때 어느 순위까지 영향을 받는지 비교한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "선순위 70억 원, 중순위 20억 원, 후순위 10억 원의 예에서 원금 손실을 8억 원, 15억 원, 35억 원으로 바꾼다. 손실 합계가 보존되고 마지막 경우 선순위 손실도 5억 원인지 확인한다.",
    "action": "keep"
  },
  "banking/repo-and-collateral-funding": {
    "rationale": "증권을 맡겨 자금을 조달하고 이튿날 되사는 거래를 추적한다. 담보 가격이 떨어지거나 만기를 연장하지 못하면 같은 거래에 현금이 얼마나 더 필요한지 계산한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "담보 100억 원, 공제율 5%, 연 3.65%의 조건에서 하루 이자와 환매금을 대조한다. 담보 가격이 90억 원으로 떨어지면 현금과 추가 담보의 필요액을 구분한다.",
    "action": "keep"
  },
  "markets/covered-calls-and-income-funds": {
    "rationale": "분배금을 받은 투자자가 실제로 번 금액을 확인하려면 보유 주식과 매도한 콜의 손익을 합쳐 분배 전후 순자산과 비교해야 한다.",
    "reviewedAt": "2026-12-27",
    "status": "implemented",
    "sharedGate": "한 주와 100주 기준의 지급액을 맞춘다. 처음 100이 분배금 12와 순자산 88로 나뉘면 재투자 전 수익이 0인지 확인한다.",
    "action": "keep"
  },
  "blockchain/hyperliquid": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "한 주문의 서명·체결·수수료·담보·청산과 Core/EVM/외부 자금 이동을 각각의 기록으로 이어야 실제 결과를 알 수 있습니다.",
    "sharedGate": "동일 사례·수량·상태를 본문, 원문 적용, 코드 주석, 기초6·심화4문제에서 보존합니다."
  },
  "blockchain/robinhood-chain-blob-demand": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "블록별 개수·기간 평균·공급 설정·게시자 기여·자료 전송 비용은 다른 계산이며 가정과 관측을 분리해야 합니다.",
    "sharedGate": "동일 사례·수량·상태를 본문, 원문 적용, 코드 주석, 기초6·심화4문제에서 보존합니다."
  },
  "blockchain/rwa-composition": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "기관 토큰의 가치는 발행된 권리, 같은 시각의 자산과 부채, 이전 자격, 실제 매매·상환 경로를 함께 읽어야 설명됩니다.",
    "sharedGate": "동일 사례·수량·상태를 본문, 원문 적용, 코드 주석, 기초6·심화4문제에서 보존합니다."
  },
  "blockchain/ethereum-future-roadmap": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "연구·EIP 문서 상태·업그레이드 포함 단계·네트워크 활성화는 서로 다른 증거로 판정합니다.",
    "sharedGate": "동일 사례·수량·상태를 본문, 원문 적용, 코드 주석, 기초6·심화4문제에서 보존합니다."
  },
  "blockchain/robinhood-chain-settlement": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "빠른 전송 영수증, Ethereum 자료 확정, 브리지 인출 집행, 토큰의 법적 권리를 별도로 연결합니다.",
    "sharedGate": "동일 사례·수량·상태를 본문, 원문 적용, 코드 주석, 기초6·심화4문제에서 보존합니다."
  },
  "blockchain/glamsterdam-block-execution": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "ePBS의 입찰·공개 책임과 BAL의 거래별 상태 자료를 나누어 같은 블록의 지급 조건·가용성·실행 정확성을 검증합니다.",
    "sharedGate": "동일 사례·수량·상태를 본문, 원문 적용, 코드 주석, 기초6·심화4문제에서 보존합니다."
  },
  "ai/flash-attention-io-aware-kernel": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 네 점수의 기준과 두 합을 끝까지 따라가며 중간 저장, 원문 부분합과 FA4 기준 유지가 어떻게 같은 출력을 만드는지 비교합니다. 독립 하드웨어 상세는 기존 정본으로 연결하므로 이 사례의 유도와 실패 조건을 한 글에 유지합니다.",
    "sharedGate": "점수 [1,3,2,5]·값 [2,4,6,8], 출력 7.376113, 잘못 보정한 출력 10.444571, lane 합 1.203438, threshold 3 유지/2 갱신, 128/1.5=85.33 및 32GiB/2TB/s=17.18ms 하한을 본문·6+4·원문 4패널·3장면에서 대조합니다."
  },
  "ai/fast-weight-memory-and-chunkwise-recurrence": {
    "rationale": "두 주소가 같은 2×2 기억을 공유해 간섭하는 사례가 차이 갱신, 그 순서 의존성과 chunk 병렬화, 독립 erase/write를 차례로 요구합니다. 서로 다른 기억 체계의 개론으로 넓히지 않고 같은 행렬의 쓰기·다시 읽기를 원문 끝까지 보존합니다.",
    "sharedGate": "M [[2,0],[1.8,2.4]], k1 (1,0), k2 (.6,.8) → 읽기 (2,1.8)/(1.2,3); 목표 (5,0) 수정 후 k2 (3,1.92); b (.25,1), w (.5,1) → (4,1.35); erase 0 → (7,1.8). 원문 TRANSPOSE_STATE=True와 정규화/scale 조건 고정.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "ai/expert-parallelism-moe-systems": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-06",
    "rationale": "token 37 하나가 두 원격 expert로 이동하고 다시 합쳐지는 같은 경로를 따라 sharding·all-to-all·locality·병목을 차례로 설명합니다. 열 절은 독립 주제를 병렬로 늘어놓지 않고 한 dispatch의 계산, 공식 구현, 실패 조건을 단계별로 검증하므로 한 글로 유지합니다.",
    "sharedGate": "64 expert·8 GPU, GPU 0의 token 37, expert 13/GPU 1과 expert 42/GPU 5, 가중치 0.25/0.75, hidden 4096 FP16, dispatch 16 KiB와 combine 16 KiB를 도입 사례·시각화·본문·기초 6·심화 4문제에서 같은 단위로 보존하고 DeepEP V2.5 고정 소스의 dispatch 계약과 대조합니다."
  },
  "ai/reward-design-for-verifiable-rl": {
    "rationale": "정답 40·오답 60개의 고정 표가 자동 보상의 오류, 검사 빈도와 대상, 실제 학습 신호와 평가 분모를 묶습니다. 작은 원문 형식 함수에 오답 3을 넣어 통과 1을 확인하고 과정 oracle의 적용 범위까지 따져 하나의 보상 설계 질문으로 유지합니다.",
    "sharedGate": "TP 38, FP 12, FN 2, TN 48 → 통과 50%, 정답 40%, precision 76%, recall 95%; [0,0,1,1] 중심화 ±.5; potential 차이 합 0; 고정 format_reward에 형식 준수 오답 3 → 1, 태그 없는 3 → 0.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "ai/world-model-latent-planning": {
    "rationale": "하나의 이동 사례에서 예측·후보 선택·실행·재관측을 분리해야 잠재 표현 오차와 목표 도달을 혼동하지 않습니다. encoder 붕괴와 먼 목표의 한계도 같은 후보의 비교 가능성을 묻는 경계라 같은 글에 유지합니다.",
    "sharedGate": "가정 x 0, 목표 2, H 2, K 1의 4후보 비용 16/4/4/0; 실제 .8 재관측 후 10.24/1.44/1.44/.64, 눈감고 2행동은 1.6으로 예측 2와 .4 차이. LeWM 원문 sum 축·CEM 평균 (1,0)·부록 D의 H 5block/25환경 timestep 전체 실행 조건과 대조.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "crypto/snark-overview": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "Prove에는 공개값 (3,12)와 증인 4가 들어가고 Verify에는 (3,12)와 증거가 들어갑니다."
  },
  "crypto/zk-theory": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "23을 법으로 2의 4제곱은 16이며, 첫 값 12 뒤 질문 2에 응답 7을 보냅니다."
  },
  "crypto/constraint-systems": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "z=(1,3,16,4,12)에서 공개 (3,16), 개인 4, 중간 12를 구분합니다."
  },
  "crypto/polycommit": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "f=X²+2X+3에 위치 4와 답 10, opening 증거를 연결합니다."
  },
  "crypto/fri": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "F17의 16개 위치에서 차수 2는 엄격한 경계 3보다 작습니다."
  },
  "crypto/stark-theory": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "입력 4의 Horner 실행은 1→6→10으로 이어집니다."
  },
  "crypto/nova": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "4배 규칙의 3→12→14에서 둘째 시작은 12여야 하며 11이면 다른 실행입니다."
  },
  "crypto/jolt": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "ADD의 3+4=7은 tracer와 마스크를 적용한 lookup 출력에서 일치합니다."
  },
  "crypto/prover-memory-and-verifier-cost": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 수치 사례를 역할·조건·공식 원문·반례·자원 경계까지 열 단계로 이어 설명하는 하나의 학습 단위입니다.",
    "sharedGate": "256MiB 원본, 두 2GiB 평가표, 512MiB−32B 해시가 겹치면 4.75GiB−32B입니다."
  },
  "blockchain/pq-account": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "하나의0.1 ETH 요청을 검증·nonce·실행·비용·서명 교체와 복구까지 추적합니다. 암호 수학은 새 서명 정본을 재사용합니다.",
    "sharedGate": "동일 요청에서 domain·nonce·서명·호출을 바꿔 검증 실패와 실행 실패를 구분하고 잔액·deposit·nonce·요청 receipt를 함께 대조합니다."
  },
  "crypto/quantum-computing-and-cryptographic-risk": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "진폭의 간섭으로 계산을 설계한다는 원리와 논리·물리 자원의 차이를 알아야 Shor·Grover가 암호에 주는 영향을 판단할 수 있습니다.", "sharedGate": "진폭 0.5 네 개와 15의 주기 4의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "crypto/ml-kem-and-noisy-equations": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "공통 곱의 상쇄로 작은 비트를 복원하고 재암호화로 캡슐을 검증한 뒤, 별도 인증된 프로토콜에서 공유 비밀을 사용합니다.", "sharedGate": "A의 두 행 [2,3]·[4,1], u=[6,5], v=6의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "crypto/post-quantum-signatures": {"action": "keep", "status": "reviewed", "reviewedAt": "2026-10-04", "rationale": "메시지에 결속한 응답을 공개 정보로 재구성하되 마스크·거절·힌트의 조건을 지키며, 해시 기반 서명의 다른 비용과 배포 경계까지 비교합니다.", "sharedGate": "z=[3,3], Az−ct=[6,9]의 숫자와 전제를 본문·그림·문제에서 함께 확인합니다."},
  "crypto/quantum-key-distribution": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "PQC 키 합의·서명과 다른 물리적 키 생성 및 인증 조건을 독립 정본으로 소유합니다.",
    "sharedGate": "12→8→6과 패리티 110·출력시연 01·실제키 0비트를 본문·연습문제·근거 해설에서 함께 대조합니다."
  },
  "ai/agent-memory-lifecycle": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "어제 알아낸 사실이 새 세션에 없는 한 장면에서 메모, 색인, 정리, 틀린 메모, 지시 파일까지 같은 숫자로 이어지는 글이라 나누면 사례를 다시 세워야 한다. 압축은 5장, 사례 운영은 각 사례 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 8턴 12,000 token, 메모 300개 120,000, 정리 뒤 색인 2,250과 읽기 800의 합 3,050, 틀린 포트 112,500 대 9,000을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/deep-learning-overview": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 구체적 사례의 관측부터 계산, 실제 원문, 적용 경계까지 이어지는 순차 학습 질문을 소유합니다. 기존 핵심 유도와 원문 해설 anchor를 보존했습니다.",
    "sharedGate": "네 입력 (0,0),(0,1),(1,0),(1,1)이 같은 중간 계산으로 0,1,1,0을 내는 수치와 선형 계산의 반례를 대조합니다."
  },
  "ai/supervised-learning-loop": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 구체적 사례의 관측부터 계산, 실제 원문, 적용 경계까지 이어지는 순차 학습 질문을 소유합니다. 기존 핵심 유도와 원문 해설 anchor를 보존했습니다.",
    "sharedGate": "두 행의 손실 0.5·2, 평균 gradient −2.5, θ 1→1.25, 새 손실 0.703125를 본문·원문 대입·문제에서 일치시킵니다."
  },
  "ai/train-validation-test": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 구체적 사례의 관측부터 계산, 실제 원문, 적용 경계까지 이어지는 순차 학습 질문을 소유합니다. 기존 핵심 유도와 원문 해설 anchor를 보존했습니다.",
    "sharedGate": "같은 1,200명의 800/200/200 분리, A·B 선택과 test 44/200, 전처리 평균 10 대 전체 평균 15의 누출 경계를 대조합니다."
  },
  "ai/softmax": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 구체적 사례의 관측부터 계산, 실제 원문, 적용 경계까지 이어지는 순차 학습 질문을 소유합니다. 기존 핵심 유도와 원문 해설 anchor를 보존했습니다.",
    "sharedGate": "같은 logits (ln 2,0)에서 확률 (2/3,1/3), max shift와 T=2·1/2 결과가 본문·수식·실제 Viz 계산에서 일치해야 합니다."
  },
  "ai/agent-loop-foundations": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "요청 한 건이 모델 호출 네 번으로 끝나는 과정을 같은 숫자로 따라가는 글이라, 호출·결과·멈춤 이유를 나누면 같은 사례를 다시 세워야 한다. 도구 정의, 워크플로 구분, 긴 작업은 뒤 장이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 호출 4번·도구 실행 3번, 입력 500·760·1,230·1,440(합 3,930), 출력 60·70·60·250, messages 1·3·5·7, 턴 상한 6, 6번째까지 입력 합 7,440을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/agent-control-boundaries": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 페이지 수정 작업에서 모델이 고를 수 있는 일과 런타임이 허용하는 일의 경계를 하나의 실행으로 설명합니다.",
    "sharedGate": "여섯 번 탐색·두 검사·대상 파일 하나의 예에서 계획과 실제 파일 변경 권한이 일치하는지 확인합니다."
  },
  "ai/agent-run-contract": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 실행의 시작 조건·중간 기록·검사·종료를 같은 완료 기준으로 연결합니다.",
    "sharedGate": "두 화면 검사와 재시도 두 번의 조건을 따라 실제 관측으로 성공·실패·한도 도달을 구분합니다."
  },
  "ai/agent-plan-replanning": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 의존 계획의 한 단계 실패가 뒤의 작업과 독립 작업에 주는 영향을 한 사례로 추적합니다.",
    "sharedGate": "A→B→C와 독립 D에서 v3→v4 변경 후 무효화되는 결과와 재검사 범위를 원문 기억 갱신 단계와 대조합니다."
  },
  "ai/agent-delegation-contracts": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 위임 요청의 분할·결과 반환·검증·병합을 하나의 완료 책임으로 설명합니다.",
    "sharedGate": "두 작업의 3건·2건에서 겹친 1건을 빼 4건을 얻고 책임자가 반환물과 원래 요구를 대조합니다."
  },
  "ai/agent-verification": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 산출물의 검사에서 통과 개수·평균 점수·종료 기준이 서로 다른 판단을 맡는 이유를 추적합니다.",
    "sharedGate": "26/27 검사와 평균0.7의 의미를 구분하고 자기 보고·환경 관측·평가기의 오류 상관관계를 확인합니다."
  },
  "blockchain/crypto-theory": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 송금 지시를 숨기고 변조를 막아도 두 번 처리할 수 있다는 사례에서 암호 주장과 사용처 처리를 단계적으로 구분합니다.",
    "sharedGate": "7번 지시로 30원을 보낼 때 내용 보호·변조 거부·중복 지시·원자적 사용처 기록이 각각 맡는 조건을 확인합니다."
  },
  "crypto/discrete-log": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 작은 군에서 정방향 거듭제곱을 만든 뒤 원문의 역방향 탐색으로 원래 지수를 찾는 하나의 문제입니다.",
    "sharedGate": "mod17, g3, Y5의 표와 HAC Algorithm3.56에서 작은 걸음·큰 걸음의 교차 및 반환 지수를 검산합니다."
  },
  "blockchain/evm-fundamentals": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-27",
    "rationale": "하나의 짧은 바이트코드를 읽고 스택·프로그램 위치·남은 비용을 실제 실행 함수까지 따라갑니다.",
    "sharedGate": "60 02 60 03 01 00이 pc0→2→4→5, gas20→17→14→11, 스택 결과5로 이어지는지 고정 execution-specs 원문과 대조합니다."
  },
  "ai/context-instruction-boundaries": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 이메일의 내용이 고객 정보 전송 제안으로 바뀌는 순간에 문서·권한·현재 조건이 담당하는 검사를 따라갑니다.",
    "sharedGate": "문서1통과 고객100건에서 schema1·authorization0이 전송0건으로 이어지는 경로를 공식 OWASP 방어 항목과 대조합니다."
  },
  "ai/agent-failure-modes-and-recovery": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "결제 한 번의 응답 유실을 같은 업무 키로 확인·재시도·인계하는 경로입니다. 일반 실패 분류는 그 결제 복구에 필요한 판단 근거로 연결됩니다.",
    "sharedGate": "order42·10,000원·pay-42에서 응답없음과 미실행을 구분하고 서버의 키 보존 조건을 지켜 중복20,000원 효과를 방지합니다."
  },
  "ai/tool-calling-lifecycle-and-costs": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "도구를 넷으로 늘린 한 사례의 틀린 호출 세 가지를 정의·검사·병렬·오류·설명·비용 순서로 따라가는 글이다. 세 실패가 서로 다른 자리에서 잡힌다는 한 구도를 절마다 이어 쓰므로 나누면 같은 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 도구 4개, 요청 6번, 읽기 80ms 둘의 160 대 80ms, 정의 600+354=954와 5,724 token, 설명 40씩 늘린 6,684 token, 0.5·1·2·2초와 5.5초를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/llm-harness": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "PING32개를 만드는 한 요구에서 모델 제안과 결정적 생성·검사·완료 기록의 역할을 연결합니다. 가정 사례는 같은 계약을 어떤 구성으로 달성하는지 설명합니다.",
    "sharedGate": "PING32개·공백31개·총159자를 검사하고 고정 규칙으로 옮긴 뒤의 통과가 모델의 일반 추론 우위가 아님을 가정 사례로 구분합니다."
  },
  "blockchain/consensus-mechanisms": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 송금 후보를 만들고 유효성을 검사한 뒤 선택·확정하는 과정에서 공개 참여의 영향력 근거를 비교합니다.",
    "sharedGate": "자원10/20/30/40에서70표의정당화와최종확정을구분하고 PoW 성공확률1/16·기대16회를 별도로 검산합니다."
  },
  "blockchain/bft-theory": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 주문의 상충하는 두 표 묶음이 겹치는지를 세어 안전한 결정과 늦은 통신에서의 진행을 연결합니다.",
    "sharedGate": "n4/f1/q3의정직한교집합과q2반례,2q>n+f및q≤n−f를 대조하고 시간 초과가 안전성 증거를 지우지 않는 이유를 설명합니다."
  },
  "blockchain/node-architecture": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "송금이 든 같은 후보 블록의 자료 확보·실행 검증·체인 선택을 두 클라이언트의 원문 경계까지 따라갑니다.",
    "sharedGate": "100−10−0.000042=89.999958 ETH에서 H101검증과 headH101/safeH99/finalizedH96을구분하며 exact Reth 원문의 SYNCING·VALID 분기를 대조합니다."
  },
  "ai/activation-functions": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "출력의 높이와 뒤로 곱할 기울기를 구별하는 것이 중심 질문입니다. Step·sigmoid·tanh를 입력2와 뒤 변화율3으로 비교해야 불연속·포화·부호를 한 기준으로 판단할 수 있으므로 세 곡선의 기초는 한 글로 유지합니다. 음수 경로와 학습하는 조절 구조는 후속 두 글이 소유합니다.",
    "sharedGate": "입력2·뒤 변화율3에서 sigmoid 출력 .880797·기울기 .104994·앞 변화율 .314981을 구하고 step·tanh와 대조합니다 (가정)."
  },
  "ai/rectifier-activations": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "음수 입력−2의 경로를 닫을지, 작은 고정 기울기를 남길지, 기울기 자체를 학습할지를 이어서 비교합니다. ReLU·Leaky·PReLU의 국소 변화율 문제와 SELU의 조건부 분포 문제를 같은 입력으로 구별해야 함수 이름만 보고 대체하지 않으므로 한 비교 글을 유지합니다.",
    "sharedGate": "입력 (−2,3)·뒤 변화율 (4,4)에서 ReLU, 음수 기울기 .01, SELU의 출력과 변화율을 비교합니다. PReLU에서 입력 gradient .04와 a의 gradient −8을 구별합니다 (가정)."
  },
  "ai/gated-activations": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "조절 비율과 원래 값의 곱, 두 projection 경로의 곱, 마지막 출력 행렬까지 입력(1,−1)이 이어집니다. SiLU 하나를 SwiGLU 전체 구조와 혼동하지 않으려면 scalar 곡선·행렬 shape·3개 행렬의 예산을 함께 읽어야 하므로 이 범위를 한 글로 유지합니다.",
    "sharedGate": "입력 (1,−1), Wg=I, Wv=diag(2,3), Wo=[[1,0],[1,0]]에서 SwiGLU 출력 (2.268941,0)을 같은 원문 식에 대입합니다. 폭2와3의 가중치 수12도 계산합니다 (가정)."
  },
  "ai/optimizers": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "자료를 어떻게 묶어도 같은 평균 기울기로 한 번 갱신하는 과정이다. 분모를 고르는 이유부터 SGD 구현까지 같은 사례로 확인한다.",
    "sharedGate": "자료 수 2와 6, 손실 합 2와 18, 기울기 합 4와 28을 쓴다. 자료 8개의 평균 손실은 2.5, 평균 기울기는 4다. 학습률이 0.1이면 θ는 3에서 2.6으로 줄어든다(가정)."
  },
  "ai/momentum-optimizer": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "마지막 기울기의 부호가 바뀌어도 이전 방향으로 더 가는 이유를 살핀다. 이동평균과 누적값의 계수 차이, 네스테로프 방식의 최종 방향을 같은 기록으로 대조한다.",
    "sharedGate": "기울기 1, 1, −1과 β=0.9, 학습률 0.1, 처음 θ=3과 누적값 0을 가정한다. 누적값은 1, 1.9, 0.71이고 θ는 2.9, 2.71, 2.639가 된다."
  },
  "ai/adam-optimizer": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-26",
    "rationale": "두 기울기의 부호는 다르고 제곱은 같다. 두 평균과 초기 편향 보정, 분모까지 연결해야 두 번째 이동량이 약 0.005263인 이유를 설명할 수 있다.",
    "sharedGate": "기울기 2, −2와 β₁=0.9, β₂=0.999, 학습률 0.1, ε=10⁻⁸을 가정한다. 첫 m=0.2, v=0.004와 둘째 m=−0.02, v=0.007996을 구하고 θ가 약 2.9에서 2.9052631584로 바뀌는지 구현과 대조한다."
  },
  "semiconductors/bands-and-doping": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 두 조각에서 움직이는 전하와 고정 이온을 나누고 열평형식·중성 조건으로 수를 맞춥니다. 전도도 한계는 같은 농도에서 이동 능력까지 알아야 하는 이유를 설명하므로 이 계산과 함께 유지합니다.",
    "sharedGate": "n≈10¹⁶,p≈10⁴와 보상 도핑 n≈8×10¹⁵,p≈1.25×10⁴,새 ni10¹³의 p≈10¹⁰을 단위와 근사 조건을 포함해 검산합니다."
  },
  "blockchain/rollup-fundamentals": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "두 송금의 자료 공개·재실행·결과 주장 검사를 같은 상태 변화에서 추적합니다. 묶음 프레임과 결과 루트는 서로 다른 검증 단계이므로 함께 읽어 공개된 자료와 옳은 결과를 혼동하지 않게 합니다.",
    "sharedGate": "A100/B0→90/10→95/5,잘못된A96을 비교하고 프레임0누락·1종료·23+100바이트 및 두 프레임247바이트를 실제 OP specs 조건과 대조합니다."
  },
  "blockchain/stablecoin-overview": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "1달러를 목표로 한 같은 토큰의 시장 매수·직접 상환·준비자산 현금화를 하나의 청구 경로로 연결합니다. 담보형과 알고리즘형 비교는 그 청구가 무엇에 기대는지를 구별하는 한계를 맡습니다.",
    "sharedGate": "1만개를9700에사서1만상환·비용100이면조건부200,장부1만에서현금2000+자산매각3800은상환6000에200부족임을 검산하고 Circle의 직접 상환 자격을 적용합니다."
  },
  "ai/vllm-serving": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "세 생성 요청이 한 실행 예산을 나누며 출력이 끝난 자리를 다음 요청에 내주는 과정을 따라갑니다. 입력 처리·다음 출력·메모리·시간 측정은 이 동일 요청의 서로 다른 경계입니다.",
    "sharedGate": "A/B/C의 입력6/2/3·출력3/2/1,예산4·상한2를 원문 scheduler 필드에 넣고 TTFT45ms·E2E65ms·TPOT10ms와 GPU2×4×1=8을 검산합니다."
  },
  "blockchain/uniswap-v2": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 풀의 입력100이 실제 잔액·수수료 조정·불변식 검사를 통과하는 경로에서 지분·일시 인출·누적 가격까지 같은 저장 상태가 담당하는 역할을 나눕니다. 파생 기능을 별도 소개 없이 섞지 않고 원문 함수의 진입점마다 이 풀의 수치를 적용하므로 구현 단위를 유지합니다.",
    "sharedGate": "정수출력90661089와조정곱을고정core4dd5906·periphery원문으로대조하고 선택적 프로토콜 지분발행 및 동일자산 일시인출의상환올림·시간가중누적의단위를검산합니다."
  },
  "ai/reverse-mode-autodiff": {
    "action": "keep",
    "rationale": "a=6이 제곱과 덧셈의 두 사용처로 갈라졌다가12+1로 합쳐지는 계산을 중심으로 graph·tape·VJP를 연결합니다. 저장해야 할 값과 실제 입력별 backward 반환값을 분리하면26과39의 소유권을 놓치므로 같은 글에서 원문까지 추적합니다. 신경망 손실과 행렬 batch 유도는 연결된 backprop 글이 맡습니다.",
    "sharedGate": "가정 w3,x2,b0→a6→L42, dL/da13, dL/dw26·dx39·db13; 공식 코드 반환 순서(input,weight,bias)는(39,26,13). 원문162–202행과수치차분26.004 및 중앙차분을 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "ai/backprop-optimization": {
    "rationale": "두 선택지의 한 오차에서 공유 가중치·bias·자료별 입력으로 gradient가 갈라지는 하나의 계산을 소유합니다. 출력 신호 p−y와 선형 층의 합산 축을 나누면 같은 사례의 반쪽만 확인하므로 원 논문과 코드의 전치까지 함께 읽습니다. 기록 관리와 fan-out 엔진은 autodiff 글로 연결합니다.",
    "sharedGate": "가정 X(1,2),W[[ln2,0],[0,0]],target(0,1)→p(2/3,1/3),Lln3,G(2/3,−2/3),dW[[2/3,−2/3],[4/3,−4/3]],dbG,dX((2/3)ln2,0). 8변수 중앙차분·중복 batch 합/평균·공식 weight 전치와 원문식(6)(7)을 같이 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "blockchain/aave-v3": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "풀의가용자금과한차입자의담보·부채를함께추적하여인출가능성과상환안전성을구별합니다. 같은계수·시점에서이자·HF·실제청산한도를계산해야하므로원문함수마다동일계정을대응시키는글로유지합니다.",
    "sharedGate": "풀10000중부채8000의사용률80%,C담보10000/부채7000→담보8000의HF0.914와고정원문의공급내림·부채올림·80%분기·0.95청산조건을검산합니다."
  },
  "ai/architecture-decision-records": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "200개 프로필에서 하나만 복구하는 저장 선택을 같은 기준으로 비교하고 작업자가1→4로 바뀐 뒤의 대체 결정을 추적합니다. 선택 내용·구현 상태·이력 연결을 나누어 같은 결정을 검증하는 글로 유지합니다.",
    "sharedGate": "A한개변경/나머지199개유지,작업자1→4에서ADR005를006으로대체하는조건을원문의Context/Decision/Status/Consequences에대응합니다."
  },
  "ai/agent-changelog-evidence": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "12개기록을잃게하던수정을4개검사로확인하고Unreleased에서실제버전공개까지같은항목을따라갑니다. 사용자영향·검증·공개시점을구별해야같은변경을과장하지않으므로한글로유지합니다.",
    "sharedGate": "입력0/5/12/명시삭제0의네결과와run1842를원문의Fixed/Unreleased→v1.4.0에연결하며검사성공과배포완료를구별합니다."
  },
  "ai/engineering-lessons-ledger": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "기록12개손실사건에서한개행동규칙을추출하고적용범위·삭제예외·검사를같은네경우로확인합니다. 사건보고와앞으로따를규칙의구별이재사용판단에필요하므로같은글에둡니다.",
    "sharedGate": "0/5/12/명시삭제0의검사4개와사건postmortem021·run1842를연결하여잠정규칙의승격/재검토조건과비난없는원문postmortem원칙을대조합니다."
  },
  "ai/math-functions-composition": {
    "rationale": "입력 하나가 두 규칙을 지나 결과를 만드는 한 경로에서 함수의 대응, 정의역과 공역, 합성을 차례로 설명합니다. 같은 2→7→49 사례의 연결 가능성과 역순 13을 함께 판단해야 순서와 허용 범위가 결합된다는 질문에 답할 수 있어 한 글로 유지합니다.",
    "sharedGate": "g(x)=3x+1, f(u)=u²에서 2→7→49와 역순 2→4→13을 계산합니다. 공역 ℝ와 치역 [0,∞)를 구별하고, 같은 교재 정의에 x=2를 대입합니다. 결합법칙의 h→g→f 순서, 길이 3 벡터와 실수 하나의 불일치, 외부 상태를 포함하지 않은 입력의 한계를 함께 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "blockchain/aa-fundamentals": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "USDC 40개를 보내는 한 요청에서 임시 열쇠 권한, 요청 전달, 공통 검증, 대납 비용, 실제 실행을 함께 따라가야 각 역할의 차이가 드러납니다. ERC-4337과 EIP-7702 비교도 같은 요청의 처리 경로와 코드 연결을 구분하는 데 필요한 범위로 유지합니다. 양자내성 서명 구현의 별도 심화는 pq-account 글로 연결합니다.",
    "sharedGate": "Alice의 USDC 200→160, Bob의 0→40, 한도 100→남은 60, nonce 7→8, 대납 예치금 0.01→0.009를 본문·그림·의사코드·문제에서 대조합니다. 다섯 gas 항 합계 150,000과 예약 0.003·청구 0.001·환급 0.002를 산술 검산했습니다. 고정한 실제 Solidity에서 검증·nonce·실행·환급 위치를 대조하되 session 정책은 원본 구현에 포함되지 않은 가정이며 실제 배포·송금 검증은 아닙니다."
  },
  "blockchain/eip4844-blob-fee": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-28",
    "rationale": "부모 헤더의 사용량을 자식 excess로 바꾸고 그 상태를 정수 기본료와 헤더 검산에 연결하는 과정은 하나의 피드백 경로입니다. BPO2·EIP-7918을 본 사례로 고정하고 Cancun 값은 역사 비교로 내려, 활성 규칙이 바뀌는 지점도 같은 경로에서 읽습니다. 체인별 실제 수요 측정은 별도 글에 남깁니다.",
    "sharedGate": "BPO2의 parent E=2,U=18,target=14,max=21, execution base fee 1 Gwei에서 EIP-7918 결과 8과 기존 분기 비교값 6을 대조합니다. 동일 정수 recurrence에서 excess 8→fee 1, 62→2, 98→3을 검산하고, child timestamp 설정 선택과 header mismatch 거절까지 같은 fixture로 연결합니다. 전체 node·메인넷 block replay나 수요 측정으로 확대하지 않습니다."
  },
  "ai/harness-failure-ablation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "문서 안내 변경 하나의 전후 효과와 기존 성공 회귀를 함께 판정하는 하나의 실험입니다. 실패 분류·전후 비교·원문 ablation·한계를 나누면 개선과 채택 조건을 연결하기 어렵습니다. 용어와 식은 이 한 실험에 필요한 역할만 설명합니다.",
    "sharedGate": "대상 12개 성공 3→9, Δ=0.50=50%p와 기존 성공 20개 중 회귀 1개=5%, 허용 τ=0, G=0이 본문·식·문제에서 같아야 합니다."
  },
  "ai/model-selection-bias": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "세 후보 중 관측 최고값을 고르는 한 동작을 직관·기대값 유도·한계로 올리는 글입니다. 독립 두 후보 모형은 같은 최고값 선택이 반복에서 만드는 효과를 계산하는 심화이며 별개 기법 소개가 아닙니다.",
    "sharedGate": "A/B/C 실제 평균 0.70, 관측 0.69/0.74/0.71, B 선택과 차이 0.04를 고정합니다. 독립 두 후보 ±0.04 심화의 네 최고값 0.66/0.74/0.74/0.74, 평균 0.72와 편향 0.02를 한 시행 보장으로 바꾸지 않습니다."
  },
  "ai/paired-experiment-design": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 다섯 fold에서 표현 변경 한 축의 차이를 구하고 사전 비용 조건으로 채택하는 하나의 비교입니다. 가설·paired 차이·공식 코드·의존성 경계가 그 판단에 함께 필요합니다.",
    "sharedGate": "기존 [0.700,0.720,0.680,0.710,0.690], 새 [0.706,0.724,0.679,0.715,0.693], 차이 합 0.017·평균 0.0034를 맞춥니다. 지연 100→118ms=18%가 상한10%를 넘어 거절함을 유지합니다."
  },
  "ai/competition-baseline": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "다섯 행의 분할에서 OOF 예측·집계·제출을 연결하는 하나의 실행 경로입니다. 예측 개수만으로 누락과 중복을 못 찾는 문제에서 시작해 같은 행 ID와 결과 파일을 끝까지 검증하므로 함께 유지합니다.",
    "sharedGate": "잘못된 coverage [1,1,0,2,1]과 교정 [1,1,1,1,1], Brier 합0.34/5=0.068, fold평균0.0675의 차이, 제출순서[t2,t1]을 본문·식·문제에서 일치시킵니다."
  },
  "ai/cross-validation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "배포의 새 대상과 평균 단위를 정하는 한 평가 질문입니다. 환자 분리 자체의 구현은 후속 grouped 글로 연결하고 여기서는 같은 C/D 예측을 어떻게 집계하는지와 위험의 의미를 잇습니다.",
    "sharedGate": "A/B/C/D 행수2/2/3/1, 학습 A/B·평가 C/D, 평가 손실[0,0,0,1], 행평균0.25와 환자평균0.50을 본문·식·문제에서 유지합니다."
  },
  "ai/grouped-validation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "대상을 통째로 분리하는 단일 메커니즘에서 집합 검사와 독립에 가까운 근거 수를 함께 설명합니다. 분리 조건의 검증과 결과의 근거 크기를 떼면 행수만으로 평가 강도를 과신할 수 있어 함께 유지합니다.",
    "sharedGate": "A/B 학습과 C/D 평가의 교집합 공집합, C 한 행 이동 시 교집합{C}, 평가4행·고유2명, 별도 규모20×5000=100000행·20명을 구별합니다."
  },
  "ai/walk-forward-validation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 사건의 정답이 관찰 종료와 보고를 거쳐 학습 가능해지는 시간 경로입니다. gap/purge/창 정책은 이 경로를 실제 분할기에 적용할 때의 경계를 설명하며 독립 주제를 나열하지 않습니다.",
    "sharedGate": "UTC 2026-10-25+30일=11-24, +7일=12-01, 엄격한 이전 조건에서11-01·12-01동률 제외·12-02통과를 고정합니다. gap37표본과37일을 혼동하지 않습니다."
  },
  "ai/fold-local-validation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "네 숫자에서 평균을 배우고 평가에 적용하는 단일 전처리 경계입니다. 저장상태·원문 API·행 배정·최종 refit의 경계를 나누면 같은 평균이 언제 누수인지 설명이 끊기므로 함께 유지합니다.",
    "sharedGate": "학습[2,4] 평균3·ddof0분산1·평가[8,10]→[5,7], 잘못된 전체fit평균6·분산10·변환[0.63246,1.26491]을 맞춥니다. 선택뒤 독립평가를닫은 refit은 다른 단계임을 유지합니다."
  },
  "ai/competition-workflow": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 방문의 예측 행과 입력 시각·미래 정답·지표·평가 역할을 고정하는 하나의 정의입니다. 개별 metric이나 split 기법은 후속 글 소유로 두고 여기서는 무엇을 평가할지의 전제만 연결합니다.",
    "sharedGate": "UTC2026-04-16 10:00부터 열린시작·닫힌끝24시간창, 다음날09:00사건 y1, 09:00측정·10:05도착값 입력제외, 다음날08:00미완결을 음성으로 확정하지 않는 조건을 맞춥니다."
  },
  "ai/math-functions-derivatives-gradients": {
    "rationale": "하나의 실수 입력 변화가 계산 결과로 전달되는 비율을 구하는 질문입니다. 제곱 함수의 같은 변화 기록에서 평균 비율, 한 점의 극한, 직선 예측을 차례로 만들고 그 제곱을 앞 글의 연결에 넣어 연쇄법칙을 확장합니다. 마지막 모서리 사례는 이 비율이 존재하지 않을 때의 경계이며, 다변수와 최적화의 독립 문제는 다음 정본 글로 넘깁니다.",
    "sharedGate": "제곱 함수의 x=3에서 h=1/.1/.01 및 음수 간격의 차분몫을 계산해 6으로 모이는지 확인합니다. 2→7→49에 Δx=.01을 넣어 예측 .42와 실제 .4209의 오차 .0009를 검산합니다. Δu=0에서도 나눗셈 없는 증명을 유지하고, 분기 합산 7과 ReLU 부분기울기 [0,1]의 PyTorch 선택 0을 구별합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "crypto/diffie-hellman": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 8·19 교환에서 공유값 2를 얻는 정확성과 상대 인증·입력 검사·KDF·비밀 폐기의 필요성을 차례로 연결하므로 한 글로 유지합니다.",
    "sharedGate": "p=23의 6·15→8·19→2와 중간자 공유값 6·15를 검산합니다. 원문 식과 RFC 벡터를 대조하고 Node24.13.0/OpenSSL3.5.4에서 X25519·HKDF 시험값을 실행했으며 실제 통신 인증·비밀 폐기 검증으로 확대하지 않습니다."
  },
  "crypto/elgamal": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "메시지 10을 (17,5)로 가리고 복원하는 같은 사례에 원문 역원 계산과 변조·난수 재사용·메시지 공간 반례를 적용하므로 한 글로 유지합니다.",
    "sharedGate": "17⁶=12, 역원2, 복호10, 변조20, 재사용 비율5로 메시지4 복원, 암호문 곱(9,5)의 복호17을 mod23으로 검산합니다. 제곱 값 목록으로10·4가 구별됨을 확인하며 안전한 매개변수나 실제 배포의 증명으로 읽지 않습니다."
  },
  "ai/math-gradients-jacobians": {
    "rationale": "여러 입력의 작은 변화가 결과로 얼마나 전달되는지를 묻는 하나의 학습 경로입니다. 결과 하나의 좌표별 비율을 모아 방향을 비교한 뒤, 결과가 둘일 때 같은 관계를 행으로 쌓습니다. 좌표 단위, JVP와 VJP의 방향, 축별 미분만으로 부족한 반례를 함께 확인해야 이 변화 표를 올바르게 사용할 수 있어 한 글로 유지합니다.",
    "sharedGate": "f=x²+3y의 (2,−1)에서 비율 4와 3, 단위 방향 변화율 4.8과 최대 5를 계산합니다. F=(x+y,xy)의 (2,3)에서 Jv=(−.01,−.01), 실제 둘째 변화 −.0102, w=(2,−1)의 VJP=(−1,0)을 검산합니다. 실제 등고선 식과 원문 행 방향, 좌표 100배 재표기의 .04, 축별 미분 반례를 함께 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "ai/oof-risk-estimation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "평가에서 제외한 행의 예측을 모아 집계하고 그 점수가 어떤 모델을 평가하는지까지 잇는 하나의 경로입니다. 분할 기법 자체는 선행 글에 맡기고 집계와 추정 대상의 연결을 유지합니다.",
    "sharedGate": "20행과 80행의 평균을 다시 모아 0.36을 구하고 최종 모델과 지표의 경계를 구별합니다. 본문·수식·문제는 등록 fixture와 일치해야 하며 원문 또는 구현의 별도 전제도 유지합니다."
  },
  "ai/validation-feedback-audit": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "다섯 후보의 두 점수표를 비교해 어떤 변경을 했는지 추적하는 한 감사 과정입니다. 지표 구현 검사와 방향 비교, 적응 기록을 함께 두어 값 차이를 곧바로 분포 차이로 단정하지 않게 합니다.",
    "sharedGate": "후보 다섯 개의 두 점수표에서 값의 차이와 8/10 방향 일치를 따로 계산합니다. 본문·수식·문제는 등록 fixture와 일치해야 하며 원문 또는 구현의 별도 전제도 유지합니다."
  },
  "ai/competition-submission-control": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 후보 선택에서 전송·관측·변경·동결·최종 파일을 연결하는 한 운영 과정입니다. 통계적 보장과 구별하면서 끝까지 같은 B 후보를 추적합니다.",
    "sharedGate": "전송 네 번과 선택 변경 두 번을 나누고 동결된 B의 최종 제출 경로를 보존합니다. 본문·수식·문제는 등록 fixture와 일치해야 하며 원문 또는 구현의 별도 전제도 유지합니다."
  },
  "ai/experiment-tracking": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-08",
    "rationale": "결과에서 입력까지 역추적하는 경로에서 실행 identity·artifact bytes·평가자 revision이 모두 필요합니다. 생성형 AI 평가는 같은 response trace도 scorer code나 judge prompt/model이 바뀌면 점수가 달라지므로 evaluation lineage를 같은 provenance 문제로 다룹니다.",
    "sharedGate": "실패 A1과 성공 A2, 같은 평균 0.50인 서로 다른 예측 파일, 고정 trace 100개의 평가가 78%에서 86%로 바뀐 사례를 model output과 scorer revision으로 구분합니다."
  },
  "ai/model-artifact-registry": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale: "run-27의 실행 기록과 실제 모델 파일을 함께 검사한 뒤, Champion 별명을 고정 버전 v21로 해석하고 승인 기록·배포 명세·실행 중인 endpoint를 차례로 대조하는 하나의 모델 전달 경로입니다.",
    sharedGate: "DB 행과 필수 파일 4개, promotion-84가 고정한 v21, Canary의 v17·v21 비율, endpoint의 모델·container·설정 digest를 같은 사례로 추적합니다.",
  },
  "ai/reproducible-ml-execution": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale: "모델 등록 글에서 승인한 run-27의 v21을 repro-31로 이어 받아, 동등성 계약·실행 증명·병렬 난수 계보·빈 worker·최초 차이를 한 재현 경로로 추적합니다.",
    sharedGate: "설명용 수치와 digest를 명시하고, container 불일치는 실행 전에 차단하며, 실행 뒤에는 입력부터 중요 사용자 구간까지 최초로 다른 단계를 보고합니다.",
  },
  "ai/vector-search-and-ann-indexes": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-12-27",
    rationale: "q-17 한 건이 같은 임베딩 좌표에 놓인 뒤 전수 비교, IVF 구역 선택, PQ 코드 압축을 거쳐 doc-104를 반환하는 단일 검색 경로다. 정규화와 실패 경계도 같은 후보 순위를 설명하므로 분리하면 어느 단계에서 정답을 잃었는지 추적하기 어렵다.",
    sharedGate: "N=1,000,000·nlist=1,000·nprobe=10에서 11,000회, d=768·m=8·nbits=8에서 3,072B→8B를 검산하고, 두 값이 실제 지연 시간·전체 저장량·재현율 측정치가 아님을 함께 확인한다.",
  },
  "ai/lexical-retrieval-bm25-inverted-index": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale: "q-18 한 건을 analyzer 출력부터 posting list 합집합, Lucene 10.5.2 BM25 점수, 공통 token이 없을 때의 실패까지 같은 세 문서로 추적합니다. 후보 생성과 점수 계산을 나누되 한 글에서 이어 봐야 D2가 어느 단계에서 빠지는지 설명할 수 있습니다.",
    sharedGate: "N=3·avgdl=4·df=2에서 D1=0.5539, D3=0.3547을 검산하고, q-18·문서·점수는 설명용 가정이며 실제 analyzer·지연 시간·검색 품질 측정값이 아님을 함께 확인합니다.",
  },
  "ai/adaptive-hyperparameter-search": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "과거 관측을 다음 제안으로 바꾸는 단일 반복을 일반 구조에서 TPE 수치와 원문·고정 버전 구현으로 올립니다. 다른 탐색 기법의 비교는 이 글의 범위 밖입니다.",
    "sharedGate": "손실 네 개를 좋은 두 개와 나머지로 나누어 후보 P/Q의 밀도비 6과 2를 비교합니다. 본문·수식·문제는 등록 fixture와 일치해야 하며 원문 또는 구현의 별도 전제도 유지합니다."
  },
  "ai/math-optimization-objectives": {
    "rationale": "무엇을 바꿔 어떤 점수를 낮추고 어떤 조건을 지킬지 정하는 하나의 질문입니다. 같은 제곱 점수에서 허용 범위만 바꾸어 위치와 점수가 달라지는 과정을 보이고, 벌점·빈 집합·달성하지 못한 하한을 함께 확인해야 탐색 알고리즘보다 앞선 문제 정의를 이해할 수 있어 한 글로 유지합니다.",
    "sharedGate": "모든 실수의 답 (3,2)와 [0,2]의 답 (2,3), 제곱 벌점의 위반 최소점 2.5와 총점 2.5를 계산합니다. 같은 사례를 실제 식 (4.1)의 f₀·f₁·f₂에 넣고 열린 상한에서 점수 3을 달성할 수 없는 이유와 좌표별 clipping의 결합 제약 반례를 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "crypto/csprng": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "여덟 시작값에서 긴 출력으로 이어지는 한 사례를 원천·생성·상태·사용처까지 따라가며 각 단계의 다른 실패를 이해하도록 한 글로 유지합니다.",
    "sharedGate": "여덟 seed의 두 출력과 상태 복제 뒤 중복을 실제 교육용 구현으로 확인합니다. 최소 엔트로피는 단일 추측 확률로 제한해 설명하고 ECDSA 차분에서 개인키 항이 상쇄됨을 n19 사례로 검산합니다. 실제 운영체제·공식 인증 시험을 수행했다고 주장하지 않습니다."
  },
  "ai/math-optimization-convexity": {
    "rationale": "현재 위치의 정보로 다른 위치의 함수값을 어디까지 예측할 수 있는지를 묻는 하나의 경로입니다. 현과 접선의 방향, 기울기 변화의 상한, 접선 위에 남는 최소 여유를 같은 제곱 함수로 확인하고 두 방향의 차이로 확장해야 볼록성·매끄러움·강한 볼록성을 혼동하지 않아 한 글로 유지합니다.",
    "sharedGate": "x²의 현 높이 2와 곡선 1, 1→1.1의 예측 1.2/실제 1.21/오차 .01을 계산합니다. 원문의 m=M=2 경계와 적분 계수 1/2을 대조하고 (x²+100y²)/2의 (1,1)→(.99,0), z=10y의 κ=1을 검산합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "crypto/shamir-secret-sharing": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 비밀 5의 조각을 생성·복원·변조·갱신까지 추적해야 정확성과 비밀성, 검증의 차이를 볼 수 있어 한 글로 유지합니다.",
    "sharedGate": "14개의 정확한 정수 계산으로 복원·균등 관찰·계수0 금지 반례·재사용·변조·갱신·회차 혼합을 확인합니다. 원문 §2의 기호를 같은 수에 대응하며 실제 VSS나 분산 시스템을 실행했다고 주장하지 않습니다."
  },
  "crypto/crt": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "3·5·7의 나머지에서 같은 수23을 조립한 뒤 RSA의5·7 계산으로 이어져 정리의 구성과 원문 적용을 한 흐름으로 읽도록 유지합니다.",
    "sharedGate": "19개의 정확한 정수 검산으로 선택자·유일성·비서로소 반례·14+18j·RFC 재결합·모든35개 입력의 직접 계산 일치·오류 결과9의 인수 누출을 확인합니다. 실제 라이브러리 부채널·결함 주입·속도 측정은 수행하지 않았습니다."
  },
  "ai/hyperparameter-tuning": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 번의 후보 선택에서 누적 탐색 비용과 선택용 평가·독립 보고가 연결됩니다. 확률식도 같은 탐색 횟수의 의미를 설명하므로 후보 생성 알고리즘의 상세는 별도 글에 맡기고 이 계약을 한 글로 유지합니다.",
    "sharedGate": "세 후보의 비용30과 선택 점수0.20, 독립 평가0.23을 한 경로로 추적합니다. 본문·수식·문제에서 같은 가정을 유지하고 원문 수치와 별도 설명 사례를 구분합니다."
  },
  "ai/search-space-design": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "후보 하나를 생성하는 규칙의 형태·좌표·활성 항목·자원 검사가 하나의 경로입니다. 같은0.001과18/22GB 후보가 생성에서 사전 판정까지 이어져 조건을 쪼개면 실효 분포의 경계가 끊깁니다.",
    "sharedGate": "중간 위치0.5를 로그 좌표로 옮겨0.001을 만들고 분기와20GB 사전 조건을 적용합니다. 본문·수식·문제에서 같은 가정을 유지하고 원문 수치와 별도 설명 사례를 구분합니다."
  },
  "ai/multi-fidelity-pruning": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "후보를 줄여 얻은 자원 절약과 놓친 후보의 감사를 함께 보아야 정책을 판단할 수 있습니다. 9→3→1 배분에서 비용21과 표본4/20으로 이어지는 하나의 의사결정을 유지합니다.",
    "sharedGate": "후보9→3→1의 누적 깊이1→3→9와 재개 비용21을 따로 계산하고 놓침4/20을 확인합니다. 본문·수식·문제에서 같은 가정을 유지하고 원문 수치와 별도 설명 사례를 구분합니다."
  },
  "ai/multi-objective-hpo": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "필수 한도·정확한 지배·반복 흔들림·제품의 선택은 A/B/C/D의 한 승인 과정입니다. 완화 비교의 순환 반례는 같은 정의를 오용하지 않기 위한 경계로 묶습니다.",
    "sharedGate": "A/B/C/D를16GB와100ms로 걸러 A와C를 남기고80ms 내 최소 손실 정책으로C를 고릅니다. 본문·수식·문제에서 같은 가정을 유지하고 원문 수치와 별도 설명 사례를 구분합니다."
  },
  "ai/learning-curve-tracking": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "곡선의 한 점에서 진행 좌표를 보존하고 두 실행을 대응시키는 하나의 추적입니다. API의 가로축과 복구 경계까지 연결해야102만과98만을 정확히 같은 자원량으로 오해하지 않습니다.",
    "sharedGate": "100만 목표 근처의 A102만·B98만 관측을 허용3만 안에서 비교하며 실제 위치 차이를 보존합니다. 본문·수식·문제에서 같은 가정을 유지하고 원문 수치와 별도 설명 사례를 구분합니다."
  },
  "ai/math-gradient-descent-convergence": {
    "rationale": "현재 기울기로 다음 위치를 정하는 같은 반복을 보폭·오차·종료라는 세 관점으로 읽습니다. 같은 4에서 출발한 경로가 수축·왕복·발산하는 이유와 보장의 전제, 작은 이동으로 멈춘 반례를 함께 보아야 반복 종료를 최적점의 증명으로 오해하지 않아 한 글로 유지합니다.",
    "sharedGate": "f=x²/2의 4→2→1→.5, η2의 ±4, η3의 4→−8→16→−32와 점수를 검산합니다. 원문 식 9.17의 상한 2/32, μ2·L8의 네 번 상한81/256과 실제6561/65536, 작은 이동 .000004 및 종료 이유별 잔여 오차를 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "action": "keep"
  },
  "crypto/lagrange": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 세 기록에서 규칙 생성·새 위치 평가·원문 무게식·차수 반례까지 이어져 보간의 의미와 실패 조건을 한 글에서 이해하도록 유지합니다.",
    "sharedGate": "18개의 정확한 산술 검산으로 모든 F17 입력 17개의 직접식·기저·무게 계산을 비교하고 표본 분기·분모 항등식·차수 반례·소멸식의 표본 밖 값을 확인합니다. DLMF와 저자 PDF의 수식을 같은 사례에 대응하며 실제 암호 라이브러리 실행을 주장하지 않습니다."
  },
  "ai/serving-latency-metrics-and-slo": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 요청의 같은 시각 기록을 지표·표본 분포·실제 측정 코드·기간 약속으로 올리는 연속 설명입니다. 원래의 핵심 수식3개와처리량·구간판정절차를 유지하면서 이벤트 단위와분모를 추적하기 위해15절로 나눴습니다. 엔진 병목과용량설계는연결글에맡깁니다.",
    "sharedGate": "다섯토큰1·1.040·1.085·1.285·1.327초→327/4=81.75ms→고정코드적용; 묶음1·1·3과usage1.350초의다른출력;100개표본P95 1.45/1.4625초;288구간예산2개와3개위반을본문·문제·원문패널·도식에서동일하게검사합니다."
  },
  "crypto/finite-field-theory": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 6÷3 요청을 입력·역원·되곱하기·원문 절차까지 추적한 뒤 위수와 다항식, 검사 확률, 확장체에서 무엇이 달라지는지 이어 보도록 유지합니다.",
    "sharedGate": "28개의 정확한 산술 검산으로 F7의 모든 역원, 위수, 다항식 값과 실제 근 비율, 세 번 독립 상한, F3 확장체의 모든 8개 역원을 확인합니다. 원문 절차의 교육용 재현과 실제 라이브러리 실행을 구분합니다."
  },
  "ai/math-vectors-inner-products": {
    "action": "keep",
    "rationale": "하나의 이동 (3,4)에서 좌표·길이·내적·투영을 차례로 계산하고 투영 길이의 제한으로 부등식을 얻습니다. 같은 벡터가 무엇을 남기고 버리는지 함께 보아야 내적을 의미 유사도나 투영을 원본 보존으로 잘못 읽지 않습니다. 퍼셉트론 증명은 이 관계의 실제 재사용을 펼침 영역으로 보존합니다.",
    "sharedGate": "길이 5, 차이 거리 5, 직각 내적 0, 가로 기준 (1,0)/(2,0)의 같은 투영 (3,0), 등호 50과 엄격한 상한 0<25를 검산합니다. 공식 문서의 tiny normalize 길이 .05와 cosine .03/.6, 정리의 R5·γ1 상한25까지 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/reed-solomon": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 네 기록을 생성·소실 복원·오류 교정·원문 행렬·잘못된 성공·근접성까지 추적해야 계산의 보장과 원본 확인을 구분할 수 있어 한 글로 유지합니다.",
    "sharedGate": "F7의 49개 원본에 대해 모든 294개 두 위치 복원과 1176개 한 오류 교정, 49개 무오류 복원, 최소 거리와 행렬 변환을 정확한 정수로 재현했습니다. 패킷 구현이나 FRI 실행은 하지 않았습니다."
  },
  "ai/continuous-batching-step-anatomy": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "한 실행에 누구의 토큰을 몇 개 넣는지라는 하나의 질문을 작은 배정부터 실제 코드와 진행 예약까지 순서대로 풉니다. 독립적인 정책 최적화와 성능 모델은 연결 글이 소유합니다.",
    "sharedGate": "한도 8에서 A1·B1·C6, 다음 A1·B1·C4·D2, 다음 네 요청 1씩 합계 4를 본문·문제·Viz·고정 원문 적용에서 맞춥니다. 요청 상한 2, 공간 배정 실패, P4로 뒤 A 미배정, 반환 전 C의 computed/in-flight 6을 별도 경계로 검사합니다."
  },
  "gpu/cuda-thread-hierarchy": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "열 개의 덧셈을 네 자리씩 나누는 한 요청에서 논리적 작업표와 실제 실행 묶음을 구별합니다. 같은 번호의 경계 검사와 주소를 실제 원본으로 확인한 다음 2D 및 자원 제약으로 확장하는 연속 설명이므로 유지합니다.",
    "sharedGate": "10개·4 threads·3 blocks에서 후보 12개 중 접근 10개와 건너뜀 2개, 9번의 36바이트 주소와 결과 99, block별 부분 warp 3개를 본문·도식·학습·원문에 함께 대조합니다. 2D의 13번·52바이트 및 N=0 등 경계도 정수 검산합니다."
  },
  "ai/math-matrices-svd": {
    "action": "keep",
    "rationale": "두 입력 (4,2)를 섞는 같은 규칙에서 행렬·합성·rank·SVD·근사를 함께 추적합니다. 출력 평균과 차이의 서로 다른 배율을 보아야 표의 크기와 독립 방향 수, 압축의 오차와 잃는 정보를 구분할 수 있습니다. 모든 후보에 대한 정리 증명은 펼침 영역으로 보존해 주 흐름과 연결합니다.",
    "sharedGate": "A의 (10,8), 큰 방향만 남긴 (9,9), 표 노름 오차 1과 같은 입력 출력 오차 √2를 각각 검산합니다. Reduced의 3×2 rank 1 입력에서 S 길이 2, PyTorch 코드의 행 입력·weight 전치·bias·펼침 경로, 실제 MIT 문제의 동일 행렬까지 확인합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/fft": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 네 계수를 직접 평가·버터플라이·원문 보조 배열·역변환까지 추적한 뒤 곱의 길이와 구현 순서가 깨지는 경우를 이어 보기 위해 한 글로 유지합니다.",
    "sharedGate": "F17 길이 4의 모든 83521개 계수 목록에서 직접 변환과 빠른 변환, 역변환 원복을 대조했습니다. 추가 길이 400건과 다항식 곱 320건, 원문의 역배율과 보조 배열을 정수로 검산했습니다. GPU 커널이나 실제 암호 라이브러리는 실행하지 않았습니다."
  },
  "gpu/cuda-shared-memory": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 전치 값의 입력과 출력 경로에서 global 주소 모으기, shared bank 충돌, padding과 추가 비용을 연결해야 공동 공간을 사용하는 이유를 이해할 수 있어 한 글로 유지합니다. 재사용과 저장 배치는 이 주소 계산의 확장으로 설명합니다.",
    "sharedGate": "64×64의4096개 원소를 실제 원본의32×16 threads·i0/16 식으로 재현하고 값7의2371→tile[5][3]→229, sector32→4와bank stride32/33,추가128B를본문·도식·학습·원문에대조합니다. 실제 GPU 성능은 측정하지 않았습니다."
  },
  "ai/serving-memory-admission-and-preemption": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-14",
    "rationale": "C 한 요청의 수용·성장·중단·복원이 같은 공간 장부를 사용하므로 한 글에서 끝까지 추적합니다. allocator와 cache group의 세부 구현은 연결 글이 소유합니다. 22절의 긴 문맥 격리는 같은 27,648block pool과 94block 짧은 요청으로 잠식·상한·전용 묶음·priority 희생자를 세므로 이 장부의 연장으로 둡니다.",
    "sharedGate": "128K 요청 8,192block, 셋이면 남는 3,072와 짧은 대화 294→32, 한 개 상한 206, 32K 상한 2,048block, 70B 320KiB/token·40GiB를 본문·계산 장부·Viz에서 일치시킵니다. 40block에서 A14·B12·C9→A15·B13·C10→A16·B14·C0→B14·C11과 free14·5·2·10·15를 본문·Viz·문제에서 일치시킵니다. V1 full input63 대 free50, V0 CPU 실패 RuntimeError, 복구161token·11block과 두 비용 식을 실제 원문·독립 산술로 검증합니다."
  },
  "ai/math-exponents-logarithms": {
    "action": "keep",
    "rationale": "세 번의 절반 줄이기에서 남은 양 1/8과 횟수 3을 대응해 거듭제곱·역관계·곱의 합 변환·밑 변환을 한 계산으로 연결합니다. 이 네 관계를 함께 보아야 로그의 음수 출력, 확률의 곱 조건, 단위 변경과 수치 표현의 한계를 구별할 수 있습니다.",
    "sharedGate": "같은 1/8의 log₂=−3, 밑 1/2에서 3, 자연로그 −3ln2를 교재와 CPython 분기에 대입합니다. 직접 2000번 곱은 0, 로그 합은 유한하다는 실제 실행과 exp의 재언더플로, 복합 비용 최소 위치 1/2 대 1/(1+ln2)를 확인합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "gpu/cuda-compilation-and-isa-analysis": {
    "action": "keep",
    "rationale": "같은 덧셈의 소스·PTX·SASS를 실제 문서에서 추적하고 배포 이미지 선택·배정·최적화 확인을 이어 갑니다. 자원에 따른 동시 실행 한도와 성능 측정의 상세는 각 정본으로 연결합니다.",
    "sharedGate": "0×4+3=3, 주소+12바이트, 7+5=12를 실제 함수와 별도 문서 출력에 대입합니다. U2/4/8의13/19/31, FMA2^-46 대0, sm80 cubin+compute90 PTX의선택을 검산하며 모든 실제 실행·성능 주장을 구별합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/field-arithmetic": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 7×5 요청이 입력 표현·REDC·실제 원문·외부 바이트 경계를 통과하는 흐름을 유지합니다. 타입 혼용과 실패 조건은 그 흐름이 깨지는 지점으로 이어집니다.",
    "sharedGate": "학습용 p=17, R=32의 544개 REDC 입력과 289개 곱, 실제 고정 ark-ff의 289개 곱·합과 실패 조건을 검산했습니다. 원문과 Cargo.lock을 고정한 호스트 한 limb 실험이며 GPU·어셈블리·상수 시간·성능 검증은 아닙니다. 일반 derive 매크로의 생성 코드와 기본 메서드를 구분하고 실험은 후자를 명시적으로 선택했습니다."
  },
  "gpu/sm-warp-scheduling-and-issue": {
    "action": "keep",
    "rationale": "같은 네 warp의6clock으로 배치·후보·발행과 기다림을 연결합니다. 경로별 활성 lane과 동기화 범위는 명령발행이 유효한 일로 이어지는 조건입니다.",
    "sharedGate": "B지연8이면clock6의준비시점A9/B10/C7/D8·active4 eligible0 issued0, B지연4이면eligible1 issued1입니다. Little의resident하한과eligible,500warp-load의모형/큐한도,40slots·26.5625%와실행시간을 구별합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-06"
  },
  "ai/math-high-dimensional-geometry": {
    "action": "keep",
    "rationale": "같은 네 칸 직선을 한 칸으로 옮겨 여섯 거리와 복원을 확인한 뒤, 일반적인 거리 보존 정리와 데이터의 자유도, 학습 통로의 폭을 구별합니다. 이 세 크기를 함께 대조해야 낮은 차원이라는 공통 표현에서 잘못된 압축 보장을 끌어내지 않습니다.",
    "sharedGate": "p(t)→2t의 여섯 거리와 x1−x2의 충돌, 독립 이진 제곱거리의 상대SD, JL 4/6 계수의 확률·수치, scikit-learn의319와 올림320을 각 근거의 범위에 맞춰 검산합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "ai/kv-cache-fundamentals": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-11-04",
    "rationale": "한 요청의 현재 질문과 보존할 기록을 작은 배열부터 실제 코드·모델 설정까지 이어 추적합니다. head 공유·저장 표현·시간 비용을 같은 기록의 수명과 연결하므로 한 글에 유지하고 allocator 세부 구현은 별도 글이 소유합니다.",
    "sharedGate": "3→4위치48→64byte/Q16byte,head0·0·1·1과출력(2.5,5)를본문·원문·Viz·문제에서일치시킵니다. MLA흡수동치·Gemma800+320=1120MiB와대용3840MiB·총전송200→125MB를 독립 검산하고 전체원문pin·3수식·390/1440과 7·8·16·17·18·20·22절의 Viz 장면을 검사합니다."
  },
  "crypto/karatsuba": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 네 조각으로 합의 곱·차의 곱·실제 limb 배열을 추적하고 재귀 비용과 구현 경계를 이어 보기 위해 한 글로 유지합니다.",
    "sharedGate": "Python 정수로 재귀 곱 65536쌍과 홀수·불균형 무작위 300쌍, 네 조각 공식 10000건을 대조했습니다. 실제 C 원문에는 같은 조각을 64비트 자리 두 개로 옮겨 적용했으며 네이티브 실행이나 성능 측정은 하지 않았습니다."
  },
  "ai/math-complex-numbers-oscillations": {
    "action": "keep",
    "rationale": "(3,4)를 네 번 돌리는 같은 작업으로 각도 단위, 두 좌표, 회전 곱셈, 절대수렴 급수의 연결을 확인합니다. 이어 같은 네 점의 푸리에 계수를 계산해야 위상과 누적 회전, 계수와 진폭의 차이를 한 흐름에서 검산할 수 있습니다. 전체 FFT 구현과 수치 형식 설계는 연결 글로 넘깁니다.",
    "sharedGate": "네 좌표의 길이 5와 역회전·점 간 제곱거리 50, 실제 _Py_c_prod의 −4/3, M4/M8의 오차와 상한, 복소 DFT의 20/4와 실수 DFT의 2×10/4를 수학과 실행 로그에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/extension-field-theory": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 두 칸 [1,1]과 [2,1]을 곱셈·역원·원문 실행·Frobenius와 기저 변경까지 추적해, 새 규칙의 조건과 실제 표현 경계를 한 흐름으로 이해하도록 유지합니다.",
    "sharedGate": "Python으로 F₉의 729개 세 값 조합에서 결합·분배를 확인하고 F₈₁의 80개 역원 유일성을 검사했습니다. 고정 ark-ff 실제 실행은 F₉ 81개 곱·8개 역원·9개 Frobenius와 두 잘못된 설정을 포함합니다. 원복만으로 잘못된 표를 검출할 수 없다는 반례를 보존합니다."
  },
  "ai/prefill-decode-phase-dynamics": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "새 입력이 기존 답변 지연을 어떻게 바꾸는지 A·B·C의 한 배정에서 시작해 장부·하한·실제 코드·긴 문맥으로 이어집니다. 각 항을 분리한 채 동일 비용 질문을 추적하므로 한 글에 유지하고 scheduler 전체·roofline 정본·분리 배치 구현은 기존 글을 재사용합니다.",
    "sharedGate": "A1+B1+C4=6과 C의20→0 다섯 조각, 하한1.48/1.8/2.2 ms, 실제2.3 ms 반례를 본문·Viz·6+4에서 일치시킵니다. MHA32 GiB·14.4357 ms와 별도448 후보를 분리하고496/2032 GiB를 독립 검산합니다. 전체원문3개·6패널·5장면·5수식·390/1440을 검수합니다."
  },
  "ai/math-differential-equations-numerical-solvers": {
    "action": "keep",
    "rationale": "남은 양 1의 같은 감소 경로를 연속 식·Euler·Heun·원문 반복문에서 대조해야 현재 변화율과 변화량, 내부 단계와 출력 시각을 연결할 수 있습니다. 같은 drift에 작은 잡음을 더해 시간의 h와 √h 및 상태 분산의 차이까지 검산합니다. 전체 SDE 이론과 개별 생성 모델의 변환식은 연결 글로 넘깁니다.",
    "sharedGate": "1→.5→.25와 1→.625→.390625, h=.25 네 단계, |1−hλ| 조건과 Heun 배율, 실제 dy와 y1, .011 오차 기준, .015625 상태 분산을 수식·원문·그림에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/extension-fields": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 A·B의 곱을 열두 계수·실제 층별 연산·Frobenius·바이트 형식까지 연결해 계산과 표현의 관계를 한 흐름에서 설명합니다.",
    "sharedGate": "고정 원문의 실제 Rust 실행과 직접 다항식 전개를 비교했습니다. 144개 기저 곱·16개 추가 곱·15개 직접 p제곱 대조 및 두 잘못된 해석을 검사했습니다. 전체 페어링·EVM·성능은 실행 범위에서 제외합니다."
  },
  "gpu/cuda-sync-streams": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은값의 생산·소비·재사용 순서를 kernel 사이와 안, 장치 사이에 확장하는 하나의 질문입니다. 실행 범위마다 바뀌는 보장을 비교해야 같은 buffer를 안전하게 넘길 수 있습니다.",
    "sharedGate": "가정한 두 작업18/14ms·네작업24ms, event기록세대, 같은7→8의원문대입과 자원별수명을 문제·본문·그림에서 대조합니다."
  },
  "ai/disaggregated-prefill-decode-serving": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "하나의 요청 R이 두 단계 사이에서 상태를 안전하게 넘기고 사용자 출력을 내기까지의 경로를 유지합니다. 목적지·완료·원본 수명·링크·풀 용량은 같은 인계의 정확성과 비용을 결정하므로 한 설명으로 잇고 KV shape·로컬 배정·단계 병목의 정본은 연결해 재사용합니다.",
    "sharedGate": "R의 입력4·두 층·위치당32B·전체128B, 준비4ms·복사2ms·D계산2ms·첫출력8ms를 본문·Viz·6+4에 일치시킵니다. 층별3/5 및6/10ms 반례와512MiB 전송·12:8·2GPU복사본16GPU를 독립 검산합니다. 고정 원문9개·14패널·5장면·4수식·390/1440에서 정확성과 읽기 순서를 검증합니다."
  },
  "crypto/frobenius-optimization": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 1+u를 직접 세제곱하고 기저와 표를 바꾼 뒤 노름 1을 만드는 흐름이 큰 BN254의 마지막 지수를 설명합니다. 증명과 실제 원문 및 잘못된 후보의 반례를 같은 사례로 연결합니다.",
    "sharedGate": "고정 Rust 실행으로 작은 아홉 값·81쌍·기저 변경·비체 반례와 큰 지수 분해를 대조했습니다. 원복·연산 보존 검사만으로 틀린 표를 검출하지 못하는 경우를 명시합니다. 전체 페어링·최적 chain·성능은 실행하지 않았습니다."
  },
  "ai/math-numerical-precision-stability": {
    "action": "keep",
    "rationale": "같은 δ의 저장 자리·괄호 배치·실제 반올림 분기를 한 흐름에서 읽어야 입력 정밀도와 중간 저장의 차이를 확인할 수 있습니다. 같은 확인법을 지수 항·모멘트 차에 적용하고 정확한 정수의 축 반례로 계산 의미의 독립 경계를 마무리합니다. 개별 GPU 커널과 혼합 정밀도 학습 루프의 상세 정책은 연결 글로 넘깁니다.",
    "sharedGate": "δ=2^-11의 양방향 tie와 3c00/01/02, FP32 분산 0/1, 최대값 이동 뒤 exp(0)=1, log 비중 −1000, 같은 아홉 정수 합을 본문·그림·실행·원문에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/sparse-multiplication": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 A·B의 여덟 곱을 실제 탑의 계수·014 함수로 옮기고 빈 칸의 변화와 034의 다른 뜻을 비교합니다. 실제 D형 Miller와 비용 모형까지 이어야 계산 생략의 조건과 한계를 함께 이해할 수 있습니다.",
    "sharedGate": "같은 입력의 직접 다항식·일반 곱·전용 곱과 생성원 Miller 누적을 비교했습니다. 잘못된 위치 두 경우를 검출하며 시간·전체 페어링·선 생성 독립 검증은 실행 범위에 넣지 않습니다."
  },
  "banking/bank-balance-sheet-and-deposit-creation": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-27",
    "rationale": "대출로 생긴 지급 의무를 송금·상환하고 이후 지급 부족·손실을 다루는 한 은행의 연속 사례입니다. 별도 분기를 명시해 손실과 상환, 보험과 유동성 공급을 구분합니다.",
    "sharedGate": "같은 장부의 네 상태와 급매·차입 두 분기, 6+4 답 경로 및 공식 PDF 그림을 대조합니다. 시점·대상·제도 조건을 생략하지 않습니다."
  },
  "ai/prefix-caching-radix-attention": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-14",
    "rationale": "한 요청의 앞 기록이 어디서 일치하고 어떤 저장 위치를 공유하며 언제 반환되는지 하나의 경로로 설명합니다. 21절의 cache 가격은 같은 재사용을 계산 위치 18%와 가격 29%로 다시 세는 마무리 절입니다. 탐색·수명·순서·kernel 주소는 같은 재사용의 정확성을 결정하므로 R 사례를 이어가고 KV shape와 일반 block 배정의 정본은 연결해 재사용합니다.",
    "sharedGate": "R의 8자리·공유 6·hit 0/6/6과 12자리 저장, B=4의 0/4/4와 16자리, 보호 8·요구 5·반환 4를 본문·Viz·6+4에 맞춥니다. 실제 원문 11개·15패널·4장면·2수식과 390/1440을 확인하고 마지막 입력·namespace·hybrid·offline 경계 및 수치를 독립 검산합니다."
  },
  "ai/math-probability-expectation-variance": {
    "action": "keep",
    "rationale": "같은 네 순서 기록에서 질문·정보·곱 관계를 바꾸어야 조건부확률과 연쇄법칙 및 독립의 차이를 한 표로 검산할 수 있습니다. 결과를 숫자로 바꾸는 확률변수와 표본 평균의 흔들림은 기존 두 연결 글에서 이어가며 여기서는 사건과 비중의 계약을 마무리합니다.",
    "sharedGate": "네 기록의 1/4, 정보 B의 1/2과 C의 2/3, HT의 곱 복원, 주변 확률은 반반이나 HH=3/8인 반례, 세 쌍 1/4 대 세 확률의 곱 1/8을 같은 본문·그림·원문에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/elliptic-curves": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 P의 덧셈·비트 반복·좌표 변환을 실제 원문까지 이어야 저장 형태와 점의 유효성을 구분할 수 있습니다. 별도 cofactor 반례와 BN254 적용은 주 사례와 명확히 구별해 같은 글의 입력 경계를 설명합니다.",
    "sharedGate": "19점의 361쌍·20스칼라와 원본 중간값을 정수 계산에 대조했습니다. 실제 G1·G2 반례와 전체 페어링 관계는 실행했으며 EIP 파서 모형·실제 EVM·독립 페어링·상수 시간 검증 범위를 구분했습니다."
  },
  "banking/central-bank-and-policy-transmission": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-27",
    "rationale": "같은 은행의 지급 부족에서 자금 조달 조건을 바꾸고 그 의미를 공장의 장기 계약과 지출까지 이어야 현재 금리·미래 기대·장부의 관계를 구분할 수 있습니다. 국가별 틀은 이 연결의 조건을 비교합니다.",
    "sharedGate": "6억의 하루 이자와 거래 상대별 장부, 4.3→4.05%의 기대 경로, 6+4 답 경로와 실제 운영 문서의 조건을 대조합니다."
  },
  "ai/math-random-variables-expectation": {
    "action": "keep",
    "rationale": "같은 네 기록에서 함수·유도분포·기댓값을 차례로 만들고 같은 행의 점수·뒷면 수·제곱을 비교해야 선형성과 비선형 경계가 구체적 계산으로 연결됩니다. 표본평균의 분산과 추정 정확도는 다음 글로 넘기고 여기서는 어떤 평균을 정의했는지와 존재 조건을 마무리합니다.",
    "sharedGate": "X의 2·1·1·0에서 분포 1/4·1/2·1/4와 E[X]=1, 점수 평균 5, E[XY]=1/2 대 평균 곱 1, 제곱 평균 3/2 및 상수일 때 등호를 본문·그림·실제 MIT 식에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "banking/payment-clearing-settlement": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-12-27",
    "rationale": "같은 여섯 지시를 접수·대조·이행·실패와 두 통화 교환으로 이어야 지급량·유동성·신용노출·최종성을 구분할 수 있습니다. 분리 대신 같은 수치의 변화를 유지합니다.",
    "sharedGate": "260·10·120/100·원자적10을 독립 검산하고 실제 문서의 최종성·반환/PvP 조건 및 기초6·심화4를 대조합니다."
  },
  "ai/yarn-rope-extension": {
    "action": "keep",
    "rationale": "같은 위치 인코딩 사례에서 RoPE의 회전이 문맥 길이를 넘어설 때 무엇이 깨지고 YaRN이 어떻게 고치는지를 잇는 한 질문입니다. Viz가 늘어 줄 수가 많아졌을 뿐 새 학습 단위가 생기지는 않았습니다.",
    "sharedGate": "본문 사례의 위치 값과 주파수 계산이 그림과 복습 답에서 일치하는지 대조합니다.",
    "status": "reviewed",
    "reviewedAt": "2026-11-07"
  },
  "ai/math-variance-sampling": {
    "action": "keep",
    "rationale": "같은 네 점수에서 원래 퍼짐과 평균의 퍼짐을 비교해야 n−1 교정과 1/B의 서로 다른 분모가 연결됩니다. 그 점수를 같은 위치의 기울기로 재사용하며 표집 방식이 중심과 흔들림, 한 번의 감소에 미치는 차이를 계산하는 하나의 질문입니다. 장기 최적화 정리와 옵티마이저 상태는 연결 정본으로 남깁니다.",
    "sharedGate": "점수 3·2·2·1의 평균 2와 분산 1/2, 관측 1·2·3의 2/3 대 1, 독립 B=2의 분산 1/4와 큰 오차 확률 5/8, B=16의 상한 1/8을 대조합니다. 이어 복사의 분산 1/2, 비복원 분산 1/6, q 보정 평균 2, 손실 3/8→321/800을 본문과 그림, 원문 식, 복습 답에서 확인합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/pairing": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은P와Q의 점 이동·선 값·최종72승을 이어야 원시 값과 마지막 출력의 차이를 이해할 수 있습니다. 실제BN은 별도 곡선·정규화로 명시해 같은 역할에 대응합니다.",
    "sharedGate": "작은 정수 연산16쌍과360개 원소, 실제 고정 Rust의cE 비교와87개 선·두 쌍의 곱을 확인했습니다. 일반정리 증명·독립 페어링 구현·EVM·시간 측정과 검산 범위를 구분합니다."
  },
  "ai/cross-entropy": {
    "action": "keep",
    "rationale": "같은 글자의 코드 길이를 바꾸는 질문에서 한 사건 비용, 원래 평균, 모델 평균과 초과 비용이 차례로 나옵니다. 이 값을 실제 학습 함수로 옮길 때 필요한 로짓 미분과 정답 분모를 같은 네 관측으로 검산하므로 하나의 글로 유지합니다. 로그 법칙·일반 기댓값·역전파 계산 그래프는 연결 정본을 재사용합니다.",
    "sharedGate": "A·A·B·C의 6/7자리, 평균 1.5/1.75 bit, KL 0.25 bit, 우도 1/128, 로짓 Q−y, 실제 mean 7ln2/4와 가중 11ln2/6·11ln2/4, 큰 공통 로짓에서 0 대 ln3을 본문·그림·원문·6+4에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/crypto-primitives": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 C 기록의 바이트·루트·서명을 연결해야 포함 여부와 서명식 및 외부 승인 정책의 차이를 이해할 수 있습니다. 작은 순열과 군은 실제 규격과 다른 모형임을 명시합니다.",
    "sharedGate": "실제 해시·작은 군·289상태 순열·RFC 공식 벡터와 47바이트 서명 및 길이·등록 키 반례를 검산했습니다. 제품 보안과 실제 Poseidon·BIP 실행 범위를 구분합니다."
  },
  "ai/speculative-decoding-variants": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "큰 모델 한 번의 검증으로 여러 토큰을 확정해 순차 실행 횟수를 줄인다는 한 문장에 맞춰, 왜 실행 횟수가 줄어드는지부터 첫 불일치·후보의 출처와 모양·RAY 경로·비용·정확성으로 꼬리 질문을 잇습니다. Medusa 경로를 먼저 끝까지 추적하고 LayerSkip·MTP·SuffixDecoding도 각각 답·꼬리 질문·병목·같은 RAY 사례·남는 비용·선택 기준을 기본 화면의 독립 절에서 닫습니다.",
    "sharedGate": "prefix4·7입력·17/10칸·RAY [0,1,4]·KV [4,5,8]→[4,5,6]·글/기록7, LayerSkip 4층의 12개 층·자리 작업, MTP 1.85/(v+.016)와 x<.917, suffix score1.875와 전체 시간비80/14를 15개 깊이 절·도식·6+4 연습·원문 코드에서 맞춥니다. 여섯 도입 개념의 재귀 인과 계약을 검사하고 실제 CPU 실행·가정·논문 자기보고를 구분합니다."
  },
  "ai/fft": {
    "action": "keep",
    "rationale": "같은 네 값의 표현을 바꾸는 질문에서 가역성·회전 분해·실제 FFT 경로가 이어집니다. 그 출력을 창·필터·특징·모델 mixer가 어떻게 바꾸는지를 같은 입력으로 비교하므로 한 글에 유지합니다. 일반 복소수와 수치 안정성은 정본 글로 연결하고 여기서는 변환 계약과 적용 경계를 설명합니다.",
    "sharedGate": "네 출력·역복원, 8 Hz의 signed bin, Hann 출력, radix-2와 실제 radix-4, 원시 역변환 4배, 선형 [1,1,1,1,−4]와 원형 [-3,1,1,1], FNet 실수 투영의 [1,3,3,3]을 본문·도식·원문·6+4에서 대조합니다.",
    "status": "implemented",
    "reviewedAt": "2026-10-04"
  },
  "crypto/hash-theory": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 abc를 바이트·패딩·첫 라운드·원문·공격 경계에 반복 대입해야 SHA-256과 SHA-3의 역할 및 보장 조건을 연결할 수 있습니다. 트리의 상세 경로는 별도 정본으로 이어집니다.",
    "sharedGate": "실제 compact의 8입력·pad/read_state 위치·독립 순열 모형과 hashlib 및 로컬 길이 확장을 대조했습니다. 전체 라이브러리·CPU dispatch·실제 keccak 의존성·성능 검증을 구분합니다."
  },
  "ai/word2vec": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "문장에서 위치를 선택한 뒤 ID로 행을 읽어야 하나의 학습 쌍이 됩니다. 동일한 다섯 단어로 번호·역할·반경·실제 C의 방향을 연결하므로 이 앞단을 한 글에 유지합니다. 예측 목적의 미분과 음의 표본 학습은 기존 정본 두 글에서 확장합니다.",
    "sharedGate": "[1,3,2,3,4]에서 가운데의 saw 두 출현, W2·U3=2와 W3·U2=1, 실제 반경 [1,2,1,2,1]의 10쌍, 30개 수와 120바이트, 균일 거리 확률을 본문·Viz·원문·6+4에서 대조합니다."
  },
  "ai/attention-kernel-anatomy-and-backends": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "동일한 여덟 위치의 평균 4.5를 인과 조각·분할 합치기·메모리 장부·실제 구현 선택까지 추적하는 한 계약입니다. FA2·FA3와 엔진 선택의 독립 하드웨어 상세는 정본으로 연결하며 사례의 출력 조건과 비용 경계를 한 글에서 대조합니다.",
    "sharedGate": "8위치 d2, 16/10/6조각, 40밀집칸/36연결, 비인과 512FLOP와128/320B, 부분 평균의3/8·3/8·2/8, vLLM 자동B/명시A예외, Triton36/21/9/0을6+4·본문·3장면·13패널에서 대조합니다."
  },
  "crypto/poseidon-hash": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 두 수를 작은 라운드·역변환·혼합·출력·실제 원문·제약 실패에 반복 대입해 구성요소의 성질과 프로토콜의 보장 조건을 연결합니다. 스펀지 일반론은 기존 해시 정본으로 이어집니다.",
    "sharedGate": "289개 작은 입력의 전수 대조와 선택 Rust 원문 5입력·두 변형·최적화 전후·압축 및 독립 모형을 확인합니다. 실제 회로·증명·성능·보안과 후속 PDF 미열람 범위를 명시합니다."
  },
  "ai/word2vec-prediction-objectives": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 다섯 단어에서 입력을 모으는 규칙과 정답을 세는 규칙을 먼저 구분해야 두 출력 확률을 비교할 수 있습니다. CBOW의 평균 기울기와 나무 경로를 같은 C 분기에서 대조하므로 한 글로 유지하며, 행 조회와 음의 표본 목적은 별도 정본에 남깁니다. Huffman의 길이 최적성은 이 글의 나무 선택을 이해하는 데 필요한 독립 증명으로 설명합니다.",
    "sharedGate": "동일 W/U의 확률 .0929633/.191516, cat 주소001의 .098306, 평균의 1/C와 실제2×neu1e, 요청 빈도 모형30/16 대34/16 및 정렬 경계41을 본문·두Viz·실제원문·6+4에서 같은 조건으로 확인합니다."
  },
  "crypto/binary-field-proving": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-04",
    "rationale": "같은 1011/0110을 비트 계산·체 곱·계산표·두 질문·고정 원문에 반복 대입해 작은 기록과 큰 질문의 역할을 한 글에서 연결합니다. 일반 확장체와 Poseidon 선택은 정본으로 이어집니다.",
    "sharedGate": "256개 체 곱·15개 역원·256개 정직한 질문 조합과 반례를 확인합니다. 차수·확률·최종 기록 연결 및 실제 실행 범위를 구분하고 두 너비의 수식·11개 원문 패널·6+4를 검토합니다."
  },
  "ai/cuda-graph-capture": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "입력 3의 네 연산을 한 번 준비하고 다시 실행하는 한 계약을 주소·크기 선택·수명·비용까지 추적합니다. 연구 두 편은 같은 A/B 자리와 재시작 조건의 확장으로 연결하고 상세 컴파일러·실행 엔진 전반은 소유하지 않습니다.",
    "sharedGate": "3→4→8→11→22와 새 입력5→30, 완료14/20/10 μs 및 GPU가 바쁜14/14 반례, 5→8의37.5%와33→NONE, 원문 mixed/uniform 키,40 μs 준비의10회동률·11회순이득을 본문·수식·2도식·원문12패널·기초6/심화4에서 대조합니다."
  },
  "crypto/paillier-cryptosystem": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "같은 4와 3을 수식·암호문 합산·복호·고정 원문에 반복 대입하고 그 결과가 정수 표현과 API 조건에서 달라지는 이유를 연결합니다. 일반 CRT와 난수 생성은 정본을 재사용합니다.",
    "sharedGate": "n=15의 120개 조합과 n=21의 252개 CRT 왕복, 표현·재사용·변조·정규 검사 및 실행 한계를 검토합니다. 390/1440 수식·네 장면·10개 원문 패널과 6+4를 확인합니다."
  },
  "ai/word2vec-negative-sampling": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "추첨 비교를 추가하는 단계와 문장에서 출현을 지우는 단계를 같은 다섯 단어로 대조해야 두 학습 분포를 혼동하지 않습니다. 이상 손실·q와 k·실제 추첨·제거를 한 글에 두고 앞의 행 조회와 이후 전체 행렬 해석은 각 정본에 연결합니다.",
    "sharedGate": "같은 세 점수1의 손실2.939785·입력 기울기, 무게[1,1,1,8,1]/12, 원본 seed43의 red/dog와 seed0의5개 채택·red cat 남김을 본문·두 그림·원문·6+4에서 같은 조건으로 확인합니다."
  },
  "ai/launch-overhead-and-cpu-gpu-synchronization": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "같은 여섯 연산의 CPU 제출과 GPU 완료를 하나의 시간표로 추적해 실제 값 읽기·stream 의존성·범위 대기로 연결합니다. 주소·크기·graph 생성 계약은 기존 CUDA Graph 정본을 재사용하며 제출 병목의 진단과 완료 의미를 이 글이 소유합니다.",
    "sharedGate": "3→8→18→38, S2/L3/E2/G1의 완료10·18·26/10·20·30/7·11·15/7·14·21, 첫3.005 대3.06ms와장기간격2.5대2, A26/B50의범위, D1/D2의21/15μs를 본문·수식·4장면·원문12패널·6기초/4심화에서 대조한다."
  },
  "ai/agent-extension-boundaries": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "운영 DB의 같은 migration 요청을 Hook·Skill·Guardrail·Verifier의 네 판정 위치로 나눈 뒤 accepted·denied·rejected 실행과 실제 TypeScript에 다시 대입하는 13절의 단일 추적입니다.",
    "sharedGate": "APR-42·예상1200행의 정상 accepted, 승인 누락의 effectStarted=false·denied, 관찰1199행의 effectStarted=true·rejected를 본문·표·실행 코드·6기초/4심화에서 대조하고 제품별 pipeline 차이를 한계로 남깁니다."
  },
  "ai/subword-static-embeddings": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-06",
    "rationale": "조각 합성의 조회 결과는 사전·해시·문자 정규화와 행 파일의 조합으로 결정됩니다. run/runs의 같은 네 기여를 원문과 배포 반례까지 이어야 .vec만으로 OOV 기능이 유지된다는 오해를 막을 수 있어 한 글로 유지합니다. 앞선 단어 조회와 연쇄법칙은 정본을 재사용합니다.",
    "sharedGate": "run의 [0,5,5,7]→(4,.75), runs의 [5,5,6,3]→(1.75,1), Unicode의 (7,1)/(2,1)과 bucket 축소 후 (3,.75)를 본문·두 그림·실제 원문·6+4에서 같은 가정으로 대조합니다."
  },
  "crypto/groth16": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "같은 두 줄을 제약·정확한 몫·설정·증명·검증으로 연결하고 실제 원문의 8점 QAP과 API 경계를 대조합니다. 일반 보간·페어링·SNARK 보안 개념은 연결 글을 재사용하며 개별 구현 심화와 범위를 구분합니다.",
    "sharedGate": "독립 작은 산술과 원문 Rust의 실제 성공·실패, 고정 source/lock, humanize 및 390/1440 수식·4장면·10원문 패널·6+4를 확인합니다. 공동 설정·전체 보안·성능은 미검증으로 남깁니다."
  },
  "crypto/plonk": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "공개3·15와 비공개4의 같은 표를 selector 산술, 복사 누적곱, 몫, 숨김, 실제 구현까지 이어야 각 부품이 보장하는 범위를 구분할 수 있습니다. 일반 유한체·NTT·KZG·Fiat–Shamir는 정본을 재사용하고 PLONK의 연결 순서와 gnark 고정 구현을 이 글이 소유합니다.",
    "sharedGate": "F97 네 줄의 Z=1→50→67→76→1과 오류45, N(5)=78=T(5)85×42, 9409개 β·γ 및 두 점 blinding, gnark domain8·constraints3·proof520bytes와 실패 fixture를 26절·4장면·12원문 버튼·6기초/4심화에서 대조합니다."
  },
  "ai/text-unicode-encoding": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "같은 Aé가😀의 grapheme·code point·UTF-16·UTF-8 좌표가 정규화와 span 이동에서 어떻게 달라지는지 한 경로로 추적합니다. bit·byte부터 실제 utf8proc C 원문과 tokenizer 경계까지 같은 문자열을 쓰므로 한 글로 유지합니다.",
    "sharedGate": "raw5/6/11/4, NFC4/5/10/4, NFD6/7/14/4와 family7/11/25/1, malformed3종·surrogate·NUL 경계를 21절·2Viz의6장면·9개 C 원문 패널·6기초/4심화에서 실제 C와 Node 결과로 대조합니다."
  },
  "ai/inference-optimization-layers": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-05",
    "rationale": "100 ms 요청의 같은 시간표를 따라 분류·직렬 상한·상호작용을 이해한 뒤 요청 기다림과 실제 작업·비용의 차이를 확인합니다. vLLM의 설정과 측정 함수는 이 구별을 실제 코드로 검증하므로 한 글로 유지합니다. 개별 최적화의 내부 알고리즘은 각 정본을 재사용합니다.",
    "sharedGate": "100→80→64와 극한60 ms, 추가5/8 ms, 겹침80/20, 400 request-ms 대20 GPU-ms, 3→2/2→2 복사본, ROI−79.72%·1800일, 차이2.4와95%구간1.72–3.08을 22절·4장면·9원문패널·6기초/4심화에 동일 조건으로 대조한다."
  },
  "ai/inference-cost-and-capacity-planning": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-24",
    "rationale": "앞 글에서 측정한 SLO 충족 처리량 하나를 GPU 수·여유 용량·시간당 비용·확장 시점으로 바꾸는 단일 계획 질문입니다. 비용과 용량을 분리하면 같은 측정값과 요청 분포를 다시 세워야 하며, 자동 확장은 계산한 여유가 실제 준비 시간과 장애 범위를 견디는지 확인하는 마지막 단계입니다.",
    "sharedGate": "설명용 수요20 RPS·요청당300 token·GPU당1,000 token/s·계획 이용률0.7에서6,000 token/s와9장을 얻습니다. 0.7과 가격·전력·확장 배수는 보편값이 아니라 가정이며, 실제 결정은 같은 요청 분포의 SLO 충족 곡선·준비 시간·장애 실험으로 다시 정합니다."
  },
  "reasoning/argument-and-counterexample": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-06",
    rationale: "카드 결제 가게 100곳의 한 사례로 전제·결론 분리, 반례, 타당성, 건전성, 고전 원문과 현실의 확률 경계까지 같은 논증 검사 절차를 추적합니다. 다른 철학 글과 합치면 논증 검사가 지식·윤리 판단의 하위 요약으로 축소됩니다.",
    sharedGate: "전자제품 40곳·다른 카드 결제 50곳·전체 100곳이라는 가정이 본문·시각화·연습문제에서 같고, 전제 참·결론 거짓인 반례 한 곳을 끝까지 유지하는지 확인합니다.",
  },
  "epistemology/knowledge-belief-and-luck": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-06",
    rationale: "멈춘 시계 열 개의 한 사례로 믿음·참·정당화, 인식적 행운, 안전성, 게티어 원문과 경쟁 설명을 추적하는 지식론의 독립 입구입니다. 논증이나 윤리 글과 합치면 사실에 닿은 경로라는 질문이 사라집니다.",
    sharedGate: "1~10시에 멈춘 시계 10개와 실제 4시·12시, 11시 59분·12시 1분의 변화가 본문·시각화·문제에서 같은 우연과 안전성 경계를 보여 주는지 확인합니다.",
  },
  "ethics/consequence-duty-and-character": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-06",
    rationale: "알레르기 표시가 빠진 도시락 100개의 한 결정을 결과·의무·성품으로 세 번 읽고 고전 원문과 조직 절차까지 이어 가는 윤리 판단의 독립 입구입니다. 세 관점은 비교되어야 하지만 서로 다른 글로 떼면 같은 결정에서 충돌하는 이유를 잃습니다.",
    sharedGate: "도시락 100개·위험 후보 10개·중증 반응 2%·피해 5000만원·회수 100만원의 가정과 분배 경계가 본문·시각화·문제에서 일치하는지 확인합니다.",
  },
  "economic-history/agrarian-surplus-and-state": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-06",
    rationale: "1200자루의 한 장부로 실물 재고·기록·청구권·배분 권한을 나누고 기원전 3100~2900년 무렵 점토판의 해석 한계까지 추적하는 경제사 시간축의 첫 입구입니다. 뒤 산업화 글과 합치면 수천 년을 건너뛰며 회계와 초기 국가 형성의 질문이 얕아집니다.",
    sharedGate: "100가구×12=1200, 종자100+비상50+지급1000=1150, 장부50·실물30·차이20이 본문·시각화·문제에서 일치하고 실제 유물 수치가 아니라 가정임을 밝히는지 확인합니다.",
  },
  "economic-history/industrial-revolution-wages-and-energy": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-06",
    rationale: "같은 기계의 손익을 두 임금 수준에서 계산하고 상대 가격에서 생산성·실질임금·생활 분배까지 이어 가는 산업화의 독립 시기 단위입니다. 앞 장부 글이나 뒤 국제 통화 글과 합치면 기업의 채택 문턱과 가구 생활의 시차가 사라집니다.",
    sharedGate: "사람 방식 10w, 기계 방식 50+4w, 주급10에서100대90, 주급6에서60대74, 문턱8.33과 1780=100·1840 노동자당 산출146/실질임금112(Allen 2009 +46%·+12%)가 본문·문제에서 일치하는지 확인합니다.",
  },
  "economic-history/gold-standard-depression-bretton-woods": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-06",
    rationale: "준비자산 100과 순지급 20의 같은 압력을 금본위제·브레턴우즈·변동환율에서 처리해 1870년대부터 1970년대까지 이어 가는 하나의 국제 통화 질서 전환입니다. 세 제도를 떼면 앞 체제의 실패가 다음 설계의 선택지를 만든 경로가 끊깁니다.",
    sharedGate: "금100·통화500·교환5:1·순지급20·잔액80·통화/금6.25의 가정과 1870~1880년대·1930년대·1944년·1971년·1970년대 초의 시기 구분이 본문·문제에서 일치하는지 확인합니다.",
  },
  "political-philosophy/consent-liberty-and-legitimate-power": { action: "keep", status: "reviewed", reviewedAt: "2026-10-06", rationale: "100가구의 야간 영업 표결 하나로 다수결, 동의, 권한, 자유, 해악, 비례성, 이의 절차까지 강제력의 정당성 검사를 끝까지 추적합니다.", sharedGate: "100가구·찬성 60·반대 40·야간 생활 의존 15라는 가정이 본문·시각화·연습문제에서 같고 표 수와 정당성을 구분하는지 확인합니다." },
  "philosophy-of-science/evidence-models-and-causal-explanation": { action: "keep", status: "reviewed", reviewedAt: "2026-10-06", rationale: "비·우산·사고 100일 사례 하나로 관측, 모형, 예측, 상관, 개입, 인과 설명과 비인과 설명의 경계를 끝까지 추적합니다.", sharedGate: "100일·비 40일·우산 판매 42일·사고 25일·교차 빈도가 본문·시각화·연습문제에서 같고 판매 금지와 배수 개선을 구분하는지 확인합니다." },
  "mind-and-language/behavior-meaning-and-machine-understanding": { action: "keep", status: "reviewed", reviewedAt: "2026-10-06", rationale: "중국어 문답 100개와 90점 사례 하나로 행동 기준, 구문·의미, 시스템 귀속, 튜링 게임, 중국어 방과 현재 AI 판단 범위를 끝까지 추적합니다.", sharedGate: "전체 100·익숙한 80·새 조합 20·정답 90이라는 가정이 본문·시각화·연습문제에서 같고 행동·의미·의식을 구분하는지 확인합니다." },
  "economic-history/trade-credit-and-long-distance-networks": { action: "keep", status: "reviewed", reviewedAt: "2026-10-06", rationale: "은 6미나 점토판 한 사례로 실물·청구권, 신용, 중개, 결제 표준과 다중 교역망을 같은 시간 경로에서 추적합니다.", sharedGate: "전체 6미나·첫 2미나·후속 4미나가 본문·시각화·연습문제에서 같고 계약 한 건과 교역망 전체를 구분하는지 확인합니다." },
  "economic-history/colonial-plantations-slavery-and-extraction": { action: "keep", status: "reviewed", reviewedAt: "2026-10-06", rationale: "설탕 판매액 100의 한 장부로 토지·강제 노동·운송·금융·제국 세금·자산 축적과 자료 누락을 같은 상품 경로에서 추적합니다.", sharedGate: "판매 100·기록 비용과 세금 55·소유주 잔여 45라는 가정이 본문·시각화·연습문제에서 같고 무임금 노동과 권리 손실을 잔여 계산에서 분리하는지 확인합니다." },
  "economic-history/decolonization-oil-shocks-and-debt": { action: "keep", status: "reviewed", reviewedAt: "2026-10-06", rationale: "수출 100·석유 수입 40인 나라의 외화 장부로 탈식민, 교역조건, 개발 대출, 페트로달러 재순환과 부채 위기를 시간순으로 추적합니다.", sharedGate: "수출 100·초기 수입 90·유가 충격 뒤 수입 130·외채 130·금리 5%와 12%가 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/china-since-1800-households-markets-and-reform": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "생산 100의 농가 장부에서 잔여 청구권·이중 경로·특구 실험을 같은 점진적 개혁의 서로 다른 규모로 추적합니다.", sharedGate: "생산 100·의무 60·기존 잔여 40·추가 생산 10·새 잔여 50이 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/japan-money-banks-industry-and-catchup": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "공장 투자 100의 통화·신용·기반 장부로 메이지 통화 통일과 전후 복구, 구조 전환을 하나의 추격 경로에서 구분합니다.", sharedGate: "투자 100·기업 자금 20·은행 대출 60·공공 기반 20이 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/south-asia-markets-colonial-railways-and-development-state": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "산지에서 시장까지의 가격 장부로 식민 철도·독립 뒤 개발국가·외환 자유화를 권리와 비용이 바뀌는 시간순 경로로 잇습니다.", sharedGate: "산지 10·운송 2·세금 1·손실 1·도착가격 14·비교가격 16·거래 여지 2가 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/africa-slave-trades-colonial-tax-and-commodity-dependence": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "농가의 현금 장부로 여러 노예무역의 장기 손상, 식민 조세와 독립 뒤 원자재 의존을 강제와 가격의 연속 경로로 읽습니다.", sharedGate: "현금작물 판매 20·운송과 중개 4·현금세 10·농가 잔여 6이 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/mena-land-debt-oil-and-diversification": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "석유 계약의 판매액이 국가 예산과 가구·기업에 전달되는 장부로 토지·외채·양허·다각화를 잇되 산유국과 비산유국을 구분합니다.", sharedGate: "석유 판매 100·기업과 생산 30·부채 10·정부 가용 60, 가격 하락 뒤 판매 70·가용 30·부족 30이 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/latin-america-exports-import-substitution-and-debt": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "외화 장부로 수출 호황·수입대체 산업화·국제대출과 1982년 부채위기를 국내 권력과 세계 가격이 결합한 경로로 추적합니다.", sharedGate: "첫해 수출 100·수입 80·이자 10·잔액 10과 둘째 해 수출 80·수입 80·이자 18·잔액 −18이 본문·시각화·연습문제에서 같은지 확인합니다." },
  "economic-history/land-rights-enclosure-rent-and-urbanization": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-07",
    rationale: "공동 이용권이 법정 인클로저와 도시 임대료로 이어지는 한 토지 권리·분배 경로를 같은 95→75 장부에서 추적합니다.",
    sharedGate: "생산 100→120과 가구 몫 95→75를 권리·임대료·경계 비용으로 함께 설명하고 영국 사례의 지역 한계를 남깁니다.",
  },
  "economic-history/demography-family-economy-and-care": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-07",
    rationale: "출생·사망의 시차가 가구 시간과 연령별 제도 수요로 이어지는 한 인구·가족경제 경로입니다.",
    sharedGate: "1,000명당 자연증가 5→25→10을 가구 생산·돌봄·연령 구조와 연결하고 이주와 국가별 차이를 남깁니다.",
  },
  "economic-history/firms-banks-insurance-and-institutional-investors": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-07",
    rationale: "공장 100의 조달과 손실을 회사·은행·보험의 서로 다른 청구권으로 나누고 기관투자자까지 잇는 한 금융기관사 경로입니다.",
    sharedGate: "30+60+10=100과 화재 뒤 자산 90을 지급 순서·책임·보험 조건으로 검산하고 영미 중심 범위를 밝힙니다.",
  },
  "economic-history/labor-bargaining-social-insurance-and-welfare-state": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-07",
    rationale: "임금 노동의 위험을 교섭과 사회보험, 보장의 충분성으로 나누는 한 노동·복지 제도 경로입니다.",
    sharedGate: "월급 100에서 평소 95·사고 뒤 85를 계산하고 임금·노동조건·급여 범위와 비공식 노동의 공백을 함께 봅니다.",
  },
  "economic-history/great-inflation-disinflation-and-financialization": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-07",
    rationale: "생활물가와 기대·긴축이 금리·채권·비은행 금융으로 전달되는 1965년 이후 한 거시금융 전환 경로입니다.",
    sharedGate: "108÷114의 실질구매력을 정책·공급 충격·긴축 비용과 시장금융화에 연결하되 미국 경로를 세계화하지 않습니다.",
  },
  "economic-history/containers-value-chains-platforms-and-climate-transition": {
    action: "keep", status: "reviewed", reviewedAt: "2026-10-07",
    rationale: "판매가 100의 물건·돈·정보·위험·배출 흐름을 컨테이너에서 플랫폼과 기후 전환까지 추적하는 한 세계 생산망 경로입니다.",
    sharedGate: "35+8+15+12+20+10=100과 운송 충격 뒤 108을 노동·재고·가격·배출 비용과 네 공식 자료에 대조합니다.",
  },
  "economic-history/north-america-land-slavery-railroads-and-mass-production": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "판매 100의 권리 장부로 토지 수용·노예 자본·철도와 은행·대량생산을 한 대륙 시장 형성 경로에서 추적합니다.", sharedGate: "100−30=70과 100−30−35=35를 검산하되 강제노동의 폭력과 권리 손실을 금액으로 상쇄하지 않고 미국 경로의 지역 한계를 밝힙니다." },
  "economic-history/europe-serfdom-states-industrialization-and-integration": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "농가의 생산·의무·잔여 장부로 유럽 내부의 농촌 제도·재정국가·산업 수렴이 지역마다 다른 한 비교 경로를 설명합니다.", sharedGate: "100−30−10−40=20과 110−25−15−20−35=15를 검산하고 생산 증가와 권리·생활 몫의 변화를 구분합니다." },
  "economic-history/southeast-asia-ports-plantations-and-export-industrialization": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "수출 100의 국내 잔여를 따라 기존 항구망·식민 상품 거점·독립 뒤 수출 제조 전환을 한 부가가치 경로에서 설명합니다.", sharedGate: "100−30−15−35=20을 검산하고 총수출과 현지 임금·세금·공급업체·재투자 몫을 분리하며 열한 나라의 차이를 남깁니다." },
  "economic-history/central-asia-pastoralism-irrigation-planning-and-corridors": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "물 배분 한 장부로 목축·관개·소련 생산 할당·독립 뒤 내륙 회랑을 자원과 이동권의 연속 경로에서 추적합니다.", sharedGate: "60+25+15=100과 55+10+5=70을 검산하고 면화 생산과 하류 식량·생활·생태 비용, 국가별 차이를 함께 밝힙니다." },
  "economic-history/oceania-indigenous-land-settler-exports-and-island-economies": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "원주민 토지·친족 교환에서 정착민 수출과 작은 섬의 송금·관광·주권 수입까지 권리와 외부소득의 다른 경로를 비교합니다.", sharedGate: "35+25+30+10=100과 35+20+10+10=75를 검산하고 대륙 정착민 경제와 태평양 섬 경제를 같은 평균으로 묶지 않습니다." },
  "economic-history/war-finance-public-debt-and-welfare-state-capacity": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "전쟁비 조달 한 장부가 미래 세원을 담보한 국채와 전후 복구·사회급여의 재정계약으로 이어지는 국가 역량 경로입니다.", sharedGate: "35+40+15+10=100과 40+30+20+10=100을 각각 조달 수단과 지출 목적으로 구분하고 유럽·영국 사례의 한계를 밝힙니다." },
  "global-history/empires-roads-taxes-and-law": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "곡물 100자루가 명부·징수·도로·현지법을 거치는 한 제국 통치 경로를 추적합니다.", sharedGate: "100=30+60+10의 장부와 아소카 칙령의 전달·집행 경계를 본문·시각화·문제에서 같게 확인합니다." },
  "global-history/trade-religion-and-translation-networks": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "향신료 100묶음과 책 한 권이 계절풍·항구·디아스포라·번역을 서로 다른 속도로 지나는 한 연결망을 설명합니다.", sharedGate: "100→80→50의 상품 경로와 직접 관찰·전언·전설의 사료 경계를 함께 확인합니다." },
  "global-history/conquest-disease-silver-and-oceanic-exchange": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "포토시 은 100의 생산·운송·결제와 강제 노동·감염병 비용을 같은 대양 회로에서 추적합니다.", sharedGate: "100→60→40은 설명용 수치임을 표시하고 미타·은 장부·지역별 감염 자료의 서로 다른 증거 범위를 확인합니다." },
  "global-history/revolutions-citizenship-and-industrial-empires": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "주민 100명의 보편 선언·실제 시민 명부·제국 바깥의 차등 권리를 한 정치 장부로 추적합니다.", sharedGate: "30+40+30의 권리 장부와 1789년 선언·1885년 외교 문서의 작성자·누락된 당사자를 대조합니다." },
  "global-history/world-wars-depression-and-mass-states": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "100가구의 노동·식량·돌봄·상실이 두 전쟁과 불황, 식민 동원과 전후 약속을 거치는 한 동원 경로를 설명합니다.", sharedGate: "25+35+25+15의 설명용 장부와 현실의 중복을 구분하고 국제연맹 10·11·22조와 미국 한 지역 자료의 범위를 확인합니다." },
  "global-history/cold-war-decolonization-and-globalization": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "신생국 예산 100이 양극 원조·비동맹 공동 행동·개발 차관·다자 무역 규칙을 거치는 한 정책 공간 문제를 설명합니다.", sharedGate: "30+25+20+15+10의 예산과 지원 조건을 맞추고 반둥 공동성명과 마라케시 선언의 공식 목표·실제 결과 경계를 구분합니다." },
  "philosophical-traditions/confucian-ritual-role-and-humane-rule": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "유가의 예는 욕망을 억누르는 겉형식이 아니라 관계와 역할을 반복해 인을 행동으로 옮기고, 지도자의 모범으로 공동 판단을 기르는 장치입니다. 세 개념이 한 생활 사례의 판단 경로를 단계별로 엽니다.",
    "sharedGate": "50+20+20+10의 곡물 장부와 관리의 태도를 함께 보고 『논어』·『순자』의 서로 다른 논증을 구분합니다."
  },
  "philosophical-traditions/daoist-names-noncoercive-action-and-change": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "도가의 무위는 손을 놓는 상태가 아니라 이름과 욕망이 만든 과도한 개입을 알아차리고 사물의 변화와 되먹임에 맞춰 강제를 줄이는 행동 원리입니다. 세 개념이 한 생활 사례의 판단 경로를 단계별로 엽니다.",
    "sharedGate": "100→60과 100→85의 수문 결과를 맞추고 『도덕경』 원문과 현대 학술 해석의 증거 수준을 구분합니다."
  },
  "philosophical-traditions/buddhist-aggregates-impermanence-and-not-self": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "초기 불교의 다섯 집합·무상·무아는 사람을 없애는 선언이 아니라 변하고 통제되지 않는 경험을 영원한 나로 붙잡는 과정을 검사해 다음 반응의 여지를 찾는 도구입니다. 세 개념이 한 생활 사례의 판단 경로를 단계별로 엽니다.",
    "sharedGate": "0~10초의 경험 구간은 설명용임을 밝히고 SN 22.59의 통제 논증·변화 질문과 현대 해석 논쟁을 구분합니다."
  },
  "philosophical-traditions/gita-action-results-and-release": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "『바가바드 기타』의 카르마 요가는 통제 가능한 행위를 성실히 하되 결과 전체를 자기 보상으로 소유하려는 집착을 줄이는 길이며, 무관심이나 무행동과 다릅니다. 세 개념이 한 생활 사례의 판단 경로를 단계별로 엽니다.",
    "sharedGate": "35+25+20+20의 수확 조건은 설명용임을 밝히고 2.47의 네 지시와 3.19의 행위 지속을 함께 확인합니다."
  },
  "philosophical-traditions/islamic-causation-reason-and-revelation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "고전기 아랍어권의 인과 논쟁은 관찰된 규칙, 자연물의 인과력, 필연적 연결과 신의 행위를 구분하며 팔사파와 칼람 내부에서도 서로 다른 답을 만들었습니다. 세 개념이 한 생활 사례의 판단 경로를 단계별로 엽니다.",
    "sharedGate": "10회 성공·0회 실패의 관찰과 11번째 필연 주장을 구분하고 1차 저작과 2025년 개정 학술 개관의 역할을 나눕니다."
  },
  "philosophical-traditions/akan-personhood-community-and-agency": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "아칸 인격론의 현대적 논쟁은 인간으로서의 기본 지위와 공동체 속에서 기르는 도덕적 인격을 구분하면서, 관계가 행위자를 만들고 개인이 관계를 비판하는 두 방향을 함께 봅니다. 세 개념이 한 생활 사례의 판단 경로를 단계별로 엽니다.",
    "sharedGate": "70+20+10의 기여 장부와 10가구의 면제·비판 이유를 함께 보고 아칸 특정 논의와 아프리카 윤리 일반 비교를 구분합니다."
  },
  "philosophy-topics/identity-through-change": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "시간에 따른 정체성은 닮음과 바로 그 하나임을 구분하고, 물질·시공간 경로·기능·인과적 역사 가운데 어떤 지속 기준을 쓰는지 공개해야 판단할 수 있습니다. 세 개념이 하나의 생활 사례를 단계별로 엽니다.",
    "sharedGate": "A의 연속된 경로와 B의 옛 물질을 맞세우고 수적 동일성과 질적 닮음을 구분합니다."
  },
  "philosophy-topics/free-will-control-and-responsibility": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "자유와 책임은 원인이 없다는 느낌보다 대안 가능성, 행동이 자기 이유에서 나온 원천성, 정보·이유·강제에 대한 실제 통제 조건을 나눠 판단해야 합니다. 세 개념이 하나의 생활 사례를 단계별로 엽니다.",
    "sharedGate": "정보·대안·이유 반응·강제 없음의 100점 표는 설명용이며 법적 책임 산식이 아님을 밝힙니다."
  },
  "philosophy-topics/reference-context-and-speech-acts": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "말의 작동은 표현이 대상을 가리키는 지시, 상황이 해석을 좁히는 맥락, 같은 내용으로 주장·약속·명령을 수행하는 발화의 힘을 나눠야 이해할 수 있습니다. 세 개념이 하나의 생활 사례를 단계별로 엽니다.",
    "sharedGate": "100명의 해석 비율은 설명용이며 다수의 연상이 단어의 참뜻이나 작품 품질을 결정하지 않음을 밝힙니다."
  },
  "philosophy-topics/consciousness-pain-and-other-minds": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "의식과 다른 마음은 경험의 현상적 성격, 당사자의 1인칭 증거, 관찰 가능한 3인칭 증거를 구분한 뒤 유추·최선의 설명·증언을 함께 써서 접근해야 합니다. 세 개념이 하나의 생활 사례를 단계별로 엽니다.",
    "sharedGate": "8점과 맥박 +20은 서로 환산할 절대 단위가 아니며 뇌 상관관계와 경험의 완전한 설명을 구분합니다."
  },
  "philosophy-topics/aesthetic-taste-judgment-and-context": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "미적 판단은 개인의 첫 반응을 출발점으로 삼되 작품의 확인 가능한 특징, 반복 비교로 기른 주의, 장르와 역사적 맥락을 이유로 제시하며 다수결과 전문가 권위를 함께 점검합니다. 세 개념이 하나의 생활 사례를 단계별로 엽니다.",
    "sharedGate": "60대 40과 75명은 설명용이며 인기나 합의가 작품 가치를 자동으로 증명하지 않음을 밝힙니다."
  },
  "philosophy-topics/meaning-in-life-attraction-worth-and-commitment": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "삶의 의미는 순간 행복이나 도덕 점수 하나보다 사람이 마음을 두는 활동과 독립적으로 가치 있는 대상이 지속적이고 수정 가능한 참여 속에서 만나는지 살펴야 합니다. 세 개념이 하나의 생활 사례를 단계별로 엽니다.",
    "sharedGate": "100시간의 비율은 권장안이 아니며 행복·도덕·의미와 개인의 선택·사회적 접근 조건을 구분합니다."
  },
  "markets/no-arbitrage-cost-of-carry-and-basis": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "선물 호가에 거래 기회가 있는지 판단하려면 미래 가격을 예측하기에 앞서 현물로 같은 결과를 만드는 비용부터 따져야 한다.",
    "sharedGate": "100에 자금 비용 5를 더하고 배당 2를 빼서 103을 구한다. 선물 매도 가격 108에서 남는 차이 5가 실제 거래 비용을 견디는지 확인한다."
  },
  "markets/clearing-margin-and-default-waterfall": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "가격 위험을 줄인 회사가 왜 오늘 현금을 마련해야 하는지 알아보려면 하루 손익과 증거금 잔액을 시간순으로 이어야 한다.",
    "sharedGate": "잔액 12에서 손실을 반영해 4가 남았을 때 다시 12로 채우는 데 필요한 8을 계산한다. 이 금액과 계약 원금, 부도 뒤의 손실 분담을 구별한다."
  },
  "markets/option-replication-and-put-call-parity": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "콜과 똑같이 지급하는 주식과 차입의 조합을 찾으면 두 경우의 만기 금액에서 오늘의 비용까지 거슬러 갈 수 있다.",
    "sharedGate": "반 주를 보유하고 40을 빌린 경우 주가가 120이면 20이 남고 80이면 0이 남는지 계산한다. 두 경우를 모두 맞춘 뒤 오늘의 조달 비용을 확인한다."
  },
  "markets/option-greeks-volatility-and-dynamic-hedging": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "주가와 변동성이 함께 움직인 날에 옵션값이 얼마나 달라지는지 설명하려면 각 변화의 기여와 시간 경과를 같은 하루 손익에 모아야 한다.",
    "sharedGate": "주가 변화의 델타와 감마 기여 1과 0.08, 변동성의 기여 0.45를 시간 효과와 합친다. 근삿값과 실제 가격 차이가 커지면 민감도를 다시 구한다."
  },
  "markets/interest-rate-derivatives-from-fra-to-swaptions": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "변동금리 대출의 이자 부담이 얼마나 줄었는지 판단하려면 차액이 생기는 기간과 현금 정산일을 맞춰야 한다.",
    "sharedGate": "10억 원의 연 2%포인트 차이를 90일과 360일 기준으로 환산해 기간 말 500만 원을 구한다. 앞당겨 정산할 때 계약별 할인 조건을 적용해 두 결과를 대조한다."
  },
  "markets/derivatives-suitability-disclosure-and-sales-practice": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "수출대금을 보호하려고 선택한 계약이 언제 더 큰 위험을 만드는지 보려면 계약의 지급 조건과 고객이 실제로 받을 금액을 대조해야 한다.",
    "sharedGate": "받을 돈보다 1억 달러를 더 팔 때 환율 차이 200원으로 생기는 부담 200억 원을 계산한다. 고객의 서명과 계약 당시 확인한 사실을 구별한다."
  },
  "markets/currency-hedging-forward-points-and-cross-currency-basis": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "석 달 뒤 받을 수출대금 중 지금 얼마를 미리 팔지 정하려면 결제일과 통화별 금리, 예상 수금액을 같은 계약에 맞춰야 한다.",
    "sharedGate": "환율 1350에 1.0075를 곱하고 1.0125로 나눈 뒤 80만 달러를 환산한다. 실제 수금액이 줄었을 때 미리 팔기로 한 금액이 남는지 계산한다."
  },
  "markets/commodity-carry-convenience-yield-and-roll": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "지금 쓸 수 있는 원유가 선물 가격에 어떤 영향을 주는지 보려면 저장 비용과 재고를 갖고 있는 이점을 같은 기간에 맞춰야 한다.",
    "sharedGate": "75에 0.75와 1을 더하고 2를 빼서 74.75를 구한다. 75와 78의 차이를 만기 교체 당일 현금 지출로 기록하면 어디서 오차가 생기는지 확인한다."
  },
  "markets/option-strategies-and-structured-notes": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "구조화채권의 추가 수익이 어디에서 멈추는지 알려면 지수 구간별로 두 옵션의 지급액을 합쳐 봐야 한다.",
    "sharedGate": "지수 90·110·130에서 행사가 100과 120인 두 콜의 차이를 계산한다. 장벽 접촉 여부로 결과가 달라지는 계약은 같은 만기 지수에서도 따로 비교한다."
  },
  "markets/credit-derivatives-default-risk-and-tranches": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "한 회사채를 계속 보유한 채 신용사건에 따른 손실을 이전하는 거래를 추적한다. 단일 계약의 지급 조건에서 여러 회사가 함께 부도날 때 지수 손실을 구간별로 나누는 문제까지 연결한다.",
    "sharedGate": "원금 1억 원에 연 2%를 적용한 200만 원과 회수율 40%일 때 보호 지급액 6천만 원, 단순 부도강도 약 3.33%를 대조한다. 계약에서 정한 신용사건과 실제 채권 손실이 일치하는지도 살핀다."
  },
  "markets/otc-master-agreement-collateral-netting-and-cva": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 상대방과 맺은 계약을 묶어 상계하고 담보를 차감한 뒤에 남은 노출을 구한다. 가격에 반영할 신용위험을 계산하려면 상계의 효력과 실제 담보 교환 여부도 알아야 한다.",
    "sharedGate": "9에서 7을 빼면 2이고 담보 1.5를 차감하면 0.5다. 별도 예의 신용가치조정 10×2%×60%=0.12와 구분하고 어느 계약을 상계했는지 확인한다."
  },
  "markets/var-expected-shortfall-stress-and-model-risk": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 열 개의 손실을 순서대로 놓고 문턱값과 그 너머의 평균을 구한다. 자료에서 관측하지 못한 충격을 별도로 가정해 두 지표의 한계를 살핀다.",
    "sharedGate": "신뢰수준 80%의 예에서 VaR 4와 ES 8을 확인하고 별도 스트레스 손실 18과 비교한다. 규제에서 쓰는 97.5%와 예제의 신뢰수준을 구분한다."
  },
  "markets/minimum-variance-hedge-ratio-and-basis-risk": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 재고를 두고 금액을 전부 맞춘 선물 수량과 손익 분산을 줄이는 수량을 비교한다. 베이시스가 변할 때 남는 손익을 봐야 수량을 정한 근거와 한계를 함께 이해할 수 있다.",
    "sharedGate": "재고 1억 원을 계약당 250만 원으로 나눈 40계약에 기울기 0.8을 적용하면 32계약이다. 한 번의 손익과 전체 표본에서 계산한 분산을 나누어 확인한다."
  },
  "markets/binomial-black-scholes-and-early-exercise": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 풋옵션의 만기 지급액을 두고 각 시점의 보유 가치와 즉시 행사 가치를 비교한다. 유럽형과 미국형 가격의 차이는 중간에 행사할 수 있는 선택에서 생긴다.",
    "sharedGate": "위험중립 가중치 0.625로 계산한 하락 시점의 보유 가치 15.24와 행사 가치 20을 대조한다. 미국형 약 7.99와 유럽형 약 6.29가 각 경로에서 나오는지 확인한다."
  },
  "markets/implied-volatility-surface-skew-and-smile": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "한 주식의 옵션 호가에서 내재변동성을 구하고 행사가와 만기에 따라 배열한다. 그 표면을 읽을 때 호가가 없는 구간의 추정과 미래 변동성에 관한 해석을 구분한다.",
    "sharedGate": "세 호가에서 구한 30%·20%·24%의 위치를 확인한다. 110 콜에서 90 풋을 뺀 위험반전이 −6%포인트인지 그림과 본문에서 대조한다."
  },
  "markets/yield-curve-bootstrapping-multicurve-and-key-rate-hedging": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "짧은 만기의 할인계수로 다음 만기의 값을 풀고 원래 채권 가격을 재현한다. 같은 현금흐름을 놓고 할인과 금리 예측에 쓰는 곡선을 구분한 뒤 만기별 위험을 측정한다.",
    "sharedGate": "100=5×0.96+105×DF₂에서 구한 DF₂ 약 0.9067로 2년 무이표 금리 약 5.02%와 1년 뒤 선도금리 약 5.88%를 대조한다. 스왑금리 5%와 각각의 용도를 구분한다."
  },
  "markets/xva-funding-margin-and-wrong-way-risk": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 거래에서 신용위험과 자금조달 비용이 가격에 어떻게 들어가는지 항목별로 살핀다. 증거금 비용을 두 번 더하거나 노출과 부도확률이 함께 커지는 상황을 빠뜨리면 합계가 달라진다.",
    "sharedGate": "조정한 가치 9.2와 개시증거금 5의 1년 조달 비용 0.1을 대조한다. 독립 가정 아래의 0.12와 동시에 악화될 때의 0.54를 비교하고 조정 항목이 겹치는지 확인한다."
  },
  "markets/market-risk-backtesting-pnl-attribution-and-model-governance": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 모형으로 계산한 위험과 관측한 손익을 놓고 한도 초과 횟수와 손익의 차이를 각각 설명한다. 독립 검증과 모형 변경 절차는 그 차이를 발견한 뒤 내릴 결정에 해당한다.",
    "sharedGate": "열흘 예시의 예외 3건과 250일 사례의 예외 7건을 나눠 본다. 후자가 황색 구간과 계수 1.83에 해당하는지, 실제 손익과 가상 손익, 모형 손익을 구별했는지 확인한다."
  },
  "markets/brownian-motion-ito-and-risk-neutral-pricing": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "주가가 하루 동안 변할 때 그 제곱의 변화도 함께 계산한다. 짧은 시간의 무작위 변동이 쌓이면 이차항이 남는 이유를 본 뒤 옵션 가격을 구하는 확률 가중치까지 연결한다.",
    "sharedGate": "20%×100÷√252는 약 1.26이고 이를 제곱하면 약 1.59다. 100e^(5%/252)로 계산한 약 100.0198과 비교하고 실제 경로의 확률과 가격 계산에 쓰는 가중치를 구분한다."
  },
  "markets/monte-carlo-path-dependent-pricing-and-variance-reduction": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 네 경로의 지급액으로 평균을 구한 뒤 독립 표본을 어떻게 묶는지에 따라 표준오차가 달라지는 이유를 살핀다. 경로 수를 늘릴 때 줄어드는 오차와 모형에 남는 오차를 구분한다.",
    "sharedGate": "지급액 5, 0, 10, 0의 평균은 3.75다. 네 표본을 독립으로 가정한 표준오차 약 2.39와 두 쌍의 평균 2.5, 5에서 구한 표준오차 1.25를 대조한다."
  },
  "markets/black-scholes-pde-finite-difference-and-numerical-error": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "만기 때 받을 돈을 격자에 적고 한 시점씩 거슬러 오늘의 옵션 가치를 구한다. 같은 예로 방정식의 항과 격자 계산을 맞추고 만기와 경계에서 생길 수 있는 오차를 찾는다.",
    "sharedGate": "주가 100에서 두 번의 차분으로 구한 (10−0+0)/100=0.1을 대입한다. 0.5×0.2²×100²×0.1×0.01=0.2를 확인하고 격자를 좁힐 때의 수렴과 모형이 현실에 맞는지를 구분한다."
  },
  "markets/local-stochastic-volatility-jumps-and-calibration": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "하나의 옵션 가격표에 고정 변동성을 적용해 남는 오차를 먼저 센다. 주가와 시간에 따라 변동성이 달라지거나 가격이 한 번에 움직이는 모형이 그 오차의 어느 부분을 설명하는지 비교한다.",
    "sharedGate": "30%와 20%, 24%에 모두 20%를 적용하면 절대 오차의 합은 14%포인트다. 10%를 하루 변동폭 20%÷√252로 나눈 약 7.9와 함께 확인하고 호가에 맞춘 결과와 미래 움직임을 구분한다."
  },
  "markets/short-rate-hjm-and-interest-rate-model-risk": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 초기 금리곡선에서 하루 뒤 움직임을 계산한다. 단기금리 한 점의 변화와 만기별 선도금리의 변화를 나란히 두고 평균 변화율에 어떤 조건이 붙는지 비교한다.",
    "sharedGate": "0.5×(4%−3%)÷252는 하루 약 0.2bp이고 1%÷√252는 약 6.3bp다. 한 요인 모형에서 계산한 1%×(1%×2)=연 2bp와 단위를 섞지 않는다."
  },
  "markets/hazard-rate-curve-recovery-and-credit-correlation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "신용 스프레드로부터 한 회사가 부도나지 않을 확률을 추정한다. 두 회사로 범위를 넓혀 각각의 부도확률이 같더라도 두 곳이 동시에 부도날 가능성에 따라 손실 분포가 어떻게 바뀌는지 살핀다.",
    "sharedGate": "1.2%÷(1−40%)=2%와 1−e^(−0.02)≈1.98%를 대조한다. 두 회사의 기대손실 12를 유지하면서 동시부도 확률이 1%인 경우와 10%인 경우의 손실 분포를 비교한다."
  },
  "markets/korea-singapore-retail-derivatives-entry-and-knowledge-tests": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "파생상품을 처음 주문할 사람이 대상 상품과 계좌 조건, 교육과 거래 경험을 확인하는 순서를 비교한다. 거래할 조건을 충족하더라도 그 상품이 자신에게 맞는지는 따로 판단한다.",
    "sharedGate": "한국 사례의 교육 1시간, 모의거래 3시간, 예탁금 1천만 원과 다음 단계의 10거래일, 2천만 원을 구분한다. 싱가포르 사례의 최근 3년과 거래 6회가 적용되는 상품과 유효기간을 대조한다."
  },
  "markets/eu-uk-cfd-appropriateness-leverage-and-negative-balance": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "현금 100으로 시작한 차액결제거래를 따라가며 상품에 접근할 조건, 시장가격이 바뀔 때의 손익, 증거금이 부족할 때의 절차를 확인한다. EU와 영국에서 같은 숫자를 어디에 적용하는지 비교한다.",
    "sharedGate": "100×30=3,000과 3,000×1%=30을 대조한다. 50% 청산선 아래로 내려가는 시점과 주문이 체결되는 시점을 구분한다. 음수 잔액 보호가 있어도 맡긴 원금을 잃을 수 있음을 밝힌다."
  },
  "markets/japan-australia-retail-leverage-and-product-governance": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "같은 현금과 가격 변화율을 놓고 상품마다 허용하는 노출 금액과 손실액이 어떻게 달라지는지 비교한다. 증거금과 거래 조건을 함께 봐야 일본과 호주의 사례를 해석할 수 있다.",
    "sharedGate": "증거금률 4%의 역수는 25다. 현금 100에 25배, 30배와 2배를 적용하고 가격이 1% 불리하게 움직이면 손실은 각각 25, 30, 2다. 상품 조건을 국가 전체의 위험 순위로 해석하지 않는다."
  },
  "markets/us-derivatives-regulatory-map-and-customer-segregation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "파생상품의 종류와 거래 장소에서 출발해 누가 감독하고 고객이 맡긴 돈을 누가 보관하는지 따라간다. 같은 금액을 맡겨도 계약과 계좌에 따라 보호 절차가 달라진다.",
    "sharedGate": "현금 100 중 증거금으로 보낸 20과 남은 80을 각각 표시한다. 등록과 고객자금 분리의 적용 범위, 청산기관의 확인서 예외를 확인한다. 이 절차로 거래 손실까지 보장받는다고 해석하지 않는다."
  },
  "markets/otc-clearing-reporting-and-bilateral-risk-mitigation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "한 목록에 담긴 장외거래 100건을 청산, 보고와 담보 관리의 관점에서 각각 센다. 거래 한 건이 여러 의무에 해당할 수 있으므로 같은 목록에서 항목별 적용 여부를 확인한다.",
    "sharedGate": "100건 중 60건을 청산하면 청산 비율은 60%다. 보고 대상이 100건인 사례에서 청산 건수를 빼지 않았는지 보고, 비청산 거래 중 담보를 적용하는 범위도 별도로 확인한다."
  },
  "markets/cross-border-netting-enforceability-and-regulatory-recognition": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-28",
    "rationale": "한 상대방과 체결한 세 계약을 상계하고 담보를 반영하는 사례다. 상대방이 파산했을 때와 거래 장소가 달라졌을 때도 같은 순액을 인정받을 수 있는지 따진다.",
    "sharedGate": "12−7−2=3을 기준으로 담보 4를 반영한다. 상계할 때 남은 노출 0과 상계하지 못할 때의 8을 비교한다. 감독기관의 상호인정과 개별 계약의 집행 가능성을 각각 확인한다."
  },
  "markets/bank-irrbb-alm-and-derivatives-hedging": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "은행 장부의 금리 위험은 EVE와 NII를 함께 측정하고 갭·베이시스·옵션 위험을 찾아 ALCO가 조달과 파생상품 헤지를 함께 조정해야 합니다.",
    "sharedGate": "대출 100·예금 80에서 NII 감소 0.8을 계산하고 EVE와 NII, 고객 FP와 은행 ALM을 구분합니다."
  },
  "markets/hedge-accounting-designation-effectiveness-and-rebalancing": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "헤지회계는 경제적 헤지를 자동 반영하는 장치가 아니라 시작 시 지정·문서화하고 효과를 계속 평가하며 위험관리 목적이 유지될 때 비율을 재조정하는 절차입니다.",
    "sharedGate": "100억 차입·80억 스왑의 80% 지정과 차입 50억 뒤 160% 불일치를 계산하고 경제적 헤지와 회계 표시를 구분합니다."
  },
  "markets/derivatives-tax-character-timing-and-jurisdiction": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 세금은 세율보다 먼저 납세자와 계약의 소득 성격, 실현·연말평가 시점, 손익 통산 범위와 거주지 관할을 차례로 확인해야 합니다.",
    "sharedGate": "12−5=7과 Section 1256의 10→6+4를 계산하고 계약 범위·연도·거주지 확인 전에는 실제 세액으로 쓰지 않습니다."
  },
  "markets/derivatives-market-abuse-position-limits-and-surveillance": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 시장질서는 관련 계좌의 포지션을 합산하고 선의의 헤지 예외를 문서로 확인하며 주문·포지션·현물 자료를 조사해 경보와 위반 판정을 구분해야 합니다.",
    "sharedGate": "400+200=600과 한도 500의 초과 100을 계산하고 헤지 예외, 감시 경보와 법적 위반을 각각 구분합니다."
  },
  "markets/derivatives-aml-kyc-and-suspicious-transaction-monitoring": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 AML은 고객·실소유자와 예상 거래를 확인한 뒤 입출금·주문·손익을 한 사건으로 연결하고 경보·조사·STR 결정을 서로 다른 책임 단계로 남겨야 합니다.",
    "sharedGate": "100·1,000·20·980의 자금 경로를 잇고 큰 금액 경보, 조사 사건, 합리적 의심과 STR 제출을 구분합니다."
  },
  "markets/derivatives-complaints-dispute-resolution-and-evidence": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 분쟁은 손실 결과나 서명 하나로 판단하지 않고 판매·체결·가격·증거금·통지 기록을 시간순으로 묶어 책임과 손해를 가린 뒤 계약 관할의 구제 경로로 이어야 합니다.",
    "sharedGate": "100−30=70과 필요액 80의 부족 10을 계산하고 손실 결과, 고객 서명, 절차 준수와 인과관계를 따로 판단합니다."
  },
  "markets/uncleared-initial-margin-simm-and-model-governance": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "비청산 개시증거금은 현재 평가손실이 아니라 상대방 부도 뒤 계약을 닫고 바꾸는 동안의 잠재 미래 노출을 막으며, 공통 SIMM을 써도 범위·민감도·버전·보정·승인과 분리 보관을 계속 통제해야 합니다.",
    "sharedGate": "가중 민감도 6과 4, 상관 0.25에서 √(6²+4²+2×0.25×6×4)=8을 구하고 현재 노출 2.5와 나눕니다."
  },
  "markets/derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 거래는 체결 뒤 경제·법률조건을 확인하고 평가·담보·지급을 처리하며 상대방 장부와 주기적으로 대사해 수정·결제·보고 예외를 만기까지 해결해야 완전한 운영 기록이 됩니다.",
    "sharedGate": "명목 100에서 3.00%와 3.05%를 각각 계산해 연 지급액 3.00과 3.05, 차이 0.05를 찾습니다."
  },
  "markets/collateral-operations-margin-calls-disputes-and-substitution": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "담보 운영은 계약식으로 호출액을 구한 뒤 양쪽 자료를 맞추고 적격 자산의 할인 가치를 확인해 실제 결제하며, 분쟁 합의분과 교체 자산을 무담보 틈 없이 처리해야 신용보호가 됩니다.",
    "sharedGate": "노출 12−문턱 2−기존 담보 5=호출액 5를 구하고, 시장가 6 채권의 10% 할인 가치 5.4를 계산합니다."
  },
  "markets/derivatives-product-approval-target-market-and-post-sale-monitoring": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 지배구조는 지급식과 나쁜 고객 결과를 출시 전에 시험해 목표·반대시장과 유통 채널을 정하고, 실제 판매·손실·민원 자료가 가정을 벗어나면 설명·채널·판매 여부를 다시 결정하는 생애주기 통제입니다.",
    "sharedGate": "원금 100이 조건 충족 때 108로 늘어 이익 8, 지수 60의 나쁜 경로에서 손실 40이 되는 비대칭을 비교합니다."
  },
  "markets/multi-asset-options-correlation-and-rare-event-simulation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "다중자산 옵션은 개별 변동성 외에 자산들의 상관과 극단 구간의 꼬리 의존에 민감하며, 희귀 지급은 적중 횟수·표준오차와 중요도 표본추출의 가중치까지 검증해야 가격의 계산 오차와 모형 오차를 구분할 수 있습니다.",
    "sharedGate": "절반 가중·각 20% 변동성에서 상관 0이면 14.14%, 상관 1이면 20%를 구하고 10/100,000 희귀사건의 상대표준오차 약 31.6%를 계산합니다."
  },
  "markets/canada-hong-kong-switzerland-retail-derivatives-and-market-rules": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "캐나다·홍콩·스위스의 파생상품 고객 보호는 고객 지위, 복잡상품 여부와 제공 서비스라는 서로 다른 출발점에서 적용되므로 같은 손실 사례도 계약 법인·권유 여부·장내외 상품과 현재 관할 원문을 나눠 판단해야 합니다.",
    "sharedGate": "예치금 20×5배=노출 100에서 12% 하락 손실 12를 계산해 고객이 밝힌 손실 한도 10보다 2 큰지 확인합니다."
  },
  "philosophy-history/ancient-mediterranean-inquiry-virtue-and-control": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "고대 지중해의 좋은 삶 논쟁은 믿음을 반례로 검사하고, 반복한 선택이 성품을 만든다고 보며, 책임질 행동과 통제할 수 없는 결과를 나누는 서로 다른 도구를 도시와 제국의 변화 속에서 발전시켰습니다.",
    "sharedGate": "훈련 6시간·수면과 식사 계획 2시간·회복 2시간은 선수가 선택하지만 승리는 보장할 수 없습니다."
  },
  "philosophy-history/warring-states-china-care-ritual-and-standards": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "전국시대 중국의 사상 경쟁은 전쟁과 부족한 자원을 앞에 두고 누구의 이익을 셀지, 반복된 의례가 사람을 어떻게 기를지, 직책과 성과를 어떤 표준으로 묶을지를 둘러싼 통치 논쟁이었습니다.",
    "sharedGate": "예산 100에서 군비 50→35와 큰 의례 20→10으로 남긴 25를 구제 20→40과 행정 10→15에 옮깁니다."
  },
  "philosophy-history/classical-india-pramana-self-and-liberation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "고전 인도 인식론은 지각·추론·비교·말이 언제 지식을 만드는지를 학파별로 다르게 분류하고, 오류 검사와 자아·고통·해탈에 관한 더 큰 논쟁에 연결했습니다.",
    "sharedGate": "시장 개장 정보를 직접 본 표지·짐 싣는 모습에서 한 추론·낯선 표식의 비교·상인의 증언이라는 네 기록으로 검사합니다."
  },
  "philosophy-history/islamic-philosophy-translation-illumination-and-being": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "이슬람 철학사는 그리스어 문헌의 아랍어 번역에 머물지 않고 이븐 시나의 체계, 수흐라와르디의 조명 철학, 물라 사드라의 존재론처럼 논증·직관·경전 해석을 새로 결합한 장기 논쟁입니다.",
    "sharedGate": "8~10세기 번역 운동(절정 9세기), 11세기 이븐 시나, 12세기 수흐라와르디, 17세기 물라 사드라라는 네 정거장을 잇습니다."
  },
  "philosophy-history/early-modern-europe-doubt-experience-and-causality": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "근대 유럽 철학은 새 과학과 종교·정치 변화 속에서 의심 가능한 믿음의 출발점, 반복 경험이 만드는 인과 기대, 객관적 사건 경험을 가능하게 하는 이해의 조건을 서로 다르게 설명했습니다.",
    "sharedGate": "당구공 A가 B를 친 열 번 모두 B가 움직였지만 열한 번째의 논리적 필연까지 눈으로 본 것은 아닙니다."
  },
  "philosophy-history/colonial-modernity-race-and-decolonization": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "뒤부아와 파농은 인종·식민 질서가 자원과 권리만 배분하는 데 그치지 않고 타인의 시선을 통해 자기 이해와 행동 가능성을 만들며, 해방은 제도·문화·주체 형성을 함께 바꾸는 일이라고 분석했습니다.",
    "sharedGate": "지원자 100명에게 같은 시험을 주지만 40명은 교육·언어 조건에서 구조적 불이익을 겪었다고 놓고 형식적 동일성과 실제 조건을 나눕니다."
  },
  "philosophy-history/medieval-translation-reason-and-revelation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "중세 철학은 라틴 기독교만의 정지된 시대가 아니라 그리스어·아랍어·히브리어·라틴어 문헌이 번역·주석·반박·재번역되며 권위와 논증, 인간 지식의 한계를 다시 정한 다언어 논쟁망입니다.",
    "sharedGate": "세계의 시작을 묻는 한 문장이 그리스어 원문, 아랍어 번역·주석, 히브리어 번역, 라틴어 대학 문답이라는 네 기록으로 이동합니다."
  },
  "philosophy-history/song-ming-confucianism-pattern-heartmind-and-action": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "송명 유학은 불교·도가와의 논쟁 및 교육 제도 속에서 이치와 기, 사물 탐구와 마음의 수양, 도덕적 앎과 행동의 관계를 다시 세운 장기 전통입니다.",
    "sharedGate": "곡물 100자루 중 10자루를 조사해 2자루의 습기를 발견한 뒤 추가 조사와 이미 확인된 위험의 조치를 구분합니다."
  },
  "philosophy-history/early-modern-india-new-nyaya-analysis-and-language": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "새 나이야는 대상·한정자·관계와 인식 사건을 정밀한 기술 언어로 분해해 철학뿐 아니라 문법·시학·법 이론의 논증을 검사한 약 네 세기의 분석 전통입니다.",
    "sharedGate": "땅 네 구획 A~D와 연못·나무·길 표식 세 개를 놓고 ‘연못 옆 나무의 땅’이 어느 구획과 어떤 권리를 가리키는지 다시 씁니다."
  },
  "philosophy-history/modern-methods-pragmatism-analysis-and-phenomenology": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "프래그머티즘·분석 철학·현상학은 결과를 시험하는 개입, 개념과 논증의 조건, 살아 있는 경험의 구조라는 서로 다른 질문을 발전시켰으며 분석 대 대륙이라는 두 상자보다 실제 방법의 겹침과 차이로 읽어야 합니다.",
    "sharedGate": "가로등 민원 10건에서 전구 교체, 7일간 배선 관찰, 감지기 조정이라는 세 개입이 어떤 질문과 경험을 드러내는지 비교합니다."
  },
  "philosophy-history/feminist-philosophy-standpoint-care-and-intersectionality": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "페미니즘 철학은 사회적 위치가 지식 생산에 미치는 영향, 돌봄 관계와 의존, 여러 권력 축이 함께 만드는 제도적 누락을 분석해 기존 인식론·윤리학·형이상학의 출발점과 보편 주장을 다시 검사합니다.",
    "sharedGate": "승진 후보 100명 가운데 여성 40명 중 8명, 남성 60명 중 18명이 승진한 평균을 부서·인종화·돌봄 책임과 결정 권한별로 다시 엽니다."
  },
  "philosophy-history/indigenous-land-and-latin-american-liberation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-10-07",
    "rationale": "국가 지도의 빈 땅 분류는 계절 이용·공동체 법·의례·회복 시간을 지울 수 있으며, 원주민의 땅에 근거한 규범과 라틴아메리카 해방 철학은 서로 다른 전통으로서 식민 권력과 보편을 말하는 위치를 다시 묻습니다.",
    "sharedGate": "국가가 미사용지라 부른 100헥타르를 공동체의 계절 이용 60, 물·의례 공간 20, 회복·재생 구역 20으로 다시 기록합니다."
  },
  "markets/krx-derivatives-contract-orders-and-daily-settlement": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "장내파생 거래는 계약명세의 승수·호가·만기에서 출발해 주문조건과 가격·시간 우선 체결을 거친 뒤 일일정산·반대거래·최종결제로 이어지며, 각 상태와 현금 영수증을 구분해야 합니다.",
    "sharedGate": "330−328의 2포인트에 계약승수 25만 원을 곱해 50만 원 손실을 계산합니다."
  },
  "markets/portfolio-compression-risk-tolerances-and-records": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "포트폴리오 압축은 거래를 대사하고 참여자의 위험 허용오차 안에서 상쇄 거래를 종료·대체해 계약 수와 총 명목을 줄인 뒤 법률·평가·담보·보고 장부를 다시 맞추며, 명목 감소와 위험 감소를 따로 측정합니다.",
    "sharedGate": "+100−60−40=0을 확인하고 완전 일치 사례의 총 명목 200을 0으로 줄입니다."
  },
  "markets/collateral-optimization-eligibility-haircuts-and-liquidity": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "담보 최적화는 적격성·집중·통화·결제 제약을 먼저 적용하고 할인 후 가치당 조달·기회·운영 비용을 비교해 자산을 배정하되, 다음 증거금 충격을 견딜 현금과 고유동성자산 완충을 남기는 문제입니다.",
    "sharedGate": "10÷95%=10.53과 10÷85%=11.77을 계산하고 B의 인정가치 한도 5 때문에 B 5와 A 5를 섞습니다."
  },
  "markets/ccp-default-management-hedging-auction-and-porting": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "CCP 부도관리는 고객계정 이전 가능성을 가른 뒤 부도 포트폴리오의 급한 위험을 헤지하고 이해 가능한 묶음으로 경매해 균형 장부를 회복하며, 남은 손실은 규정된 재원 순서와 보충 절차로 처리합니다.",
    "sharedGate": "+80에 −60을 더해 +20을 남기고 5bp 충격의 단순 잔여 손익 100을 계산합니다."
  },
  "markets/swaption-annuity-volatility-quotes-and-cube": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "스왑션 평가는 곡선에서 선도스왑금리와 연금계수를 만든 뒤 옵션 만기·기초 스왑 만기·행사가의 큐브 좌표에서 단위와 모형이 명시된 변동성을 찾아 보정·보간하고 가격과 민감도를 시장 호가에 검증하는 과정입니다.",
    "sharedGate": "10bp=0.001에 명목 1억과 연금계수 8.5를 곱해 기초 스왑 금리 차이 가치 85만 원을 계산합니다."
  },
  "markets/derivatives-sales-records-access-retention-and-deletion": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 판매 기록은 고객자료·설명서 버전·녹취·이해 확인·주문·체결·알림을 같은 시각과 사건번호로 이어 변조를 막고 열람에 응할 수 있어야 하며, 자료별 법적 근거·기간·접근권한·법적 보류와 파기를 함께 관리해야 합니다.",
    "sharedGate": "14시10분부터 14시32분까지 22분의 고객자료·18분 녹취·설명서 3판·주문을 한 사건으로 연결합니다."
  },
  "markets/equity-dispersion-implied-correlation-and-variance": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "옵션 디스퍼전은 구성 종목과 지수의 분산 차이를 거래하되 비중·변동성·내재상관·베가와 헤지비용을 같은 만기 장부에서 맞춰야 하며, 평균상관을 모든 종목 쌍과 위기 꼬리의 직접 관측값으로 읽지 않습니다.",
    "sharedGate": "20%인 두 종목의 비중을 0.5씩 두고 상관 0에서 14.14%, 상관 0.5에서 17.32%, 분산 차이 0.01을 계산합니다."
  },
  "markets/credit-tranche-base-correlation-and-default-auction": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "신용 트랜치는 포트폴리오 손실을 시작점과 끝점 사이에 배분하고 베이스 상관으로 구간 호가를 맞추며, 신용사건 뒤에는 계약상 경매 최종가격을 현금결제에 적용하되 모형 상관과 실제 공동부도 확률을 구분합니다.",
    "sharedGate": "포트폴리오 손실 7을 3·4·0으로 배분하고 명목 1,000만 달러에 경매 최종가격 35를 적용해 단순 보호 지급 650만 달러를 계산합니다."
  },
  "markets/commodity-grades-location-basis-and-physical-delivery": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "실물인도 원자재 선물은 기준가격에 품질과 인도 장소의 계약상 차등을 적용하고 선적증서·공식 등급·무게·출고 절차를 거쳐 결제되며, 지역 현물 베이시스와 거래소 인도 가산을 구분해야 합니다.",
    "sharedGate": "5달러−0.04달러+0.0625달러=5.0225달러를 구하고 5,000부셸에서 기준가격 대비 112.50달러 차이를 계산합니다."
  },
  "markets/derivatives-investigation-audit-trail-and-legal-hold": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "파생상품 조사는 주문·수정·취소·체결과 통신·신원 자료를 같은 시각표에 놓고 원본 형식과 메타데이터, 수집·열람 이력을 보존하며, 범위가 정해진 법적 보류로 삭제를 멈춰 다른 검토자가 재현할 수 있게 해야 합니다.",
    "sharedGate": ".100초 주문에서 .350초 수정과 .600초 취소까지 0.5초를 계산하고 09시59분50초 대화와 10시05분 경보를 같은 시각표에 놓습니다."
  },
  "markets/us-uk-derivatives-tax-mark-to-market-and-accounting-link": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "미국 Section 1256 사례는 계약 범위·연말 시가평가·60대40 성격과 적시 헤지 식별을 확인하고, 영국 법인 사례는 회계상 파생 손익에서 세법 조정을 시작하므로 같은 이익과 상품 이름만으로 국가별 세금 결과를 옮길 수 없습니다.",
    "sharedGate": "미국 적격 계약 순이익 10을 일반적으로 장기 6과 단기 4로 나누고 영국 법인의 회계이익 10은 세법 조정 전 출발점으로 둡니다."
  },
  "markets/fractional-investment-trust-beneficiary-certificates": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-27",
    "rationale": "조각투자는 원자산 감정가와 투자자가 가진 법적 청구권을 구분하고 수입·비용·신탁 장부·기준일 좌수로 배분액을 추적해야 하며, 증권성 실질판단과 발행·유통 분리, 비금전신탁 수익증권 시장의 허용 범위를 확인해야 합니다.",
    "sharedGate": "임대수입 1억 원에서 비용 1,500만 원을 빼 배분 가능 현금 8,500만 원을 구하고 1,000좌로 나눠 좌당 8만5천 원을 계산합니다."
  },
  "markets/equity-dispersion-pnl-attribution-and-rebalancing-costs": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-27",
    rationale: "디스퍼전 운용 손익은 구성 종목과 지수의 변동성 변화, 실제 가격 움직임과 델타 재조정, 시간가치, 스프레드·수수료를 같은 날짜와 통화의 계약별 장부로 나눠 합계와 맞춰야 전망·모형·집행 중 어느 원인이 결과를 만들었는지 판단할 수 있습니다.",
    sharedGate: "+13,000+7,000−4,000−3,000=+13,000달러를 계산하고 변동성·실제 움직임·시간·집행의 네 줄로 대사합니다.",
  },
  "markets/credit-event-auction-orders-and-base-correlation-history": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-27",
    rationale: "신용사건 경매는 상계 뒤 남은 순잔량을 가격순 공개 주문으로 채워 마지막 사용 가격을 공통 결제가로 만들며, 단일 사건의 회수 결과와 여러 기업의 트랜치 호가에서 맞춘 베이스 상관의 날짜별 곡선을 다른 장부로 관리해야 합니다.",
    sharedGate: "92.125부터 91.625까지 60을 채우고 91.5에서 42를 더해 102를 만든 뒤 1천만×8.5%=85만 달러를 계산합니다.",
  },
  "markets/wti-crude-oil-cushing-storage-pipeline-and-delivery": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-27",
    rationale: "WTI 만기 인도는 1천 배럴의 계약가치만 계산하는 일이 아니라 쿠싱 승인 시설과 연결망, 인도 통지, 펌프오버·배관·장부상 상계 방식, 대금과 소유권 이전을 같은 일정에 맞추고 실제 가용 저장공간과 이동비를 따로 확인하는 과정입니다.",
    sharedGate: "1,000×70=70,000달러와 1,000×0.12=120달러를 계산해 설명용 총 필요액 70,120달러를 만듭니다.",
  },
  "markets/lme-metals-warrants-quality-storage-and-load-out": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-27",
    rationale: "LME 금속 선물의 인도는 승인 브랜드·순도·로트와 창고를 충족한 전자 워런트의 이전으로 끝낼 수 있지만, 실제 금속을 꺼내려면 워런트를 취소하고 출고 순번·운송·보관료와 FOT 비용을 별도 장부로 관리해야 합니다.",
    sharedGate: "25톤의 ±2%인 24.5~25.5톤 안에 25.3톤이 드는지 확인하고 보관료 1,000+FOT 500=1,500달러를 계산합니다.",
  },
  "markets/livestock-futures-live-delivery-and-cash-settlement": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-27",
    rationale: "축산 선물은 살아 있는 동물의 무게·등급·수율·승인 시설을 맞추는 생우 실물인도와 적격 현물거래 지수로 끝내는 비육우·돈육 현금정산을 구분하고, 두 경로 뒤에도 농가의 지역·무게·판매 방식 베이시스를 남겨야 합니다.",
    sharedGate: "(62÷63−1)×2.20×40,000=약 −1,396.83달러와 (2.25−2.20)×50,000=2,500달러를 비교합니다.",
  },
  "markets/singapore-derivatives-records-complaints-and-tax-ledger": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-27",
    rationale: "싱가포르 파생상품 한 건은 종료 뒤에도 적용 거래의 규제 기록, 회사 민원과 FIDReC 외부 구제, GST 면세 공급가액에 다른 날짜와 금액으로 남으므로 같은 거래 ID로 연결하되 고객 청구와 회사 세무 손익을 합치지 않아야 합니다.",
    sharedGate: "2026-01-15에서 6개월 뒤와 2026-01-31에서 5년 뒤를 각각 2026-07-15·2031-01-31로 두고 S$24,000 청구와 S$30,000 GST 장부를 분리합니다.",
  },
  "economic-history/commercial-law-limited-liability-and-insolvency": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-07",
    rationale: "회사의 별도 법인격에서 지급불능 뒤 집단적 중지·채권 분류·가치평가·투표·재조정 또는 청산으로 이어지는 한 실패 처리 절차를 다루며, 법률 이름보다 자산·청구권·통제권의 이동을 같은 장부에서 봅니다.",
    sharedGate: "청산에서는 70−5−40−10=15와 15÷50=30%를, 재조정에서는 95−10−40−10=35와 35÷50=70%를 대사합니다.",
  },
  "economic-history/cooperatives-member-governance-and-surplus": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-07",
    rationale: "협동조합의 공동 소유·회원 표결·적립·교육·이용고 배당은 이용자가 기업을 통제하고 잉여를 다시 배분하는 한 운영 순환이며, 주식회사 배당이나 국가 지원 조직과 다른 권리 묶음을 한 글에서 추적합니다.",
    sharedGate: "140−110=30과 12+3+15=30을 맞추고 이용액 12÷120=10%에 배당 15를 곱해 1.5를 계산합니다.",
  },
  "economic-history/development-banks-mandates-credit-and-governance": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-07",
    rationale: "개발은행은 장기 투자와 위기 신용의 공백을 대출·보증으로 메우되 실제 추가성, 민간 대체, 상환과 재정 손실을 임무·심사·감독·퇴출 장부에서 함께 판단해야 하는 한 정책금융 체계입니다.",
    sharedGate: "위기 전 100+30=130과 위기 뒤 75+45=120을 비교해 민간 감소 25 가운데 정책금융 15가 완충하고 10이 남았음을 계산합니다.",
  },
  "economic-history/pay-as-you-go-pensions-demography-and-fiscal-balance": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-07",
    rationale: "부과방식 연금의 보험료·가입자 임금·수급자·급여식·세금과 기금은 현재 현금흐름과 장기 권리를 함께 만들며, 인구 변화 뒤 재정 균형·급여 충분성·세대와 소득별 부담을 한 조정 문제로 다룹니다.",
    sharedGate: "100×100×12%=1,200과 1,200÷25=48을 구하고, 32×48÷8,000=19.2%로 바뀐 단순 필요 보험료율을 검산합니다.",
  },
  "economic-history/regional-gdp-household-income-and-within-country-inequality": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-07",
    rationale: "지역 GDP와 지역 가계 처분가능소득은 생산 장소에서 거주 가계로 임금·이익·세금·이전이 움직이는 같은 소득 경로의 다른 지점이며, 통근·기업 소유·경계와 지역 물가를 분리해야 국내 격차를 읽을 수 있습니다.",
    sharedGate: "GDP는 180÷100=1.8과 120÷200=0.6으로 3배, 가계소득은 120÷100=1.2와 180÷200=0.9로 약 1.33배임을 비교합니다.",
  },
  "economic-history/gross-exports-domestic-value-added-and-supply-chain-rewiring": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-10-07",
    rationale: "총수출을 외국 투입·국내 직접·국내 간접 부가가치로 풀고 조달처 변경 뒤 새 몫을 다시 맞추는 과정은 공급망의 실제 소득 귀속과 재편 비용·위험을 함께 판단하는 한 측정 체계입니다.",
    sharedGate: "외국 40+국내 직접 20+국내 간접 40=100과 국내 부가가치 60을 맞추고 외국 투입 10을 바꾸면 국내 70·외국 30이 됨을 검산합니다.",
  },
  "philosophy-history/german-idealism-self-consciousness-recognition-and-history": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "후기 칸트 철학에서 경험의 조건, 자기 활동, 자연과 자유, 다른 주체의 인정과 역사적 제도를 함께 설명하는 하나의 논쟁 경로입니다.", sharedGate: "책상 60분을 일방 사용 60 대 0과 공동 규칙 30 대 30으로 비교하고 두 주체의 발언·수정 자격을 확인합니다." },
  "philosophy-history/existentialism-facticity-freedom-and-bad-faith": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "실존주의의 사실성·초월·나쁜 믿음은 주어진 조건 안에서 가능성을 만들고 그 선택이 자신과 타인에게 지는 책임을 설명하는 한 구조입니다.", sharedGate: "하루 24시간에서 수면 8·노동 9·돌봄 3·통근 2=22시간과 현재 선택 2시간, 조건 조정 뒤 4시간을 대조합니다." },
  "philosophy-history/hermeneutics-part-whole-prejudice-and-understanding": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "해석학적 순환·선이해·지평 융합은 독자가 부분과 전체를 왕복하고 역사적 관점을 자료와 대화에서 고치는 하나의 이해 과정입니다.", sharedGate: "‘내일 회의 그대로’ 세 단어를 앞뒤 메시지 6개와 두 번 읽어 모두 유지에서 시간 유지·자료 변경으로 해석을 고칩니다." },
  "philosophy-history/critical-theory-immanent-critique-ideology-and-emancipation": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "내재적 비판·이데올로기 비판·도구적 이성은 사회의 약속과 실제 제도의 모순을 찾고 그 모순을 자연스럽게 만드는 관행에서 공동 변화의 조건으로 이어지는 한 비판 과정입니다.", sharedGate: "보너스 예산 100을 공개 대상 10명에게 나누면 각 10이지만 실제 대상 6명은 약 16.7, 빠진 4명은 0임을 대조합니다." },
  "philosophy-history/logical-empiricism-observation-confirmation-and-theory-language": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "관찰 문장·확인·이론 언어와 보조 가정은 과학 문장이 경험과 논리에 연결돼 시험되고 수정되는 하나의 추론 경로입니다.", sharedGate: "센서 시험 10회 중 적중 8·어긋남 2를 기록하고 실패 두 번의 +1.5도 보정 오차 뒤 입력 조건과 새 예측을 다시 씁니다." },
  "philosophy-history/ordinary-language-use-context-and-speech-acts": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "쓰임과 문맥·발화행위·적정 조건은 같은 문장 내용이 상황에 따라 다른 행위를 하고 권한과 절차에 따라 성립하거나 빗나가는 한 언어 행위 구조입니다.", sharedGate: "‘내일 할게’ 한 문장을 세 상황에 놓아 담당자의 약속 1건, 제삼자의 예측에서 약속 0건, 권한 없는 선언의 성립 실패를 구분합니다." },
  "global-history/human-dispersal-foraging-and-social-networks": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "계절 이동·집단 사이 위험 분담·고고학적 증거 한계를 식량 100의 가뭄 대응으로 잇는 하나의 선사 생활 경로입니다.", sharedGate: "60+25+15=100이 가뭄 뒤 30+35+20=85가 되는 설명용 장부와 장거리 물질 흔적의 증거 범위를 함께 확인합니다." },
  "global-history/agriculture-settlement-and-neolithic-tradeoffs": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "재배·가축화·정착·저장·인구 밀도의 서로 다른 변화를 수확과 배급의 손익에서 함께 설명하는 한 농경 전환 경로입니다.", sharedGate: "100=15+65+20과 다음 해 50+20−15=55를 맞추고 차탈회위크·MIT 자료의 지역·교과 범위를 구분합니다." },
  "global-history/cities-writing-rations-and-early-law": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "도시 분업이 장부와 단위를 요구하고 빠진 배급이 증인·재판·사례형 법문으로 이어지는 하나의 도시 조정 경로입니다.", sharedGate: "곡물 100의 다섯 몫과 기록 오류 10을 맞추고 배급 점토판·함무라비 비문의 관찰 범위를 구분합니다." },
  "global-history/monasteries-schools-manuscripts-and-knowledge-transmission": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "숙식·수업·필사·건물·여행과 후원이 문헌과 지식을 세대 사이에 옮기는 하나의 학습 기반 경로입니다.", sharedGate: "45+20+15+15+5=100의 운영 장부와 후원 감소 30이 교사·사본·접근권에 미치는 영향을 날란다·팀북투 자료와 대조합니다." },
  "global-history/pastoral-mobility-steppe-empires-and-settled-frontiers": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "계절 이동목축이 정착 도시와 물자를 교환하고 공납·역참·군사·서기관의 제국 행정으로 이어지는 하나의 초원 정치 경로입니다.", sharedGate: "100−15+25−20=90의 가축 장부와 오르혼·알타이 자료의 시대·지역 범위를 함께 확인합니다." },
  "global-history/open-web-platform-curation-and-digital-divides": { action: "keep", status: "reviewed", reviewedAt: "2026-10-07", rationale: "공개 표준의 발행에서 검색·추천 노출, 이용자 반응의 되먹임과 접속·활용 격차까지 이어지는 하나의 디지털 정보 경로입니다.", sharedGate: "게시물 100→후보 20→노출 5와 클릭 40의 설명용 경로를 CERN 공개 기록·UNESCO 지침·ITU 2025 추계의 서로 다른 증거 범위와 대조합니다." },
  "cloud/cloud-certification-roadmap-2026": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "취업용 AWS·Azure 자격증 로드맵의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "공고 20개와 4주 40시간을 공통 원리 10시간, 시험 범위 14시간, 실습 10시간, 오답 6시간으로 나눕니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/kubernetes-network-packet-path": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-24",
    rationale: "Client Pod의 한 연결을 network namespace, Service backend 선택, Calico route·encapsulation, MTU·SNAT, policy hook, Gateway·service mesh와 server socket까지 추적합니다. 2024년 KANS 실습 소재는 현재 Kubernetes v1.37, Calico 3.33, Cilium 1.20.1과 Gateway API v1.6.1 공식 문서로 다시 검증합니다.",
    sharedGate: "10.244.1.12:43120→10.96.20.15:8080→10.244.2.34:8080과 underlay 1500 B→VXLAN workload 1450 B 사례가 본문·Viz·수식·실습·연습문제에서 같은 주소와 단위로 이어지는지 확인합니다.",
  },
  "cloud/kubernetes-request-path-and-cka": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-24",
    rationale: "Pod가 하나 부족한 사건에서 출발해 desired state 저장, 배치, node 실행, network·storage, readiness와 endpoint 게시까지 첫 실패 전환을 찾는 한 요청 경로를 설명합니다. CKA 영역은 같은 경로를 고장 내고 복구해 증거를 남기는 실습으로 연결하며, 브라우저 CLI는 이 상태 전이를 반복하는 안전한 simulator로 한정합니다.",
    sharedGate: "3개×초당 35건=계획 105건, Ready 2개=현재 70건, 유입 90건에서 초당 20건 부족한 사례와 scheduling·Service selector·runtime 세 실습을 context→diagnosis→fix→verify 네 증거로 채점합니다.",
  },
  "cloud/cloud-foundations-responsibility-regions": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "클라우드 책임·위치·용량의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "대당 초당 50건인 서버가 평소 80건에는 2대, 점심 260건에는 6대 필요합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/cloud-identity-access-hierarchy": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "클라우드 신원·권한·자원 계층의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "3명에게 12개 행동을 따로 붙이는 36개 결정을 읽기·배포·감사 역할 3개로 묶습니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/cloud-networking-request-path": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "클라우드 네트워크 요청 경로의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "10.0.0.0/24의 256개 주소를 공개 앞 구역 128개와 사설 뒤 구역 128개로 나눕니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/cloud-compute-selection": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "클라우드 컴퓨팅 선택의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "하루 8만6400건을 건당 0.2초 처리하면 총 실행 4.8시간이지만 피크는 초당 100건입니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/cloud-storage-database-selection": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "클라우드 저장소·데이터베이스 선택의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "주문 100건은 200KB이고 사진 1천 장은 2GB이므로 거래 데이터와 객체를 분리합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/cloud-reliability-observability-iac": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "클라우드 신뢰성·관측·IaC의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "12시 장애에서 RPO 15분, RTO 60분을 정해 11시45분 이후 손실과 13시 복구 마감을 검증합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/aws-clf-c02-fast-study": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "AWS CLF-C02 빠른 공부의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "90분에 65문항이면 문항당 평균 약 83초이며 50문항은 채점, 15문항은 미채점입니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/aws-saa-c03-fast-study": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "AWS SAA-C03 빠른 공부의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "평소 100, 행사 1천 요청/초, 정적 500GB, RPO 15분, RTO 60분인 두 명 팀의 쇼핑몰을 설계합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/aws-developer-cloudops-paths": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "AWS Developer·CloudOps 경로의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "하루 10회 배포 중 1회 실패를 5분 안에 탐지하고 10분 안에 되돌립니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/azure-az900-fast-study": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "Azure AZ-900 빠른 공부의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "두 팀의 자원 20개를 리소스 그룹으로 나누고 월 예산 100만원을 태그·예산·경보로 추적합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/azure-az104-fast-study": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "Azure AZ-104 빠른 공부의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "web 그룹 8개와 data 그룹 4개, 모두 12개 자원을 역할로 나누고 VM을 30분 안에 복원합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/azure-architect-devops-paths": {
    "action": "keep",
    "status": "implemented",
    "reviewedAt": "2026-10-07",
    "rationale": "Azure Architect·DevOps 경로의 한 질문을 작은 사례에서 공식 범위·선택 절차·실습 경계까지 이어 가는 독립 학습 단위입니다.",
    "sharedGate": "지역 장애 RTO 30분, 하루 20회 배포, 첫 10%에 5분 관찰 뒤 전체 승격을 설계합니다. 수치가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻으로 이어지는지 확인합니다."
  },
  "cloud/azure-ai200-fast-study": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-07",
    rationale: "AI-200의 네 시험 영역을 분당 요청 100건의 한 AI 백엔드 경로와 진단 고리로 이어 가는 독립 학습 단위입니다.",
    sharedGate: "100건=캐시 60건+벡터 조회 40건이며 갱신 5건을 큐로 분리합니다. 같은 수가 본문·Viz·의사코드·기초 6문제와 심화 4문제에서 같은 뜻인지 확인합니다.",
  },
  "ai/ptq-calibration": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "학습이 끝난 checkpoint 하나를 고정하고 range 관측, scale 선택, traffic slice별 검증, artifact 발행까지 따라가는 단일 PTQ 경로입니다. 각 절은 같은 scale과 검증 기록을 다음 단계로 넘기므로 나누면 calibration과 release 경계가 끊깁니다.",
    sharedGate:
      "대표 입력으로 정한 scale과 별도 검증 입력의 saturation·task regression을 구분하고, 측정하지 않은 정확도나 속도를 결과로 쓰지 않습니다.",
  },
  "ai/structured-pruning": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-26",
    rationale:
      "연결된 두 layer의 channel shape를 함께 줄이는 경로와 같은 shape 안에서 2:4 local pattern을 만드는 경로를 한 제거 단위 질문으로 비교합니다. 실제 section은 여덟 개지만 모두 같은 tensor가 compiler tactic에 도달할 때까지의 연속 단계이므로 나누면 shape 전파와 runtime 경계가 끊깁니다.",
    sharedGate:
      "Cout 8→6이면 다음 layer의 Cin도 8→6이 되는지, 2:4는 모든 네 weight 묶음에서 정확히 두 개가 남는지, 적격 pattern과 실제 sparse tactic 선택을 별도 기록으로 확인합니다.",
  },
  "ai/smoothquant-activation-smoothing": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "한 개의 2×4 사례가 눈금 부족 → 바깥 축 제약 → 나누고 곱하는 변환 → α → 흡수 코드 → 엔진 적용까지 이어지는 단일 사슬이다. 절을 나누면 같은 X·W를 다시 세워야 하므로 한 글로 둔다.",
    sharedGate:
      "논문과 고정 원문, 2026-10-14 엔진 문서 문장까지만 근거로 삼고 엔진 간 성능·품질 비교 수치를 만들지 않는다.",
  },
  "ai/kv-cache-quantization": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "KV 저장 형식 하나의 쓰기·읽기 왕복과 scale 단위를 한 사례(token 하나 128KiB, key 네 값)로 끝까지 따라가는 글이다. 보정·단위·방향이 같은 포화 문제의 세 답이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "공식 원문과 문서에 적힌 동작까지만 근거로 삼고 KV 양자화의 처리량·품질 수치는 논문 저자 보고로만 표기한다.",
  },
  "ai/tensorrt-llm-kv-cache-and-kernels": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "같은 요청 하나(200·1,000·300)를 수용 정책·pool 배치·재사용과 제거·attention 실행 경계 네 축으로 끝까지 따라가는 비교 글이다. 네 축은 3절의 4개 대 10개라는 하나의 질문에 답하므로 나누면 각 글이 같은 pool 가정과 요청을 다시 세워야 한다. KV 양자화와 sliding window는 별도 정본에 링크로 맡긴다.",
    sharedGate:
      "고정한 두 commit의 원문과 공식 문서까지만 근거로 삼고, 엔진 간 처리량 우열이나 버전 일반화를 주장하지 않는다.",
  },
  "ai/multimodal-serving-pipeline": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "사진 한 장이라는 하나의 사례가 자리 수→KV→같은 사진 알아보기→encoder 예산으로 이어지는 한 인과 사슬이다. 열쇠와 예산은 같은 사진 hash를 공유하고 11절의 경계가 둘을 함께 써야 설명되므로 나누면 각 글이 같은 사례를 다시 세워야 한다. 모델 구조는 VLM 글, block hash는 prefix cache 글에 맡긴다.",
    sharedGate:
      "고정 원문과 공개 설정·문서에 적힌 동작까지만 근거로 삼고, 엔진별 처리량 비교나 구체 설정값 권고를 하지 않는다.",
  },
  "ai/multi-adapter-serving": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "kernel·메모리·적재·입장·soft prompt·cache key가 모두 같은 adapter 26 MiB와 decode token 네 개의 장부를 이어 쓰므로 나누면 각 글이 같은 모델 모양과 batch를 다시 세워야 한다. soft prompt는 같은 '고객별 차이를 어디에 담는가'라는 질문의 다른 답이라 비교가 이 글에 있어야 선택 기준이 닫힌다.",
    sharedGate:
      "byte·FLOP은 가정한 모델 모양에서 계산한 장부로만 제시하고 GPU 지연·처리량 측정이나 엔진 간 성능 순위를 주장하지 않는다.",
  },
  "ai/llama-cpp-local-inference": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "세 선택(cell 배열·Q4_K 내적·층 배치)이 모두 같은 기기 예산 하나를 나눠 쓰는 결정이라 한 글에 둔다. 6GB GPU·n_ctx 16,384의 같은 수치가 10절 KV byte, 11절 가중치 byte, 13절 -ngl 상한을 차례로 잇는다. 일반 양자화 원리와 block table 주소 변환은 기존 정본에 남기고 링크만 한다.",
    sharedGate:
      "고정 commit 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, 기기별 속도나 양자화 정확도는 측정하지 않았다고 명시한다.",
  },
  "ai/sglang-runtime-anatomy": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "본문은 concept 4개를 같은 4,096칸 사례 하나로 잇는다. 칸 단위·비율 장부·retract·겹치는 반복문은 서로의 원인이자 대가라서(비율이 낮아 retract가 생기고, 장부가 잦아 CPU 겹치기가 필요하다) 나누면 각 글이 같은 사례와 비교 장부를 다시 세워야 한다. radix 재사용과 TensorRT-LLM 예약은 링크로만 재사용한다.",
    sharedGate:
      "고정 commit 원문의 줄 번호와 공식 문서 기본값까지만 근거로 삼고, 장난감 모형과 자기보고 수치를 처리량 순위로 표현하지 않는다.",
  },
  "ai/sliding-window-kv-and-attention-sinks": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "창 밖 KV를 버리는 서버 동작과 버리면 안 되는 sink가 같은 질문(무엇을 남기나)의 두 반쪽이다. 반환 규칙만 떼면 sink가 왜 필요한지, sink만 떼면 엔진이 무엇을 버리는지 다시 세워야 한다.",
    sharedGate:
      "고정 원문과 공식 문서·논문 문장까지만 근거로 삼고 perplexity·속도는 저자 보고로만 표기한다.",
  },
  "ai/inference-engine-design-axes": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-14",
    rationale:
      "네 엔진의 내부는 각자의 정본이 소유하고, 이 글은 같은 요청 하나를 다섯 결정의 같은 눈금에 올려 비교만 한다. 세부 메커니즘은 링크로 닫혀 있어 나눌 대상이 없다.",
    sharedGate:
      "고정 commit 원문과 공식 문서 기본값만 근거로 삼고, 엔진 사이의 성능 순위나 측정 수치를 만들지 않는다.",
  },
  "ai/laya-system1-decision-model": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-12-01",
    rationale:
      "청구 문의 하나가 시퀀스 구성 → 점수 head → 학습 보상 → 보정 → checkpoint 선택을 차례로 지나는 단일 사례 글이다. 보정 절이 학습 절의 한계에서 나오고 benchmark 절이 token 예산 절의 숫자를 되쓰므로 나누면 같은 사례를 다시 세워야 한다.",
    sharedGate:
      "내부 구현은 GitHub 432312b·Hugging Face 7b928d8에 고정하고 현재 사용 경계는 v0.4.15로 확인한다. 후보 정규화와 토큰 top-k를 구별한다. 제작사·외부 paired evaluation·10~11월 재순위 연구는 학습과 평가 조건이 달라 한 순위표로 합치지 않는다.",
  },
  "cloud/linux-server-interview-incident-map": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-15",
    rationale:
      "리눅스 서버 시리즈의 입구다. 면접 질문의 공통 분모, 첫 60초 점검, load average의 계산을 Gregg의 load 30 사례 하나로 끝까지 잇는다. 메모리·디스크·프로세스·TCP·systemd의 원인 추적은 다섯 글로 나눴으므로 이 글은 자원 하나를 고르는 데서 멈춘다.",
    sharedGate:
      "커널 v6.12 원문과 Gregg의 공개 출력까지만 사실로 쓰고, 면접 자료는 제3자 정리·자기보고로 표기한다.",
  },
  "cloud/linux-disk-full-inode-deleted-files": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-15",
    rationale:
      "같은 ENOSPC 뒤의 네 계정을 100GiB ext4 하나와 두 사례(열린 채 지워진 30GiB 로그, inode 고갈)로 끝까지 따라가는 글이다. 링크 수 규칙·예약 블록·inode 비율·진단 순서가 모두 같은 df/du 숫자를 공유해 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "Linux v6.12와 coreutils v9.5 원문, man page와 커널 문서 문장까지만 근거로 삼고 사례 숫자는 가정으로 표기한다.",
  },
  "cloud/linux-memory-page-cache-oom": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-15",
    rationale:
      "16 GiB 서버 장부 하나와 2 GiB 컨테이너 하나를 남은 양 → 회수 압력 → OOM 점수 → 137 증거까지 끝까지 따라가는 글이다. available과 OOM 점수는 같은 '돌려받을 수 있는 page' 질문의 두 끝이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "커널·kubelet 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, 장부 수치는 가정으로 표기한다.",
  },
  "cloud/linux-tcp-time-wait-ports-backlog": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-15",
    rationale:
      "연결이 열리지 않는 증상 하나를 보내는 쪽 포트, 받는 쪽 listen 대기열, 중간 conntrack이라는 세 장부로 나눠 같은 600개/초 사례로 따라가는 글이다. 세 장부가 모두 '도착률 × 체류 시간 > 상한'이라는 같은 계산이라 나누면 사례와 식을 다시 세워야 한다.",
    sharedGate:
      "Linux v6.12 원문과 커널 문서, RFC 9293에 적힌 동작까지만 근거로 삼고 사례의 수치는 손 계산한 가정으로 표기한다.",
  },
  "cloud/linux-process-signals-pid1-fds": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-15",
    rationale:
      "docker stop 10초·137이라는 한 장애를 프로세스 수명, 신호 판정, PID 1 보호, 거두기, fd 한도 순으로 따라가는 글이다. 좀비와 신호와 PID 1은 같은 exit·signal 경로를 공유하고, fd 한도는 같은 server.py 사례의 다음 장애라 나누면 사례와 원문을 다시 세워야 한다.",
    sharedGate:
      "Linux v6.12·tini·runc 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, 사례의 수치와 출력은 가정·예시로 표시한다.",
  },
  "cloud/linux-systemd-boot-change-incidents": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-15",
    rationale:
      "부팅 순서·서비스 순서·재시작 한도·변경 경로가 모두 '같은 코드가 시작 순간의 상태에 따라 다르게 동작한다'는 한 답을 Datadog 사례와 가정 서비스 하나로 따라간다. 나누면 규칙 7줄과 시작 시각 사례를 글마다 다시 세워야 한다.",
    sharedGate:
      "systemd v249·Linux v6.12 원문과 man page, Datadog 사후 보고서에 적힌 동작과 시각까지만 근거로 삼고, 재시작 시각은 가정 위의 손계산으로 표시한다.",
  },
  "cloud/linux-kernel-process-syscall-scheduler": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-17",
    rationale:
      "CPU 2개 서버의 스레드 넷과 nice 5 작업 하나를 경계 → task → 상태 → 가중치 → EEVDF 선택까지 한 사례로 따라가는 글이다. 시스템 콜 경계와 스케줄러 선택은 '커널이 무엇을 언제 돌리는가'라는 같은 질문의 입구와 출구라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "커널 원문·문서·man page에 적힌 동작까지만 근거로 삼고, 서버 구성과 두 작업의 비율·V·마감 수치는 가정 위의 손 계산으로 표기한다.",
  },
  "cloud/linux-containers-cgroup-namespace": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-17",
    rationale:
      "CPU limit 500m 컨테이너 하나와 Pod spec 한 장을 cgroup(얼마나) → namespace(무엇이 보이나) → capability(무엇을 할 수 있나) 세 축으로 끝까지 따라가는 글이다. 세 축은 같은 프로세스에 함께 씌워지는 것이라 나누면 '컨테이너는 커널 객체가 아니다'라는 한 문장 답이 흩어진다. 메모리 OOM 점수는 기존 메모리 글에 두고 링크한다.",
    sharedGate:
      "커널·kubelet 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, spec 수치와 스레드 모델은 가정으로 표기한다.",
  },
  "cloud/linux-vfs-mount-page-cache-fsync": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-17",
    rationale:
      "100 MiB 로그 한 번 쓰기를 이름 → mount → overlay → dirty page → fsync → 장치까지 한 경로로 따라가는 글이다. VFS·mount·overlay와 writeback·fsync는 '내 바이트가 지금 어디 있나'라는 같은 질문의 앞길과 뒷길이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "커널 원문·문서·man page에 적힌 동작까지만 근거로 삼고, 가용 메모리·장치 속도·쓰기 양은 가정 위의 손 계산으로 표기한다.",
  },
  "cloud/linux-network-interface-route-netfilter-dns": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-17",
    rationale:
      "Pod 하나의 외부 이름 조회와 SYN 패킷 하나를 이름 평면(resolver)과 데이터 평면(veth → bridge → 라우팅 → 훅 → conntrack)으로 끝까지 따라가는 글이다. 두 평면은 같은 요청의 앞뒤 절반이라 나누면 1절의 세 증상이 한 사례로 묶이지 않는다. Service·CNI 선택과 TCP 소켓 상태는 기존 글에 두고 링크한다.",
    sharedGate:
      "커널·glibc·kubelet 원문과 공식 문서·사후 보고서에 적힌 동작까지만 근거로 삼고, 표·연결률 수치는 가정으로 표기한다.",
  },
  "cloud/linux-observability-proc-psi-perf-ebpf": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-17",
    rationale:
      "4 vCPU 서버의 '사용률 40%·p99 열 배' 한 장면을 /proc/stat → PSI → USE 격자 → perf → bpftrace → node_exporter로 끝까지 따라가는 글이다. 카운터·격자·표본·이벤트는 같은 진단의 네 단계라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "커널·bpftrace·node_exporter 원문과 Gregg의 공개 페이지에 적힌 동작까지만 근거로 삼고, 서버 수치와 도구 출력은 가정으로 표기한다.",
  },
  "cloud/linux-sre-metrics-slo-safe-change": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-17",
    rationale:
      "서버 100대 위 API의 예산 계산과 Datadog 2023-03-08 타임라인 하나로 관측(증상 vs 원인)·변경(단계적 롤아웃·drift)·노동(toil) 세 고리를 잇는 글이다. 세 고리는 '자동화도 변경이다'라는 한 결론에서 만나므로 나누면 그 연결이 끊긴다.",
    sharedGate:
      "SRE 책·workbook과 Datadog 사후 분석, apt·dnf 원문에 적힌 사실까지만 근거로 삼고 fleet·비율·bake는 가정으로 표기한다.",
  },
  "cloud/kubernetes-concept-map": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "cloud-kubernetes 하위분류의 허브다. checkout Pod 하나가 API 저장부터 사용자 요청까지 가는 경로와 단계별 확대 글, 장애 색인·CKA 매핑을 한 장에 둔다. 하위 글은 이 좌표를 재사용하고 각 메커니즘의 계산과 원문만 확장한다.",
    sharedGate:
      "전체 지도는 API 리소스와 실행 프로그램을 구분하고, 수치·기본값은 담당 글의 원문 범위만 쓰며 공개 질문지·장애 목록은 빈도를 주장하지 않는다.",
  },
  "cloud/kubernetes-controllers-reconcile-deployment-job": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "replicas 3인 Deployment 하나와 실패하는 Job 하나로 세 층 → 반올림 → 사다리 → reconcile 이름 → 오해 정정 → Job 지연 → 원문까지 한 사례를 끝까지 따라가는 글이다. ReplicaSet의 diff와 Deployment의 상한·하한은 같은 '차이를 한 걸음 줄인다'는 질문의 두 층이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "v1.37.1 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, Pod 수·대기 시간은 가정 표기와 손 계산임을 밝힌다.",
  },
  "cloud/kubernetes-pod-to-node-scheduler-kubelet-notready": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "세 노드 클러스터 하나로 Pod가 노드를 배정받는 순간과 노드를 잃는 6분을 같은 '객체를 읽고 쓸 뿐 신호가 없다'는 질문으로 끝까지 따라가는 글이다. 배정(Bind → nodeName → kubelet watch)과 상실(Lease 중단 → 50초 → taint → 300초)은 같은 필드와 같은 참여자가 움직이므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "v1.37.1 원문 기본값과 공식 문서까지만 근거로 삼고, 시각은 기본값의 합이며 실측이 아님을 밝힌다.",
  },
  "cloud/kubernetes-requests-limits-allocatable-qos": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "노드 하나의 장부(Allocatable)와 컨테이너 하나의 limit(500m)을 scheduler 비교 → kubelet 변환 → 커널 집행 → eviction·admission까지 따라가는 글이다. requests와 limits는 같은 두 숫자의 서로 다른 독자이므로 나누면 '왜 Pending인데 노드는 놀고 있나'라는 질문이 두 글로 쪼개진다.",
    sharedGate:
      "Kubernetes v1.37.1 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, 사례 수치는 가정으로 표기하며 OOM 점수 계산은 리눅스 메모리 글로 넘긴다.",
  },
  "cloud/kubernetes-pod-states-crashloop-probes-events": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "컨테이너 하나의 시계(2초 실행·10→300초 대기)를 상태 단어 → backoff 원문 → 그 죽음을 만드는 probe → 이유를 적는 Event까지 따라가는 글이다. 상태 단어와 Event는 같은 '왜 이 단어가 붙었나'의 두 면이라 나누면 진단 순서가 끊긴다.",
    sharedGate:
      "kubelet·client-go 원문과 공식 문서에 적힌 동작까지만 근거로 삼고, 2초 실행·DB 30초 장애·RESTARTS 역산은 가정으로 표기한다.",
  },
  "cloud/kubernetes-pvc-pv-storageclass-csi": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "20Gi RWO PVC 하나를 생성 → 바인딩 모드 → CSI 계단 → 노드 장애 뒤 6분 → reclaimPolicy까지 한 사례로 따라가는 글이다. 바인딩과 attach·mount는 같은 '디스크가 어디에 있어야 하는가' 질문의 연속 계단이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "Kubernetes v1.37.1 원문·CSI 명세·공식 문서에 적힌 동작까지만 근거로 삼고, 클러스터 구성과 시각은 가정으로 표기한다.",
  },
  "cloud/kubernetes-rollout-termination-pdb-drain-hpa": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "replicas 4인 Deployment 하나로 롤아웃 반올림 → Pod 종료의 두 시계 → PDB·drain → HPA를 따라가는 글이다. 네 조절기가 모두 Ready 수를 센다는 하나의 답으로 묶이므로 나누면 그 연결이 사라진다.",
    sharedGate:
      "Kubernetes v1.37.1 원문과 공식 문서에 적힌 기본값·조건식까지만 근거로 삼고, 사례의 시간·사용률은 가정으로 표기한다.",
  },
  "cloud/kubernetes-sre-slo-burn-rate-upgrades": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-10-24",
    rationale:
      "30일 99.9% SLO 서비스 하나와 10분짜리 장애 하나를 budget → burn rate → 두 창 경보 → budget 정책 → 업그레이드 skew → toil → postmortem까지 같은 숫자로 따라가는 글이다. 경보와 postmortem이 같은 budget 단위를 쓰므로 나누면 사례를 두 번 세워야 한다.",
    sharedGate:
      "SRE 책·Workbook·Kubernetes 문서·v1.37.1 원문과 공개 postmortem에 적힌 사실까지만 근거로 삼고, 서비스 수치와 toil 예시는 가정으로 표기한다.",
  },
  "ai/rag-context-assembly-and-evaluation": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "앞 글이 넘긴 q-732와 d-17·d-04가 근거 선택, 문맥 조립, 주장 검증, 첫 실패 귀속까지 이어지는 한 경로입니다. 지표와 실험은 이 경로의 서로 다른 경계를 확인하므로 분리하면 같은 사례와 상태 기록을 다시 세워야 합니다.",
    sharedGate:
      "2,048토큰 예산에서 1,200토큰 근거를 선택하고, context precision 0.5→1.0·recall 2/2·faithfulness 2/3을 검산하며, 후보와 문맥은 통과하고 claim-3에서 처음 실패하는지 확인합니다.",
  },
  "ai/knowledge-graph-construction": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-12-01",
    rationale:
      "d-17·d-22·d-31이 mention·relation 후보에서 U-42와 검증된 kg-v43으로 바뀌는 한 경로입니다. 추출, 정규화, 식별, 검증을 분리해 보여 주되 같은 사례를 유지해야 최초 오류 위치를 찾을 수 있습니다.",
    sharedGate:
      "mention 7개와 raw relation 4개를 세고, 21쌍을 Person 후보 3쌍으로 줄인 뒤 node 5개·edge 4개가 source_id와 멱등 키를 보존하는지 검산합니다. OWL의 타입 추론과 SHACL의 필수 입력 검증을 같은 동작으로 설명하지 않습니다.",
  },
  "ai/graphrag-community-and-multihop-search": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-10-26",
    rationale:
      "앞 글에서 만든 kg-v43 하나를 Community Report 생성, Local 혼합 문맥, Global map-reduce, DRIFT 반복 검색의 서로 다른 읽기 경로에 차례로 넣는 비교 글입니다. 네 경로를 나누면 같은 그래프와 질의를 다시 설명해야 하고, 정확한 N-hop 탐색이 현재 GraphRAG Local Search의 계약이 아니라는 경계도 비교할 자리가 사라집니다.",
    sharedGate:
      "node 5개·edge 4개의 원래 community 분할에서 Q=0.21875, E401을 옮긴 분할에서 Q=-0.03125가 되는지 검산하고, Local의 8,000토큰 기본 예산이 text unit 50%·community 25%·나머지 local data로 조립되는 v3.3.0 구현과 정확한 N-hop 그래프 질의를 구분합니다.",
  },
  "blockchain/berachain": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-11-01",
    rationale:
      "같은 BERA 블록이 CometBFT finality, BeaconKit 실행, EVM receipt, WBERA 입금, Reward Vault 보상으로 이어지는 단일 상태 전이입니다. 절을 나누면 블록 확정과 보상 적립이 서로 다른 트랜잭션이라는 핵심 경계가 사라집니다.",
    sharedGate:
      "Berachain 공식 문서와 고정한 소스 버전에서 확인한 경로만 사실로 쓰고, 설명용 보상 수치와 실패 시나리오는 가정으로 구분합니다.",
  },
  "blockchain/evmos": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-11-01",
    rationale:
      "Ethereum 형식 트랜잭션 한 건이 JSON-RPC, Cosmos ante handler, EVM StateDB, CacheContext, block commit까지 이동하는 한 실행 경로입니다. 수수료·nonce와 EVM 상태를 나누면 REVERT 때 무엇이 남고 무엇이 사라지는지 추적할 수 없습니다.",
    sharedGate:
      "Evmos v20.0.0의 고정 commit에서 확인한 코드와 설명용 T7 수치를 구분하고, BroadcastSync 응답과 block commit을 같은 완료 시점으로 표현하지 않습니다.",
  },
  "elections/electoral-systems": {
    action: "keep",
    status: "implemented",
    reviewedAt: "2026-11-01",
    rationale:
      "선거구 9곳에서 나온 44·41·15의 득표를 다수제, 선거구 획정, 비례 배분과 불비례 지수에 차례로 넣는 한 비교 경로입니다. 절을 나누면 같은 표가 규칙에 따라 9·0·0, 3·6·0, 4·4·1로 바뀐다는 핵심 대비를 매번 다시 세워야 합니다.",
    sharedGate:
      "396·369·135의 9번째 의석과 10번째 탈락 경계, 44·41·15와 100·0·0의 차이 제곱합 5,042 및 최소제곱지수 약 50.2를 독립 검산하고, 제도 설명은 고정한 공식 자료의 범위 안에서만 씁니다.",
  },
  "gpu/cfd-finite-volume-gpu": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-11-02",
    rationale: "보존 장부, shared face update, CFL step 수, mesh data path와 V&V는 같은 4-cell 사례가 실제 GPU release까지 통과하는 종속 단계입니다.",
    sharedGate: "5kg/s×10μs와 ±0.005kg/m³ cancellation, 13.9μs 상한·10μs 실제 step·100 updates를 검산하고 conservation·manufactured order·experiment·same-answer time-to-solution을 차례로 통과합니다.",
  },
  "gpu/cuda-kernel-fusion": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-11-02",
    rationale: "Requested traffic을 줄이는 경계, resource 대가, authoring layer와 release gate는 같은 candidate가 실제로 이기는지 답하는 종속 단계입니다.",
    sharedGate: "32 MiB unary 3-stage의 192→64 MiB와 128 MiB 절감, 32→72 reg/thread의 register-only 8→3 block ceiling을 검산하고 parity·actual traffic·resources·median/p95를 차례로 통과합니다.",
  },
  "gpu/cuda-matrix-multiply": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-11-02",
    rationale: "Output mapping, shared reuse, partial edge와 measurement gate는 같은 GEMM candidate의 correctness와 traffic 이익을 차례로 검증하는 종속 단계입니다.",
    sharedGate: "C[1,2]=70, 4×4 전체 128 FLOPs, FP32 A·B tile 128-byte load·128-FLOP reuse를 검산하고 edge parity·actual traffic·kernel/end-to-end median·p95를 통과합니다.",
  },
  "blockchain/prysm": KEEP_2026_11_03(
    "Beacon node의 부트, peer 연결, 동기화, fork choice와 validator duty가 하나의 상태 전이 경로를 이룹니다. 각 구현 세부 글은 별도로 연결하되 이 글은 전체 요청 경계를 소유합니다.",
    "같은 Prysm release와 consensus-spec revision에서 checkpoint·head·duty receipt를 연결하고, 동기화 완료와 validator 동작 가능 상태를 구분합니다.",
  ),
  "blockchain/usdc-circle": KEEP_2026_11_03(
    "한 USDC 단위가 발행, 전송, 상환과 동결 경계를 지나는 수명주기를 추적하므로 계약·준비자산·운영 권한을 따로 떼면 같은 청구권을 반복 설명해야 합니다.",
    "공식 계약과 Circle 공시의 동일 시점 자료를 사용하고, 온체인 token 이동·법정통화 상환·운영자 권한을 서로 다른 영수증으로 확인합니다.",
  ),
  "crypto/circom": KEEP_2026_11_03(
    "같은 circuit이 template·signal에서 R1CS, witness, proof와 verifier 입력으로 바뀌는 한 compilation·proving 경로입니다.",
    "고정 Circom·snarkjs 버전에서 positive witness와 잘못된 witness를 모두 실행하고, constraint 만족과 proof verification을 구분합니다.",
  ),
  "crypto/halo2": KEEP_2026_11_03(
    "같은 circuit의 configure·synthesize·keygen·prove·verify를 이어야 column·constraint와 transcript의 결속을 설명할 수 있습니다.",
    "고정 halo2 snapshot에서 public input·VK·proof를 함께 고정하고, wrong instance와 변조 proof가 거절되는지 확인합니다.",
  ),
  "crypto/hyperplonk": KEEP_2026_11_03(
    "네 행의 x⁵=y gate를 multilinear table, ZeroCheck, sumcheck와 PCS verification까지 줄이는 단일 증명 경로입니다.",
    "같은 gate fixture에서 올바른 witness는 통과하고 잘못된 witness·permutation은 거절되는지 고정 source test와 수치로 확인합니다.",
  ),
  "crypto/libiop": KEEP_2026_11_03(
    "R1CS 관계가 oracle 등록·제출, BCS transcript와 query 검증으로 바뀌는 한 proof compilation 경로입니다.",
    "고정 libiop commit의 round 순서·Merkle opening·최종 predicate를 연결하고, 원문 source test와 실행하지 않은 성능 주장을 구분합니다.",
  ),
  "crypto/plonky3": KEEP_2026_11_03(
    "같은 execution trace가 AIR constraint, commitment, FRI opening과 verifier 판정으로 이어지는 하나의 STARK lifecycle입니다.",
    "고정 Plonky3 revision과 field·hash configuration을 유지하고, valid trace와 한 칸 변조 trace의 최종 판정을 비교합니다.",
  ),
  "crypto/proofofsql": KEEP_2026_11_03(
    "SQL 질의 한 건이 logical plan, column commitment, proof와 결과 검증으로 바뀌는 한 end-to-end 경로입니다.",
    "동일 table commitment와 query를 고정하고 result row·proof·schema binding을 함께 확인하며 DB 실행 성공과 cryptographic verification을 구분합니다.",
  ),
  "crypto/risc0": KEEP_2026_11_03(
    "17과 23을 받는 guest 실행이 journal 391과 receipt가 되어 ImageID로 검증되는 한 zkVM 요청 경로입니다.",
    "고정 RISC Zero commit에서 ImageID·exit status·journal·seal을 함께 확인하고, 입력 출처와 업무 의미는 receipt가 보장하지 않는다고 명시합니다.",
  ),
  "crypto/scroll-zkevm": KEEP_2026_11_03(
    "Scroll block witness가 chunk transition, recursive aggregation, program binding과 EVM verifier 판정으로 이어지는 한 release 경로입니다.",
    "fork version·state root·message queue·child program identity·public input·VK가 모두 같은 bundle에 결속되고 하나라도 다르면 거절되는지 확인합니다.",
  ),
  "crypto/sp1": KEEP_2026_11_03(
    "ELF 프로그램과 stdin이 execution record, proof와 verifier input으로 바뀌는 단일 zkVM lifecycle입니다.",
    "고정 SP1 revision에서 program VK·public values·proof를 함께 고정하고 잘못된 program 또는 public value를 거절하는지 확인합니다.",
  ),
  "dispute-resolution/settlement-and-access": KEEP_2026_11_03(
    "가게 주인 M과 업체 V의 같은 1,200만원 분쟁을 재판 대안값, 합의 범위, 선택효과와 접근 비용까지 따라가는 하나의 협상 사례입니다.",
    "456만~848만원의 설명용 범위를 검산하고, 법원 조정·판결의 효력과 학습용 모형의 p·d·C를 구분하며 실제 공정 금액 계산기로 쓰지 않습니다.",
  ),
  "elections/voting-paradoxes": KEEP_2026_11_03(
    "같은 세 사람의 순위를 쌍별 다수결, agenda, 다른 집계 규칙과 single-peaked 조건에 차례로 넣는 한 반례입니다.",
    "세 쌍의 2대1 결과와 순환을 직접 검산하고, 조건을 바꾼 표에서 Condorcet winner가 돌아오는지 같은 ballot ledger로 확인합니다.",
  ),
  "gpu/ai-cluster-software-compatibility": KEEP_2026_11_03(
    "같은 GPU workload가 firmware·driver·runtime·collective·container 조합을 통과하는 호환성 사슬이므로 층을 분리하면 최초 불일치 지점을 잃습니다.",
    "동일 artifact와 node manifest에서 정상·실패 조합을 재현하고 fallback·collective·p95 결과를 같은 run ID로 묶습니다.",
  ),
  "gpu/ai-cluster-storage-io": KEEP_2026_11_03(
    "한 checkpoint와 dataset이 object·shared filesystem·local cache를 지나 GPU worker에 도착하고 복구되는 I/O 경로를 추적합니다.",
    "동일 파일·동시성·cache 상태에서 cold/warm throughput·tail latency·재시도·checksum을 측정하고 네트워크와 저장장치 병목을 분리합니다.",
  ),
  "gpu/ai-infrastructure-b300-128-blueprint": KEEP_2026_11_03(
    "128 GPU 요구가 rack·power·cooling·fabric·storage·control plane BOM으로 내려가는 하나의 설계 장부입니다.",
    "동일 workload와 failure domain에서 GPU 수·전력·port·oversubscription·storage feed를 합산하고 vendor 예시와 승인된 BOM을 구분합니다.",
  ),
  "gpu/ai-infrastructure-commissioning-acceptance": KEEP_2026_11_03(
    "납품된 cluster를 inventory, burn-in, network·storage·training·serving 시험과 인수 영수증으로 닫는 한 commissioning 절차입니다.",
    "동일 serial·firmware·topology manifest에 정상·고장 주입 결과, p95·p99와 rollback evidence를 묶고 실행하지 않은 항목을 통과로 표시하지 않습니다.",
  ),
  "gpu/b300-rack-power-cooling": KEEP_2026_11_03(
    "GPU 전력에서 rack feed, UPS 여유, 공기·액체 냉각과 열 제거로 이어지는 하나의 에너지 보존 장부입니다.",
    "명판·실측 전력과 facility 허용치를 구분하고 N+1 failure, 순간 peak, 유량·온도차와 rack별 p95를 함께 확인합니다.",
  ),
  "gpu/cutlass-collectives-and-tile-schedulers": KEEP_2026_11_03(
    "같은 GEMM tile이 collective mainloop, epilogue, persistent scheduler와 Stream-K 배분을 거쳐 완료되는 kernel 실행 경로입니다.",
    "동일 shape·dtype·architecture에서 parity, tile ownership, workspace, median·p95와 occupancy를 비교하고 CUTLASS 예제 결과를 모든 shape에 일반화하지 않습니다.",
  ),
  "gpu/kubernetes-vs-slurm-gpu-scheduling": KEEP_2026_11_03(
    "같은 GPU job을 서비스 지향 Kubernetes와 batch 지향 Slurm에 넣어 queue·placement·gang·recovery 영수증을 비교하는 단일 선택 문제입니다.",
    "동일 artifact·GPU topology·priority·failure fixture로 wait time, start success, completion, recovery와 운영 비용을 비교하고 제품 이름만으로 우열을 정하지 않습니다.",
  ),
  "ai/tensor-and-pipeline-parallel-inference": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-11-03",
    rationale:
      "2026-11-03 보강으로 import closure가 1,200줄을 넘었지만 늘어난 부분은 기존 decode-impact와 pipeline-parallel 절 안의 PCIe·MoE 수치 예(61층 122회 동기화, P2P on/off, PP 경계 14 KiB)와 계산 장부 두 개입니다. 새 concept나 새 section을 만들지 않았고, MLA KV 복제·DCP는 ai/mla-kv-replication-and-decode-context-parallel, 구조별 비교는 ai/serving-architecture-matrix가 소유하므로 분리할 독립 단위가 없습니다.",
    sharedGate:
      "같은 layer 수·hidden·link 가정에서 TP·PP·DP·context parallel의 token당 통신 횟수와 byte를 한 장부로 비교합니다.",
  },
  "gpu/pcie-blackwell-moe-node-build": {
    action: "keep" as const,
    status: "reviewed" as const,
    reviewedAt: "2026-11-03",
    rationale:
      "노드 한 대를 사는 하나의 질문을 담기 → 맞추기 → 설정 → 늘리기 순서로 같은 사례(595.2GB, 8장, 0.92)에 닫는다. 토폴로지 절만 떼면 설정이 왜 반대인지, 망 절만 떼면 왜 복제본이 기본인지 다시 세워야 한다.",
    sharedGate:
      "3절의 595.2GB·0.92·70,272byte와 5절의 65·44 tok/s·122번이 본문·식·계산 장부·Viz·연습문제에서 같은 값인지로 판정하고, 현장 수치는 rtx6kpro 커밋 1b6de11b의 조건과 함께만 쓴다.",
  },
  "ai/mla-kv-replication-and-decode-context-parallel": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-11-03",
    rationale:
      "장당 KV byte 하나의 질문을 층 1개·token 4개 사례에서 Kimi K2.5 노드의 대화 수까지 같은 식(B_rank = L·H_rank·w·b ÷ D)으로 따라간다. 복제 원인, LSE 병합, 용량, 비용이 같은 식의 항을 하나씩 다루므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·식·Viz·연습문제가 576, 70,272 byte, 190,000·449,600·1,500,000·3,621,504 token, LSE 사례 3.614를 같은 값으로 쓰는지와 vLLM v0.33.0 원문 행 번호로 판정한다.",
  },
  "ai/agent-serving-slo-and-capacity": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-11-03",
    rationale:
      "에이전트 서빙 용량을 'SLO를 지키는 동시 에이전트 수' 하나의 질문으로 묶는다. 측정 정의, 처리량 곡선, KV 상주, 측정 절차, 경제성 연결이 같은 분모(X_SLO)를 쓰므로 나누면 같은 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·식·Viz·연습문제가 AA-AgentPerf 티어 20/60/180, H200×8 11·B300×8 144, 900→9 tok/s, 98.85%→16.78% 붕괴를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/agent-approval-and-sandbox": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-11-06",
    rationale:
      "승인과 샌드박스가 서로를 대신하지 못하는 이유 하나를 묻는 글이다. 사례, 구조, 이름, 추적, 원문, 구현 비교가 같은 명령 5개를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 명령 5개, 피해 3→1→1→0건, 물음 0→2→0→1번을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-power-intake-path": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "이 장비 하나가 죽으면 무엇까지 같이 죽는가라는 질문 하나를 전기가 흐르는 순서로 따라가는 글이다. 사례, 함께 죽는 자리, 이름, 정전 추적, 원문, 시험이 같은 랙과 같은 정전을 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 정격 30A 랙 PDU, 18A+18A→36A(120%), 12A+12A→24A(80%), 0.167초, 3초·8초, 300초·900초를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-power-usage-billing": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "데이터센터가 전기를 어디서 재고 무엇에 돈을 내는가라는 질문 하나를 서버 10대 방 하나로 따라가는 글이다. 한 달 청구서, 번인 래칫, 원문, 출렁임과 상한이 같은 방의 숫자를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 IT 80kW·PUE 1.4·81,760kWh, 153.2원·9,810원·1.127·약 190원, 130kW→160kW·계약 150kW·약 398만 원, GPU-시간당 약 30원·600원을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-cooling-operations": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "냉각이 멈추면 몇 분과 몇 초가 남고 평소에는 몇 도로 돌리는가라는 질문 하나를 같은 400kW 방과 그 방의 수랭 랙으로 따라가는 글이다. 상승 속도, 재기동, 펌프 정지, 외기냉방, 습도, 수질이 같은 사례의 여유를 나눠 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 400kW 방의 분당 6°C·2분, 칠러 12분·축열조 8.3m³(4분이면 2.8m³), 115kW 랙 130L/분·13K·분당 34°C, 23초와 1,872초, 서울 2,348·4,877·8,683시간을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-rack-floor-practice": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "랙 앞의 작은 손동작이 왜 그렇게 정해졌는가라는 질문 하나를 들여오기, 꽂기, 잇기, 태워 보기, 지키기 순서로 따라가는 글이다. 같은 32대 클러스터가 사례, 장애 추적, 원문, 절차, 연습문제를 관통하므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 서버 32대(랙 8개), 전원 코드 192가닥, 링크 256개, 광 포트 512개, 10.36%→약 3대, 월 0.057%→0.146개·1년 약 1.75개, 야간 20분 $187.50·$250을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-incident-response": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "시설에 이상이 생기면 사람은 어떤 순서로 움직이고 그 순서가 실제로 지켜지는지 어떻게 확인하는가라는 질문 하나를 대전 배터리 이전 작업 한 건으로 따라가는 글이다. 작업 칸, 두 역할, 이름, 불 뒤의 복구, 원문, 교대와 훈련이 같은 사고를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 18칸 중 2칸, 살아 있던 랙 7개, SOC 약 80%, 5번 랙, 20:16→23:13, 709·54·7, 1등급 10.8일 대 목표 3시간, 95일, 판교 14분을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/devops-cicd-pipeline-operations": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "커밋이 꾸러미가 되는 길에서 내가 바꾸지 않은 것이 어디서 결과를 바꾸는가라는 질문 하나를 칸 순서로 따라가는 글이다. 흔들림 곱셈, 캐시, 샤딩, 고정, 비밀값, 열쇠가 같은 PR 하나를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 테스트 1,000개·0.1%→63.2%·40.0%·0.1%, 8·3·3·2·2·2분→14·13·10분, 863→392초, 90초·28초·253초→47.6초·−132.4초를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/deploy-change-management": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "이 변경이 잘못됐다면 몇 명이 몇 분 동안 맞고 되돌릴 수 있는가라는 질문 하나를 변경이 사용자에게 닿는 네 걸음 순서로 따라가는 글이다. 희석 계산, 빠른 길, 이름, 릴리스 추적, 원문, 운영 규칙이 같은 서비스와 같은 결함을 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 분당 10,000건, 5%·500건·100건, 전체 1%·경보선 3%, 새벽 분당 2건·50분, 10% 단계 1,000건·200건·전체 2%, 40초 조회 약 6,667건, lock_timeout 2초 약 333건을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/iac-cloud-cost": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "클라우드를 코드로 굴릴 때 도구의 장부와 청구 장부가 실제와 어디서 어긋나는가라는 질문 하나를 코드에서 청구서까지 순서대로 따라가는 글이다. 사례, 보호 장치, 이름, 리전별 재계산, 원문, 운영 점검이 같은 NAT 세 개와 같은 10TB, 같은 장부 사고를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 NAT 세 개·10,240GB, 서울 $604.16+$129.21=$733.37, 버지니아 $559.35, 인터넷 송신 서울 $2,011.01·버지니아 $1,471.95·공공 리전 1,607,440원, 8~12시간, 5분·9분을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/observability-oncall": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "감시와 호출이 무엇에 기대고 언제 함께 꺼지는가라는 질문 하나를 신호가 사람에게 닿는 순서로 따라가는 글이다. 라벨 계산, 깨우는 기준과 바깥 감시자, 그날 밤의 지휘, 원문, 설정, 대기시간 판단이 같은 저장소와 같은 밤을 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 9,000줄, 180만 줄(200배), 100만 줄당 4.5 GiB와 8.1 GiB·한도 8 GiB, 23:10·23:15·23:20·23:22·23:35·23:50, 탐지 5분·590분, 경보 35분, 공백 40분을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/expiry-certs-secrets-backup": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "날짜에 묶인 부품마다 바꾸는 장치와 그것이 일했는지 바깥에서 재는 장치가 따로 있어야 한다는 질문 하나를 인증서에서 도메인·백업·시계로 넓혀 가는 글이다. 사례와 추적이 같은 47일 인증서를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 47일 인증서, 60일 고정 주기의 13일 공백, 2/3 지점 31일째와 16일 여유, 30일 경고의 17일째, 경고 14일의 33일째, 파일 45일 대 서빙 14일을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/aiops-incident-automation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "알림이 울려 닫힐 때까지 어느 칸을 AI에 맡기고 어느 칸을 코드와 사람에 남기는가라는 질문 하나를 칸 순서로 따라가는 글이다. 사례, 구조, 이름, 알림 추적, 원문, 운영이 같은 하루 20건과 같은 알림 한 건을 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 하루 20건, 16건·4건(80%), 12건 발언·11건 적중(약 92%)·사람 몫 8건, 가설 3개·10회·20회·50회, 비교 6번 중 0번, 4분 29초·4분 15초·140분→11분을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/ai-security-operations": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "AI가 보안 운영에 들어올 때 확인하지 못한 것을 확인한 것처럼 넘기는 자리를 어디서 막는가라는 질문 하나를 하루치 알림과 공격 알림 한 건으로 따라가는 글이다. 보류, 조회 상태, 반박과 대조, 자동 종결 순서가 같은 1,000건과 같은 알림을 쓰고 패키지·MCP는 같은 원리의 적용이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 하루 1,000건, 두 갈래 10/990, 세 갈래 10/40/950, 보류 40건 × 5분 = 200분, 950건 × 30일 = 28,500건과 약 28건, 10% 표본 약 2.85건과 46%·17%를 같은 값으로 쓰는지로 판정한다.",
  },
  "business/tips-program-flow": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "정부 연구비 8억 원을 받으면 회사에 무엇이 생기는가라는 질문 하나를 투자, 추천, 평가, 협약, 정산, 기술료 순서로 따라가는 글이다. 지분표, 다섯 개의 문, 2년 장부, 원문, 점검표가 같은 회사와 같은 숫자를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 900,000주, 18억 원·2억 원 → 2,000원·100,000주·10%/90%, 8억 원 → 0%와 28.6%/64.3%, 10.67억·2.67억·0.27억 원, 30.8%, 2,300만 원, 1,500만·8,000만 원을 같은 값으로 쓰는지로 판정한다.",
  },
  "business/equity-round-dilution": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "투자 20억 원을 받으면 지분표가 어떻게 바뀌는가라는 질문 하나를 한 라운드의 가격 계산, 돈의 모양, 매각 대금 순서, 직원 몫 풀, 원문, 마감 점검표 순서로 따라가는 글이다. 모든 절이 같은 1,000,000주 회사와 80억 원·20억 원을 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 1,000,000주, 80억 원·20억 원 → 8,000원·250,000주·100억 원·20%, 창업자 36%·엔젤 8%, 구주 25%·현금 0원, 3억 원 → 4,000원·6,400원·75,000주, 60억 원 → 20억 원·18억 원, 150억 원 → 30억 원·54억 원, 갈림점 100억 원, 풀 142,857주·7,000원·285,714주·31.5%·70억 원, 63% → 약 42.8%를 같은 값으로 쓰는지로 판정한다.",
  },
  "business/investment-terms-stock-options": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "투자를 받은 회사가 계약서와 스톡옵션 때문에 무엇을 할 수 없고 무엇을 치르는가라는 질문 하나를 같은 지분표(창업팀 80%, 투자자 20%)로 따라가는 글이다. 조항의 이유, 법의 선, 스톡옵션과 베스팅이 모두 동의권과 지분표로 이어져 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 800,000주·200,000주·10,000원, 26.45억·6.45억·2억·28.45억 원, 8,000원·100,000주 → 250,000주·69.6%와 약 9,818원·약 203,704주·72.5%·72.7%, 20,000주·2억·4억·비과세 2억·1.96%, 250,000주 할인 한도, 150,000주·250,000주·2,500만 원·65%를 같은 값으로 쓰는지로 판정한다.",
  },
  "business/government-rnd-consortium-vouchers": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "국책과제 돈은 언제 돌려줘야 하는가라는 질문 하나를 과제 나누기, 쓰는 규칙, 연차 끝 정산, 기술료, 제재, 그리고 반대 방향의 바우처 대금까지 같은 회사 A로 따라가는 글이다. 컨소시엄 분할, 규칙, 정산과 바우처 장부, 점검표가 같은 숫자를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 6억 원, A 4억 원(정부 3억·자기 몫 1억·현금 1,000만·현물 9,000만·C 3,000만), B 2억 원(1.4억·6,000만·780만·5,220만), 정부 합계 4.4억 원, 회수 1,700만 원(정상 1,500만·고장 2,300만), 기술료 1,500만·상한 3,000만 원, 바우처 4,500만·1,200만·300만·5,700만 원을 같은 값으로 쓰는지로 판정한다.",
  },
  "business/policy-finance-runway": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "통장의 30억 원이 몇 달을 버티고 그 시간을 누가 어떻게 바꾸는가라는 질문 하나를 런웨이, 펀드의 사정, 6개월 남은 회사의 선택, 원문, 장부, 출구 순서로 따라가는 글이다. 같은 회사와 같은 펀드의 숫자를 끝까지 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 30억·2.5억·0.5억 원 → 2억 원·15개월(13.6개월)·3개월, 500억 원 → 300억·5억·11.5억·34.5억·9억 원, 900억·750억 → 30억 원, 8년 중 5년, 12억 원·6개월 → 약 10.8개월·8개월, 300,000주·400,000주·85.7%·73.2%·68.2%·13.5개월, 24억·40억 원·12·20개월을 같은 값으로 쓰는지로 판정한다.",
  },
  "business/b2b-contract-to-cash": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "일을 끝낸 회사가 언제 돈을 받는가라는 질문 하나를 검수, 계약 조항, 법정 기한, 구독, 해외 매출 순서로 따라가는 글이다. 날짜 연쇄, 조항, 한 해의 장부, 받을 돈 표가 같은 회사와 같은 숫자를 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 1억 원·1억 1,000만 원, 11월 10일·11월 20일·12월 5일, 12월 31일·1월 31일, 1월 9일·22일·약 93만 원, 100만·200만 원, 1,320만·100만·1,100만·800만 원, MRR 5,000만·ARR 6억·NRR 102%, 960만 원, 1,000만 엔·9,000만·900만 원을 같은 값으로 쓰는지로 판정한다.",
  },
  "business/public-procurement-flow": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "공공기관에 어떻게 팔고 계약 뒤 무엇을 지키는가라는 질문 하나를 길 선택, 평가 문턱, 담보, 지체상금, 검사·지급, 과업 변경 순서로 따라가는 글이다. 세 사업과 5억 원 계약이 길, 다섯 자리, 지연 막대, 달력, 연습문제를 관통하므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 1,800만·8,000만·5억 원, 배점 90점 → 76.5점, 2,500만·5,000만·1,500만 원, 하루 62.5만 원, 1,250만·1,875만 원, 80일·240일·1.5억 원, 하도급 2.25억 원, 검사 14일·지급 5일을 같은 값으로 쓰는지로 판정한다.",
  },
  "business/corporate-governance-filings": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "투자 한 번이 회사 서류를 어떻게 움직이고 그 회사가 한 해를 어떻게 닫는가라는 질문 하나를 결의 문턱, 서류 사슬, 등기, 결산, 외부감사 판정 순서로 따라가는 글이다. 같은 회사의 주식 수와 자본금이 투자 날과 결산, 감사 판정까지 이어지므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 액면 500원·200,000주 → 자본금 1억 원, 신주 100,000주 → 1.5억 원·19.5억 원, 2,000,000주, 75,000주·100,000주·200,000주, 50% 부결, 연 2,000만 원, 손실 8.2억·4.2억 원, 135억·20억·30억 원·105명 → 2개, 3월 28일·4월 11일·41일을 같은 값으로 쓰는지로 판정한다.",
  },
  "business/corporate-tax-calendar-credits": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-12",
    rationale:
      "직원 10명 법인이 한 해에 언제 무엇을 내고, 그중 법인세를 연구소 하나로 얼마나 줄이는가라는 질문 하나를 달력과 연쇄로 따라가는 글이다. 3절의 8,000만 원이 6절의 공제·감면 계산과 8절의 점검표로 이어지므로 나누면 같은 회사를 다시 세워야 한다.",
    sharedGate:
      "본문·Viz·연습문제가 440만 원·2,640만 원, 과세표준 5억 원 → 8,000만 원·약 800만 원·약 4,000만 원, 3억 원 → 7,500만 원·500만 원, 75% → 6,000만 원, 서울 0%·벤처 50% → 4,000만 원, 7.5%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/llm-token-big-picture": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "질문 하나가 첫 토큰으로 돌아오기까지라는 한 질문을 시간 순서로 따라가는 지도 글이다. 절마다 짧은 장면 묶음이 앞 절의 숫자를 이어 쓰므로 나누면 같은 사례를 다시 세워야 하고, 각 조각의 깊은 설명은 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 [42, 17], Q=[1,0]·K_A=[2,0]·K_B=[0,2]→0.80·0.20, 토큰당 128 KiB·1 GiB·16 GiB, 4 GiB·200 대 50 토큰/s, 32.8B·30.5B·3.3B를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/l2-switching-vlan-stp-lacp": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "서버를 스위치에 꽂았는데 옆 서버에 닿지 않는 한 장면을 MAC 학습 → VLAN → trunk → STP → 묶음 → 포트 접근 순서로 좁혀 가는 글이다. 절마다 같은 서버 A·B와 VLAN 20을 이어 쓰고 11절의 좁히는 순서가 앞 절 전부를 가리키므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 …0A 1번·…0B 2번·VLAN 20·300초, 태그 4바이트·1~4094·1522바이트, 10.0.10.1·10.0.20.1, 32768·4096, 해시 6·9·14 mod 2와 10G 상한을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/ip-addressing-arp-routing-basics": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "옆 서버는 되는데 다른 망만 안 되는 한 장면을 서버의 판단(마스크, ARP, 게이트웨이)에서 라우터의 판단(경로의 출처, 고르는 순서)으로 이어 가는 글이다. 11절의 좁히는 순서가 앞 절 전부를 번호로 가리키고, 가장 긴 접두 일치의 커널 구현과 패브릭 ECMP 계산은 기존 글로 넘기므로 겹치지 않는다.",
    sharedGate:
      "본문·장면·연습문제가 10.0.1.10/24·10.0.1.20·10.0.1.1·192.0.2.10, /26의 64개·4개·62대와 /27의 30대, 10.0.1.70/26·10.0.1.65·10.0.1.100·10.0.1.130, 192.168.1.130 → /25, 관리 거리 1 대 110, 비용 10·10·30을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/firewall-policy-nat-ha": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "443을 허용했는데 접속이 안 되는 한 장면을 통과 판단 → 연결 기억 → 주소 변환 → 좁히기 → 이중화 순서로 푸는 글이다. 8절의 다섯 칸이 앞 절 전부를 가리키고 9절의 열린 연결이 5·6절의 세션 표를 그대로 쓰므로 나누면 같은 사례와 주소를 다시 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 198.51.100.7:51000 → 203.0.113.10:443 → 10.0.0.5:8443, 10.0.0.5:40001 → 192.0.2.1:61001, 65,536 − 1,024 = 64,512와 93%, 432,000초·30초·120초, 3 × 1초 + 0.609초 ≈ 3.6초를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/l4-l7-load-balancing": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "서버 한 대를 끊김 없이 빼는 장면과 초록인데 실패하는 장면을 주소 하나 → 검사와 비우기 → 무엇을 보고 나누나 → 고르는 규칙 → 응답의 길 순서로 푸는 글이다. 9절의 좁히기가 3절의 검사 숫자와 같은 서버 세 대를 그대로 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 VIP 203.0.113.20:443, 서버 10.0.1.11~13, 클라이언트 198.51.100.7, 5초 × 3회 = 15초·1,500건·10초·30초, 해시 0~5의 4개 이동 대 2개 이동을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/server-bringup-raid-lvm": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "서버 한 대를 전원 넣기 전부터 서비스 망 직전까지 올린다는 한 질문을 아래층에서 위층으로 따라가는 글이다. 각 절이 앞 절의 결과(원격 입구, 묶인 장치 8TB, 풀)를 이어 쓰므로 나누면 같은 서버를 다시 세워야 하고, 부품·마운트·백업·표류의 깊은 설명은 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 4TB × 4 = 16TB, RAID 0·1·5·10·6의 16·4·12·8·8TB, 12TB 읽고 4TB 쓰기·약 7.4시간(가정), 8TB 풀의 50G·100G·2T·남음 5.85T와 +50G를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/ops-automation-partial-failure": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "100대 작업이 37번째에서 멈췄을 때 다시 돌려도 안전한가라는 한 질문을 명령 하나, 대상 하나, 100대, 비밀, 예약, 도구 순으로 넓히는 글이다. 각 절이 같은 스크립트와 같은 100대를 이어 쓰므로 나누면 같은 장면을 다시 세워야 하고, 단계적 배포의 판단과 빌드 과정의 비밀, 설정 표류의 깊은 설명은 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 100대와 37번째, 재실행 합계 37·61·2, 재시도 3회와 2초·4초·8초, 30초 × 100대 = 50분과 10대씩 약 5분, 먼저 3대와 실패 5대 초과 멈춤, 5분 주기·7분 실행·2분 겹침, 32바이트 = 256비트·약 43자, 바뀜 3·그대로 97을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/network-device-monitoring-snmp-syslog": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "한 층이 느리다는 신고 하나를 점검 → 카운터 계산 → 값이 오는 길 → 선 긋기 → 평균 아래의 드롭 → 추적 순서로 푸는 글이다. 9절과 12절이 3절의 30%와 같은 포트를 그대로 쓰고 12절의 추적이 앞 절의 네 가지(지난 값, 64비트 카운터, 로그 시각, 설정 백업)를 모두 가리키므로 나누면 같은 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 20억 → 132.5억 바이트 → 900억 비트 → 300 Mbps → 30%, 42.9억 바이트·34초·5.7분·46년, UDP 161·162, <187> = 23 × 8 + 3, 3G − 1G = 2G × 10ms = 2.5 MB − 1 MB = 1.5 MB, 20·22·20·45ms → 2·2·25ms를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/network-fault-isolation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "'인터넷이 안 된다'는 신고 하나를 범위 → 여섯 칸 → 갈림길 → 연결과 크기 → 도구 → 기록 순서로 푸는 글이다. 3절에서 멈춘 curl의 답이 8절에서 나오고 11절의 기록이 3·8절의 시각과 숫자를 그대로 쓰므로 나누면 같은 사례와 주소를 다시 세워야 한다. 각 칸의 깊은 동작은 기존 글과 자매 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 10.0.10.25/24·10.0.10.1·203.0.113.10·app.example.com, MTU 1500·1400과 MSS 1460·1360, ping -s 1372 통과·1373과 1472 실패, SYN 재전송 1·2·4·8·16·32초와 127초, mtr 중간 60%·목적지 0%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/context-engineering": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "40턴으로 길어진 한 작업의 창을 장부로 세고 지우기·요약·식별자·큰 창으로 이어서 보는 글이다. 같은 60,954토큰 장부를 절마다 다시 쓰므로 나누면 같은 사례를 두 번 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 고정 954, 턴당 1,500(300+1,200), 40턴 뒤 60,954와 도구 결과 48,000, 지운 뒤 17,294, 요약 뒤 3,954(최근 3턴 포함 8,454), 식별자 120·2,520, 1M 창 667번째 턴을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/agent-prompt-cache-and-cost": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "40턴짜리 한 작업의 입력 합계를 캐시 없이와 있을 때로 나란히 계산하고, 같은 숫자로 손익분기·수명·무효화·압축을 이어 가는 글이라 나누면 같은 사례를 다시 세워야 한다. 서버 안의 KV 재사용과 창에 넣을 내용은 각각 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 고정 앞부분 954, 턴마다 1,500, 입력 합 1,268,160, 5분 수명 환산 196,913.1, 1시간 수명 242,628.6, 21번째 요청 40,567.5 대 4,970.4, 압축 6,470.4 대 8,220.4를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/agent-code-mode": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "도구가 많을 때 정의가 창을 채우는 문제와 중간 결과가 창을 채우는 문제를 같은 사례의 같은 숫자로 나란히 풀고, 두 해법이 캐시와 승인에서 만나는 지점을 한 글에서 잇는다. 프로그램 실행의 부분 실패와 결과 공개 계약은 가지 글 code-mode-runtime-contracts가 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 앞부분 954와 9,954, 정의 몫 398,160 대 61,710, 캐시 환산 51,263.1 대 7,958.1, 직접 호출 231,000 대 프로그램 400(재시도 750)을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/roce-congestion-host-vs-switch": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "혼잡 제어를 축으로 하는 새 글이라 한 번의 RDMA 연산을 따라가는 rdma-roce 글과 축이 다르다. 신호별 비교와 손실을 견디는 전송은 짝글 rdma-congestion-signals가 소유해 이 글에서는 위치(누가 움직이나)만 가른다.",
    sharedGate:
      "본문·장면·연습문제가 4 × 100G − 100G = 300Gbps = 37.5KB/µs, 큐 80µs·멈춤선 53.3µs·표시선 13.3µs, 반응 10µs의 875KB 대 50µs의 2,375KB, 여유 버퍼 100KB를 같은 값으로 쓰는지와 공급자 표의 1.275·20.4%·첫 토큰 시간의 방향을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/rdma-congestion-signals": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "큐가 쌓였다는 사실이 어떤 신호로 전해지고 무엇을 조절하며 어디서 깨지는지를 한 질문으로 묶은 글이라, 표시·지연·측정값·손실·살포를 같은 링크 숫자(100Gbps, BDP 100KB)로 비교한다. PFC와 사업자 비교는 1번 글이 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 표시 확률 5%와 625개 중 31개, 신호 지연 400KB 대 100KB, TIMELY ×0.6, HPCC 63.3KB, 손실 61개 대 1개, 겹침 확률 25%와 80·100·160ms를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/ai-fabric-ecmp-skew-and-placement": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "한 번의 8흐름 계산에서 출발해 쏠림, 배선·배치, 해시 입력, 서버 안 멈춤, 깜빡임과 점검 순서까지 같은 숫자와 같은 사례로 이어지는 글이라 나누면 계산 사례를 다시 세워야 한다. 패킷 살포와 스케줄드 패브릭은 다음 글(ethernet-ai-fabric-cases), PFC·ECN 동작은 RoCE 혼잡 제어 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 흐름 8개·링크 4개·400G·800G, 정확히 2개씩 3.85%, 3·2·1·2일 때 267G와 1.5배, 최대-평균 1.77·1.37·1.19·1.06, 용량 두 배일 때 89.1%를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/ethernet-ai-fabric-cases": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "원리편 둘(혼잡 제어의 위치, 혼잡 신호)과 쏠림·배선 글이 문제의 이유를 소유하고, 이 글은 같은 문제를 푼 회사들이 순서 복원·허락·혼잡 제어·층을 어떻게 골랐는지만 비교하는 사례편이라 원리를 되풀이하지 않고 나누지 않는다.",
    sharedGate:
      "본문·쇼츠·연습문제가 200Gbps·50µs의 1.2MB와 400Gbps의 2.5MB 계산, 입력 4·출력 2의 50%, 빈 망 왕복 22µs에서 1.1MB, 128경로의 1%→약 0.0078%, Stellar의 0.72%·6%·14%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/batch-inference-lane-and-shared-pool": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "밤에 노는 GPU 한 사례에서 공개 API 계약, 빈 시간 계산, 마감 접수, 기본 몫과 회수 선점, 조각 크기 비용까지 같은 숫자로 이어져 나누면 사례를 다시 세워야 한다. 풀 공유의 일반 개념은 onprem-k8s-inference-platform, 비용·용량 일반 계산은 inference-cost-and-capacity-planning이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 빈 208·사용률 45.8%, 필요량 55.6, 12장 4.6시간·4장 13.9시간, 기본 몫 12+4, 조각 10분 2.2%와 6시간 44%를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/multi-cluster-gpu-queues": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "빈 GPU 16·28·8과 24장 Job 한 사례에서 빌리기와 보내기의 구분, 복사·수락·삭제 흐름, dispatcher 지연 식, 데이터 비교까지 같은 숫자로 이어져 나누면 사례를 다시 세워야 한다. 한 클러스터 안의 몫과 선점은 batch-inference-lane-and-shared-pool, gang과 스케줄러 선택은 kubernetes-vs-slurm-gpu-scheduling이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 빈 GPU 16·28·8, 24장, 3시간 차이, 순번 6에서 stepSize 3이면 5분·1이면 25분, 2 TB 26.7분을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/kv-cache-tiering-offload-vs-recompute": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "밀려난 KV를 계층에 두는 이유와 가져올지 계산할지의 기준이 같은 1 GiB 사례로 이어지는 글이라 나누면 숫자를 다시 세워야 한다. 요청 선점과 저장소 계층 라우팅은 각각 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 token당 128 KiB, 1 GiB, 328 ms, 3.3 GB/s, 1,074 ms, 268 ms, 371 ms, 13.3%와 98.7%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/model-sleep-wake-and-load-time": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "내린 모델을 올리는 시간이 경로, 재우기, 지연, 배치로 같은 16 GB 사례에서 이어지는 글이라 나누면 숫자를 다시 세워야 한다. 프로세스 기동 준비와 KV 사본 계층은 각각 기존 글과 짝글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 16 GB, 0.64·2.67·16초, 19.3초, 5%의 32 ms, 24만 token, 토큰 34.8 KB 대 KV 1.14 GB, 5.64·2.67·16·0.99초를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/gpu-node-failure-triage-and-ettr": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "GPU 한 장이 죽으면 누가 어떤 신호로 가려 무엇을 하고 그 결과를 어떻게 재는가라는 질문 하나를 128 GPU 사례로 따라가는 글이다. 고장 분류, 격리 순서, 고장 간격과 ETTR 계산이 같은 사례의 같은 숫자를 이어 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 128 GPU(16대), 스택 127 대 1, 7.9·1.8·0.23시간, 손실 L 45분과 10분, ETTR 0.91·0.71·0.92·0.58, 문제 노드 40대와 14%→4%를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/gpu-fragmentation-bin-packing-and-scale-in": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "빈 GPU가 충분한데 왜 큰 파드가 못 들어가고 줄일 때 왜 다시 조각나는가라는 질문 하나를 노드 4대와 노드 3대의 손계산으로 따라가는 글이다. 배치(점수)와 축소(삭제 순서)가 같은 조각을 만들고 푸는 두 방향이라 나누면 같은 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 노드 4대·빈 GPU 16장·노드당 최대 4장, 점수 7.5·2.5와 가중치 3일 때 6.25 대 3.75, 복제본 4/3/1에서 기본 순서의 빈 GPU 4·2·6장과 비용 순서의 0·4·8장을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/speculation-length-adaptation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "고정 K의 어긋남에서 신호, 요청별 갱신, 배치 상한까지 같은 숫자로 이어지는 한 흐름이라 나누면 사례를 다시 세워야 한다. 후보의 출처와 모양은 변형 비교 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 K=2·8의 속도 비(1.94·3.06·1.25·1.00), 요청별 K 약 6.7·4.5·2, 평균 3.8, 시간당 확정 6.78 대 6.85를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/software-l4-balancer-internals": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "분산기를 여러 대로 늘리는 문제에서 두 겹, 해시 표, 감싸기, 커널 우회까지 같은 7칸 표와 같은 서버 이름으로 이어지는 한 흐름이라 나누면 사례를 다시 세워야 한다. 상태 검사·L7 분산은 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 3대→4대의 9개 이동, 7칸 표 B,A,B,A,C,C,A와 B 제거 뒤 A,A,A,A,C,C,C(칸 0·2·6 변경), 9.06Mpps와 약 110나노초를 같은 값으로 쓰는지로 판정한다.",
  },
  "isms-aml/sender-bound-tokens-dpop-mtls": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "유출된 토큰의 장면에서 소지자 토큰의 약점, DPoP, 재전송 방어, 인증서 묶음, 선택 기준까지 같은 토큰과 같은 공격 시도로 이어지는 한 흐름이라 나누면 사례를 다시 세워야 한다. 사람 인증과 도구 호출의 권한 검사는 각 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 수명 60분 토큰 10분 유출 시 3,000초, 증명 번호 12,000개와 384,000바이트(375KiB), 연결당 100건의 서명 검증 100번 대 1번을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/world-model-five-meanings": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "다섯 갈래의 공통 형태, 세 축, 닫힌 고리 계산, 두 세계 저장 방식이 하나의 지도를 이루는 입구 글이다. 각 갈래의 작동 원리는 뒤 글이 맡으므로 이 글을 나누거나 합치지 않는다.",
    sharedGate:
      "본문·장면·연습문제가 위치 오차 0.100, 0.487, 2.292와 보상 0.2를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/model-based-rl-imagination": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "격자 상상, 후보 폭발, 할인 수익, 오차 누적, 잠재 비용, 사전·사후, Dreamer 계보가 하나의 사례와 같은 숫자로 이어져 나누면 가정을 다시 세워야 한다. 화면을 복원하지 않는 갈래와 표현 예측은 다른 글이 맡는다.",
    sharedGate:
      "본문·장면·연습문제가 후보 수익 −11, +7, −11, −3과 5.39, 오차 0.100, 0.487, 2.292, 192배를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/interactive-video-world-models": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "행동 조건·뭉개짐·잠재 행동·학습 방식·발표 읽기가 모두 키를 누르면 다음 프레임이 나온다는 한 장면의 문제 셋을 고치는 과정이라 나누면 사례를 다시 세워야 한다. 서빙의 지연 예산은 다음 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 프레임 하나 50ms와 한 번 12.5ms, 과거 3.2초, 묶음 880 토큰·초당 5,280·8초 42,240·60초 316,800, 코드북 8개 3비트를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/realtime-world-model-serving": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "마감 한 줄에서 프레임당 일의 양, 캐시, 기억, GPU 점유, 로봇 계획까지 같은 24장/초·256 토큰·4번 숫자로 이어지는 글이라 나누면 사례를 다시 세워야 한다. 영상 월드 모델 학습은 글 E, KV 기초와 수용량은 기존 서빙 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 41.7ms와 50ms, 256 × 4 = 1,024번, 3.28 TFLOP와 16.4ms, 192 × 256 = 49,152 토큰·9.6초·4.5 GiB, 묶음 167ms와 233ms 대 58ms, 3.05스트림과 2스트림 여유 17.2ms, 140억 143ms와 GPU 3장, 5.7초 대 150ms를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/scene-3d-big-picture": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-24",
    "rationale": "3D 복원 장의 첫 글로 네 일, 여섯 표현, 네 세대, 복원·생성 경계가 하나의 지도를 이룬다. 각 방법의 원리는 뒤 글이 맡으므로 나누거나 합치지 않는다.",
    "sharedGate": "본문·장면·연습문제가 사진 120장(가정)과 논문 보고 수치(41분 33초·134 FPS·734MB, 1~2일·약 30초·약 5MB)를 같은 값으로 쓰는지로 판정한다."
  },
  "ai/camera-geometry-triangulation": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-24",
    "rationale": "투영, 광선 모호성, 시차 삼각측량, 오차, 에피폴라 제약, 축척 모호성이 한 줄의 계산 흐름이라 나누면 숫자 예가 끊긴다. 대응점과 포즈를 영상만으로 푸는 법은 뒤 글이 맡는다.",
    "sharedGate": "본문·장면·연습문제가 f = 1000px, 픽셀 (740, 320), B = 0.2m, 시차 40px, 깊이 5m, 오차 13cm와 17m를 같은 값으로 쓰는지로 판정한다."
  },
  "ai/nerf-volume-rendering": {
    "action": "keep",
    "status": "reviewed",
    "reviewedAt": "2026-12-24",
    "rationale": "방사장, 알파 합성 손계산, 학습 한 스텝, 위치 인코딩, 계층 표본화가 하나의 렌더·비교 루프라 한 글로 묶는다. 격자 가속과 안티에일리어싱은 뒤 글이 맡는다.",
    "sharedGate": "본문·장면·연습문제가 표본 4개의 α 0.181·0.777·0.918, 가중치 0.181·0.636·0.168, 픽셀 색 (0.63, 0.25, 0.23), 깊이 3.24m를 같은 값으로 쓰는지로 판정한다."
  },
  "ai/gaussian-splatting": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "조각의 값에서 투영, 합성, 정렬, 학습 규칙까지 같은 숫자(59개, 60×20px, 세 조각 합성, 키 1,200만 개)로 이어져 나누면 사례를 다시 세워야 한다. 표면 정확도·줌·압축·도시·시간은 후속 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 59개와 236바이트, 60×20px, (0.50, 0.30, 0.18), 8,160 타일과 키 1,200만 개, 논문 표의 69배·2,200배·85배를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/feedforward-3d-reconstruction": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "점 지도, 번갈아 어텐션, 조정과의 조합, 장수 비용, 픽셀당 가우시안이 한 질문(최적화 없이 한 번에 복원할 수 있나)의 답이라 나누면 사슬이 끊긴다. 생성형 3D와 SLAM은 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 점 지도 (0.5, −0.2, 5.0)과 상대 위치 1.0, 쌍 수 45·496·4,950, AUC 85.3→93.5, 888토큰·88,800토큰, 2,097,152개 가우시안을 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/qubit-amplitude-phase-measurement": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "바로 재면 같은 두 상태가 H 뒤에 갈리는 한 장면에서 위상, 구, 측정까지 같은 숫자로 이어지므로 나누면 장면을 다시 세워야 한다. 얽힘과 복제는 둘째 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 (0.71, ±0.71), (0.6, 0.8)의 H 뒤 0.98 대 0.02, cos²(φ÷2) 표, 60도의 0.75를 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/entanglement-no-cloning-teleportation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "중계기를 못 놓는 한 장면에서 얽힘 판별, 상관, 신호 불가, 복제 불가, 텔레포테이션이 같은 벨 상태 표로 이어져 나누면 사례를 다시 세워야 한다. 게이트의 행렬과 오류 정정은 뒤의 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 ad − bc의 0, ½, −½, 벨 상태 넷, 봉투 모형 50%, 일치 확률 0.5, 텔레포테이션 (0.6, 0.8)과 결과 11의 보정을 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/quantum-gates-and-reversible-circuits": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "고전 if 한 줄을 양자 회로로 옮기는 한 사례에서 게이트의 조건, 가역화, 역계산, 위상 되차기, T 개수까지 같은 보조 줄 하나로 이어져 나누면 사례를 다시 세워야 한다. 간섭 알고리즘은 Q4, 오류 정정 비용은 이후 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 H(0.6, 0.8)=(0.99, −0.14), 벨 상태 (0.71,0,0,0.71), 거리 4의 10개 게이트, Toffoli 3개와 2(n−2)+1, 남기면 확률 0.5, CNOT 하나의 (0.5,−0.5,−0.5,0.5)를 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/interference-and-first-quantum-algorithms": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "H 두 번의 경로 합에서 시작해 같은 H 줄·상자·H 줄 틀에 약속만 바꾼 세 알고리즘이 이어져 나누면 같은 회로를 세 번 다시 그려야 한다. 푸리에 변환과 Shor는 다음 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 끝 1의 +0.5−0.5=0, 상수·균형 표의 네 행, s=101의 무늬 + − + − − + − +와 결과 101, Simon s=11의 y∈{00,11}, n=10·20·40의 32·1,024·1,048,576을 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/quantum-fourier-transform-and-phase-estimation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "8칸 시곗바늘 계산에서 회로의 구조와 T 게이트의 각도 읽기까지 같은 변환을 정방향과 역방향으로 쓰는 글이라 나누면 같은 8칸 사례를 두 번 세워야 한다. 주기 복원과 비용은 Shor 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 8칸 입력 ½ 네 칸, 출력 0·4번 확률 ½, 회전 n(n−1)/2, φ=1/8→001, φ=1/16→0.411을 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/shor-algorithm-circuit-and-cost": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "N=21의 측정값 85에서 주기 6과 인수 3·7을 얻는 후처리와, 같은 구조를 2,048비트로 키울 때 비용이 거듭제곱에 쏠린다는 계산이 같은 N, 같은 회로 세 덩어리를 공유해 나누면 사례를 다시 세워야 한다. 변환 자체는 Q6, 암호 영향은 위험 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 N=21, Q=512, 85/512 → 1/6 → 주기 6, gcd 7과 3, 서로소 밑 11개 중 6개, 2n³ ≈ 1.7×10¹⁰, 추정서 표 숫자를 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/qubit-hardware-metrics-and-platforms": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "기사 제목에서 지표 다섯, 여섯 방식, 빠른 시계와 느린 시계, 기사 읽기까지 같은 비교 틀로 이어져 나누면 지표를 다시 세워야 한다. 초전도·이온·원자 각각의 깊은 구현과 냉동기 배선은 후속 글의 소유다.",
    sharedGate:
      "본문·장면·연습문제가 문턱 1% 대비 12.7배·6.8배·17배, 결맞음/주기 1,527과 12,600, 1주 × 1,000 ≈ 19년을 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/quantum-error-correction-surface-code": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "반복 부호의 신드롬에서 위상 오류, 표면 부호 격자, 거리와 Λ, 논리 큐비트 하나의 크기까지 같은 3p²·2d²−1·Λ 계산으로 이어져 나누면 숫자를 다시 세워야 한다. 부호 위의 게이트와 디코더, 자원 추정서 읽기는 후속 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 3p² 0.03%와 0.0003%, 17·49·97, 0.143%÷2.14, 거리 63과 7,937, 1,352와 약 5.9배를 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/fault-tolerant-gates-magic-states-decoders": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "T가 못 만들어지는 벽에서 매직 상태, 공장, 디코더 반응 시간까지 6.5×10⁹ Toffoli와 12.07시간이라는 같은 두 숫자로 이어져 나누면 이 계산을 다시 세워야 한다. 논리 큐비트 실험표와 qLDPC는 Q17, 추정서 읽기는 Q18이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 3.5×10⁻⁸과 1.5×10⁻²¹과 225개, 50배와 지수 5.6, 1.5×10⁵개/초와 공장 4개, 90,909주기분, 65,000초와 12.07시간을 같은 값으로 쓰는지로 판정한다.",
  },
  "quantum/reading-quantum-resource-estimates": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "897,864의 세 항 덧셈에서 시작해 같은 숫자를 변천 표, 큐비트·시간 곱, 필요량 간격으로 다시 쓰는 구조라 나누면 합산을 두 번 세워야 한다. 날짜에 민감한 표는 estimateTable.ts에 떼어 두어 갱신이 쉽다. 부호 위 게이트는 Q16, 논리 큐비트 실험표는 Q17이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 550,400·177,112·170,352·897,864, 논리 1,537, 평균 584, 1.6×10⁸과 1.07×10⁸과 7.2×10⁷, 1.4×10¹²배와 5×10⁹배, X+Y>Z의 15·3·12·20을 같은 값으로 쓰는지로 판정한다.",
  },
  "crypto/pqc-standards-map-and-families": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "상태 표에서 계열, 크기 계산, 새 격자 결과의 대입까지 같은 이름들(ML-KEM·ML-DSA·SLH-DSA·HQC·FN-DSA)을 지도 한 장 위에서 읽는 글이라 나누면 지도가 끊긴다. 알고리즘 내부는 기존 글이, 하이브리드·인증서·전환 일정·구현 함정은 같은 묶음의 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 ML-DSA-44 3,732(약 38.9배), SLH-DSA-128s 7,888(약 82.2배), ML-KEM-768 2,272 대 HQC-3 13,492(약 5.9배), 지수 419,904와 2,187배, q 하한 8,448, 예외 비율 약 0.78을 같은 값으로 쓰는지로 판정한다.",
  },
  "crypto/hybrid-key-exchange-tls-ssh": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "하이브리드 결합, 1,216·1,120바이트, 첫 패킷 초과, SSH 기본값이 같은 바이트 계산 하나로 이어져 나누면 사례를 다시 세워야 한다. 인증서와 서명의 바이트는 C9, 일정과 목록은 C10이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 1,216·1,120·2,336(36.5배)·64바이트 비밀, 250 + 1,216 = 1,466과 MSS 1,460 대비 6바이트, 1,498을 같은 값으로 쓰는지로 판정한다.",
  },
  "crypto/pq-certificates-and-signature-size": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "서명 개수, 14,724바이트 합계, 초기 창·QUIC 한도, 포함 증명 640바이트가 같은 구성 하나에서 이어져 나누면 숫자를 다시 세워야 한다. 키 교환 바이트는 C8, 일정과 목록은 C10이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 5 × 64 + 2 × 32 = 384, 5 × 2,420 + 2 × 1,312 = 14,724, 20,449, 14,600 대비 124, 3,600 대비 11,124, 20 × 32 = 640, 4,372를 같은 값으로 쓰는지로 판정한다.",
  },
  "crypto/pqc-migration-timelines-and-inventory": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "세 해의 기한, X + Y > Z, 여섯 층의 목록, 민첩성의 칸 계산, 갱신 불가능한 키가 같은 가정(X 10, Y 6, Z 15)으로 이어져 나누면 사례를 다시 세워야 한다. 구현 함정과 표준 지도는 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 10 + 6 = 16 > 15(1년 늦음), 10 + 4 = 14, 2 + 15 = 17 > 15, 2,420 − 128 = 2,292와 18.9배, 2030·2031·2035와 TLS 1.3 2030-01-02를 같은 값으로 쓰는지로 판정한다.",
  },
  "crypto/qkd-distance-nodes-and-device-attacks": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-24",
    rationale:
      "거리와 키 속도의 상한에서 신뢰 노드의 키 노출, 검출기 공격, 기관 입장까지 같은 가정 숫자(10억 펄스/초, 0.2 dB/km)로 이어지는 글이라 나누면 사양표를 읽는 하나의 질문이 끊긴다. 얽힘 기반 QKD와 decoy state는 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 100 km 1%, 200 km 144 kbit/s, 400 km 14.4 bit/s, 1,002 km 256비트 약 7시간, 8비트 노드 예, 8회차 표(클릭 5, 남는 3비트)를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-ai-build-korea-map": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한국에서 AI 데이터센터가 막히는 자리를 문 여섯으로 한 장에 놓는 큰 그림 글이다. 바닥·수냉·계통 평가·센터 선택은 각각 뒤 글이 계산으로 풀고, 이 글은 지도와 날짜 읽는 법만 소유해 나누면 지도가 사라진다.",
    sharedGate:
      "본문·쇼츠·연습문제가 수전 90MW·계약 45MW(50%), 1.5t(가정)·0.72m²→20.4kPa·1.44m²→10.2kPa, 평가 대상 10MW 이상, 특별법 공포 2026-06-09·시행 2027-03-10, 기준일 2026-12-25를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-grid-impact-assessment-korea": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "10MW를 넘는 전기를 받으려면 무엇을 어떤 순서로 내고 어디서 떨어지는가라는 질문 하나를 서류, 달력, 탈락선, 숫자 읽기, 거부 근거, 송전망 순서로 따라가는 글이다. 같은 100MW 센터와 같은 변압기 가정을 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 100MW=3년 전, 90일, 3개월, 1년, T−36·T−33·T−30, 변압기 110%·90%·30MW 미만, 33%·3%·6%를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-floor-load-structure": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "AI 랙 한 대의 무게가 바닥이 견디는 하중(kPa)을 넘는지라는 질문 하나를 발자국과 분담 면적, 이중마루 하중 경로, 현장에서 받아야 할 확인 목록으로 이어 가므로 한 글로 둡니다.",
    sharedGate:
      "본문·쇼츠·계산 장부가 랙 1,500kg(가정), 발자국 기준 20.4kPa, 분담 면적 기준 10.2kPa, 통로를 넓힌 8.2kPa, 발 하나 375kg을 같은 값으로 쓰는지 확인합니다.",
  },
  "gpu/dc-liquid-cooling-building-retrofit": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "같은 열을 공기로 빼는 것과 물로 빼는 것의 부피 차이에서 시작해 액체 냉각이 건물의 배관·바닥·책임 경계에 요구하는 것까지 한 질문으로 이어지므로 한 글로 둡니다.",
    sharedGate:
      "본문·쇼츠·계산 장부가 100kW, 온도차 10K, 공기 29,700m³/h, 물 144L/분, 부피당 열용량 비 약 3,400배를 같은 값으로 쓰는지 확인합니다.",
  },
  "gpu/dc-colocation-due-diligence-ai": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "AI 랙을 넣을 센터를 고를 때 무엇을 어떤 문서로 받아야 하는가라는 질문 하나를 숫자의 종류, 전기, 랙 전력, 바닥, 수냉, 등급, 회선, 배터리, 점검표 순서로 따라가는 글이다. 같은 130kW 랙 가정을 계속 쓰므로 나누면 계산을 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 100→80→50MW와 384대, 열 100kW와 130kW, 650kW 구역 5대, 14.7kN과 2.9㎡·1.2㎡, 15%와 19.5kW, 40MW·25.44MW·63.6%를 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/dc-network-equipment-field-guide": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "견적서의 모델명 한 줄을 자리 → 사양 → 칩 → 이름 → 경계 장비 → NIC → 광 → 가격 → 랙 계산 순서로 푸는 글이다. 12절의 랙 계산이 3·5·10·11절의 숫자를 한 번에 쓰므로 나누면 같은 가정을 다시 세워야 한다. 광·케이블만 따로 깊게 다룰 후속 편이 있고 이 글은 요약 한 절만 둔다.",
    sharedGate:
      "본문·장면·연습문제가 48 + 8 포트(2.0 Tbps), 39 → 9 → 6 Gbps, 64포트 → 모듈 64 + 128 = 192개, 인터넷 경로 약 110만, 서버 링크 20 × 2 = 40·상향 2 × 4 = 8을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/device-addresses-and-pinning": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "버퍼 하나가 세 주소로 불리고 장치가 받아 둔 주소가 옮겨진 페이지에서 깨져 고정이 필요해지는 한 줄이라 나누면 사고 장면을 다시 세워야 한다. PCIe 패킷은 다음 글, 등록과 키는 rdma-roce가 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 1GiB의 262,144칸과 512칸, 2,000항목 캐시의 7.8MiB와 3.9GiB, 192GiB 중 남는 64GiB를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/pcie-packets-and-links": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "x16이 절반 속도로 도는 한 장면에서 나무, 패킷 칸, 읽기 왕복, 세대 표, 헤더 차감, 링크 진단까지 같은 숫자로 이어지는 글이라 나누면 장면을 다시 세워야 한다. BAR와 DMA는 다음 글, IOMMU와 ACS는 그 다음 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 31.51과 63.02GB/s 천장, 덧붙임 24바이트의 84.2·91.4·95.5%, 28.8과 57.6GB/s, 읽기 16.4·8.2GB/s와 113개를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/pcie-bar-mmio-dma": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "창에서 시작해 CPU가 말을 거는 길과 장치가 말을 거는 길이 같은 패킷의 방향 차이라는 한 줄로 이어지는 글이라 나누면 도어벨 한 번이 양쪽에 걸친 설명을 잃는다. 패킷은 앞 글, 주소 검사는 다음 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 16GiB(위 칸 0xFFFFFFFC, 아래 칸 0x0000000C), 0x1c0의 64·128·256MB, 224MiB와 5조각, 완료 100만 건의 코어 2개와 1개를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/iommu-acs-and-device-isolation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "IOMMU를 켜라는 문장과 끄라는 문장이 모두 맞는 이유를 문지기와 지름길 한 쌍으로 푸는 글이라 IOMMU와 ACS를 나누면 모순을 푸는 고리가 끊긴다. 상태 읽기는 진단 글, 큐와 도어벨은 RDMA 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 0xFFE01000의 인덱스 1·511·3·0과 읽기 여섯 번 600ns, ACS 꺼짐 100과 켜짐 50GB/s를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/rdma-verbs-queues-and-doorbells": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "rdma-roce가 등록·키·큐 쌍·GID를 소유하고 이 글은 데이터 길 한 번의 내부(칸·초인종·완료)와 커널이 빠지는 지점, 같은 모양의 다른 길을 소유해 축이 다르다. GPU 메모리를 버퍼로 쓰는 경우는 뒤 글이 맡는다.",
    sharedGate:
      "본문·장면·연습문제가 4KiB = 패킷 4개와 PCIe 거래 4번, ⌈1,000 ÷ 64⌉ = 16번, (200 + 0.33) ÷ 0.33 ≈ 610배, 200 ÷ 1,000,000 = 0.0002µs를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/gpudirect-rdma-address-path": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "rdma-roce의 GPUDirect 절이 GPU와 NIC의 배치 조건과 점검 명령을 소유하고 이 글은 등록 한 번에 일어나는 주소 사슬과 수명·용량·방향을 소유해 축이 다르다. 큐와 초인종은 앞 글이, 조용히 느린 길의 구간별 확인은 뒤 글이 맡는다.",
    sharedGate:
      "본문·장면·연습문제가 1GiB ÷ 64KiB = 16,384개, B+10KiB·100KiB → B~B+128KiB, 16GiB ÷ 1GiB = 16개, 2GiB → 32,768개를 같은 값으로 쓰는지와 DMA-BUF 속성 이름(끝에 D, 124)이 같은지로 판정한다.",
  },
  "gpu/device-io-path-diagnostics": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한 장면(기대의 55%)에서 링크, 배치, 문지기, 직접 길, 로그 줄까지 같은 순서로 이어지는 진단 글이라 구간별로 나누면 아래에서 위로 확인한다는 요점이 끊긴다. 원리는 앞 여섯 글, 혼잡 제어는 기존 글이 소유한다.",
    sharedGate:
      "본문·그림·연습문제가 NIC 50 GB/s, 측정 27.5 GB/s(55%), 5세대 x16 63.0과 x8 31.5 GB/s를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/thinking-tokens-and-effort": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "생각이 출력으로 청구된다는 구조, 요청마다 정하는 방식, 성향 손잡이, 한계가 같은 질문(생각을 얼마나 쓰게 할까)에서 이어지는 글이라 나누지 않는다. 과제 단위 비교는 다음 글, 에이전트 루프 전체의 예산은 3권이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 0~6토큰과 90~163토큰, 0.078달러와 77퍼센트, 21.7토큰·217달러·1,600달러를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/cost-per-solved-task": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "과제당 비용의 식, 손익분기, 성공률, 지연, 꼬리와 한계가 한 질문(작은 모델로 길게가 정말 싼가)에서 같은 가정 숫자로 이어져 나누면 사례를 다시 세워야 한다. 에이전트 루프의 호출·캐시 비용은 3권이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 0.0475와 0.026달러, 22,750토큰, 성공당 0.0528과 0.0371, 14,800토큰, 25초와 125초, 다수결 0.683과 0.317을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/learned-sparse-attention": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "점수기, 읽는 바이트 모델, 압축, 공유가 모두 같은 576 MiB·129.1 MiB·33.1 MiB 숫자를 잇는 글이라 나누면 계산 사례를 다시 세워야 한다. 규칙형 희소·NSA·QSA는 각각 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 8칸 점수(1.15, 0.95), 2,048 ÷ 1,048,576 ≈ 0.195%, 576 MiB, 129.1 MiB(4.46배), 33.1 MiB(17.4배), 손익분기 2,633칸을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/block-scaled-fp4-formats": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "네 값 블록 하나가 두 배율 비교, 블록 크기, 값당 비트로 이어지고 같은 숫자가 KV 계산으로 넘어가는 글이라 나누면 사례를 다시 세워야 한다. 4비트 아래(삼진·2비트)와 변환 절차는 각각 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 오차 제곱합 1.5e-4 대 2.91e-3(약 19배), 이웃 이상치에서 0.0199(약 133배), 4.25·4.5비트, 14.3·15.2GB, 576에서 352바이트(39%), 35.1에서 21.5GB를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/small-language-model-design": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "1B 모델의 단어표 30%에서 출발해 폭·공유·층별 표·맥락 저장·학습 토큰이 모두 같은 설정 파일 숫자로 이어지는 글이라 나누면 예산 계산을 다시 세워야 한다. 어텐션 변형·MoE·증류 절차는 이미 있는 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 Gemma 3 1B 302M 대 698M, Qwen3 1.7B 1,720,451,072, 805.3M·1,067.4M 대 792.7M·989.3M, 층별 표 2,348,810,240, SmolLM3 73,728바이트·4.83GB, Aion 3.76GB 대 1.12GB, 11.2T·3,733·41B·13.7배를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/model-adaptation-project-map": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "랭크부터 고른 프로젝트가 자료 형식에서 다시 시작하는 한 장면에서 결핍 분류, 수단, 자료의 모양, 열두 걸음의 파일, 시간 계산까지 같은 가상 도우미 한 사례로 이어져 나누면 사례를 다시 세워야 한다. 세부 절차는 뒤의 글이 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 평가 100문항 중 54문항 정답, 틀린 답 46 = 지식 20 + 형식 17 + 능력 9, 69와 83, 20일 중 15일 75%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/base-model-selection": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "학습을 마친 뒤 라이선스를 연 한 장면에서 이용 조건, 장비, 한국어, 템플릿, 평가셋 비교까지 후보 6개가 줄어드는 한 흐름으로 이어져 나누면 사례를 다시 세워야 한다. 이용 조건의 넓은 읽기는 model-and-data-licensing 글이 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 6→4→3→2, 24−8=16GB, 11.96·34.35·56.82 매개변수, 90÷29≈3.1배, 표준오차 5점을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/finetuning-data-sourcing": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "기록 12만 건이 2,200건이 되는 한 사례로 출처, 시드, 건수, 장부가 이어져 나누면 사례를 다시 세워야 한다. 합성 절차(큰 모델로 만들고 거르기)는 약관 확인까지 따로 길어서 다음 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 120,000 → 41,000 → 33,000 → 19,000 → 18,800 중 3,000 → 2,200, 시드 12 × 5 = 60건, 곡선 550·1,100·2,200건과 점수 52·61·64, ±6.7%p를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/synthetic-training-data-recipes": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "문서 조각 1,800개가 질문 생성, 기계 거름, 사람 표본, 쌓기, 약관 확인으로 이어지는 한 사례라 나누면 건수를 다시 세워야 한다. 합성의 원리는 기존 글, 출처·시드·건수는 앞 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 5,400 → 4,860 → 4,050 → 2,835 → 2,268, 표본 150건 중 129(86%)·138(92%), 2,268 × 0.92 ≈ 2,087, 실제 2,260 + 합성 2,087 = 4,347(48.0%), ROUGE-L 0.833을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/training-data-quality-gates": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "평가 94와 운영 71의 한 장면에서 라벨, 중복, 분할, 개인정보, 분포가 같은 2,400쌍의 줄어드는 건수로 이어지는 글이라 나누면 사례를 다시 세워야 한다. 자료의 출처와 건수는 ①, 합성은 ②, 파일 모양과 손실은 ④가 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 카파 0.67, 자카드 1/7과 3/9, 2,400에서 1,850과 1,457, 학습 길이 720과 운영 990을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/chat-format-and-loss-masking": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "답이 안 끝나는 한 증상에서 파일 한 줄, 템플릿 문자열, 토큰과 라벨, 손실 설정이 같은 가상 대화 한 건으로 이어져 나누면 사례를 다시 세워야 한다. 응답 손실의 원리는 지도 미세조정 글, 학습 설정은 학습을 돌린다 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 47토큰 중 손실 9칸, 220토큰 중 질문 160(73퍼센트), 1,450 − 1,024 = 426을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/finetuning-run-guide": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "랭크를 줄여도 넘치는 한 장면에서 메모리 견적, 설정, 스텝 수, 곡선 읽기까지 같은 가정 숫자로 이어져 나누면 사례를 다시 세워야 한다. 원리는 각 원리 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 24GiB 카드, 합계 11.6GiB와 33.1GiB, 1,200건 ÷ 16 × 3 = 225스텝, 어댑터 0.63GiB를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/finetune-evaluation-and-acceptance": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "평가셋 100건에서 3점 올랐다는 한 장면에서 기준, 기준선, 오차, 짝 비교, 두 문, 누출 막기까지 같은 가정 숫자로 이어져 나누면 사례를 다시 세워야 한다. 평가 일반론과 짝 비교 원리는 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 평가셋 200문항, 기준선 ③ 0.74와 ④ 0.78, 반폭 7.8·5.5·3.9·2.5, 20 대 12의 0.215와 24 대 8의 0.007, 겹침 4/6을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/encoder-classifier-finetuning": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한 과제(뉴스 제목 주제 분류)로 자료 점검, 후보 고르기, 학습 설정, 건수 곡선, 틀린 것 읽기, 이기는 조건까지 같은 숫자로 이어지는 글이라 나누면 사례를 다시 세워야 한다. 분류 머리 구조와 지표 정의는 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 56/448/3,500/45,678건, 스텝 200/224/657, 항상 사회 정확도 0.406·매크로 F1 0.083, 짝 196/1,540/1,344, 600 대 13.4토큰을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/embedding-finetuning-walkthrough": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한 과제(한국어 위키 검색)로 평가 고정, 분할, 질문 합성, 음성 예 캐기, 학습, 평가, 색인 재생성까지 같은 숫자로 이어지는 글이라 나누면 사례를 다시 세워야 한다. 손실식과 마진 거르기 원리는 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 학습 868/개발 213, 겹침 776편·107개·56질의, 1,973 → 1,410쌍, 32,835문단, 150,000 → 90,000쌍, 기울기 비 약 5,800배, 문턱 0.798, 1,407스텝, 4.57GB를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/grounded-qa-lora-walkthrough": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한 과제를 합격 기준에서 자료 깔때기, 파일 한 줄, 설정, 판정까지 같은 숫자로 이어 붙인 글이라 나누면 사례를 다시 세워야 한다. 각 절차의 원리는 앞 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 1,800→1,350→1,600→1,480→1,430→1,400→학습 1,300 검증 100, 시험 168+32, 246스텝, 격차 11.5점을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/late-order-ontology-walkthrough": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한 주문 라인의 지연을 결정에서 화면까지 끝까지 따라가야 키·표·손계산·행위가 한 사례로 이어진다. 나누면 같은 숫자를 여러 글에서 다시 세워야 해서 허브 한 편으로 둔다. 계열 비교와 행위 상세는 묶음의 다른 글이 소유한다.",
    sharedGate:
      "본문·그림·연습문제가 오늘 2027-01-05, SO-1042/2 약속 01-15와 PO-7731 입고 01-28, 출하 2일, 지연 15일, 마루씰 7일·18,500원, 40 × 3,500 = 140,000원을 data.ts와 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/ontology-design-from-decisions": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "결정 → 질문 → 개체 → 관계 → 이름 → 시험이 한 예제 위에서 이어져 나누면 같은 질문 다섯을 두 번 세워야 한다. 식별자·시간은 키가 흔들리는 사고에서 시작하는 별도 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 명사 14개 중 7개, SO-1042/2의 15일 지연, 마루씰 01-14 도착과 140,000원, 해오름부품 승인 시 240,000원을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/ontology-identifiers-time-history": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "재적재 때 편집이 사라지는 한 장면에서 키, 단위, 시간 두 축, 이력, 오늘에 기대는 값이 이어지므로 나누면 장면을 다시 세워야 한다. 병합 판정은 source-tables-to-objects-entity-resolution이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 행 번호 키로 2번이 SO-1042/1에 붙는 것, S-7242241384 대 S-49cd428c86, 1/12 결정·1/14 기록과 심사중·승인, 예정일 −3일과 +15일, 버전 객체 4,000개 대 객체 1,000개와 이력 3,000행, 마지막 발주일 1월 6일을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/source-tables-to-objects-entity-resolution": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "표 세 장의 키 불일치 하나를 정규화·차단·점수·문턱·관문까지 같은 숫자로 따라가므로 나누면 사례를 다시 세워야 한다. 문장에서 뽑은 mention의 해소는 knowledge-graph-construction이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 499,500 → 49,500쌍, 이름 +9.64·부품 +4.91·사전 −3.17 → 11.38 → 0.9996, 해오름부품 V-402 11.38 → 0.9996과 V-405 5.18 → 0.9732, 문턱 0.5·0.909·0.990, 발주 7745 1행 33%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/ontology-actions-writeback-permissions": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "행위 설계, 되쓰기 순서, 편집 병합, 권한, 승인, 대사가 대체 발주 지시 하나의 실패 경로 위에서 이어져 나누면 같은 사례를 반복해 세워야 한다. 스키마 변경과 키 변경은 별도 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 SO-1042/2의 140,000원, 한도 100,000원, 멱등 키 SO-1042/2|PO-7731|S-311, 약속 납기 01-15 → 편집 01-22, REQ-0001을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/field-project-twelve-weeks": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한 예제의 12주를 열 장면으로 잇는 글이라 장면을 나누면 숫자와 인물을 다시 세워야 한다. 직무 정의와 사건 모음은 같은 묶음의 앞 글이, 데이터 파악과 권한의 상세는 이웃 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 1,092/1,200=91.0%와 남은 108건, 72건(6%), 60건 중 22건 오류와 38/60=63.3%→43/60=71.7%, 승인율 9/29=31.0%→24/33=72.7%, SO-1042/2의 140,000원을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/tokenizer-adaptation-practice": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "600자 문서가 38%만 보이는 장면에서 세어 보기, 토큰 더하기, 새로 만들기, 바꾸면 깨지는 이유까지 한 가지 질문(내 토크나이저를 손볼까)에 이어져 나누면 사례를 다시 세워야 한다. 토크나이저 원리는 tokenizer 글이, 후보의 토큰 수 표는 base-model-selection이 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 138자 세 문장의 312/110/75토큰, 600자 문서의 1,356토큰과 38%, 표 151,936줄과 여유 267줄, 토큰 500개의 4,096,000 매개변수, 가상 말뭉치의 204·495를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/model-and-data-licensing": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "모델은 허용형인데 자료와 출력에서 걸린 한 장면에서 출력으로 학습한 모델의 조건, 자료 꼬리표, 서비스 약관, 개인정보, 카드 칸까지 이용 조건이 붙는 곳 셋을 따라가는 한 흐름이라 나누면 사례를 다시 세워야 한다. 모델 라이선스의 세 행동 읽기는 base-model-selection이, 약관 질문 셋은 합성 자료 글이 이미 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 다섯 라이선스의 조항 번호, 여섯 데이터셋 꼬리표와 NC·ND 둘, 세 약관의 조항 위치(3.3(e), 17절, D.4(a), Use Restrictions)를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/korean-text-preprocessing": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "눈으로 같은 두 파일 이름이 다르다는 한 장면에서 NFC, NFKC, 공유 함수, 언어 판별, 형태소 분석, 문서 정리가 같은 가상 문장과 같은 출력으로 이어져 나누면 사례를 다시 세워야 한다. 정규형의 정의와 중복 판정, 파서 선택은 기존 글이 소유하므로 가리키기만 한다.",
    sharedGate:
      "본문·장면·연습문제가 글자 한 3바이트 대 9바이트, 근저당권설정등기를 말소하였다 43 대 112바이트와 39 대 111토큰, Qwen 11 대 11, 한글 비율 0.91을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/adapter-export-and-serving": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "학습 직후 점수와 서빙 점수가 다른 한 장면에서 병합, 변환, 적재, 재평가, 되돌리기가 같은 어댑터와 같은 200문항 시험으로 이어져 나누면 사례를 다시 세워야 한다. 병합 동치와 어댑터 여러 개의 내부, GGUF 내부, 합격 기준은 기존 글이 소유하므로 가리키기만 한다.",
    sharedGate:
      "본문·장면·연습문제가 어댑터 13,631,488개(약 26MiB), 병합 W′x=[4, −0.5], 156·155·149문항과 합격선 150문항, 짝 비교 0.180을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/forward-deployed-engineering-role": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "직무의 정의, 이웃과 가르는 질문, 환류와 비판이 하나의 요구서 일화에서 이어져 나누면 같은 일화를 다시 세워야 한다. 사건 모음은 다음 글(현장 사례집)이, 일정은 12주 글이 소유한다.",
    sharedGate:
      "본문·그림·연습문제가 SO-1042 두 번째 줄 15일 지연, 마루씰 도착 1월 14일과 추가 비용 140,000원, 53.3배·8.29배·약 6.4배, 17명 중 4·9·4명을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/forward-deployed-field-cases": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "은행 시험 한 시간에서 시작해 장면들이 출처 성격과 함께 이어져 있어 나누면 읽는 법(출처 라벨)을 반복해야 한다. 직무 정의는 앞 글이, 주 단위 일정은 12주 글이 소유한다.",
    sharedGate:
      "본문·그림·연습문제가 230만 × 5MB ≈ 11.5TB(14TB와 불일치), 33% → 95%(62%p, 약 2.9배), 63.3% → 78.3%, 17명 중 4명을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/llm-efficiency-map": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "줄어드는 세 숫자, 이득의 네 곳, 한 줄 장부, 주장 거르기가 모두 '이 수단이 무엇을 줄이는가'라는 하나의 질문에서 이어지는 지도 글이라 나누지 않는다. 수단 하나하나의 동작은 링크한 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 140GB·6GB·140,000GB·24,000GB·약 5.8배·약 23,333토큰, 성공률 보정 약 4.5배를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/on-device-llm-constraints": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "읽기 대역폭 상한, NPU의 엇갈린 측정, 열과 전력, 공급자 속도 표기의 조건이 모두 같은 질문(폰에서 모델이 왜 기대만큼 안 나오나)과 같은 숫자 0.84GB·60GB/s에서 이어져 나누면 상한식을 다시 세워야 한다. 서버 쪽 식과 소형 모델 구조는 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 0.84GB, 71·47·38토큰/초, 실측 23.0과 49%, 메모리 비 1.82와 속도 비 1.75, 연산 몫 0.31, 에너지 0.259J와 0.29J 미만, 8.4GB·36%·58%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/total-vs-active-parameters": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "총량을 키우되 활성량을 묶는 세 길(전문가 풀, 가속기 밖 표, 입력·출력 비대칭)이 모두 같은 두 장부(메모리와 토큰당 계산)와 같은 설정 숫자에서 이어져 나누면 장부를 다시 세워야 한다. 라우터·부하 균형·통신·해시 임베딩 방식은 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 6,291,456과 402,653,184와 50,331,648, 44,040,192와 656,463,101,952, 670.9B와 36.5B와 13.5B, 4,096바이트와 17,694,720바이트와 4,320배, 8.16×10¹⁴와 1.616×10¹⁵와 50.5%, 64%를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/looped-depth-and-recursive-models": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "구조, 장부, 바퀴 선택, 퍼즐 모델 검증이 한 질문(같은 층을 다시 지나가면 무엇이 달라지나)에서 같은 숫자로 이어져 나누면 장부를 두 번 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 78층 저장 대 106번 통과, 0.736과 1.359, 134와 162, 41·32·2퍼센트를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/matrix-orthogonal-optimizers": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "직교화의 뜻, 한 걸음 계산, 쓰는 조정, 이득 논쟁이 한 질문(AdamW를 바꾸면 얼마나 얻나)에서 같은 작은 행렬과 같은 조건으로 이어져 나누면 논쟁의 근거가 계산과 떨어진다.",
    sharedGate:
      "본문·장면·연습문제가 특잇값 3.351과 0.149, 부호 행렬 2와 0, 0.80과 0.70, 0.2 × √max, 2.0퍼센트, 1.52배→1.03배(Muon 안의 비교)를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/capability-price-and-benchmark-saturation": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "같은 점수의 값이 무엇의 값인지와 그 점수를 믿을 수 있는지가 한 질문(가격 추세를 예산에 써도 되나)으로 이어져 나누면 같은 사례를 다시 세워야 한다. 평가의 일반 기준과 과제당 비용 식은 각각 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 12.7배·9.5배·32배, 로그 0.07과 0.51(6.8퍼센트와 약 40퍼센트), 0.034와 0.0128달러(2.66배), 71.4·72.2·66.2, 138·82문항·16.4퍼센트·83.6, 9,320·6,000·787달러를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/sub-4bit-quantization": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "들어가는 바이트, 같은 행의 격자 오차, 재학습의 이동량, 삼진 내적, 속도 하한이 한 질문(4비트 아래로 내려가면 무엇을 얻고 무엇을 잃나)에서 같은 27B 모델과 같은 네 값 행으로 이어져 나누면 사례를 다시 세워야 한다. 4비트 형식과 학습 절차는 다른 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 2.125비트·7.17GB·5.35GB·5.40GB, 오차 0.00015·0.0074(약 49배)·0.0343(약 228배), 정수 합 7과 출력 0.875, 3B 점수 65.4·64.5·63.2·61.9와 1B 61.0 대 600M 59.2, 6.5배·2.2배·12.4배, 76ms와 36ms, 점수 손실 3.5·1.4·0.7을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/ontology-four-traditions": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "같은 주문 라인 하나를 네 방식으로 적어 비교하는 한 흐름이라 나누면 비교의 기준 라인을 다시 세워야 한다. 편집 병합과 되쓰기는 행위 글이, 추론과 검증은 별도 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 트리플 4개와 6개가 합쳐 8개, 약속 납기 둘과 SHACL 위반, PO-7791에서 PO-7790 한 칸과 PO-7731 두 칸, 쪼갠 할당의 80 대 40, 수량 40·약속 1월 15일을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/owl-inference-shacl-validation-sparql": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "같은 필수 규칙을 두 표준에 적어 돌리는 한 실험에서 domain, 열린 세계, SHACL 보고서, SPARQL의 역할, 추론 앞뒤 검사가 모두 같은 데이터(SO-1099_1, PO-7731)로 이어져 나누면 사례를 다시 세워야 한다. 스키마 변경은 다음 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 SO-1099_1의 OWL 통과와 SHACL 위반 한 건, PO-7731의 추론 전 통과와 추론 후 위반, 합치기 전 ['o2']와 합친 뒤 ['o1', 'o2'], 할당 합 50과 트리플 4개 대 6개를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/ontology-schema-evolution-and-failures": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "리드타임이 영업일로 바뀌는 한 변경에서 세 종류 구분, 저장소별 반응, 안전장치 범위, 회귀 시험, 백필 순서가 같은 데이터로 이어지고, 열두 가지 실패는 그 변경 비용을 낮추는 설계의 연장이라 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·장면·연습문제가 리드타임 7일의 영업일 해석(01-14 입고, 01-16 도착, 140,000원), 옛 이름 질의의 []·Binder 오류·no such column, 구간 단가 두 행(140,000원·100,000원), 필수 검사 위반 3건, 회귀 시험 [1] 모두 PASS·[2] Q4 FAIL·[3] 모두 PASS를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/ontology-as-agent-tools": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "자유 SQL의 실패, 도구 셋, 권한 부분집합, 제안만 여는 구성, 평가 묶음이 Q3 한 질문의 호출 기록 위에서 이어져 나누면 같은 사례를 다시 세워야 한다. 도구 정의·MCP 규약·승인 원리는 3권 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 SO-1042/2 15일 지연, Q3 후보 S-311(7일, 18,500원)과 S-203(20일, 15,000원), S-402 심사 중, 140,000원, 한도 100,000원을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/field-data-discovery-and-access": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "같은 두 추출 파일을 낟알에서 믿을 열 판정까지 한 숫자 묶음으로 이어 가고, 접근·보안은 같은 요청서의 열 목록으로 이어지므로 나누면 표를 다시 세워야 한다. 정규화 규칙과 12주 일정은 이웃 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 1,500행·번호 1,476(24개 겹침), 1,407/1,500=93.8%와 977/1,990=49.1%, eta 9999-12-31 83행(5.5%)·라인 78개, 갱신 흔적 53/1,500=3.5%(상태 변경 24), 다섯 건 4/5 일치를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-site-tier-telecom-entry": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "터를 거르는 순서 하나에서 등급 계산과 통신 인입이 모두 나오고, 같은 UPS 1,000kW와 경로 99.9% 숫자를 반복해 쓰는 글이라 나누면 사례를 두 번 세워야 한다. 전기 심사는 전력계통영향평가 글이, 센터를 빌릴 때의 질문은 실사 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 전기 요청 T − 36개월과 착공 T − 27개월의 9개월, UPS 4·5·8·10대와 125·200·250%, 경로 99.9%의 연 525.6분과 약 0.53분, 육양국 부산 6·거제 1·태안 1을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-water-use-cooling": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "냉각탑이 물을 쓰는 길을 세고 농축 배수와 WUE로 줄인 뒤 같은 숫자로 건식·수냉 설계를 견주는 글이라 나누면 열 1MW 계산을 두 번 세워야 한다. 냉각 운영은 운영 글이, 두 물길 구조는 수냉 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 열 1MW 한 시간 1,488L, 농축 배수 3에서 보충수 2,232L와 6에서 1,786L, IT 10MW 홀의 14,881L와 약 19,840L를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-rack-hvdc-power": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-26",
    rationale:
      "랙 전력이 커질 때 전기를 랙으로 나르는 방식이 왜 바뀌는지를 전류와 발열 계산, 한계 주장, 옆 랙, 랙 안 평활, 주장의 조건 확인으로 한 질문 안에서 잇는 글이라 나누면 1MW와 50V·800V 숫자를 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 1MW, 20,000A, 2,500A, 1,250A, 40kW와 156W와 256분의 1, 4,173과 2,500, 65 × 72 = 4,680J을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-korea-siting-permits-opposition": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "허가받은 건물이 왜 동네에서 막히고 어떻게 풀리는가라는 질문 하나를 권한의 구조, 전자파 숫자, 열·소음·선로, 사례, 소형 센터, 지방 분산 순으로 따라가는 글이다. 같은 사례와 같은 숫자를 계속 쓰므로 나누면 사례를 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 833mG, 13.82mG·5.90mG, 1.7%·0.7%, (가정) 3mG의 4.6배, 4.98MW의 49.8%, 601÷732=82.1%, 김포 2024-05·07·10-21, 고양 2024-06-12·08-28·10-30을 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-korea-power-price-ppa-selfgen": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "한국에서 센터 전기를 어디서 얼마에 사는가라는 질문 하나를 연 전기료, 인상 누계, 지역요금제, 직접 PPA, 직접 구매, 자가 발전과 특구, 쟁점, 수요 전망 순으로 따라가는 글이다. 같은 40MW 센터를 계속 쓰므로 나누면 환산을 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 280.32GWh, 153.2원, 532억·190원, 71.0원·82.5원, 199억·231억, 16.4원·17.4원·46억(23%), 태양광 52.56GWh·18.75%·213MW·181MW, 3만kVA, 구역전기 35MW, 자가용 30%, 20.8GW·10.8GW·14.2GW를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-korea-project-status-2026": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-26",
    rationale:
      "2026년 12월 기준 사업 사례를 장면(누가, 어디서, 무엇이 막혔고, 어떤 결정이었고, 돈이 얼마였나)으로 따라가는 한 글이다. 빨리 낡는 현황이라 기준일을 밝히고 책 목차에서는 사례로 접으며, 규칙과 계산은 앞선 글에 두고 이 글은 사례의 날짜·숫자 읽기만 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 100MW→165MW(1.65배), 건물 2.675조+GPU 2.204조=4.879조·약 10조, 100÷2,400=약 4.2%, 71억·162억·500억 원/MW, 기준일 2026-12-25를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-overseas-grid-rules": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-26",
    rationale:
      "대형 부하를 계통에 붙이는 규칙을 다섯 곳의 공개 문서로 놓고 한국의 심사와 견주는 한 글이다. 나라별로 쪼개면 같은 네 축의 비교가 사라지고, 한국 규칙은 앞선 글에 있으므로 이 글은 해외 규칙의 모양과 비교 방법만 소유한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 텍사스 75MW·10만 달러·120+60=180일, FERC 서비스 세 가지·상계 50MW(80→30MW), 아일랜드 1·10MVA·80%·6년(30÷0.5=60MVA, 160,000MWh), 싱가포르 300MW·PUE 1.3·WUE 2.0, 기준일 2026-12-25를 같은 값으로 쓰는지로 판정한다.",
  },
  "gpu/dc-construction-commissioning": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-26",
    rationale:
      "건물보다 장비가 늦게 오는 장면에서 출발해 공사 다섯 칸, 가정한 달력, 시운전 다섯 단계, 건설비의 범위, 건물 시운전과 IT 인수의 경계를 한 질문(무엇이 가동일을 정하는가)으로 이어 가는 글이라 나누면 같은 달력을 다시 세워야 한다.",
    sharedGate:
      "본문·쇼츠·연습문제가 20 + 4 = 24, 28, 28 + 2 + 4 = 34, 0 + 24 + 2 + 4 = 30개월과 1달러/W = 100만 달러/MW, 14.5와 12.9 × 1.07을 같은 값으로 쓰는지로 판정한다.",
  },
  "cloud/optics-cabling-field-guide": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "앞 글의 광 모듈 한 절을 선 한 줄의 주문 순서(이름 읽기 → 손실 예산 → 선 종류 → 분기 → 호환 → 값의 축 → 콘솔)로 깊이 푸는 후속 편이다. 손실 예산의 숫자가 선 종류와 호환 판단에서 다시 쓰이므로 한 글로 둔다.",
    sharedGate:
      "본문·장면·연습문제가 DR4 허용 손실 3 dB와 남는 값 0.88 dB, 경로 4.2m → 5m와 링크당 3W 대 24W, 64포트 → 128, 25G 40링크 → 100G 10포트, 배수 4~90을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/lora-variants-and-settings": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "배율, B의 학습률, 크기·방향 분해, 초기화는 모두 같은 질문(랭크를 바꾸거나 변형을 켤 때 무엇이 따라 바뀌나)에서 갈라져 한 글에서 같은 장난감 숫자로 이어 읽어야 한다. LoRA의 원리와 병합은 기존 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 배율 2·0.25·0.0625·1, 첫 스텝 변화량 0.037·0.020·0.012 대 0.149·0.159·0.190, 열 (3, 4)의 길이 5와 5.83, 65,536 + 4,096, 41,943,040 + 1,376,256, diag(3, 1) 분해를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/reranker-finetuning": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "자료 모양, 음성 예의 분포, 손실, 평가, 지연은 모두 후보 안에서만 순서를 바꾼다는 한 조건에서 갈라지고 같은 숫자로 이어 읽어야 한다. 깔때기 원리와 임베딩 쪽 음성 예 원리는 기존 글과 앞 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 후보 재현율 0.90 → 192개, 8,460줄·133스텝, 540,000줄·8,438스텝, 가중 BCE 1.566·2.156·3.722·26%·약 13배, 137토큰·6,850토큰·59ms를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/image-lora-dataset-and-captions": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "컵 사진 40장이 20장으로 줄고 캡션이 붙고 800스텝 학습 뒤 격자로 체크포인트를 고르는 한 사례라 나누면 장수를 다시 세워야 한다. 구조·메모리는 기존 글, 자료 출처와 장부는 앞 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 40 → 26 → 20장, 책상 14 → 8장(53.8% → 40%), 캡션 $0.00139·$0.417·150분, 문서 예제 장당 400번과 컵 장당 80번(800스텝), 격자 48장을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/response-distillation-practice": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "입력 5,700건이 호출 11,400번, 학습 파일 5,148건, 사람 정답 300건 채점으로 이어지는 한 사례라 나누면 건수를 다시 세워야 한다. 증류의 원리는 기존 글, 합성 자료와 약관 읽기는 앞 글이 소유한다.",
    sharedGate:
      "본문·장면·연습문제가 5,700 → 11,400호출 약 $29.2 → 4,845·855 → 4,748 + 400 = 5,148, 표본 135/150(90.0%, ±4.8%p), 279/300(93%)과 252/300(84%)의 9%p, $0.00256과 117,188건을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/jepa-predict-representations": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "표현 맞히기의 이유, 네 상자, 가리는 설계, 사전학습에 행동이 없다는 경계가 하나의 읽기 흐름을 이룬다. 붕괴 방지 비교, 행동 조건 계획, 후속은 같은 묶음의 뒤 글이 맡으므로 이 글에 합치지 않는다.",
    sharedGate:
      "본문·장면·연습문제가 잎 한 점 0.5·0.25·0, 표현 거리 0.1·0.02, 칸 수 256·38.4~51.2, 영상 토큰 1,568·157을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/jepa-collapse-and-regularizers": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "붕괴 해의 숫자 표에서 시작해 네 방법과 이론의 범위로 이어지는 한 흐름이라 나누면 같은 표를 다시 세워야 한다. 가리고 맞히기 설계와 행동 조건 계획은 같은 묶음의 앞뒤 글이 맡는다.",
    sharedGate:
      "본문·장면·연습문제가 오차 0.04와 0, 손실 4.06과 49.5, 방향별 어긋남 0.0002·0.098·0.093·0.155, 교사 1.330과 173스텝을 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/jepa-action-conditioned-planning": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "표현 예측 사전학습 위에 행동 조건 예측기를 얹고 목표 사진까지 계획하는 한 모델의 학습·계획·결과·한계가 하나의 흐름을 이룬다. 사전학습과 붕괴 방지는 앞 두 글, 후속과 계획 범위 연구는 다음 글이 맡으므로 이 글을 나누거나 합치지 않는다.",
    sharedGate:
      "본문·장면·연습문제가 표본 800·되풀이 10·길이 1, 손실 1.0과 2.0, 16초 대 4분, 후보당 2밀리초 대 300밀리초를 같은 값으로 쓰는지로 판정한다.",
  },
  "ai/jepa-followups-and-open-questions": {
    action: "keep",
    status: "reviewed",
    reviewedAt: "2026-12-25",
    rationale:
      "후속 셋과 계획 범위 한계 연구, 보인 것과 못 본 것 장부가 하나의 읽기 순서를 이루는 JEPA 묶음의 마무리 글이다. 앞 세 글의 방법을 반복하지 않고 그 위의 비교와 열린 질문만 맡으므로 나누거나 합치지 않는다.",
    sharedGate:
      "본문·장면·연습문제가 집기 60%·70%·80%와 3초·14초, 범위 5~10스텝과 시연 33, 92%에서 41%, 맥락 손실 0.30·0.15·0.10·0.55를 같은 값으로 쓰는지로 판정한다.",
  },
  "elections/parties-and-interest-groups": KEEP_2026_12_27(
    "열두 후보를 세 정당으로 묶는 한 사례가 입장 수렴, 빠진 쟁점, 이익집단의 비용과 정보 통로로 이어지므로 나누면 무엇이 빠졌는지 대조할 수 없습니다.",
    "같은 후보 묶음과 면허 쟁점에서 묶기 전후에 남는 요구와 비용을 절마다 다시 확인합니다.",
  ),
  "governance/bureaucracy-and-implementation": KEEP_2026_12_27(
    "차량 1,000대 점검 결정 하나를 위임, 정보 차이, 성과 보상, 감시까지 따라가는 사슬이므로 나누면 현장 결과의 원인을 잇지 못합니다.",
    "같은 1,000대와 점검 시간 예산에서 보상 기준을 바꿨을 때 완료 건수와 정밀 조사가 어떻게 달라지는지 확인합니다.",
  ),
  "governance/international-anarchy": KEEP_2026_12_27(
    "같은 두 나라의 순찰선 선택을 안보 딜레마, 반복 게임의 문턱, 국제 제도와 국내 비준으로 넓히는 한 질문이므로 분리하면 협력 조건이 끊깁니다.",
    "같은 보수표와 δ에서 문턱을 직접 계산하고 관찰·대응·비준 조건을 바꿨을 때 결론이 달라지는지 확인합니다.",
  ),
};

/**
 * Review 당시 title·learning ownership·source closure의 digest입니다. 본문 구조나
 * 개념 소유권이 바뀌면 topology audit가 stale decision으로 되돌립니다.
 */
export const ARTICLE_TOPOLOGY_FINGERPRINTS: Readonly<Record<string, string>> = {
  "ai/code-mode-runtime-contracts": "32deb68bd18d5c21",
  "ai/evaluation-datasets-and-pipelines": "e6e2bf7dfb3c0b42",
  "ai/prompt-engineering": "2d34e08aa8648a05",
  "ai/agent-frameworks": "80dfe9eacb47f339",
  "ai/qwen-korean-reasoning-posttraining": "b9ed948e96294f07",
  "ai/llm-token-big-picture": "cb93d53a150f09f3",
  "business/b2b-contract-to-cash": "b90d22229d85f633",
  "business/corporate-governance-filings": "e5b3ba67be253b2c",
  "business/corporate-tax-calendar-credits": "715b7472c9a7eb71",
  "business/equity-round-dilution": "121034b3c8e01f5f",
  "business/government-rnd-consortium-vouchers": "6ea8a6936b32744b",
  "business/investment-terms-stock-options": "252462a195324d94",
  "business/policy-finance-runway": "a99e2276a48c77d7",
  "business/public-procurement-flow": "04e5e14f4839f769",
  "business/tips-program-flow": "43528e8a7dd9d175",
  "cloud/ai-security-operations": "80cd8cb00b89316d",
  "cloud/aiops-incident-automation": "64e36458a296b56d",
  "cloud/deploy-change-management": "51b82a1face34e4c",
  "cloud/devops-cicd-pipeline-operations": "ab8b7aeca93d54b8",
  "cloud/expiry-certs-secrets-backup": "bbe9ca857190a7d4",
  "cloud/iac-cloud-cost": "1c610ad7b55b47d4",
  "cloud/observability-oncall": "cec4445cc7aac8f2",
  "gpu/dc-cooling-operations": "15b365fa7fed8baf",
  "gpu/dc-incident-response": "49be6fe4dc1e1d90",
  "gpu/dc-power-usage-billing": "3fdc7423484073c6",
  "gpu/dc-rack-floor-practice": "1ddf1db4feedac53",
  "gpu/dc-power-intake-path": "65633a8a314ac765",
  "blockchain/reth-trie": "e3918377a7678a7f",
  "blockchain/reth-cli": "cf98bdce6fe8a0c9",
  "blockchain/prysm-validator-client": "d507e887d0d8c96d",
  "blockchain/prysm-sync-committee": "7491d438b3c42151",
  "blockchain/prysm-p2p-libp2p": "04dff8dd11ecdf98",
  "blockchain/prysm-gossipsub": "70c0aa84d6cda300",
  "blockchain/smr-theory": "0cce57ff8e8ce79e",
  "blockchain/pos-theory": "ce8c9b1317a17d0e",
  "ai/distributional-semantics": "8649351be0ff2201",
  "blockchain/erasure-coding": "74a10aab7d1352d0",
  "blockchain/cometbft-crypto": "b319bef372ce4dc5",
  "ai/lstm-timeseries": "15491dc1e3895ece",
  "ai/resnet": "3de62f50bffae28f",
  "ai/compression-pipeline": "990bf9e888eb0d37",
  "ai/seq2seq": "caefb65a2cb595a4",
  "ai/claw-tool-system": "5ad4420b713476b9",
  "ai/vision-transformer": "a833028e1928409b",
  "ai/feature-engineering": "3af130580bbce90d",
  "ai/grammar-constrained-generation": "21dd37ac135a21b7",
  "ai/cfg-pushdown-automata": "059043d03a73682f",
  "gpu/cuda-perf-analysis": "1c6f18477388a8d8",
  "ai/mixture-of-experts": "7459e3a7d0786592",
  "ai/motif-3-architecture": "1649251b2c144d9e",
  "ai/attention-theory": "e78c6057a89789f1",
  "markets/bond-pricing-and-yield-curve": "8b472878a0e8a878",
  "blockchain/cometbft-types": "165c90c7858627e2",
  "ai/serving-benchmark-methodology": "47ba8862fc098af8",
  "ai/inference-runtime-anatomy": "e95f49aba4c973d0",
  "gpu/warp-specialization-and-async-pipelines": "dfd03ebb48bc4166",
  "ai/vla-embodiment-gap": "b62ba54a07dc57df",
  "ai/in-context-lora": "74a8dba89451bdc5",
  "risk/risk-diversification-and-pricing": "e03d7dc0812fca9c",
  "money/money-as-a-claim": "bceaf0a5966b1182",
  "money/time-value-and-discounting": "1443cba1158d2bc8",
  "gpu/gpu-data-movement-optimization": "4d1b8809422d8e47",
  "ai/diffusion-models": "0c52a39fe715eccc",
  "gpu/warp-stall-reasons-and-issue-utilization": "52706f8169689e38",
  "gpu/megakernel-design-tradeoffs": "ad045d36df7e9177",
  "constitution/government-forms": "d9759fcd0d5af24d",
  "ai/parallelism-strategy-and-placement": "b6247a0cfe9c002e",
  "ai/llm-monitoring-observability-and-drift": "349e59316d03ee95",
  "ai/llm-dataset-engineering-and-cleaning": "ea80854b17a32cf6",
  "ai/yarn-rope-extension": "4fca4ee5388d2a93",
  "ai/agent-approval-and-sandbox": "651290447c26b1cb",
  "gpu/pcie-blackwell-moe-node-build": "61a80d954ae5950e",
  "ai/tensor-and-pipeline-parallel-inference": "f0af25ccc2dd1e1b",
  "ai/mla-kv-replication-and-decode-context-parallel": "962b39ed7aa2517f",
  "ai/agent-serving-slo-and-capacity": "447470f25000588d",
  "ai/vector-search-and-ann-indexes": "9337cca433326721",
  "ai/lexical-retrieval-bm25-inverted-index": "e649f292b0337693",
  "ai/image-training-stages": "72dd25c0895a69f9",
  "ai/domain-finetuning": "3b3cc49c97fac828",
  "ai/embedding-model-fine-tuning": "274e505baf3ba2e5",
  "ai/regularization-practice": "07f8c0c93e614175",
  "ai/dropout-regularization": "f9b81b714948878b",
  "ai/weight-decay": "0d96c3f20b1e6d6a",
  "ai/early-stopping": "7ffb0c4a47f34967",
  "ai/label-smoothing": "b7f010dd575c62f2",
  "cloud/linux-memory-page-cache-oom": "9b0f4f325237526d",
  "cloud/linux-tcp-time-wait-ports-backlog": "6eca6ab9a668991b",
  "cloud/linux-process-signals-pid1-fds": "3bf063c271e8e5eb",
  "cloud/linux-disk-full-inode-deleted-files": "e298436732cc750a",
  "cloud/linux-systemd-boot-change-incidents": "f0afe2b5061435bb",
  "cloud/kubernetes-concept-map": "524016e32326d368",
  "cloud/kubernetes-controllers-reconcile-deployment-job": "e4bc6c104e058b47",
  "cloud/kubernetes-pod-states-crashloop-probes-events": "7c4359879464402b",
  "cloud/kubernetes-pod-to-node-scheduler-kubelet-notready": "74847fe624a494a3",
  "cloud/kubernetes-pvc-pv-storageclass-csi": "25704f3978c25630",
  "cloud/kubernetes-requests-limits-allocatable-qos": "f58bf25399227ef7",
  "cloud/kubernetes-rollout-termination-pdb-drain-hpa": "f88b240b6055a8a0",
  "cloud/kubernetes-sre-slo-burn-rate-upgrades": "1193462c69fb74a6",
  "cloud/linux-containers-cgroup-namespace": "6cff6ae7e04448ec",
  "cloud/linux-kernel-process-syscall-scheduler": "4c0f922603f0a025",
  "cloud/linux-network-interface-route-netfilter-dns": "f3376360da58fdbd",
  "cloud/linux-observability-proc-psi-perf-ebpf": "435ecdca89dbc355",
  "cloud/linux-sre-metrics-slo-safe-change": "18f125b784ce6bf9",
  "cloud/linux-vfs-mount-page-cache-fsync": "d2b043a4109c581a",
  "cloud/linux-server-interview-incident-map": "dc0dddc3274e8b6a",
  "ai/laya-system1-decision-model": "48c700728a7d4ff3",
  "ai/neural-network": "d0dfa8b86d427c74",
  "ai/perceptron": "7f767561d5291e02",
  "ai/spiking-neural-networks": "188cf4714b63a91e",
  "ai/training-memory-budget": "703c5ff51bee17cc",
  "ai/inference-engine-design-axes": "c2e7e6522da1d1bf",
  "ai/kv-cache-quantization": "743edbef609acfe0",
  "ai/llama-cpp-local-inference": "d6a8bb2cfd641c7c",
  "ai/multi-adapter-serving": "d997b0a53326d860",
  "ai/multimodal-serving-pipeline": "52b1e9d6f76525aa",
  "ai/sglang-runtime-anatomy": "99b7237227768397",
  "ai/sliding-window-kv-and-attention-sinks": "1bed418c7933226d",
  "ai/ptq-calibration": "4c47df5d6562082b",
  "ai/structured-pruning": "154a22ebe1eddd3a",
  "ai/smoothquant-activation-smoothing": "1ace0c28c670ce2b",
  "ai/tensorrt-llm-kv-cache-and-kernels": "70d44f7095e9f005",
  "gpu/nvidia-nca-aiio-study-guide": "45353cf1e821655f",
  "cloud/aws-clf-c02-fast-study": "5e3963d045d69bed",
  "cloud/aws-developer-cloudops-paths": "12c05805d0e23589",
  "cloud/aws-saa-c03-fast-study": "699dc7abac9344b9",
  "cloud/azure-ai200-fast-study": "c8701baeb943ac95",
  "cloud/azure-architect-devops-paths": "ae72344abb6e54ed",
  "cloud/azure-az104-fast-study": "4cd58ac3b72c950b",
  "cloud/azure-az900-fast-study": "3d35f71630f39793",
  "cloud/cloud-certification-roadmap-2026": "ecc98f40f19729b4",
  "cloud/kubernetes-network-packet-path": "64b69bd3a8fcc863",
  "cloud/kubernetes-request-path-and-cka": "186fc48a39de7ded",
  "cloud/cloud-compute-selection": "c5265e37193cb43f",
  "cloud/cloud-foundations-responsibility-regions": "abfc1acbabd93b0f",
  "cloud/cloud-identity-access-hierarchy": "1065e114930b50c5",
  "cloud/cloud-networking-request-path": "ba31c521a0529bbe",
  "cloud/cloud-reliability-observability-iac": "6408c0425332e80f",
  "cloud/cloud-storage-database-selection": "5d6020420d891380",
  "philosophy-history/critical-theory-immanent-critique-ideology-and-emancipation": "7d6ab382c4bbe26d",
  "philosophy-history/existentialism-facticity-freedom-and-bad-faith": "5789022a59ed37eb",
  "philosophy-history/german-idealism-self-consciousness-recognition-and-history": "f7550d24f6e54f3b",
  "philosophy-history/hermeneutics-part-whole-prejudice-and-understanding": "eedc1de0214c6a16",
  "philosophy-history/logical-empiricism-observation-confirmation-and-theory-language": "badec5615869f42e",
  "philosophy-history/ordinary-language-use-context-and-speech-acts": "ed4f3f57d5111f17",
  "philosophy-history/early-modern-india-new-nyaya-analysis-and-language": "889677ef3bf8c69b",
  "philosophy-history/feminist-philosophy-standpoint-care-and-intersectionality": "36ddac94e1a2217c",
  "philosophy-history/indigenous-land-and-latin-american-liberation": "7dd0d8c1b246afc2",
  "philosophy-history/medieval-translation-reason-and-revelation": "bf8999a9cf3dab8b",
  "philosophy-history/modern-methods-pragmatism-analysis-and-phenomenology": "e2b3989523a058a4",
  "philosophy-history/song-ming-confucianism-pattern-heartmind-and-action": "600da462d2514729",
  "markets/cross-border-netting-enforceability-and-regulatory-recognition": "fb32c05eb3d8c3f3",
  "markets/eu-uk-cfd-appropriateness-leverage-and-negative-balance": "2fbe2879110e4255",
  "markets/japan-australia-retail-leverage-and-product-governance": "522437deaa04e746",
  "markets/korea-singapore-retail-derivatives-entry-and-knowledge-tests": "cb5c6649b124b663",
  "markets/otc-clearing-reporting-and-bilateral-risk-mitigation": "e18426cdd508ee7d",
  "markets/us-derivatives-regulatory-map-and-customer-segregation": "260de036493024c7",
  "ai/agent-extension-boundaries": "a231ee21c8664951",
  "ai/launch-overhead-and-cpu-gpu-synchronization": "f3e1e38970232fb7",
  "ai/inference-optimization-layers": "2839a6034c409441",
  "ai/knowledge-distillation": "51e926258406c8bd",
  "ai/on-policy-distillation": "365354d674bfbbeb",
  "ai/self-distillation": "5d5298e3a1814af7",
  "ai/sequence-distillation": "449807c63718e930",
  "ai/text-unicode-encoding": "e1773bfc5005ed3f",
  "ai/subword-static-embeddings": "387ae51510bce617",
  "ai/word2vec-negative-sampling": "b59399e41d7b7ff6",
  "ai/cuda-graph-capture": "8317448efaabdcc2",
  "ai/word2vec-prediction-objectives": "581f26d7dcb2813c",
  "crypto/binary-field-proving": "c54785ee5eae8071",
  "crypto/groth16": "9063e90905b760fa",
  "crypto/plonk": "9225018e03d1a9c4",
  "crypto/paillier-cryptosystem": "343ec6d06edeb251",
  "ai/attention-kernel-anatomy-and-backends": "387dbc50229748f8",
  "ai/word2vec": "37f3d6978c5a94b0",
  "crypto/poseidon-hash": "0f86d57ca9ff9163",
  "ai/fft": "ee5e4e126037b267",
  "crypto/hash-theory": "91e62ea9febb51a2",
  "ai/cross-entropy": "24e6efee6b64fa79",
  "ai/speculative-decoding-variants": "a10149e8cb4f7cf5",
  "crypto/crypto-primitives": "415c5ae5e10c96d4",
  "ai/math-probability-expectation-variance": "00042590dbdab929",
  "ai/math-random-variables-expectation": "494199c13eba6cec",
  "ai/math-variance-sampling": "179f9f1f08e14c0a",
  "banking/central-bank-and-policy-transmission": "12097d3a60658a63",
  "banking/payment-clearing-settlement": "7ae564f60e7a1ae4",
  "crypto/elliptic-curves": "a9466e70b824ce50",
  "crypto/pairing": "30eea9d7dbc223e2",
  "ai/math-numerical-precision-stability": "44e0eba56cbce438",
  "ai/prefix-caching-radix-attention": "e981e70ad3d3cfa5",
  "banking/bank-balance-sheet-and-deposit-creation": "380b65a639df46f5",
  "crypto/sparse-multiplication": "bda95f27f8227025",
  "ai/disaggregated-prefill-decode-serving": "f56e409f8d86f6cc",
  "ai/inference-cost-and-capacity-planning": "5e5d48eacefe5a49",
  "ai/math-complex-numbers-oscillations": "e28a3f4c0ce3737f",
  "ai/math-differential-equations-numerical-solvers": "111e447aae7393dc",
  "ai/prefill-decode-phase-dynamics": "d76b9216880ba163",
  "crypto/extension-field-theory": "8008e5b7c4882a57",
  "crypto/extension-fields": "d13a534738d44e88",
  "crypto/frobenius-optimization": "b9cc6844835d98e3",
  "gpu/cuda-sync-streams": "5b78412b15f84a5e",
  "ai/kv-cache-fundamentals": "49a391ee800a71bf",
  "ai/math-exponents-logarithms": "b0745b2998e33aa6",
  "ai/math-high-dimensional-geometry": "24221e3731bee314",
  "ai/math-matrices-svd": "12e64da46d1929bb",
  "ai/serving-memory-admission-and-preemption": "308693abd24afe96",
  "crypto/fft": "999e02ef65ed0392",
  "crypto/field-arithmetic": "a05e0de11caad929",
  "crypto/karatsuba": "7986483cb134f409",
  "gpu/cuda-compilation-and-isa-analysis": "8183226709a3b192",
  "gpu/cuda-shared-memory": "01aab5538a54138c",
  "gpu/sm-warp-scheduling-and-issue": "340522e7c8448dd1",
  "ai/continuous-batching-step-anatomy": "2856ff6dc9176ca2",
  "ai/math-vectors-inner-products": "d7f29fabf2155ad0",
  "ai/serving-latency-metrics-and-slo": "a2f87d514945a02a",
  "crypto/finite-field-theory": "bd06db513492c85b",
  "crypto/lagrange": "499322049809839f",
  "crypto/reed-solomon": "54b4a77eb7332840",
  "gpu/cuda-thread-hierarchy": "e9c8b6e4edda0954",
  "ai/hyperparameter-tuning": "125f62874f8e7e4d",
  "ai/learning-curve-tracking": "7db3c52d07e577c8",
  "ai/math-gradient-descent-convergence": "2afc74e3d07b2192",
  "ai/math-optimization-convexity": "24012b6773435045",
  "ai/multi-fidelity-pruning": "84fe9e0887976ece",
  "ai/multi-objective-hpo": "ccbce7d34e2310e0",
  "ai/search-space-design": "166db98d361b2ad8",
  "crypto/crt": "21b9a9213aaa305e",
  "crypto/csprng": "ac46ca0d26910dbd",
  "crypto/shamir-secret-sharing": "2eb0017853f7ede5",
  "ai/adaptive-hyperparameter-search": "0871cd6edbaf1ea2",
  "ai/competition-submission-control": "363601c9767b5b0f",
  "ai/competition-workflow": "a1128b4a76b85edf",
  "ai/cross-validation": "0b747accf56d16af",
  "ai/experiment-tracking": "c3a58d69e3ffae4c",
  "ai/model-artifact-registry": "64f6a7e2cfdb0df9",
  "ai/reproducible-ml-execution": "30c4d9a0ddee6327",
  "ai/fold-local-validation": "ffb089c1659e635b",
  "ai/grouped-validation": "9e1e70b9b769310b",
  "ai/math-functions-derivatives-gradients": "ca37ca86fc2d8e19",
  "ai/math-gradients-jacobians": "7cb58f42de85f1f2",
  "ai/math-optimization-objectives": "dd19d1a59fff9a95",
  "ai/oof-risk-estimation": "2d9bf930c3d2b71a",
  "ai/validation-feedback-audit": "2025bb3ac3c5f1e1",
  "ai/walk-forward-validation": "d87118344fe04837",
  "crypto/diffie-hellman": "d87bac9bdea16e41",
  "crypto/elgamal": "cc5ca4baf61668ad",
  "ai/competition-baseline": "0e44fc179b4fab65",
  "ai/harness-failure-ablation": "5aad1445549dac97",
  "ai/math-functions-composition": "f29d9b583e3c0b69",
  "ai/model-selection-bias": "83303f8a4d102940",
  "ai/paired-experiment-design": "1fbc13f5c9eae761",
  "blockchain/aa-fundamentals": "32c379b6162e64ab",
  "blockchain/eip4844-blob-fee": "26140813782b24a4",
  "ai/agent-changelog-evidence": "37461a101ce8716d",
  "ai/architecture-decision-records": "951279c170910a87",
  "ai/engineering-lessons-ledger": "ae5bdabbe5ae2529",
  "ai/backprop-optimization": "ea01f59f0278b577",
  "ai/reverse-mode-autodiff": "701c64bd2c37ad7e",
  "blockchain/aave-v3": "0ce176346a07a948",
  "blockchain/uniswap-v2": "6caa72df62555e4c",
  "ai/activation-functions": "4c7c03ab7af3bc9d",
  "ai/adam-optimizer": "ac412ef68efbdda3",
  "ai/gated-activations": "91f6df1efb02058e",
  "ai/momentum-optimizer": "d97d269af49f561c",
  "ai/optimizers": "9003166fc363c4b2",
  "ai/rectifier-activations": "5556208926808e24",
  "ai/vllm-serving": "6f16a1263e321b35",
  "blockchain/rollup-fundamentals": "d6d9c10bd3446a2a",
  "blockchain/stablecoin-overview": "03c8db3380ab87c0",
  "semiconductors/bands-and-doping": "9430ea78958ec507",
  "ai/agent-failure-modes-and-recovery": "1699de1a38d4bce7",
  "ai/context-instruction-boundaries": "40b8cf038dda184b",
  "ai/llm-harness": "772f72d37f0bfc24",
  "ai/tool-calling-lifecycle-and-costs": "1e555f7d5ff49540",
  "blockchain/bft-theory": "d1852fd36088cafb",
  "blockchain/consensus-mechanisms": "29c853703bee3109",
  "blockchain/node-architecture": "5aa3110ba0a711cb",
  "ai/agent-control-boundaries": "6f192a55918a0152",
  "ai/agent-delegation-contracts": "34efcf5235853dcc",
  "ai/agent-loop-foundations": "240955dfd418bbdd",
  "ai/agent-plan-replanning": "66a664bb3ba8e050",
  "ai/agent-run-contract": "16139185f8acc579",
  "ai/agent-verification": "795d58352acd80bd",
  "ai/deep-learning-overview": "6aec506904474413",
  "ai/softmax": "f45820fe2f26fbdf",
  "ai/supervised-learning-loop": "2e157fd64c2e0a10",
  "ai/train-validation-test": "3b2f46ca696e049b",
  "blockchain/crypto-theory": "fdc2d47a72dcdff4",
  "blockchain/evm-fundamentals": "e948f2dd4c765526",
  "crypto/discrete-log": "9e57abe2abb87a37",
  "institutions/public-budget-and-taxes": "f057ae0657e01afb",
  "institutions/media-attention-and-public-belief": "a8db6a4a4243c20e",
  "institutions/education-skills-and-signals": "2d7c553371d3a556",
  "infrastructure/water-utility-and-tariffs": "8f522d582607caea",
  "infrastructure/transport-access-and-land-value": "79fb2232a3149902",
  "infrastructure/housing-land-and-supply": "9cb13385fac1eb29",
  "infrastructure/food-chain-and-prices": "5ad89d6ecced5937",
  "infrastructure/electricity-grid-and-power": "5b9be939058fd58d",
  "infrastructure/climate-risk-and-exposure": "cb8e6bc9f01d73f0",
  "business/business-model-cashflow": "376315805a2ba3d0",
  "business/franchise-incentives": "53ea42903ba15aa6",
  "business/shop-fitout-and-opening": "21a0df05c31201c0",
  "business/shop-site-selection": "9be75fd22c3c23e5",
  "business/shop-unit-economics": "3effe649835e32e6",
  "business/supply-chain-bargaining": "81c834049a2c2ea5",
  "institutions/healthcare-payment-systems": "d183056646d3796a",
  "institutions/how-to-read-a-country": "229cc31657351a1d",
  "institutions/insurance-risk-pooling": "1681897b484fcdbe",
  "macro/global-capital-and-policy": "f30f824cd37dd4ef",
  "macro/narratives-and-market-regimes": "cfa1188dd2c8df5a",
  "markets/forwards-and-futures": "693118521bd17f10",
  "markets/funds-etfs-and-etns": "7c876b9644933873",
  "markets/options-and-asymmetric-payoffs": "8496a8b7ba914b27",
  "markets/swaps-and-credit-risk": "54f8c5361e6a8e27",
  "property/commercial-lease-and-rent": "7f8082d915544a1d",
  "property/land-development-residual": "4aede54e2de1eaf9",
  "property/shop-closure-and-restoration": "2affc3f9844c086e",
  "property/shop-transfer-and-goodwill": "d240aad064e785e2",
  "risk/margin-collateral-and-leverage": "c0dd5ad58657788a",
  "macro/what-ricardo-assumed": "560065204b7c4a3c",
  "macro/who-counts-as-unemployed": "b6b5e0c895e36049",
  "macro/what-the-price-level-hides": "2e7c2cd757d3392a",
  "macro/why-per-head-stalls": "a6afdaa6103a0e4c",
  "labor/measuring-the-spread": "36a1ff81c042a4a7",
  "labor/wage-floor-natural-experiment": "502cfc7bf82f5d25",
  "embedded/firmware-update-and-recovery": "5e1a94f3a503feb2",
  "embedded/scheduling-and-real-time": "189106b197729d00",
  "embedded/serial-buses-and-tradeoffs": "4e97adfc9344982b",
  "embedded/timers-and-sampling": "34520fd996c54982",
  "embedded/interrupts-and-latency-budget": "ab512f2d87cb29b9",
  "embedded/mcu-memory-map-and-registers": "82c7b5e483fde810",
  "semiconductors/yield-defect-and-packaging": "a3ddea362ad738b9",
  "semiconductors/interconnect-and-rc-delay": "3cf4537dfd21f31c",
  "semiconductors/doping-and-thermal-budget": "280b7ad3a94ea381",
  "semiconductors/lithography-and-resolution": "e4cb9707800a6bfc",
  "semiconductors/wafer-and-planar-process": "7bd6de835c5bd460",
  "circuits/feedback-gain-and-stability": "c245f228b808d883",
  "circuits/frequency-shaping-and-bode": "e1ede7e552b1dc7c",
  "circuits/steady-state-and-impedance": "f3e28338638e4d85",
  "circuits/storage-elements-and-transients": "84fb0a41c22c5168",
  "circuits/resistance-and-power-dissipation": "0b7792d31bd0f46d",
  "devices/switching-energy-and-leakage": "8c5543fab757e9af",
  "devices/mosfet-regions-and-transfer": "1daf225e6dc3281d",
  "devices/mos-capacitor-and-inversion": "639e4e7d89651a9e",
  "devices/pn-junction-and-rectification": "4da1fe4f216890e3",
  "ai/negative-result-3d-face-control": "f8fb725aaea47e14",
  "ai/generative-identity-diversity": "068f5d28b5586e38",
  "ai/reference-identity-pose-separation": "a536921e052ea119",
  "ai/roi-resolution-identity-budget": "149d5f6bdf9219e2",
  "ai/removal-is-not-inpainting": "725fc63f5a6ad7b0",
  "ai/masked-edit-verb-routing": "f59591e4e88f11ac",
  "ai/generative-measurement-controls": "827218bcdbf96a89",
  "ai/claw-bash": "e35717eb0fba464d",
  "ai/claw-cli": "4c849246e28f36ae",
  "ai/claw-compaction": "be7c69d1e6aea583",
  "ai/claw-overview": "7b8b8e13b9c4ab54",
  "ai/claw-permissions": "8bff39eef3d8d0f2",
  "ai/claw-session": "517e8cf9fe06e5da",
  "ai/claw-worker-boot": "a824e51d2b62a0e7",
  "ai/llm-serving-ops": "51c8a74efe494e8a",
  "ai/multiview-fusion": "ebed6af40e066afb",
  "ai/deepfake-detection": "d261011ad815332d",
  "ai/deepfake-preprocessing-lineage": "56f6184c91f7bebc",
  "ai/deepfake-frequency-evidence": "97ff37b9443a2ab1",
  "ai/deepfake-video-decisions": "38c8f663eac34856",
  "ai/deepfake-dataset-governance": "4fb12ce882d0f8e2",
  "ai/open-r1": "b26d0a263e690e77",
  "ai/openclaw-assistant": "e4fbc5624d133b9b",
  "ai/qwen-korean-consistency": "21ece07eb9321d09",
  "ai/dinov3-self-supervised-backbone": "e2e81e9b8272c519",
  "ai/image-embedding-pipeline": "98fab6601149977d",
  "gpu/datacenter-site-readiness": "5759003b71b14287",
  "gpu/server-cpu-lineup-comparison": "bac57222235074b8",
  "gpu/ai-accelerator-vendor-comparison": "ec665023081db283",
  "ai/multi-component-finetuning-vram": "8ab9a1f115cae5d1",
  "ai/vision-backbone-selection": "82509e283f43a2b4",
  "ai/image-text-contrastive-pretraining": "add80462913819c4",
  "ai/sam3-promptable-concept-segmentation": "2de2f73f2512cfc5",
  "ai/qwen38-flash-next-architecture": "cbe6a1a127f5f4d7",
  "gpu/consumer-gpu-moe-communication-gap": "b0ab79a26f512e22",
  "gpu/hw-gpu-comparison": "647081cc17c01f91",
  "gpu/b300-switchless-network": "30d4090dacfe4919",
  "gpu/gpu-collective-network": "6c74fa27fe02259f",
  "gpu/gpu-interconnects": "2fe55d76094ce328",
  "gpu/hw-memory": "16a1b8aeba48e43d",
  "gpu/hw-network": "d7862304322401bb",
  "gpu/hw-nvme-storage": "1f4f95d839608464",
  "gpu/hw-power-cooling": "41058367a14e6805",
  "gpu/hw-server-vs-desktop": "8aaa48d2e193319e",
  "gpu/hw-storage-comparison": "7ab085ee6cae6b47",
  "gpu/rdma-roce": "cad36ee099bd3900",
  "ai/rag-pipeline": "b5343aff7711af12",
  "ai/smoothie-qwen-weight-editing": "c9b4909395f2c4df",
  "ai/sequence-modeling-tabular": "90cc7681fd400285",
  "ai/retrieval-embedding-distillation-pipeline": "13961c3d062e43f6",
  "ai/moe-decode-kernel-roofline": "0e87b8ea96a41be0",
  "ai/skills-anatomy": "ca8c62f048341815",
  "ai/time-features": "aa8f286418ba10d2",
  "ai/tabular-deep-learning": "55066f1ea0b377e5",
  "ai/training-pipeline": "7baa72927ed38511",
  "ai/transfer-learning-practice": "44cf7cea62e0f16c",
  "ai/cosine-restart-scheduling": "49fe12b15958daa1",
  "ai/lr-decay-policies": "667fd10e2ae7d5c6",
  "ai/lr-scheduling": "d7fd4f460499d16a",
  "ai/one-cycle-scheduling": "79d1099c4af60a46",
  "ai/warmup-scheduling": "3a2d41e98249e658",
  "ai/transformer-architecture": "0438ec2e477ff879",
  "ai/tokenizer": "e13a3aa92d52ae1b",
  "ai/vae": "fbb371a705ee802c",
  "ai/vllm-paged-attention": "860ff550a249df63",
  "ai/vllm-spec-decode": "be5dc98899b5de29",
  "ai/vllm-scheduler": "a375a79249675a7c",
  "ai/retrieval-ranking-funnel": "2963fedddaee188d",
  "ai/query-transformation-and-adaptive-retrieval": "5572eb498efc004c",
  "ai/rag-context-assembly-and-evaluation": "c9f3d3ab330d5cce",
  "ai/knowledge-graph-construction": "b8a257ee2bef4f39",
  "ai/graphrag-community-and-multihop-search": "e064502ecfda23d2",
  "ai/model-vram-budgeting": "738f35c09160140f",
  "ai/xml-prompting": "d782de6c04934ec7",
  "blockchain/cometbft-abci": "c6636011f3386a57",
  "blockchain/cometbft": "f36d527239f1b268",
  "blockchain/cometbft-consensus": "60497c89ef214cd3",
  "blockchain/da-theory": "dd45804466d93b39",
  "blockchain/da-validation": "33ce13130f29cd88",
  "blockchain/railgun": "52abdced0cd4eac9",
  "blockchain/railgun-validation": "b83953347b193337",
  "blockchain/helios": "7ecb70c0296ab6aa",
  "blockchain/helios-bootstrap": "b52ce8e1c859c318",
  "blockchain/helios-execution": "9eb8fa2554719b9f",
  "blockchain/helios-types": "e5420dfb903a3453",
  "blockchain/helios-config": "2b2439f7561a685e",
  "blockchain/kohaku-provider": "c618f95fbc9f807c",
  "blockchain/kohaku-provider-validation": "804e54d011802203",
  "blockchain/webcat-frontend-integrity": "59719df63bc576ee",
  "blockchain/prysm-ssz": "fb2095951db0cb9f",
  "blockchain/prysm-bls": "7717d1a8a89962c8",
  "blockchain/prysm-beacon-state": "59e49119e944687c",
  "blockchain/prysm-slot-processing": "3accfdfbf414240a",
  "blockchain/prysm-attestation": "84b419ad868cde0d",
  "blockchain/prysm-beacon-db": "49f0f690b32a63ce",
  "blockchain/prysm-state-cache": "c167a15161adb80b",
  "blockchain/prysm-beacon-api": "0217ede01bac80f4",
  "blockchain/prysm-engine-api": "58517598fb2981d7",
  "blockchain/commonware-deep-dive": "3c145ccdfb854055",
  "blockchain/commonware-simplex": "38dc68405f698c4e",
  "blockchain/berachain": "b40781e022657611",
  "blockchain/evmos": "f8cd4c222b72834b",
  "elections/electoral-systems": "c6ae57a3ba850261",
  "blockchain/commonware-broadcast": "f6af774b731edbba",
  "blockchain/commonware-crypto-p2p": "103f1da613c0b664",
  "blockchain/commonware-storage": "66530d3093cb0899",
  "blockchain/prysm-epoch-processing": "62ebb9ee52ed22fe",
  "blockchain/prysm-block-processing": "bd3fdbce20cf5307",
  "blockchain/prysm-block-proposal": "e4ef3b883f1a9892",
  "blockchain/prysm-forkchoice": "013590fb18eabe2c",
  "blockchain/prysm-finality": "c80f5ebe364d15cf",
  "blockchain/prysm-sync": "54abdfa3ff18edf7",
  "blockchain/reth-alloy-primitives": "37075c19ce8ec31f",
  "blockchain/lsm-tree": "24b63402e5e55492",
  "blockchain/lsm-engine-validation": "903c6c1ec5cc4a1d",
  "blockchain/bplus-tree": "5cb53e528ba43f36",
  "blockchain/bplus-index-validation": "d4a99cdec5532edf",
  "blockchain/mdbx-internals": "1cdb3574f68ed14c",
  "blockchain/mdbx-validation": "e1da7d714babffc2",
  "blockchain/reth-blob-admission": "e436c31f4f17bcb1",
  "blockchain/reth-blob-reorg-release": "2317336a063bdb31",
  "blockchain/reth-blob-storage": "cbbb1f17985cc5da",
  "blockchain/reth-block-execution": "77fa133df357fac8",
  "blockchain/reth-block-execution-validation": "4479b0d70ff981ab",
  "blockchain/reth-db": "d397dd05fda974db",
  "blockchain/reth-db-validation": "4ab6bef85509918b",
  "blockchain/reth-eip1559": "ab1757df33f2adc3",
  "blockchain/reth-eip1559-validation": "3ea8179a859006f5",
  "blockchain/reth-eip4844": "09ce87a1594b772b",
  "blockchain/reth-payload-builder": "48a9d0d95d3a6849",
  "blockchain/reth-payload-builder-validation": "569231baf54acba1",
  "blockchain/reth-provider": "ad751b734f11cb4a",
  "blockchain/reth-provider-validation": "106acbeb888b7288",
  "blockchain/reth-pipeline": "bec9d13cef13c545",
  "blockchain/reth-pipeline-validation": "72e7498d6f1f9341",
  "blockchain/reth-net": "7be3288fcdac8168",
  "blockchain/reth-net-validation": "a5e654f2aa108433",
  "blockchain/reth-precompiles": "149cdbaa2ea76778",
  "blockchain/reth-precompiles-validation": "e5b1dd6eeb984c92",
  "blockchain/reth-exex": "798cc84c6fc1091f",
  "blockchain/reth-mev": "00911f7a3c5c6d4b",
  "blockchain/reth-rpc": "4d28589b778ec919",
  "blockchain/reth-sync": "a42cf728dadba3f9",
  "blockchain/reth-txpool": "644c21a3a84a191e",
  "blockchain/reth-txpool-validation": "24da39c5ebf75b4c",
  "crypto/mpc": "7c625399710605d7",
  "gpu/cuda-basics": "cc5f972d50dff069",
  "gpu/gpu-arch-hopper": "6d8e8dc5a7fe4e61",
  "gpu/cuda-persistent-kernels": "ac071d156a1c6dc9",
  "gpu/cuda-register-pressure": "3dc3969caad020cb",
  "isms-aml/isms-security-infra": "d551fbdec8983e70",
  "ai/lora-finetuning": "a75f83e82d6d3cbe",
  "ai/lora-training-and-release": "9bcb0639475937c3",
  "ai/multi-agent-implementation": "255ee2a7bbf2c70f",
  "ai/prediction-time-feature-availability": "ef917d8d2ace446a",
  "ai/regression-metrics": "0c3a39775019b2fa",
  "ai/ranking-metrics": "12c4699ed385643c",
  "ai/metric-selection-protocol": "97cf27230e82d607",
  "saas/edge-request-defense-pipeline": "8d0bedd5ec504fb0",
  "saas/anycast-delivery-continuity": "7b42710acde815ed",
  "saas/private-access-inbound-closure": "5aedb020e57c75bb",
  "ai/onprem-k8s-inference-platform": "bf941b3968ac3646",
  "firms/why-firms-exist": "104103f2a559a767",
  "firms/scale-and-cost-structure": "d52451e2357208db",
  "firms/market-power-and-markup": "80315ef31274e237",
  "circuits/lumped-circuit-and-conservation": "f4f8bb54a69219ee",
  "testimony/speeches-were-reconstructed": "c37da3b875b2665b",
  "testimony/told-but-not-believed": "7aae80092ee11b58",
  "testimony/the-writer-was-there": "824a276cf5ab4236",
  "record-numbers/how-the-army-was-counted": "6eb0f2f5fabde27a",
  "record-numbers/what-the-total-cannot-tell": "2958dd7e61b1fe36",
  "record-numbers/numbers-that-command": "8dcda698026c9fe1",
  "inference-from-sources/ruins-mislead": "e096fc6f1d32833e",
  "inference-from-sources/the-gap-was-made": "61f8ce613016fe2c",
  "inference-from-sources/naming-the-past": "a7a35df686514242",

"ai/agent-memory-lifecycle":"6f3b8018ce59453d",
"ai/expert-parallelism-moe-systems":"7412d3b625021fa2",
"ai/fast-weight-memory-and-chunkwise-recurrence":"decf378f880bd8b6",
"ai/flash-attention-io-aware-kernel":"b75d56ac45fc96e8",
"ai/reward-design-for-verifiable-rl":"920d3943d84a69d7",
"ai/world-model-latent-planning":"354a6ea6475aad0c",
"banking/repo-and-collateral-funding":"d36348da85f972d1",
"blockchain/ethereum-future-roadmap":"4f620bfba15699ff",
"blockchain/glamsterdam-block-execution":"d4a7145b9bb8afa4",
"blockchain/hyperliquid":"1abc93d64a2a635a",
"blockchain/pq-account":"7518ae9d17a5333e",
"blockchain/robinhood-chain-blob-demand":"bda64fad7eeab2e1",
"blockchain/robinhood-chain-settlement":"3bbe51a23b377919",
"blockchain/rwa-composition":"6298784ea45f4384",
"business/shop-daily-operations":"bc22d20d023059bb",
  "blockchain/prysm": "2c648daaab905d77",
  "blockchain/usdc-circle": "edd9692c3509f979",
  "crypto/circom": "54e15e348fec0d6a",
  "crypto/halo2": "330ed5573977106c",
  "crypto/hyperplonk": "82377dec1c48ba56",
  "crypto/libiop": "5fb8ccdfd63b0973",
  "crypto/plonky3": "f3b5db9de333874e",
  "crypto/proofofsql": "40085cab815c2a36",
  "crypto/risc0": "fa8e4a81182ff7c5",
  "crypto/scroll-zkevm": "401d6a4781a4d9a6",
  "crypto/sp1": "d415533f46fa763a",
  "dispute-resolution/settlement-and-access": "0c83920efc1e1f33",
  "elections/voting-paradoxes": "960eb1cef67682fd",
  "gpu/ai-cluster-software-compatibility": "16a052c6bb5311a6",
  "gpu/ai-cluster-storage-io": "50c0063aef5cea5e",
  "gpu/ai-infrastructure-b300-128-blueprint": "a8c9cf1f5bf28aad",
  "gpu/ai-infrastructure-commissioning-acceptance": "650ecf3e3e5c8345",
  "gpu/b300-rack-power-cooling": "7e5fb7cadc85cebd",
  "gpu/cutlass-collectives-and-tile-schedulers": "b88049840257f69c",
  "gpu/kubernetes-vs-slurm-gpu-scheduling": "9bdc7dd299f69afc",
  "gpu/cfd-finite-volume-gpu": "f276483d53f7b462",
  "gpu/cuda-kernel-fusion": "6771c890ad4a3ef1",
  "gpu/cuda-matrix-multiply": "7327f1d888279ef1",
"crypto/constraint-systems":"b3ce138e3d7cbb75",
"crypto/fri":"d9be983c448939d6",
"crypto/jolt":"0e98ef8a30646896",
"crypto/ml-kem-and-noisy-equations":"5b047cab1e5cb0ab",
"crypto/nova":"a82b4fd362afcf66",
"crypto/polycommit":"08fa1b38ac8cdbbf",
"crypto/post-quantum-signatures":"3f722ee215a76834",
"crypto/prover-memory-and-verifier-cost":"29c4088efc442ee4",
"crypto/quantum-computing-and-cryptographic-risk":"05bb0a4005694364",
"crypto/quantum-key-distribution":"71e5883737f2bebb",
"crypto/snark-overview":"4c0a85fc55e6d1de",
"crypto/stark-theory":"5ea999c3ddb7e302",
"crypto/zk-theory":"cc004a224a884725",
"gpu/amd-gpu-execution-and-hip":"c996ba1728624b36",
"gpu/gpu-memory-hierarchy-and-roofline":"09dd1832dca3676b",
"gpu/hbm-stack-and-memory-requests":"2cda69e072292bf9",
"infrastructure/materials-waste-and-circularity":"8a6be72c9a032cb5",
"institutions/culture-norms-and-coordination":"2ad48e04575b67f7",
"institutions/evidence-measurement-and-causality":"a5086ef79da68cfb",
"institutions/population-migration-and-care":"26a92c7e070d653a",
"markets/covered-calls-and-income-funds":"2dd9fbd568f33a5b",
"markets/financial-products-and-claims":"08628848329b380a",
"markets/securitization-and-tranches":"67e6b1a1440da6e9",
"reasoning/argument-and-counterexample":"03d66947d2931ccd",
"epistemology/knowledge-belief-and-luck":"f38850ee5f89eee5",
"ethics/consequence-duty-and-character":"115bd0929ce4079b",
"economic-history/agrarian-surplus-and-state":"cc185a6a998d8387",
"economic-history/industrial-revolution-wages-and-energy":"081f6732eca65163",
"economic-history/gold-standard-depression-bretton-woods":"c96cdd4de4c64308",
"political-philosophy/consent-liberty-and-legitimate-power":"b013d7b8c2d6af47",
"philosophy-of-science/evidence-models-and-causal-explanation":"a604eab50727b846",
"mind-and-language/behavior-meaning-and-machine-understanding":"18ff8d76a58e2c44",
"economic-history/trade-credit-and-long-distance-networks":"470a35f1816ee138",
"economic-history/colonial-plantations-slavery-and-extraction":"2e91f779f353645c",
"economic-history/decolonization-oil-shocks-and-debt":"dd3bcd436041f361",
"economic-history/china-since-1800-households-markets-and-reform":"a7d24e4bff9e7daf",
"economic-history/japan-money-banks-industry-and-catchup":"03ab426be0926242",
"economic-history/south-asia-markets-colonial-railways-and-development-state":"de88752162c56e10",
"economic-history/africa-slave-trades-colonial-tax-and-commodity-dependence":"1cadbd79a13d3f78",
"economic-history/mena-land-debt-oil-and-diversification":"0412f9a051e0795b",
"economic-history/latin-america-exports-import-substitution-and-debt":"6c7fc9c64ec77fd9",
"global-history/empires-roads-taxes-and-law":"adae089a06cef544",
"global-history/trade-religion-and-translation-networks":"7fe8a8d5c79f5f3e",
"global-history/conquest-disease-silver-and-oceanic-exchange":"331ce86fe5b8c256",
"global-history/revolutions-citizenship-and-industrial-empires":"90d271a165afe51b",
"global-history/world-wars-depression-and-mass-states":"8724acd90c0bbb40",
"global-history/cold-war-decolonization-and-globalization":"8360b40b2299a444",
"global-history/human-dispersal-foraging-and-social-networks":"e90a78aa48b398c4",
"global-history/agriculture-settlement-and-neolithic-tradeoffs":"126a162e5b6bf87d",
"global-history/cities-writing-rations-and-early-law":"0e232bca55802ea1",
"global-history/monasteries-schools-manuscripts-and-knowledge-transmission":"e9809aeb80768c7f",
"global-history/pastoral-mobility-steppe-empires-and-settled-frontiers":"94d6e84274955f58",
"global-history/open-web-platform-curation-and-digital-divides":"e2f2d7e9ae4d3f1d",
"philosophical-traditions/confucian-ritual-role-and-humane-rule":"03e76744f1005838",
"philosophical-traditions/daoist-names-noncoercive-action-and-change":"c525ae30b82000cd",
"philosophical-traditions/buddhist-aggregates-impermanence-and-not-self":"77c7e0f67e9256db",
"philosophical-traditions/gita-action-results-and-release":"99d692128b18455d",
"philosophical-traditions/islamic-causation-reason-and-revelation":"43dfd60597f24266",
"philosophical-traditions/akan-personhood-community-and-agency":"5eb105a28bbf4ca9",
"philosophy-topics/aesthetic-taste-judgment-and-context":"710e1ac8b3515c71",
"philosophy-topics/consciousness-pain-and-other-minds":"94bf24552c80f75a",
"philosophy-topics/free-will-control-and-responsibility":"4ceea3b73d5d6887",
"philosophy-topics/identity-through-change":"e770b1c537348d79",
"philosophy-topics/meaning-in-life-attraction-worth-and-commitment":"97bacc870ef94eac",
"philosophy-topics/reference-context-and-speech-acts":"047bc1523ed0e9cf",
"markets/clearing-margin-and-default-waterfall":"025923cd885b9298",
"markets/derivatives-suitability-disclosure-and-sales-practice":"e6a63756458646d6",
"markets/interest-rate-derivatives-from-fra-to-swaptions":"37e3a2e196ff39a1",
"markets/no-arbitrage-cost-of-carry-and-basis":"6647357b9d5d9165",
"markets/option-greeks-volatility-and-dynamic-hedging":"8b408fc0c31a62fb",
"markets/option-replication-and-put-call-parity":"03a360dda05d8d2c",
"markets/commodity-carry-convenience-yield-and-roll":"e90808348332d20a",
"markets/credit-derivatives-default-risk-and-tranches":"1c8dae5b33c7fd23",
"markets/currency-hedging-forward-points-and-cross-currency-basis":"c68489c9545938f4",
"markets/option-strategies-and-structured-notes":"92f9b5631f13975e",
"markets/otc-master-agreement-collateral-netting-and-cva":"572f653df4baa201",
"markets/var-expected-shortfall-stress-and-model-risk":"dd4b29278405fadf",
"markets/minimum-variance-hedge-ratio-and-basis-risk":"bbdd21e7746d4676",
"markets/binomial-black-scholes-and-early-exercise":"ee4efe4b5c6dfcb7",
"markets/implied-volatility-surface-skew-and-smile":"fda20b4aadbfb4b8",
"markets/yield-curve-bootstrapping-multicurve-and-key-rate-hedging":"35d509ddc7bcc02f",
"markets/xva-funding-margin-and-wrong-way-risk":"654a63ecade0f2a7",
"markets/market-risk-backtesting-pnl-attribution-and-model-governance":"e4e27ac633eb982a",
"markets/black-scholes-pde-finite-difference-and-numerical-error":"39f292b59f7ce800",
"markets/brownian-motion-ito-and-risk-neutral-pricing":"79ee42e5c25e651b",
"markets/hazard-rate-curve-recovery-and-credit-correlation":"f7a5e643df859abb",
"markets/local-stochastic-volatility-jumps-and-calibration":"c49d60e78e9ccc57",
"markets/monte-carlo-path-dependent-pricing-and-variance-reduction":"30833b8f08aaf002",
"markets/short-rate-hjm-and-interest-rate-model-risk":"caf87ab3119743c1",
"markets/bank-irrbb-alm-and-derivatives-hedging":"8d1c105df23b656d",
"markets/hedge-accounting-designation-effectiveness-and-rebalancing":"df06bd587a361041",
"markets/derivatives-tax-character-timing-and-jurisdiction":"c9a3d2a1e1be27bb",
"markets/derivatives-market-abuse-position-limits-and-surveillance":"6356fe11928210dc",
"markets/derivatives-aml-kyc-and-suspicious-transaction-monitoring":"8790fb0e723d53c9",
"markets/derivatives-complaints-dispute-resolution-and-evidence":"f51171cf0eb26bf1",
"markets/uncleared-initial-margin-simm-and-model-governance":"f144bbbf8140d800",
"markets/derivatives-trade-lifecycle-confirmation-settlement-and-reconciliation":"5858d04536152b15",
"markets/collateral-operations-margin-calls-disputes-and-substitution":"01fccf50ec1644d8",
"markets/derivatives-product-approval-target-market-and-post-sale-monitoring":"a8111e82a50a1ad6",
"markets/multi-asset-options-correlation-and-rare-event-simulation":"db711aef393a2083",
"markets/canada-hong-kong-switzerland-retail-derivatives-and-market-rules":"48f4177c48679a32",
"markets/krx-derivatives-contract-orders-and-daily-settlement":"49abc8a7a5119fc0",
"markets/portfolio-compression-risk-tolerances-and-records":"a3e68c6e3c7384a6",
"markets/collateral-optimization-eligibility-haircuts-and-liquidity":"d9a9fd2346c38638",
"markets/ccp-default-management-hedging-auction-and-porting":"a1b2408b92cd00c6",
"markets/swaption-annuity-volatility-quotes-and-cube":"3faf9ddd9ad639a1",
"markets/derivatives-sales-records-access-retention-and-deletion":"be276940a12f0efd",
"markets/equity-dispersion-implied-correlation-and-variance":"8927b7de167c3ac4",
"markets/credit-tranche-base-correlation-and-default-auction":"456d5467f94b0f65",
"markets/commodity-grades-location-basis-and-physical-delivery":"b667a3c0be64bedf",
"markets/derivatives-investigation-audit-trail-and-legal-hold":"024a7a94f3be5856",
"markets/us-uk-derivatives-tax-mark-to-market-and-accounting-link":"ffe71c59634ea39c",
"markets/fractional-investment-trust-beneficiary-certificates":"deadc14584ae273f",
"philosophy-history/ancient-mediterranean-inquiry-virtue-and-control":"eb2e316d9064e95b",
"philosophy-history/classical-india-pramana-self-and-liberation":"45aba6c2475ae3e0",
"philosophy-history/colonial-modernity-race-and-decolonization":"862122666a8a4d81",
"philosophy-history/early-modern-europe-doubt-experience-and-causality":"2fe0235c8ff9600a",
"philosophy-history/islamic-philosophy-translation-illumination-and-being":"d74165744191c057",
"philosophy-history/warring-states-china-care-ritual-and-standards":"274b9d5dbe31e872",
"economic-history/land-rights-enclosure-rent-and-urbanization":"68f9de9d46823a36",
"economic-history/demography-family-economy-and-care":"b5c0e9b6394d5c50",
"economic-history/firms-banks-insurance-and-institutional-investors":"8eb978afbb4ca8aa",
"economic-history/labor-bargaining-social-insurance-and-welfare-state":"86bcc402a73ed219",
"economic-history/great-inflation-disinflation-and-financialization":"c441d71ba26c1d05",
"economic-history/containers-value-chains-platforms-and-climate-transition":"267cf6ad0a2468f1",
"economic-history/north-america-land-slavery-railroads-and-mass-production":"87d64e96cae4c11a",
"economic-history/europe-serfdom-states-industrialization-and-integration":"2384a4012538c3bd",
"economic-history/southeast-asia-ports-plantations-and-export-industrialization":"5916508e7d6b8fb5",
"economic-history/central-asia-pastoralism-irrigation-planning-and-corridors":"8afad2595947aa88",
"economic-history/oceania-indigenous-land-settler-exports-and-island-economies":"e7575a99a06a5319",
"economic-history/war-finance-public-debt-and-welfare-state-capacity":"54ff73542595dceb",
"economic-history/commercial-law-limited-liability-and-insolvency":"4570a6daf72a3c79",
"economic-history/cooperatives-member-governance-and-surplus":"dbf584233cdc0cb1",
"economic-history/development-banks-mandates-credit-and-governance":"6b1d61cc4e1e116c",
"economic-history/gross-exports-domestic-value-added-and-supply-chain-rewiring":"97a978bcf476ba92",
"economic-history/pay-as-you-go-pensions-demography-and-fiscal-balance":"ece496b500cf8f55",
"economic-history/regional-gdp-household-income-and-within-country-inequality":"683127cfafa5525d",
"markets/equity-dispersion-pnl-attribution-and-rebalancing-costs":"009a9beeba6b3822",
"markets/credit-event-auction-orders-and-base-correlation-history":"859a03198515b249",
"markets/wti-crude-oil-cushing-storage-pipeline-and-delivery":"4117a603c88d3943",
"markets/lme-metals-warrants-quality-storage-and-load-out":"915e5a5f0d948ffb",
"markets/livestock-futures-live-delivery-and-cash-settlement":"cfb1c33342189dc2",
"markets/singapore-derivatives-records-complaints-and-tax-ledger":"59b7155fe45c5efb",
  "cloud/firewall-policy-nat-ha": "2bebf9806cf43e9b",
  "cloud/ip-addressing-arp-routing-basics": "caef3da7b6375b9a",
  "cloud/l2-switching-vlan-stp-lacp": "ef0cba9a4c95ac06",
  "cloud/l4-l7-load-balancing": "ad9a3910062ff6e3",
  "cloud/network-device-monitoring-snmp-syslog": "645507e2da0ac905",
  "cloud/network-fault-isolation": "8916e4da72b529f7",
  "cloud/ops-automation-partial-failure": "aabcd9440fd9043a",
  "cloud/server-bringup-raid-lvm": "1475dec4a78dd9ce",
  "ai/agent-prompt-cache-and-cost": "37d73f9643355adf",
  "ai/context-engineering": "cbd199ceec681923",
  "ai/agent-code-mode": "247755c117a740e6",
  "gpu/ai-fabric-ecmp-skew-and-placement": "d710117da6efc74d",
  "gpu/ethernet-ai-fabric-cases": "a785cbf1e3be9e44",
  "gpu/rdma-congestion-signals": "569d83ee44028520",
  "gpu/roce-congestion-host-vs-switch": "01fd8f9552333822",
  "ai/batch-inference-lane-and-shared-pool": "7b276162f1411f01",
  "ai/camera-geometry-triangulation": "14c6dff80483dfdb",
  "ai/feedforward-3d-reconstruction": "4d12a84ad54d91af",
  "ai/gaussian-splatting": "9473d6d14e92c927",
  "ai/interactive-video-world-models": "0618468978c6317a",
  "ai/kv-cache-tiering-offload-vs-recompute": "77ca19331ed1e179",
  "ai/model-based-rl-imagination": "31d7f1f92e823b8d",
  "ai/model-sleep-wake-and-load-time": "a4b33a03954a50e9",
  "ai/nerf-volume-rendering": "c3ee09abb6a5a509",
  "ai/realtime-world-model-serving": "a0023058ec328ba6",
  "ai/scene-3d-big-picture": "07bf073288602afd",
  "ai/speculation-length-adaptation": "82efe4e4b25ae104",
  "ai/world-model-five-meanings": "f3dfa064af2cce71",
  "cloud/software-l4-balancer-internals": "54d812c4cfb6326e",
  "crypto/hybrid-key-exchange-tls-ssh": "d6361032c48a05fb",
  "crypto/pq-certificates-and-signature-size": "d3d8f38863787c45",
  "crypto/pqc-migration-timelines-and-inventory": "bc87fb6caf16b4d1",
  "crypto/pqc-standards-map-and-families": "35ab10abd9475eb0",
  "crypto/qkd-distance-nodes-and-device-attacks": "084d70eb648aa4e0",
  "gpu/gpu-fragmentation-bin-packing-and-scale-in": "258ea72900201265",
  "gpu/gpu-node-failure-triage-and-ettr": "06c40ec0c487b9af",
  "gpu/multi-cluster-gpu-queues": "e29bdf613dc9caa1",
  "isms-aml/sender-bound-tokens-dpop-mtls": "a0ddd96612ce079e",
  "quantum/entanglement-no-cloning-teleportation": "9bad532a0156b752",
  "quantum/fault-tolerant-gates-magic-states-decoders": "ac4296aec215f3b8",
  "quantum/interference-and-first-quantum-algorithms": "17e5002637d4382b",
  "quantum/quantum-error-correction-surface-code": "6270d91893bf61b1",
  "quantum/quantum-fourier-transform-and-phase-estimation": "c6a605fcc1143617",
  "quantum/quantum-gates-and-reversible-circuits": "db2abc12088b7360",
  "quantum/qubit-amplitude-phase-measurement": "ef2e290942aa85c8",
  "quantum/qubit-hardware-metrics-and-platforms": "400ec96efd1ff054",
  "quantum/reading-quantum-resource-estimates": "820a618654a66654",
  "quantum/shor-algorithm-circuit-and-cost": "608add16fee2f718",
  "ai/base-model-selection": "9065a3bc5d65639c",
  "ai/block-scaled-fp4-formats": "1c3b8c530b7fb52f",
  "ai/chat-format-and-loss-masking": "6e0611e5f4ad2d6a",
  "ai/cost-per-solved-task": "39fe6c868c0c6b93",
  "ai/embedding-finetuning-walkthrough": "82cace200a30f02c",
  "ai/encoder-classifier-finetuning": "0c2d67c9772844cb",
  "ai/finetune-evaluation-and-acceptance": "397013272957a6cc",
  "ai/finetuning-data-sourcing": "84ef1889c3fb6eb6",
  "ai/finetuning-run-guide": "f486ba45ff81e998",
  "ai/grounded-qa-lora-walkthrough": "95c5ffd5730690bb",
  "ai/learned-sparse-attention": "4d95a45917deb075",
  "ai/model-adaptation-project-map": "cb0a8c821a317dab",
  "ai/small-language-model-design": "857a38c34e08d749",
  "ai/synthetic-training-data-recipes": "b6a6fa4e50e44ebc",
  "ai/thinking-tokens-and-effort": "db6044d4dbb5ce7d",
  "ai/training-data-quality-gates": "ad2df6dad1d803dd",
  "cloud/dc-network-equipment-field-guide": "621e8cf06243c0df",
  "gpu/dc-ai-build-korea-map": "4524425788ada751",
  "gpu/dc-colocation-due-diligence-ai": "978a9234050a9a94",
  "gpu/dc-grid-impact-assessment-korea": "ffbc904560274752",
  "gpu/device-addresses-and-pinning": "f1dd1de7acdb79a3",
  "gpu/device-io-path-diagnostics": "2c764baa62955213",
  "gpu/gpudirect-rdma-address-path": "31a555439057e2c0",
  "gpu/iommu-acs-and-device-isolation": "603fb396795d2004",
  "gpu/pcie-bar-mmio-dma": "e4ef9f3b3e2b0499",
  "gpu/pcie-packets-and-links": "e3d0e94cf7e5dd5d",
  "gpu/rdma-verbs-queues-and-doorbells": "9c04290bcdc0c881",
  "ai/adapter-export-and-serving": "ea22cc22c4c0c61f",
  "ai/field-project-twelve-weeks": "2fb2c89a5e3c8bbc",
  "ai/forward-deployed-engineering-role": "dbe1e0c29e61dabd",
  "ai/forward-deployed-field-cases": "7e64244e77cbaa40",
  "ai/korean-text-preprocessing": "b95a8747a1b5b746",
  "ai/late-order-ontology-walkthrough": "ebe80db5428f2fb2",
  "ai/model-and-data-licensing": "296b88c005bce5ec",
  "ai/ontology-actions-writeback-permissions": "11601fe3e09852a6",
  "ai/ontology-design-from-decisions": "b2d8b5230bc4a142",
  "ai/ontology-identifiers-time-history": "661f820e1bd939c8",
  "ai/source-tables-to-objects-entity-resolution": "d511377fc0738a3a",
  "ai/tokenizer-adaptation-practice": "f8f355c50feab75f",
  "gpu/dc-floor-load-structure": "9e69f37cb19f47df",
  "gpu/dc-liquid-cooling-building-retrofit": "6bfe67755b3661e1",
  "ai/capability-price-and-benchmark-saturation": "8cb3492baeda55ba",
  "ai/field-data-discovery-and-access": "4c306291baca1c20",
  "ai/llm-efficiency-map": "1c79ac2d143655ef",
  "ai/looped-depth-and-recursive-models": "1b0fd47bf32cc19c",
  "ai/matrix-orthogonal-optimizers": "3db5b7207ce60f37",
  "ai/on-device-llm-constraints": "acb136fa5f846915",
  "ai/ontology-as-agent-tools": "b99a0d9c5334c597",
  "ai/ontology-four-traditions": "1b43069f65285370",
  "ai/ontology-schema-evolution-and-failures": "6b2be787dec2c075",
  "ai/owl-inference-shacl-validation-sparql": "391bebd91dfdda7c",
  "ai/sub-4bit-quantization": "c45a643aad398614",
  "ai/total-vs-active-parameters": "950fb26ea60c9d7b",
  "ai/image-lora-dataset-and-captions": "0286c31596152af8",
  "ai/lora-variants-and-settings": "3b7cd14a9bad6d04",
  "ai/reranker-finetuning": "adcd895710a0aea5",
  "ai/response-distillation-practice": "2a07c2f4751c7816",
  "cloud/optics-cabling-field-guide": "2f623f10113f4bbf",
  "gpu/dc-construction-commissioning": "7c593edf80a373f9",
  "gpu/dc-korea-power-price-ppa-selfgen": "598e0f272386df5c",
  "gpu/dc-korea-project-status-2026": "7074e23be4cab3c6",
  "gpu/dc-korea-siting-permits-opposition": "2371b4aea15e9d71",
  "gpu/dc-overseas-grid-rules": "b11b677fc899ac7e",
  "gpu/dc-rack-hvdc-power": "f9d76a812a13050f",
  "gpu/dc-site-tier-telecom-entry": "b67ec103a91fd24e",
  "gpu/dc-water-use-cooling": "d1dfd6cef33e02eb",
  "ai/jepa-action-conditioned-planning": "eaa585205965ca00",
  "ai/jepa-collapse-and-regularizers": "8e857889b1df3337",
  "ai/jepa-followups-and-open-questions": "616a8b28d3412229",
  "ai/jepa-predict-representations": "e482ac4e8465354f",
  "elections/parties-and-interest-groups": "bb0927db7ca163e4",
  "governance/bureaucracy-and-implementation": "016073dc63228146",
  "governance/international-anarchy": "40c4350bcdf90d4b",
};
