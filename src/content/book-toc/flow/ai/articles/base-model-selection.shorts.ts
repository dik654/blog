// 장면 1 overview, 장면 2 funnel, 장면 3 license-read, 장면 4 derivative, 장면 5 fit, 장면 6 korean, 장면 7 model-card, 장면 8 template, 장면 9 final-compare, 장면 10 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/base-model-selection(4권 4부 14장 둘째 글). 장 그림의 "모델 고르기" 칸을 확대한다.
 * 주인공 "공개 모델"은 4부 그림에서 이어받는다. 숫자는 모두 글에 있는 값이다(후보 6→2, 16GB, 90·29토큰, 54·57점).
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "모델 고르기"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-base-model",
  tag: "모델 고르기",
  question: "어느 모델 위에 올릴까?",
  scenes: bigScenes(ZOOM, "이미 고름", [
    {
      add: ["라이선스", "맨 끝에 확인"],
      label: "실패",
      title: "학습을 다 마치고서야 라이선스를 열었다",
      subtitle: "출력까지 상업적 사용 금지(가상 사례)",
      takeaway: "5분짜리 **라이선스** 확인을 맨 끝에 했다",
      narration: "공개 모델을 고른 팀이 2주 동안 자료를 만들고 학습까지 마친 뒤에야 라이선스를 확인했다고 하자. 이 가상 사례에서는 모델의 출력도 상업 목적으로 쓸 수 없었다.",
      mentions: ["라이선스", "공개 모델"],
      notes: ["자료 준비와 학습에 2주", "그 뒤에야 이용 조건 확인"],
    },
    {
      add: ["후보", "6개"],
      set: { 0: ["공개 모델", "다시 고름"], 1: ["라이선스", "먼저 확인"] },
      label: "순서",
      title: "처음으로 돌아가 후보 여섯을 둘로 줄인다",
      subtitle: "남은 두 모델만 평가한다",
      takeaway: "**후보**마다 먼저 확인할 것은 라이선스다",
      narration: "이번에는 가상의 후보 여섯을 놓고 라이선스부터 읽는다. 필요한 메모리를 계산하고 문서의 토큰 수와 대화 형식을 확인한다. 마지막까지 남은 두 모델만 평가셋으로 비교한다.",
      mentions: ["후보"],
    },
    {
      set: { 1: ["라이선스", "세 행동으로"] },
      label: "읽기",
      title: "이름 대신 세 행동으로 조항을 읽는다",
      subtitle: "내부 사용, 제3자 제공, 출력 학습",
      takeaway: "**라이선스**는 내가 할 행동으로 읽는다",
      narration: "Apache인지 아닌지만 보지 않는다. 라이선스 원문에서 내 서비스 안 사용, 제3자 제공, 출력 학습 셋이 어떻게 다뤄지는지 적는다.",
      mentions: ["라이선스"],
    },
    {
      add: ["내 어댑터", "파생 모델?"],
      label: "파생",
      title: "내 어댑터가 파생 모델인지는 정의가 정한다",
      subtitle: "이름 접두 의무도 배포 때 붙는다",
      takeaway: "**내 어댑터**에도 조건이 따라올 수 있다",
      narration: "라이선스가 개작을 파생 모델로 정의하면 LoRA로 학습한 내 어댑터도 같은 조건을 받는다. 사업 형태를 먼저 한 줄로 적는다.",
      mentions: ["라이선스", "내 어댑터"],
    },
    {
      add: ["24GB 카드", "몫 16GB"],
      label: "메모리",
      title: "가중치가 장비에 올라가는지 곱셈으로 거른다",
      subtitle: "8GB는 여유로 남긴다(가정)",
      takeaway: "**24GB 카드**에 남는 가중치 몫은 16GB",
      narration: "매개변수 수에 바이트 수를 곱한다. 24GB 카드에서 8GB를 남기면 16GB가 남고, 4비트여도 17.2GB인 모델은 빠진다.",
      mentions: ["24GB 카드"],
    },
    {
      add: ["한국어", "토큰 세기"],
      label: "한국어",
      title: "같은 문장을 토크나이저마다 세어 본다",
      subtitle: "영어 위주 어휘는 90토큰, Qwen3-8B는 29토큰",
      takeaway: "**한국어**는 토큰을 세고 눈으로 읽는다",
      narration: "한국어 문장 하나가 어휘에 따라 90토큰도 29토큰도 된다. 토큰 수는 비용과 길이를 정하고, 품질은 질문 20개를 눈으로 읽어 본다.",
      mentions: ["한국어"],
    },
    {
      add: ["모델 카드", "메타데이터"],
      label: "카드",
      title: "모델 카드는 위쪽 메타데이터부터 읽는다",
      subtitle: "license, base_model, datasets, language",
      takeaway: "**모델 카드** 위쪽이 먼저다",
      narration: "모델 카드는 README 위쪽 메타데이터부터 읽는다. base_model을 보면 어느 모델의 미세조정판인지 알 수 있다.",
      mentions: ["모델 카드"],
    },
    {
      add: ["템플릿", "문자열 확인"],
      label: "템플릿",
      title: "대화 하나를 문자열로 찍어 5분에 확인한다",
      subtitle: "제어 토큰과 패딩 토큰을 적어 둔다",
      takeaway: "**템플릿**이 어긋나면 성능이 크게 떨어진다",
      narration: "후보의 템플릿이 만드는 문자열을 한 번 찍어 본다. 시작·종료 토큰과 어시스턴트 차례의 표지를 적어 둔다.",
      mentions: ["템플릿"],
    },
    {
      set: { 2: ["후보", "둘 중 하나"] },
      label: "결정",
      title: "남은 둘은 내 평가셋 100문항으로 고른다",
      subtitle: "3점 차는 표준오차 5점 안(가정)",
      takeaway: "**후보** 점수 차가 오차보다 작으면 다른 조건으로 정한다",
      narration: "남은 후보 둘에게 같은 설정으로 100문항을 풀린다. 54점과 57점은 오차 안이라 한국어나 비용 같은 조건으로 정하고 이유를 적는다.",
      mentions: ["후보"],
    },
    {
      set: { 1: ["확인 범위", "법률 판단 아님"] },
      label: "확인",
      title: "조항과 토큰 수는 확인했고 후보와 점수는 가정이다",
      subtitle: "일부 약관은 열지 않았다",
      takeaway: "**확인 범위** 밖 조건은 쓰지 않았다",
      narration: "이용 조항과 토큰 수는 열어 보거나 계산했다. 후보 여섯과 점수는 가정이고, 확인 범위 밖의 약관 조건은 쓰지 않았다.",
      mentions: ["확인 범위"],
    },
  ]),
};
