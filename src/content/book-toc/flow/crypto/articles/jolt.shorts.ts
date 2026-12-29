// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 lookup-sumcheck, 장면 8 source, 장면 9 artifact, 장면 10 release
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
    zoom: { path: ["3권 프로그램", "2부 실행 사례", "18장 가상 머신"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "use53",
  tag: "비교 기록",
  question: "같은 7을 어떻게 대조할까?",
  scenes: [
    {
      label: "비교",
      title: "두 실행에서 답이 같으면 기록도 같을까?",
      subtitle: "덧셈 한 번을 비교한다",
      diagram: trace([["실행 두 건", "같은 합 7"], ["첫째", "3과 4를 읽음"], ["둘째", "3과 4를 읽음"], ["덧셈", "둘 다 7"], ["쓴 자리", "어디인가"], ["주소 대조", "같은 칸인가"], ["판정", "기록이 필요함"]]),
      takeaway: "합이 **7**이어도 어느 칸을 읽고 썼는지 살핀다.",
      narration: "실행 두 건에서 덧셈 결과가 같아도 쓴 자리는 다를 수 있다.",
      mentions: ["실행 두 건", "덧셈", "쓴 자리"],
    },
    {
      label: "기록",
      title: "각 실행의 기록을 공개한 값과 대조한다",
      subtitle: "명령과 입출력을 맞춘다",
      diagram: trace([["실행 두 건", "각각 기록"], ["명령 위치", "어떤 코드인가"], ["읽은 값", "3과 4"], ["쓴 값", "합계 7"], ["보관", "다음 읽기까지"], ["공개값", "입력과 출력"], ["증거", "프로그램 대조"]]),
      takeaway: "**공개값**을 정하고 실제 실행을 확인한다.",
      narration: "명령 위치와 읽은 값, 쓴 값이 공개값과 어떻게 이어지는지 확인한다.",
      mentions: ["명령 위치", "읽은 값", "쓴 값", "공개값"],
    },
    {
      label: "저장",
      title: "위치 1과 2를 읽어 위치 3에 쓴다",
      subtitle: "네 칸만 그린 예다",
      diagram: trace([["실행 두 건", "첫 실행 확대"], ["위치 1", "저장한 3"], ["위치 2", "저장한 4"], ["위치 3", "기존값 0"], ["더하기", "3 + 4 = 7"], ["갱신", "0에서 7로"], ["네 칸", "[0,3,4,7]"]]),
      takeaway: "**위치 3**에서만 값이 바뀐다.",
      narration: "위치 1과 위치 2에 있던 수를 더해 위치 3에 쓴다.",
      mentions: ["위치 1", "위치 2", "위치 3"],
    },
    {
      label: "선택",
      title: "1을 한 칸에만 놓아 읽을 곳을 고른다",
      subtitle: "위치 1에 3이 있다",
      diagram: trace([["실행 두 건", "읽을 칸 대조"], ["메모리", "[0,3,4,0]"], ["선택 벡터", "[0,1,0,0]"], ["자리별 곱", "[0,3,0,0]"], ["합산", "3만 남음"]]),
      takeaway: "**선택 벡터**는 각 칸이 0이나 1이고 합이 1이다.",
      narration: "메모리와 선택 벡터를 자리별로 곱해 더하면 3만 남는다.",
      mentions: ["메모리", "선택 벡터"],
    },
    {
      label: "규모",
      title: "큰 표에서는 필요한 항목만 구한다",
      subtitle: "매번 복사할 필요가 없다",
      diagram: trace([["실행 두 건", "바뀐 곳 찾기"], ["입력 폭", "64비트"], ["명령표", "모든 조합"], ["조회 규칙", "필요한 값만"], ["이전 값", "0"], ["변화량", "7"], ["복원", "0 + 7 = 7"]]),
      takeaway: "이전 값과 **변화량**으로 현재 값을 복원한다.",
      narration: "명령표는 조회 규칙으로 읽고, 저장한 값은 이전 값과 변화량으로 복원한다.",
      mentions: ["명령표", "조회 규칙", "이전 값", "변화량"],
    },
    {
      label: "구분",
      title: "표에서 읽은 값과 바뀐 메모리를 나눠 본다",
      subtitle: "읽기와 쓰기를 구별한다",
      diagram: trace([["실행 두 건", "자료를 나눔"], ["고정한 표", "읽기 전용"], ["Shout", "표 조회"], ["저장 공간", "읽고 쓰기"], ["Twist", "한 칸씩 선택"], ["증감량", "0에서 7로"], ["Jolt", "두 검사 연결"]]),
      takeaway: "**Shout**은 표 조회를, **Twist**는 읽고 쓰는 과정을 검사한다.",
      narration: "Jolt는 고정한 표의 조회와 저장 공간의 변화를 각각 검사한다.",
      mentions: ["고정한 표", "저장 공간", "Jolt"],
    },
    {
      label: "대조",
      title: "명령의 답은 7이고 대조할 합은 29다",
      subtitle: "γ가 2라고 가정한다",
      diagram: trace([["실행 두 건", "기록별 대조"], ["계산값", "3 + 4 = 7"], ["쓰기", "7 × 1 = 7"], ["첫 읽기", "3 × 2 = 6"], ["둘째 읽기", "4 × 4 = 16"], ["가중합", "7 + 6 + 16"], ["검사값", "29"]]),
      takeaway: "세 항의 **가중합**은 7과 6, 16을 더한 **29**다.",
      narration: "쓰기와 첫 읽기, 둘째 읽기에 각각 가중치를 곱해 더한 검사값이 29다.",
      mentions: ["쓰기", "첫 읽기", "둘째 읽기", "검사값"],
    },
    {
      label: "구현",
      title: "명령과 표 조회가 같은 7을 내는지 본다",
      subtitle: "64비트 덧셈을 쓴다",
      diagram: trace([["실행 두 건", "구현 확인"], ["두 입력", "3과 4"], ["명령 폭", "XLEN 64"], ["마스크", "3과 4 유지"], ["ADD", "합 7"], ["출력 폭", "64비트 유지"], ["반환값", "7"]]),
      takeaway: "입력과 결과에 **마스크**를 적용해 비트 폭을 맞춘다.",
      narration: "두 입력에 마스크를 적용해도 3과 4가 그대로여서 반환값은 7이다.",
      mentions: ["두 입력", "3과 4", "마스크", "반환값"],
    },
    {
      label: "공개",
      title: "두 계산에서 얻은 29를 대조하고 출력을 기록한다",
      subtitle: "7을 공개한 경우다",
      diagram: trace([["실행 두 건", "같은 합인가"], ["세 값", "7과 3과 4"], ["첫 계산", "합 29"], ["주소와 시점", "위치를 확인"], ["다시 계산", "7 + 6 + 16"], ["일치", "합 29"], ["출력 기록", "바이트 7"]]),
      takeaway: "**출력 기록**은 프로그램을 준비한 자료와 함께 검증에 쓰인다.",
      narration: "첫 계산과 주소와 시점으로 다시 계산한 값이 일치한다. 출력 기록에는 7이 남는다.",
      mentions: ["첫 계산", "주소와 시점", "다시 계산", "일치"],
    },
    {
      label: "범위",
      title: "같은 프로그램과 같은 조건을 놓고 비교한다",
      subtitle: "판정에 필요한 항목을 모은다",
      diagram: trace([["실행 두 건", "조건 확인"], ["코드", "명령 집합"], ["시작 상태", "초기 메모리"], ["실행 순서", "읽기와 쓰기"], ["공개 자료", "입력과 출력"], ["실행 환경", "버전과 설정"], ["공통 항목", "같은 기준 대조"]]),
      takeaway: "**공통 항목**을 맞춰야 두 실행을 비교할 수 있다.",
      narration: "코드와 시작 상태, 실행 순서, 공개 자료를 공통 항목으로 삼는다.",
      mentions: ["코드", "시작 상태", "실행 순서", "공개 자료"],
    },
  ],
};
