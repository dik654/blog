// 장면 1 overview, 장면 2 two-timings, 장면 3 cost-comparison, 장면 4 interpretation, 장면 5 gaps-and-analogy, 장면 6 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: legal-system/rules-standards-and-interpretation. 장 그림(law-validity)의 "규칙과 기준" 칸(222,99)을 확대한다.
 * 주인공은 장 그림과 같은 "사건 한 건"(빙판길 시속 95km, 가정)이고 분홍 원이 그 사건의 이동을 보인다.
 * 숫자는 모두 글에 있는 값이다: 제정 비용 1000, 어긋남 2, 판단 비용 12, 20건 1040 대 240, 100건, 500건 2000 대 6000, m=8이면 250건.
 */
const ZOOM = { path: ["1권 규범과 권리", "효력과 해석", "규칙과 기준"], origin: { x: 222, y: 99 }, sourceView: { x: 0, y: -37, w: 288, h: 272 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CASE = (role: string) => N("req", "사건 한 건", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-rsi-head",
  tag: "규칙과 기준",
  question: "답을 언제 정할까?",
  scenes: [
    {
      label: "두 문장",
      title: "같은 95km/h가 문장에 따라 갈린다",
      subtitle: "1절 · 답을 정하는 시점 (가정)",
      diagram: {
        nodes: [CASE("빙판길 95km/h"), N("s10", "100km/h 선", "위반 아님", C[1], R[0]), N("s11", "안전한 속도", "위반일 수도", C[1], R[1])],
        edges: [{ from: "req", to: "s10" }, { from: "req", to: "s11" }],
        pulses: [{ from: "req", to: "s10", kind: "request" }],
        highlight: ["s10", "s11"],
        zoom: ZOOM,
      },
      takeaway: "**100km/h 선**과 **안전한 속도**는 답을 정하는 때가 다르다",
      narration: "빙판길을 시속 95km로 달린 사건 한 건이 있다. 100km/h 선을 넘지 말라는 문장이면 위반이 아니지만, 안전한 속도로 달리라는 문장이면 노면과 시야를 확인한 뒤 위반이라고 판단할 수도 있다.",
      mentions: ["사건 한 건", "100km/h 선", "안전한 속도"],
      textOnly: ["규칙", "기준"],
    },
    {
      label: "두 시점",
      title: "행동 전에 정하면 규칙, 뒤에 정하면 기준",
      subtitle: "2절 · 구체화하는 시점",
      diagram: {
        nodes: [CASE("빙판길 95km/h"), N("s10", "규칙", "행동 전에 정함", C[1], R[0], "accent"), N("s11", "기준", "사건 뒤 평가", C[1], R[1], "accent"), N("s01", "계기판", "결과를 앎", C[0], R[1]), N("s02", "사실 조사", "노면·시야", C[0], R[2])],
        edges: [{ from: "s01", to: "s10" }, { from: "s02", to: "s11" }],
        pulses: [{ from: "s02", to: "s11", kind: "request" }],
        highlight: ["s01", "s02"],
      },
      takeaway: "**규칙**은 결과를 미리 알리고 **기준**은 사정을 살핀다",
      narration: "행동 전에 내용을 정해 둔 규칙 아래에서는 운전자가 계기판으로 결과를 미리 안다. 사건 뒤에 내용을 구체화하는 기준은 사실 조사를 거쳐야 하고, 같은 조사가 사건마다 되풀이된다.",
      mentions: ["규칙", "기준", "계기판", "사실 조사"],
    },
    {
      label: "비용",
      title: "사안 수가 늘면 더 싼 쪽이 바뀐다",
      subtitle: "3절 · 가상의 비용 장부",
      diagram: {
        nodes: [CASE("사안 수를 셈"), N("s10", "규칙 총비용", "1000+n×2", C[1], R[0]), N("s11", "기준 총비용", "n×12", C[1], R[1]), N("s01", "20건", "1040 대 240", C[0], R[1]), N("s12", "500건", "2000 대 6000", C[1], R[2])],
        edges: [{ from: "s01", to: "s11" }],
        pulses: [{ from: "s01", to: "s11", kind: "request" }],
        marks: [{ x: 66, y: 247, text: "갈림은 100건" }],
        highlight: ["s01", "s12"],
      },
      takeaway: "**20건**에서는 기준이, **500건**에서는 규칙이 싸다",
      narration: "제정 비용 1000, 건당 어긋남 2, 건당 판단 비용 12라고 두면 20건에서는 1040 대 240, 500건에서는 2000 대 6000이고 갈림은 100건이다. 어긋남이 8로 커지면 갈림은 250건으로 밀린다.",
      mentions: ["20건", "500건", "100건"],
      textOnly: ["규칙", "기준"],
    },
    {
      label: "해석",
      title: "숫자를 적어도 말의 범위는 남는다",
      subtitle: "4절 · 회색 지대와 해석 근거",
      diagram: {
        nodes: [CASE("빙판길 95km/h"), N("s10", "숫자 100", "바로 비교", C[1], R[0]), N("s11", "차량·도로", "말로 적음", C[1], R[1], "accent"), N("s01", "해석 근거", "문언·체계", C[0], R[1], "accent"), N("s02", "더 넓은 근거", "목적·입법자료", C[0], R[2])],
        edges: [{ from: "s11", to: "s01" }, { from: "s01", to: "s02" }],
        pulses: [{ from: "s11", to: "s01", kind: "request" }],
        highlight: ["s11", "s01"],
      },
      takeaway: "**차량·도로**의 범위는 **해석 근거**로 확인해야 한다",
      narration: "속도는 숫자 100으로 적어도 차량·도로의 범위는 말로 남는다. 해석 근거는 문언과 체계에서 출발해 필요하면 목적·연혁·입법 자료로 넓힌다. 다만 법체계마다 무게가 달라 고정된 사다리는 아니다.",
      mentions: ["숫자 100", "차량·도로", "해석 근거"],
    },
    {
      label: "빈칸",
      title: "조문이 아예 없으면 빈자리부터 가린다",
      subtitle: "5절 · 유추와 그 한계",
      diagram: {
        nodes: [CASE("조문이 없다면"), N("s10", "빠뜨린 빈칸", "유추를 검토", C[1], R[0], "accent"), N("s11", "일부러 비움", "메우지 않음", C[1], R[1], "warn"), N("s02", "불리한 유추", "형벌은 금지", C[0], R[2], "warn")],
        edges: [{ from: "req", to: "s10" }, { from: "req", to: "s11" }],
        pulses: [{ from: "req", to: "s10", kind: "request" }],
        highlight: ["s10", "s11"],
      },
      takeaway: "**빠뜨린 빈칸**인지 **일부러 비움**인지가 먼저다",
      narration: "적용할 조문이 없는 다른 경우에는 빠뜨린 빈칸이면 유추를 검토하고, 일부러 비움이면 메우지 않는다. 형벌에서는 피고인에게 불리한 유추로 새 처벌 근거를 만들 수 없고, 조세와 침익적 행정처분에서도 불리한 확장이 제한된다.",
      mentions: ["빠뜨린 빈칸", "일부러 비움", "불리한 유추"],
    },
    {
      label: "고르기",
      title: "세 값과 비용 밖의 한계를 함께 본다",
      subtitle: "6절 · 형식 고르기",
      diagram: {
        nodes: [CASE("빙판길 95km/h"), N("s10", "규칙", "잦고 어긋남 작음", C[1], R[0]), N("s11", "기준", "사정 차이 큼", C[1], R[1]), N("s01", "세 값", "건수·비용·오차", C[0], R[1], "accent"), N("s02", "다른 한계", "기본권·권한", C[0], R[2], "accent")],
        edges: [{ from: "s01", to: "s10" }, { from: "s01", to: "s11" }],
        pulses: [{ from: "s01", to: "s10", kind: "request" }],
        highlight: ["s01", "s02"],
      },
      takeaway: "**규칙**과 **기준** 어느 쪽도 언제나 낫지는 않다",
      narration: "사안 수, 사건별 판단 비용, 어긋남 손해라는 세 값을 함께 보고, 비용으로만 바꿀 수 없는 다른 한계도 더한다. 어느 쪽을 골라도 해석은 남는다.",
      mentions: ["세 값", "다른 한계"],
    },
  ],
};
