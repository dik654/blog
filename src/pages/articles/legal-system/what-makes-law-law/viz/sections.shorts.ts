import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 장면마다 상자를 하나씩 더하고, 앞 상자에서 새 상자로 분홍 원이 간다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[1] },
  { id: "c", x: C[1], y: R[1] },
  { id: "d", x: C[1], y: R[2] },
  { id: "e", x: C[0], y: R[2] },
] as const;
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
type Text = Omit<ShortScene, "diagram">;

function flow(start: Box, steps: readonly (readonly [Box, Text])[]): ShortScene[] {
  return steps.map(([, text], index) => {
    const boxes = [start, ...steps.slice(0, index + 1).map(([box]) => box)];
    const last = boxes.length - 1;
    return {
      ...text,
      diagram: {
        nodes: boxes.map(([label, role, tone], i) => ({
          ...SLOTS[i],
          label,
          role,
          tone: tone ?? (i === last ? "accent" : "base"),
        })),
        edges: boxes.slice(1).map((_, i) => ({ from: SLOTS[i].id, to: SLOTS[i + 1].id })),
        pulses: [{ from: SLOTS[last - 1].id, to: SLOTS[last].id, kind: "request" }],
        highlight: [SLOTS[last].id],
      },
    };
  });
}

export const OPEN_FLOW: ShortExplainerSpec = {
  id: "pl-law-open",
  tag: "세 질문",
  question: "고지서에 무엇을 물을까?",
  scenes: flow(["10만 원 요구", "가정 사례"], [
    [["법적 효력", "출처와 절차"], {
      label: "효력", title: "누가 어떤 절차로 만들었는지 묻는다", subtitle: "첫째 질문",
      takeaway: "**법적 효력**은 권한과 절차를 본다",
      narration: "10만 원 요구가 권한을 받은 기관에서 정해진 절차로 나왔는지 확인한다. 이것이 법적 효력의 질문이다.",
      mentions: ["법적 효력", "10만 원 요구"],
    }],
    [["법치의 작동", "미리 맞추기"], {
      label: "법치", title: "사람이 미리 알고 행동할 수 있는지 묻는다", subtitle: "둘째 질문",
      takeaway: "**법치의 작동**은 공개, 명확, 장래, 집행 일치를 본다",
      narration: "적법하게 만든 규칙이라도 미리 알 수 없으면 행동을 맞추기 어렵다. 법치의 작동은 법적 효력과 따로 확인한다.",
      mentions: ["법치의 작동", "법적 효력"],
    }],
    [["도덕 정당성", "권리·공정·공익"], {
      label: "정당성", title: "내용이 옳고 따를 이유가 있는지는 별도다", subtitle: "셋째 질문",
      takeaway: "세 질문은 이어져 있지만 **서로 대신하지 않는다**",
      narration: "앞의 두 질문에 답해도 속도 제한과 금액이 공정한지는 남는다. 도덕 정당성은 따로 묻는다.",
      mentions: ["도덕 정당성"],
    }],
  ]),
};

export const COMMAND_FLOW: ShortExplainerSpec = {
  id: "pl-law-command",
  tag: "법과 협박",
  question: "불이익만으로 가를까?",
  scenes: flow(["개인 문자", "돈을 내라", "warn"], [
    [["고지서", "불이익도 있음"], {
      label: "불이익", title: "두 요구 모두 따르지 않으면 불이익이 있다", subtitle: "힘의 크기는 구분선이 아니다",
      takeaway: "**불이익**이 있다는 것만으로는 갈리지 않는다",
      narration: "개인 문자도 고지서도 돈을 요구하고 불이익을 말한다. 힘을 쓸 수 있다는 점만 보아서는 둘을 나눌 수 없다.",
      mentions: ["개인 문자", "고지서", "불이익"],
    }],
    [["앞선 규칙", "누가·조건·절차"], {
      label: "근거", title: "고지서는 앞서 정한 규칙과 권한을 가리킨다", subtitle: "담당자도 범위에 묶인다",
      takeaway: "**앞선 규칙**이 있어 근거와 절차를 다툴 수 있다",
      narration: "고지서는 누가, 어떤 조건에서, 얼마를, 어떤 절차로 부과하는지 정한 앞선 규칙을 가리켜야 한다.",
      mentions: ["고지서", "앞선 규칙"],
    }],
    [["개별 결정", "판결·허가·고지"], {
      label: "개별", title: "한 사람에게 향한 결정도 법적일 수 있다", subtitle: "일반 규칙과 권한 아래에서",
      takeaway: "**개별 결정**이라는 이유로 협박이 되지는 않는다",
      narration: "판결, 허가 조건, 세금 고지 같은 개별 결정도 일반 규칙에 따라 권한 있는 기관이 내렸다면 법적일 수 있다.",
      mentions: ["개별 결정"],
    }],
    [["권한 부여", "계약·유언·회사"], {
      label: "권한", title: "법은 벌만 정하지 않고 권한도 준다", subtitle: "명령 모형이 놓치는 규칙",
      takeaway: "**권한 부여** 규칙은 벌의 명령으로 다 설명되지 않는다",
      narration: "계약을 맺고 유언을 남기고 회사를 세우고 새 규칙을 만드는 권한 부여도 법의 일이다.",
      mentions: ["권한 부여"],
    }],
  ]),
};

export const JUDGE_FLOW: ShortExplainerSpec = {
  id: "pl-law-judge",
  tag: "세 판단",
  question: "검사 결과를 어떻게 읽을까?",
  scenes: flow(["고지서", "세 번 검사"], [
    [["효력과 법치", "둘 다 있음"], {
      label: "둘 다", title: "효력도 법치도 있으면 행동을 맞출 수 있다", subtitle: "정의는 아직 별도",
      takeaway: "**효력과 법치**가 있어도 내용이 정의로운지는 모른다",
      narration: "효력과 법치가 모두 있으면 법체계 안의 유효한 규칙이고 시민이 미리 행동을 맞출 수 있다. 내용의 정의는 따로 본다.",
      mentions: ["효력과 법치"],
    }],
    [["법치 약함", "효력은 있음", "warn"], {
      label: "법치 약함", title: "근거는 있는데 행동 안내가 무너질 수 있다", subtitle: "숨김·소급·자의적 집행",
      takeaway: "**법치 약함**은 효력이 없다는 말과 다르다",
      narration: "권한과 절차의 근거는 있지만 숨겨진 규칙, 소급 적용, 자의적 집행이 있으면 법치 약함으로 적는다.",
      mentions: ["법치 약함"],
    }],
    [["효력 없음", "근거 없음", "warn"], {
      label: "효력 없음", title: "합리적으로 보여도 근거가 없으면 다르다", subtitle: "그 체계 안의 판단",
      takeaway: "**효력 없음**이면 그 체계의 법적 요구로 보기 어렵다",
      narration: "공개적이고 합리적으로 보이는 요구라도 권한이나 절차의 근거가 없으면 효력 없음으로 판단한다.",
      mentions: ["효력 없음"],
    }],
    [["내적 도덕성", "풀러의 논의"], {
      label: "내적 도덕", title: "공개된 규칙은 사람을 판단하는 존재로 대한다", subtitle: "행정 효율만의 문제가 아니다",
      takeaway: "풀러는 이를 법의 **내적 도덕성** 논의에 놓았다",
      narration: "시민이 이유를 이해하고 행동을 정할 수 있게 대하는 방식이라는 점에서, 풀러는 여덟 원칙을 내적 도덕성 논의에 놓았다.",
      mentions: ["내적 도덕성"],
    }],
  ]),
};

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "pl-law-rest",
  tag: "남는 질문",
  question: "확인 뒤에 무엇이 남나?",
  scenes: flow(["고지서", "효력·법치 확인"], [
    [["해석 질문", "62km와 오차"], {
      label: "해석", title: "일반 문장과 개별 사건 사이가 남는다", subtitle: "측정 오차와 긴급 피난",
      takeaway: "효력을 확인해도 **해석 질문**은 끝나지 않는다",
      narration: "시속 62km가 측정 오차를 고려해도 위반인지, 긴급 피난 중인 운전자에게도 같은지 하는 해석 질문이 남는다.",
      mentions: ["해석 질문"],
    }],
    [["규칙과 기준", "다음 글"], {
      label: "다음 글", title: "적용의 문제는 다음 글에서 잇는다", subtitle: "1.2로 이어짐",
      takeaway: "해석의 구간은 **규칙과 기준**에서 다룬다",
      narration: "일반 문장을 개별 사건에 적용하는 구간은 다음 글인 규칙과 기준이 이어받는다.",
      mentions: ["규칙과 기준"],
    }],
    [["복종 의무", "왜 따라야 하나"], {
      label: "복종", title: "부당한 규칙에 따를 의무는 따로 묻는다", subtitle: "이름만으로 정당성은 없다",
      takeaway: "법적 효력만으로 **복종 의무**가 정해지지 않는다",
      narration: "법적 효력은 이 체계가 무엇을 법으로 다루는지에 답한다. 복종 의무가 있는지는 혼자 해결하지 못한다.",
      mentions: ["복종 의무"],
    }],
  ]),
};

export const REVIEW_FLOW: ShortExplainerSpec = {
  id: "pl-law-try",
  tag: "새 사례",
  question: "세 판단을 직접 해 볼까?",
  scenes: flow(["세 판단", "효력·법치·도덕"], [
    [["사례 하나", "권한 없는 집행"], {
      label: "사례 1", title: "공개됐지만 권한이 없는 규칙", subtitle: "답을 먼저 예측한다",
      takeaway: "**사례 하나**에서 효력과 법치를 각각 적는다",
      narration: "권한 없는 공무원이 완벽하게 공개된 규칙을 만들어 집행했다면 세 판단은 어떻게 될까? 이것이 사례 하나다.",
      mentions: ["사례 하나", "세 판단"],
    }],
    [["사례 둘", "단속 뒤 공개"], {
      label: "사례 2", title: "적법하지만 뒤늦게 공개한 규칙", subtitle: "통과와 실패를 나눈다",
      takeaway: "**사례 둘**은 어느 판단에서 걸릴까?",
      narration: "시의회가 적법하게 만든 규칙을 단속 뒤에 처음 공개했다. 사례 둘에서는 통과하는 판단과 실패하는 판단을 나눠 본다.",
      mentions: ["사례 둘"],
    }],
    [["사례 셋", "차별 규칙"], {
      label: "사례 3", title: "조건을 모두 갖춘 차별 규칙", subtitle: "정당성을 왜 따로 묻나",
      takeaway: "**사례 셋**에서 남는 질문을 말로 적어 본다",
      narration: "법적 효력과 법치의 조건을 모두 갖춘 차별 규칙을 보고도 왜 도덕적 정당성을 따로 물어야 할까? 사례 셋이다.",
      mentions: ["사례 셋"],
    }],
  ]),
};
