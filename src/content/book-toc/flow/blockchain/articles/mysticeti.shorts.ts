// 장면 1 overview, 장면 2 uncertified-votes, 장면 3 decision-linearize, 장면 4 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "4장 병렬 전파"], origin: { x: 222, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc98",
  tag: "블록 참조",
  question: "첫 지지로 충분할까?",
  scenes: [
    {
      label: "제안",
      title: "리더가 거래를 담은 L을 제안했다",
      subtitle: "검증자 넷 · 같은 투표권",
      diagram: trace([["나중에 온 블록", "앞선 블록 참조"], ["제안 L", "r라운드"], ["첫 지지", "r+1의 세 명"], ["인증서 블록", "r+2의 세 명"], ["직접 확정", "두 조건 충족"]]),
      takeaway: "**첫 지지**를 확인한 뒤 인증서 블록까지 세어야 한다",
      narration: "제안 L을 확인한 뒤 다음 라운드의 참조를 첫 지지로 센다. 그다음 라운드의 인증서 블록까지 모은다. 이렇게 메시지 지연 세 번을 거쳐 직접 확정할 수 있다.",
      mentions: ["제안 L", "첫 지지", "인증서 블록"],
    },
    {
      label: "집계",
      title: "두 후보가 같은 표를 얻은 것처럼 보인다",
      subtitle: "다른 예 · L과 L′이 같은 자리에 있음",
      diagram: trace([["작성자 넷", "A·B·C·D"], ["중복 집계", "3+3은 6표"], ["첫 지지 확인", "한 명에 한 표"], ["두 후보", "2표와 2표"], ["정족수 3", "둘 다 미달"]]),
      takeaway: "**중복 집계**를 바로잡으면 두 후보 모두 인증받지 못한다",
      narration: "작성자 넷이 보낸 표가 여섯 개로 보인다면 중복 집계가 있는지 확인한다. 이 예에서 각자 처음 지지한 블록에만 표를 주면 두 후보는 각각 두 표라서 정족수를 채우지 못한다.",
      mentions: ["작성자 넷", "중복 집계", "두 후보"],
    },
    {
      label: "보류",
      title: "L4를 확정한 뒤에도 출력이 멈췄다",
      subtitle: "각 자리에서 확인한 증거 비교",
      diagram: trace([["L1 확정", "내보낼 수 있음"], ["L2 건너뜀", "자리 비움"], ["L3 미결정", "출력 중지"], ["L4 확정", "일단 보류"], ["인증 경로", "L4에서 L3으로"], ["간접 확정", "L3 처리 후 재개"]]),
      takeaway: "**L3 미결정** 상태에서 L4 확정 결과부터 공개하면 이미 알린 순서가 바뀔 수 있다",
      narration: "L3 미결정 상태가 남아 있으면 L4 확정 결과를 내보내지 않는다. L4에서 L3으로 이어지는 인증 경로가 있다면 L3을 간접 확정한 뒤 다시 출력한다.",
      mentions: ["L3 미결정", "L4 확정", "인증 경로"],
    },
    {
      label: "확인",
      title: "빠른 실행 결과를 받으면 어디까지 끝났을까?",
      subtitle: "논문 속 충돌하지 않는 자산 이전의 예",
      diagram: trace([["거래의 표", "DAG에 포함"], ["빠른 실행", "일부 거래 가능"], ["합의 순서", "별도 확인"], ["상태 반영", "실행 결과 대조"], ["체크포인트", "인증 여부 확인"], ["확정할 기록", "근거별로 구분"]]),
      takeaway: "**빠른 실행**을 확인해도 합의 순서와 체크포인트 인증 여부는 따로 봐야 한다",
      narration: "논문은 특정 거래에서 빠른 실행 결과를 먼저 얻는 경우를 설명한다. 이 결과를 받아도 합의 순서와 상태 반영, 체크포인트 인증까지 마쳤다고 단정할 수는 없다.",
      mentions: ["빠른 실행", "합의 순서", "체크포인트"],
    },
  ],
};
