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

const cells1 = [["담보와 대출", "빌린 수량"], ["자금을 모음", "10000달러"], ["풀에서 대출", "8000달러"], ["남은 돈", "2000달러"], ["C의 차입", "7000달러"], ["C의 담보", "별도 자산"], ["청산 판단", "가치 비교"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc159-s1",
  tag: "두 기록",
  question: "같은 대출을 어디에 적을까?",
  scenes: [
    {
      label: "남은 돈",
      title: "풀의 지급 여력을 확인하다",
      subtitle: "풀과 개인 계정에서 같은 대출을 읽는다.",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "공급자들이 맡긴 돈 중 **2000달러**가 남아 있다.",
      narration: "풀에서 대출로 나간 돈을 빼면 남은 돈은 2000달러다.",
      mentions: ["풀에서 대출", "남은 돈", "2000달러"],
    },
    {
      label: "C의 담보",
      title: "C의 계정을 따로 읽다",
      subtitle: "풀과 개인 계정에서 같은 대출을 읽는다.",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "C가 빌린 돈은 **7000달러**다.",
      narration: "C의 차입과 별개로 C의 담보도 확인한다.",
      mentions: ["C의 차입", "C의 담보"],
    },
    {
      label: "청산 판단",
      title: "부채를 담보와 비교하다",
      subtitle: "풀과 개인 계정에서 같은 대출을 읽는다.",
      diagram: trace(cells1),
      takeaway: "청산 판단에는 **담보의 가치**가 필요하다.",
      narration: "청산 판단에서는 C가 맡긴 자산이 부채를 감당할 수 있는지 확인한다.",
      mentions: ["청산 판단"],
    },
  ],
};

const cells2 = [["담보와 대출", "빌린 수량"], ["공급자", "자금 예치"], ["차입자", "담보 등록"], ["담보 확인", "한도 계산"], ["대출 실행", "부채 기록"], ["시간 경과", "이자 반영"], ["상환·청산", "부채 감소"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc159-s2",
  tag: "순서",
  question: "돈을 빌리고 갚으면 뭐가 바뀔까?",
  scenes: [
    {
      label: "담보 확인",
      title: "차입 한도를 확인하다",
      subtitle: "C가 빌린 자금과 맡긴 자산을 따로 기록한다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "차입자가 자산을 맡기면 **한도**를 구한다.",
      narration: "공급자가 돈을 맡기고 차입자가 담보 등록을 하면 한도를 확인한다.",
      mentions: ["공급자", "차입자", "담보 등록"],
    },
    {
      label: "시간 경과",
      title: "부채에 이자를 반영하다",
      subtitle: "C가 빌린 자금과 맡긴 자산을 따로 기록한다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**시간이 지나면** 같은 대출의 잔액도 달라진다.",
      narration: "대출 실행 후에는 시간 경과에 따라 이자가 붙는다.",
      mentions: ["대출 실행", "시간 경과"],
    },
    {
      label: "상환·청산",
      title: "갚은 금액을 빼다",
      subtitle: "C가 빌린 자금과 맡긴 자산을 따로 기록한다.",
      diagram: trace(cells2),
      takeaway: "**상환과 청산** 모두 빚을 줄인다.",
      narration: "상환·청산으로 부채가 줄어든다. 누가 갚는지에 따라 담보 처리도 달라진다.",
      mentions: ["상환·청산"],
    },
  ],
};

const cells3 = [["담보와 대출", "빌린 수량"], ["C의 담보", "100개"], ["개당 가격", "100달러"], ["담보 가치", "10000달러"], ["차입 한도", "7500달러"], ["C의 차입", "7000달러"], ["청산 기준", "8000달러"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc159-s3",
  tag: "사례",
  question: "어느 비율로 한도를 정할까?",
  scenes: [
    {
      label: "담보 가치",
      title: "담보에 가격을 매기다",
      subtitle: "새 차입 한도는 75%, 청산 판단 비율은 80%로 가정한다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "한 개에 100달러인 자산 **100개**를 맡겼다.",
      narration: "개당 가격에 수량을 곱하면 담보 가치는 10000달러다.",
      mentions: ["개당 가격", "담보 가치", "10000달러"],
    },
    {
      label: "C의 차입",
      title: "새 대출을 한도와 비교하다",
      subtitle: "새 차입 한도는 75%, 청산 판단 비율은 80%로 가정한다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "차입 한도는 담보의 **75%**다.",
      narration: "차입 한도 7500달러 안에 C의 차입 7000달러가 들어간다.",
      mentions: ["차입 한도", "7500달러", "C의 차입", "7000달러"],
    },
    {
      label: "청산 기준",
      title: "청산할 때는 비율을 바꾸다",
      subtitle: "새 차입 한도는 75%, 청산 판단 비율은 80%로 가정한다.",
      diagram: trace(cells3),
      takeaway: "청산 기준은 담보의 **80%**다.",
      narration: "청산 기준은 8000달러다. 새 차입 한도와 용도가 다르다.",
      mentions: ["차입 한도", "청산 기준", "8000달러"],
    },
  ],
};

const cells4 = [["담보와 대출", "빌린 수량"], ["자산별 장부", "총부채 8000"], ["남은 돈", "2000"], ["공통 기록", "이율과 계수"], ["개인 장부", "C의 부채"], ["기록한 수량", "담보 100개"], ["외부 가격", "가치 환산"], ["청산 판단", "비율 적용"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc159-s4",
  tag: "장부",
  question: "C의 담보는 어디에 적을까?",
  scenes: [
    {
      label: "공통 기록",
      title: "공통으로 쓰는 값을 찾다",
      subtitle: "풀의 이자 계산과 개인의 담보 평가에는 서로 다른 자료가 필요하다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "이율과 계수는 **자산별 장부**에서 관리한다.",
      narration: "자산별 장부에 적힌 남은 돈과 총부채를 읽는다.",
      mentions: ["자산별 장부", "남은 돈"],
    },
    {
      label: "기록한 수량",
      title: "개인 기록을 찾다",
      subtitle: "풀의 이자 계산과 개인의 담보 평가에는 서로 다른 자료가 필요하다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "C의 계정에는 **담보 100개**가 있다.",
      narration: "개인 장부에는 C의 부채와 담보 수량을 적는다.",
      mentions: ["개인 장부", "C의 부채"],
    },
    {
      label: "청산 판단",
      title: "가격을 반영하다",
      subtitle: "풀의 이자 계산과 개인의 담보 평가에는 서로 다른 자료가 필요하다.",
      diagram: trace(cells4),
      takeaway: "수량에 **외부 가격**을 적용한다.",
      narration: "청산 판단에서는 외부 가격으로 평가한 담보와 부채를 비교한다.",
      mentions: ["외부 가격", "청산 판단"],
    },
  ],
};

const cells5 = [["담보와 대출", "빌린 수량"], ["인출 요청", "10000달러"], ["빌려준 돈", "8000달러"], ["남은 돈", "2000달러"], ["부족한 돈", "8000달러"], ["C의 담보", "10000달러"], ["추가 자금", "상환·새 공급"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc159-s5",
  tag: "인출",
  question: "오늘 전액을 인출할 수 있을까?",
  scenes: [
    {
      label: "남은 돈",
      title: "풀의 잔액을 세다",
      subtitle: "공급자들이 모두 돈을 찾으려 한다고 가정한다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "10000달러 중 **8000달러**를 이미 빌려줬다.",
      narration: "빌려준 돈을 빼고 나면 남은 돈은 2000달러다.",
      mentions: ["빌려준 돈", "남은 돈", "2000달러"],
    },
    {
      label: "C의 담보",
      title: "부족한 금액을 확인하다",
      subtitle: "공급자들이 모두 돈을 찾으려 한다고 가정한다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "담보 10000달러가 있어도 **8000달러**가 부족하다.",
      narration: "C의 담보는 다른 자산이라 부족한 돈을 곧바로 채울 수 없다.",
      mentions: ["부족한 돈", "C의 담보"],
    },
    {
      label: "추가 자금",
      title: "추가 자금이 필요하다",
      subtitle: "공급자들이 모두 돈을 찾으려 한다고 가정한다.",
      diagram: trace(cells5),
      takeaway: "더 인출하려면 **상환이나 새 공급**이 필요하다.",
      narration: "추가 자금이 들어오면 풀에서 지급할 수 있는 금액이 늘어난다.",
      mentions: ["추가 자금"],
    },
  ],
};

const cells7 = [["담보와 대출", "빌린 수량"], ["차입 한도", "7500"], ["C의 차입", "7000"], ["다른 차입", "1000"], ["부채 합계", "8000"], ["남은 돈", "2000"], ["담보 가격", "80달러"], ["C의 HF", "약 0.914"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "bc159-s7",
  tag: "계정",
  question: "누가 8000달러를 빌렸을까?",
  scenes: [
    {
      label: "다른 차입",
      title: "두 대출을 구분하다",
      subtitle: "이자는 아직 붙지 않았다고 가정한다.",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "C의 차입은 **7000달러**다.",
      narration: "C의 차입은 7000이고 다른 차입은 1000이다.",
      mentions: ["C의 차입", "7000", "다른 차입", "1000"],
    },
    {
      label: "남은 돈",
      title: "풀의 잔액을 계산하다",
      subtitle: "이자는 아직 붙지 않았다고 가정한다.",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "대출 합계는 **8000달러**다.",
      narration: "부채 합계를 공급 자금에서 빼면 남은 돈은 2000달러다.",
      mentions: ["부채 합계", "남은 돈", "2000"],
    },
    {
      label: "C의 HF",
      title: "C의 담보를 다시 평가하다",
      subtitle: "이자는 아직 붙지 않았다고 가정한다.",
      diagram: trace(cells7),
      takeaway: "부채를 고정하고 가격만 바꾸면 **HF가 약 0.914**다.",
      narration: "담보 가격이 80달러일 때 C의 HF를 구한다. 풀 전체의 부채를 분모로 쓰지 않는다.",
      mentions: ["담보 가격", "80달러", "C의 HF"],
    },
  ],
};

const cells11 = [["담보와 대출", "빌린 수량"], ["총부채", "8000"], ["차입 분모", "10000"], ["차입 사용률", "80%"], ["공급 분모", "11000"], ["공급 사용률", "약 72.727%"], ["공급 이율", "약 3.92727%"]] as const;

export const SECTION_11: ShortExplainerSpec = {
  id: "bc159-s11",
  tag: "분모",
  question: "두 사용률은 언제 다를까?",
  scenes: [
    {
      label: "차입 사용률",
      title: "차입 사용률을 구하다",
      subtitle: "추가로 뒷받침되지 않은 공급이 1000 있다고 가정한다.",
      diagram: trace(cells11.slice(0, 4)),
      takeaway: "총부채 8000을 **10000**으로 나눈다.",
      narration: "차입 분모에는 가용 자금과 총부채가 들어간다.",
      mentions: ["총부채", "차입 분모"],
    },
    {
      label: "공급 사용률",
      title: "공급 쪽에만 1000을 더하다",
      subtitle: "추가로 뒷받침되지 않은 공급이 1000 있다고 가정한다.",
      diagram: trace(cells11.slice(0, 6)),
      takeaway: "공급 분모는 **11000**이다.",
      narration: "공급 분모가 늘어나면서 공급 사용률은 약 72.727%로 내려간다.",
      mentions: ["공급 분모", "공급 사용률", "약 72.727%"],
    },
    {
      label: "공급 이율",
      title: "낮아진 사용률을 반영하다",
      subtitle: "추가로 뒷받침되지 않은 공급이 1000 있다고 가정한다.",
      diagram: trace(cells11),
      takeaway: "공급 이율은 **약 3.92727%**다.",
      narration: "차입 이율에 공급 사용률과 공급자 몫을 반영해 공급 이율을 구한다.",
      mentions: ["공급 사용률", "공급 이율"],
    },
  ],
};

const cells15 = [["담보와 대출", "빌린 수량"], ["버전 고정", "구현·설정"], ["시점 일치", "가격과 계수"], ["저장 부채", "7000"], ["차입 계수", "1.08"], ["현재 빚", "7560"], ["결과 비교", "이율과 HF"], ["오류 확인", "이벤트·거절"]] as const;

export const SECTION_15: ShortExplainerSpec = {
  id: "bc159-s15",
  tag: "대조",
  question: "현재 빚을 다시 계산하려면?",
  scenes: [
    {
      label: "저장 부채",
      title: "구현과 시점을 고정하다",
      subtitle: "고정한 원문과 가상 수치로 검산한 범위다.",
      diagram: trace(cells15.slice(0, 4)),
      takeaway: "가격과 계수는 **같은 시점**에서 읽는다.",
      narration: "버전 고정 뒤 시점 일치 여부를 확인하고 저장 부채를 읽는다.",
      mentions: ["버전 고정", "시점 일치", "저장 부채"],
    },
    {
      label: "현재 빚",
      title: "부채에 계수를 곱하다",
      subtitle: "고정한 원문과 가상 수치로 검산한 범위다.",
      diagram: trace(cells15.slice(0, 6)),
      takeaway: "7000에 1.08을 곱하면 **7560**이다.",
      narration: "저장 부채에서 현재 빚을 구할 때 차입 계수를 쓴다.",
      mentions: ["저장 부채", "차입 계수", "현재 빚"],
    },
    {
      label: "오류 확인",
      title: "이율과 실패 사유까지 대조하다",
      subtitle: "고정한 원문과 가상 수치로 검산한 범위다.",
      diagram: trace(cells15),
      takeaway: "**잔액과 이벤트**가 같은지 확인한다.",
      narration: "결과 비교에는 이율과 HF도 포함한다. 오류 확인까지 마친 뒤 비용을 비교한다.",
      mentions: ["결과 비교", "이율과 HF", "오류 확인"],
    },
  ],
};
