// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/human-dispersal-foraging-and-social-networks.
 * 장 그림(1장 먹을거리와 도시)의 "채집과 교환" 칸(C1·R0)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 식량 숫자는 글의 설명용 가정이고, 연대와 거리는 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["2권 세계사", "먹을거리와 도시", "가뭄 뒤 세 경로에서 85를 구했다"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string): ShortNode => N("record", "기록 한 줄", role, C[0], R[0], "accent");
const BAND = (role: string, tone: Tone = "base"): ShortNode => N("band", "이동 집단", role, C[1], R[0], tone);
const NBR = (role: string, tone: Tone = "base"): ShortNode => N("nbr", "이웃 사회망", role, C[1], R[1], tone);
const NEAR = (role: string, tone: Tone = "base"): ShortNode => N("near", "가까운 곳", role, C[0], R[1], tone);
const FAR = (role: string, tone: Tone = "base"): ShortNode => N("far", "계절 장소", role, C[0], R[2], tone);
const SHELL = (role: string, tone: Tone = "store"): ShortNode => N("shell", "바다 조개", role, C[1], R[2], tone);

const HEAD: ShortEdge = { from: "record", to: "band" };
const LINK: ShortEdge = { from: "band", to: "nbr", dir: "both" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-hd-art",
  tag: "채집과 교환",
  question: "식량 위험을 어떻게 나눴나?",
  scenes: [
    {
      label: "오감",
      title: "농경 이전에도 오가며 이어졌다",
      subtitle: "익숙한 곳을 다시 찾는다",
      diagram: { nodes: [REC("먹고 오간 방식"), BAND("계절에 맞춰"), NBR("짝·재료·정보", "accent")], edges: [HEAD, LINK], pulses: [{ from: "record", to: "band", kind: "request" }], zoom: ZOOM, highlight: ["band", "nbr"] },
      takeaway: "**이동 집단**은 아무 데나 떠돌지 않았다",
      narration: "이동 집단은 익숙한 장소를 계절에 맞춰 다시 찾았다. 이웃 사회망을 통해서는 짝과 도구 재료, 정보를 주고받았다.",
      mentions: ["이동 집단", "이웃 사회망"],
    },
    {
      label: "연결",
      title: "장소를 아는 일도 함께 움직인다",
      subtitle: "몸짓과 이야기로 전한다",
      diagram: { nodes: [REC("네 가지 연결"), BAND("장소를 옮김"), N("env", "환경과 계절", "물·식물의 때", C[0], R[1]), NBR("교환 상대"), N("memory", "기억", "이야기·표식", C[0], R[2], "store")], edges: [HEAD, LINK, { from: "env", to: "band" }, { from: "memory", to: "env", dir: "none" }], pulses: [{ from: "env", to: "band", kind: "payload" }], zoom: ZOOM, highlight: ["env", "memory"] },
      takeaway: "**기억**이 있어야 다음 장소를 고른다",
      narration: "환경과 계절에 따라 물과 식물이 있는 곳이 바뀐다. 여러 세대가 전한 기억을 바탕으로 이동 집단이 자리를 옮긴다.",
      mentions: ["환경과 계절", "기억", "이동 집단"],
    },
    {
      label: "100단위",
      title: "평소에는 세 경로가 100을 채운다",
      subtitle: "(가정) 스무 명의 몫",
      diagram: { nodes: [REC("식량 100 (가정)"), BAND("스무 명"), NEAR("60", "accent"), NBR("교환 15"), FAR("25", "accent")], edges: [HEAD, LINK, { from: "near", to: "band" }, { from: "far", to: "near", dir: "none" }], pulses: [{ from: "near", to: "band", kind: "payload" }], zoom: ZOOM, highlight: ["near", "far"] },
      takeaway: "**가까운 곳** 60에 25와 15를 더해 100",
      narration: "(가정) 식량 100 가운데 가까운 곳에서 60, 먼 계절 장소에서 25를 얻고 교환 15를 더한다.",
      mentions: ["가까운 곳", "계절 장소", "교환 15"],
    },
    {
      label: "일정",
      title: "장소를 잇는 일정에 흔적이 남는다",
      subtitle: "강가·해안·고지·숲",
      diagram: { nodes: [REC("남은 물건"), BAND("정해진 때 이동"), N("far", "계절 장소", "강가·해안·고지", C[0], R[1]), NBR("혼인·교환"), SHELL("내륙에서 발견")], edges: [HEAD, LINK, { from: "far", to: "band", dir: "both" }, { from: "nbr", to: "shell", dashed: true }], zoom: ZOOM, highlight: ["shell"] },
      takeaway: "**바다 조개** 하나로 누가 옮겼는지는 모른다",
      narration: "내륙에서 발견된 바다 조개는 이동과 교환을 추정하게 한다. 직접 걸었는지, 선물인지 거래인지는 물건만으로 알 수 없다.",
      mentions: ["바다 조개", "내륙에서 발견"],
    },
    {
      label: "저장고",
      title: "관계와 기억이 흉년을 버티게 한다",
      subtitle: "유지하는 데 비용이 든다",
      diagram: { nodes: [REC("저장 시설이 적음"), BAND("도움을 청함"), N("memory", "기억", "다른 장소를 앎", C[0], R[1], "store"), NBR("방문·선물·의례", "accent")], edges: [HEAD, LINK, { from: "memory", to: "band" }], pulses: [{ from: "band", to: "nbr", kind: "request" }], zoom: ZOOM, highlight: ["memory", "nbr"] },
      takeaway: "**기억**과 관계가 저장고 몫을 일부 맡는다",
      narration: "저장 시설이 작거나 없으면 다른 장소를 아는 기억과 이웃 사회망이 완충 장치가 된다. 대신 방문·선물·의례에 시간과 자원이 든다.",
      mentions: ["기억", "이웃 사회망", "방문·선물·의례"],
    },
    {
      label: "이름",
      title: "흔적과 설명을 갈라 놓는다",
      subtitle: "행동·관계·증거",
      diagram: { nodes: [REC("세 이름"), BAND("계절 이동"), NBR("위험 분담망"), SHELL("대리 지표"), N("hyp", "교환 가설", "경로·연대 확인", C[0], R[2], "warn")], edges: [HEAD, LINK, { from: "shell", to: "hyp", dashed: true }], zoom: ZOOM, highlight: ["shell", "hyp"] },
      takeaway: "**대리 지표**와 **교환 가설**은 같은 말이 아니다",
      narration: "조개가 나왔다는 사실은 대리 지표이고, 이를 교환으로 설명하면 교환 가설이다. 위험 분담망을 말하려면 다른 경로와 연대를 확인해야 한다.",
      mentions: ["대리 지표", "교환 가설", "위험 분담망"],
    },
    {
      label: "가뭄",
      title: "가뭄 뒤 세 경로에서 85를 구했다",
      subtitle: "(가정) 100에서 모자란 15",
      diagram: { nodes: [REC("100 → 85 (가정)"), BAND("시기를 앞당김"), NEAR("60 → 30", "warn"), NBR("교환 15 → 20"), FAR("25 → 35", "accent"), N("gap", "부족 15", "저장·섭취·이동", C[0], R[3], "warn")], edges: [HEAD, LINK, { from: "near", to: "band" }, { from: "far", to: "near", dir: "none" }, { from: "far", to: "gap", dashed: true }], pulses: [{ from: "nbr", to: "band", kind: "payload" }], zoom: ZOOM, highlight: ["near", "gap"] },
      takeaway: "장소와 교환을 늘려도 **부족 15**가 남는다",
      narration: "(가정) 가까운 곳이 60에서 30으로 줄었다. 계절 장소에서 35를 얻고 교환을 20으로 늘려도 부족 15가 남는다.",
      mentions: ["가까운 곳", "계절 장소", "부족 15"],
    },
    {
      label: "단서",
      title: "먼 거리의 자원 이동은 단서다",
      subtitle: "Smithsonian 자료",
      diagram: { nodes: [REC("약 13만 년 전"), BAND("300km 떨어짐"), N("res", "자원 이동", "장거리 흔적", C[1], R[1], "store"), N("mkt", "시장·가격", "확정 못 함", C[0], R[1], "warn")], edges: [HEAD, { from: "band", to: "res" }, { from: "res", to: "mkt", dashed: true }], zoom: ZOOM, highlight: ["res", "mkt"] },
      takeaway: "**자원 이동**만으로 **시장·가격**을 말할 수 없다",
      narration: "약 13만 년 전, 300km 떨어진 집단 사이의 자원 이동 흔적이 소개된다. 그것만으로 시장·가격이 있었다고 할 수는 없다.",
      mentions: ["약 13만 년 전", "자원 이동", "시장·가격"],
    },
    {
      label: "풀씨",
      title: "맷돌 흔적은 식물 가공을 보여 준다",
      subtitle: "UNESCO의 지역 설명",
      diagram: { nodes: [REC("다른 대륙의 단서"), N("lake", "윌란드라", "오스트레일리아", C[1], R[0]), N("mill", "맷돌 흔적", "야생 풀씨 가공", C[1], R[1], "store"), N("age", "연대", "1만8천 년+ 전", C[0], R[1])], edges: [{ from: "record", to: "lake" }, { from: "lake", to: "mill" }, { from: "mill", to: "age", dir: "none" }], zoom: ZOOM, highlight: ["mill"] },
      takeaway: "**맷돌 흔적**은 사냥 밖의 지식을 보여 준다",
      narration: "윌란드라의 맷돌 흔적은 1만8천 년보다 앞선 야생 풀씨 가공을 소개한다. 큰 사냥만으로 살았다는 통념과 맞지 않는다.",
      mentions: ["윌란드라", "맷돌 흔적", "야생 풀씨 가공"],
    },
    {
      label: "한계",
      title: "남은 물건이 생활의 전부는 아니다",
      subtitle: "보존 조건이 고른다",
      diagram: { nodes: [REC("남은 것만 보임"), N("stone", "돌과 뼈", "남기 쉽다", C[1], R[0], "store"), N("wood", "나무와 섬유", "사라지기 쉽다", C[1], R[1], "muted"), N("say", "말과 몸짓", "사라지기 쉽다", C[0], R[1], "muted")], edges: [{ from: "stone", to: "record" }, { from: "wood", to: "record", dashed: true }, { from: "say", to: "record", dashed: true }], zoom: ZOOM, highlight: ["wood", "say"] },
      takeaway: "**돌과 뼈**의 비율이 곧 중요도는 아니다",
      narration: "돌과 뼈는 남기 쉽고 나무와 섬유, 말과 몸짓은 사라지기 쉽다. 남은 비율을 당시의 중요도로 곧바로 읽지 않는다.",
      mentions: ["돌과 뼈", "나무와 섬유", "말과 몸짓"],
    },
  ],
};
