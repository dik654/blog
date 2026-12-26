// 장면 1 overview, 장면 2 routes, 장면 3 doc-to-qa, 장면 4 seed-expand, 장면 5 machine-filter, 장면 6 sample-review, 장면 7 stack, 장면 8 output-terms, 장면 9 record, 장면 10 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/synthetic-training-data-recipes(4권 4부 15장 둘째 글). 장 그림의 "합성하기" 칸을 확대한다.
 * 숫자는 모두 글에 있는 설명용 가정이다(5,000 → 400가지, 5,400 → 2,268, 150건 중 138건).
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "합성하기"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-data-synth",
  tag: "합성 자료",
  question: "큰 모델로 만들면 끝?",
  scenes: bigScenes(ZOOM, "자료가 필요", [
    {
      add: ["질문 5,000", "400가지뿐"],
      label: "쏠림",
      title: "5,000개를 만들었는데 400가지뿐이었다",
      subtitle: "조건 없이 시킨 가정 사례",
      takeaway: "**질문 5,000** 개여도 다른 것은 400가지쯤",
      narration: "공개 모델에 쓸 자료를 큰 모델에게 50번 시켰다. 질문 5,000개가 모였지만 말만 바꾼 질문이 수십 개씩 보인다.",
      mentions: ["공개 모델", "질문 5,000"],
      notes: ["큰 모델에게 50번 시킴", "앞 두 낱말 묶음 412가지"],
    },
    {
      add: ["세 갈래", "거름이 다름"],
      label: "갈래",
      title: "합성은 세 갈래이고 믿는 근거가 다르다",
      subtitle: "질문 만들기, 답 만들기, 시드 불리기",
      takeaway: "**세 갈래**마다 거르는 법이 다르다",
      narration: "질문은 검색으로 되짚고, 답은 조각과 문자열을 대조하고, 시드 불리기는 겹침과 사람 표본에 기댄다. 세 갈래의 기준이 다르다.",
      mentions: ["세 갈래"],
    },
    {
      add: ["후보 5,400", "조각당 3개"],
      label: "한 바퀴",
      title: "문서 조각 1,800개에서 질문 5,400개를 만든다",
      subtitle: "144가지 조합을 돌려 쓴다",
      takeaway: "**후보 5,400** 개에서 문답을 만들기 시작한다",
      narration: "학습용 조각 1,800개에 유형, 말투, 난이도를 바꿔 끼워 질문 셋씩 만든다. 후보 5,400개가 한 바퀴의 출발이다.",
      mentions: ["후보 5,400"],
    },
    {
      add: ["시드 60건", "예시로 붙임"],
      label: "시드",
      title: "직접 쓴 60건은 예시와 검수 기준으로 쓴다",
      subtitle: "겹침 점수 0.7 미만만 풀에",
      takeaway: "**시드 60건**은 학습의 주력이 아니다",
      narration: "호출마다 같은 유형의 시드 60건에서 세 건을 예시로 붙인다. 유형당 5건이면 조합 10가지, 10건이면 120가지다.",
      mentions: ["시드 60건"],
    },
    {
      add: ["2,268개", "기계 거름"],
      label: "거름",
      title: "기계 검사로 5,400개가 2,268개가 된다",
      subtitle: "형식, 겹침, 왕복, 인용 순",
      takeaway: "싼 검사부터 돌려 **2,268개**를 남긴다",
      narration: "형식·길이, 겹침 제거, 왕복 검색, 인용 대조를 차례로 지나면 2,268개가 남는다. 후보의 58%가 사람 손 전에 빠진다.",
      mentions: ["2,268개"],
    },
    {
      add: ["150건 표본", "138건 합격"],
      label: "표본",
      title: "사람은 150건을 읽고 합격률을 잰다",
      subtitle: "92% ± 4.3%p(가정)",
      takeaway: "**150건 표본**으로 쓸 수 있는 건수를 어림한다",
      narration: "150건 표본에서 138건이 합격이면 92%이고, 2,268개에 곱하면 약 2,087개다. 구간의 아래쪽은 목표 90% 아래다.",
      mentions: ["150건 표본"],
    },
    {
      add: ["실제+합성", "4,347건"],
      label: "쌓기",
      title: "합성은 실제 자료를 버리지 않고 위에 쌓는다",
      subtitle: "평가는 실제 질문으로만",
      takeaway: "**실제+합성** 4,347건, 합성 비율 48%",
      narration: "실제 2,260건 위에 합성 2,087건을 더한 실제+합성 4,347건을 만든다. 평가는 실제 평가셋 200건으로만 한다.",
      mentions: ["실제+합성"],
    },
    {
      set: { 2: ["약관 확인", "출력 학습 조항"] },
      label: "약관",
      title: "큰 모델 출력으로 학습해도 되는지 약관을 연다",
      subtitle: "금지의 대상이 문장마다 다르다",
      takeaway: "교사 모델마다 **약관 확인**부터 남긴다",
      narration: "세 약관은 출력의 사용, 서비스 접근 목적, 서비스 사용으로 겨냥이 다르다. 약관 확인 날짜와 조항을 적어 둔다.",
      mentions: ["약관 확인"],
    },
    {
      set: { 1: ["이력 장부", "교사·지시문"] },
      label: "장부",
      title: "합성 문답 한 줄마다 누가 만들었는지 남긴다",
      subtitle: "지시문 판, 교사 모델, 거름 결과",
      takeaway: "**이력 장부**가 있어야 골라 뺀다",
      narration: "학습 파일에는 messages만 두고, 같은 id의 이력 장부에 교사 모델, 지시문 판, 거름 결과를 적는다.",
      mentions: ["이력 장부"],
    },
    {
      set: { 0: ["공개 모델", "확인 범위"] },
      label: "확인",
      title: "확인한 것과 못 한 것을 나눠 남긴다",
      subtitle: "법령 원문은 열지 못했다",
      takeaway: "**공개 모델** 자료의 근거는 확인한 만큼만",
      narration: "논문과 약관은 요약 도구로 읽었고 통과율은 가정이다. 공개 모델에 쓸 자료의 법적 판단은 적지 않았다.",
      mentions: ["공개 모델"],
    },
  ]),
};
