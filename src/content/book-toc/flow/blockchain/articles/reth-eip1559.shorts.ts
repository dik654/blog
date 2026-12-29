// 장면 1 overview, 장면 2 base-fee, 장면 3 transaction-fee, 장면 4 implementation, 장면 5 evidence, 장면 6 review
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "6장 비용 대조"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc55-main", tag: "수수료 분배", question: "Alice는 얼마를 낼까?",
  scenes: [
    {
      label: "지난 블록", title: "당시 가격은 20 gwei다", subtitle: "지난 블록이 어떤 값을 남겼을까?",
      diagram: { ...draw([["블록 사용량", "18M 가스"], ["가스 한도", "30M"], ["당시 가격", "20 gwei"], ["다음 기본료", "20.5 gwei"]]), zoom },
      takeaway: "다음 기본료가 정해진다",
      narration: "지난 블록은 가스 한도 30M 중 18M을 썼다. M은 백만을 뜻한다. 다음 기본료는 가스당 20.5 gwei다. 이제 Alice의 거래에 이 값을 적용한다.",
      mentions: ["가스 한도", "30M", "다음 기본료", "20.5 gwei"],
    },
    {
      label: "가격", title: "초과 비율을 8로 나눈다", subtitle: "18M을 쓰면 얼마나 오를까?",
      diagram: { ...draw([["한도 절반", "15M"], ["초과분", "3M"], ["초과 비율", "20%"], ["인상분", "0.5 gwei"]]), zoom },
      takeaway: "인상분은 0.5 gwei다",
      narration: "한도 절반인 15M이 목표다. 실제 사용량 18M에서 빼면 초과분은 3M이다. 20 gwei에 2.5%를 곱한 인상분이 0.5 gwei다. 계산은 정수 단위인 wei로 한다.",
      mentions: ["한도 절반", "15M", "초과분", "3M", "인상분", "0.5 gwei"],
    },
    {
      label: "정산", title: "실제 팁은 둘 중 작은 값이다", subtitle: "가스 25,000을 쓰면?",
      diagram: { ...draw([["가격 상한", "40 gwei"], ["남은 한도", "19.5 gwei"], ["실제 팁", "3 gwei"], ["소각액", "512,500"], ["수령액", "75,000"]]), zoom },
      takeaway: "수령액까지 합쳐 587,500 gwei다",
      narration: "기본 수수료 20.5를 빼면 남은 한도는 19.5 gwei다. 팁 상한은 3 gwei다. 지정한 주소의 수령액은 팁에 사용량을 곱한 75,000 gwei다. 512,500 gwei는 소각한다.",
      mentions: ["남은 한도", "19.5 gwei", "3 gwei", "512,500", "수령액", "75,000"],
    },
    {
      label: "구현", title: "가격 계산은 Alloy가 맡는다", subtitle: "세 곳이 같은 값을 어떻게 쓸까?",
      diagram: { ...draw([["블록 시각", "다음 블록"], ["계수 선택", "체인 규칙"], ["가격 계산", "Alloy"], ["세 경로", "작성·검증·분류"]]), zoom },
      takeaway: "세 경로가 같은 값을 쓴다",
      narration: "Reth의 계수 선택에는 블록 시각과 그때 적용하는 규칙이 필요하다. 세 경로는 각각 후보 블록을 만들고, 받은 헤더를 검사하고, 대기 중인 거래를 나눈다.",
      mentions: ["블록 시각", "계수 선택", "세 경로"],
    },
    {
      label: "근거", title: "호출 지점은 Reth에서 찾는다", subtitle: "규칙과 구현은 어디서 확인할까?",
      diagram: { ...draw([["표준 문서", "EIP-1559"], ["합의 규칙", "헤더와 거래"], ["호출 지점", "Reth"], ["정수 계산", "Alloy"]]), zoom },
      takeaway: "정수 계산은 Alloy에서 확인한다",
      narration: "합의 규칙에서 헤더 가격과 거래 상한, 소각과 팁의 관계를 확인한다. Alloy v2.5.0에서 정수 계산과 팁을 정하는 코드를 읽는다. 다른 버전은 따로 확인한다.",
      mentions: ["합의 규칙", "정수 계산", "Alloy"],
    },
    {
      label: "복습", title: "새 기본료를 거래에 적용한다", subtitle: "두 계산은 어디에서 만날까?",
      diagram: { ...draw([["지난 사용량", "18M"], ["목표 초과", "3M"], ["새 기본료", "20.5 gwei"], ["실제 가격", "23.5 gwei"]]), zoom },
      takeaway: "실제 가격에 사용량을 곱한다",
      narration: "15M보다 3M 더 썼다. 목표 초과 폭이 20%라 그 8분의 1만큼 기본 수수료가 오른다. 팁 3을 더한 실제 가격에 사용량 25,000을 곱하면 Alice가 낸 587,500 gwei가 나온다.",
      mentions: ["목표 초과", "3M", "실제 가격"],
    },
  ],
};
