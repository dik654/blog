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

const cells1 = [["거래 묶음", "기간별 기록"], ["네 블록", "같은 범위"], ["전체 합계", "40개"], ["게시자 A", "20개"], ["다른 게시자", "20개"], ["합계 검산", "20 더하기 20"], ["기간 비중", "50%"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc17-s1",
  tag: "게시량",
  question: "게시자의 몫은 어떻게 잴까?",
  scenes: [
    {
      label: "게시자 A",
      title: "네 블록을 고정한다",
      subtitle: "이더리움에 올린 블롭 네 블록 분량을 가정한다.",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "전체와 게시자가 쓴 양의 **기간**을 맞춘다.",
      narration: "같은 범위의 전체 합계 40개와 게시자 A의 20개를 구한다.",
      mentions: ["같은 범위", "전체 합계", "40개", "게시자 A"],
    },
    {
      label: "합계 검산",
      title: "전체 합계를 확인한다",
      subtitle: "이더리움에 올린 블롭 네 블록 분량을 가정한다.",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "두 값을 합쳐 **40개**인지 본다.",
      narration: "다른 게시자의 20개를 더해 합계 검산을 마친다.",
      mentions: ["20개", "다른 게시자", "20개", "합계 검산"],
    },
    {
      label: "기간 비중",
      title: "전체 중 비중을 구한다",
      subtitle: "이더리움에 올린 블롭 네 블록 분량을 가정한다.",
      diagram: trace(cells1),
      takeaway: "가정한 비율은 **50%**다.",
      narration: "게시자 A의 20개를 전체 합계 40개로 나누면 기간 비중이 나온다.",
      mentions: ["전체 합계", "40개", "게시자 A", "20개"],
    },
  ],
};

const cells4 = [["거래 묶음", "첫 블록"], ["A 14개", "전체 18개"], ["첫 비율", "77.8%"], ["다음 세 블록", "A 2개씩"], ["A 합계", "20개"], ["전체 합계", "40개"], ["기간 비율", "50%"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc17-s4",
  tag: "분모",
  question: "분모가 달라지면 어떨까?",
  scenes: [
    {
      label: "다음 세 블록",
      title: "첫 블록만 센다",
      subtitle: "전체와 A가 올린 블롭 수를 같은 범위에서 더한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "첫 비율은 약 **77.8%**다.",
      narration: "첫 블록의 A 14개와 전체 18개로 비율을 구한다. 다음 세 블록은 따로 모은다.",
      mentions: ["첫 블록", "A 14개", "전체 18개", "다음 세 블록"],
    },
    {
      label: "전체 합계",
      title: "나머지 세 블록을 더한다",
      subtitle: "전체와 A가 올린 블롭 수를 같은 범위에서 더한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "A는 **6개**를 더 게시했다.",
      narration: "A 2개씩 세 번을 더해 A 합계 20개와 전체 합계 40개를 얻는다.",
      mentions: ["A 2개씩", "A 합계", "20개", "전체 합계"],
    },
    {
      label: "기간 비율",
      title: "기간 전체의 몫을 구한다",
      subtitle: "전체와 A가 올린 블롭 수를 같은 범위에서 더한다.",
      diagram: trace(cells4),
      takeaway: "기간 비율은 **50%**다.",
      narration: "전체 합계로 나누면 기간 비율은 첫 비율보다 낮아진다.",
      mentions: ["첫 비율", "전체 합계", "기간 비율"],
    },
  ],
};

const cells5 = [["거래 묶음", "목표 14개"], ["첫 사용", "18개"], ["초과 4개", "다음에 합산"], ["둘째 사용", "10개"], ["합계 14개", "목표와 같음"], ["목표 차감", "14 빼기 14"], ["초과 0개", "남은 값"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc17-s5",
  tag: "공급 압력",
  question: "초과 4개는 계속 남을까?",
  scenes: [
    {
      label: "둘째 사용",
      title: "앞 블록의 값을 가져온다",
      subtitle: "시작 초과분은 0이고 하한 규칙은 작동하지 않는다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "다음에 **4개**를 합산한다.",
      narration: "첫 사용 뒤 초과 4개를 둘째 사용에 더한다.",
      mentions: ["첫 사용", "초과 4개", "둘째 사용"],
    },
    {
      label: "목표 차감",
      title: "다시 목표를 뺀다",
      subtitle: "시작 초과분은 0이고 하한 규칙은 작동하지 않는다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "합계가 **목표와 같다**.",
      narration: "합계 14개에서 목표 14개를 뺀다.",
      mentions: ["목표 14개", "합계 14개"],
    },
    {
      label: "초과 0개",
      title: "남은 값을 확인한다",
      subtitle: "시작 초과분은 0이고 하한 규칙은 작동하지 않는다.",
      diagram: trace(cells5),
      takeaway: "다음에 넘길 값은 **0개**다.",
      narration: "목표 차감 뒤 초과 0개가 남는다.",
      mentions: ["목표 차감", "초과 0개"],
    },
  ],
};

const cells6 = [["거래 묶음", "사용 18개"], ["목표 14개", "비용 기준"], ["4개 초과", "목표와 차이"], ["상한 21개", "허용량"], ["3개 여유", "상한 이내"], ["기간 합계", "40개"], ["평균 10개", "집계 결과"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc17-s6",
  tag: "설정값",
  question: "목표를 넘겨도 될까?",
  scenes: [
    {
      label: "상한 21개",
      title: "기준 두 가지를 읽는다",
      subtitle: "평균은 네 블록의 기록에서 따로 구한다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "목표와 **상한**은 역할이 다르다.",
      narration: "사용 18개를 목표 14개와 상한 21개에 각각 대조한다.",
      mentions: ["사용 18개", "목표 14개", "상한 21개"],
    },
    {
      label: "기간 합계",
      title: "허용량과 사용량을 뺀다",
      subtitle: "평균은 네 블록의 기록에서 따로 구한다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "상한까지 **3개** 더 담을 수 있다.",
      narration: "4개 초과는 목표와 차이를 뜻한다. 상한까지는 3개 여유가 있다.",
      mentions: ["4개 초과", "목표와 차이", "3개 여유"],
    },
    {
      label: "평균 10개",
      title: "기간 평균을 따로 계산한다",
      subtitle: "평균은 네 블록의 기록에서 따로 구한다.",
      diagram: trace(cells6),
      takeaway: "**평균**은 기록에서 나온다.",
      narration: "기간 합계가 40개이므로 네 블록의 집계 결과는 평균 10개다.",
      mentions: ["기간 합계", "40개", "평균 10개", "집계 결과"],
    },
  ],
};

const cells8 = [["거래 묶음", "메인넷 일정"], ["적용 시각", "2026년 1월"], ["1월 7일", "UTC 기준"], ["BPO2", "설정 연결"], ["목표와 상한", "14와 21"], ["다음 이름", "BPO3"], ["연결 확인", "일정 없음"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc17-s8",
  tag: "시행 시각",
  question: "어떤 설정을 썼을까?",
  scenes: [
    {
      label: "BPO2",
      title: "적용 날짜에 연결된 설정을 찾는다",
      subtitle: "고정한 버전의 메인넷만 살핀다.",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**BPO2**가 메인넷 일정에 있다.",
      narration: "UTC 기준 1월 7일에 연결된 설정이 BPO2다.",
      mentions: ["1월 7일", "UTC 기준", "BPO2"],
    },
    {
      label: "다음 이름",
      title: "목표와 상한을 읽는다",
      subtitle: "고정한 버전의 메인넷만 살핀다.",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "두 값은 **14와 21**이다.",
      narration: "BPO2의 목표와 상한을 읽고 다음 이름 BPO3가 일정에도 있는지 확인한다.",
      mentions: ["BPO2", "목표와 상한", "다음 이름", "BPO3"],
    },
    {
      label: "연결 확인",
      title: "다음 설정의 활성화 여부를 구분한다",
      subtitle: "고정한 버전의 메인넷만 살핀다.",
      diagram: trace(cells8),
      takeaway: "이 버전에서 **BPO3 일정**은 보이지 않는다.",
      narration: "메인넷 일정과 기본값을 대조하면 BPO3의 적용 날짜는 찾을 수 없다.",
      mentions: ["메인넷 일정", "BPO3"],
    },
  ],
};
