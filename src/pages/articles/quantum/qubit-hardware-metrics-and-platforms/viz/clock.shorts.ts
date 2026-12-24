import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: clock(빠른 시계와 느린 시계).
 * 가정: 같은 회로·같은 오류 정정 구조일 때 한 주기가 1,000배 길면 시간도 1,000배. 1주 × 1,000 = 1,000주 ≈ 19년.
 * 실제 추정서는 구조가 달라 이만큼 늘지 않을 수 있다(본문 한계 문단).
 */
export const QUBIT_CLOCK_SHORT: ShortExplainerSpec = {
  id: "qubit-fast-slow-clock",
  tag: "큐비트 방식과 지표",
  question: "한 주기가 1,000배 느리면 무엇이 달라질까?",
  scenes: [
    {
      label: "시계",
      title: "방식마다 한 주기의 길이가 다릅니다",
      subtitle: "마이크로초와 밀리초",
      diagram: {
        nodes: [
          { id: "fast", label: "빠른 시계", role: "주기 약 1µs", x: C[0], y: R[0], tone: "accent" },
          { id: "slow", label: "느린 시계", role: "주기 약 1ms", x: C[1], y: R[0], tone: "accent" },
        ],
        marks: [{ x: 144, y: 118, text: "시계 속도 비 1 : 1,000", tone: "muted", anchor: "middle" }, { x: 144, y: 244, text: "같은 회로, 같은 오류 정정", tone: "accent", anchor: "middle" }],
        highlight: ["fast", "slow"],
      },
      takeaway: "주기가 **1µs**와 **1ms**로 1,000배 다릅니다",
      narration: "초전도 같은 빠른 시계는 한 주기가 약 1마이크로초이고, 이온과 원자 같은 느린 시계는 약 1밀리초입니다. 속도가 1,000배 다릅니다.",
      mentions: ["빠른 시계", "느린 시계"],
    },
    {
      label: "빠른쪽",
      title: "같은 계산을 빠른 시계로 돌립니다",
      subtitle: "가정: 약 1주",
      diagram: {
        nodes: [
          { id: "fast", label: "빠른 시계", role: "주기 약 1µs", x: C[0], y: R[0] },
          { id: "slow", label: "느린 시계", role: "주기 약 1ms", x: C[1], y: R[0], tone: "muted" },
          { id: "tf", label: "걸리는 시간", role: "가정: 1주", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "fast", to: "tf", label: "같은 계산" }],
        pulses: [{ from: "fast", to: "tf", kind: "payload" }],
        highlight: ["tf"],
      },
      takeaway: "빠른 시계의 걸리는 시간을 **1주**로 가정합니다",
      narration: "같은 회로를 같은 오류 정정 구조로 빠른 시계에서 돌리면 걸리는 시간이 1주라고 가정합니다. 이것이 비교의 기준점입니다.",
      mentions: ["빠른 시계", "걸리는 시간"],
    },
    {
      label: "느린쪽",
      title: "느린 시계에서는 시간이 그대로 늘어납니다",
      subtitle: "1주 × 1,000 = 약 19년",
      diagram: {
        nodes: [
          { id: "fast", label: "빠른 시계", role: "주기 약 1µs", x: C[0], y: R[0], tone: "muted" },
          { id: "slow", label: "느린 시계", role: "주기 약 1ms", x: C[1], y: R[0] },
          { id: "tf", label: "걸리는 시간", role: "가정: 1주", x: C[0], y: R[1], tone: "muted" },
          { id: "ts", label: "걸리는 시간", role: "약 19년", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "slow", to: "ts", label: "×1,000" }],
        pulses: [{ from: "slow", to: "ts", kind: "payload" }],
        highlight: ["ts"],
      },
      takeaway: "걸리는 시간 **×1,000**: 약 19년",
      narration: "구조를 그대로 두면 걸리는 시간도 1,000배로 늘어 약 19년입니다. 그래서 느린 시계 방식은 구조를 바꿔 격차를 줄이려 합니다.",
      mentions: ["느린 시계", "걸리는 시간"],
      footnote: "가정한 계산이며 실제로는 덜 늘 수 있습니다.",
    },
    {
      label: "보상",
      title: "느린 쪽은 다른 것으로 보상받습니다",
      subtitle: "전결합과 낮은 오류",
      diagram: {
        nodes: [
          { id: "fast", label: "빠른 시계", role: "주기 약 1µs", x: C[0], y: R[0], tone: "muted" },
          { id: "slow", label: "느린 시계", role: "주기 약 1ms", x: C[1], y: R[0], tone: "muted" },
          { id: "ts", label: "걸리는 시간", role: "약 19년", x: C[1], y: R[1], tone: "muted" },
          { id: "gain", label: "보상", role: "연결·낮은 오류", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "ts", to: "gain", dir: "none" }],
        highlight: ["gain"],
      },
      takeaway: "느린 시계는 **보상**으로 연결과 낮은 오류를 가집니다",
      narration: "이온은 모든 쌍이 연결되고 오류율도 낮으며, 원자는 옮겨서 임의로 연결합니다. 이 보상으로 필요한 큐비트와 주기 수를 줄이려 합니다.",
      mentions: ["보상", "느린 시계"],
    },
    {
      label: "전송중",
      title: "빠른 기계는 오가는 서명을 노립니다",
      subtitle: "분 단위라면 전송 중에도",
      diagram: {
        nodes: [
          { id: "fast", label: "빠른 시계", role: "주기 약 1µs", x: C[0], y: R[0], tone: "muted" },
          { id: "slow", label: "느린 시계", role: "주기 약 1ms", x: C[1], y: R[0], tone: "muted" },
          { id: "gain", label: "보상", role: "연결·낮은 오류", x: C[1], y: R[2], tone: "muted" },
          { id: "transit", label: "전송 중", role: "거래 서명", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "fast", to: "transit", label: "분 단위면" }],
        highlight: ["transit"],
      },
      takeaway: "빠른 시계가 분 단위면 **전송 중** 키도 위험입니다",
      narration: "한 추정서는 빠른 시계 초전도 기계가 분 단위로 키를 풀 수 있다고 적습니다. 그렇다면 전송 중인 서명도 노릴 수 있습니다.",
      mentions: ["전송 중", "빠른 시계"],
    },
    {
      label: "보관중",
      title: "느린 기계는 오래 드러난 키부터 노립니다",
      subtitle: "며칠 이상이 걸린다면",
      diagram: {
        nodes: [
          { id: "fast", label: "빠른 시계", role: "주기 약 1µs", x: C[0], y: R[0], tone: "muted" },
          { id: "slow", label: "느린 시계", role: "주기 약 1ms", x: C[1], y: R[0], tone: "muted" },
          { id: "transit", label: "전송 중", role: "거래 서명", x: C[0], y: R[2], tone: "muted" },
          { id: "stored", label: "보관 중", role: "오래 공개된 키", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "slow", to: "stored", label: "며칠 이상" }],
        highlight: ["stored"],
      },
      takeaway: "느린 시계는 **보관 중**인 공개키가 먼저 과녁입니다",
      narration: "느린 시계 기계가 키 하나에 며칠 이상 걸린다면 오래 공개돼 있는 키가 먼저 과녁입니다. 위협의 모양이 방식에 따라 갈립니다.",
      mentions: ["보관 중", "느린 시계"],
      footnote: "느린 시계의 소요 시간은 해당 추정서 초록에 없어 확인하지 못했습니다.",
    },
  ],
};
