import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 4부 17장 데이터센터 운영, 통산 48장) 흐름. 부 층 4부의 17장 상자(C0·R2)를 확대한 것이다: zoom.origin이 그 상자 가운데(66, 173)다.
 * 장면 i ↔ 본문 절: 17.1 dc-power-intake-path, 17.2 dc-power-usage-billing, 17.3 dc-cooling-operations,
 * 17.4 dc-rack-floor-practice, 17.5 dc-incident-response (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글의 값이고, 가정·예시값은 narration에 밝힌다. 다섯 글의 사례는 서로 다른 방과 사건이다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0), 다섯 칸은 한 길(C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2), 글이 남긴 값은 아래 한 자리(C0·R3)에 둔다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 운영"], origin: { x: 222, y: 173 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const POWER = (tone: ShortNode["tone"] = "muted"): ShortNode => N("power", "전기 경로", "함께 죽는 곳", C[1], R[0], tone);
const BILL = (tone: ShortNode["tone"] = "muted"): ShortNode => N("bill", "전기 요금", "양과 최대치", C[1], R[1], tone);
const COOL = (tone: ShortNode["tone"] = "muted"): ShortNode => N("cool", "냉각 운영", "열을 빼기", C[0], R[1], tone);
const RACK = (tone: ShortNode["tone"] = "muted"): ShortNode => N("rack", "랙 앞 실무", "꽂고 태우기", C[0], R[2], tone);
const INCIDENT = (tone: ShortNode["tone"] = "muted"): ShortNode => N("incident", "장애 대응", "순서 지키기", C[1], R[2], tone);
const OUT = (id: string, label: string, role: string): ShortNode => N(id, label, role, C[0], R[3], "store");
const E1 = { from: "req", to: "power" };
const E2 = { from: "power", to: "bill" };
const E3 = { from: "bill", to: "cool" };
const E4 = { from: "cool", to: "rack" };
const E5 = { from: "rack", to: "incident" };

export const DATACENTER_OPERATIONS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-dc-ops",
  tag: "17장 센터 운영",
  question: "랙은 어떻게 계속 돌까?",
  scenes: [
    {
      label: "랙",
      title: "장비가 들어온 랙이 요청 하나를 계산한다",
      subtitle: "장의 흐름: 전기에서 대응까지",
      diagram: {
        nodes: [REQ("랙에서 계산"), POWER(), BILL(), COOL(), RACK(), INCIDENT()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**를 계산하는 랙은 사람이 계속 돌봐야 한다",
      narration: "요청 하나를 계산하는 랙은 장비를 들여놓은 뒤에도 손이 간다. 이 장은 전기 경로, 전기 요금, 냉각 운영, 랙 앞 실무, 장애 대응을 차례로 본다.",
      mentions: ["요청 하나", "전기 경로", "전기 요금", "냉각 운영", "랙 앞 실무", "장애 대응"],
    },
    {
      label: "전기",
      title: "60%씩 쓰던 두 줄은 한쪽이 끊기면 120%가 된다",
      subtitle: "17.1절 · 전기 인입 경로",
      diagram: {
        nodes: [REQ("전기가 필요"), POWER("accent"), BILL(), COOL(), RACK(), INCIDENT(), OUT("limit", "한 줄 한도", "30A 중 12A")],
        edges: [E1],
        pulses: [{ from: "req", to: "power", kind: "request" }],
        zoom: ZOOM,
        highlight: ["power", "limit"],
      },
      takeaway: "**전기 경로**는 둘로 나눠도 남은 줄이 버텨야 산다",
      narration: "랙에 전기가 오는 전기 경로는 A와 B 두 줄이다. 30A 줄 두 개에 18A씩 실은 랙은 한쪽이 끊기면 남은 줄에 36A가 걸려 함께 꺼진다. 그래서 평소 한 줄 한도는 정격의 40%인 12A다. 랙 전류는 설명용 가정이다.",
      mentions: ["전기 경로", "한 줄 한도"],
    },
    {
      label: "요금",
      title: "하루의 15분이 1년 가까이 청구서에 남는다",
      subtitle: "17.2절 · 전기요금",
      diagram: {
        nodes: [REQ("전기를 쓴다"), POWER(), BILL("accent"), COOL(), RACK(), INCIDENT(), OUT("charge", "월 청구액", "약 1,555만 원")],
        edges: [E1, E2],
        pulses: [{ from: "power", to: "bill", kind: "request" }],
        zoom: ZOOM,
        highlight: ["bill", "charge"],
      },
      takeaway: "**전기 요금**은 쓴 양과 가장 많이 쓴 15분에 매긴다",
      narration: "끊기지 않고 받은 전기에는 값이 붙는다. GPU 서버 10대 방의 전기 요금은 쓴 양과 15분 평균의 최대치로 정해져 월 청구액이 약 1,555만 원이다. 방의 규모와 평균 전력은 가정이다.",
      mentions: ["전기 요금", "월 청구액"],
    },
    {
      label: "냉각",
      title: "찬물이 끊긴 400kW 방은 공기만 보면 2분 만에 32°C다",
      subtitle: "17.3절 · 냉각 운영",
      diagram: {
        nodes: [REQ("열이 난다"), POWER(), BILL(), COOL("accent"), RACK(), INCIDENT(), OUT("margin", "남는 시간", "약 2분")],
        edges: [E1, E2, E3],
        pulses: [{ from: "bill", to: "cool", kind: "request" }],
        zoom: ZOOM,
        highlight: ["cool", "margin"],
      },
      takeaway: "**냉각 운영**은 멈췄을 때 **남는 시간**부터 센다",
      narration: "서버가 쓴 전기는 거의 전부 열이 되므로 냉각 운영이 뒤따른다. 400kW 방에서 찬물이 끊기고 공기만 데워진다고 보면 흡기 20°C가 상한 32°C에 닿기까지 남는 시간은 약 2분이다. 실제는 이보다 느리고, 방과 온도는 예시와 가정이다.",
      mentions: ["냉각 운영", "남는 시간"],
    },
    {
      label: "랙 앞",
      title: "서버 32대를 받으면 꽂고 닦을 끝이 704개다",
      subtitle: "17.4절 · 랙 앞 실무",
      diagram: {
        nodes: [REQ("랙을 손본다"), POWER(), BILL(), COOL(), RACK("accent"), INCIDENT(), OUT("ends", "손 갈 끝", "704개")],
        edges: [E1, E2, E3, E4],
        pulses: [{ from: "cool", to: "rack", kind: "request" }],
        zoom: ZOOM,
        highlight: ["rack", "ends"],
      },
      takeaway: "**랙 앞 실무**는 작은 실패가 수백 번 곱해지는 일이다",
      narration: "전기와 냉각이 갖춰져도 랙 앞 실무가 남는다. 서버 32대를 받으면 전원 코드 192가닥과 광 포트 512개로 손 갈 끝이 704개다. 관리망과 저장망은 뺀 가정 사례다.",
      mentions: ["랙 앞 실무", "손 갈 끝"],
    },
    {
      label: "대응",
      title: "배터리를 옮기던 밤, 18칸 가운데 2칸만 채워졌다",
      subtitle: "17.5절 · 장애 대응",
      diagram: {
        nodes: [REQ("서비스가 걸림"), POWER(), BILL(), COOL(), RACK(), INCIDENT("accent"), OUT("boxes", "채운 칸", "18칸 중 2칸")],
        edges: [E1, E2, E3, E4, E5],
        pulses: [{ from: "rack", to: "incident", kind: "request" }],
        zoom: ZOOM,
        highlight: ["incident", "boxes"],
      },
      takeaway: "**장애 대응**은 적어 둔 순서를 사람이 지키게 만드는 일이다",
      narration: "랙에 손을 대는 작업이 잘못되면 장애 대응으로 넘어간다. 2025년 국정자원 배터리 이전 작업을 동작마다 나누면 18칸인데 채운 칸은 2칸이었다. 칸 나누기는 글의 해석이다.",
      mentions: ["장애 대응", "채운 칸"],
    },
  ],
};
