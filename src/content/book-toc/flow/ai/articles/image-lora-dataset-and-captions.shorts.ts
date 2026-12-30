// 장면 1 overview, 장면 2 kinds, 장면 3 pick, 장면 4 captions, 장면 5 draft, 장면 6 steps, 장면 7 grid, 장면 8 terms, 장면 9 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/image-lora-dataset-and-captions. 26장 흐름(flow-img-adapt)의 "붙일 자리" 칸(C1·R0)에서 갈라진다.
 * 주인공은 컵 사진 묶음이다. 숫자는 모두 글에 있는 설명용 가정값이다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "붙일 자리"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-img-data",
  tag: "26장 곁가지",
  question: "어떤 사진을 넣나?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "컵 사진을 보여 줬는데 왜 책상까지 그릴까?",
        subtitle: "1절 · 컵과 배경",
        add: [
          ["site", "붙일 자리", "26장의 칸", 0, 0, "muted"],
          ["cup", "컵 사진", "후보 40장", 1, 1],
        ],
        link: [["site", "cup"]],
        focus: ["cup"],
        takeaway: "**컵 사진**에 찍힌 책상까지 함께 배운다",
        narration: "26장의 붙일 자리 칸에서 갈라진 곁가지다. 학습에 쓴 컵 사진 20장의 배경이 모두 같은 책상이라면 모델은 책상까지 컵의 특징으로 배울 수 있다.",
      },
      {
        label: "장수",
        title: "물건 하나는 3~5장이 출발점이다",
        subtitle: "2절 · 화풍은 정해진 값 없음",
        add: [["count", "몇 장인가", "3~5장 출발", 1, 0]],
        link: [["cup", "count"]],
        focus: ["count"],
        takeaway: "**몇 장인가**는 가르칠 것에 따라 다르다",
        narration: "몇 장인가라는 물음에 물건 하나라면 3~5장이 출발점이고, 화풍은 열어 본 안내문에 권장 값이 없었다.",
      },
      {
        label: "고르기",
        title: "40장을 거르고 배경을 맞춰 20장을 남긴다",
        subtitle: "3절 · 책상 40% 이하",
        add: [["pick", "거르기", "20장 남김", 0, 1]],
        link: [["cup", "pick"]],
        focus: ["pick"],
        takeaway: "**거르기** 뒤 책상 비율은 40%다",
        narration: "해상도·중복·글자 거르기로 26장이 남고, 책상 사진을 14장에서 8장으로 줄여 20장을 만든다.",
      },
      {
        label: "캡션",
        title: "바뀔 것은 캡션에 쓰고 배울 것은 뺀다",
        subtitle: "4절 · 이름에 남기기",
        add: [["cap", "캡션", "바뀔 것 적기", 0, 2]],
        link: [["pick", "cap"]],
        focus: ["cap"],
        takeaway: "**캡션**에 적은 것은 이름에서 갈라진다",
        narration: "책상과 빛과 각도는 캡션에 적고 컵의 생김새는 쓰지 않아 이름 표지에 남긴다.",
      },
      {
        label: "초벌",
        title: "초벌은 기계가 쓰고 사람이 고친다",
        subtitle: "5절 · 검수에 걸리는 시간",
        roles: { cap: "초벌과 검수" },
        focus: ["cap"],
        takeaway: "**캡션** 값은 호출보다 검수 시간이 정한다",
        narration: "사진 300장의 캡션 초안을 만드는 호출비는 $0.417이고, 한 장에 30초씩 검토하면 150분이 든다. 단가와 시간은 가정한 값이다.",
      },
      {
        label: "스텝",
        title: "800스텝이면 사진 한 장을 80번 본다",
        subtitle: "6절 · 장당 노출",
        add: [["step", "학습 스텝", "800·장당 80", 1, 2]],
        link: [["cap", "step"]],
        focus: ["step"],
        takeaway: "**학습 스텝**은 장당 노출로 함께 적는다",
        narration: "컵 20장에 반복 10, 배치 2, 8에폭이면 학습 스텝은 800이고 장당 80번이다.",
      },
      {
        label: "격자",
        title: "같은 문장과 시드로 시점마다 뽑는다",
        subtitle: "7절 · 4문장 4시점",
        add: [["grid", "검증 격자", "시드 고정", 1, 3]],
        link: [["step", "grid"]],
        focus: ["grid"],
        takeaway: "**검증 격자**에서 책상이 돌아오기 전을 고른다",
        narration: "검증 격자는 컵이 닮는 정도와 책상이 돌아오는지를 한 열에서 함께 읽게 해 준다.",
      },
      {
        label: "조건",
        title: "컵 사진과 모델에 붙은 이용 조건을 나눠 본다",
        subtitle: "8절 · 사진과 모델의 이용 조건",
        add: [["scope", "확인 범위", "이용 조건", 0, 3, "warn"]],
        link: [["grid", "scope"]],
        focus: ["scope"],
        takeaway: "사진과 모델은 이용 조건의 **확인 범위**가 다르다",
        narration: "컵 사진과 기반 모델, 학습한 LoRA, 결과물을 구분한다. 대상마다 어떤 문서를 읽었는지 확인 범위를 적는다.",
      },
      {
        label: "근거",
        title: "직접 읽은 원문과 확인하지 못한 자료를 구분한다",
        subtitle: "9절 · 가정과 확인",
        roles: { scope: "원문과 가정" },
        focus: ["scope"],
        takeaway: "**확인 범위** 밖의 조문은 열지 못했다",
        narration: "FLUX.1-dev의 LICENSE 본문과 저작권·초상·개인정보 조문은 열지 못했고, 사진 장수와 단가는 설명용 가정이다. 이용 조건은 확인 범위 안에서만 읽는다.",
      },
    ],
    ZOOM,
  ),
};
