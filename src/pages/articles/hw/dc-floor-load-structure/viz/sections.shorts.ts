import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: black-box, small-case, design-values, other-loads, routes, limits.
 * 숫자는 모두 본문에 있는 값이다(1,500kg은 가정, 5·7.2·12kPa는 표준 해설 기사의 값).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
/** 앞 상자에서 뒤 상자로 값이 넘어가는 선 하나와 점 하나 */
const flow = (from: string, to: string, label?: string): Pick<ShortDiagram, "edges" | "pulses"> => ({
  edges: [{ from, to, label }],
  pulses: [{ from, to, kind: "payload" }],
});

const weight = N("w", "랙 무게", "1,500kg 가정", C[0], R[0]);

export const THREE_NUMBERS_SHORT: ShortExplainerSpec = {
  id: "dc-three-loads",
  tag: "바닥 하중",
  question: "왜 숫자가 셋일까?",
  scenes: [
    {
      label: "발자국",
      title: "랙이 선 자리로 나눈다",
      subtitle: "발자국 면하중",
      diagram: { nodes: [weight, N("foot", "발자국", "랙이 선 자리", C[1], R[0], "accent")], ...flow("w", "foot"), marks: [{ x: 144, y: 100, text: "무게 ÷ 랙이 선 넓이", anchor: "middle", tone: "muted" }], highlight: ["foot"] },
      takeaway: "**발자국**으로 나누면 한 자리에 실린 압력이다",
      narration: "랙 무게를 랙이 선 자리의 넓이로 나눈 값이 발자국 면하중이다.",
      mentions: ["랙 무게", "발자국"],
    },
    {
      label: "분담",
      title: "통로 절반씩을 더해 나눈다",
      subtitle: "분담 면적 면하중",
      diagram: { nodes: [weight, N("foot", "발자국", "랙이 선 자리", C[1], R[0], "muted"), N("share", "분담 면적", "통로 절반 포함", C[1], R[1], "accent")], ...flow("foot", "share", "통로"), highlight: ["share"] },
      takeaway: "**분담 면적**으로 나눈 값이 설계 활하중의 비교 상대다",
      narration: "앞뒤 통로의 절반씩까지 랙 몫으로 보면 분담 면적이 된다. 방 평균인 설계 활하중과는 이 값을 견준다.",
      mentions: ["분담 면적", "통로"],
    },
    {
      label: "점",
      title: "접지점 하나가 받는 힘도 따로 본다",
      subtitle: "점하중",
      diagram: { nodes: [weight, N("share", "분담 면적", "통로 절반 포함", C[1], R[1], "muted"), N("point", "점하중", "접지점 하나", C[0], R[1], "accent")], ...flow("w", "point"), highlight: ["point"] },
      takeaway: "**점하중**은 패널이나 슬래브의 집중 하중 허용치와 견준다",
      narration: "네 발 같은 접지점 하나에 걸리는 힘이 점하중이다. 랙 무게를 접지점 수로 나눈다.",
      mentions: ["점하중", "랙 무게"],
    },
  ],
};

export const DIVIDE_AREA_SHORT: ShortExplainerSpec = {
  id: "dc-divide-area",
  tag: "바닥 하중",
  question: "나누는 넓이가 바뀌면?",
  scenes: [
    {
      label: "0.72",
      title: "0.72m²로 나누면 20.4kPa다",
      subtitle: "랙 0.6m × 1.2m",
      diagram: { nodes: [weight, N("foot", "0.72m²", "20.4kPa", C[1], R[0], "accent")], ...flow("w", "foot"), marks: [{ x: 144, y: 100, text: "1,500kg × g ÷ 0.72m²", anchor: "middle", tone: "muted" }], highlight: ["foot"] },
      takeaway: "랙이 선 자리로만 나누면 **20.4kPa**다",
      narration: "1,500kg을 0.72m²로 나누고 g를 곱해 kPa로 바꾸면 20.4kPa가 된다.",
      mentions: ["1,500kg", "0.72m²", "20.4kPa"],
    },
    {
      label: "1.44",
      title: "1.44m²로 나누면 10.2kPa다",
      subtitle: "통로 1.2m를 마주 보는 열과 반씩(가정)",
      diagram: { nodes: [weight, N("foot", "0.72m²", "20.4kPa", C[1], R[0], "muted"), N("share", "1.44m²", "10.2kPa", C[1], R[1], "accent")], ...flow("foot", "share", "통로"), highlight: ["share"] },
      takeaway: "통로 몫까지 나누면 절반인 **10.2kPa**다",
      narration: "통로 절반씩을 더한 1.44m²로 나누면 10.2kPa로 내려간다.",
      mentions: ["1.44m²", "10.2kPa", "통로"],
    },
    {
      label: "1.8",
      title: "통로를 3.0m로 넓히면 8.2kPa다",
      subtitle: "분담 면적 1.8m²",
      diagram: { nodes: [weight, N("share", "1.44m²", "10.2kPa", C[1], R[1], "muted"), N("wide", "1.8m²", "8.2kPa", C[1], R[2], "accent")], ...flow("share", "wide", "넓힘"), highlight: ["wide"] },
      takeaway: "같은 랙도 통로를 넓히면 **8.2kPa**까지 내려간다",
      narration: "통로를 3.0m로 넓히면 분담 면적이 1.8m²가 되어 평균은 8.2kPa다.",
      mentions: ["1.8m²", "8.2kPa"],
    },
  ],
};

const rackForce = N("f", "랙의 힘", "14.7kN", C[0], R[0]);

export const DESIGN_VALUE_SHORT: ShortExplainerSpec = {
  id: "dc-design-values",
  tag: "바닥 하중",
  question: "랙 한 대에 몇 m²?",
  scenes: [
    {
      label: "5kPa",
      title: "5kPa 바닥이면 2.94m²가 필요하다",
      subtitle: "20m² 미만 소형실 최소(해설 기사)",
      diagram: { nodes: [rackForce, N("a5", "5kPa", "2.94m²", C[1], R[0], "accent")], ...flow("f", "a5"), marks: [{ x: 144, y: 100, text: "14.7kN ÷ 5kPa", anchor: "middle", tone: "muted" }], highlight: ["a5"] },
      takeaway: "**5kPa** 바닥에서는 랙 한 대에 **2.94m²**가 든다",
      narration: "랙의 힘 14.7kN을 5kPa로 나누면 2.94m²다.",
      mentions: ["랙의 힘", "14.7kN", "5kPa", "2.94m²"],
    },
    {
      label: "7.2",
      title: "7.2kPa면 2.04m²다",
      subtitle: "2004년 해설의 최소값",
      diagram: { nodes: [rackForce, N("a5", "5kPa", "2.94m²", C[1], R[0], "muted"), N("a7", "7.2kPa", "2.04m²", C[1], R[1], "accent")], ...flow("f", "a7"), highlight: ["a7"] },
      takeaway: "**7.2kPa**면 필요한 바닥이 **2.04m²**로 준다",
      narration: "같은 힘을 7.2kPa로 나누면 2.04m²다.",
      mentions: ["7.2kPa", "2.04m²"],
    },
    {
      label: "12",
      title: "12kPa면 1.23m²로 충분하다",
      subtitle: "2004년 해설의 권장값",
      diagram: { nodes: [rackForce, N("a7", "7.2kPa", "2.04m²", C[1], R[1], "muted"), N("a12", "12kPa", "1.23m²", C[0], R[2], "accent")], ...flow("f", "a12"), highlight: ["a12"] },
      takeaway: "**12kPa**면 **1.23m²**라 분담 면적 안에 든다",
      narration: "12kPa로 나누면 1.23m²여서 통로를 포함한 1.44m²가 이미 이를 넘는다.",
      mentions: ["12kPa", "1.23m²"],
    },
  ],
};

export const OTHER_LOADS_SHORT: ShortExplainerSpec = {
  id: "dc-other-loads",
  tag: "바닥 하중",
  question: "랙 밖에는 뭐가 실릴까?",
  scenes: [
    {
      label: "추가",
      title: "수랭이면 건물에 설비가 더해진다",
      subtitle: "CDU, 배관, 버스웨이, 트레이",
      diagram: { nodes: [N("add", "랙 밖 설비", "CDU·배관", C[0], R[0], "accent"), N("bld", "건물", "바닥과 천장", C[1], R[0])], ...flow("add", "bld"), marks: [{ x: 144, y: 100, text: "무게 항목이 거의 없음", anchor: "middle", tone: "muted" }], highlight: ["add"] },
      takeaway: "**랙 밖 설비**의 무게는 공개 자료로 거의 확인되지 않는다",
      narration: "랙 밖 설비인 CDU와 배관, 버스웨이, 트레이가 건물에 더해진다.",
      mentions: ["랙 밖 설비", "CDU", "배관"],
    },
    {
      label: "물",
      title: "관 100m의 물은 약 196kg이다",
      subtitle: "안지름 50mm(가정)",
      diagram: { nodes: [N("add", "랙 밖 설비", "CDU·배관", C[0], R[0], "muted"), N("bld", "건물", "바닥과 천장", C[1], R[0]), N("water", "관 속 물", "약 196kg", C[0], R[1], "accent")], ...flow("add", "water"), highlight: ["water"] },
      takeaway: "**관 속 물**은 100m에 약 **196kg**이다",
      narration: "안지름 50mm 관 100m에 찬 관 속 물은 약 196kg이다.",
      mentions: ["관 속 물", "196kg"],
    },
    {
      label: "평균",
      title: "평균으로 퍼뜨리면 0.0064kPa다",
      subtitle: "통로 300m² 위(가정)",
      diagram: { nodes: [N("water", "관 속 물", "약 196kg", C[0], R[1], "muted"), N("avg", "방 평균", "0.0064kPa", C[1], R[1], "accent"), N("pt", "행거·접속", "한 점에 몰림", C[0], R[2], "warn")], ...flow("water", "avg"), highlight: ["avg", "pt"] },
      takeaway: "**방 평균**은 작고, 문제는 **행거·접속**과 지나갈 자리다",
      narration: "방 평균으로는 0.0064kPa로 작다. 실제로 걸리는 것은 행거·접속 자리에 몰리는 힘과 관이 지나갈 길이다.",
      mentions: ["방 평균", "0.0064kPa", "행거·접속"],
    },
  ],
};

export const ROUTES_SHORT: ShortExplainerSpec = {
  id: "dc-height-route",
  tag: "바닥 하중",
  question: "바닥만 버티면 될까?",
  scenes: [
    {
      label: "높이",
      title: "랙 위에는 0.36m만 남는다",
      subtitle: "최소 천장 2.6m, 랙 2,236mm",
      diagram: { nodes: [N("rack", "랙 높이", "2,236mm", C[0], R[0]), N("gap", "남는 높이", "0.36m", C[1], R[0], "accent")], ...flow("rack", "gap"), marks: [{ x: 144, y: 100, text: "2.6m − 2.236m", anchor: "middle", tone: "muted" }], highlight: ["gap"] },
      takeaway: "최소 천장이면 랙 위 **남는 높이**는 **0.36m**다",
      narration: "랙 높이 2,236mm를 최소 천장 2.6m에서 빼면 남는 높이는 0.36m다.",
      mentions: ["랙 높이", "남는 높이", "0.36m"],
    },
    {
      label: "위",
      title: "그 틈에 배관과 트레이가 쌓여야 한다",
      subtitle: "층고를 올리게 되는 이유",
      diagram: { nodes: [N("gap", "남는 높이", "0.36m", C[1], R[0], "muted"), N("stack", "위로 쌓임", "배관·트레이", C[1], R[1], "accent")], ...flow("gap", "stack"), highlight: ["stack"] },
      takeaway: "**위로 쌓임**을 받으려면 층고를 더 잡아야 한다",
      narration: "버스웨이와 트레이, 배관, 소방 설비가 위로 쌓임을 생각하면 0.36m로는 모자란다.",
      mentions: ["위로 쌓임", "0.36m", "배관", "트레이"],
    },
    {
      label: "반입",
      title: "랙이 들어오는 길도 같은 무게를 받는다",
      subtitle: "하역장에서 전산실 문턱까지",
      diagram: { nodes: [N("road", "반입 길", "하역장→문턱", C[0], R[1], "accent"), N("cast", "캐스터", "작은 접지점", C[1], R[1])], ...flow("road", "cast"), marks: [{ x: 144, y: 160, text: "이동 중에는 접지점이 작음", anchor: "middle", tone: "muted" }], highlight: ["road"] },
      takeaway: "**반입 길**은 길목마다 허용치를 따로 본다",
      narration: "반입 길에서는 접지점이 작은 캐스터로 바뀌므로 길목마다 허용치를 확인해야 한다.",
      mentions: ["반입 길", "캐스터"],
    },
  ],
};

export const REVIEW_SHORT: ShortExplainerSpec = {
  id: "dc-floor-review",
  tag: "바닥 하중",
  question: "판정은 누가 할까?",
  scenes: [
    {
      label: "감",
      title: "이 글의 계산은 감을 잡는 도구다",
      subtitle: "랙 한 대를 방 평균에 견준 값",
      diagram: { nodes: [N("calc", "이 계산", "10.2kPa", C[0], R[0], "accent"), N("check", "구조 검토", "슬래브와 보", C[1], R[0])], ...flow("calc", "check"), marks: [{ x: 144, y: 100, text: "감을 잡는 값", anchor: "middle", tone: "muted" }], highlight: ["calc"] },
      takeaway: "**이 계산**은 판정이 아니라 **구조 검토**의 출발점이다",
      narration: "이 계산은 감을 잡는 데까지이고, 판정은 슬래브와 보에 하중 배치를 올리는 구조 검토가 한다.",
      mentions: ["이 계산", "구조 검토"],
    },
    {
      label: "더하기",
      title: "빠진 하중은 따로 더한다",
      subtitle: "고정하중, 사람, 운반 장비",
      diagram: { nodes: [N("check", "구조 검토", "슬래브와 보", C[1], R[0]), N("extra", "빠진 하중", "설비와 사람", C[1], R[1], "accent")], ...flow("extra", "check"), highlight: ["extra"] },
      takeaway: "**빠진 하중**까지 더해야 판정이 된다",
      narration: "이중마루와 배관, 천장 설비, 사람과 운반 장비 같은 빠진 하중은 구조 검토에서 따로 더한다.",
      mentions: ["빠진 하중", "구조 검토"],
    },
    {
      label: "무게",
      title: "1,500kg부터 확인해야 한다",
      subtitle: "공개 문서에서 찾지 못한 값",
      diagram: { nodes: [N("maker", "제조사 답변", "서면 확인", C[0], R[1], "accent"), N("w", "랙 무게", "1,500kg 가정", C[0], R[0], "warn")], ...flow("maker", "w"), highlight: ["maker"] },
      takeaway: "**랙 무게**는 설치 전에 **제조사 답변**으로 받는다",
      narration: "랙 무게 1,500kg은 확인한 값이 아니므로 설치 전에 제조사 답변을 받아야 한다.",
      mentions: ["랙 무게", "제조사 답변"],
    },
  ],
};
