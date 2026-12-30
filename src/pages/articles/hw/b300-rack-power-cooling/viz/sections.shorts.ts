import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: data.ts rackPowerCoolingData의 절 머리 그림. need·comparison 절은 기존 Viz가 절 머리를 맡는다.
 * 숫자는 모두 본문과 원장에 있는 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

/** #overview */
export const START_SHORT: ShortExplainerSpec = {
  id: "b300-rp-start",
  tag: "승인 직후의 사건",
  question: "자리가 있는데 왜 못 켤까?",
  scenes: [
    {
      label: "올림",
      title: "랙 하나에 B300 서버 네 대를 올렸다",
      subtitle: "(가정) 물리 공간은 맞았다",
      diagram: { nodes: [N("rack", "랙 하나", "서버 4대", C[0], R[0], "accent"), N("u", "빈 공간", "U 여유", C[0], R[1], "muted")], highlight: ["rack"] },
      takeaway: "**랙 하나**에 **서버 4대**가 들어갔다",
      narration: "랙 하나에 서버 4대를 올렸고 빈 공간은 충분했다.",
      mentions: ["랙 하나", "서버 4대", "빈 공간"],
    },
    {
      label: "피크",
      title: "피크에서 급전과 냉각수가 한계에 다가간다",
      subtitle: "평균만 보고 승인했다",
      diagram: {
        nodes: [N("rack", "랙 하나", "서버 4대", C[0], R[0]), N("u", "빈 공간", "U 여유", C[0], R[1], "muted"), N("feed", "한쪽 급전", "정격에 근접", C[1], R[0], "warn"), N("water", "환수 온도", "계속 상승", C[1], R[1], "warn")],
        edges: [{ from: "rack", to: "feed" }],
        pulses: [{ from: "rack", to: "feed", kind: "payload" }],
        highlight: ["feed", "water"],
      },
      takeaway: "**한쪽 급전**과 **환수 온도**가 함께 빠듯해진다",
      narration: "피크 부하에서 한쪽 급전이 정격에 가까워지고 냉각수의 환수 온도도 계속 올랐다.",
      mentions: ["한쪽 급전", "환수 온도"],
    },
    {
      label: "장부",
      title: "전력과 열을 한 장부에서 본다",
      subtitle: "평균·피크·고장 상태",
      diagram: {
        nodes: [N("rack", "랙 하나", "서버 4대", C[0], R[0], "muted"), N("u", "빈 공간", "U 여유", C[0], R[1], "muted"), N("feed", "한쪽 급전", "정격에 근접", C[1], R[0], "muted"), N("water", "환수 온도", "계속 상승", C[1], R[1], "muted"), N("book", "같은 장부", "전력이 곧 열", C[0], R[2], "accent")],
        edges: [{ from: "u", to: "book", dashed: true, dir: "none" }],
        highlight: ["book"],
      },
      takeaway: "**같은 장부**에 평균·피크·고장 상태를 적는다",
      narration: "서버가 받은 전력은 거의 전부 열이 되므로 둘을 같은 장부에서 따라간다.",
      mentions: ["같은 장부"],
    },
  ],
};

/** #black-box */
export const PATH_SHORT: ShortExplainerSpec = {
  id: "b300-rp-path",
  tag: "에너지가 지나는 길",
  question: "전력은 어디로 나갈까?",
  scenes: [
    {
      label: "전원",
      title: "시설 전원이 랙 급전 경로를 거쳐 서버에 닿는다",
      subtitle: "변압·UPS·배전",
      diagram: {
        nodes: [N("src", "시설 전원", "변압·UPS", C[0], R[0], "accent"), N("srv", "서버", "계산과 fan", C[0], R[1])],
        edges: [{ from: "src", to: "srv" }],
        pulses: [{ from: "src", to: "srv", kind: "payload" }],
        highlight: ["src"],
      },
      takeaway: "**시설 전원**이 **서버** 입력까지 온다",
      narration: "시설 전원은 변압·UPS·배전·rack feed를 거쳐 서버 입력에 닿는다.",
      mentions: ["시설 전원", "서버"],
    },
    {
      label: "열",
      title: "서버가 쓴 전력은 열이 된다",
      subtitle: "공기 또는 냉각수",
      diagram: {
        nodes: [N("src", "시설 전원", "변압·UPS", C[0], R[0], "muted"), N("srv", "서버", "계산과 fan", C[0], R[1]), N("heat", "열", "공기·냉각수", C[1], R[1], "accent")],
        edges: [{ from: "src", to: "srv" }, { from: "srv", to: "heat" }],
        pulses: [{ from: "srv", to: "heat", kind: "payload" }],
        highlight: ["heat"],
      },
      takeaway: "**열**은 공기나 냉각수로 옮겨 간다",
      narration: "계산과 fan에 쓴 전력은 열이 되어 공기나 냉각수에 실린다.",
      mentions: ["열"],
    },
    {
      label: "방출",
      title: "열교환기를 지나 최종 방출 설비로 간다",
      subtitle: "chiller·cooling tower",
      diagram: {
        nodes: [N("src", "시설 전원", "변압·UPS", C[0], R[0], "muted"), N("srv", "서버", "계산과 fan", C[0], R[1], "muted"), N("heat", "열", "공기·냉각수", C[1], R[1]), N("out", "방출 설비", "실외로", C[1], R[0], "accent")],
        edges: [{ from: "src", to: "srv" }, { from: "srv", to: "heat" }, { from: "heat", to: "out" }],
        pulses: [{ from: "heat", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "**방출 설비**까지 한 구간만 작아도 전체가 묶인다",
      narration: "열은 열교환기와 facility loop를 거쳐 방출 설비로 간다. PDU가 넉넉해도 물의 온도와 유량이 맞지 않으면 랙을 돌리지 못한다.",
      mentions: ["방출 설비"],
    },
  ],
};

/** #case */
export const COUNT_SHORT: ShortExplainerSpec = {
  id: "b300-rp-count",
  tag: "16대의 전력 계산",
  question: "서버 16대는 몇 kW일까?",
  scenes: [
    {
      label: "DC",
      title: "DC 구성은 대당 평균 14.5kW, 피크 19kW",
      subtitle: "공급 공기 25°C 추정",
      diagram: {
        nodes: [N("one", "DC 한 대", "14.5/19kW", C[0], R[0], "accent"), N("dc", "DC 16대", "232/304kW", C[0], R[1], "accent")],
        edges: [{ from: "one", to: "dc", label: "×16" }],
        pulses: [{ from: "one", to: "dc", kind: "payload" }],
        highlight: ["dc"],
      },
      takeaway: "**DC 16대**는 평균 232kW, 피크 304kW다",
      narration: "DC 한 대의 14.5/19kW에 16을 곱하면 DC 16대는 232/304kW다.",
      mentions: ["DC 16대", "DC 한 대"],
    },
    {
      label: "AC",
      title: "AC 구성은 같은 16대라도 값이 다르다",
      subtitle: "대당 15kW와 19.7kW",
      diagram: {
        nodes: [N("one", "DC 한 대", "14.5/19kW", C[0], R[0], "muted"), N("dc", "DC 16대", "232/304kW", C[0], R[1]), N("ac", "AC 16대", "240/315.2", C[1], R[1], "accent")],
        edges: [{ from: "one", to: "dc", label: "×16" }],
        highlight: ["ac"],
      },
      takeaway: "**AC 16대**는 평균 240kW, 피크 315.2kW다",
      narration: "AC rack PDU 모델이면 AC 16대의 평균과 피크는 240/315.2kW가 된다.",
      mentions: ["AC 16대"],
    },
    {
      label: "보조",
      title: "냉각 장치 전력은 아직 어느 합에도 없다",
      subtitle: "64-node SU 표의 예",
      diagram: {
        nodes: [N("one", "DC 한 대", "14.5/19kW", C[0], R[0], "muted"), N("dc", "DC 16대", "232/304kW", C[0], R[1], "muted"), N("ac", "AC 16대", "240/315.2", C[1], R[1], "muted"), N("aux", "냉각 보조", "따로 한 행", C[1], R[0], "warn")],
        edges: [{ from: "aux", to: "ac", dashed: true, dir: "none" }],
        highlight: ["aux"],
      },
      takeaway: "**냉각 보조** 전력은 서버 합과 다른 행이다",
      narration: "64-node SU 표에서 냉각 장치만 평균 51kVA, 피크 117kVA였다. 그래서 냉각 보조를 따로 잡는다.",
      mentions: ["냉각 보조"],
    },
  ],
};

/** #picture */
export const DENSITY_SHORT: ShortExplainerSpec = {
  id: "b300-rp-density",
  tag: "랙 밀도 고르기",
  question: "몇 대씩 넣을까?",
  scenes: [
    {
      label: "고밀도",
      title: "4대씩 넣으면 랙 하나가 피크 76kW를 받는다",
      subtitle: "바닥 면적과 cable을 아낀다",
      diagram: {
        nodes: [N("high", "고밀도", "4대·76kW", C[0], R[0], "accent"), N("gain", "아끼는 것", "면적·cable", C[0], R[1])],
        highlight: ["high"],
      },
      takeaway: "**고밀도**는 면적을 아끼는 대신 배전과 냉각이 세진다",
      narration: "고밀도 랙은 바닥 면적과 cable 거리를 줄이지만 높은 airflow와 특수 배전·보조 냉각을 요구한다.",
      mentions: ["고밀도"],
    },
    {
      label: "저밀도",
      title: "2대씩 넣으면 랙 수와 부속이 늘어난다",
      subtitle: "랙당 피크 39.4kW",
      diagram: {
        nodes: [N("high", "고밀도", "4대·76kW", C[0], R[0]), N("low", "저밀도", "2대·39.4kW", C[1], R[0], "accent"), N("gain", "아끼는 것", "면적·cable", C[0], R[1]), N("cost", "늘어나는 것", "랙·부속", C[1], R[1])],
        highlight: ["low"],
      },
      takeaway: "**저밀도**는 기존 시설에 맞추기 쉽다",
      narration: "저밀도는 랙 수, floor space, cable 길이, PDU와 랙 부속이 늘지만 기존 시설에 맞추기 쉽다.",
      mentions: ["저밀도"],
    },
    {
      label: "현장",
      title: "현장이 랙당 30~40kW만 받으면 4대는 못 놓는다",
      subtitle: "site constraint가 고른다",
      diagram: {
        nodes: [N("high", "고밀도", "4대·76kW", C[0], R[0], "warn"), N("low", "저밀도", "2대·39.4kW", C[1], R[0]), N("gain", "아끼는 것", "면적·cable", C[0], R[1]), N("cost", "늘어나는 것", "랙·부속", C[1], R[1]), N("site", "현장 상한", "30~40kW", C[0], R[2], "accent")],
        highlight: ["site"],
      },
      takeaway: "**현장 상한**이 낮으면 서버 수가 맞아도 4대 랙은 안 된다",
      narration: "전산실의 현장 상한이 랙당 30~40kW면 76kW 피크 랙은 놓지 못한다.",
      mentions: ["현장 상한"],
    },
  ],
};

/** #names */
export const DEVICE_SHORT: ShortExplainerSpec = {
  id: "b300-rp-devices",
  tag: "전기와 물의 네 장치",
  question: "네 장치는 무엇을 맡나?",
  scenes: [
    {
      label: "전기",
      title: "UPS는 이어 주고 PDU는 나눠 준다",
      subtitle: "입력 이상과 배전",
      diagram: {
        nodes: [N("ups", "UPS", "부하 이어 줌", C[0], R[0], "accent"), N("pdu", "PDU", "분배·계측", C[0], R[1], "accent")],
        edges: [{ from: "ups", to: "pdu" }],
        pulses: [{ from: "ups", to: "pdu", kind: "payload" }],
        highlight: ["ups", "pdu"],
      },
      takeaway: "**UPS**와 **PDU**는 전기 경로를 맡는다",
      narration: "UPS는 입력 이상에서 부하를 이어 주고 PDU는 랙에 전원을 나누며 계측한다.",
      mentions: ["UPS", "PDU"],
    },
    {
      label: "RDHx",
      title: "RDHx는 배기 공기의 열을 물로 옮긴다",
      subtitle: "랙 뒤 문",
      diagram: {
        nodes: [N("ups", "UPS", "부하 이어 줌", C[0], R[0], "muted"), N("pdu", "PDU", "분배·계측", C[0], R[1], "muted"), N("rdhx", "RDHx", "공기→물", C[1], R[0], "accent")],
        highlight: ["rdhx"],
      },
      takeaway: "**RDHx**는 공기와 물 사이의 열교환기다",
      narration: "RDHx는 랙 뒤에서 서버 배기 공기의 열을 물로 옮긴다. DLC의 cold plate와는 다르다.",
      mentions: ["RDHx"],
    },
    {
      label: "CDU",
      title: "CDU가 두 냉각수 회로 사이에서 열을 전달한다",
      subtitle: "유량·압력·수질 관리",
      diagram: {
        nodes: [N("ups", "UPS", "부하 이어 줌", C[0], R[0], "muted"), N("pdu", "PDU", "분배·계측", C[0], R[1], "muted"), N("rdhx", "RDHx", "공기→물", C[1], R[0]), N("cdu", "CDU", "IT↔시설 물", C[1], R[1], "accent")],
        highlight: ["cdu"],
      },
      takeaway: "**CDU**도 최종 방출 설비를 대신하지 않는다",
      narration: "CDU는 IT loop와 facility water loop 사이에서 열을 교환하지만 chiller나 cooling tower를 대신하지는 않는다.",
      mentions: ["CDU"],
    },
  ],
};

/** #mechanism */
export const LEDGER_SHORT: ShortExplainerSpec = {
  id: "b300-rp-ledger",
  tag: "한 행짜리 원장",
  question: "랙 한 행에 무엇을 적나?",
  scenes: [
    {
      label: "전력",
      title: "평균·최대 전력(kW)과 A/B 급전 경로를 먼저 적는다",
      subtitle: "feed 하나를 잃은 뒤까지",
      diagram: {
        nodes: [N("elec", "전기 칸", "평균·피크·N−1", C[0], R[0], "accent"), N("feed", "A/B feed", "한쪽 상실", C[0], R[1])],
        highlight: ["elec"],
      },
      takeaway: "**전기 칸**에는 N−1의 허용 용량까지 적는다",
      narration: "전기 칸에는 서버 수와 평균·피크 kW, A/B feed와 PDU의 phase, N−1 허용 용량이 들어간다.",
      mentions: ["전기 칸", "A/B feed"],
    },
    {
      label: "열",
      title: "같은 행에 공기열과 물이 받는 열을 붙인다",
      subtitle: "inlet 조건과 유량",
      diagram: {
        nodes: [N("elec", "전기 칸", "평균·피크·N−1", C[0], R[0]), N("feed", "A/B feed", "한쪽 상실", C[0], R[1]), N("cool", "냉각 칸", "air·water 열", C[1], R[0], "accent"), N("nplus", "N+1", "장치 상태", C[1], R[1])],
        edges: [{ from: "elec", to: "cool" }],
        pulses: [{ from: "elec", to: "cool", kind: "payload" }],
        highlight: ["cool"],
      },
      takeaway: "**냉각 칸**에 온도·유량·N+1 장치 상태를 붙인다",
      narration: "냉각 칸에는 inlet 조건, facility supply/return 온도와 flow, N+1 장치 상태가 이어진다.",
      mentions: ["냉각 칸", "N+1"],
    },
    {
      label: "유량",
      title: "물 90%, ΔT 10°C면 약 5.0kg/s다",
      subtitle: "(가정) 피크는 약 6.5kg/s",
      diagram: {
        nodes: [N("elec", "전기 칸", "평균·피크·N−1", C[0], R[0], "muted"), N("feed", "A/B feed", "한쪽 상실", C[0], R[1]), N("cool", "냉각 칸", "air·water 열", C[1], R[0]), N("nplus", "N+1", "장치 상태", C[1], R[1]), N("q", "물의 몫", "208.8kW", C[0], R[2]), N("m", "질량 유량", "5.0kg/s", C[1], R[2], "accent")],
        edges: [{ from: "q", to: "m" }],
        pulses: [{ from: "q", to: "m", kind: "payload" }],
        highlight: ["q", "m"],
      },
      takeaway: "**물의 몫** 208.8kW가 **질량 유량** 5.0kg/s가 된다",
      narration: "(가정) 232kW의 90%인 물의 몫 208.8kW를 비열과 10°C로 나누면 질량 유량은 약 5.0kg/s다.",
      mentions: ["물의 몫", "질량 유량"],
    },
  ],
};

/** #source */
export const APPLY_SHORT: ShortExplainerSpec = {
  id: "b300-rp-apply",
  tag: "공개 배치안 적용",
  question: "16대는 랙이 몇 개일까?",
  scenes: [
    {
      label: "고밀도안",
      title: "48U MGX 랙에 서버 4대와 능동형 RDHx를 둔다",
      subtitle: "compute rack 4개",
      diagram: {
        nodes: [N("a", "고밀도안", "4대 + RDHx", C[0], R[0], "accent"), N("an", "랙 4개", "16대 ÷ 4", C[0], R[1])],
        edges: [{ from: "a", to: "an" }],
        pulses: [{ from: "a", to: "an", kind: "payload" }],
        highlight: ["a", "an"],
      },
      takeaway: "**고밀도안**이면 **랙 4개**다",
      narration: "고밀도안은 rack 하나에 4대를 넣으므로 16대에는 랙 4개가 필요하다.",
      mentions: ["고밀도안", "랙 4개"],
    },
    {
      label: "저밀도안",
      title: "일반 공랭 랙에는 2대를 넣는다",
      subtitle: "compute rack 8개",
      diagram: {
        nodes: [N("a", "고밀도안", "4대 + RDHx", C[0], R[0]), N("an", "랙 4개", "16대 ÷ 4", C[0], R[1]), N("b", "저밀도안", "공랭 2대", C[1], R[0], "accent"), N("bn", "랙 8개", "16대 ÷ 2", C[1], R[1], "accent")],
        edges: [{ from: "a", to: "an" }, { from: "b", to: "bn" }],
        pulses: [{ from: "b", to: "bn", kind: "payload" }],
        highlight: ["b", "bn"],
      },
      takeaway: "**저밀도안**이면 **랙 8개**다",
      narration: "저밀도안은 rack 하나에 2대를 넣어 랙 8개가 된다.",
      mentions: ["저밀도안", "랙 8개"],
    },
    {
      label: "교체",
      title: "공개 값은 발주 전에 실측과 자료로 바꾼다",
      subtitle: "planning estimate",
      diagram: {
        nodes: [N("a", "고밀도안", "4대 + RDHx", C[0], R[0], "muted"), N("an", "랙 4개", "16대 ÷ 4", C[0], R[1], "muted"), N("b", "저밀도안", "공랭 2대", C[1], R[0], "muted"), N("bn", "랙 8개", "16대 ÷ 2", C[1], R[1], "muted"), N("real", "현장 측정", "vendor 자료", C[0], R[2], "accent")],
        highlight: ["real"],
      },
      takeaway: "**현장 측정**과 vendor 자료가 planning 값을 대신한다",
      narration: "OEM 구성, power cap, fan curve에 따라 값이 달라지므로 vendor 자료와 현장 측정으로 바꿔 넣는다.",
      mentions: ["현장 측정"],
    },
  ],
};

/** #limits */
export const LIMIT_SHORT: ShortExplainerSpec = {
  id: "b300-rp-limits",
  tag: "계산의 경계",
  question: "5.0kg/s로 승인할 수 있나?",
  scenes: [
    {
      label: "가정",
      title: "약 5.0kg/s는 설명용 가정 위의 값이다",
      subtitle: "steady state·ΔT 10°C·90%",
      diagram: { nodes: [N("calc", "1차 검산", "약 5.0kg/s", C[0], R[0], "accent"), N("assume", "가정 셋", "ΔT·90%", C[0], R[1])], highlight: ["calc"] },
      takeaway: "**1차 검산**은 시설팀에 묻기 위한 값이다",
      narration: "1차 검산은 steady state와 일정한 비열, 10°C 온도차, 90% heat capture를 가정한다.",
      mentions: ["1차 검산"],
    },
    {
      label: "빠진 것",
      title: "계산에는 배관·펌프·수질·누수가 빠져 있다",
      subtitle: "설비 설계의 몫",
      diagram: {
        nodes: [N("calc", "1차 검산", "약 5.0kg/s", C[0], R[0]), N("assume", "가정 셋", "ΔT·90%", C[0], R[1]), N("miss", "설비 설계", "pipe·pump", C[1], R[0], "warn")],
        edges: [{ from: "calc", to: "miss", dashed: true, dir: "none" }],
        highlight: ["miss"],
      },
      takeaway: "**설비 설계**는 이 계산이 담지 않는 항목을 정한다",
      narration: "pipe 직경, 압력 손실, pump curve, 수질, 결로, 누수 감지, CDU 접근 온도는 설비 설계에서 정한다.",
      mentions: ["설비 설계"],
    },
    {
      label: "연결",
      title: "설계와 N−1 시험 결과를 원장에 잇는다",
      subtitle: "승인은 자격 있는 쪽이",
      diagram: {
        nodes: [N("calc", "1차 검산", "약 5.0kg/s", C[0], R[0], "muted"), N("assume", "가정 셋", "ΔT·90%", C[0], R[1]), N("miss", "설비 설계", "pipe·pump", C[1], R[0]), N("test", "N−1 시험", "결과 자료", C[1], R[1], "accent"), N("book", "요구 원장", "근거를 연결", C[1], R[2], "store")],
        edges: [{ from: "miss", to: "test" }, { from: "test", to: "book" }],
        pulses: [{ from: "test", to: "book", kind: "payload" }],
        highlight: ["test", "book"],
      },
      takeaway: "**N−1 시험**과 설계를 **요구 원장**에 잇는다",
      narration: "vendor·MEP·operator의 설계와 N−1 시험 결과를 요구 원장에 연결하는 것까지가 솔루션 엔지니어의 일이다.",
      mentions: ["N−1 시험", "요구 원장"],
    },
  ],
};
