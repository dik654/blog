import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. case·mechanism 절은 기존 그림(두 시점의 장부, 청구권의 이동)이 절 첫 그림을 맡는다.
 * 수치는 본문 값 그대로이고 (가정) 표시가 붙은 장부는 설명용이다.
 */
type Box = readonly [label: string, role: string, tone?: ShortTone];

const SLOTS = [
  [0, 0],
  [1, 1],
  [0, 2],
  [1, 3],
] as const;

/** 위에서 아래로 지그재그. shown개만 그리고 마지막에 새로 더한 상자를 강조한다. */
function path(boxes: readonly Box[], shown: number, link: "chain" | "none" = "chain"): ShortDiagram {
  const nodes = boxes.slice(0, shown).map(([label, role, tone], i) => ({
    id: `n${i}`, label, role, x: C[SLOTS[i][0]], y: R[SLOTS[i][1]], tone: tone ?? ("base" as const),
  }));
  const edges = link === "chain" ? nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })) : [];
  const last = nodes[nodes.length - 1];
  return {
    nodes,
    edges,
    pulses: edges.length ? [{ ...edges[edges.length - 1], kind: "payload" as const }] : [],
    highlight: [last.id],
  };
}

const OVER: readonly Box[] = [["전쟁비", "(가정) 100", "accent"], ["지금 세금", "35"], ["남는 부채", "55", "warn"], ["전후 예산", "이자·급여", "store"]];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-wf-over",
  tag: "전쟁비 100",
  question: "세금으로 다 낼까?",
  scenes: [
    {
      label: "필요",
      title: "전쟁에 100이 지금 필요하다",
      subtitle: "(가정)",
      diagram: path(OVER, 2),
      takeaway: "**지금 세금**은 100 가운데 35뿐이다",
      narration: "(가정) 전쟁비 100 가운데 지금 세금으로 걷는 것은 35다.",
      mentions: ["전쟁비", "지금 세금"],
    },
    {
      label: "빚",
      title: "55는 빌리고 나머지는 화폐·신용",
      subtitle: "(가정) 국내 40 · 해외 15 · 화폐 10",
      diagram: path(OVER, 3),
      takeaway: "**남는 부채** 55에는 이자와 원금이 붙는다",
      narration: "국내 국채 40과 해외차입 15를 합친 남는 부채 55는 전쟁 뒤에도 이자와 원금을 요구한다. 화폐·신용 10도 물가에 부담을 줄 수 있다.",
      mentions: ["남는 부채"],
    },
    {
      label: "뒤",
      title: "전후 예산에서 급여와 겨룬다",
      subtitle: "(가정) 전후 예산 100",
      diagram: path(OVER, 4),
      takeaway: "**전후 예산**은 이자와 사회급여를 함께 낸다",
      narration: "전후 예산 100은 이자 20과 사회급여 30, 재건 10, 일반 서비스 40을 함께 담는다.",
      mentions: ["전후 예산"],
    },
  ],
};

const BOX: readonly Box[] = [["가계·기업", "사람·물자·돈", "base"], ["정부", "전쟁비 100", "accent"], ["군사 생산", "지금 씀"], ["미래 채무", "나중 갚음", "warn"]];

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-wf-box",
  tag: "총액 안의 청구권",
  question: "총액 밑에 무엇이 있나?",
  scenes: [
    {
      label: "내놓음",
      title: "지금의 자원을 정부로 옮긴다",
      subtitle: "세금·징병·국채",
      diagram: path(BOX, 2),
      takeaway: "**가계·기업**이 지금 가진 것을 **정부**에 낸다",
      narration: "가계·기업은 세금과 징병, 물자, 국채 매입으로 정부에 지금의 자원을 내놓는다.",
      mentions: ["가계·기업", "정부"],
    },
    {
      label: "씀",
      title: "자원이 군사 생산으로 간다",
      subtitle: "지금 소비",
      diagram: path(BOX, 3),
      takeaway: "**군사 생산**은 지금의 사람과 물자를 쓴다",
      narration: "정부는 모은 자원을 군사 생산에 쓰고, 모자란 물자는 배급과 통제로 나눈다.",
      mentions: ["군사 생산", "정부"],
    },
    {
      label: "남음",
      title: "빚과 요구가 전후에 남는다",
      subtitle: "청구권",
      diagram: path(BOX, 4),
      takeaway: "**미래 채무**는 전쟁이 끝난 뒤의 청구권이다",
      narration: "정부에는 갚아야 할 미래 채무가 남고, 부상·주택·연금 같은 전후 요구도 함께 커진다.",
      mentions: ["미래 채무"],
    },
  ],
};

const PIC: readonly Box[] = [["근세 전쟁", "상비군·해군", "base"], ["세금과 국채", "16~18세기", "accent"], ["총력전", "소득세·배급"], ["전후 복지", "냉전 군비", "store"]];

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-wf-pic",
  tag: "긴 흐름",
  question: "세금과 복지는 언제 늘었나?",
  scenes: [
    {
      label: "근세",
      title: "상비군이 세금과 국채를 키웠다",
      subtitle: "16~18세기 유럽",
      diagram: path(PIC, 2),
      takeaway: "**세금과 국채**가 상비군을 떠받쳤다",
      narration: "근세 전쟁의 상비군과 해군은 여러 세금과 국채를 키웠다.",
      mentions: ["세금과 국채", "상비군"],
    },
    {
      label: "총력",
      title: "총력전은 동원의 폭을 넓혔다",
      subtitle: "20세기 두 전쟁",
      diagram: path(PIC, 3),
      takeaway: "**총력전**은 소득세와 배급·징병을 넓혔다",
      narration: "총력전이 벌어지자 소득세와 대중 국채, 배급과 징병이 넓어졌다.",
      mentions: ["총력전", "소득세", "배급"],
    },
    {
      label: "전후",
      title: "복지와 냉전 군비가 함께 남았다",
      subtitle: "두 세계대전 뒤",
      diagram: path(PIC, 4),
      takeaway: "**전후 복지**가 늘어도 부채와 군비는 남았다",
      narration: "여러 나라가 전후 복지를 늘렸지만 전쟁부채와 인플레이션, 냉전 군비도 같은 예산에 남았다.",
      mentions: ["전후 복지", "냉전 군비"],
    },
  ],
};

const NEED: readonly Box[] = [["국채", "오늘 조달", "accent"], ["미래 세금", "또는 차환"], ["물가 상승", "구매력↓", "warn"], ["해외부채", "외화·환율", "warn"]];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-wf-need",
  tag: "시점과 부담자",
  question: "빚이면 세금이 없나?",
  scenes: [
    {
      label: "미룸",
      title: "국채는 세금을 뒤로 옮긴다",
      subtitle: "전시",
      diagram: path(NEED, 2),
      takeaway: "**국채** 뒤에는 **미래 세금**이나 차환이 있다",
      narration: "국채는 전시에 세율을 한꺼번에 올리지 않게 해 주지만 미래 세금이나 차환을 남긴다.",
      mentions: ["국채", "미래 세금", "차환"],
    },
    {
      label: "물가",
      title: "물가는 빚과 구매력을 함께 깎는다",
      subtitle: "명목과 실질",
      diagram: path(NEED, 3, "none"),
      takeaway: "**물가 상승**은 부채와 임금의 값을 함께 낮춘다",
      narration: "물가 상승은 고정금리 부채의 실질가치를 낮추지만 임금·연금의 구매력도 깎는다.",
      mentions: ["물가 상승", "구매력"],
    },
    {
      label: "외화",
      title: "해외부채는 또 다른 선택이다",
      subtitle: "수출과 환율",
      diagram: path(NEED, 4, "none"),
      takeaway: "**해외부채**는 외화를 벌어야 갚는다",
      narration: "해외부채는 외화를 벌 수출과 환율 위험이 따라, 자국 통화 국채와 같지 않다.",
      mentions: ["해외부채", "외화"],
    },
  ],
};

const NAMES: readonly Box[] = [["민간", "가계·기업"], ["자원 동원", "사람·물자", "accent"], ["담보 국채", "세금 약속"], ["재정계약", "세금↔급여", "store"]];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-wf-name",
  tag: "세 이름",
  question: "무엇을 구분해야 하나?",
  scenes: [
    {
      label: "동원",
      title: "먼저 사람과 물자를 옮긴다",
      subtitle: "전시 자원 동원",
      diagram: path(NAMES, 2),
      takeaway: "**자원 동원**은 사람과 물자를 군사로 옮기는 일이다",
      narration: "자원 동원은 세금·징병·징발·배급·계약으로 민간의 사람과 물자를 옮기는 과정이다.",
      mentions: ["자원 동원", "사람", "물자"],
    },
    {
      label: "국채",
      title: "세금을 담보로 돈을 빌린다",
      subtitle: "세원 담보 국채",
      diagram: path(NAMES, 3),
      takeaway: "**담보 국채**는 장기 청구권이다",
      narration: "담보 국채는 특정 세금과 상환 신뢰를 바탕으로 지금 쓸 돈을 빌리는 장기 청구권이다.",
      mentions: ["담보 국채", "세금"],
    },
    {
      label: "계약",
      title: "세금과 급여를 잇는 약속",
      subtitle: "전후 사회 재정계약",
      diagram: path(NAMES, 4),
      takeaway: "**재정계약**은 법만으로 보호를 다 말하지 않는다",
      narration: "전후 재정계약은 세금과 급여를 잇는 약속이지만, 대상·신청·재원이 모자라면 실제 보호는 달라진다.",
      mentions: ["재정계약", "급여"],
    },
  ],
};

const SRC: readonly Box[] = [["유럽 전쟁", "16~20세기"], ["LSE EH450", "비교 과정", "accent"], ["네 질문", "국가·재원 등"], ["사건 자료", "다시 대조", "store"]];

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-wf-src",
  tag: "원문의 범위",
  question: "강의계획은 무엇을 주나?",
  scenes: [
    {
      label: "원문",
      title: "전쟁 경제사 과정 하나를 본다",
      subtitle: "16~20세기 유럽",
      diagram: path(SRC, 2),
      takeaway: "**LSE EH450**은 유럽 전쟁을 비교한다",
      narration: "LSE EH450은 16~20세기 유럽의 전쟁을 비교하는 과정이다.",
      mentions: ["LSE EH450"],
    },
    {
      label: "갈래",
      title: "전쟁을 네 갈래로 묻는다",
      subtitle: "국가·동원·배분·결과",
      diagram: path(SRC, 3),
      takeaway: "**네 질문**은 무기 생산 너머까지 본다",
      narration: "네 질문은 국가 형성, 자원 동원, 생산과 소비의 배분, 인간·경제 결과다.",
      mentions: ["네 질문"],
    },
    {
      label: "한계",
      title: "수치와 인과는 따로 확인한다",
      subtitle: "증거는 사건마다",
      diagram: path(SRC, 4),
      takeaway: "**사건 자료**가 있어야 인과를 말할 수 있다",
      narration: "강의계획은 질문 지도라서 군비·임금·사망 같은 사건 자료를 다시 대조해야 한다.",
      mentions: ["사건 자료"],
    },
  ],
};

const CMP: readonly Box[] = [["1688년 빚", "약 100만", "base"], ["1800년 무렵", "약 5억", "accent"], ["1942년 보고", "베버리지"], ["1948년 시행", "보건 서비스", "store"]];

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-wf-cmp",
  tag: "영국 재정사",
  question: "빚과 복지는 함께 갔나?",
  scenes: [
    {
      label: "국채",
      title: "전쟁을 거치며 국채가 불었다",
      subtitle: "명목 금액, 파운드",
      diagram: path(CMP, 2, "none"),
      takeaway: "**1800년 무렵** 영국 국채는 약 5억 파운드다",
      narration: "1688년 약 100만 파운드였던 국채는 1800년 무렵 약 5억 파운드가 됐다. 물가를 반영하지 않은 금액이다.",
      mentions: ["1688년", "1800년 무렵"],
    },
    {
      label: "보고",
      title: "1942년 베버리지 보고서가 나왔다",
      subtitle: "사회보험과 관련 서비스",
      diagram: path(CMP, 3, "none"),
      takeaway: "**1942년 보고**가 복지 확대의 출발점 하나다",
      narration: "1942년 보고인 베버리지 보고서는 전후 복지의 출발점 가운데 하나였다.",
      mentions: ["1942년 보고", "베버리지"],
    },
    {
      label: "법",
      title: "1946년에 제정해 1948년에 시행했다",
      subtitle: "국민보건서비스법",
      diagram: path(CMP, 4, "none"),
      takeaway: "**1948년 시행** 때 스코틀랜드 등은 별도 법을 두었다",
      narration: "1946년 11월 6일 제정된 법은 1948년 7월 5일 시행됐고, 스코틀랜드와 북아일랜드는 별도 법을 두었다. 전쟁이 복지를 저절로 낳았다는 뜻은 아니다.",
      mentions: ["1948년 시행"],
    },
  ],
};

const LIM: readonly Box[] = [["유럽의 길", "재정·복지", "accent"], ["식민지", "다른 조건", "warn"], ["붕괴·기근", "빚 못 갚음", "warn"], ["누가 냈나", "따로 확인", "store"]];

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-wf-lim",
  tag: "적용의 한계",
  question: "다 같은 길이었나?",
  scenes: [
    {
      label: "식민지",
      title: "내고도 같이 받지 못했다",
      subtitle: "시민권과 복지",
      diagram: path(LIM, 2, "none"),
      takeaway: "**식민지**에는 **유럽의 길**이 그대로 닿지 않았다",
      narration: "식민지는 병력과 세금을 내고도 유럽의 길과 같은 시민권과 복지를 받지 못했다.",
      mentions: ["식민지", "유럽의 길"],
    },
    {
      label: "붕괴",
      title: "전쟁은 국가를 무너뜨리기도 한다",
      subtitle: "채무불이행·점령·기근",
      diagram: path(LIM, 3, "none"),
      takeaway: "**붕괴·기근**처럼 행정이 줄어드는 길도 있다",
      narration: "전쟁은 붕괴·기근과 채무불이행, 점령을 낳기도 한다.",
      mentions: ["붕괴·기근"],
    },
    {
      label: "확인",
      title: "장부 밖의 비용을 세어 본다",
      subtitle: "실제 비교의 질문",
      diagram: path(LIM, 4, "none"),
      takeaway: "**누가 냈나**와 누가 받았나를 확인한다",
      narration: "100짜리 장부는 사망·파괴·강제노동을 다 세지 못하므로, 누가 냈나를 사례마다 확인한다.",
      mentions: ["누가 냈나"],
    },
  ],
};
