import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: loop-storm(브로드캐스트 스톰) → stp(루트 선정·차단·RSTP·PortFast·BPDU Guard).
 * 공유 숫자(가정): 스위치 1 …1B, 스위치 2 …0A, 스위치 3 …2C, 우선순위 기본 32768, 직접 낮춘 값 4096.
 */

// ── 고리: 스위치 셋이 삼각형 ─────────────────────────────────────
const L_A: ShortNode = { id: "a", label: "서버 A", role: "브로드캐스트 1개", x: C[0], y: R[1] };
const L_SW1: ShortNode = { id: "sw1", label: "스위치 1", role: "모든 포트로 복사", x: C[0], y: R[0] };
const L_SW2: ShortNode = { id: "sw2", label: "스위치 2", role: "모든 포트로 복사", x: C[1], y: R[0] };
const L_SW3: ShortNode = { id: "sw3", label: "스위치 3", role: "선이 하나 더", x: C[1], y: R[1], tone: "warn" };
const L_RING = [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "both" }, { from: "sw1", to: "sw3", dir: "both" }] as const;

export const LOOP_STORM_SHORT: ShortExplainerSpec = {
  id: "loop-storm",
  tag: "L2 스위칭 · 브로드캐스트 스톰",
  question: "선 하나를 더 꽂았는데 왜 망 전체가 멈출까?",
  scenes: [
    {
      label: "정상",
      title: "브로드캐스트는 끝까지 퍼지고 멈춥니다",
      subtitle: "길이 하나뿐이면 되돌아올 곳이 없습니다",
      diagram: {
        nodes: [L_A, L_SW1, L_SW2],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2" }],
        pulses: [{ from: "a", to: "sw1", kind: "payload" }, { from: "sw1", to: "sw2", kind: "payload", delay: 0.5 }],
        highlight: ["sw2"],
      },
      takeaway: "길이 하나면 브로드캐스트 1개는 **한 번 퍼지고 끝**납니다",
      narration: "서버 A가 브로드캐스트 1개를 보냅니다. 스위치 1이 모든 포트로 복사하고, 스위치 2도 그렇게 한 뒤 더 갈 곳이 없어 멈춥니다.",
      mentions: ["서버 A", "브로드캐스트 1개", "스위치 1", "스위치 2", "모든 포트로 복사"],
    },
    {
      label: "선 추가",
      title: "스위치 셋이 고리가 됐습니다",
      subtitle: "어느 두 스위치 사이에도 길이 두 개입니다",
      diagram: {
        nodes: [L_A, L_SW1, L_SW2, L_SW3],
        edges: [...L_RING],
        highlight: ["sw3"],
      },
      takeaway: "스위치 3에 **선이 하나 더** 꽂히면서 고리가 생겼습니다",
      narration: "스위치 3이 스위치 2에도, 스위치 1에도 이어졌습니다. 선이 하나 더 꽂히면서 세 스위치가 고리가 됐습니다.",
      mentions: ["스위치 3", "스위치 2", "스위치 1", "선이 하나 더"],
    },
    {
      label: "돌기",
      title: "복사본이 양쪽으로 돌기 시작합니다",
      subtitle: "돌아온 복사본이 다시 모든 포트로 복사됩니다",
      diagram: {
        nodes: [L_A, L_SW1, L_SW2, L_SW3],
        edges: [...L_RING],
        pulses: [
          { from: "sw1", to: "sw2", kind: "payload" }, { from: "sw2", to: "sw3", kind: "payload", delay: 0.4 }, { from: "sw3", to: "sw1", kind: "payload", delay: 0.8 },
          { from: "sw1", to: "sw3", kind: "payload", delay: 0.2 }, { from: "sw3", to: "sw2", kind: "payload", delay: 0.6 }, { from: "sw2", to: "sw1", kind: "payload", delay: 1 },
        ],
        marks: [{ x: 144, y: 140, text: "TTL이 없어 끝없이 돎", tone: "warn", anchor: "middle" }],
        highlight: ["sw1", "sw2", "sw3"],
      },
      takeaway: "이더넷 프레임에는 수명(**TTL**)이 없어 끝없이 돕니다",
      narration: "스위치 1이 내보낸 복사본이 스위치 2와 스위치 3을 돌아 다시 스위치 1로 옵니다. IP 패킷과 달리 이더넷 프레임에는 TTL이 없어 아무도 멈추지 않습니다.",
      mentions: ["스위치 1", "스위치 2", "스위치 3", "TTL"],
    },
    {
      label: "증상",
      title: "표가 흔들리고 CPU가 치솟습니다",
      subtitle: "같은 MAC이 여러 포트에서 번갈아 보입니다",
      diagram: {
        nodes: [L_A, L_SW1, L_SW2, L_SW3],
        edges: [...L_RING],
        pulses: [
          { from: "sw1", to: "sw2", kind: "payload" }, { from: "sw2", to: "sw3", kind: "payload", delay: 0.3 }, { from: "sw3", to: "sw1", kind: "payload", delay: 0.6 },
        ],
        marks: [
          { x: 144, y: 140, text: "MAC이 포트 사이를 오감", tone: "warn", anchor: "middle" },
          { x: 144, y: 160, text: "CPU 치솟음 · 망 전체 느림", tone: "warn", anchor: "middle" },
        ],
      },
      takeaway: "**MAC이 포트 사이를 오가고** 망 전체가 느려집니다",
      narration: "복사본이 불어나면서 서버 A의 MAC이 포트 사이를 오가는 것으로 보입니다. 스위치의 CPU가 치솟고 망 전체가 느려집니다.",
      mentions: ["서버 A", "MAC", "CPU", "망 전체"],
    },
    {
      label: "조치",
      title: "방금 꽂은 선부터 뽑습니다",
      subtitle: "고리가 끊기면 복사본도 사라집니다",
      diagram: {
        nodes: [L_A, L_SW1, L_SW2, { ...L_SW3, role: "꽂은 선을 뽑음", tone: "base" }],
        edges: [{ from: "a", to: "sw1" }, { from: "sw1", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "both" }, { from: "sw1", to: "sw3", dir: "none", dashed: true }],
        marks: [{ x: 144, y: 140, text: "그다음 STP가 켜져 있나 확인", anchor: "middle" }],
        highlight: ["sw3"],
      },
      takeaway: "먼저 **꽂은 선을 뽑고**, STP가 켜져 있는지 확인합니다",
      narration: "스위치 3에 방금 꽂은 선을 뽑으면 고리가 끊깁니다. 그다음 STP가 켜져 있는지 확인합니다. 켜져 있었다면 처음부터 이 선을 막았을 것입니다.",
      mentions: ["스위치 3", "꽂은 선을 뽑", "STP"],
    },
  ],
};

// ── STP: 같은 삼각형에 브리지 ID를 적는다 ─────────────────────────
const P_SW1: ShortNode = { id: "sw1", label: "스위치 1", role: "32768 · …1B", x: C[0], y: R[0] };
const P_SW2: ShortNode = { id: "sw2", label: "스위치 2", role: "32768 · …0A", x: C[1], y: R[0] };
const P_SW3: ShortNode = { id: "sw3", label: "스위치 3", role: "32768 · …2C", x: C[1], y: R[1] };
const P_SW2_ROOT: ShortNode = { ...P_SW2, role: "32768 · …0A 루트", tone: "accent" };
const P_SW1_ROOT: ShortNode = { ...P_SW1, role: "4096 · …1B 루트", tone: "accent" };
const P_HOST: ShortNode = { id: "host", label: "서버", role: "PortFast · edge", x: C[0], y: R[1] };
const P_ROGUE: ShortNode = { id: "rogue", label: "개인 스위치", role: "BPDU를 보냄", x: C[1], y: R[2], tone: "warn" };
const P_FULL = [{ from: "sw1", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "both" }, { from: "sw1", to: "sw3", dir: "both" }] as const;
const P_BLOCKED = [{ from: "sw1", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "none", dashed: true, label: "막음" }, { from: "sw1", to: "sw3", dir: "both" }] as const;

export const STP_ROOT_SHORT: ShortExplainerSpec = {
  id: "stp-root",
  tag: "L2 스위칭 · STP",
  question: "STP는 어느 포트를 막을지 어떻게 정할까?",
  scenes: [
    {
      label: "BPDU",
      title: "스위치끼리 제어 프레임을 주고받습니다",
      subtitle: "BPDU에는 보낸 스위치의 브리지 ID가 들어 있습니다",
      diagram: {
        nodes: [P_SW1, P_SW2, P_SW3],
        edges: [...P_FULL],
        pulses: [
          { from: "sw1", to: "sw2", kind: "request" }, { from: "sw2", to: "sw3", kind: "request", label: "BPDU", delay: 0.3 }, { from: "sw3", to: "sw1", kind: "request", delay: 0.6 },
        ],
      },
      takeaway: "스위치들은 **BPDU**로 서로의 브리지 ID를 알립니다",
      footnote: "브리지 ID = 우선순위 + MAC 주소. 그림의 32768이 우선순위, …1B가 MAC 끝자리",
      narration: "스위치 1, 스위치 2, 스위치 3이 BPDU라는 제어 프레임을 주고받습니다. BPDU에는 우선순위 32768과 MAC 주소를 이은 브리지 ID가 들어 있습니다.",
      mentions: ["스위치 1", "스위치 2", "스위치 3", "BPDU", "32768"],
    },
    {
      label: "루트",
      title: "브리지 ID가 가장 작은 스위치가 루트입니다",
      subtitle: "우선순위가 같으면 MAC 주소가 승부를 가릅니다",
      diagram: {
        nodes: [P_SW1, P_SW2_ROOT, P_SW3],
        edges: [...P_FULL],
        marks: [{ x: 144, y: 140, text: "0A < 1B < 2C", anchor: "middle" }],
        highlight: ["sw2"],
      },
      takeaway: "모두 32768이면 **MAC이 가장 작은** 스위치 2가 루트입니다",
      narration: "세 스위치 모두 우선순위가 32768로 같습니다. 그러면 MAC 끝자리 0A가 가장 작은 스위치 2가 루트가 됩니다. 원한 적 없는 스위치가 뽑힐 수 있다는 뜻입니다.",
      mentions: ["32768", "0A", "스위치 2", "루트"],
    },
    {
      label: "정해 두기",
      title: "우선순위를 낮춰 루트를 직접 정합니다",
      subtitle: "우선순위는 4096 단위로 줍니다",
      diagram: {
        nodes: [P_SW1_ROOT, P_SW2, P_SW3],
        edges: [...P_FULL],
        marks: [{ x: 144, y: 140, text: "4096 < 32768", anchor: "middle" }],
        highlight: ["sw1"],
      },
      takeaway: "스위치 1을 **4096**으로 낮추면 MAC과 상관없이 루트가 됩니다",
      narration: "스위치 1의 우선순위를 4096으로 낮춥니다. 4096은 32768보다 작으므로 MAC을 비교하기 전에 스위치 1이 루트로 정해집니다.",
      mentions: ["스위치 1", "4096", "32768", "루트"],
    },
    {
      label: "막기",
      title: "루트까지 가장 싼 길만 남깁니다",
      subtitle: "남는 길의 한쪽 포트를 막아 고리를 끊습니다",
      diagram: {
        nodes: [P_SW1_ROOT, P_SW2, P_SW3],
        edges: [...P_BLOCKED],
        marks: [{ x: 66, y: 89, text: "막힌 포트도", anchor: "middle" }, { x: 66, y: 109, text: "링크는 Up", anchor: "middle" }],
        highlight: ["sw3"],
      },
      takeaway: "스위치 2와 스위치 3 사이 포트를 **막아** 고리를 끊습니다",
      narration: "스위치 2와 스위치 3은 루트인 스위치 1로 곧장 가는 길을 씁니다. 둘 사이의 길은 남으므로 브리지 ID가 큰 스위치 3 쪽 포트를 막음 상태로 둡니다. 링크는 Up인 채입니다.",
      mentions: ["스위치 2", "스위치 3", "스위치 1", "루트", "막음", "링크는 Up"],
    },
    {
      label: "끊기면",
      title: "길이 끊기면 막았던 포트를 엽니다",
      subtitle: "이 전환 시간이 옛 STP와 RSTP의 차이입니다",
      diagram: {
        nodes: [P_SW1_ROOT, P_SW2, P_SW3],
        edges: [{ from: "sw1", to: "sw2", dir: "both" }, { from: "sw2", to: "sw3", dir: "both" }, { from: "sw1", to: "sw3", dir: "none", dashed: true }],
        marks: [{ x: 66, y: 89, text: "옛 STP 30~50초", anchor: "middle" }, { x: 66, y: 109, text: "RSTP 몇 초", tone: "accent", anchor: "middle" }],
        highlight: ["sw3"],
      },
      takeaway: "RSTP는 막았던 포트를 **몇 초** 안에 엽니다",
      narration: "스위치 1과 스위치 3 사이 선이 끊기면 스위치 3은 막았던 포트를 열어 스위치 2를 거쳐 갑니다. 옛 STP는 30~50초를 기다렸고 RSTP는 몇 초 안에 엽니다.",
      mentions: ["스위치 1", "스위치 3", "스위치 2", "옛 STP", "30~50초", "RSTP", "몇 초"],
    },
    {
      label: "PortFast",
      title: "서버 포트는 기다리지 않고 엽니다",
      subtitle: "끝에 꽂힌 서버는 고리를 만들 수 없기 때문입니다",
      diagram: {
        nodes: [P_SW1_ROOT, P_SW2, P_SW3, P_HOST],
        edges: [...P_BLOCKED, { from: "host", to: "sw1" }],
        pulses: [{ from: "host", to: "sw1", kind: "payload" }],
        highlight: ["host"],
      },
      takeaway: "서버 포트는 **PortFast(edge 포트)**로 바로 엽니다",
      narration: "서버가 꽂힌 포트까지 STP 대기를 거치면 부팅한 서버가 주소를 받지 못하고 실패할 수 있습니다. 그래서 이런 끝 포트는 PortFast, 표준 이름으로 edge 포트로 지정해 바로 엽니다.",
      mentions: ["서버", "PortFast", "edge"],
    },
    {
      label: "BPDU Guard",
      title: "끝 포트에 BPDU가 오면 포트를 끕니다",
      subtitle: "누군가 스위치를 꽂았다는 뜻입니다",
      diagram: {
        nodes: [P_SW1_ROOT, P_SW2, P_SW3, P_HOST, P_ROGUE],
        edges: [...P_BLOCKED, { from: "host", to: "sw1" }, { from: "rogue", to: "sw3", dashed: true }],
        pulses: [{ from: "rogue", to: "sw3", kind: "request" }],
        marks: [{ x: 66, y: 163, text: "BPDU Guard", tone: "accent", anchor: "middle" }, { x: 66, y: 183, text: "→ err-disabled", tone: "warn", anchor: "middle" }],
        highlight: ["rogue"],
      },
      takeaway: "**BPDU Guard**가 그 포트를 err-disabled로 끕니다",
      narration: "edge로 지정한 스위치 3의 포트에 누군가 개인 스위치를 꽂았습니다. BPDU를 보냄과 동시에 BPDU Guard가 그 포트를 err-disabled 상태로 꺼서 고리가 생기는 것을 막습니다.",
      mentions: ["스위치 3", "개인 스위치", "BPDU를 보냄", "BPDU Guard", "err-disabled"],
    },
  ],
};
