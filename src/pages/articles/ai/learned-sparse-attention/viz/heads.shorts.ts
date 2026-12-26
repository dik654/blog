import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: fixed-vs-learned, indexer-small, share, claims, limits. */
export const LEARNED_SPARSE_FIXED_SHORT = {
  id: "lsa-fixed",
  ...chain({
  tag: "규칙과 학습", question: "볼 칸은 누가 정할까?",
  nodes: [["q", "쿼리", "지금 토큰"], ["rule", "규칙 희소", "창·전역"], ["idx", "점수기", "쿼리와 키"], ["miss", "놓친 칸", "창 밖·오답"]],
  scenes: [
    { label: "규칙", title: "규칙은 입력과 무관하게 정해진다", subtitle: "창 크기와 전역 위치", show: 3, on: ["rule"], takeaway: "**규칙 희소**는 쿼리가 바뀌어도 같은 칸을 본다", narration: "창 크기와 전역 토큰 위치를 미리 정하면 쿼리가 달라져도 읽는 칸은 같다. 이것이 규칙 희소다.", mentions: ["쿼리", "규칙 희소"] },
    { label: "학습", title: "점수기는 쿼리마다 다시 고른다", subtitle: "점수로 볼 칸을 정한다", show: 3, on: ["idx"], takeaway: "**점수기**는 질문이 바뀌면 읽는 칸도 바꾼다", narration: "점수기는 쿼리와 키에서 점수를 계산해 칸을 고른다. 추가 비용과 따로 배워야 하는 부담이 따른다.", mentions: ["점수기", "쿼리"] },
    { label: "실패", title: "틀리면 잃는 것이 서로 다르다", subtitle: "창 밖 대 점수 오답", show: 4, on: ["miss"], takeaway: "**놓친 칸**은 그 층에서 돌아오지 않는다", narration: "규칙은 창 밖 정보를 영영 받지 못하고, 점수기는 점수가 틀린 칸을 그 층에서 버린다. 어느 쪽이든 놓친 칸이 생긴다.", mentions: ["점수기", "놓친 칸"] },
  ],
  }),
};

export const LEARNED_SPARSE_SMALL_SHORT = {
  id: "lsa-small",
  ...chain({
  tag: "작은 점수기", question: "왜 작아도 될까?",
  nodes: [["rank", "순위만", "상위 2,048"], ["head", "인덱서", "64헤드·128"], ["key", "키 한 벌", "칸마다 하나"], ["ratio", "읽는 값", "128 대 576B"]],
  scenes: [
    { label: "순위", title: "값이 아니라 순위만 맞으면 된다", subtitle: "경계 근처 칸만 흔들린다", show: 3, on: ["rank", "head"], takeaway: "**인덱서**는 순위를 맞히면 된다", narration: "상위 2,048칸에 들기만 하면 되므로 순위만 맞으면 점수는 조금 흔들려도 된다. 공개 설정의 인덱서는 헤드 64개, 차원 128이다.", mentions: ["순위만", "인덱서"] },
    { label: "키", title: "키는 칸마다 하나만 둔다", subtitle: "FP8 구현 가능", show: 3, on: ["key"], takeaway: "**키 한 벌**을 모든 헤드가 함께 쓴다", narration: "식에서 인덱서 키는 헤드마다 따로 두지 않는다. 키 한 벌을 두고 헤드별 쿼리가 함께 읽는다.", mentions: ["인덱서", "키 한 벌"] },
    { label: "비율", title: "칸 하나 읽는 값이 약 4분의 1", subtitle: "8비트 저장 가정", show: 4, on: ["ratio"], takeaway: "**읽는 값**은 128바이트 대 576바이트다", narration: "본 어텐션 칸은 576바이트, 인덱서 키는 128바이트라고 가정한다. 이 읽는 값의 비율이 뒤 계산의 출발점이다.", mentions: ["읽는 값", "인덱서"] },
  ],
  }),
};

export const LEARNED_SPARSE_SHARE_SHORT = {
  id: "lsa-share",
  ...chain({
  tag: "층 공유", question: "모든 층이 골라야 할까?",
  nodes: [["full", "Full 층", "인덱서 실행"], ["s1", "Shared 층", "목록 재사용"], ["s2", "비율", "4층에 1번"], ["pick", "배치 탐색", "보정 자료"]],
  scenes: [
    { label: "겹침", title: "이웃 층의 선택은 70~100% 겹친다", subtitle: "30B·200K 저자 평가", show: 3, on: ["full", "s1"], takeaway: "**Shared 층**은 앞 층의 목록을 그대로 쓴다", narration: "Full 층이 인덱서를 돌리고 Shared 층은 가장 가까운 Full 층이 고른 칸 목록을 다시 쓴다.", mentions: ["Full 층", "Shared 층"] },
    { label: "절감", title: "4층에 1번이면 실행이 75% 준다", subtitle: "인덱서 읽기 128→32 MiB", show: 3, on: ["s2"], takeaway: "**비율** 1/4이면 읽기 합계가 33.1 MiB다", narration: "4층에 1번인 비율로 두면 인덱서 실행이 75% 줄고, 설명용 계산의 합계가 33.1 MiB가 된다.", mentions: ["비율"] },
    { label: "배치", title: "어느 층을 Full로 둘지 탐색한다", subtitle: "탐욕 탐색, 1층은 고정", show: 4, on: ["pick"], takeaway: "**배치 탐색**의 결과가 품질을 가른다", narration: "어느 Full 층을 남길지는 배치 탐색으로 정한다. 보정용 자료의 손실이 가장 덜 오르는 층부터 바꾼다.", mentions: ["Full 층", "배치 탐색"] },
  ],
  }),
};

export const LEARNED_SPARSE_CLAIMS_SHORT = {
  id: "lsa-claims",
  ...chain({
  tag: "공급자 숫자", question: "배수의 조건은?",
  nodes: [["who", "누가", "만든 쪽"], ["num", "배수", "27%·10%"], ["cond", "조건", "1M·추정치"], ["mix", "섞인 원인", "압축·FP4 등"]],
  scenes: [
    { label: "주장", title: "토큰당 FLOPs 27%, KV 10%라는 주장", subtitle: "V4 보고서(Pro)", show: 3, on: ["num"], takeaway: "**배수**는 만든 쪽이 잰 값이다", narration: "누가 잰 값인지부터 본다. V4 보고서의 배수는 V3.2에 견준 만든 쪽의 값이다.", mentions: ["누가", "배수"] },
    { label: "조건", title: "1M 맥락의 추정치다", subtitle: "FP8 환산 FLOPs", show: 3, on: ["cond"], takeaway: "**조건**이 다른 배수는 비교하지 않는다", narration: "이 배수에는 1M 맥락과 그림 1 추정치라는 조건이 붙는다.", mentions: ["배수", "조건"] },
    { label: "분해", title: "고르기만의 몫은 떼어낼 수 없다", subtitle: "여러 변화가 한꺼번에", show: 4, on: ["mix"], takeaway: "**섞인 원인** 때문에 고르기의 몫은 알 수 없다", narration: "압축과 고르기, 8비트와 FP4 저장이 함께 바뀌어 섞인 원인이 된다.", mentions: ["섞인 원인"] },
  ],
  }),
};

export const LEARNED_SPARSE_LIMITS_SHORT = {
  id: "lsa-limits",
  ...chain({
  tag: "깨지는 곳", question: "언제 손해일까?",
  nodes: [["short", "짧은 맥락", "고를 것 없음"], ["wrong", "선택 오류", "칸이 사라짐"], ["store", "저장", "줄지 않음"], ["train", "학습·검증", "따로 필요"]],
  scenes: [
    { label: "짧음", title: "짧으면 인덱서 값만 더해진다", subtitle: "첫째 한계", show: 3, on: ["short"], takeaway: "**짧은 맥락**에서는 고르기가 손해다", narration: "짧은 맥락에서는 아끼는 양보다 인덱서의 읽기가 크다.", mentions: ["짧은 맥락"] },
    { label: "오류", title: "놓친 칸은 조용히 사라진다", subtitle: "둘째 한계", show: 3, on: ["wrong"], takeaway: "**선택 오류**는 겉으로 드러나지 않는다", narration: "점수기가 필요한 칸을 상위에 올리지 못하면 선택 오류가 된다.", mentions: ["선택 오류"] },
    { label: "저장", title: "고르기만으로는 저장이 그대로다", subtitle: "셋째 한계", show: 3, on: ["store"], takeaway: "**저장**은 압축과 양자화의 몫이다", narration: "모든 칸을 보관해야 하므로 저장은 줄지 않는다.", mentions: ["저장"] },
    { label: "검증", title: "학습이 필요하고 재현 자료는 없다", subtitle: "넷째·다섯째", show: 4, on: ["train"], takeaway: "**학습·검증**은 따로 치르는 값이다", narration: "점수기는 따로 배워야 하고, 제3자 재현은 확인하지 못했다. 학습·검증이 함께 남는다.", mentions: ["학습·검증"] },
  ],
  }),
};
