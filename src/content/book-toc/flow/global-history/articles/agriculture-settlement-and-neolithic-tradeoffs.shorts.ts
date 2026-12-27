// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/agriculture-settlement-and-neolithic-tradeoffs.
 * 장 그림(1장 먹을거리와 도시)의 "파종과 비축" 칸(C1·R1)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 곡물 숫자는 글의 설명용 가정이고, 연대와 층 수는 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["2권 세계사", "먹을거리와 도시", "흉년에는 비축한 곡물을 꺼낸다"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REC = (role: string): ShortNode => N("record", "기록 한 줄", role, 0, 0, "accent");
const link = (from: string, to: string): ShortEdge => ({ from, to });
const tie = (from: string, to: string): ShortEdge => ({ from, to, dir: "none", dashed: true });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-neo-art",
  tag: "파종과 비축",
  question: "농경은 무엇을 바꿨나?",
  scenes: [
    {
      label: "시작",
      title: "돌봄과 머묾은 같은 날 시작하지 않았다",
      subtitle: "하루아침의 혁명이 아니다",
      diagram: { nodes: [REC("긴 변화"), N("care", "식물·동물", "돌보고 고름", 1, 0), N("stay", "오래 머묾", "따로 시작", 1, 1)], edges: [link("record", "care"), tie("care", "stay")], zoom: ZOOM, highlight: ["care", "stay"] },
      takeaway: "**식물·동물** 돌봄과 **오래 머묾**은 따로 시작했다",
      narration: "각지의 사람들은 식물·동물을 오래 돌보고 골랐다. 오래 머묾이 같은 날 함께 시작된 것은 아니다.",
      mentions: ["식물·동물", "오래 머묾"],
    },
    {
      label: "다섯",
      title: "저장과 밀집은 또 다른 변화다",
      subtitle: "함께 움직여도 같지 않다",
      diagram: { nodes: [REC("다섯 요소"), N("care", "돌봄·선택", "특성이 달라짐", 1, 0), N("stay", "정착", "농경 없이도", 1, 1), N("store", "저장", "다음 철로", 0, 1, "store"), N("dense", "인구 밀도", "분업과 감염", 0, 2, "warn")], edges: [link("record", "care"), tie("care", "stay"), link("stay", "store"), tie("store", "dense")], zoom: ZOOM, highlight: ["store", "dense"] },
      takeaway: "**저장**은 권한을, **인구 밀도**는 감염 부담도 만든다",
      narration: "저장은 식량을 다음 철로 옮기지만 창고를 누가 쥐느냐는 문제를 만든다. 인구 밀도가 높아지면 분업이 쉬워지고 감염 부담도 커진다.",
      mentions: ["저장", "인구 밀도"],
    },
    {
      label: "100",
      title: "거둔 100을 다 먹지는 못한다",
      subtitle: "(가정) 첫해의 곡물",
      diagram: { nodes: [REC("수확 100 (가정)"), N("eat", "지금 소비", "65", 1, 0, "accent"), N("keep", "남기는 몫", "종자15·비축20", 1, 1, "store")], edges: [link("record", "eat"), tie("eat", "keep")], pulses: [{ from: "record", to: "eat", kind: "payload" }], zoom: ZOOM, highlight: ["eat", "keep"] },
      takeaway: "**남기는 몫** 35는 지금 먹을 수 없다",
      narration: "(가정) 수확 100 가운데 지금 소비는 65다. 남기는 몫은 종자 15와 비축 20이다.",
      mentions: ["지금 소비", "남기는 몫"],
    },
    {
      label: "의존",
      title: "투자가 쌓일수록 떠나기 어렵다",
      subtitle: "정착이 남긴 것",
      diagram: { nodes: [REC("머무는 마을"), N("house", "집과 창고", "노동이 쌓임", 1, 0, "store"), N("leave", "떠나는 비용", "점점 커짐", 1, 1, "warn")], edges: [link("record", "house"), link("house", "leave")], zoom: ZOOM, highlight: ["house", "leave"] },
      takeaway: "**집과 창고**가 늘면 **떠나는 비용**도 커진다",
      narration: "집과 창고, 공동 시설에 노동이 쌓이면 돌봄과 지식 축적은 쉬워진다. 대신 떠나는 비용이 커진다.",
      mentions: ["집과 창고", "떠나는 비용"],
    },
    {
      label: "여유",
      title: "식량이 늘어도 여유가 꼭 늘지는 않는다",
      subtitle: "이익과 위험의 몫",
      diagram: { nodes: [REC("생산 증가"), N("risk", "노동·질병", "계절에 몰림", 1, 0, "warn"), N("base", "교환과 기술", "이어 갈 기반", 1, 1, "store"), N("who", "누구 몫?", "이익과 위험", 0, 1, "accent")], edges: [link("record", "risk"), tie("risk", "base"), link("record", "who")], zoom: ZOOM, highlight: ["risk", "who"] },
      takeaway: "이익과 위험이 **누구 몫?**인지 함께 본다",
      narration: "생산 증가는 노동·질병 부담과 함께 올 수 있다. 교환과 기술의 기반도 생긴다. 누구 몫?인지 따져야 한다.",
      mentions: ["노동·질병", "교환과 기술", "누구 몫?"],
    },
    {
      label: "이름",
      title: "긴 과정, 의존, 손익을 나눠 부른다",
      subtitle: "이름 셋",
      diagram: { nodes: [REC("이름 셋"), N("dom", "작물·가축화", "긴 과정", 1, 0), N("dep", "정착 의존", "이동 비용 증가", 1, 1), N("bal", "전환의 손익", "이익과 비용", 0, 1, "accent")], edges: [link("record", "dom"), tie("dom", "dep"), link("record", "bal")], zoom: ZOOM, highlight: ["dom", "dep", "bal"] },
      takeaway: "**작물·가축화**는 한순간의 사건이 아니다",
      narration: "작물·가축화는 특성이 바뀌는 긴 과정이다. 정착 의존과 전환의 손익은 따로 부른다.",
      mentions: ["작물·가축화", "정착 의존", "전환의 손익"],
    },
    {
      label: "흉년",
      title: "흉년에는 비축한 곡물을 꺼낸다",
      subtitle: "(가정) 수확 50",
      diagram: { nodes: [REC("흉년 수확 50"), N("stock", "비축 20", "합쳐 70", 1, 0, "store"), N("seed", "종자 15", "남길까?", 1, 1), N("food", "먹을 몫 55", "누가 먼저?", 0, 1, "accent")], edges: [link("record", "stock"), link("stock", "seed"), link("seed", "food")], pulses: [{ from: "stock", to: "seed", kind: "payload" }], zoom: ZOOM, highlight: ["stock", "food"] },
      takeaway: "**종자 15**를 남기면 **먹을 몫 55**다",
      narration: "(가정) 흉년 수확 50에 비축 20을 더하면 70이다. 종자 15를 남긴 먹을 몫 55는 배급 규칙이 나눈다.",
      mentions: ["비축 20", "종자 15", "먹을 몫 55"],
    },
    {
      label: "유적",
      title: "차탈회위크에는 거주 층이 겹쳐 있다",
      subtitle: "UNESCO의 설명",
      diagram: { nodes: [REC("물질 흔적"), N("layer", "18개 층", "BC 7400~6200", 1, 0, "store"), N("roof", "붙어 있는 집", "지붕 출입", 1, 1), N("equal", "평등의 증명", "아니다", 0, 1, "warn")], edges: [link("record", "layer"), tie("layer", "roof"), tie("record", "equal")], zoom: ZOOM, highlight: ["layer", "roof", "equal"] },
      takeaway: "**붙어 있는 집**은 **평등의 증명**이 아니다",
      narration: "동쪽 언덕의 18개 층은 오래 머문 생활을 보여 준다. 붙어 있는 집의 배치가 평등의 증명은 아니다.",
      mentions: ["18개 층", "붙어 있는 집", "평등의 증명"],
    },
    {
      label: "비교",
      title: "결과가 컸다고 갑작스러웠던 것은 아니다",
      subtitle: "MIT 강의의 질문",
      diagram: { nodes: [REC("비교 질문"), N("size", "결과의 크기", "컸다", 1, 0), N("speed", "변화의 속도", "오래 겹침", 1, 1, "accent"), N("many", "여러 지역", "다른 순서", 0, 1, "store")], edges: [link("record", "size"), tie("size", "speed"), link("record", "many")], zoom: ZOOM, highlight: ["size", "speed", "many"] },
      takeaway: "**결과의 크기**와 **변화의 속도**는 다른 질문이다",
      narration: "결과의 크기가 컸다고 변화의 속도가 빨랐던 것은 아니다. 여러 지역은 서로 다른 순서로 변했다.",
      mentions: ["결과의 크기", "변화의 속도", "여러 지역"],
    },
    {
      label: "한계",
      title: "한 원인이나 한 방향으로 읽지 않는다",
      subtitle: "몸의 흔적과 도구",
      diagram: { nodes: [REC("판정의 한계"), N("body", "몸의 흔적", "원인을 나눔", 1, 0, "warn"), N("city", "인구와 도시", "개선과 다름", 1, 1), N("stone", "돌도구", "지식도 기술", 0, 1, "store")], edges: [link("record", "body"), tie("body", "city"), link("record", "stone")], zoom: ZOOM, highlight: ["body", "city", "stone"] },
      takeaway: "**몸의 흔적**은 농경 하나로 설명되지 않는다",
      narration: "몸의 흔적은 식단·노동·밀집·불평등으로 나눠 따진다. 인구와 도시의 증가는 생활 개선과 다르고, 돌도구 시대의 지식도 기술이다.",
      mentions: ["몸의 흔적", "인구와 도시", "돌도구"],
    },
  ],
};
