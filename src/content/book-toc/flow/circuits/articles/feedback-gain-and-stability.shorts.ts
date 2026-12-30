// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 loop, 장면 8 source-gain, 장면 9 delay, 장면 10 margin, 장면 11 limits
import type { ShortExplainerSpec, ShortNode, ShortEdge } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: circuits/feedback-gain-and-stability.
 * 주인공은 1 V 입력이 도는 한 바퀴(입력 → 비교 → 증폭 장치 → 출력 → 되돌림 → 비교)이고, 상자 자리는 장면이 바뀌어도 같다.
 * 숫자는 모두 글에 있는 교육용 가정과 그 계산값이다.
 */
type Tone = ShortNode["tone"];
const SLOT = {
  in: { x: C[0], y: R[0] },
  top: { x: C[1], y: R[0] },
  cmp: { x: C[0], y: R[1] },
  amp: { x: C[1], y: R[1] },
  back: { x: C[0], y: R[2] },
  out: { x: C[1], y: R[2] },
  left: { x: C[0], y: R[3] },
  right: { x: C[1], y: R[3] },
} as const;
const box = (id: keyof typeof SLOT, label: string, role: string, tone?: Tone): ShortNode => ({ id, label, role, ...SLOT[id], tone });
const input = box("in", "입력", "1 V");
const loopEdges: readonly ShortEdge[] = [
  { from: "in", to: "cmp" },
  { from: "cmp", to: "amp" },
  { from: "amp", to: "out" },
  { from: "out", to: "back" },
  { from: "back", to: "cmp" },
];
const loop = (cmp: string, amp: string, out: string, back: string, extra: readonly ShortNode[] = [], highlight: readonly string[] = []) => ({
  nodes: [input, box("cmp", "비교", cmp), box("amp", "증폭 장치", amp), box("out", "출력", out), box("back", "되돌림", back), ...extra],
  edges: loopEdges,
  highlight,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-fbk",
  tag: "되먹임",
  question: "되돌리면 무엇이 바뀔까?",
  scenes: [
    {
      label: "질문",
      title: "100배 장치에서 약 9.09 V를 얻는다",
      subtitle: "1절 · 100배 장치와 10배 목표",
      diagram: {
        nodes: [input, box("amp", "증폭 장치", "100배"), box("out", "출력", "약 9.09 V", "accent")],
        edges: [{ from: "in", to: "amp" }, { from: "amp", to: "out" }],
        highlight: ["out"],
      },
      takeaway: "원하는 배율은 약 10배인데 **증폭 장치**는 100배다",
      narration: "입력 1 V를 100배 키우는 증폭 장치가 있다. 장치를 바꾸지 않고 출력 일부를 되돌려 빼면 출력이 약 9.09 V에 머문다(가정).",
      mentions: ["입력", "증폭 장치", "출력"],
    },
    {
      label: "한 바퀴",
      title: "출력의 일부가 비교하는 곳으로 돌아온다",
      subtitle: "2절 · 남은 차이만 키운다",
      diagram: loop("남은 차이", "차이 × 100", "약 9.09 V", "출력의 10%", [], ["cmp", "back"]),
      takeaway: "**되돌림**이 커지면 키울 차이가 줄어든다",
      narration: "비교는 입력에서 되돌림을 빼고, 증폭 장치는 남은 차이만 키운다. 출력이 커지면 빼는 값도 커져 남은 차이가 줄어든다.",
      mentions: ["비교", "되돌림", "남은 차이"],
    },
    {
      label: "사례",
      title: "1 V에서 10/11 V를 빼면 1/11 V가 남는다",
      subtitle: "3절 · 10%를 돌려보내는 사례",
      diagram: loop("≈0.090909 V", "100배", "≈9.0909 V", "≈0.90909 V", [box("left", "10 V 가정", "차이가 0 V", "warn")], ["left"]),
      takeaway: "**10 V 가정**은 차이를 0으로 만들어 맞지 않는다",
      narration: "출력을 100/11 V로 두면 10%인 10/11 V가 돌아온다. 입력에서 이 값을 빼면 1/11 V, 약 0.090909 V가 남는다. 반면 10 V 가정에서는 차이가 0 V라 출력도 0 V가 된다.",
      mentions: ["출력", "10 V 가정"],
    },
    {
      label: "검산",
      title: "비교에서 뺀 값과 되돌려 얻은 값이 같다",
      subtitle: "4절 · 안정된 값의 검산",
      diagram: loop("1−10/11", "100 × 1/11", "100/11 V", "10/11 V", [], ["cmp", "back"]),
      takeaway: "**비교**와 **되돌림**의 숫자가 서로 맞아야 한다",
      narration: "비교할 때 남은 1/11 V를 100배 하면 출력은 100/11 V다. 이 값에 0.1을 곱하면 처음에 뺀 되돌림 전압 10/11 V가 다시 나온다.",
      mentions: ["비교", "되돌림"],
    },
    {
      label: "두 질문",
      title: "배율을 맞춰도 늦게 전달되면 흔들릴 수 있다",
      subtitle: "5절 · 빼기 부호와 지연",
      diagram: loop("입력−되돌림", "100배", "약 9.09 V", "출력의 10%", [box("left", "더하기", "차이가 커짐", "warn"), box("right", "늦는 전달", "흔들림 위험", "warn")], ["left", "right"]),
      takeaway: "**더하기**와 **늦는 전달**은 따로 따져야 한다",
      narration: "비교에서 더하기로 바꾸면 출력이 커질수록 차이도 커진다. 빼기로 연결해도 늦는 전달이 있으면 흔들림을 키울 수 있다.",
      mentions: ["더하기", "늦는 전달"],
    },
    {
      label: "이름",
      title: "한 바퀴의 비율이 루프 이득이다",
      subtitle: "6절 · A, β, e에 이름 붙이기",
      diagram: loop("e=r−βy", "A=100", "y", "β=0.1", [box("top", "루프 이득", "Aβ=10", "accent")], ["top"]),
      takeaway: "빼도록 이으면 음의 되먹임, 한 바퀴 비율은 **루프 이득**이다",
      narration: "비교 뒤 차이를 e, 증폭 배율을 A, 되돌리는 비율을 β라 적는다. 증폭 장치와 되돌림을 한 바퀴 지난 비율 Aβ=10이 루프 이득이다.",
      mentions: ["루프 이득", "되돌림", "증폭 장치"],
    },
    {
      label: "폐루프",
      title: "전체 배율은 100/11, 약 9.09다",
      subtitle: "7절 · 두 식을 하나로 푼다",
      diagram: loop("e=r−βy", "y=Ae", "약 9.09 V", "β=0.1", [box("top", "루프 이득", "Aβ=10"), box("left", "폐루프 이득", "100/11", "accent")], ["left"]),
      takeaway: "**폐루프 이득**은 A/(1+Aβ)로 정해진다",
      narration: "e=r−βy와 y=Ae를 합쳐 출력÷입력을 풀면 A/(1+Aβ)다. 루프 이득 10에서 폐루프 이득은 100/11≈9.09다.",
      mentions: ["폐루프 이득", "루프 이득"],
    },
    {
      label: "오차",
      title: "목표 10배에서 1/11이 모자란다",
      subtitle: "8절 · 자료의 식으로 읽는 오차",
      diagram: loop("남은 차이", "A=100", "9.09배", "β=0.1", [box("left", "목표 1/β", "10배"), box("right", "모자란 몫", "약 9.09%", "warn")], ["left", "right"]),
      takeaway: "유한한 장치는 **목표 1/β**에서 **모자란 몫**을 남긴다",
      narration: "같은 식을 (1/β)/(1+1/(Aβ))로 쓰면 목표 1/β는 10배이고, 모자란 몫은 1/11인 약 9.09%다.",
      mentions: ["목표 1/β", "모자란 몫"],
    },
    {
      label: "두 지연",
      title: "루프 크기 1인 곳은 약 78.2 rad/s다",
      subtitle: "9절 · 두 경계와 교차 조건",
      diagram: loop("남은 차이", "두 지연", "늦게 변함", "β=0.1", [box("left", "두 경계", "10·100 rad/s", "muted"), box("right", "교차 속도", "78.2 rad/s", "accent")], ["right"]),
      takeaway: "**두 경계**를 넣고 |Aβ|=1인 **교차 속도**를 찾는다",
      narration: "증폭 장치에 10·100 rad/s 두 경계를 넣는다(가정). 루프 크기가 1이 되는 교차 속도는 β=0.1일 때 약 78.2 rad/s다.",
      mentions: ["두 경계", "교차 속도", "증폭 장치"],
    },
    {
      label: "여유",
      title: "β=0.1은 59.3°, β=0.5는 27.9°가 남는다",
      subtitle: "10절 · −180°까지 남은 각도",
      diagram: loop("남은 차이", "두 지연", "늦게 변함", "β=0.1", [box("top", "β=0.5", "여유 27.9°", "warn"), box("left", "루프 위상", "−120.7°"), box("right", "위상 여유", "59.3°", "accent")], ["top", "right"]),
      takeaway: "**되돌림**이 세지면 **위상 여유**가 줄어든다",
      narration: "교차점에서 루프 위상은 약 −120.7°이므로 위상 여유는 약 59.3°다. 되돌림을 β=0.5로 키우면 27.9°만 남는다.",
      mentions: ["루프 위상", "위상 여유", "β=0.5", "되돌림"],
    },
    {
      label: "한계",
      title: "부하가 지연을 더하면 다시 확인해야 한다",
      subtitle: "11절 · 모델 밖의 조건",
      diagram: loop("남은 차이", "선형 모델", "포화 가능", "β=0.1", [box("left", "부하·포화", "모델 밖", "warn"), box("right", "실제 확인", "루프·계단", "accent")], ["left", "right"]),
      takeaway: "**위상 여유** 숫자만으로 안정성을 선언하지 않는다",
      narration: "부하·포화는 모델에 없어서 위상 여유 숫자가 달라질 수 있다. 실제 확인에서는 루프 응답과 계단 입력 뒤의 흔들림을 함께 본다.",
      mentions: ["부하·포화", "실제 확인"],
      // 위상 여유는 앞 장면의 값이고, 이 장면은 그 값을 벗어나게 하는 조건을 그린다.
      textOnly: ["위상 여유"],
    },
  ],
};
