// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/world-wars-depression-and-mass-states.
 * 장 그림(동원과 참여)의 "전시 동원" 칸(C1·R0)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 100가구와 25·35·25·15는 글의 설명용 가정이고, 연도와 조항 번호는 본문 값 그대로다.
 */
const ZOOM = { path: ["2권 세계사", "동원과 참여", "한 가구가 전시의 여러 일을 떠맡는다"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string): ShortNode => N("record", "기록 한 줄", role, C[0], R[0], "accent");
const HOUSE = (role: string, tone: Tone = "base"): ShortNode => N("house", "100가구", role, C[0], R[1], tone);
const COLONY = (role: string, tone: Tone = "base"): ShortNode => N("colony", "식민지", role, C[1], R[1], tone);
const STATE = (role: string, tone: Tone = "base"): ShortNode => N("state", "국가", role, C[1], R[0], tone);

const TAKE: ShortEdge = { from: "state", to: "house" };
const FROM_COLONY: ShortEdge = { from: "state", to: "colony" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-ww-art",
  tag: "전시 동원",
  question: "전쟁은 누가 떠받쳤나?",
  scenes: [
    {
      label: "시기",
      title: "두 전쟁과 그 사이는 서로 얽혀 있다",
      subtitle: "1914~1945년",
      diagram: { nodes: [REC("1914~1945년"), N("war", "두 세계대전", "식민지·대양까지", C[1], R[0]), N("slump", "대공황", "1929년 시작", C[1], R[1], "warn")], edges: [{ from: "record", to: "war" }, { from: "war", to: "slump", dir: "none" }], zoom: ZOOM, highlight: ["war", "slump"] },
      takeaway: "**두 세계대전** 사이의 **대공황**도 한 흐름이다",
      narration: "두 세계대전은 식민지와 대양까지 이어졌고, 1929년 시작된 대공황은 무역·신용·고용을 함께 줄였다.",
      mentions: ["두 세계대전", "대공황"],
    },
    {
      label: "동원",
      title: "국가가 사람과 물자를 끌어온다",
      subtitle: "징집·주문·배급",
      diagram: { nodes: [REC("한 동원 체계"), STATE("징집·주문·배급", "accent"), HOUSE("노동·식량·세금"), COLONY("병력·원료")], edges: [TAKE, FROM_COLONY], pulses: [{ from: "state", to: "house", kind: "request" }], zoom: ZOOM, highlight: ["state", "colony"] },
      takeaway: "**국가**는 가구와 **식민지**를 함께 동원했다",
      narration: "국가는 사람을 징집하고 군수품을 주문하며 식량을 배급했다. 식민지에서는 병력과 원료를 끌어왔다.",
      mentions: ["국가", "식민지"],
    },
    {
      label: "장부",
      title: "가구 100곳을 네 자리에 적는다",
      subtitle: "설명용 가정",
      diagram: { nodes: [REC("(가정) 100가구"), STATE("징집·주문·배급"), HOUSE("네 칸에 적음", "accent"), N("work", "동원·생산", "25·35가구", C[0], R[2], "store"), N("care", "돌봄·상실", "25·15가구", C[1], R[2], "store")], edges: [TAKE, { from: "house", to: "work" }, { from: "house", to: "care" }], zoom: ZOOM, highlight: ["work", "care"] },
      takeaway: "**100가구**의 네 칸은 서로 겹칠 수 있다",
      narration: "(가정) 100가구 가운데 직접 동원 25가구와 할당 생산 35가구, 돌봄 25가구와 피란·상실 15가구를 적는다. 한 가구가 여러 칸에 겹칠 수 있다.",
      mentions: ["100가구"],
    },
    {
      label: "자리",
      title: "같은 군복, 다른 보상",
      subtitle: "본국과 식민지",
      diagram: { nodes: [REC("자리의 차이"), STATE("보상의 선 긋기"), N("home", "본국 시민", "보상 요구 가능", C[0], R[1], "accent"), COLONY("똑같이 못 받음", "warn")], edges: [{ from: "state", to: "home" }, FROM_COLONY], zoom: ZOOM, highlight: ["home", "colony"] },
      takeaway: "**본국 시민**과 **식민지** 주민의 조건은 달랐다",
      narration: "본국 시민은 연금·투표권 확대·전후 주택을 요구할 수 있었다. 식민지 주민은 같은 물자를 내고도 대표와 보상을 똑같이 받지 못했다.",
      mentions: ["본국 시민", "식민지"],
    },
    {
      label: "남은 것",
      title: "전시 조직은 다음 시기로 넘어간다",
      subtitle: "전쟁 뒤",
      diagram: { nodes: [REC("전쟁이 끝난 뒤"), STATE("민간까지 조절"), N("tool", "행정 수단", "불황 속 확대", C[1], R[1], "store"), N("use", "세 국가 유형", "권리·강제 다름", C[0], R[1])], edges: [{ from: "state", to: "tool" }, { from: "tool", to: "use" }], pulses: [{ from: "state", to: "tool", kind: "payload" }], zoom: ZOOM, highlight: ["tool", "use"] },
      takeaway: "**행정 수단**은 남았고 쓰임은 서로 달랐다",
      narration: "식량 관리·실업 통계·사회보험 같은 행정 수단은 확대됐다. 복지국가·독재국가·식민 국가라는 세 국가 유형은 이를 다른 권리와 강제 아래 썼다.",
      mentions: ["행정 수단", "세 국가 유형"],
    },
    {
      label: "이름",
      title: "세 이름으로 갈라 부른다",
      subtitle: "개념",
      diagram: { nodes: [REC("세 개념"), N("total", "총력전 동원", "일상까지 맞춤", C[1], R[0]), N("cycle", "전간기 불황", "1918~1939년", C[0], R[1]), N("mandate", "위임통치", "연맹의 감독", C[1], R[1], "warn")], edges: [{ from: "record", to: "total" }, { from: "record", to: "cycle" }, { from: "total", to: "mandate", dir: "none" }], zoom: ZOOM, highlight: ["mandate", "cycle"] },
      takeaway: "**위임통치**는 승전국의 외부 통치를 허용했다",
      narration: "총력전 동원, 전간기 불황, 위임통치는 서로 다른 것을 가리킨다. 위임통치는 연맹의 감독 아래 승전국이 맡는 제도였다.",
      mentions: ["총력전 동원", "전간기 불황", "위임통치"],
    },
    {
      label: "요구",
      title: "희생이 요구의 근거가 된다",
      subtitle: "전후의 약속과 대우",
      diagram: { nodes: [REC("전후의 요구"), HOUSE("연금·물가 안정", "accent"), COLONY("자치와 독립", "accent"), N("gap", "약속과 대우", "차이가 남음", C[1], R[2], "warn"), N("act", "파업·봉기", "독립운동의 자원", C[0], R[2], "store")], edges: [{ from: "colony", to: "gap" }, { from: "gap", to: "act" }], pulses: [{ from: "gap", to: "act", kind: "payload" }], zoom: ZOOM, highlight: ["gap", "act"] },
      takeaway: "**약속과 대우**의 차이가 행동의 자원이 됐다",
      narration: "(가정) 100가구 가운데 25가구는 연금을, 35가구는 물가 안정을 요구한다. 식민지 병사와 노동자는 자치와 독립을 요구했고, 약속과 대우의 차이는 파업·봉기·독립운동의 자원이 됐다.",
      mentions: ["100가구", "식민지", "약속과 대우"],
    },
    {
      label: "규약",
      title: "한 문서에 두 규칙이 있다",
      subtitle: "국제연맹 규약",
      diagram: { nodes: [REC("국제연맹 규약"), N("peace", "10·11조", "영토 보전·대응", C[0], R[1]), N("art22", "22조", "승전국 위임통치", C[1], R[1], "warn")], edges: [{ from: "record", to: "peace" }, { from: "record", to: "art22" }], zoom: ZOOM, highlight: ["peace", "art22"] },
      takeaway: "**10·11조**의 평화와 **22조**의 위계가 함께 있다",
      narration: "국제연맹 규약 10·11조는 영토 보전과 전쟁 위험 대응을 약속했다. 22조는 승전국의 위임통치를 정당화했다.",
      mentions: ["국제연맹 규약", "10·11조", "22조"],
    },
    {
      label: "미국",
      title: "미국 자료는 한 지역의 경로다",
      subtitle: "1929~1945년 자료",
      diagram: { nodes: [REC("미국 자료"), N("fed", "연방정부", "일·생활에 깊이", C[1], R[0], "accent"), N("other", "다른 지역", "따로 맞춰 봄", C[1], R[1], "muted")], edges: [{ from: "record", to: "fed" }, { from: "fed", to: "other", dashed: true, dir: "none" }], zoom: ZOOM, highlight: ["fed", "other"] },
      takeaway: "**연방정부**의 확대를 **다른 지역**에 덧씌우지 않는다",
      narration: "미국 자료는 불황 대응과 전시 동원으로 연방정부가 일과 생활에 깊이 들어간 경로를 보여 준다. 다른 지역은 조건이 달랐다.",
      mentions: ["미국 자료", "연방정부", "다른 지역"],
    },
    {
      label: "한계",
      title: "전선 밖의 비용까지 묻는다",
      subtitle: "지역별 사료",
      diagram: { nodes: [REC("남은 질문"), N("map", "유럽 지도", "빠지는 전선", C[1], R[0], "warn"), N("src", "지역별 사료", "누가 언제 셌나", C[1], R[1], "store"), N("count", "사망자 수", "기준마다 다름", C[0], R[1])], edges: [{ from: "record", to: "map" }, { from: "src", to: "count" }], zoom: ZOOM, highlight: ["src", "count"] },
      takeaway: "**사망자 수**도 센 기준부터 확인한다",
      narration: "유럽 지도만으로는 다른 전선과 동원이 빠진다. 사망자 수는 지역별 사료에서 누가 언제 어떻게 셌는지 확인한다.",
      mentions: ["유럽 지도", "지역별 사료", "사망자 수"],
    },
  ],
};
