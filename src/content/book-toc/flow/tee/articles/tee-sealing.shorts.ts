// 장면 1 overview, 장면 2 identity-policy, 장면 3 blob-migration, 장면 4 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 신뢰", "2장 확인"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te05",
  tag: "저장과 복구",
  question: "누가 급여 키를 다시 열까?",
  scenes: [
    {
      label: "재부팅",
      title: "재부팅 뒤 같은 프로그램이 요청한다",
      subtitle: "급여 서명 키를 봉인한 예",
      diagram: trace([["확인 결과", "v1 허용"], ["급여 서명 키", "봉인해 저장"], ["재부팅", "같은 플랫폼"], ["인클레이브", "v1로 복구"]]),
      takeaway: "다시 열 수 있는 대상을 정한 뒤 **급여 서명 키**를 봉인한다",
      narration: "확인 결과 v1을 허용했다. 급여 서명 키를 봉인해 두면 같은 플랫폼을 재부팅한 뒤 같은 조건을 만족하는 인클레이브가 다시 열 수 있다.",
      mentions: ["확인 결과", "급여 서명 키", "재부팅", "인클레이브"],
    },
    {
      label: "업데이트",
      title: "v1.1로 바뀐 뒤 정책을 비교한다",
      subtitle: "서명자와 제품이 같고 보안 버전 조건도 맞는다",
      diagram: trace([["새 버전", "v1.1"], ["측정값", "v1과 다름"], ["MRENCLAVE", "개봉 거부"], ["MRSIGNER", "조건 충족"]]),
      takeaway: "**측정값**을 고정했는지 서명자를 기준으로 삼았는지에 따라 결과가 달라진다",
      narration: "새 버전의 측정값이 달라 MRENCLAVE 정책에서는 열 수 없다. 같은 서명자가 서명한 허용 버전이라 MRSIGNER 정책에서는 열 수 있다.",
      mentions: ["새 버전", "측정값", "MRENCLAVE", "MRSIGNER"],
    },
    {
      label: "세대",
      title: "예전에 봉인한 자료를 확인한다",
      subtitle: "기대하는 카운터가 2인 경우",
      diagram: trace([["기존 자료", "인증 태그 일치"], ["카운터", "1"], ["기대값", "2"], ["판정", "복귀 거부"]]),
      takeaway: "태그가 맞아도 **카운터**로 최신성을 따로 본다",
      narration: "기존 자료의 인증 태그는 맞지만 카운터가 1이다. 기대값 2와 달라 과거 상태로의 복귀를 거부하는 판정을 내린다.",
      mentions: ["기존 자료", "카운터", "기대값", "판정"],
    },
    {
      label: "복구",
      title: "새 자료를 저장하다가 중단됐다",
      subtitle: "이전 기록과 두 세대를 대조한다",
      diagram: trace([["이전 세대", "g1 완전"], ["새 세대", "g2 불완전"], ["이전 기록", "완료 여부"], ["복구 조건", "쓸 세대 확인"]]),
      takeaway: "**복구 조건**을 확인하기 전에는 g1을 지우지 않는다",
      narration: "이전 세대 g1은 온전하고 새 세대 g2는 쓰다 멈췄다. 이전 기록으로 복구 조건을 확인할 때까지 두 자료를 보존한다.",
      mentions: ["이전 세대", "새 세대", "이전 기록", "복구 조건"],
    },
  ],
};
