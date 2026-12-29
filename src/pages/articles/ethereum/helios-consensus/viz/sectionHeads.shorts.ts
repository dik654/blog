import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells2 = [["기준 블록", "새 갱신 자료"], ["시각 순서", "8,193"], ["지지와 확정", "8,192"], ["서명 기간", "1"], ["두 경로", "일치"], ["참여 키", "342칸"], ["집계 서명", "일치"], ["검증 결과", "적용 후보"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc22-s2",
  tag: "검사",
  question: "서명만 맞으면 될까?",
  scenes: [
    {
      label: "서명 기간",
      title: "슬롯을 먼저 나란히 둔다",
      subtitle: "현재 슬롯 8,200에서 확인",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "서명한 때는 **8,193**이다.",
      narration: "현재 8,200에서 시각 순서를 확인한다. 지지와 확정 슬롯은 8,192이고 서명 기간은 1이다.",
      mentions: ["시각 순서", "지지와 확정", "8,192", "서명 기간"],
    },
    {
      label: "참여 키",
      title: "두 경로를 대조한다",
      subtitle: "현재 슬롯 8,200에서 확인",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**두 경로**가 같은 상태를 가리켜야 한다.",
      narration: "확정 헤더와 차기 명단에 이르는 두 경로가 맞으면 참여 키 342칸을 고른다.",
      mentions: ["두 경로", "참여 키", "342칸"],
    },
    {
      label: "검증 결과",
      title: "서명 검사를 마친다",
      subtitle: "현재 슬롯 8,200에서 확인",
      diagram: trace(cells2),
      takeaway: "검증이 끝나야 **적용 후보**가 된다.",
      narration: "집계 서명이 맞고 다른 검사도 통과하면 검증 결과는 적용 후보다.",
      mentions: ["집계 서명", "검증 결과", "적용 후보"],
    },
  ],
};

const cells5 = [["기준 블록", "새 갱신 자료"], ["참여 수", "342칸"], ["기준 비교", "1,026"], ["기준값", "1,024"], ["검사 결과", "통과"], ["헤더 갱신", "8,192"], ["두 명단", "K1과 K2"], ["검토 결과", "T1"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc22-s5",
  tag: "결과",
  question: "T1에 무엇이 담길까?",
  scenes: [
    {
      label: "기준값",
      title: "정수로 참여를 비교한다",
      subtitle: "u-8193을 적용한 사례",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**1,026**은 1,024보다 크다.",
      narration: "참여 수 342칸의 세 배는 1,026이다. 기준값 1,024는 512칸의 두 배다.",
      mentions: ["참여 수", "342칸", "1,026", "기준값"],
    },
    {
      label: "헤더 갱신",
      title: "새 헤더를 살핀다",
      subtitle: "u-8193을 적용한 사례",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**8,192**는 이전 확정 슬롯보다 크다.",
      narration: "검증이 끝났고 헤더 갱신 조건도 맞아 8,192의 헤더를 반영한다.",
      mentions: ["헤더 갱신", "8,192"],
    },
    {
      label: "검토 결과",
      title: "두 명단을 옮긴다",
      subtitle: "u-8193을 적용한 사례",
      diagram: trace(cells5),
      takeaway: "메모리 상태가 **T1**이 된다.",
      narration: "두 명단은 K1과 K2가 된다. 검토 결과 T1은 재시작 뒤 복구를 보장하지 않는다.",
      mentions: ["두 명단", "K1과 K2", "검토 결과", "T1"],
    },
  ],
};
