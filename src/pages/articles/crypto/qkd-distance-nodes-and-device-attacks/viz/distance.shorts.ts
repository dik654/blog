import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(제안서의 거리) → loss(손실 표) → bound(키 속도 상한) → record(기록 거리) → trusted(그래서 노드).
 * 숫자는 ../../qkd-distance-nodes-and-device-attacks.tsx 머리 주석의 공유 숫자(펄스율 10억/초는 설명용 가정).
 */

const TX: ShortNode = { id: "tx", label: "송신 장비", role: "10억 펄스/초", x: C[0], y: R[0] };
const RX = (tone?: ShortNode["tone"]): ShortNode => ({ id: "rx", label: "수신 장비", role: "받은 펄스", x: C[0], y: R[1], tone });
const RATE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "rate", label: "도착 비율", role, x: C[1], y: R[1], tone: tone ?? "accent" });
const BOUND: ShortNode = { id: "bound", label: "속도 상한", role: "초당 144 kbit", x: C[0], y: R[2], tone: "accent" };
const REC: ShortNode = { id: "rec", label: "twin-field", role: "1,002 km 기록", x: C[1], y: R[2], tone: "store" };
const SLOW: ShortNode = { id: "slow", label: "초당 0.01비트", role: "256비트에 7시간", x: C[1], y: R[3], tone: "warn" };
const HOP: ShortNode = { id: "hop", label: "신뢰 노드", role: "구간 키를 이음", x: C[0], y: R[3], tone: "accent" };

export const QKD_DISTANCE_SHORT: ShortExplainerSpec = {
  id: "qkd-distance-rate",
  tag: "QKD의 거리와 키 속도",
  question: "거리를 늘리면 키 속도는 얼마나 깎일까?",
  scenes: [
    {
      label: "100 km",
      title: "100 km 광섬유에는 1%만 도착합니다",
      subtitle: "1 km에 0.2 dB, 100 km에 20 dB",
      diagram: {
        nodes: [TX, RX(), RATE("1%")],
        edges: [{ from: "tx", to: "rx", label: "100 km" }, { from: "rx", to: "rate", dir: "none" }],
        pulses: [{ from: "tx", to: "rx", kind: "payload" }],
        highlight: ["rate"],
      },
      takeaway: "100 km에서 펄스의 **1%**만 도착합니다",
      narration: "광섬유는 1 km마다 0.2 dB를 잃어 100 km면 20 dB, 곧 도착 비율이 1%입니다. 송신 장비가 초당 10억 펄스를 보낸다고 가정해도 수신 장비는 1,000만 개만 받습니다.",
      mentions: ["100 km", "1%"],
    },
    {
      label: "200 km",
      title: "거리가 두 배면 도착은 만분의 1입니다",
      subtitle: "손실은 거리에 지수로 늘어납니다",
      diagram: {
        nodes: [TX, { ...RX(), role: "200 km 뒤에 받음" }, RATE("0.01%", "warn")],
        edges: [{ from: "tx", to: "rx" }, { from: "rx", to: "rate", dir: "none" }],
        pulses: [{ from: "tx", to: "rx", kind: "payload" }],
        highlight: ["rate"],
      },
      takeaway: "200 km에서는 **0.01%**만 도착합니다",
      narration: "200 km는 40 dB라 도착 비율이 0.01%, 펄스 1만 개 중 1개입니다. 고전 통신처럼 중간에서 증폭해 되살릴 수 없으므로 손실이 그대로 키 속도를 깎습니다.",
      mentions: ["200 km", "0.01%"],
    },
    {
      label: "상한",
      title: "중계 없는 직결 링크에는 속도 상한이 있습니다",
      subtitle: "펄스당 약 1.44 × 통과율 비트",
      diagram: {
        nodes: [TX, RX(), RATE("0.01%"), BOUND],
        edges: [{ from: "rx", to: "bound", label: "상한" }, { from: "rx", to: "rate", dir: "none" }],
        pulses: [{ from: "rx", to: "bound", kind: "request" }],
        highlight: ["bound"],
      },
      takeaway: "200 km의 이론 **속도 상한**은 초당 144 kbit입니다",
      narration: "중계기 없는 직결 링크의 속도 상한은 펄스당 통과율의 약 1.44배 비트입니다. 통과율 10⁻⁴에 초당 10억 펄스면 초당 144 kbit이고 실제 장치는 그보다 한두 자릿수 아래입니다.",
      mentions: ["속도 상한", "초당 144 kbit"],
    },
    {
      label: "기록",
      title: "상한을 넘는 방식도 속도는 아주 낮습니다",
      subtitle: "양쪽이 가운데로 약한 빛을 보냄",
      diagram: {
        nodes: [TX, RX("muted"), RATE("0.01%", "muted"), BOUND, REC, SLOW],
        edges: [{ from: "bound", to: "rec", dir: "none" }, { from: "rec", to: "slow" }],
        pulses: [{ from: "rec", to: "slow", kind: "payload" }],
        highlight: ["rec", "slow"],
      },
      takeaway: "1,002 km 기록은 256비트 키에 **7시간**입니다",
      narration: "twin-field 방식은 양쪽이 각자 절반 거리만 빛을 보내 키 속도가 통과율의 제곱근에 비례합니다. 1,002 km 실험의 펄스당 9.53×10⁻¹²에 초당 10억 펄스를 곱하면 초당 0.01비트이고, 256비트에 7시간이 걸립니다.",
      mentions: ["twin-field", "1,002 km", "초당 0.01비트", "256비트에 7시간"],
    },
    {
      label: "노드",
      title: "그래서 먼 거리는 구간으로 나눕니다",
      subtitle: "대가는 다음 그림에서",
      diagram: {
        nodes: [TX, RX("muted"), RATE("0.01%", "muted"), BOUND, REC, SLOW, HOP],
        edges: [{ from: "bound", to: "hop", label: "구간 나눔" }, { from: "slow", to: "hop", dashed: true, dir: "none" }],
        pulses: [{ from: "bound", to: "hop", kind: "payload" }],
        highlight: ["hop"],
      },
      takeaway: "구간으로 나누면 속도는 살지만 **신뢰 노드**가 생깁니다",
      narration: "수십 km 구간은 손실이 작아 키 속도가 쓸 만하므로 구간 나눔으로 구간마다 키를 만들고 노드에서 이어 줍니다. 속도와 거리를 얻는 대가로 신뢰 노드를 믿어야 합니다.",
      mentions: ["신뢰 노드", "구간 나눔"],
    },
  ],
};
