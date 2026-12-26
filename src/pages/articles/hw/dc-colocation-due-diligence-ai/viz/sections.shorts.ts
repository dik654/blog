import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개(power-confirmed · floor-load · liquid-boundary · tier · telecom · battery-zone · checklist).
 * overview와 rack-kw는 mw.shorts.ts가 맡는다. 숫자는 본문의 값이고, 1,500kg·5kPa·12kPa·15%는 설명용 가정이다.
 */
type Tone = ShortNode["tone"];
/** 상자 하나: [id, 이름, 역할, 칸, 줄, 색] */
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  tone,
});

export const COLO_POWER_SHORT: ShortExplainerSpec = {
  id: "dc-colo-power",
  tag: "전력 확정",
  question: "전기는 확정된 값일까?",
  scenes: [
    {
      label: "소개서",
      title: "100MW는 계약 값일까 신청 값일까",
      subtitle: "첫 질문은 MW의 상태",
      diagram: {
        nodes: [box("say", "소개서", "전력 확보", 0, 0, "accent"), box("ask", "통보서", "있는가?", 1, 0, "accent"), box("name", "사업자 이름", "아직", 1, 1, "muted")],
        edges: [{ from: "say", to: "ask" }],
        pulses: [{ from: "say", to: "ask", kind: "request" }],
        highlight: ["ask"],
      },
      takeaway: "**전력 확보**라는 말은 **통보서**로 되묻는다",
      narration: "소개서가 전력 확보를 말하면 계통영향평가 통보서가 있는지부터 묻는다. 심사를 통과해야 10MW 이상을 계약할 수 있다.",
      mentions: ["전력 확보", "통보서"],
    },
    {
      label: "서류",
      title: "용량·발급일·유효기간을 받는다",
      subtitle: "유효기간 1년",
      diagram: {
        nodes: [box("say", "소개서", "전력 확보", 0, 0), box("ask", "통보서", "용량·1년", 1, 0), box("name", "사업자 이름", "누구 것인가", 1, 1, "accent")],
        edges: [{ from: "say", to: "ask" }, { from: "ask", to: "name" }],
        pulses: [{ from: "ask", to: "name", kind: "payload" }],
        highlight: ["name"],
      },
      takeaway: "**통보서**의 **사업자 이름**이 빌려줄 쪽이어야 한다",
      narration: "통보서는 받은 사람에게만 효력이 있다. 그래서 용량과 1년 유효기간과 함께, 적힌 사업자 이름이 상면을 빌려줄 쪽인지 확인한다.",
      mentions: ["통보서", "사업자 이름", "1년"],
    },
    {
      label: "증설",
      title: "증설은 평가를 다시 받아야 한다",
      subtitle: "추가 10MW 이상도 대상",
      diagram: {
        nodes: [box("ask", "통보서", "용량·1년", 1, 0), box("name", "사업자 이름", "누구 것인가", 1, 1), box("more", "증설 가능", "받았나?", 0, 1, "accent")],
        edges: [{ from: "ask", to: "name" }, { from: "name", to: "more" }],
        pulses: [{ from: "name", to: "more", kind: "request" }],
        highlight: ["more"],
      },
      takeaway: "**증설 가능**은 평가를 **받았나**까지 묻는다",
      narration: "센터가 증설 가능이라 하면 추가분 평가를 이미 받았나, 앞으로 받을 계획인가를 되묻는다. 새 평가에는 첫 용량이 부하에 들어가 있다.",
      mentions: ["증설 가능", "받았나"],
    },
    {
      label: "회선",
      title: "두 회선은 어느 변전소에서 오는가",
      subtitle: "기본은 같은 변전소의 다른 변압기",
      diagram: {
        nodes: [box("name", "사업자 이름", "누구 것인가", 1, 1), box("more", "증설 가능", "받았나?", 0, 1), box("line", "2회선", "어느 변전소?", 0, 2, "accent")],
        edges: [{ from: "name", to: "more" }, { from: "more", to: "line" }],
        pulses: [{ from: "more", to: "line", kind: "request" }],
        highlight: ["line"],
      },
      takeaway: "**2회선**은 **어느 변전소**인지까지 확인한다",
      narration: "2회선이라는 말만으로는 두 선이 다른 변전소에서 오는지 알 수 없다. 어느 변전소, 어느 변압기인지 문서로 받는다.",
      mentions: ["2회선", "어느 변전소"],
    },
  ],
};

export const COLO_FLOOR_SHORT: ShortExplainerSpec = {
  id: "dc-colo-floor",
  tag: "바닥 하중",
  question: "랙 한 대는 몇 ㎡가 필요할까?",
  scenes: [
    {
      label: "무게",
      title: "랙 1,500kg은 14.7kN으로 누른다",
      subtitle: "1,500kg은 가정",
      diagram: {
        nodes: [box("rack", "랙", "1,500kg", 0, 0, "accent"), box("force", "누르는 힘", "약 14.7kN", 1, 0, "accent"), box("limit", "허용값", "아직", 0, 1, "muted")],
        edges: [{ from: "rack", to: "force" }],
        pulses: [{ from: "rack", to: "force", kind: "payload" }],
        highlight: ["force"],
      },
      takeaway: "**랙** 1,500kg의 **누르는 힘**은 약 14.7kN이다",
      narration: "랙 한 대를 1,500kg으로 가정하면 바닥을 누르는 힘은 9.80665를 곱해 약 14.7kN이다.",
      mentions: ["랙", "누르는 힘", "14.7kN"],
    },
    {
      label: "5kPa",
      title: "허용값 5kPa면 2.9㎡가 필요하다",
      subtitle: "14.7 ÷ 5",
      diagram: {
        nodes: [box("force", "누르는 힘", "약 14.7kN", 1, 0), box("limit", "허용값", "5kPa", 0, 1, "accent"), box("area", "필요 면적", "약 2.9㎡", 1, 1, "accent")],
        edges: [{ from: "limit", to: "area" }, { from: "force", to: "area" }],
        pulses: [{ from: "force", to: "area", kind: "payload" }],
        highlight: ["area"],
      },
      takeaway: "**5kPa**면 랙 한 대에 **2.9㎡**가 필요하다",
      narration: "허용값이 5kPa라면 14.7을 5로 나눠 랙 한 대의 필요 면적은 약 2.9㎡가 된다. 허용값은 가정이다.",
      mentions: ["5kPa", "2.9㎡", "필요 면적"],
    },
    {
      label: "12kPa",
      title: "12kPa면 1.2㎡로 줄어든다",
      subtitle: "허용값이 낮으면 랙 수가 깎인다",
      diagram: {
        nodes: [box("force", "누르는 힘", "약 14.7kN", 1, 0), box("limit", "허용값", "12kPa", 0, 1, "accent"), box("area", "필요 면적", "약 1.2㎡", 1, 1, "accent")],
        edges: [{ from: "limit", to: "area" }, { from: "force", to: "area" }],
        pulses: [{ from: "limit", to: "area", kind: "payload" }],
        highlight: ["limit", "area"],
      },
      takeaway: "**12kPa**면 **1.2㎡**, 그래서 면적을 함께 묻는다",
      narration: "허용값이 12kPa면 필요 면적은 약 1.2㎡다. 같은 방이라도 허용값이 낮으면 랙 사이를 비워야 하니 어느 면적에 대한 값인지 함께 받는다.",
      mentions: ["12kPa", "1.2㎡", "필요 면적"],
    },
  ],
};

export const COLO_LIQUID_SHORT: ShortExplainerSpec = {
  id: "dc-colo-liquid",
  tag: "수냉 경계",
  question: "시설 물은 어디까지 올까?",
  scenes: [
    {
      label: "시설 물",
      title: "찬물이 랙 가까이까지 올 수 있나",
      subtitle: "온도·유량·압력·수질·CDU",
      diagram: {
        nodes: [box("water", "시설 물", "랙 근처까지?", 0, 0, "accent"), box("cdu", "CDU", "누구 것?", 1, 0, "accent"), box("ban", "약관", "아직", 1, 1, "muted")],
        edges: [{ from: "water", to: "cdu" }],
        pulses: [{ from: "water", to: "cdu", kind: "payload" }],
        highlight: ["water", "cdu"],
      },
      takeaway: "**시설 물**과 **CDU**의 주인을 먼저 묻는다",
      narration: "수냉 랙을 받는다면 시설 물이 랙 가까이까지 오는지, 열을 물로 옮기는 CDU가 센터 것인지 입주자 것인지 확인한다.",
      mentions: ["시설 물", "CDU"],
    },
    {
      label: "약관",
      title: "약관이 랙 근처 물을 막을 수 있다",
      subtitle: "ASHRAE TC 9.9 2021년 백서",
      diagram: {
        nodes: [box("water", "시설 물", "랙 근처까지?", 0, 0), box("cdu", "CDU", "누구 것?", 1, 0), box("ban", "약관", "랙 근처 물 금지", 1, 1, "warn")],
        edges: [{ from: "water", to: "cdu" }, { from: "cdu", to: "ban" }],
        pulses: [{ from: "cdu", to: "ban", kind: "request" }],
        highlight: ["ban"],
      },
      takeaway: "**약관**에 **랙 근처 물 금지**가 있는지 본다",
      narration: "건물이 물을 받아 줄 수 있어도 약관에 랙 근처 물 금지가 있으면 수냉을 쓸 수 없다. 누수 손해를 누가 지는지도 문서로 받는다.",
      mentions: ["약관", "랙 근처 물 금지"],
    },
    {
      label: "남는 열",
      title: "수냉이어도 열 일부는 공기로 나간다",
      subtitle: "130kW의 15%는 가정",
      diagram: {
        nodes: [box("cdu", "CDU", "누구 것?", 1, 0), box("ban", "약관", "랙 근처 물 금지", 1, 1), box("air", "남는 열", "19.5kW 공조", 0, 1, "accent")],
        edges: [{ from: "cdu", to: "ban" }, { from: "cdu", to: "air" }],
        pulses: [{ from: "cdu", to: "air", kind: "payload" }],
        highlight: ["air"],
      },
      takeaway: "**남는 열** **19.5kW**를 식힐 공조가 필요하다",
      narration: "가정으로 130kW 랙의 15%가 공기로 나가면 남는 열이 19.5kW다. 랙마다 그만큼의 공조가 따로 있어야 한다.",
      mentions: ["남는 열", "19.5kW"],
    },
  ],
};

export const COLO_TIER_SHORT: ShortExplainerSpec = {
  id: "dc-colo-tier",
  tag: "등급",
  question: "Tier III급은 인증일까?",
  scenes: [
    {
      label: "문장",
      title: "인증서와 급이라는 표현은 다르다",
      subtitle: "인증은 Uptime만 준다는 주장",
      diagram: {
        nodes: [box("say", "Tier III급", "센터의 표현", 0, 0, "warn"), box("cert", "인증서", "Uptime 발급", 1, 0, "accent"), box("draw", "구성도", "아직", 1, 1, "muted")],
        edges: [{ from: "say", to: "cert", dir: "none", dashed: true }],
        highlight: ["cert"],
      },
      takeaway: "**인증서**가 없으면 **Tier III급**은 표현이다",
      narration: "Tier 인증은 Uptime Institute만 줄 수 있다고 기관이 밝힌다. 인증서가 없는 Tier III급은 센터가 쓴 표현이다.",
      mentions: ["Tier III급", "인증서"],
    },
    {
      label: "구성도",
      title: "자기 표현이면 구성도를 직접 읽는다",
      subtitle: "Tier III은 배전 경로까지 이중",
      diagram: {
        nodes: [box("say", "Tier III급", "센터의 표현", 0, 0), box("cert", "인증서", "Uptime 발급", 1, 0), box("draw", "구성도", "배전 이중?", 1, 1, "accent")],
        edges: [{ from: "say", to: "cert", dir: "none", dashed: true }, { from: "cert", to: "draw" }],
        pulses: [{ from: "cert", to: "draw", kind: "request" }],
        highlight: ["draw"],
      },
      takeaway: "**구성도**로 **배전 이중**인지 확인한다",
      narration: "인증서가 있으면 범위를 보고, 없으면 구성도를 받아 직접 읽는다. Tier III 수준이라면 배전 이중 경로여서 IT를 세우지 않고 정비한다.",
      mentions: ["구성도", "배전 이중"],
    },
    {
      label: "냉각",
      title: "냉각도 같은 등급인지 묻는다",
      subtitle: "AI 랙은 냉각이 끊기면 위험",
      diagram: {
        nodes: [box("cert", "인증서", "Uptime 발급", 1, 0), box("draw", "구성도", "배전 이중?", 1, 1), box("cool", "냉각", "UPS 연결?", 0, 1, "accent")],
        edges: [{ from: "cert", to: "draw" }, { from: "draw", to: "cool" }],
        pulses: [{ from: "draw", to: "cool", kind: "request" }],
        highlight: ["cool"],
      },
      takeaway: "**냉각**이 **UPS 연결**인지도 따로 묻는다",
      narration: "냉각 펌프와 CDU가 UPS 연결인지, 정전 뒤 냉동기가 정상 온도로 돌아오는 데 얼마나 걸리는지를 확인한다.",
      mentions: ["냉각", "UPS 연결"],
    },
  ],
};

export const COLO_TELECOM_SHORT: ShortExplainerSpec = {
  id: "dc-colo-telecom",
  tag: "회선",
  question: "회선은 몇 갈래로 올까?",
  scenes: [
    {
      label: "관로",
      title: "한 도랑의 두 관로는 함께 끊긴다",
      subtitle: "물리적으로 다른 경로를 묻는다",
      diagram: {
        nodes: [box("a", "관로 A", "인입실 1", 0, 0, "accent"), box("b", "관로 B", "인입실 2", 1, 0, "accent"), box("isp", "통신사", "아직", 0, 1, "muted")],
        highlight: ["a", "b"],
      },
      takeaway: "**관로 A**와 **관로 B**는 다른 길이어야 한다",
      narration: "인입 관로 A와 관로 B가 물리적으로 다른 경로로 들어오고 각각 다른 인입실로 가는지가 첫 번째 질문이다.",
      mentions: ["관로 A", "관로 B"],
    },
    {
      label: "통신사",
      title: "어떤 통신사를 얼마에 쓸 수 있나",
      subtitle: "크로스커넥트 요금과 기간",
      diagram: {
        nodes: [box("a", "관로 A", "인입실 1", 0, 0), box("b", "관로 B", "인입실 2", 1, 0), box("isp", "통신사", "몇 곳?", 0, 1, "accent")],
        edges: [{ from: "a", to: "isp" }],
        pulses: [{ from: "a", to: "isp", kind: "request" }],
        highlight: ["isp"],
      },
      takeaway: "**통신사**가 **몇 곳**이고 바꿀 수 있는지 본다",
      narration: "입주한 통신사가 몇 곳인지, 크로스커넥트의 요금과 개통 기간은 어떤지, 통신사를 바꿀 자유가 있는지 확인한다.",
      mentions: ["통신사", "몇 곳"],
    },
    {
      label: "지연",
      title: "수도권 밖이면 왕복 지연을 잰다",
      subtitle: "실측값으로 받는다",
      diagram: {
        nodes: [box("a", "관로 A", "인입실 1", 0, 0), box("isp", "통신사", "몇 곳?", 0, 1), box("rtt", "왕복 지연", "실측값", 1, 1, "accent")],
        edges: [{ from: "a", to: "isp" }, { from: "isp", to: "rtt" }],
        pulses: [{ from: "isp", to: "rtt", kind: "payload" }],
        highlight: ["rtt"],
      },
      takeaway: "**왕복 지연**은 **실측값**으로 받는다",
      narration: "수도권 밖 센터라면 교환 지점과 해외 회선까지의 왕복 지연을 실측값으로 받는다. 서비스가 지연에 민감하면 입지를 뒤집을 수 있다.",
      mentions: ["왕복 지연", "실측값"],
    },
  ],
};

export const COLO_BATTERY_SHORT: ShortExplainerSpec = {
  id: "dc-colo-battery",
  tag: "배터리",
  question: "배터리는 어디에 있을까?",
  scenes: [
    {
      label: "종류",
      title: "종류와 방부터 묻는다",
      subtitle: "납축전지인지 리튬이온인지",
      diagram: {
        nodes: [box("kind", "배터리", "종류?", 0, 0, "accent"), box("room", "배터리실", "분리됐나?", 1, 0, "accent"), box("cut", "선별 차단", "아직", 0, 1, "muted")],
        edges: [{ from: "kind", to: "room" }],
        pulses: [{ from: "kind", to: "room", kind: "request" }],
        highlight: ["kind", "room"],
      },
      takeaway: "**배터리** 종류와 **배터리실** 분리를 묻는다",
      narration: "배터리가 납축전지인지 리튬이온인지, 배터리실이 전산실과 분리된 방인지부터 확인한다.",
      mentions: ["배터리", "배터리실"],
    },
    {
      label: "차단",
      title: "불이 나면 어디까지 끊기는가",
      subtitle: "구역 단위의 선별 차단",
      diagram: {
        nodes: [box("kind", "배터리", "종류?", 0, 0), box("room", "배터리실", "분리됐나?", 1, 0), box("cut", "선별 차단", "구역 단위", 0, 1, "accent")],
        edges: [{ from: "kind", to: "room" }, { from: "room", to: "cut" }],
        pulses: [{ from: "room", to: "cut", kind: "request" }],
        highlight: ["cut"],
      },
      takeaway: "**선별 차단**이 **구역 단위**로 되는지 본다",
      narration: "불이 났을 때 구역 단위로 골라 전원을 끊는 선별 차단이 되는지를 묻는다.",
      mentions: ["선별 차단", "구역 단위"],
    },
    {
      label: "점검",
      title: "최근 점검 결과를 문서로 받는다",
      subtitle: "소방청 163개소 조사 계획",
      diagram: {
        nodes: [box("room", "배터리실", "분리됐나?", 1, 0), box("cut", "선별 차단", "구역 단위", 0, 1), box("doc", "점검 결과", "문서로", 1, 1, "accent")],
        edges: [{ from: "room", to: "cut" }, { from: "cut", to: "doc" }],
        pulses: [{ from: "cut", to: "doc", kind: "payload" }],
        highlight: ["doc"],
      },
      takeaway: "**점검 결과**와 지적 사항을 **문서로** 받는다",
      narration: "가장 최근 화재안전점검 결과와 지적 사항을 문서로 달라고 한다. 랙 단위 전원 잠금 절차가 합의됐는지도 확인한다.",
      mentions: ["점검 결과", "문서로"],
    },
  ],
};

export const COLO_CHECKLIST_SHORT: ShortExplainerSpec = {
  id: "dc-colo-check",
  tag: "점검표",
  question: "빈칸은 무엇을 뜻할까?",
  scenes: [
    {
      label: "질문",
      title: "질문마다 받을 문서의 모양을 정한다",
      subtitle: "전력부터 입지까지",
      diagram: {
        nodes: [box("q", "되물을 것", "한 줄씩", 0, 0, "accent"), box("doc", "받을 답", "문서 모양", 1, 0, "accent"), box("blank", "빈칸", "아직", 0, 1, "muted")],
        edges: [{ from: "q", to: "doc" }],
        pulses: [{ from: "q", to: "doc", kind: "request" }],
        highlight: ["doc"],
      },
      takeaway: "**되물을 것**마다 **받을 답**의 모양이 있다",
      narration: "점검표의 줄마다 되물을 것과 받을 답의 문서 모양을 적어 센터를 같은 줄에서 비교한다.",
      mentions: ["되물을 것", "받을 답"],
    },
    {
      label: "빈칸",
      title: "말로만 받은 답은 빈칸으로 둔다",
      subtitle: "점수표가 아니다",
      diagram: {
        nodes: [box("q", "되물을 것", "한 줄씩", 0, 0), box("doc", "받을 답", "문서 모양", 1, 0), box("blank", "빈칸", "말로만 답", 0, 1, "warn")],
        edges: [{ from: "q", to: "doc" }, { from: "q", to: "blank" }],
        pulses: [{ from: "q", to: "blank", kind: "request" }],
        highlight: ["blank"],
      },
      takeaway: "**빈칸**은 **말로만 답**한 자리다",
      narration: "말로만 답한 항목은 빈칸으로 표시한다. 어느 센터가 어디서 답을 아꼈는지 드러난다.",
      mentions: ["빈칸", "말로만 답"],
    },
    {
      label: "협상",
      title: "빈칸이 협상의 목록이 된다",
      subtitle: "가중치는 정하지 않는다",
      diagram: {
        nodes: [box("doc", "받을 답", "문서 모양", 1, 0), box("blank", "빈칸", "말로만 답", 0, 1), box("deal", "협상 목록", "더 요구", 1, 1, "accent")],
        edges: [{ from: "blank", to: "deal" }],
        pulses: [{ from: "blank", to: "deal", kind: "payload" }],
        highlight: ["deal"],
      },
      takeaway: "**빈칸**이 그대로 **협상 목록**이다",
      narration: "비어 있는 칸은 협상 목록이 되어 무엇을 더 요구할지 알려 준다. 칸마다의 가중치는 용도에 따라 달라 정하지 않는다.",
      mentions: ["협상 목록", "빈칸"],
    },
  ],
};
