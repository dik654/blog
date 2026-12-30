import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #model-disposition — 모델×동작 표를 채우고 읽는다. */
export const VERB_DISPOSITION: ShortExplainerSpec = {
  id: "verb-disposition",
  tag: "성향 표",
  question: "모델마다 성향이 있나?",
  scenes: branchSteps([
    {
      label: "표",
      title: "일곱 모델 × 여섯 동작의 셀을 만든다",
      subtitle: "조건 고정",
      add: [
        ["grid", "42 셀", "7×6", 0, 0],
        ["fix", "조건 고정", "마스크·시드", 1, 1],
      ],
      link: [["fix", "grid"]],
      focus: ["grid"],
      takeaway: "**42 셀**은 같은 조건으로 채운다",
      narration: "셀마다 조건 고정으로 안의 변화와 밖의 보존을 적는다.",
    },
    {
      label: "고정",
      title: "문구와 바닥값을 먼저 맞춘다",
      subtitle: "섞임을 막는다",
      add: [["base", "왕복 바닥", "밖에서 빼기", 1, 0, "warn"]],
      link: [["base", "grid"]],
      focus: ["base"],
      takeaway: "**왕복 바닥**을 빼야 순서가 바로 선다",
      narration: "모델마다 맞는 문구가 다르고, 밖 값에는 왕복 바닥이 끼어 있다.",
    },
    {
      label: "읽기",
      title: "행을 따라 보수형과 과잉형을 가른다",
      subtitle: "일관돼야 근거",
      add: [["kind", "보수·과잉", "행으로 읽기", 0, 1]],
      link: [["grid", "kind"]],
      focus: ["kind"],
      takeaway: "**보수·과잉** 성향이 한결같아야 라우팅에 쓴다",
      narration: "입력을 베끼면 보수, 밖까지 건드리면 과잉이다. 이 보수·과잉 성향이 동작마다 뒤집히지 않아야 한다.",
    },
  ]),
};

/** 본문 대응: #hand-hint — 입력 통로 확인과 대응 비교. */
export const VERB_HINT: ShortExplainerSpec = {
  id: "verb-hint",
  tag: "선 힌트",
  question: "선을 따라갈까?",
  scenes: branchSteps([
    {
      label: "통로",
      title: "모델에 공간 조건 입력이 있는지 본다",
      subtitle: "문서 확인",
      add: [
        ["line", "그은 선", "원하는 모양", 0, 0],
        ["port", "조건 입력", "있나 확인", 1, 1],
      ],
      link: [["line", "port"]],
      focus: ["port"],
      takeaway: "**조건 입력**이 없으면 선은 화소일 뿐이다",
      narration: "그은 선은 조건 입력이 있는 모델에서만 지시가 된다.",
    },
    {
      label: "쌍",
      title: "힌트만 다른 두 장을 한 쌍으로 돌린다",
      subtitle: "시드 여러 개",
      add: [["pair", "유무 한 쌍", "같은 시드", 1, 2]],
      link: [["port", "pair"]],
      focus: ["pair"],
      takeaway: "**유무 한 쌍**의 에지 겹침을 비교한다",
      narration: "같은 시드·문구·마스크의 유무 한 쌍을 만든다.",
    },
    {
      label: "흔들림",
      title: "차분이 시드 흔들림보다 커야 효과다",
      subtitle: "평균과 퍼짐",
      add: [["noise", "시드 흔들림", "기준선", 0, 1, "warn"]],
      link: [["noise", "pair"]],
      focus: ["noise"],
      takeaway: "**시드 흔들림** 안의 차이는 효과가 아니다",
      narration: "시드만 바꿔 여러 번 돌려 시드 흔들림을 구하고 차분을 견준다.",
    },
  ]),
};

/** 본문 대응: #style-scale — 비율로 읽기. */
export const VERB_STYLE: ShortExplainerSpec = {
  id: "verb-style",
  tag: "그림체 척도",
  question: "값을 그대로 견줄까?",
  scenes: branchSteps([
    {
      label: "척도",
      title: "그림체마다 변화량의 크기가 다르다",
      subtitle: "절대 임계는 못 쓴다",
      add: [["d", "변화량 D", "그림체별", 0, 0], ["d0", "바닥 D₀", "무편집 왕복", 1, 1]],
      focus: ["d"],
      takeaway: "**변화량 D**를 모델 사이 임계로 쓰지 않는다",
      narration: "평평한 색면이 많은 그림은 변화량 D가 작게도 크게도 나온다.",
    },
    {
      label: "비율",
      title: "그 그림체의 무편집 바닥으로 나눈다",
      subtitle: "D / D₀ · 가정 표기",
      add: [["r", "D / D₀", "비율", 0, 1]],
      link: [["d", "r"], ["d0", "r"]],
      focus: ["r"],
      takeaway: "**D / D₀**가 척도 차이를 크게 줄인다",
      narration: "바닥 D₀로 나눈 D / D₀를 비교하고 판정선은 스타일마다 정한다.",
    },
    {
      label: "거절",
      title: "얼굴 마스크 비율이 넘으면 연산 전에 막는다",
      subtitle: "인물 보존",
      add: [["stop", "사전 거절", "마스크 비율", 1, 0, "warn"]],
      focus: ["stop"],
      takeaway: "**사전 거절**이 바뀐 인물을 되돌리는 것보다 낫다",
      narration: "마스크가 크롭에서 차지하는 비율이 넘으면 사전 거절한다.",
    },
  ]),
};

/** 본문 대응: #routing-gate — 동작 → 표 → 모델. */
export const VERB_ROUTE: ShortExplainerSpec = {
  id: "verb-route",
  tag: "라우터",
  question: "누가 모델을 고르나?",
  scenes: branchSteps([
    {
      label: "동작",
      title: "사용자와 에이전트는 동작만 말한다",
      subtitle: "모델 이름은 안 말함",
      add: [["say", "동작 요청", "지워·바꿔", 0, 0], ["row", "표 한 줄", "모델·확장", 1, 1, "store"]],
      focus: ["say"],
      takeaway: "**동작 요청**에는 모델 이름이 없다",
      narration: "동작 요청을 받아 먼저 동작을 분류한다.",
    },
    {
      label: "표",
      title: "표 한 줄에 모델·확장·거절을 둔다",
      subtitle: "거절 조건 먼저",
      add: [["no", "거절", "연산 전", 1, 0, "warn"]],
      link: [["say", "row"], ["row", "no", "dashed"]],
      focus: ["row"],
      takeaway: "**표 한 줄**이 모델과 규칙을 정한다",
      narration: "표 한 줄의 거절 조건에 걸리면 거절하고 아니면 해당 모델로 보낸다.",
    },
    {
      label: "유효기간",
      title: "모델이 바뀌면 표를 다시 만든다",
      subtitle: "시간 비용도 잰다",
      add: [["again", "다시 돌리기", "42 셀", 0, 1]],
      link: [["again", "row"]],
      focus: ["again"],
      takeaway: "**다시 돌리기** 전의 표는 근거로 쓰지 않는다",
      narration: "모델이나 설정이 바뀌면 42 셀 다시 돌리기가 필요하다. 적재 시간은 장비마다 직접 잰다.",
    },
  ]),
};
