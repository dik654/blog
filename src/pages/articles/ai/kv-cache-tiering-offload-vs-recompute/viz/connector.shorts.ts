import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, ...(tone ? { tone } : {}) });

/** 본문 대응: connector(스케줄러 쪽·워커 쪽 연결부의 분담). 구성은 vLLM 문서의 설명. */
export const KV_CONNECTOR_SHORT: ShortExplainerSpec = {
  id: "kv-connector",
  tag: "KV 계층 · 분담",
  question: "누가 무엇을 맡을까?",
  scenes: [
    {
      label: "두 끝",
      title: "엔진과 저장소를 바로 잇지 않는다",
      subtitle: "조합마다 새 코드가 필요해서",
      diagram: {
        nodes: [
          row("engine", "엔진", "KV를 놓는 모양이 제각각", 0),
          row("store", "저장소", "CPU 메모리 · 디스크 · 원격", 3, "store"),
        ],
        edges: [],
        highlight: ["engine", "store"],
      },
      takeaway: "**엔진**과 **저장소** 사이에 한 겹을 둔다",
      narration: "엔진마다 KV 모양이 다르고 저장소도 제각각이라, 둘을 바로 이으면 조합마다 코드를 새로 써야 한다.",
      mentions: ["엔진", "저장소"],
    },
    {
      label: "스케줄러",
      title: "무엇을 옮길지는 스케줄러 쪽이 정한다",
      subtitle: "스케줄러와 같은 프로세스",
      diagram: {
        nodes: [
          row("engine", "엔진", "요청의 앞부분을 물음", 0),
          row("sched", "스케줄러 쪽", "어떤 전송을 할지 정함", 1, "accent"),
          row("store", "저장소", "CPU 메모리 · 디스크 · 원격", 3, "store"),
        ],
        edges: [{ from: "engine", to: "sched" }],
        pulses: [{ from: "engine", to: "sched", kind: "request" }],
        highlight: ["sched"],
      },
      takeaway: "**스케줄러 쪽**이 어느 계층인지 답한다",
      narration: "엔진이 요청의 앞부분이 어느 계층에 있는지 물으면 스케줄러 쪽 연결부가 어떤 전송을 할지 정한다.",
      mentions: ["스케줄러 쪽", "엔진"],
    },
    {
      label: "워커",
      title: "byte를 옮기는 일은 워커 쪽이 한다",
      subtitle: "attention 모듈과 함께, 층별로",
      diagram: {
        nodes: [
          row("engine", "엔진", "attention이 KV를 읽음", 0),
          row("sched", "스케줄러 쪽", "어떤 전송을 할지 정함", 1),
          row("work", "워커 쪽", "층별 저장·불러오기", 2, "accent"),
          row("store", "저장소", "CPU 메모리 · 디스크 · 원격", 3, "store"),
        ],
        edges: [{ from: "engine", to: "sched" }, { from: "sched", to: "work" }, { from: "store", to: "work" }],
        pulses: [{ from: "store", to: "work", kind: "payload" }],
        highlight: ["work"],
      },
      takeaway: "**워커 쪽**이 KV를 층별로 옮긴다",
      narration: "워커 쪽 연결부는 attention 모듈과 함께 저장소의 KV를 층별로 저장하고 불러온다.",
      mentions: ["워커 쪽", "저장소"],
    },
  ],
};
