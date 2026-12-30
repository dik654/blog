import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #identity-metric — 검출→임베딩→코사인, 같은 사진 대조군, 남남 분포의 임계값. */
export const METER_IDENTITY: ShortExplainerSpec = {
  id: "meter-identity",
  tag: "얼굴 심판",
  question: "어디서 틀어질까?",
  scenes: branchSteps([
    {
      label: "두 관문",
      title: "얼굴을 자른 뒤 벡터의 코사인을 잰다",
      subtitle: "검출과 임베딩",
      add: [
        ["det", "얼굴 검출", "영역 자르기", 0, 0],
        ["emb", "코사인", "임베딩 둘", 1, 1],
      ],
      link: [["det", "emb"]],
      focus: ["det"],
      takeaway: "**얼굴 검출**이 실패하면 낮은 점수가 나온다",
      narration: "얼굴 검출로 자른 영역을 임베딩해 코사인을 잰다. 앞 관문이 실패해도 점수는 나올 수 있다.",
    },
    {
      label: "같은 사진",
      title: "같은 사진 두 장은 최대 근처여야 한다",
      subtitle: "실패는 따로 센다",
      add: [["same", "같은 사진", "최대 확인", 0, 1, "store"]],
      link: [["same", "emb"]],
      focus: ["same"],
      takeaway: "**같은 사진**의 점수가 낮으면 검출 결과를 확인한다",
      narration: "같은 사진 대조군이 최대 근처가 아니면 점수 0으로 합치지 않고 따로 센다.",
    },
    {
      label: "임계값",
      title: "남남 쌍의 분포에서 오탐률로 정한다",
      subtitle: "1,000쌍의 10번째",
      add: [["thr", "임계값", "상위 α 경계", 1, 0]],
      link: [["emb", "thr"]],
      focus: ["thr"],
      takeaway: "**임계값**은 문헌에서 빌리지 않는다",
      narration: "서로 다른 사람 쌍 1,000개와 α = 1%를 가정한다. 동점이 없을 때 위에서 10번째 점수 이상인 쌍이 10개다.",
    },
  ]),
};

/** 본문 대응: #instrument-controls — 계측기마다의 대조군. */
export const METER_CONTROLS: ShortExplainerSpec = {
  id: "meter-controls",
  tag: "대조군 표",
  question: "무엇을 같이 돌리나?",
  scenes: branchSteps([
    {
      label: "얼굴",
      title: "얼굴 유사도에는 같은 사진과 남남 쌍",
      subtitle: "최대값과 임계값",
      add: [["face", "얼굴 유사도", "두 대조군", 0, 0], ["mask", "마스크 밖", "D − D₀", 1, 1]],
      focus: ["face"],
      takeaway: "**얼굴 유사도**는 위와 아래를 함께 확인한다",
      narration: "얼굴 유사도는 같은 사진으로 최대를, 남남 쌍으로 우연의 한계를 본다.",
    },
    {
      label: "마스크",
      title: "마스크 밖 변화량에는 편집 없는 왕복",
      subtitle: "바닥 빼기",
            focus: ["mask"],
      takeaway: "**마스크 밖** 변화량을 무편집 왕복 값과 비교한다",
      narration: "마스크 밖 변화량은 편집 없는 왕복 값을 빼서 읽는다.",
    },
    {
      label: "스타일",
      title: "그림체에는 스타일별 쌍과 AUC",
      subtitle: "0.5면 범위 밖",
      add: [["style", "적용 범위", "AUC", 0, 1]],
      link: [["face", "style"]],
      focus: ["style"],
      takeaway: "**적용 범위**를 스타일마다 적는다",
      narration: "적용 범위는 스타일마다 동일인·남남 쌍의 AUC로 잰다.",
    },
  ]),
};

/** 본문 대응: #measurement-gate — 네 질문과 두 가지 표시. */
export const METER_GATE: ShortExplainerSpec = {
  id: "meter-gate",
  tag: "숫자 검문",
  question: "이 숫자를 써도 되나?",
  scenes: branchSteps([
    {
      label: "네 질문",
      title: "표에 올리기 전에 네 가지를 묻는다",
      subtitle: "최대·분위수·AUC·바닥",
      add: [
        ["num", "점수", "올리기 전", 0, 0],
        ["ask", "네 질문", "대조군 확인", 1, 1],
      ],
      link: [["num", "ask"]],
      focus: ["ask"],
      takeaway: "**네 질문**에 모두 답해야 비교한다",
      narration: "점수마다 네 질문을 묻는다.",
    },
    {
      label: "미검증",
      title: "답하지 못한 숫자는 따로 표시한다",
      subtitle: "비교에서 제외",
      add: [["bad", "계측 미검증", "비교 제외", 1, 0, "warn"]],
      link: [["ask", "bad"]],
      focus: ["bad"],
      takeaway: "**계측 미검증**은 비교에 쓰지 않는다",
      narration: "하나라도 비면 계측 미검증이다.",
    },
    {
      label: "흔들림",
      title: "흔들림 안의 차이는 우열이 아니다",
      subtitle: "구분되지 않음",
      add: [["tie", "구분 안 됨", "흔들림 안", 0, 1]],
      link: [["ask", "tie"]],
      focus: ["tie"],
      takeaway: "**구분 안 됨**이라고 적고 순위를 매기지 않는다",
      narration: "방법 차이가 대조군 흔들림 안이면 구분 안 됨, 곧 구분되지 않음이라고 적는다.",
    },
  ]),
};
