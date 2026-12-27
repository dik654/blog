// 장면 1 overview, 장면 2 two-kinds-of-choice, 장면 3 free-riding, 장면 4 self-governance, 장면 5 coercion, 장면 6 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: polity/collective-choice-problem(1.1). 장 그림(pol-state)의 "공동 부담" 칸(222,25)을 확대한다.
 * 주인공은 장 그림과 같은 "공동 결정" 상자와 분홍 원이다. 숫자(100·10·5명·100명·20·1)는 본문의 가정 값이다.
 */
const ZOOM = { path: ["1권 공동 결정", "국가와 정당성", "공동 부담"], origin: { x: 222, y: 25 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const S = (role: string) => N("state", "공동 결정", role, C[0], R[0], "accent");
const own = N("own", "각자 선택", "점심 메뉴", C[1], R[0], "muted");
const dissent = N("dissent", "반대한 사람", "똑같이 적용", C[1], R[1]);
const good = N("good", "공공재", "못 빼는 것", C[0], R[1]);
const pay = (role = "비용 10") => N("pay", "기여 한 번", role, C[1], R[1]);
const share = N("share", "내 몫", "20 또는 1", C[1], R[2]);
const local = (role = "보이고 또 만남") => N("local", "작은 마을", role, C[0], R[2], "store");
const force = (role = "안 내면 불이익") => N("force", "강제 징수", role, C[0], R[3]);
const holder = (role = "힘의 제어") => N("holder", "누가 쥐나", role, C[1], R[3], "warn");
const gov = N("gov", "정부 공급", "곧 답은 아님", C[1], R[0], "warn");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-choice-head",
  tag: "1.1 공동 부담",
  question: "왜 각자에게 못 맡길까?",
  scenes: [
    {
      label: "개요",
      title: "점심은 각자, 통행 방향은 하나",
      subtitle: "도입 · 두 가지 선택",
      diagram: { nodes: [S("통행 방향"), own, dissent], highlight: ["state"], zoom: ZOOM },
      takeaway: "**공동 결정**은 반대한 사람에게도 똑같이 적용된다",
      narration: "점심 메뉴 같은 각자 선택은 사람마다 달라도 된다. 차를 어느 쪽으로 몰지 정하는 공동 결정은 한 사회에 하나뿐이고 반대한 사람도 따라야 한다.",
      mentions: ["공동 결정", "각자 선택", "반대한 사람"],
    },
    {
      label: "두 기준",
      title: "못 빼놓고, 써도 줄지 않는다",
      subtitle: "부품 1 · 배제와 경합",
      diagram: { nodes: [S("국방"), own, dissent, good], edges: [{ from: "state", to: "good" }], pulses: [{ from: "state", to: "good", kind: "request" }], highlight: ["good"] },
      takeaway: "**공공재**는 돈을 안 낸 사람만 골라 뺄 수 없다",
      narration: "국방은 세금을 안 낸 사람만 빼놓을 수 없고, 한 사람이 더 누려도 남의 몫이 줄지 않는다. 이런 것을 공공재라 부른다.",
      mentions: ["공공재"],
    },
    {
      label: "무임승차",
      title: "나눠 받는 내 몫이 작아진다",
      subtitle: "부품 2 · 혜택 100, 비용 10 (가정)",
      diagram: { nodes: [S("국방"), own, good, pay(), share], edges: [{ from: "state", to: "good", dashed: true }, { from: "good", to: "pay" }, { from: "pay", to: "share" }], pulses: [{ from: "pay", to: "share", kind: "request" }], highlight: ["share"] },
      takeaway: "**내 몫**은 5명이면 20, 100명이면 1이다",
      narration: "기여 한 번에 비용 10이 들고 혜택 100이 생긴다고 하자. 똑같이 나누면 내 몫은 5명일 때 20, 100명일 때 1이라서 큰 집단에서는 내지 않는 쪽이 이득이 된다.",
      mentions: ["기여 한 번", "내 몫"],
    },
    {
      label: "자치",
      title: "서로 보이면 규칙이 버틸 수 있다",
      subtitle: "부품 3 · 조건과 규모",
      diagram: { nodes: [S("수로·어장"), own, good, pay("남이 볼 수 있음"), share, local()], edges: [{ from: "good", to: "pay", dashed: true }, { from: "pay", to: "share", dashed: true }, { from: "share", to: "local" }], pulses: [{ from: "share", to: "local", kind: "request" }], highlight: ["local"] },
      takeaway: "**작은 마을**에서는 강제 없이도 유지되기도 한다",
      narration: "대대로 같은 수로를 쓰는 작은 마을이라면 누가 물을 더 가져갔는지 보이고 내년에도 마주친다. 이런 조건이 맞으면 자치가 유지된 사례가 있지만, 규모가 커지면 조건이 대부분 깨진다.",
      mentions: ["작은 마을"],
    },
    {
      label: "강제",
      title: "걷으면 풀리지만 힘이 남는다",
      subtitle: "부품 4 · 새 문제",
      diagram: { nodes: [S("큰 사회"), own, good, pay("내야 함"), share, local("규모 커지면 깨짐"), force(), holder()], edges: [{ from: "share", to: "local", dashed: true }, { from: "local", to: "force" }, { from: "force", to: "holder" }], pulses: [{ from: "force", to: "holder", kind: "request" }], highlight: ["force", "holder"] },
      takeaway: "**강제 징수** 뒤에는 **누가 쥐나**가 남는다",
      narration: "내지 않는 사람에게서도 걷는 강제 징수는 무임승차 계산을 없앤다. 그런데 걷는 힘은 다른 데에도 쓸 수 있어서, 누가 쥐나와 어떻게 막느냐가 새 문제가 된다.",
      mentions: ["강제 징수", "누가 쥐나"],
    },
    {
      label: "한계",
      title: "시장이 못 해도 정부가 잘하는 건 아니다",
      subtitle: "맺음 · 논증의 범위",
      diagram: { nodes: [S("큰 사회"), gov, good, pay("내야 함"), share, local("규모 커지면 깨짐"), force(), holder("다음 글")], edges: [{ from: "state", to: "gov" }, { from: "force", to: "holder" }], pulses: [{ from: "state", to: "gov", kind: "request" }], highlight: ["gov"] },
      takeaway: "**정부 공급**이 곧 답이라는 것은 아직 보이지 않았다",
      narration: "이 글은 각자에게 맡기면 과소 공급된다는 데까지만 보였다. 정부 공급도 사람이 운영하고 그들에게 유인이 있으니, 누가 쥐나에 답하는 일은 다음 글들의 몫이다.",
      mentions: ["정부 공급", "누가 쥐나"],
    },
  ],
};
