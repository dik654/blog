import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(어느 클러스터에 넣나) → roles(관리와 작업 클러스터) → trace(복사·먼저 수락한 쪽이 이김·삭제·Job 생성).
 * 사례: 24 GPU(8장짜리 Pod 3개)가 필요한 Job. 작업 클러스터 A·B·C의 빈 GPU는 16·28·8(모두 가정).
 * 숫자는 ../../multi-cluster-gpu-queues.tsx 머리 주석의 공유 숫자와 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const USER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "user", label: "사용자", role, x: C[0], y: R[0], tone });
const MANAGER = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "manager", label: "관리 클러스터", role, x: C[0], y: R[1], tone });
const WA = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "wa", label: "작업 A", role, x: C[1], y: R[0], tone });
const WB = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "wb", label: "작업 B", role, x: C[1], y: R[1], tone });
const WC = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "wc", label: "작업 C", role, x: C[1], y: R[2], tone });

export const MULTIKUEUE_DISPATCH_SHORT: ShortExplainerSpec = {
  id: "multikueue-dispatch",
  tag: "GPU 클러스터 · 여러 큐",
  question: "24장짜리 Job은 어느 클러스터에서 돌까?",
  scenes: [
    {
      label: "구성",
      title: "관리 클러스터 하나가 작업 클러스터들을 잇는다",
      subtitle: "빈 GPU는 A 16, B 28, C 8",
      diagram: {
        nodes: [USER("Job을 냄"), MANAGER("연결을 유지"), WA("빈 GPU 16"), WB("빈 GPU 28"), WC("빈 GPU 8")],
        edges: [
          { from: "manager", to: "wa", dir: "none" },
          { from: "manager", to: "wb", dir: "none" },
          { from: "manager", to: "wc", dir: "none" },
        ],
        highlight: ["manager"],
      },
      takeaway: "**관리 클러스터**가 작업 클러스터 셋을 잇는다",
      narration: "사용자는 관리 클러스터 하나에만 Job을 낸다. 관리 클러스터는 작업 A, 작업 B, 작업 C와의 연결을 유지한다.",
      mentions: ["사용자", "관리 클러스터", "작업 A", "작업 B", "작업 C"],
    },
    {
      label: "제출",
      title: "Job이 관리 클러스터의 대기열에 들어온다",
      subtitle: "24 GPU가 필요하다",
      diagram: {
        nodes: [USER("Job 24장"), MANAGER("할당량 예약", "accent"), WA("빈 GPU 16"), WB("빈 GPU 28"), WC("빈 GPU 8")],
        edges: [
          { from: "user", to: "manager", label: "Job" },
          { from: "manager", to: "wa", dir: "none" },
          { from: "manager", to: "wb", dir: "none" },
          { from: "manager", to: "wc", dir: "none" },
        ],
        pulses: [{ from: "user", to: "manager", kind: "payload" }],
        highlight: ["manager"],
      },
      takeaway: "관리 클러스터가 먼저 **할당량을 예약**한다",
      narration: "사용자가 Job을 내면 관리 클러스터가 먼저 할당량을 예약하고, 어느 작업 클러스터로 보낼지는 그다음에 정한다.",
      mentions: ["사용자", "관리 클러스터", "할당량"],
    },
    {
      label: "복사",
      title: "대기 요청의 복사본을 작업 클러스터마다 보낸다",
      subtitle: "Job이 아니라 대기 요청이다",
      diagram: {
        nodes: [USER("Job 24장", "muted"), MANAGER("복사본을 보냄", "accent"), WA("복사본 대기"), WB("복사본 대기"), WC("복사본 대기")],
        edges: [
          { from: "manager", to: "wa" },
          { from: "manager", to: "wb" },
          { from: "manager", to: "wc" },
        ],
        pulses: [
          { from: "manager", to: "wa", kind: "payload" },
          { from: "manager", to: "wb", kind: "payload" },
          { from: "manager", to: "wc", kind: "payload" },
        ],
        highlight: ["manager"],
      },
      takeaway: "**복사본**만 보내고 Pod는 아직 없다",
      narration: "관리 클러스터는 대기 요청의 복사본을 작업 A, 작업 B, 작업 C에 보낸다. 아직 어느 곳에도 Pod는 뜨지 않았다.",
      mentions: ["관리 클러스터", "복사본", "작업 A", "작업 B", "작업 C"],
    },
    {
      label: "수락",
      title: "자리가 있는 클러스터가 먼저 받아들인다",
      subtitle: "B는 28 ≥ 24, A와 C는 모자란다",
      diagram: {
        nodes: [USER("Job 24장", "muted"), MANAGER("수락을 기다림"), WA("16 < 24", "muted"), WB("24장 수락", "accent"), WC("8 < 24", "muted")],
        edges: [
          { from: "manager", to: "wa", dir: "none" },
          { from: "wb", to: "manager" },
          { from: "manager", to: "wc", dir: "none" },
        ],
        pulses: [{ from: "wb", to: "manager", kind: "request" }],
        highlight: ["wb"],
      },
      takeaway: "**먼저 수락**한 B가 이긴다",
      narration: "24장을 한 번에 줄 수 있는 곳은 작업 B뿐이라, 작업 B가 먼저 수락하고 관리 클러스터에 알린다. 작업 A와 작업 C는 자리가 모자란다.",
      mentions: ["작업 B", "관리 클러스터", "작업 A", "작업 C"],
    },
    {
      label: "삭제",
      title: "이긴 클러스터가 정해지면 나머지 복사본을 지운다",
      subtitle: "B의 이름이 기록된다",
      diagram: {
        nodes: [USER("Job 24장", "muted"), MANAGER("B로 확정", "accent"), WA("복사본 삭제", "warn"), WB("24장 수락", "accent"), WC("복사본 삭제", "warn")],
        edges: [
          { from: "manager", to: "wa", dashed: true },
          { from: "manager", to: "wb", dir: "none" },
          { from: "manager", to: "wc", dashed: true },
        ],
        pulses: [
          { from: "manager", to: "wa", kind: "request" },
          { from: "manager", to: "wc", kind: "request" },
        ],
        highlight: ["wa", "wc"],
      },
      takeaway: "진 쪽 **복사본**은 지워진다",
      narration: "관리 클러스터는 이긴 곳으로 작업 B를 기록하고, 작업 A와 작업 C의 복사본을 삭제한다.",
      mentions: ["관리 클러스터", "작업 B", "작업 A", "작업 C", "복사본"],
    },
    {
      label: "실행",
      title: "이긴 클러스터에만 Job이 만들어져 돈다",
      subtitle: "상태는 관리 클러스터로 되돌아온다",
      diagram: {
        nodes: [USER("진행을 봄", "base"), MANAGER("상태를 맞춤"), WA("복사본 삭제", "muted"), WB("Job 실행", "accent"), WC("복사본 삭제", "muted")],
        edges: [
          { from: "manager", to: "wb", dir: "both" },
        ],
        pulses: [
          { from: "manager", to: "wb", kind: "payload" },
          { from: "wb", to: "manager", kind: "request", delay: 0.8 },
        ],
        highlight: ["wb"],
      },
      takeaway: "**Job**은 B에서만 돌고 상태가 되돌아온다",
      narration: "관리 클러스터는 작업 B에만 Job을 만들고, 작업 B의 진행 상태를 받아 맞춘다. 사용자는 관리 클러스터에서 진행을 본다.",
      mentions: ["관리 클러스터", "작업 B", "Job", "사용자"],
    },
  ],
};
