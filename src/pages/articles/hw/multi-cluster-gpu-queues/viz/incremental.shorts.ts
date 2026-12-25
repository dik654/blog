import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: modes(AllAtOnce와 Incremental) 계산 장부. 작업 클러스터 6곳, 자리가 있는 곳은 목록의 여섯 번째(설명용 가정).
 * 문서 값: Incremental 기본 묶음 3, 5분 안에 수락한 곳이 없으면 다음 묶음을 더함. 지연 = (올림(순번 ÷ stepSize) − 1) × 5분.
 * 요청·복사 지시는 분홍 원, 복사된 Workload는 하늘색 네모. 상자 id는 장면 사이에서 재사용한다.
 */

const MGR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "mgr", label: "관리 클러스터", role, x: C[0], y: R[0], tone });
const G1 = (label: string, role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "g1", label, role, x: C[1], y: R[0], tone });
const G2 = (label: string, role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "g2", label, role, x: C[1], y: R[1], tone });
const WIN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "win", label: "작업 6", role, x: C[0], y: R[2], tone });

export const MULTIKUEUE_INCREMENTAL_SHORT: ShortExplainerSpec = {
  id: "multikueue-incremental",
  tag: "여러 클러스터 · 묶음 지명",
  question: "자리가 있는 곳이 여섯 번째면 Incremental은 얼마나 늦을까?",
  scenes: [
    {
      label: "AllAtOnce",
      title: "AllAtOnce는 여섯 곳에 한꺼번에 복사합니다",
      subtitle: "빠르지만 복사본이 많습니다",
      diagram: {
        nodes: [MGR("예약을 끝냄"), G1("작업 1~6", "복사본 6개", "accent"), WIN("바로 수락", "accent")],
        edges: [{ from: "mgr", to: "g1", label: "복사" }, { from: "g1", to: "win", dir: "none" }],
        pulses: [{ from: "mgr", to: "g1", kind: "payload" }],
        highlight: ["g1"],
      },
      takeaway: "**복사본 6개**가 만들어지지만 대기는 없습니다",
      narration: "AllAtOnce는 관리 클러스터가 할당량을 예약하자마자 작업 1~6 모두에 복사합니다. 가장 빨리 수락하는 곳을 찾지만 복사본이 클러스터 수만큼 만들어집니다.",
      mentions: ["관리 클러스터", "작업 1~6", "복사본 6개"],
    },
    {
      label: "첫 묶음",
      title: "Incremental은 먼저 세 곳에만 복사합니다",
      subtitle: "묶음 기본 크기는 3",
      diagram: {
        nodes: [MGR("5분을 셈"), G1("묶음 1", "작업 1·2·3에 복사", "accent"), WIN("아직 지명 전", "muted")],
        edges: [{ from: "mgr", to: "g1", label: "복사" }],
        pulses: [{ from: "mgr", to: "g1", kind: "payload" }],
        highlight: ["g1"],
      },
      takeaway: "목록 앞의 **세 곳**만 먼저 지명합니다",
      narration: "Incremental은 MultiKueueConfig의 목록 순서대로 세 곳(작업 1·2·3)을 묶음 1로 지명합니다. 관리 클러스터는 이 묶음 중 수락하는 곳이 있는지 5분을 셉니다.",
      mentions: ["관리 클러스터", "묶음 1", "작업 1·2·3"],
    },
    {
      label: "5분",
      title: "5분 안에 수락한 곳이 없습니다",
      subtitle: "세 곳 모두 24장이 없습니다",
      diagram: {
        nodes: [MGR("5분이 지남", "warn"), G1("묶음 1", "아무도 수락 안 함", "warn"), WIN("아직 지명 전", "muted")],
        edges: [{ from: "mgr", to: "g1", dir: "none", dashed: true }],
        highlight: ["mgr"],
      },
      takeaway: "묶음 1이 **수락하지 않으면** 5분이 지납니다",
      narration: "묶음 1의 세 곳 모두 24장을 한꺼번에 줄 수 없어 5분이 지나도 수락하지 않습니다. 관리 클러스터는 다음 묶음을 더할 때가 됩니다.",
      mentions: ["관리 클러스터", "묶음 1", "5분"],
    },
    {
      label: "둘째 묶음",
      title: "둘째 묶음에서 여섯 번째 곳이 수락합니다",
      subtitle: "지연은 5분 한 번",
      diagram: {
        nodes: [MGR("5분 뒤 시작", "accent"), G1("묶음 1", "복사본 남아 있음", "muted"), G2("묶음 2", "작업 4·5·6 추가", "accent"), WIN("수락, 이김", "accent")],
        edges: [{ from: "mgr", to: "g2" }, { from: "g2", to: "win", dir: "none" }],
        pulses: [{ from: "mgr", to: "g2", kind: "payload" }, { from: "win", to: "mgr", kind: "request", delay: 0.7 }],
        highlight: ["win"],
      },
      takeaway: "(2 − 1) × 5분 = **5분** 늦게 시작합니다",
      narration: "5분이 지나 묶음 2로 작업 4·5·6이 더해지고 여섯 번째 곳인 작업 6이 수락합니다. 올림(6 ÷ 3)은 2번째 묶음이라 지연은 (2 − 1) × 5분, 곧 5분입니다.",
      mentions: ["묶음 2", "작업 6", "5분"],
    },
    {
      label: "stepSize 1",
      title: "묶음이 한 곳이면 여섯 번째까지 다섯 번 기다립니다",
      subtitle: "(6 − 1) × 5분",
      diagram: {
        nodes: [MGR("한 곳씩 지명", "warn"), G1("묶음 1~5", "한 곳씩 5분씩", "warn"), WIN("25분 뒤 수락", "warn")],
        edges: [{ from: "mgr", to: "g1", label: "복사" }, { from: "g1", to: "win", dir: "none", dashed: true }],
        pulses: [{ from: "mgr", to: "g1", kind: "payload" }],
        highlight: ["win"],
      },
      takeaway: "stepSize가 1이면 같은 상황이 **25분**으로 늘어납니다",
      narration: "stepSize를 1로 두면 한 번에 한 곳씩 지명해 여섯 번째인 작업 6이 지명되기까지 5번 기다립니다. 지연이 (6 − 1) × 5분, 곧 25분이 됩니다.",
      mentions: ["작업 6", "25분", "5분"],
    },
  ],
};
