// 장면 1 overview, 장면 2 input, 장면 3 registry, 장면 4 gas-gate, 장면 5 execution, 장면 6 failure-boundaries, 장면 7 source, 장면 8 self-check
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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "6장 비용 대조"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc51-main", tag: "내장 연산", question: "가스 100을 보냈는데 왜 28이 남을까?",
  scenes: [
    {
      label: "호출", title: "주소 확인 뒤 비용 72를 계산한다", subtitle: "0x02에서 무엇이 돌아올까?",
      diagram: { ...draw([["호출 주소", "0x02"], ["입력 자료", "abc"], ["주소 확인", "SHA-256"], ["남은 가스", "28"]]), zoom },
      takeaway: "남은 가스는 28이다",
      narration: "입력 자료는 abc를 UTF-8로 적은 3바이트다. 이 호출에 가스 100을 넘긴다. 결과 32바이트와 남은 가스 28을 돌려준다. 이때 28은 호출 안에 넘긴 100에서 72를 뺀 값이다.",
      mentions: ["입력 자료", "abc", "남은 가스", "28"],
    },
    {
      label: "입력", title: "세 바이트가 abc를 나타낸다", subtitle: "이 계산은 어디서 시작할까?",
      diagram: { ...draw([["호출 예", "CALL-02"], ["목적지", "0x02"], ["세 바이트", "616263"], ["전달량", "가스 100"]]), zoom },
      takeaway: "전달량은 가스 100이다",
      narration: "목적지는 0x02다. 호출할 코드를 찾을 주소다. 전달량은 이 호출 안에서 쓸 수 있는 가스 100이다. 호출 명령과 메모리 확장 비용은 그 밖에서 계산한다.",
      mentions: ["목적지", "0x02", "전달량", "가스 100"],
    },
    {
      label: "조회", title: "함수 목록에서 주소를 찾는다", subtitle: "주소만으로 함수가 정해질까?",
      diagram: { ...draw([["블록 헤더", "체인 설정"], ["적용 규칙", "프라하"], ["함수 목록", "프라하 기준"], ["주소 0x02", "SHA-256"]]), zoom },
      takeaway: "주소 0x02에는 SHA-256이 있다",
      narration: "이 예에서 헤더와 체인 설정으로 고른 적용 규칙은 프라하다. 주소 0x02를 조회하면 SHA-256이 나온다. 등록되지 않은 다른 주소는 일반 호출로 넘긴다.",
      mentions: ["체인 설정", "적용 규칙", "프라하", "주소 0x02", "SHA-256"],
    },
    {
      label: "비용", title: "기본 비용 60에 12를 더한다", subtitle: "3바이트를 몇 단위로 셀까?",
      diagram: { ...draw([["단위 길이", "32바이트"], ["올림 계산", "1단위"], ["기본 비용", "60＋12"], ["최소 가스", "72"]]), zoom },
      takeaway: "최소 가스는 72다",
      narration: "3을 32로 나눈 뒤 올림 계산을 하면 1이다. 입력 3바이트는 한 단위로 센다. 최소 가스 72에 정확히 맞춰도 통과한다. 71이면 해시 함수를 호출하지 않는다.",
      mentions: ["올림 계산", "최소 가스", "72"],
    },
    {
      label: "반환", title: "출력 길이는 32바이트다", subtitle: "계산 결과와 가스는 얼마일까?",
      diagram: { ...draw([["함수 선택", "SHA-256"], ["표준 입력", "abc"], ["출력 길이", "32바이트"], ["차감 결과", "100−72"]]), zoom },
      takeaway: "차감 결과 28이 남는다",
      narration: "가스가 충분할 때 표준 입력 abc를 해시한다. 호출에 넘긴 3바이트를 그대로 쓴다. 차감 결과 28과 성공 상태, 출력 32바이트를 실행기로 돌려준다.",
      mentions: ["표준 입력", "abc", "32바이트", "차감 결과"],
    },
    {
      label: "상태", title: "다른 호출에서도 출력이 빌 수 있다", subtitle: "출력이 비면 모두 실패일까?",
      diagram: { ...draw([["출력 비교", "빈 바이트"], ["가스 71", "실행 중단"], ["다른 호출", "가스 3,000"], ["판정 기준", "상태도 확인"]]), zoom },
      takeaway: "판정 기준에 반환 상태도 넣는다",
      narration: "SHA-256에 가스 71을 넘기면 부족하다. 호출이 중단되고 출력이 비며 가스는 남지 않는다. 판정 기준에는 실행 중단인지 정상 반환인지가 들어간다. 둘 다 출력은 비고 남는 가스는 0이다.",
      mentions: ["가스 71", "실행 중단", "판정 기준"],
    },
    {
      label: "근거", title: "revm에서 비용을 확인한다", subtitle: "어느 코드에서 확인할까?",
      diagram: { ...draw([["기준 판본", "v2.8.1"], ["Reth", "실행 환경"], ["revm", "43.0.3"], ["의존 판본", "잠금 파일"]]), zoom },
      takeaway: "의존 판본은 잠금 파일에 있다",
      narration: "Reth는 헤더와 체인 설정을 읽어 적용할 규칙을 고른다. 의존 판본이 같아도 장비에서 걸리는 시간까지 같다고 단정할 수는 없다.",
      mentions: ["Reth", "의존 판본", "잠금 파일"],
    },
    {
      label: "복습", title: "비용 대조 뒤 실행한다", subtitle: "어떤 순서로 결과를 읽을까?",
      diagram: { ...draw([["호출 순서", "주소 조회"], ["미등록", "내장 함수 밖"], ["비용 대조", "100 ≥ 72"], ["최종 확인", "32와 28"]]), zoom },
      takeaway: "최종 확인은 출력과 가스다",
      narration: "미등록 주소에는 내장 함수를 실행하지 않는다. 가스 부족으로 멈춘 경우와 구별한다. 이 예에서 최종 확인할 값은 출력 32바이트와 가스 잔량 28이다. 정상 반환했는지도 함께 확인한다.",
      mentions: ["미등록", "최종 확인"],
    },
  ],
};
