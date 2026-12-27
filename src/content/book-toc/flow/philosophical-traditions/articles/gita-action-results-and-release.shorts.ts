// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need,
// 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophical-traditions/gita-action-results-and-release.
 * 장 그림 ph-attachment의 "행위와 결실" 칸(222,99)을 확대한다.
 * 주인공은 C0·R0의 ‘주장 한 줄’이고, 둘째 줄에 그 절에서 따지는 주장을 쓴다.
 * 수확 조건 100(35·25·20·20)은 본문이 사고 도구로 둔 가정값이다.
 */
const ZOOM = { path: ["2권 주제와 전통", "집착과 행동", "행위와 결실"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, C[0], R[0], "accent");
/** 분홍 원은 늘 주장에서 이번 장면이 따지는 칸으로 간다. */
const D = (nodes: ShortNode[], to: string, highlight: string[]): ShortDiagram => ({
  nodes,
  edges: [{ from: "claim", to }],
  pulses: [{ from: "claim", to, kind: "request" }],
  highlight,
  zoom: ZOOM,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-gita",
  tag: "행위와 결실",
  question: "결과를 놓고도 일할까?",
  scenes: [
    {
      label: "밭",
      title: "수확을 원해도 다 정할 수는 없다",
      subtitle: "1절 · (가정) 농부의 선택",
      diagram: D([CLAIM("수확은 내 몫"), N("work", "맡은 일", "씨앗·물길", C[1], R[0]), N("world", "못 정함", "비·시장", C[1], R[1], "store")], "world", ["work", "world"]),
      takeaway: "**맡은 일**은 있어도 비와 시장까지 **못 정함**은 남는다",
      narration: "농부는 씨앗을 고르고 물길을 손보는 맡은 일을 할 수 있지만, 비의 양과 시장 가격은 못 정함 쪽에 있다. 수확은 내 몫이라는 주장 한 줄을 여기서부터 따져 본다.",
      mentions: ["맡은 일", "못 정함"],
    },
    {
      label: "두 경로",
      title: "행위는 밖의 결과와 마음의 기대를 남긴다",
      subtitle: "2절 · 의무·행위·결과·집착",
      diagram: D([CLAIM("내 뜻대로 돼야"), N("work", "행동", "파종·관리", C[1], R[0]), N("world", "바깥 결과", "수확", C[1], R[1], "store"), N("hope", "내 몫 기대", "깨지면 포기", C[0], R[1], "warn")], "hope", ["hope"]),
      takeaway: "결과를 **내 몫 기대**로 붙잡으면 깨질 때 포기하기 쉽다",
      narration: "행동하면 바깥 결과가 생기고, 그 결과를 내 뜻대로 가져야 한다는 내 몫 기대도 함께 생긴다. 카르마 요가는 행동은 두고 이 붙잡는 태도를 내려놓는 훈련이다.",
      mentions: ["바깥 결과", "내 몫 기대", "행동"],
      textOnly: ["카르마 요가"], // 이름은 6절 장면에서 상자로 붙인다.
    },
    {
      label: "조건 100",
      title: "수확 조건 100을 장부에 적어 본다",
      subtitle: "3절 · (가정) 설명용 숫자",
      diagram: D([CLAIM("다 내 힘이다"), N("work", "바꿀 몫", "35+25=60", C[1], R[0]), N("world", "못 정할 몫", "20+20=40", C[1], R[1], "store"), N("total", "수확 조건", "100", C[0], R[1])], "world", ["total"]),
      takeaway: "**바꿀 몫**이 60이어도 40은 혼자 결정하지 못한다",
      narration: "수확 조건 100 가운데 밭 준비 35와 지금의 행위 25가 바꿀 몫 60이고, 날씨·토양 20과 사람·시장 20은 못 정할 몫 40이다. 실측 비율이 아니라 설명용 가정이다.",
      mentions: ["수확 조건", "바꿀 몫", "못 정할 몫"],
    },
    {
      label: "두 농부",
      title: "결과를 놓는 것과 무시하는 것은 다르다",
      subtitle: "4절 · (가정) 폭우에 진 두 농부",
      diagram: D([CLAIM("신경 안 쓴다"), N("work", "둘째 농부", "물길 손봄", C[1], R[0]), N("first", "첫 농부", "물길 방치", C[0], R[1], "warn"), N("world", "폭우", "실패할 수 있음", C[1], R[1], "store")], "first", ["work", "first"]),
      takeaway: "**둘째 농부**는 더 챙기면서도 덜 매일 수 있다",
      narration: "첫 농부는 집착이 없다며 물길도 보지 않는다. 둘째 농부는 날씨를 살피고 물길을 손보며, 폭우로 실패해도 자기 존재의 실패로 묶지는 않는다.",
      mentions: ["첫 농부", "둘째 농부", "폭우"],
    },
    {
      label: "업의 사슬",
      title: "행동을 피해도 결과는 남는다",
      subtitle: "5절 · 행위와 무행동",
      diagram: D([CLAIM("안 하면 벗어남"), N("work", "행동", "결과를 낳음", C[1], R[0]), N("first", "행동 피함", "이것도 선택", C[0], R[1], "warn"), N("world", "남는 결과", "다시 행위로", C[1], R[1], "store")], "first", ["first", "world"]),
      takeaway: "**행동 피함**도 가족과 마음에 **남는 결과**가 있다",
      narration: "먹고 돌보고 말하는 일을 완전히 멈출 수는 없고, 행동 피함도 남는 결과를 만든다. 그래서 물음은 행위 자체만이 아니라 그것을 보상받을 성취로 붙잡는 동기로 옮겨 간다.",
      mentions: ["행동 피함", "남는 결과"],
    },
    {
      label: "세 이름",
      title: "세 말을 수확 장부에 붙인다",
      subtitle: "6절 · 『기타』 2·3장의 최소 구분",
      diagram: D([CLAIM("무엇이 매임?"), N("work", "다르마", "요구되는 일", C[1], R[0]), N("first", "결과 집착", "내 소유여야", C[0], R[1], "warn"), N("yoga", "카르마 요가", "붙잡지 않음", C[1], R[1], "accent")], "first", ["first", "yoga"]),
      takeaway: "**결과 집착**은 성과를 내 소유로 만들려는 매임이다",
      narration: "다르마는 질서와 처지에서 요구되는 일이고, 카르마 요가는 열매를 보상으로 붙잡지 않고 행하는 길이며, 결과 집착은 그 반대편의 매임이다. 뜻은 문헌과 학파에 따라 달라진다.",
      mentions: ["다르마", "카르마 요가", "결과 집착"],
    },
    {
      label: "두 장부",
      title: "태도는 100의 칸이 아닌 다른 장부에 있다",
      subtitle: "7절 · 수단을 고르는 자리",
      diagram: D([CLAIM("태도는 장식"), N("work", "조건 장부", "60 + 40", C[1], R[0], "store"), N("first", "성과 독점", "수로 독점", C[0], R[1], "warn"), N("yoga", "더 큰 질서", "남의 비용 봄", C[1], R[1])], "first", ["work", "first"]),
      takeaway: "**성과 독점**과 **더 큰 질서**는 다른 수단을 부를 수 있다",
      narration: "조건 장부의 숫자는 그대로여도, 성과 독점에 매이면 과도한 농약이나 수로 독점을 택할 수 있다. 행위를 더 큰 질서에 놓으면 남의 비용도 판단에 들어오지만 자동으로 보장되지는 않는다.",
      mentions: ["조건 장부", "성과 독점", "더 큰 질서"],
    },
    {
      label: "2.47",
      title: "한 구절의 네 부분을 함께 읽는다",
      subtitle: "8절 · 『바가바드 기타』 2.47",
      diagram: D([CLAIM("결과를 버려라"), N("right", "①② 권한", "행위에만", C[1], R[0]), N("ban", "③④ 말 것", "동기·무행동", C[1], R[1], "warn")], "ban", ["right", "ban"]),
      takeaway: "**③④ 말 것**까지 읽어야 행동 포기로 뒤집히지 않는다",
      narration: "①② 권한은 행위에만 있고 열매에는 없다고 말한다. 이어지는 ③④ 말 것은 열매를 동기로 삼지 말고 무행동에도 집착하지 말라는 당부다. 번역과 주석마다 설명은 다르다.",
      mentions: ["①② 권한", "③④ 말 것"],
    },
    {
      label: "3.19",
      title: "집착 없이 해야 할 행위를 계속한다",
      subtitle: "9절 · 『바가바드 기타』 3.19",
      diagram: D([CLAIM("안 해도 된다"), N("right", "3.19", "해야 할 행위", C[1], R[0]), N("ban", "지고(param)", "해탈로 읽음", C[1], R[1], "store")], "right", ["right", "ban"]),
      takeaway: "**3.19**는 무행동이 아니라 반복되는 수행을 말한다",
      narration: "3.19는 집착 없이 해야 할 행위를 계속하라고 하고, 그렇게 하는 사람은 지고(param)에 이른다고 덧붙인다. 주석 전통은 이를 해탈로 읽지만 길에 대한 설명은 서로 다르다.",
      mentions: ["3.19", "지고(param)"],
    },
    {
      label: "남는 경계",
      title: "내 몫이 아니라는 말이 책임을 지우지 않는다",
      subtitle: "10절 · 쓰면 안 되는 자리",
      diagram: D([CLAIM("내 탓 아니다"), N("harm", "예상한 피해", "외면은 회피", C[1], R[0], "warn"), N("who", "다르마 기준", "누가 정하나", C[1], R[1])], "harm", ["harm", "who"]),
      takeaway: "**예상한 피해**를 외면하면 무집착이 아니라 회피다",
      narration: "예상한 피해를 두고 결과는 내 몫이 아니라고 하면 책임 회피가 된다. 다르마 기준을 누가 정하는지, 맡은 역할 자체가 부당한지도 계속 따져야 한다.",
      mentions: ["예상한 피해", "다르마 기준"],
    },
  ],
};
