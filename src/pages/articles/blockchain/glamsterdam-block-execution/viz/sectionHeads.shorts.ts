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

const cells1 = [["변경 제안", "제안한 변경"], ["거래 둘", "T1과 T2"], ["내용 준비", "제작자"], ["약속 선택", "제안자"], ["자료 도착", "시점 확인"], ["거래 실행", "저장 칸 X"], ["필요한 기록", "접근 목록"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc12-s1",
  tag: "두 제안",
  question: "시간을 어디에 쓸까?",
  scenes: [
    {
      label: "약속 선택",
      title: "만들고 고르는 일을 나눈다",
      subtitle: "제안된 동작과 실제 적용 시점을 구분한다",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**제작자**가 두 거래를 고른다.",
      narration: "T1과 T2를 담을 내용을 준비한 뒤 제안자가 약속 선택을 맡는다.",
      mentions: ["T1과 T2", "약속 선택", "제안자"],
    },
    {
      label: "거래 실행",
      title: "실제 자료를 받아 검사한다",
      subtitle: "제안된 동작과 실제 적용 시점을 구분한다",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**자료 도착**과 거래 실행은 별도 확인이 필요하다.",
      narration: "자료 도착을 확인한 후 저장 칸 X가 어떻게 변했는지 본다.",
      mentions: ["자료 도착", "저장 칸 X"],
    },
    {
      label: "필요한 기록",
      title: "실행에서 읽은 곳을 남긴다",
      subtitle: "제안된 동작과 실제 적용 시점을 구분한다",
      diagram: trace(cells1),
      takeaway: "**접근 목록**은 거래를 검증할 자료다.",
      narration: "접근 목록에 저장 칸 X와 거래별 결과를 적어 대조한다.",
      mentions: ["저장 칸 X", "접근 목록"],
    },
  ],
};

const cells3 = [["변경 제안", "저장 칸 X"], ["처음 값", "100"], ["첫 거래", "10 빼기"], ["중간값", "90"], ["둘째 입력", "90 사용"], ["둘째 거래", "5 더하기"], ["마지막 값", "95"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc12-s3",
  tag: "중간값",
  question: "95는 어떻게 나왔을까?",
  scenes: [
    {
      label: "중간값",
      title: "먼저 10을 뺀다",
      subtitle: "하나의 저장 칸만 본 예다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**처음 값**은 100이다.",
      narration: "첫 거래가 10을 빼면 중간값 90이 남는다.",
      mentions: ["첫 거래", "중간값", "90"],
    },
    {
      label: "둘째 거래",
      title: "90에서 다시 시작한다",
      subtitle: "하나의 저장 칸만 본 예다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**둘째 입력**으로 90을 받는다.",
      narration: "둘째 거래가 90에 5를 더한다. 처음 값 100은 쓰지 않는다.",
      mentions: ["처음 값", "100", "90", "둘째 거래"],
    },
    {
      label: "마지막 값",
      title: "첫 거래를 반영한 결과를 본다",
      subtitle: "하나의 저장 칸만 본 예다",
      diagram: trace(cells3),
      takeaway: "**마지막 값**은 95다.",
      narration: "처음 값을 다시 썼다면 105가 나왔을 것이다. 중간값 90을 썼으므로 95다.",
      mentions: ["처음 값", "중간값", "90", "95"],
    },
  ],
};

const cells4 = [["변경 제안", "변화 기록"], ["블록 직전", "X는 100"], ["첫 순번", "거래 1"], ["첫 기록", "X는 90"], ["다음 순번", "거래 2"], ["둘째 기록", "X는 95"], ["대조할 값", "90과 95"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc12-s4",
  tag: "기록",
  question: "목록에 무엇을 적을까?",
  scenes: [
    {
      label: "첫 기록",
      title: "첫 거래의 결과를 쓴다",
      subtitle: "끝 값이 같아도 중간 기록을 대조해야 한다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**거래 1**에는 90이 붙는다.",
      narration: "블록 직전의 X는 100이다. 거래 1을 마치고 첫 기록으로 90을 적는다.",
      mentions: ["블록 직전", "X는 100", "거래 1", "첫 기록"],
    },
    {
      label: "둘째 기록",
      title: "둘째 결과를 추가한다",
      subtitle: "끝 값이 같아도 중간 기록을 대조해야 한다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**거래 2**에 95가 붙는다.",
      narration: "첫 기록의 90에 5를 더해 둘째 기록으로 95를 적는다.",
      mentions: ["첫 기록", "둘째 기록"],
    },
    {
      label: "대조할 값",
      title: "재계산할 두 값을 본다",
      subtitle: "끝 값이 같아도 중간 기록을 대조해야 한다",
      diagram: trace(cells4),
      takeaway: "**대조할 값**은 두 개다.",
      narration: "대조할 값 90과 95가 두 거래의 순서와 맞는지 확인한다.",
      mentions: ["대조할 값", "90과 95"],
    },
  ],
};

const cells8 = [["변경 제안", "약속한 돈"], ["입찰 금액", "0.01 ETH"], ["단위 변경", "Gwei"], ["지급액", "10,000,000"], ["제작자 확인", "서명과 여력"], ["지급 기록", "처리 보류"], ["실행 자료", "따로 전달"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc12-s8",
  tag: "개발 명세",
  question: "입찰과 실물은 어디에 담길까?",
  scenes: [
    {
      label: "지급액",
      title: "약속한 돈의 단위를 바꾼다",
      subtitle: "고정한 Gloas 개발 명세를 살핀다",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**입찰 금액**을 Gwei로 읽는다.",
      narration: "입찰 금액이 0.01 ETH이면 지급액은 10,000,000 Gwei다.",
      mentions: ["입찰 금액", "0.01 ETH", "Gwei", "지급액"],
    },
    {
      label: "지급 기록",
      title: "제작자가 낼 수 있는지 본다",
      subtitle: "고정한 Gloas 개발 명세를 살핀다",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**서명과 여력**을 대조한다.",
      narration: "제작자 확인 절차를 거쳐 보류 중인 지급 기록을 남긴다.",
      mentions: ["제작자 확인", "지급 기록"],
    },
    {
      label: "실행 자료",
      title: "내용은 별도로 받는다",
      subtitle: "고정한 Gloas 개발 명세를 살핀다",
      diagram: trace(cells8),
      takeaway: "**실행 자료**에는 실제 거래가 있다.",
      narration: "지급 기록만 읽어서는 두 거래의 결과를 알 수 없다. 실행 자료를 따로 받는다.",
      mentions: ["지급 기록", "실행 자료"],
    },
  ],
};

const cells10 = [["변경 제안", "비교 조건"], ["장비와 입력", "같게 고정"], ["읽기 준비", "디스크 대기"], ["자료 전송", "목록 크기"], ["거래 실행", "공유 상태"], ["결과 검증", "목록 검사"], ["영향받는 단계", "시간별 비교"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "bc12-s10",
  tag: "측정",
  question: "두 배 빨라졌을까?",
  scenes: [
    {
      label: "자료 전송",
      title: "동일한 비교 조건을 둔다",
      subtitle: "같은 장비와 입력을 기준으로 시간을 잰다",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**장비와 입력**을 고정한다.",
      narration: "읽기 준비에는 디스크 대기 시간이 들고 자료 전송에는 목록 크기가 영향을 준다.",
      mentions: ["읽기 준비", "디스크 대기", "자료 전송", "목록 크기"],
    },
    {
      label: "결과 검증",
      title: "계산 밖의 비용도 센다",
      subtitle: "같은 장비와 입력을 기준으로 시간을 잰다",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**결과 검증**에도 시간이 든다.",
      narration: "공유 상태가 많으면 거래 실행이 서로를 기다린다. 결과 검증도 따로 해야 한다.",
      mentions: ["거래 실행", "공유 상태", "결과 검증"],
    },
    {
      label: "영향받는 단계",
      title: "단계별로 걸린 시간을 본다",
      subtitle: "같은 장비와 입력을 기준으로 시간을 잰다",
      diagram: trace(cells10),
      takeaway: "**영향받는 단계**를 각각 측정한다.",
      narration: "영향받는 단계마다 같은 조건에서 시간을 측정해야 전체 처리량을 비교할 수 있다.",
      mentions: ["영향받는 단계"],
    },
  ],
};
