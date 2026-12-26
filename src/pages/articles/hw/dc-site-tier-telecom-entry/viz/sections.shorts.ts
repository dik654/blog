import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 본문 대응: overview, black-box, tier-names, mmr, landing
 * (small-case는 tier.shorts.ts, telecom은 telecom.shorts.ts). 숫자는 모두 같은 절의 본문 값이다.
 */
type Tone = ShortNode["tone"];
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const wide = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[0], y: R[row], w: 284, tone });

const ASK = box("ask", "전기 요청", "T−36개월", 0, 0, "accent");
const PERMIT = box("permit", "인허가", "3개월(가정)", 1, 1);
const DIG = box("dig", "착공", "T−27개월", 0, 2, "accent");
const LAND = box("land", "땅 결정", "착공보다 먼저", 1, 2, "warn");

export const DC_SITE_CALENDAR_SHORT: ShortExplainerSpec = {
  id: "dc-site-calendar",
  tag: "전기 일정",
  question: "땅은 언제 정해야 할까?",
  scenes: [
    {
      label: "요청",
      title: "전기는 36개월 전에 요청해야 한다",
      subtitle: "100MW 센터의 달력",
      diagram: { nodes: [ASK], marks: [{ x: 144, y: 230, text: "사용 예정일 T 기준", anchor: "middle", tone: "muted" }], highlight: ["ask"] },
      takeaway: "**전기 요청** 시한은 T의 36개월 전이다",
      narration: "100MW 센터는 사용 예정일 T의 36개월 전까지 한전에 전기 요청을 넣어야 한다.",
      mentions: ["전기 요청", "36개월"],
    },
    {
      label: "착공",
      title: "착공은 27개월 전이다",
      subtitle: "인허가 3개월을 거친다",
      diagram: { nodes: [ASK, PERMIT, DIG], edges: [{ from: "ask", to: "permit" }, { from: "permit", to: "dig" }], highlight: ["dig", "permit"] },
      takeaway: "**착공**은 T의 27개월 전, 9개월 차이",
      narration: "착공은 인허가 3개월을 거쳐 T의 27개월 전이다(가정). 전기 요청이 착공보다 9개월 앞선다.",
      mentions: ["착공", "인허가", "전기 요청", "27개월"],
    },
    {
      label: "땅",
      title: "땅은 그보다도 먼저 정한다",
      subtitle: "착공 전에 정해져 있어야 함",
      diagram: {
        nodes: [ASK, PERMIT, DIG, LAND],
        edges: [{ from: "ask", to: "permit" }, { from: "permit", to: "dig" }, { from: "land", to: "dig" }],
        pulses: [{ from: "land", to: "dig", kind: "request" }],
        highlight: ["land"],
      },
      takeaway: "**땅 결정**이 착공보다 앞서야 한다",
      narration: "착공 전에 땅이 정해져 있어야 하니 땅 결정은 착공보다도 앞선다. 그래서 센터 일은 터를 고르는 데서 시작한다.",
      mentions: ["땅 결정", "착공"],
    },
  ],
};

const POWER = box("power", "전기", "MW와 시기", 0, 0, "accent");
const NET = box("net", "통신", "관로 둘", 1, 0, "accent");
const WATER = box("water", "물", "냉각용", 1, 1, "accent");
const GROUND = box("ground", "땅", "지반·홍수", 0, 1, "accent");
const TIER = box("tier", "등급", "설비와 면적", 0, 2, "accent");

export const DC_SITE_CHECK_SHORT: ShortExplainerSpec = {
  id: "dc-site-check",
  tag: "거르는 순서",
  question: "무엇부터 물어볼까?",
  scenes: [
    {
      label: "전기",
      title: "전기를 가장 먼저 묻는다",
      subtitle: "몇 MW를 언제, 두 회선으로",
      diagram: { nodes: [POWER], marks: [{ x: 144, y: 230, text: "바꿀 수 없는 것부터", anchor: "middle", tone: "muted" }], highlight: ["power"] },
      takeaway: "**전기**가 안 되면 다음으로 가지 않는다",
      narration: "입지 검토는 거르는 순서다. 첫 질문은 전기를 몇 MW, 언제 받고 서로 다른 변전소의 두 회선을 끌 수 있느냐다.",
      mentions: ["전기", "MW"],
    },
    {
      label: "통신",
      title: "통신은 관로가 둘인지 본다",
      subtitle: "서로 다른 방향의 도로",
      diagram: { nodes: [POWER, NET], edges: [{ from: "power", to: "net" }], marks: [{ x: 144, y: 230, text: "건물 밖 관로도 따로", anchor: "middle", tone: "muted" }], highlight: ["net"] },
      takeaway: "**통신**은 관로가 둘이어야 한다",
      narration: "통신은 서로 다른 방향의 도로에서 관로 둘 이상이 들어오는지 본다. 건물 밖 관로가 한 도랑이면 안의 이중화가 소용없다.",
      mentions: ["통신", "관로 둘"],
    },
    {
      label: "물",
      title: "물은 냉각 설계가 증발이면 조건이 된다",
      subtitle: "어디서 얼마나 받나",
      diagram: { nodes: [POWER, NET, WATER], edges: [{ from: "power", to: "net" }, { from: "net", to: "water" }], highlight: ["water"] },
      takeaway: "**냉각용** 물도 입지 조건이 된다",
      narration: "열을 증발로 버리는 설계라면 냉각용 물을 어디서 얼마나 받는지가 입지 조건이다.",
      mentions: ["냉각용", "물"],
    },
    {
      label: "땅",
      title: "지반과 홍수와 지진을 본다",
      subtitle: "지은 뒤에 못 바꾸는 것",
      diagram: { nodes: [POWER, NET, WATER, GROUND], edges: [{ from: "power", to: "net" }, { from: "net", to: "water" }, { from: "water", to: "ground" }], highlight: ["ground"] },
      takeaway: "**지반·홍수**는 도면과 조사서로 확인한다",
      narration: "땅은 지반·홍수와 지진, 용도지역이 허용하는지를 본다. 구체 기준은 확인하지 못해 도면과 지반 조사서로 물어야 한다.",
      mentions: ["지반·홍수", "땅"],
    },
    {
      label: "등급",
      title: "등급이 전기실·기계실 면적을 정한다",
      subtitle: "앞의 네 가지를 담는 그릇",
      diagram: { nodes: [POWER, NET, WATER, GROUND, TIER], edges: [{ from: "power", to: "net" }, { from: "net", to: "water" }, { from: "water", to: "ground" }, { from: "ground", to: "tier" }], highlight: ["tier"] },
      takeaway: "**등급**이 설비와 면적을 정한다",
      narration: "마지막은 등급이다. 같은 100MW라도 어느 등급이냐에 따라 전기실과 기계실의 면적이 달라진다.",
      mentions: ["등급", "면적", "설비"],
    },
  ],
};

const T1 = box("t1", "1단계", "기본 용량", 0, 0);
const T2 = box("t2", "2단계", "예비 구성품", 1, 0);
const T3 = box("t3", "3단계", "동시 정비", 1, 1, "accent");
const T4 = box("t4", "4단계", "결함 허용", 0, 1, "accent");
const NAMES = wide("names", "두 틀의 이름", "Tier · Rated", 2, "warn");

export const DC_SITE_TIER_SHORT: ShortExplainerSpec = {
  id: "dc-site-tier",
  tag: "등급 이름",
  question: "Tier III는 무슨 뜻일까?",
  scenes: [
    {
      label: "1·2",
      title: "아래 두 단계는 기본과 예비다",
      subtitle: "Uptime 설명 페이지의 말",
      diagram: { nodes: [T1, T2], edges: [{ from: "t1", to: "t2" }], marks: [{ x: 144, y: 230, text: "Uptime의 네 단계", anchor: "middle", tone: "muted" }], highlight: ["t1", "t2"] },
      takeaway: "**2단계**는 전력·냉각에 예비를 더한다",
      narration: "1단계는 IT를 받칠 설비가 있는 기본 용량이고, 2단계는 전력과 냉각에 예비 구성품을 더한다.",
      mentions: ["1단계", "2단계"],
    },
    {
      label: "3",
      title: "3단계는 IT를 세우지 않고 정비한다",
      subtitle: "동시 유지보수 가능",
      diagram: { nodes: [T1, T2, T3], edges: [{ from: "t1", to: "t2" }, { from: "t2", to: "t3" }], highlight: ["t3"] },
      takeaway: "**3단계**는 어떤 구성품도 무정지 정비다",
      narration: "3단계는 어떤 구성품이든 IT를 세우지 않고 정비하고 교체한다.",
      mentions: ["3단계"],
    },
    {
      label: "4",
      title: "4단계는 한 사건이 둘을 못 건드린다",
      subtitle: "물리적으로 격리된 독립 계통",
      diagram: { nodes: [T1, T2, T3, T4], edges: [{ from: "t1", to: "t2" }, { from: "t2", to: "t3" }, { from: "t3", to: "t4" }], highlight: ["t4"] },
      takeaway: "**4단계**는 결함 허용에 냉각이 안 끊긴다",
      narration: "4단계는 결함 허용이다. 물리적으로 격리된 독립 계통이라 한 사건이 둘을 못 건드리고 냉각이 끊기지 않아야 한다.",
      mentions: ["4단계", "결함 허용"],
    },
    {
      label: "이름",
      title: "같아 보여도 두 틀은 따로다",
      subtitle: "표준 원문은 확인하지 못함",
      diagram: {
        nodes: [T1, T2, T3, T4, NAMES],
        edges: [{ from: "t1", to: "t2" }, { from: "t2", to: "t3" }, { from: "t3", to: "t4" }],
        highlight: ["names"],
      },
      takeaway: "**Tier · Rated**는 같은 말이 아니다",
      narration: "Tier · Rated, 곧 Uptime의 Tier와 TIA-942의 Rated는 이름이 비슷해도 같은 것으로 놓지 않는다. 소개서의 말이 인증인지 확인해야 한다.",
      mentions: ["Tier · Rated"],
    },
  ],
};

const E1 = box("e1", "인입실 1", "건물 북쪽", 0, 0);
const E2 = box("e2", "인입실 2", "건물 남쪽", 1, 0);
const MMR = wide("mmr", "MMR", "통신사 중립", 1, "accent");
const RACK = box("rack", "입주사 랙", "크로스커넥트", 0, 2);
const CARRIER = box("carrier", "통신사", "고르고 바꿈", 1, 2);

export const DC_SITE_MMR_SHORT: ShortExplainerSpec = {
  id: "dc-site-mmr",
  tag: "통신사 중립",
  question: "통신사는 누가 고를까?",
  scenes: [
    {
      label: "모임",
      title: "여러 통신사의 회선이 한 방에 모인다",
      subtitle: "Meet-Me Room",
      diagram: { nodes: [E1, E2, MMR], edges: [{ from: "e1", to: "mmr" }, { from: "e2", to: "mmr" }], highlight: ["mmr"] },
      takeaway: "**MMR**은 회선이 모이는 방이다",
      narration: "인입실 1과 인입실 2의 회선이 MMR에서 만난다. MMR은 여러 통신사의 회선이 모이는 방이다.",
      mentions: ["MMR", "인입실 1", "인입실 2"],
    },
    {
      label: "접속",
      title: "입주사는 케이블 한 가닥으로 붙는다",
      subtitle: "크로스커넥트",
      diagram: { nodes: [E1, E2, MMR, RACK], edges: [{ from: "e1", to: "mmr" }, { from: "e2", to: "mmr" }, { from: "mmr", to: "rack" }], pulses: [{ from: "mmr", to: "rack", kind: "payload" }], highlight: ["rack"] },
      takeaway: "**크로스커넥트** 한 가닥이 랙까지 잇는다",
      narration: "입주사 랙은 MMR에서 크로스커넥트, 곧 구내 전용 케이블 한 가닥으로 통신사나 다른 입주사에 직접 붙는다.",
      mentions: ["입주사 랙", "크로스커넥트", "MMR"],
    },
    {
      label: "중립",
      title: "센터가 중립이면 통신사를 바꿀 수 있다",
      subtitle: "값과 경로 다양성",
      diagram: { nodes: [E1, E2, MMR, RACK, CARRIER], edges: [{ from: "e1", to: "mmr" }, { from: "e2", to: "mmr" }, { from: "mmr", to: "rack" }, { from: "mmr", to: "carrier" }], highlight: ["carrier"] },
      takeaway: "**통신사**를 고르고 나중에 바꾼다",
      narration: "센터가 특정 통신사의 소유가 아니면 입주사는 통신사를 고르고 나중에 바꿀 수 있어 회선 값과 경로 다양성이 좋아진다.",
      mentions: ["통신사"],
    },
  ],
};

const CENTER = wide("center", "지방 센터", "회선이 올라올 길", 0, "accent");
const BUSAN = box("busan", "부산", "육양국 6", 0, 1, "warn");
const OTHER = box("other", "거제·태안", "각 1", 1, 1);
const OLD = box("old", "낡은 케이블", "24~25년째", 0, 2, "warn");
const NEW = box("new", "새만금", "협약 단계", 1, 2);

export const DC_SITE_LAND_SHORT: ShortExplainerSpec = {
  id: "dc-site-landing",
  tag: "육양국",
  question: "바다 길은 어디서 올까?",
  scenes: [
    {
      label: "몰림",
      title: "육양국은 동남권에 몰려 있다",
      subtitle: "한 칼럼(2026-11-05) 기준",
      diagram: { nodes: [CENTER, BUSAN, OTHER], edges: [{ from: "busan", to: "center" }, { from: "other", to: "center" }], highlight: ["busan", "other"] },
      takeaway: "**부산** 6곳에 거제·태안은 각 1곳",
      narration: "칼럼 기준 육양국은 부산 6, 거제와 태안 각 1이다. 지방 센터는 회선이 올라올 길을 물어야 한다. 합이 8이고 나머지 1개는 칼럼에 없다.",
      mentions: ["부산", "거제·태안", "지방 센터"],
    },
    {
      label: "노후",
      title: "일부 케이블은 설계 수명에 가깝다",
      subtitle: "2001~2002년 개통",
      diagram: { nodes: [CENTER, BUSAN, OTHER, OLD], edges: [{ from: "busan", to: "center" }, { from: "other", to: "center" }, { from: "old", to: "busan" }], highlight: ["old"] },
      takeaway: "**낡은 케이블**은 개통 24~25년째다",
      narration: "같은 칼럼에 따르면 일부 낡은 케이블은 2001~2002년에 개통해 설계 수명 25년에 가깝다. 2026년 기준 24~25년째다.",
      mentions: ["낡은 케이블", "24~25년째"],
    },
    {
      label: "분산",
      title: "새만금 육양국은 아직 협약 단계다",
      subtitle: "착공 2027-01 예정",
      diagram: { nodes: [CENTER, BUSAN, OTHER, OLD, NEW], edges: [{ from: "busan", to: "center" }, { from: "other", to: "center" }, { from: "old", to: "busan" }, { from: "new", to: "other", dashed: true }], highlight: ["new"] },
      takeaway: "**새만금**은 2029년 하반기 개통 목표다",
      narration: "새만금개발청 자료로는 2026-07-08 투자협약, 착공 2027-01 예정, 개통 목표 2029년 하반기다. 2026년 12월 25일 기준 착공은 아직이다.",
      mentions: ["새만금"],
    },
  ],
};
