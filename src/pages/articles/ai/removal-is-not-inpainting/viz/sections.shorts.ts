import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #absence-not-drawable — 문구를 바꿔도 채우는 일이다. */
export const REMOVE_ABSENCE: ShortExplainerSpec = {
  id: "remove-absence",
  tag: "채우는 도구",
  question: "비울 수 있을까?",
  scenes: branchSteps([
    {
      label: "디노이즈",
      title: "마스크 안 잡음을 걷어 내면 모양이 남는다",
      subtitle: "마스크 밖은 안내",
      add: [["noise", "마스크 잡음", "안쪽만", 0, 0], ["shape", "채운 결과", "새 픽셀", 1, 1]],
      link: [["noise", "shape"]],
      focus: ["shape"],
      takeaway: "**채운 결과**에 다른 물체가 나타날 수 있다",
      narration: "마스크 잡음을 걷어 내면서 모델이 안쪽의 픽셀을 새로 만든다.",
    },
    {
      label: "문구",
      title: "‘배경을 그려라’도 무언가를 그리라는 지시다",
      subtitle: "무엇을 그릴지만 바뀜",
      add: [["text", "배경 문구", "대상만 바꿈", 0, 1]],
      link: [["text", "shape"]],
      focus: ["text"],
      takeaway: "**배경 문구**는 그리지 않게 만들지 못한다",
      narration: "배경 문구를 줘도 배경처럼 보이는 물체가 얹힐 수 있다.",
    },
    {
      label: "시험",
      title: "확산에 가장 유리한 조건으로 확인한다",
      subtitle: "모델·마스크·문구",
      add: [["test", "교차 시험", "공통 실패", 1, 0, "warn"]],
      link: [["shape", "test"]],
      focus: ["test"],
      takeaway: "**교차 시험** 전에 정답을 아는 입력으로 판정기를 점검한다",
      narration: "교차 시험으로 모델과 문구를 가로지르는 공통 실패를 본다. 자동 판정기는 먼저 검증한다.",
    },
  ]),
};

/** 본문 대응: #propagation — 제거 모델의 능력·한계와 세기 훑기. */
export const REMOVE_PROPAGATION: ShortExplainerSpec = {
  id: "remove-propagation",
  tag: "이어 채우기",
  question: "무엇이 지우게 하나?",
  scenes: branchSteps([
    {
      label: "구조",
      title: "넓은 시야로 주변 구조를 안으로 잇는다",
      subtitle: "푸리에 합성곱",
      add: [["out", "주변 구조", "마스크 밖", 0, 0], ["lama", "LaMa 계열", "문구 없음", 1, 1]],
      link: [["out", "lama"]],
      focus: ["lama"],
      takeaway: "**LaMa 계열**은 새 물체를 지정할 수 없다",
      narration: "LaMa 계열은 주변 구조를 이어 채운다.",
    },
    {
      label: "한계",
      title: "넓은 마스크와 그림자는 따로 걱정한다",
      subtitle: "흔적이 남을 수 있음",
      add: [["limit", "뭉개짐·그림자", "한계", 1, 0, "warn"]],
      link: [["lama", "limit"]],
      focus: ["limit"],
      takeaway: "**뭉개짐·그림자**는 마스크와 눈으로 본다",
      narration: "마스크가 넓으면 뭉개짐·그림자 문제가 남는다.",
    },
    {
      label: "세기",
      title: "확산의 세기는 훑어서 빈 구간을 찾는다",
      subtitle: "열 지점은 가정",
      add: [["sweep", "세기 훑기", "0에서 1", 0, 1]],
      focus: ["sweep"],
      takeaway: "**세기 훑기**에서 둘 다 빈 지점을 찾는다",
      narration: "세기 훑기로 원래 물체와 새 물체를 따로 표시한다.",
    },
  ]),
};

/** 본문 대응: #tool-contract — 칸·확장·넘기기. */
export const REMOVE_CONTRACT: ShortExplainerSpec = {
  id: "remove-contract",
  tag: "도구 계약",
  question: "무엇을 받지 않나?",
  scenes: branchSteps([
    {
      label: "설명 칸",
      title: "프롬프트를 받지 않는다",
      subtitle: "첫째 결정",
      add: [["call", "호출자", "요청", 0, 0], ["tool", "제거 도구", "설명 칸 없음", 1, 1]],
      link: [["call", "tool"]],
      focus: ["tool"],
      takeaway: "**제거 도구**에는 채울 칸이 없다",
      narration: "제거 도구에 칸을 만들면 호출자가 채운다.",
    },
    {
      label: "확장",
      title: "마스크 확장 기본값은 0이다",
      subtitle: "교체와 반대",
      add: [["zero", "확장 0", "이웃 보호", 1, 0]],
      link: [["tool", "zero"]],
      focus: ["zero"],
      takeaway: "**확장 0**이 이웃을 지킨다",
      narration: "지우기에서는 확장 0이 기본이다.",
    },
    {
      label: "넘기기",
      title: "못 하는 요청은 못 한다고 답한다",
      subtitle: "연산 전에",
      add: [["no", "거절·전달", "계약 밝히기", 0, 1, "warn"]],
      link: [["call", "no", "dashed"]],
      focus: ["no"],
      takeaway: "**거절·전달**은 연산 전에 한다",
      narration: "지우려는 요청이 다른 도구로 가면 돌려보내는 거절·전달 규칙을 둔다.",
    },
  ]),
};

/** 본문 대응: #two-stage-rejected — 세 게이트. */
export const REMOVE_TWO_STAGE: ShortExplainerSpec = {
  id: "remove-two-stage",
  tag: "두 관문",
  question: "정제를 더할까?",
  scenes: branchSteps([
    {
      label: "밖",
      title: "마스크 밖이 바닥을 넘어 변하면 탈락",
      subtitle: "첫 게이트",
      add: [["out", "마스크 밖", "바닥 빼기", 0, 0], ["in", "마스크 안", "새 물체 확인", 1, 1]],
      focus: ["out"],
      takeaway: "**마스크 밖**은 각자의 바닥을 빼고 견준다",
      narration: "마스크 밖 변화를 단독과 조합에서 비교한다.",
    },
    {
      label: "안",
      title: "지운 자리에 다시 그리면 탈락",
      subtitle: "둘째 게이트",
            focus: ["in"],
      takeaway: "**마스크 안**에 새 물체가 생기면 문제가 돌아온다",
      narration: "마스크 안에 새 물체가 생겼는지 본다.",
    },
    {
      label: "이음새",
      title: "얇은 띠에만 묶어도 이점이 남는지 본다",
      subtitle: "셋째 게이트",
      add: [["seam", "이음새", "경계 띠", 0, 1], ["keep", "채택 판단", "못 넘으면 기각", 1, 0, "store"]],
      link: [["out", "seam"], ["seam", "keep"]],
      focus: ["keep"],
      takeaway: "**채택 판단**: 하나라도 안 나으면 기각한다",
      narration: "이음새까지 본 뒤 채택 판단을 한다.",
    },
  ]),
};

/** 본문 대응: #remove-gate — 점검 순서. */
export const REMOVE_GATE: ShortExplainerSpec = {
  id: "remove-gate",
  tag: "점검 순서",
  question: "도구가 맞는 종류인가?",
  scenes: branchSteps([
    {
      label: "칸",
      title: "입력에 설명 칸이 있는지 본다",
      subtitle: "첫째",
      add: [["slot", "설명 칸", "있나", 0, 0], ["same", "같은 실패", "모델 무관", 1, 1]],
      focus: ["slot"],
      takeaway: "**설명 칸**은 채우는 도구의 표시다",
      narration: "도구 입력에 설명 칸이 있는지 본다.",
    },
    {
      label: "실패",
      title: "모델과 문구를 바꿔도 같은 실패인지 본다",
      subtitle: "둘째",
            link: [["slot", "same"]],
      focus: ["same"],
      takeaway: "**같은 실패**면 도구 종류를 바꾼다",
      narration: "앞의 둘이 같은 실패를 가리키면 종류를 바꾼다.",
    },
    {
      label: "구간",
      title: "확장·세기 훑기로 깨끗한 구간을 본다",
      subtitle: "셋째와 검증",
      add: [["clean", "깨끗한 구간", "훑기", 0, 1], ["verify", "검증", "눈·바닥 뺀 값", 1, 2]],
      link: [["same", "verify"], ["clean", "verify"]],
      focus: ["verify"],
      takeaway: "**검증**은 눈 판정과 바닥 뺀 변화로 한다",
      narration: "깨끗한 구간을 확인하고, 바꾼 도구도 같은 검증을 거친다.",
    },
  ]),
};
