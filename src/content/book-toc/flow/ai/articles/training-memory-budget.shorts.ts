// 장면 1 overview, 2 tiny-ledger, 3 why-five, 4 activation-shape, 5 checkpointing, 6 scale-out, 7 real-code, 8 decision.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { learningDiagrams } from "../learning-diagrams.ts";

const { trace, compare, combine } = learningDiagrams({ path: ["1권", "8장", "학습 메모리"], origin: { x: 66, y: 173 } });
const state = ["모델 상태", "16,000B"] as const;
const output = ["한 층의 출력", "128B"] as const;
const history = ["원본과 두 평균", "12,000B"] as const;
const values = ["매개변수", "1,000개"] as const;
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-training-memory", tag: "학습 메모리",
  question: "2,000바이트짜리 모델을 학습할 때 얼마나 더 필요할까?",
  scenes: [
    {
      label: "파일과 학습", title: "같은 가중치라도 학습할 때는 남길 값이 늘어난다",
      subtitle: "혼합 정밀도 Adam의 예",
      diagram: trace(values, ["가중치 파일", "2,000B"], state, ["중간 출력", "1,152B 더 필요"]),
      takeaway: "**모델 상태**에 더해 **중간 출력**을 담을 공간도 필요하다",
      narration: "매개변수 1,000개가 든 가중치 파일은 2,000B다. 학습하는 동안 모델 상태가 16,000B를 차지하고 중간 출력에 1,152B가 더 든다.",
      mentions: ["매개변수", "가중치 파일", "모델 상태", "중간 출력"],
    },
    {
      label: "한 자리", title: "숫자 하나를 고치는 데 다섯 값이 필요하다",
      subtitle: "1절 · 16바이트씩 1,000개",
      diagram: combine(["가중치와 기울기", "2B + 2B"], ["원본과 두 평균", "4B + 4B + 4B"], ["한 자리", "16B"], state),
      takeaway: "**한 자리**에 16B씩 쓰면 **모델 상태**는 16,000B다",
      narration: "가중치와 기울기는 각각 2B다. 원본과 두 평균은 각각 4B다. 한 자리에 16B를 쓰므로 1,000개를 곱하면 모델 상태의 크기가 나온다.",
      mentions: ["가중치와 기울기", "원본과 두 평균", "한 자리", "모델 상태"],
    },
    {
      label: "다섯 역할", title: "방금 구한 기울기와 지난 기록을 함께 쓴다",
      subtitle: "2절 · 값을 갱신할 때 필요한 것",
      diagram: compare([["계산용 가중치", "낮은 정밀도"], ["예측", "지금의 답"]], [["기울기", "이번 배치"], ["두 평균", "방향과 크기"]], [["정밀한 원본", "FP32"], ["작은 수정", "반올림 손실 완화"]]),
      takeaway: "**두 평균**은 과거를 기억하고 **정밀한 원본**은 작은 수정도 담는다",
      narration: "계산용 가중치로 예측한다. 기울기를 구해 두 평균을 고치고, 정밀한 원본에 작은 수정까지 반영한다.",
      mentions: ["계산용 가중치", "예측", "기울기", "두 평균", "정밀한 원본", "작은 수정"],
    },
    {
      label: "아홉 층", title: "자료가 두 개면 한 층에 숫자 64개가 나온다",
      subtitle: "3절 · 자료마다 토큰 4개, 토큰마다 숫자 8개",
      diagram: trace(["출력 모양", "2 × 4 × 8"], ["숫자 64개", "하나에 2B"], output, ["아홉 층", "1,152B"]),
      takeaway: "**한 층의 출력**을 **아홉 층**에서 모두 저장하면 1,152B다",
      narration: "출력 모양에 따라 숫자 64개가 나온다. 한 층의 출력은 128B이고 아홉 층이면 1,152B다.",
      mentions: ["출력 모양", "숫자 64개", "한 층의 출력", "아홉 층"],
    },
    {
      label: "다시 계산", title: "중간값을 버리고 세 층씩 다시 계산한다",
      subtitle: "4절 · 기준점 세 개를 남긴 경우",
      diagram: combine(["기준점", "x₀ · x₃ · x₆"], ["복원한 값", "x₇ · x₈ · x₉"], ["동시에", "3 + 3 = 6칸"], ["그대로인 값", "모델 상태 16,000B"]),
      takeaway: "**기준점**과 **복원한 값**은 동시에 여섯 칸을 쓴다",
      narration: "기준점을 세 개 남긴다. 끝의 세 층을 다시 계산할 때 복원한 값 세 개가 더 있어 동시에 여섯 칸을 쓴다. 모델 상태의 크기는 그대로다.",
      mentions: ["기준점", "복원한 값", "동시에", "모델 상태"],
    },
    {
      label: "네 장", title: "복제했던 값을 GPU 네 장에 나눠 담는다",
      subtitle: "5절 · 1,000개 사례에서 GPU 한 장이 맡는 양",
      diagram: compare([["모두 복제", "가중치까지 네 벌"], state], [history, ["ZeRO 1", "7,000B"]], [["기울기까지", "추가 분할"], ["ZeRO 2", "5,500B"]], [["가중치까지", "전부 분할"], ["ZeRO 3", "4,000B"]]),
      takeaway: "**ZeRO 3**에서는 한 장이 **모델 상태**의 4분의 1을 맡는다",
      narration: "모두 복제하면 장마다 모델 상태가 16,000B다. ZeRO 1은 원본과 두 평균을 나눈다. ZeRO 2는 기울기까지, ZeRO 3은 가중치까지 나눠 장마다 4,000B만 남는다.",
      mentions: ["모두 복제", "모델 상태", "원본과 두 평균", "ZeRO 1", "ZeRO 2", "ZeRO 3"],
    },
    {
      label: "구현", title: "PyTorch는 마지막 구간을 그대로 실행한다",
      subtitle: "6절 · 아홉 블록을 세 구간으로 나눈 코드",
      diagram: compare([["앞 두 구간", "입력을 남김"], ["재실행", "내부 값 복원"]], [["마지막 구간", "평소대로 실행"], ["실측 필요", "최고 사용량"]]),
      takeaway: "**마지막 구간**의 처리 방식 때문에 여섯 칸 모형과 차이가 난다",
      narration: "이 코드에서 앞 두 구간은 입력을 남겨 역방향 계산 때 재실행한다. 마지막 구간은 평소대로 실행하므로 실제 사용량을 재야 한다.",
      mentions: ["앞 두 구간", "재실행", "마지막 구간"],
    },
    {
      label: "선택", title: "어느 때 메모리가 늘었는지부터 확인한다",
      subtitle: "7절 · 같은 모델에서 절약할 항목 찾기",
      diagram: compare([["긴 입력", "중간 출력 증가"], ["체크포인팅", "재계산 증가"]], [state, ["상태 분할", "통신량 비교"]], [["GPU 밖으로", "CPU · NVMe"], ["전송", "시간과 공간 필요"]]),
      takeaway: "**체크포인팅**은 중간 출력을 줄이고 **상태 분할**은 중복을 줄인다",
      narration: "긴 입력에서 중간 출력이 커지면 체크포인팅을, 모델 상태가 중복되면 상태 분할을 검토한다. GPU 밖으로 옮길 때는 전송 시간도 잰다.",
      mentions: ["긴 입력", "중간 출력", "체크포인팅", "모델 상태", "상태 분할", "전송"],
    },
  ],
};
