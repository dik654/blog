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

const cells3 = [["넣은 수량", "token1 40개"], ["첫 유동성", "60"], ["첫 순입력", "30"], ["첫 출력", "6"], ["다음 구간", "유동성 100"], ["남은 순입력", "9.88"], ["추가 출력", "약 1.5207"], ["출력 합계", "약 7.5207"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc156-s3",
  tag: "출력 합계",
  question: "남은 9.88은 어디에 쓸까?",
  scenes: [
    {
      label: "첫 출력",
      title: "첫 경계에 닿다",
      subtitle: "수수료율 0.3%를 적용하고 반올림 전 연속값으로 계산한다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**순입력 30**으로 제곱근 가격이 2에서 2.5로 바뀐다.",
      narration: "첫 유동성 60에 제곱근 가격 차이 0.5를 곱하면 첫 순입력은 30이다.",
      mentions: ["첫 유동성", "60", "첫 순입력", "30"],
    },
    {
      label: "남은 순입력",
      title: "유동성을 늘리다",
      subtitle: "수수료율 0.3%를 적용하고 반올림 전 연속값으로 계산한다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "남은 순입력은 **9.88**이다.",
      narration: "다음 구간에서는 유동성 100을 쓴다. 남은 순입력을 100으로 나눠 가격이 더 움직일 거리를 구한다.",
      mentions: ["다음 구간", "유동성 100", "남은 순입력"],
    },
    {
      label: "출력 합계",
      title: "두 번의 출력을 합치다",
      subtitle: "수수료율 0.3%를 적용하고 반올림 전 연속값으로 계산한다.",
      diagram: trace(cells3),
      takeaway: "수신자는 token0을 **약 7.5207개** 받는다.",
      narration: "첫 출력 6개와 추가 출력 약 1.5207개를 더한 결과다.",
      mentions: ["첫 출력", "추가 출력", "약 1.5207"],
    },
  ],
};

const cells5 = [["넣은 수량", "token1 40개"], ["내줄 양", "약 7.5207"], ["먼저 전송", "token0"], ["콜백", "token1 지급"], ["잔액 증가", "40 미만"], ["대금 부족", "IIA 오류"], ["호출 취소", "전송 복원"], ["가격 복원", "√P 2"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc156-s5",
  tag: "대금",
  question: "대금이 모자라면 어떻게 될까?",
  scenes: [
    {
      label: "콜백",
      title: "출력을 먼저 보내다",
      subtitle: "이 사례에서 풀이 받아야 할 대금은 token1 40개다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "풀이 먼저 보낸 수량은 token0 **약 7.5207개**다.",
      narration: "먼저 전송한 뒤 콜백에서 token1을 받는다.",
      mentions: ["먼저 전송", "콜백"],
    },
    {
      label: "대금 부족",
      title: "받아야 할 양과 대조하다",
      subtitle: "이 사례에서 풀이 받아야 할 대금은 token1 40개다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "잔액이 **40개 이상** 늘어야 한다.",
      narration: "잔액 증가가 40 미만이면 대금 부족으로 판정한다.",
      mentions: ["잔액 증가", "40 미만", "대금 부족"],
    },
    {
      label: "가격 복원",
      title: "호출 전으로 되돌리다",
      subtitle: "이 사례에서 풀이 받아야 할 대금은 token1 40개다.",
      diagram: trace(cells5),
      takeaway: "호출이 취소되면 가격과 전송 내역도 **원상 복원**된다.",
      narration: "IIA 오류가 나면 호출 취소로 출력 전송이 무효가 되고 제곱근 가격도 2로 돌아간다.",
      mentions: ["IIA 오류", "호출 취소"],
    },
  ],
};

const cells6 = [["넣은 수량", "token1 40개"], ["연속값 예시", "약 7.5207"], ["백서", "구간별 식"], ["고정 커밋", "e3589b1"], ["계약 컴파일", "62개"], ["기존 테스트", "283개 통과"], ["검증 범위", "정수 구현"], ["별도 확인", "실제 실행"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc156-s6",
  tag: "근거",
  question: "무엇을 실제로 시험했을까?",
  scenes: [
    {
      label: "고정 커밋",
      title: "백서와 계약을 나눠 읽다",
      subtitle: "기존 테스트는 버전을 고정한 계약을 검증한 기록이다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**연속값 예시**는 교환 과정을 설명한다.",
      narration: "백서에서 구간별 식을 읽고 고정 커밋에서 정수 계산을 찾는다.",
      mentions: ["백서", "구간별 식", "고정 커밋"],
    },
    {
      label: "기존 테스트",
      title: "이전 실행 기록을 확인하다",
      subtitle: "기존 테스트는 버전을 고정한 계약을 검증한 기록이다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "기존 기록에서 **283개 테스트**가 통과했다.",
      narration: "계약 컴파일을 마친 뒤 실행한 기존 테스트 수는 283개다.",
      mentions: ["계약 컴파일", "기존 테스트"],
    },
    {
      label: "별도 확인",
      title: "검증 범위를 구분하다",
      subtitle: "기존 테스트는 버전을 고정한 계약을 검증한 기록이다.",
      diagram: trace(cells6),
      takeaway: "예시를 그대로 실행한 **측정값**은 따로 없다.",
      narration: "정수 구현의 테스트와 예시 그대로의 실제 실행은 검증 범위가 다르다.",
      mentions: ["검증 범위", "정수 구현", "실제 실행"],
    },
  ],
};
