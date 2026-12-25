import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: real-data(4절). 가네시의 2013년 Phoenix 사고(본인 기억, 당사자 1인칭).
 * 숫자는 본문과 같다: 키 공간 약 230만 개, 파일 핸들당 약 5MB, 다시 띄울 때 필요한 램 14TB(본인 기억).
 * 230만 × 5MB는 약 11.5TB라서 14TB가 설명되지 않는다는 요약자의 지적까지 마지막 장면에 둔다.
 * 시각이 빈 행 → 1970년 읽기 → 구간 전부 요청 → 서버 사망의 연결이 핵심이다.
 */
const ROW: ShortNode = { id: "row", label: "시각이 빈 행", role: "실제 금융 데이터", x: C[0], y: R[0] };
const EPOCH: ShortNode = { id: "epoch", label: "1970-01-01", role: "시각 0으로 읽힘", x: C[1], y: R[0], tone: "warn" };
const RETAIN: ShortNode = { id: "retain", label: "보존 로직", role: "그날부터 지금까지", x: C[1], y: R[1] };
const KEYS: ShortNode = { id: "keys", label: "10분 구간 키", role: "약 230만 개", x: C[0], y: R[1] };
const HANDLE: ShortNode = { id: "handle", label: "파일 핸들", role: "개당 약 5MB", x: C[0], y: R[2] };
const SERVER: ShortNode = { id: "server", label: "서버", role: "메모리가 바닥남", x: C[1], y: R[2], tone: "warn" };
const SUM: ShortNode = { id: "sum", label: "곱셈 약 11.5TB", role: "14TB와 안 맞음", x: C[1], y: R[3], tone: "muted" };

export const FDE_PHOENIX_1970_SHORT: ShortExplainerSpec = {
  id: "fde-phoenix-epoch",
  tag: "현장 사례 · 첫 실데이터",
  question: "시각이 빈 행 하나가 어떻게 서버를 죽였을까?",
  scenes: [
    {
      label: "빈 시각",
      title: "시험 자료에 없던 빈 시각이 있었습니다",
      subtitle: "대형 금융기관의 실제 데이터입니다",
      diagram: {
        nodes: [ROW, EPOCH],
        edges: [{ from: "row", to: "epoch" }],
        pulses: [{ from: "row", to: "epoch", kind: "payload" }],
        marks: [
          { x: 144, y: 118, text: "시험 자료에는 없던", anchor: "middle" },
          { x: 144, y: 142, text: "빈 칸이 실제에 있음", anchor: "middle" },
        ],
        highlight: ["row", "epoch"],
      },
      takeaway: "빈 시각이 **1970년**으로 읽힙니다",
      narration: "시각이 빈 행을 컴퓨터가 시각 0으로 읽자 기준일인 1970-01-01이 되었습니다.",
      mentions: ["시각이 빈 행", "1970-01-01"],
    },
    {
      label: "구간 요청",
      title: "보존 로직이 그날부터 전부 요청합니다",
      subtitle: "지금까지의 10분 구간이 모두 대상입니다",
      diagram: {
        nodes: [ROW, EPOCH, RETAIN],
        edges: [
          { from: "row", to: "epoch", dir: "none" },
          { from: "epoch", to: "retain", label: "시작점" },
        ],
        pulses: [{ from: "epoch", to: "retain", kind: "request" }],
        highlight: ["retain"],
      },
      takeaway: "시작점이 틀리니 **구간 전부**가 대상이 됩니다",
      narration: "보존 로직은 1970년 1월 1일부터 지금까지의 10분 구간을 전부 요청했습니다.",
      mentions: ["보존 로직", "시작점"],
    },
    {
      label: "키 공간",
      title: "키 공간이 약 230만 개가 됩니다",
      subtitle: "본인 기억에 남은 숫자입니다",
      diagram: {
        nodes: [ROW, EPOCH, RETAIN, KEYS],
        edges: [
          { from: "row", to: "epoch", dir: "none" },
          { from: "epoch", to: "retain", dir: "none" },
          { from: "retain", to: "keys", label: "만듦" },
        ],
        pulses: [{ from: "retain", to: "keys", kind: "payload" }],
        highlight: ["keys"],
      },
      takeaway: "구간마다 키가 생겨 **약 230만 개**입니다",
      narration: "10분 구간 키가 하나씩 생겨 키 공간이 약 230만 개로 늘었습니다. 숫자는 본인의 기억입니다.",
      mentions: ["10분 구간 키", "약 230만 개"],
    },
    {
      label: "파일 핸들",
      title: "키마다 파일 핸들이 하나씩 필요합니다",
      subtitle: "핸들 하나가 약 5MB를 차지합니다",
      diagram: {
        nodes: [ROW, EPOCH, RETAIN, KEYS, HANDLE],
        edges: [
          { from: "row", to: "epoch", dir: "none" },
          { from: "epoch", to: "retain", dir: "none" },
          { from: "retain", to: "keys", dir: "none" },
          { from: "keys", to: "handle", label: "열기" },
        ],
        pulses: [{ from: "keys", to: "handle", kind: "request" }],
        highlight: ["handle"],
      },
      takeaway: "열린 핸들마다 **약 5MB**가 듭니다",
      narration: "키마다 파일 핸들이 열리고 핸들 하나가 메모리 약 5MB를 차지했습니다.",
      mentions: ["파일 핸들", "약 5MB"],
    },
    {
      label: "서버 사망",
      title: "서버가 메모리 부족으로 죽었습니다",
      subtitle: "다시 띄우려면 램 14TB가 필요했다고 기억합니다",
      diagram: {
        nodes: [ROW, EPOCH, RETAIN, KEYS, HANDLE, SERVER],
        edges: [
          { from: "row", to: "epoch", dir: "none" },
          { from: "epoch", to: "retain", dir: "none" },
          { from: "retain", to: "keys", dir: "none" },
          { from: "keys", to: "handle", dir: "none" },
          { from: "handle", to: "server" },
        ],
        pulses: [{ from: "handle", to: "server", kind: "payload" }],
        marks: [{ x: 286, y: 220, text: "필요한 램 14TB(기억)", tone: "warn", anchor: "end" }],
        highlight: ["server"],
      },
      takeaway: "고객 쪽 운영이 **멈췄습니다**",
      narration: "핸들이 쌓이자 서버가 메모리 부족으로 죽었고, 다시 띄우려면 램 14TB가 필요했다고 본인은 기억합니다.",
      mentions: ["서버", "램 14TB"],
    },
    {
      label: "숫자",
      title: "곱해 보면 14TB가 되지 않습니다",
      subtitle: "그래서 크기보다 방향으로 읽습니다",
      diagram: {
        nodes: [ROW, EPOCH, RETAIN, KEYS, HANDLE, SERVER, SUM],
        edges: [
          { from: "row", to: "epoch", dir: "none" },
          { from: "epoch", to: "retain", dir: "none" },
          { from: "retain", to: "keys", dir: "none" },
          { from: "keys", to: "handle", dir: "none" },
          { from: "handle", to: "server", dir: "none" },
          { from: "server", to: "sum", dir: "none", label: "대조", labelSide: "flip" },
        ],
        highlight: ["sum"],
      },
      takeaway: "숫자는 **기억**이라 방향만 받습니다",
      narration: "230만에 5MB를 곱하면 약 11.5TB라서 14TB는 설명되지 않습니다. 강연 요약자도 이 점을 짚어 두었습니다.",
      mentions: ["약 11.5TB", "14TB"],
    },
  ],
};
