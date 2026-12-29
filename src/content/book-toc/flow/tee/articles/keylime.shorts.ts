// 장면 1 overview, 장면 2 quote-policy, 장면 3 ima-measured-boot, 장면 4 release-gate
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
    zoom: { path: ["3권 서비스", "5장 배포"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te12",
  tag: "정책 확인",
  question: "파일 하나가 바뀌면?",
  scenes: [
    {
      label: "부팅 뒤",
      title: "급여 컴퓨터에서 파일 하나가 바뀌었다",
      subtitle: "부팅과 실행 중 기록을 구별한다",
      diagram: trace([["부팅 기록", "승인한 이미지"], ["급여 컴퓨터", "실행 시작"], ["파일 3", "내용 변경"], ["IMA 목록", "h₃′ 기록"]]),
      takeaway: "부팅이 끝난 뒤 바뀐 **파일 3**은 실행 중 측정한다",
      narration: "부팅 기록에 승인한 이미지가 남았다. 급여 컴퓨터가 실행을 시작한 뒤 파일 3이 바뀌었다. IMA 목록의 해시값은 h₃′이 된다.",
      mentions: ["부팅 기록", "급여 컴퓨터", "파일 3", "IMA 목록"],
    },
    {
      label: "재계산",
      title: "서명과 로그는 모두 맞는다",
      subtitle: "이번 요청의 보고서라고 확인한 경우",
      diagram: trace([["서명 Q", "1"], ["최신성 N", "1"], ["PCR 10", "서명된 값"], ["재계산", "v3와 일치"], ["일관성 L", "1"]]),
      takeaway: "**일관성 L**은 목록이 측정값과 맞는다는 뜻이다",
      narration: "서명 Q와 최신성 N을 통과했다. 로그 재계산 결과 v3가 보고서의 PCR 10과 일치해 일관성 L도 1이다.",
      mentions: ["서명 Q", "최신성 N", "PCR 10", "재계산", "일관성 L"],
    },
    {
      label: "기준",
      title: "측정한 해시값을 허용 목록과 대조한다",
      subtitle: "세 번째 파일이 다르다",
      diagram: trace([["실행 기록", "h₃′"], ["허용 목록", "h₁ h₂ h₃"], ["정책 P", "0"], ["지급 R", "0"]]),
      takeaway: "로그가 일치해도 **정책 P**가 0이면 키를 내주지 않는다",
      narration: "실행 기록에는 h₃′이 있지만 허용 목록에는 h₃까지만 있다. 정책 P가 0이라 지급 R도 0이다.",
      mentions: ["실행 기록", "허용 목록", "정책 P", "지급 R"],
    },
    {
      label: "조치",
      title: "급여 키를 내주지 않고 노드를 격리한다",
      subtitle: "다음 검증을 위해 남기는 자료",
      diagram: trace([["급여 키", "지급 0건"], ["노드", "격리"], ["사유", "파일 불일치"], ["정책 판정", "버전과 함께 기록"]]),
      takeaway: "**정책 판정**과 어떤 자료를 비교했는지 함께 남긴다",
      narration: "급여 키 지급은 0건이다. 이 노드를 격리하고 파일 불일치 사유와 정책 판정, 정책 버전과 증거의 해시값을 기록한다.",
      mentions: ["급여 키", "노드", "사유", "정책 판정"],
    },
  ],
};
