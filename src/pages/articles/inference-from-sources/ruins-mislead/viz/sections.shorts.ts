import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 절 머리 그림. two-cities, what-remains, the-rule, handoff. overview와 using-the-rule은 기존 Viz를 절 맨 앞에 둔다.
// 값과 말은 본문(투키디데스 1권 10절)에 있는 것만 쓴다.

const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, label, role, x: C[col], y: R[row], tone,
});

const sparta = box("sparta", "라케다이몬", "마을이 모임", 0, 0);
const athens = box("athens", "아테네", "겉모습이 큼", 1, 0);
const spartaPower = box("sparta-power", "실제 힘", "땅 5분의 2", 0, 1, "store");
const athensPower = box("athens-power", "읽은 힘", "두 배", 1, 1, "warn");
const guess = box("guess", "뒷사람", "답을 모름", 0, 2, "muted");

export const RUINS_CITIES_SHORT: ShortExplainerSpec = {
  id: "hi-ruins-cities",
  tag: "3.1 두 도시",
  question: "겉모습이 힘을 말해 줄까?",
  scenes: [
    {
      label: "두 도시",
      title: "당대의 두 도시",
      subtitle: "생김새가 다르다",
      diagram: { nodes: [sparta, athens, guess], edges: [{ from: "sparta", to: "athens", dir: "none" }] },
      takeaway: "**라케다이몬**과 아테네는 생김새가 다르다",
      narration: "라케다이몬은 옛 방식대로 마을이 모인 도시이고, 아테네는 눈에 들어오는 겉모습이 크다.",
      mentions: ["라케다이몬", "아테네", "마을", "겉모습"],
    },
    {
      label: "힘의 차이",
      title: "모습과 힘의 어긋남",
      subtitle: "5분의 2와 두 배",
      diagram: {
        nodes: [sparta, athens, spartaPower, athensPower, guess],
        edges: [{ from: "sparta", to: "sparta-power" }, { from: "athens", to: "athens-power" }],
        pulses: [{ from: "sparta", to: "sparta-power", kind: "payload" }],
        highlight: ["sparta-power", "athens-power"],
      },
      takeaway: "땅 **5분의 2**의 도시가 작아 보인다",
      narration: "라케다이몬은 땅의 5분의 2를 차지하고 전체를 이끈다. 반대로 아테네는 겉모습에서 미루면 힘이 두 배로 읽힌다.",
      mentions: ["라케다이몬", "5분의 2", "아테네", "두 배"],
    },
    {
      label: "사고실험",
      title: "답을 아는 문제 만들기",
      subtitle: "뒷사람은 모습만 본다",
      diagram: {
        nodes: [sparta, athens, spartaPower, athensPower, guess],
        edges: [
          { from: "sparta", to: "sparta-power" },
          { from: "athens", to: "athens-power" },
          { from: "sparta-power", to: "guess", dashed: true },
        ],
        pulses: [{ from: "sparta-power", to: "guess", kind: "request" }],
        highlight: ["guess"],
      },
      takeaway: "저자는 답을 알고 **뒷사람**의 오답을 미리 본다",
      narration: "저자는 겉모습과 힘을 둘 다 알고 있었다. 뒷사람은 모습만 보고 힘을 추정해야 하니, 저자는 거기서 나올 오답을 미리 계산해 본 셈이다.",
      mentions: ["뒷사람", "모습", "힘"],
    },
  ],
};

const disaster = box("disaster", "같은 재난", "사람이 떠남", 0, 0, "warn");
const stone = box("stone", "남는 것", "건물 기초", 0, 1, "store");
const lost = box("lost", "사라지는 것", "마을·동맹", 1, 1, "muted");
const big = box("big", "큰 돌 건축", "높여 읽힘", 0, 2, "warn");
const spread = box("spread", "흩어진 삶", "낮춰 읽힘", 1, 2);

export const RUINS_REMAINS_SHORT: ShortExplainerSpec = {
  id: "hi-ruins-remains",
  tag: "3.1 남는 과정",
  question: "폐허는 무엇을 거를까?",
  scenes: [
    {
      label: "재난",
      title: "재난은 두 도시에 같다",
      subtitle: "사람이 살지 않게 된다",
      diagram: { nodes: [disaster, stone], edges: [{ from: "disaster", to: "stone" }], pulses: [{ from: "disaster", to: "stone", kind: "payload" }] },
      takeaway: "같은 재난 뒤에 남는 것은 **건물 기초**다",
      narration: "사람이 떠난 뒤 저자가 남는다고 꼽은 것은 신전과 공공 건물의 기초다.",
      mentions: ["남는 것", "기초"],
    },
    {
      label: "사라짐",
      title: "돌이 아닌 것은 사라진다",
      subtitle: "마을과 사람, 동맹",
      diagram: {
        nodes: [disaster, stone, lost],
        edges: [{ from: "disaster", to: "stone" }, { from: "disaster", to: "lost", dashed: true }],
        pulses: [{ from: "disaster", to: "lost", kind: "request" }],
        highlight: ["lost"],
      },
      takeaway: "**마을·동맹**은 돌로 남지 않는다",
      narration: "흩어진 마을의 규모와 사람의 수, 이끌던 동맹처럼 돌로 지어지지 않은 것은 사라지는 것에 든다.",
      mentions: ["마을", "동맹", "사라지는 것"],
    },
    {
      label: "방향",
      title: "오해의 방향이 도시마다 다르다",
      subtitle: "자료 쪽에서 오는 오차",
      diagram: {
        nodes: [disaster, stone, lost, big, spread],
        edges: [{ from: "disaster", to: "stone" }, { from: "disaster", to: "lost", dashed: true }, { from: "stone", to: "big" }, { from: "lost", to: "spread", dashed: true }],
        pulses: [{ from: "stone", to: "big", kind: "payload" }],
        highlight: ["big", "spread"],
      },
      takeaway: "**큰 돌 건축**은 높게, 흩어진 삶은 낮게 읽힌다",
      narration: "큰 돌 건축은 남는 것이 힘의 표시와 닮아 높여 읽히고, 흩어진 삶은 남는 것이 적어 낮춰 읽힌다.",
      mentions: ["큰 돌 건축", "흩어진 삶", "남는 것"],
    },
  ],
};

const seen = box("seen", "보이는 모습", "성읍 살피기", 0, 0);
const down = box("down", "작아 보임", "깎지 않기", 0, 1, "muted");
const up = box("up", "커 보임", "그대로 안 받기", 1, 1, "warn");
const power = box("power", "힘 따지기", "따로 확인", 1, 0, "accent");
const scale = box("scale", "원정의 규모", "시인과 전승", 0, 2, "muted");

export const RUINS_RULE_SHORT: ShortExplainerSpec = {
  id: "hi-ruins-rule",
  tag: "3.1 저자의 규칙",
  question: "폐허를 어떻게 읽을까?",
  scenes: [
    {
      label: "겉모습",
      title: "성읍만 살펴서는 모자란다",
      subtitle: "보는 일과 따지는 일",
      diagram: {
        nodes: [seen, power, scale],
        edges: [{ from: "seen", to: "power" }],
        pulses: [{ from: "seen", to: "power", kind: "request" }],
      },
      takeaway: "보이는 모습 다음에 **힘 따지기**가 온다",
      narration: "저자는 성읍을 살펴보는 것만으로 만족하지 말고 도시의 힘 따지기를 빼지 말라고 한다.",
      mentions: ["성읍", "힘 따지기"],
    },
    {
      label: "작은 쪽",
      title: "작아 보여도 물리치지 않는다",
      subtitle: "미케나이의 원정",
      diagram: {
        nodes: [seen, power, scale, down],
        edges: [{ from: "seen", to: "power" }, { from: "seen", to: "down" }, { from: "down", to: "scale" }],
        pulses: [{ from: "seen", to: "down", kind: "request" }],
        highlight: ["down"],
      },
      takeaway: "작아 보인다고 전승의 **규모를 깎지 않는다**",
      narration: "미케나이가 작아 보임은 시인과 전승이 전하는 원정의 규모를 물리칠 근거가 되지 않는다.",
      mentions: ["작아 보임", "원정의 규모"],
    },
    {
      label: "큰 쪽",
      title: "커 보여도 그대로 받지 않는다",
      subtitle: "두 방향을 막는다",
      diagram: {
        nodes: [seen, power, scale, down, up],
        edges: [{ from: "seen", to: "power" }, { from: "seen", to: "down" }, { from: "down", to: "scale" }, { from: "power", to: "up" }],
        pulses: [{ from: "power", to: "up", kind: "request" }],
        highlight: ["up"],
      },
      takeaway: "규칙은 **커 보임**과 작아 보임을 함께 막는다",
      narration: "커 보임도 그대로 힘으로 받지 않는다. 한 방향만 보정하는 규칙이었다면 반대쪽 도시에서 더 크게 틀렸을 것이다.",
      mentions: ["커 보임"],
    },
  ],
};

const stoneRemains = box("remains", "남은 돌", "재료·세월", 0, 0);
const gap = box("gap", "지운 자리", "다섯 단", 1, 0, "warn");
const soil = box("soil", "흙", "남지 않음", 0, 1, "muted");
const fill = box("fill", "메운 내용", "다른 경로", 1, 1, "store");
const same = box("same", "같은 자격?", "다음 질문", 1, 2, "accent");

export const RUINS_DELETED_SHORT: ShortExplainerSpec = {
  id: "hi-ruins-deleted",
  tag: "3.2 지워진 자리",
  question: "지운 것도 읽을 수 있을까?",
  scenes: [
    {
      label: "두 길",
      title: "사라지는 길은 하나가 아니다",
      subtitle: "세월과 손",
      diagram: { nodes: [stoneRemains, gap, soil], edges: [{ from: "remains", to: "gap", dir: "none" }] },
      takeaway: "세월만이 아니라 **지운 자리**도 생긴다",
      narration: "이 글의 치우침은 재료와 세월이 만들었다. 누군가 지워 생긴 지운 자리는 다른 경로다.",
      mentions: ["재료", "세월", "지운 자리"],
    },
    {
      label: "메우기",
      title: "다른 경로로 메운 내용",
      subtitle: "돌기둥의 다섯 단",
      diagram: {
        nodes: [stoneRemains, gap, soil, fill],
        edges: [{ from: "remains", to: "gap", dir: "none" }, { from: "gap", to: "fill" }],
        pulses: [{ from: "gap", to: "fill", kind: "payload" }],
        highlight: ["fill"],
      },
      takeaway: "**다섯 단**의 내용을 다른 경로로 메운다면",
      narration: "돌기둥에서 다섯 단이 긁혀 나갔다. 다른 경로로 메운 내용이 있다면 그것을 어떻게 다뤄야 할까?",
      mentions: ["다섯 단", "메운 내용"],
    },
    {
      label: "자격",
      title: "메운 것은 원래 것과 같을까",
      subtitle: "다음 글의 질문",
      diagram: {
        nodes: [stoneRemains, gap, soil, fill, same],
        edges: [{ from: "remains", to: "gap", dir: "none" }, { from: "gap", to: "fill" }, { from: "fill", to: "same" }],
        pulses: [{ from: "fill", to: "same", kind: "request" }],
        highlight: ["same"],
      },
      takeaway: "메운 것이 **같은 자격**인지는 다음에 묻는다",
      narration: "메운 내용이 원래의 것과 같은 자격을 갖는지는 다음 글이 돌기둥의 빈자리에서 묻는다.",
      mentions: ["메운 내용", "같은 자격"],
    },
  ],
};
