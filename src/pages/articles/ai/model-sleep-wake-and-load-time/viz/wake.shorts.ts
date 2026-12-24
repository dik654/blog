import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(빈 GPU) → path(디스크 2.7 s, 원격 16 s) → sleep(CPU 메모리로 내림, 깨움, 레벨 2).
 * 숫자는 ../../model-sleep-wake-and-load-time.tsx 머리 주석의 공유 숫자(모두 설명용 가정): 가중치 16 GB, 원격 1 GB/s, NVMe 6 GB/s, 호스트→GPU 25 GB/s.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const REQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "req", label: "요청", role, x: C[0], y: R[0], tone });
const GPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gpu", label: "GPU", role, x: C[1], y: R[0], tone });
const DISK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "disk", label: "디스크", role, x: C[0], y: R[1], tone });
const FAR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "far", label: "원격 저장소", role, x: C[0], y: R[2], tone });
const CPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cpu", label: "CPU 메모리", role, x: C[1], y: R[1], tone });

export const MODEL_WAKE_SHORT: ShortExplainerSpec = {
  id: "model-sleep-wake",
  tag: "모델 내리기와 올리기",
  question: "안 쓰던 모델의 요청이 오면 얼마 만에 답할 수 있을까?",
  scenes: [
    {
      label: "비어 있음",
      title: "쓰지 않아 내린 모델의 요청이 옵니다",
      subtitle: "가중치 16 GB가 GPU에 없습니다",
      diagram: {
        nodes: [REQ("그 모델 질문"), GPU("가중치 없음", "warn")],
        edges: [{ from: "req", to: "gpu", label: "도착" }],
        pulses: [{ from: "req", to: "gpu", kind: "request" }],
        marks: [
          { x: 144, y: 150, text: "8B × 2 byte", anchor: "middle" },
          { x: 144, y: 176, text: "= 16 GB", anchor: "middle", tone: "accent" },
        ],
        highlight: ["gpu"],
      },
      takeaway: "요청이 와도 GPU에 **가중치가 없습니다**",
      narration: "다른 모델에게 GPU 자리를 내준 모델의 요청이 들어옵니다. 8B 모델 가중치 16 GB가 GPU에 없으니 먼저 어디선가 올려야 합니다.",
      mentions: ["요청", "GPU"],
    },
    {
      label: "디스크",
      title: "로컬 디스크에서 읽어 올리면 2.7초입니다",
      subtitle: "16 GB ÷ 6 GB/s",
      diagram: {
        nodes: [REQ("기다림", "muted"), GPU("받는 중", "accent"), DISK("체크포인트", "store")],
        edges: [{ from: "req", to: "gpu", dashed: true }, { from: "disk", to: "gpu" }],
        pulses: [{ from: "disk", to: "gpu", kind: "payload" }],
        marks: [{ x: 144, y: 190, text: "16 GB ÷ 6 GB/s = 2.7초", anchor: "middle", tone: "accent" }],
        highlight: ["disk"],
      },
      takeaway: "디스크에서는 **2.7초**가 걸립니다",
      narration: "체크포인트가 로컬 디스크에 있으면 16 GB를 초당 6 GB로 읽어 GPU에 올립니다. 이 시간만큼 첫 요청은 기다립니다.",
      mentions: ["디스크", "2.7초"],
    },
    {
      label: "원격",
      title: "원격 저장소에서는 16초입니다",
      subtitle: "16 GB ÷ 1 GB/s, 디스크를 거쳐 올립니다",
      diagram: {
        nodes: [REQ("기다림", "muted"), GPU("받는 중", "accent"), DISK("체크포인트", "muted"), FAR("1 GB/s 망", "store")],
        edges: [{ from: "disk", to: "gpu", dashed: true }, { from: "far", to: "disk", label: "16초" }],
        pulses: [{ from: "far", to: "disk", kind: "payload" }],
        highlight: ["far"],
      },
      takeaway: "원격 저장소에서는 **16초**입니다",
      narration: "이 서버에 체크포인트가 없으면 원격 저장소에서 16 GB를 1 GB/s로 받아야 합니다. 가장 느린 구간이 전체 시간을 정해서 16초입니다.",
      mentions: ["원격 저장소", "16초"],
    },
    {
      label: "재우기",
      title: "내릴 때 가중치를 CPU 메모리에 옮겨 둡니다",
      subtitle: "프로세스는 그대로 두고 GPU 메모리만 비움",
      diagram: {
        nodes: [REQ("대기 없음", "muted"), GPU("자리 비움"), DISK("체크포인트", "muted"), CPU("16 GB 사본", "store")],
        edges: [{ from: "gpu", to: "cpu", label: "내림", labelSide: "flip" }],
        pulses: [{ from: "gpu", to: "cpu", kind: "payload" }],
        highlight: ["cpu"],
      },
      takeaway: "재우기는 가중치를 **CPU 메모리**에 둡니다",
      narration: "레벨 1로 재우면 가중치를 CPU 메모리로 옮기고 KV 캐시는 버립니다. 서버 프로세스는 멈추지 않아 GPU 메모리만 비게 됩니다.",
      mentions: ["CPU 메모리", "GPU"],
    },
    {
      label: "깨우기",
      title: "요청이 오면 CPU 메모리에서 올려 0.64초입니다",
      subtitle: "16 GB ÷ 25 GB/s",
      diagram: {
        nodes: [REQ("그 모델 질문"), GPU("받는 중", "accent"), DISK("체크포인트", "muted"), CPU("16 GB 사본", "store")],
        edges: [{ from: "req", to: "gpu", dashed: true }, { from: "cpu", to: "gpu", label: "0.64초", labelSide: "flip" }],
        pulses: [
          { from: "req", to: "cpu", kind: "request" },
          { from: "cpu", to: "gpu", kind: "payload", delay: 0.8 },
        ],
        highlight: ["gpu"],
      },
      takeaway: "깨우는 데 **0.64초**면 됩니다",
      narration: "요청이 오면 CPU 메모리의 사본을 25 GB/s로 올려 약 0.64초에 깨웁니다. 디스크 2.7초와 원격 16초보다 훨씬 짧습니다.",
      mentions: ["CPU 메모리", "0.64초"],
    },
    {
      label: "레벨 2",
      title: "CPU 메모리가 모자라면 사본 없이 재웁니다",
      subtitle: "깨울 때 디스크에서 다시 읽습니다",
      diagram: {
        nodes: [REQ("그 모델 질문"), GPU("받는 중", "accent"), DISK("체크포인트", "store"), CPU("사본 없음", "muted")],
        edges: [{ from: "req", to: "gpu", dashed: true }, { from: "disk", to: "gpu" }],
        pulses: [{ from: "disk", to: "gpu", kind: "payload" }],
        marks: [{ x: 144, y: 190, text: "디스크에서 2.7초", anchor: "middle", tone: "accent" }],
        highlight: ["disk"],
      },
      takeaway: "레벨 2는 CPU 자리를 아끼고 **2.7초**를 냅니다",
      narration: "레벨 2는 가중치를 버리고 깨울 때 디스크에서 다시 읽게 합니다. CPU 메모리 16 GB를 아끼는 대신 깨우는 시간이 2.7초로 늘어납니다.",
      mentions: ["CPU 메모리", "디스크", "2.7초"],
    },
  ],
};
