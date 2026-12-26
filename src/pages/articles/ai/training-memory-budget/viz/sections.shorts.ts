import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { learningDiagrams } from "../../../../../content/book-toc/flow/ai/learning-diagrams.ts";

// 8.4절. 모델 상태는 계산용 가중치를 포함한다. 파일 크기를 두 번 더하지 않는다.
const { trace, compare, combine } = learningDiagrams({ path: ["8장", "학습 메모리"] });
const state = ["모델 상태", "16,000B"] as const;
const activations = ["활성값", "1,152B"] as const;
const weight = ["계산용 가중치", "2,000B"] as const;

export const START: ShortExplainerSpec = {
  id: "memory-total", tag: "파일에서 학습으로",
  question: "같은 모델로 학습을 시작하면 메모리에 무엇이 더 올라올까?",
  scenes: [
    {
      label: "파일", title: "가중치 1,000개부터 담는다", subtitle: "혼합 정밀도 Adam의 작은 예",
      diagram: trace(["BF16", "한 값당 2B"], ["매개변수", "1,000개"], weight),
      takeaway: "**계산용 가중치**만 담은 파일은 2,000B다",
      narration: "BF16은 한 값당 2B다. 매개변수가 1,000개면 계산용 가중치가 2,000B를 차지한다.",
      mentions: ["BF16", "매개변수", "계산용 가중치"],
    },
    {
      label: "수정", title: "기울기와 원본, 두 평균을 보관한다", subtitle: "가중치를 고치려면 함께 필요한 값",
      diagram: combine(weight, ["기울기", "2,000B"], ["두 항의 합", "4,000B"], ["원본과 두 평균", "12,000B 더함"]),
      takeaway: "**두 항의 합**에 **원본과 두 평균**을 더하면 16,000B다",
      narration: "계산용 가중치와 기울기는 같은 크기다. 두 항의 합은 4,000B다. 원본과 두 평균을 위해 12,000B를 더 쓴다.",
      mentions: ["계산용 가중치", "기울기", "두 항의 합", "원본과 두 평균"],
    },
    {
      label: "출력", title: "아홉 층에서 남긴 출력도 더한다", subtitle: "이 예에서 계산한 하한",
      diagram: combine(state, activations, ["두 항목 합계", "17,152B"], ["별도 공간", "작업용 버퍼 등"]),
      takeaway: "**두 항목 합계**에는 작업용 버퍼가 빠져 있다",
      narration: "모델 상태 16,000B에 활성값 1,152B를 더하면 두 항목 합계가 17,152B다. 실제로는 작업용 버퍼처럼 별도 공간이 더 필요하다.",
      mentions: ["모델 상태", "활성값", "두 항목 합계", "별도 공간"],
    },
  ],
};

export const FIVE: ShortExplainerSpec = {
  id: "memory-five-values", tag: "한 매개변수의 다섯 값",
  question: "기울기를 구한 뒤에도 어느 값을 남겨야 할까?",
  scenes: [
    {
      label: "순방향", title: "가중치로 답을 내고 오차를 잰다", subtitle: "이번 미니배치에서 생긴 값",
      diagram: trace(["가중치", "계산에 쓸 값"], ["예측", "현재의 답"], ["기울기", "고칠 방향"]),
      takeaway: "**기울기**를 구한 뒤에도 **가중치**는 필요하다",
      narration: "가중치로 예측을 계산하고 손실을 구한다. 역방향으로 기울기를 계산한 뒤 갱신할 때까지 두 값을 함께 둔다.",
      mentions: ["가중치", "예측", "기울기"],
    },
    {
      label: "두 기록", title: "부호를 남길 때와 제곱할 때가 다르다", subtitle: "Adam이 지난 기울기를 기억하는 방법",
      diagram: compare([["기울기", "부호를 그대로"], ["첫 평균 m", "방향의 흔들림 완화"]], [["기울기 제곱", "음수도 양수로"], ["둘째 평균 v", "좌표별 크기 조절"]]),
      takeaway: "**첫 평균 m**과 **둘째 평균 v**에 담긴 정보가 다르다",
      narration: "기울기는 첫 평균 m에 반영하고 기울기 제곱은 둘째 평균 v에 반영한다. 하나는 방향을, 다른 하나는 좌표별 수정 폭을 정하는 데 쓴다.",
      mentions: ["기울기", "첫 평균 m", "기울기 제곱", "둘째 평균 v"],
    },
    {
      label: "원본", title: "작은 수정값도 정밀한 원본에 더한다", subtitle: "이 구성에서 다섯째 값이 필요한 이유",
      diagram: trace(["수정값", "두 평균으로 계산"], ["FP32 원본", "정밀하게 갱신"], ["가중치", "다음 계산에 사용"]),
      takeaway: "**FP32 원본**을 두면 작은 변화가 반올림으로 사라질 위험이 줄어든다",
      narration: "두 평균을 이용해 수정값을 정한다. FP32 원본을 먼저 갱신하고 다음 계산에 쓸 가중치를 만든다.",
      mentions: ["수정값", "FP32 원본", "가중치"],
    },
  ],
};

export const REPLAY: ShortExplainerSpec = {
  id: "memory-replay", tag: "코드에서 확인하기",
  question: "세 구간 중 어디에서 계산이 반복될까?",
  scenes: [
    {
      label: "분할", title: "블록 아홉 개를 세 구간으로 나눈다", subtitle: "segments=3을 준 예",
      diagram: trace(["첫 구간", "L1~L3"], ["둘째 구간", "L4~L6"], ["셋째 구간", "L7~L9"]),
      takeaway: "세는 대상은 **첫 구간**에서 **셋째 구간**까지의 구간 수다",
      narration: "첫 구간은 L1부터 L3, 둘째 구간은 L4부터 L6, 셋째 구간은 L7부터 L9다. 구간 수만 정한 셈이다.",
      mentions: ["첫 구간", "둘째 구간", "셋째 구간"],
    },
    {
      label: "저장", title: "앞 두 구간에만 체크포인트를 건다", subtitle: "이 글에서 확인한 PyTorch 구현",
      diagram: compare([["첫 구간", "L1~L3"], ["입력 x₀", "남겨 둠"]], [["둘째 구간", "L4~L6"], ["입력 x₃", "남겨 둠"]], [["셋째 구간", "L7~L9"], ["기본 실행", "평소처럼 저장"]]),
      takeaway: "**셋째 구간**은 **기본 실행**으로 처리한다",
      narration: "첫 구간에서는 입력 x₀, 둘째 구간에서는 입력 x₃을 남긴다. 셋째 구간은 기본 실행이라 내부에서 필요한 값을 그대로 보관한다.",
      mentions: ["입력 x₀", "입력 x₃", "셋째 구간", "기본 실행"],
    },
    {
      label: "역방향", title: "남긴 입력에서 필요한 값을 복원한다", subtitle: "마지막 구간부터 거꾸로 계산하기",
      diagram: trace(["셋째 구간", "저장한 값 사용"], ["입력 x₃", "L4~L6 재계산"], ["입력 x₀", "L1~L3 재계산"]),
      takeaway: "**셋째 구간**을 따로 다루므로 실제 최고 사용량은 다시 재야 한다",
      narration: "셋째 구간의 기울기를 구한 다음 입력 x₃과 입력 x₀을 차례로 이용한다. 앞의 두 구간에서 필요한 계산을 반복한다.",
      mentions: ["셋째 구간", "입력 x₃", "입력 x₀"],
    },
  ],
};

export const CHOOSE: ShortExplainerSpec = {
  id: "memory-choice", tag: "메모리 줄이기",
  question: "메모리가 모자라면 무엇부터 측정할까?",
  scenes: [
    {
      label: "입력", title: "문장이 길어질 때만 메모리가 늘어난다", subtitle: "모델과 정밀도는 그대로 둔다",
      diagram: trace(["긴 문장", "토큰 수 증가"], ["활성값", "저장량 증가"], ["체크포인팅", "재계산 비용"]),
      takeaway: "**활성값**을 덜 남기면 다시 계산하는 시간이 든다",
      narration: "긴 문장에서 활성값이 늘어난다면 체크포인팅을 검토한다. 절약한 메모리와 재계산 비용을 함께 잰다.",
      mentions: ["긴 문장", "활성값", "체크포인팅"],
    },
    {
      label: "복제", title: "입력을 줄여도 GPU마다 같은 값이 남는다", subtitle: "모델 상태가 큰 경우",
      diagram: trace(["모델 상태", "GPU마다 복제"], ["ZeRO 또는 FSDP", "여러 장에 분할"], ["통신량", "함께 측정"]),
      takeaway: "**모델 상태**를 나눠 담으면 **통신량**도 확인해야 한다",
      narration: "모델 상태를 장마다 복제한다면 ZeRO 또는 FSDP로 나누는 방법을 검토한다. 분할 전후의 통신량도 비교한다.",
      mentions: ["모델 상태", "ZeRO 또는 FSDP", "통신량"],
    },
    {
      label: "실측", title: "계산보다 최고 사용량이 큰 순간을 찾는다", subtitle: "목표 배치와 문장 길이에서 비교하기",
      diagram: compare([["작업 공간", "임시 할당"], ["사용 시점", "언제 늘었나"]], [["통신 버퍼", "전송할 값"], ["버퍼 크기", "얼마나 늘었나"]], [["메모리 조각", "남는 틈"], ["예약량", "실제 할당과 비교"]]),
      takeaway: "**작업 공간**과 **통신 버퍼**를 언제 얼마나 썼는지 확인한다",
      narration: "작업 공간의 사용 시점과 통신 버퍼의 크기를 잰다. 메모리 조각의 영향도 보려면 예약량과 실제 할당량을 비교한다.",
      mentions: ["작업 공간", "사용 시점", "통신 버퍼", "메모리 조각", "예약량"],
    },
  ],
};
