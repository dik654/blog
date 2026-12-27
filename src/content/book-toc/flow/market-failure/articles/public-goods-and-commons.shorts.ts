// 장면 1 overview, 장면 2 vertical-sum, 장면 3 revelation, 장면 4 congestion, 장면 5 excluding, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "빠진 비용", "가로등"], origin: { x: 222, y: 99 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "가로등", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-lamps",
  tag: "함께 쓰는 물건",
  question: "몇 개가 있어야 좋을까?",
  scenes: [
    {
      label: "하나",
      title: "첫 가로등을 혼자 세울 사람이 있을까",
      subtitle: "한 개에 9 (가정)",
      diagram: compare("첫 가로등", "세 사람의 몫",
        ["가 혼자", "가치 6"], ["셋이 함께", "6 + 4 + 2"],
        ["손해 3", "6 − 9 = −3"], ["이득 3", "12 − 9 = 3"]),
      takeaway: "혼자서는 손해인데 **셋이 함께** 누리는 가치는 비용보다 크다",
      narration: "가 혼자 세우면 손해 3을 본다. 나와 다가 얻는 몫은 가보다 작다. 셋이 함께 누리면 가치는 12다. 누가 돈을 낼까?",
      mentions: ["가 혼자", "셋이 함께"],
    },
    {
      label: "두 번째",
      title: "같은 불빛을 누리는 세 사람의 몫을 더한다",
      subtitle: "가로등 한 개에 9 (가정)",
      diagram: compare("한 개 더 설치", "세로로 더함",
        ["둘째", "5 + 3 + 2 = 10"], ["셋째", "4 + 2 + 1 = 7"],
        ["이득 1", "10 − 9 = 1"], ["손해 2", "7 − 9 = −2"]),
      takeaway: "**둘째**에서 얻는 가치는 10이고 셋째는 7이다. 둘까지 세운다",
      narration: "둘째를 세우면 비용을 빼고도 1이 남는다. 셋째에서는 사람마다 얻는 몫이 줄어 세 사람의 이득을 합쳐도 9가 안 된다.",
      mentions: ["둘째", "셋째"],
    },
    {
      label: "신고",
      title: "신고한 금액을 어떻게 쓸까",
      subtitle: "신고 합계 9부터 설치 (가정)",
      diagram: compare("가의 답", "각자의 부담",
        ["신고액만큼", "둘째의 가치 5"], ["똑같이 걷기", "셋째의 가치 4"],
        ["4로 낮춤", "4를 내고 5를 얻음"], ["6으로 높임", "3을 내고 4를 얻음"]),
      takeaway: "**가의 답**은 돈을 걷는 방법에 따라 반대로 기운다",
      narration: "신고액만큼 받으면 가는 5를 4로 줄여 말할 이유가 있다. 똑같이 걷기로 하면 4를 6으로 높여서 설치를 이끌어 낼 수 있다.",
      mentions: ["신고액만큼", "똑같이 걷기"],
    },
    {
      label: "호수",
      title: "다섯째 배가 들어오면 누구에게 남을까",
      subtitle: "배 한 척에 4 (가정)",
      diagram: compare("배 한 척 추가", "다른 배의 손해",
        ["다섯째 배", "7 − 4 = 3"], ["기존 네 척", "한 척마다 1 감소"],
        ["새 배의 몫", "3"], ["전체의 변화", "3 − 4 = −1"]),
      takeaway: "**다섯째 배**가 얻는 3보다 기존 네 척이 잃는 4가 크다",
      narration: "다섯째 배의 주인은 자기에게 남을 3을 보고 들어온다. 기존 네 척은 합쳐서 4를 잃는다. 그래서 전체 이득은 16에서 15로 줄어든다.",
      mentions: ["다섯째 배", "기존 네 척"],
    },
    {
      label: "요금",
      title: "돈을 낸 쪽만 쓸 수 있게 하면",
      subtitle: "입어료와 설치비 비교 (가정)",
      diagram: compare("요금 부과", "두 가지 결과",
        ["호수", "입어료 4"], ["가로등 두 개", "모두 같은 요금"],
        ["배 네 척", "8 − 4 − 4 = 0"], ["최대 수입 14", "비용 18에 미달"]),
      takeaway: "**호수**에는 알맞은 수만 들어오지만 가로등 두 개의 비용은 못 채운다",
      narration: "호수에서는 입어료를 4로 정해 배 네 척만 받는다. 가로등 두 개에 같은 요금을 매기면 최대 수입 14로도 18을 못 채운다.",
      mentions: ["배 네 척", "최대 수입 14"],
    },
    {
      label: "판단",
      title: "누가 그 숫자를 알아내고 집행할까",
      subtitle: "앞의 두 예 (가정)",
      diagram: compare("필요한 정보", "계산과 결정",
        ["가로등", "각자가 얻는 몫"], ["호수", "남의 몫 감소"],
        ["두 개 설치", "어떻게 걷나"], ["네 척 허용", "누가 정하나"]),
      takeaway: "**두 개 설치**와 네 척 허용이 좋다는 계산 뒤에도 질문이 남는다",
      narration: "가로등은 몇 개가 좋은지 알아도 누가 얼마를 낼지는 남는다. 호수에서도 누가 규칙을 정하고 지킬지 따로 봐야 한다. 한쪽만 정보를 가진 경우는 어떨까?",
      mentions: ["가로등", "호수"],
    },
  ],
};
