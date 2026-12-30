// 장면 1 overview, 장면 2 proof-profile, 장면 3 phase-envelope, 장면 4 verification-router, 장면 5 release-gate
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[], splitPoSt = false): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 || (splitPoSt && i === 2) ? "store" : "base",
  }));
  // 정기 점검과 후보 선정은 같은 섹터에 대한 별도 요청이다.
  const edges = nodes.slice(1).map((node, i) => ({
    from: nodes[splitPoSt && i === 2 ? 0 : i].id, to: node.id,
  }));
  return {
    zoom: { path: ["6권 파일 보관", "2부 보관 확인", "4장 저장 증명"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: splitPoSt ? [nodes[2].id, nodes[4].id] : [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-filecoin-proofs",
  tag: "보관 시점",
  question: "어제 맡긴 복제본이 오늘도 있을까?",
  scenes: [
    {
      label: "시점",
      title: "어제 만든 복제본을 오늘 다시 확인한다",
      subtitle: "한 저장 구역의 두 시점",
      diagram: trace([["보관 시점", "섹터 A"], ["어제", "복제본 생성"], ["PoRep", "원본과의 관계"], ["오늘", "보관 여부"], ["PoSt", "새 난수로 검사"], ["검증 기록", "시점별 구분"]]),
      takeaway: "어제의 **PoRep**만으로 오늘의 보관 상태를 알 수 없다",
      narration: "저장 구역인 섹터 A에 복제본을 만들고 PoRep로 원본과의 관계를 확인했다. 오늘도 보관 중인지 확인하려면 PoSt로 다시 검사하고 검증 기록을 남긴다.",
      mentions: ["섹터 A", "PoRep", "PoSt", "검증 기록"],
    },
    {
      label: "목적",
      title: "정기 검사와 블록 후보 선정은 어떻게 다를까?",
      subtitle: "PoSt를 쓰는 두 경우",
      diagram: trace([["보관 시점", "섹터 A"], ["정기 점검", "마감별 목록"], ["WindowPoSt", "보관 확인"], ["블록 후보", "이번 에포크"], ["WinningPoSt", "자격 확인"]], true),
      takeaway: "**정기 점검**에는 WindowPoSt를 쓴다",
      narration: "마감마다 대상 섹터를 확인하는 정기 점검에는 WindowPoSt를 쓴다. 이번 에포크의 블록 후보 자격을 확인할 때는 WinningPoSt를 쓴다. 두 요청은 용도에 맞는 함수로 보낸다.",
      mentions: ["정기 점검", "WindowPoSt", "블록 후보", "WinningPoSt"],
    },
    {
      label: "세대",
      title: "B의 결과를 A의 다음 단계에 쓸 수 있을까?",
      subtitle: "처음 복제할 때의 작업 기록",
      diagram: trace([["보관 시점", "섹터 A"], ["PC2", "A의 작업"], ["앞 기록", "PC1 확인"], ["섹터 B", "J₁(B)"], ["섹터 불일치", "연결 중단"]]),
      takeaway: "**섹터 불일치**가 드러나면 다음 기록을 만들지 않는다",
      narration: "섹터 A의 PC2 작업에서 앞 기록을 읽었더니 섹터 B에서 나온 결과였다. 입력 형식이 맞아도 같은 작업이 아니므로 둘을 연결하지 않는다.",
      mentions: ["섹터 A", "PC2", "앞 기록", "섹터 B"],
    },
    {
      label: "승인",
      title: "섹터 순서가 달라지면 승인할까?",
      subtitle: "정기 검사에서 요청과 결과를 대조하는 예",
      diagram: trace([["보관 시점", "섹터 A"], ["설정", "허용 목록에 있음"], ["바이트", "형식 일치"], ["섹터 순서", "요청과 다름"], ["승인값", "A = 0"]]),
      takeaway: "**섹터 순서**가 요청과 다르면 승인값은 0이다",
      narration: "설정과 바이트 형식이 맞아도 요청과 섹터 순서가 다르면 거부한다. 공개 정보가 일치하고 검증까지 통과해야 승인값이 1이다.",
      mentions: ["설정", "바이트", "섹터 순서", "승인값"],
    },
    {
      label: "운영",
      title: "새 버전에서 작업이 빨리 끝났을까?",
      subtitle: "접수부터 검증이 끝날 때까지",
      diagram: trace([["보관 시점", "섹터 A"], ["판정 대조", "독립 검증"], ["처리 시간", "입출력과 계산"], ["대기 시간", "자원 배정"], ["전체 시간", "검증 완료까지"], ["버전 선택", "실패하면 복구"]]),
      takeaway: "**전체 시간**에는 자원을 기다린 시간도 들어간다",
      narration: "독립 검증으로 판정이 일치하는지 본다. 계산이 빨라져도 입출력과 대기 시간이 늘면 전체 시간이 줄지 않을 수 있다. 시험에 실패하면 이전 버전으로 되돌린다.",
      mentions: ["독립 검증", "대기 시간", "전체 시간"],
    },
  ],
};
