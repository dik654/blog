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

const cells1 = [["거래 묶음", "여러 거래"], ["첫 송금", "A가 10"], ["다음 송금", "B가 5"], ["계산 결과", "A는 95"], ["입력 공개", "두 거래 모두"], ["재계산", "같은 95"], ["게시한 결과", "검증 대상"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc14-s1",
  tag: "거래 둘",
  question: "누가 다시 계산할까?",
  scenes: [
    {
      label: "계산 결과",
      title: "한 곳에서 먼저 계산한다",
      subtitle: "여러 거래를 처리하고 장부를 대조한다",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**A가 10**을 보내고 B가 5를 돌려준다.",
      narration: "첫 송금과 다음 송금의 결과로 A는 95를 갖는다.",
      mentions: ["첫 송금", "다음 송금", "A는 95"],
    },
    {
      label: "재계산",
      title: "확인할 자료가 생긴다",
      subtitle: "여러 거래를 처리하고 장부를 대조한다",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**입력 공개**로 같은 계산을 다시 해 볼 수 있다.",
      narration: "두 거래 모두 구할 수 있어야 재계산할 수 있다.",
      mentions: ["두 거래 모두", "재계산"],
    },
    {
      label: "게시한 결과",
      title: "장부에 올릴 값을 정한다",
      subtitle: "여러 거래를 처리하고 장부를 대조한다",
      diagram: trace(cells1),
      takeaway: "**게시한 결과**는 검증 대상이다.",
      narration: "재계산한 값과 게시한 결과가 다를 때 적용할 규칙도 필요하다.",
      mentions: ["재계산", "게시한 결과"],
    },
  ],
};

const cells2 = [["거래 묶음", "송금 요청"], ["순서 결정", "T1 다음 T2"], ["빠른 응답", "접수 확인"], ["자료 게시", "입력 확보"], ["같은 계산", "95 재현"], ["채택 규칙", "결과 확인"], ["출금 조건", "충족 뒤 출금"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc14-s2",
  tag: "시점",
  question: "출금까지 무엇이 남을까?",
  scenes: [
    {
      label: "자료 게시",
      title: "송금 순서를 정한다",
      subtitle: "각자 확인하는 시점을 구분한다",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**접수 확인**은 일찍 올 수 있다.",
      narration: "순서 결정이 끝나고 자료 게시가 이어진다.",
      mentions: ["순서 결정", "자료 게시"],
    },
    {
      label: "채택 규칙",
      title: "검증자가 재계산한다",
      subtitle: "각자 확인하는 시점을 구분한다",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**95 재현**이 가능해진다.",
      narration: "같은 계산을 다시 한 뒤 채택 규칙에 맞는지 살핀다.",
      mentions: ["같은 계산", "채택 규칙"],
    },
    {
      label: "출금 조건",
      title: "돈을 옮길 조건을 확인한다",
      subtitle: "각자 확인하는 시점을 구분한다",
      diagram: trace(cells2),
      takeaway: "**출금**은 정산 조건이 충족된 뒤에 한다.",
      narration: "빠른 응답만 보고 출금이 끝났다고 판단할 수는 없다.",
      mentions: ["빠른 응답"],
    },
  ],
};

const cells3 = [["거래 묶음", "시작 장부"], ["A와 B", "100과 0"], ["T1 실행", "A가 10 보냄"], ["첫 결과", "90과 10"], ["T2 실행", "B가 5 보냄"], ["최종 잔액", "95와 5"], ["총액", "100 유지"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc14-s3",
  tag: "잔액",
  question: "A와 B에게 얼마씩 남을까?",
  scenes: [
    {
      label: "첫 결과",
      title: "A가 10을 보낸다",
      subtitle: "수수료를 빼고 두 계정만 본다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**첫 결과**는 90과 10이다.",
      narration: "시작 장부에서 A와 B의 잔액은 100과 0이다. T1 실행 뒤 B가 10을 갖는다.",
      mentions: ["시작 장부", "A와 B", "100과 0", "T1 실행"],
    },
    {
      label: "최종 잔액",
      title: "B가 5를 돌려준다",
      subtitle: "수수료를 빼고 두 계정만 본다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**최종 잔액**은 95와 5다.",
      narration: "첫 결과에서 B가 5를 보내면 A의 잔액은 95가 된다.",
      mentions: ["첫 결과"],
    },
    {
      label: "총액",
      title: "두 잔액을 더한다",
      subtitle: "수수료를 빼고 두 계정만 본다",
      diagram: trace(cells3),
      takeaway: "**총액**은 처음과 같다.",
      narration: "수수료가 없다고 놓았으므로 최종 잔액을 더하면 총액 100을 얻는다.",
      mentions: ["최종 잔액", "총액"],
    },
  ],
};

const cells4 = [["거래 묶음", "처리자"], ["두 요청", "순서를 정함"], ["게시 담당", "입력 두 건"], ["검증자", "이전 잔액 확인"], ["계산한 값", "95와 5"], ["틀린 주장", "A가 96"], ["계약", "증거로 거절"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc14-s4",
  tag: "누가 확인할까",
  question: "처리자가 멈추면 누가 볼까?",
  scenes: [
    {
      label: "검증자",
      title: "공개한 입력을 찾는다",
      subtitle: "한 사람이 여러 역할을 맡을 수도 있다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**검증자**가 두 송금과 이전 장부를 읽는다.",
      narration: "처리자가 순서를 정한 뒤 게시 담당이 남긴 입력 두 건을 확인한다.",
      mentions: ["처리자", "게시 담당", "입력 두 건"],
    },
    {
      label: "틀린 주장",
      title: "잔액을 직접 계산한다",
      subtitle: "한 사람이 여러 역할을 맡을 수도 있다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**A가 96**이라는 발표와 값이 다르다.",
      narration: "검증자가 계산한 값은 95와 5다. 틀린 주장과 차이가 난다.",
      mentions: ["검증자", "계산한 값", "95와 5", "틀린 주장"],
    },
    {
      label: "계약",
      title: "틀린 주장을 배제한다",
      subtitle: "한 사람이 여러 역할을 맡을 수도 있다",
      diagram: trace(cells4),
      takeaway: "**계약**이 어떤 결과를 채택할지 정한다.",
      narration: "틀린 주장은 계약이 정한 방식으로 증거를 확인해 거절한다.",
      mentions: ["틀린 주장", "계약"],
    },
  ],
};

const cells5 = [["거래 묶음", "자료 확인"], ["식별자", "결과 표시"], ["첫 입력", "T1 있음"], ["중간 잔액", "90과 10"], ["둘째 입력", "T2 누락"], ["마지막 잔액", "계산 불가"], ["조치", "자료 확보"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc14-s5",
  tag: "빠진 입력",
  question: "식별자만 받으면 충분할까?",
  scenes: [
    {
      label: "중간 잔액",
      title: "먼저 받은 거래를 읽는다",
      subtitle: "짧은 식별자를 받아도 거래 내역은 따로 필요하다",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**첫 입력**으로는 중간 잔액을 알 수 있다.",
      narration: "식별자를 받아도 T1만 있으면 90과 10까지만 계산한다.",
      mentions: ["식별자", "90과 10"],
    },
    {
      label: "마지막 잔액",
      title: "두 번째 거래가 빠졌다",
      subtitle: "짧은 식별자를 받아도 거래 내역은 따로 필요하다",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**T2 누락**으로 계산이 멈춘다.",
      narration: "둘째 입력이 없어 마지막 잔액을 확인하지 못한다.",
      mentions: ["둘째 입력", "마지막 잔액"],
    },
    {
      label: "조치",
      title: "자료와 계산을 구별한다",
      subtitle: "짧은 식별자를 받아도 거래 내역은 따로 필요하다",
      diagram: trace(cells5),
      takeaway: "**자료 확보** 뒤에도 계산을 검증해야 한다.",
      narration: "자료 확보가 먼저다. 다음에는 마지막 잔액이 맞는지 확인할 규칙이 필요하다.",
      mentions: ["마지막 잔액", "자료 확보"],
    },
  ],
};

const cells10 = [["거래 묶음", "이전 상태"], ["실행 입력", "T1과 T2"], ["고정한 규칙", "실행 프로그램"], ["새 상태", "R95"], ["증명자", "증명 생성"], ["검증 계약", "공개 입력 대조"], ["처리", "조건부 채택"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "bc14-s10",
  tag: "유효성",
  question: "무엇을 증명했을까?",
  scenes: [
    {
      label: "새 상태",
      title: "입력과 규칙을 정한다",
      subtitle: "같은 두 송금에 다른 채택 규칙을 적용한다",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**실행 프로그램**이 정해져야 한다.",
      narration: "이전 상태에 T1과 T2를 적용해 새 상태 R95를 얻는다.",
      mentions: ["이전 상태", "T1과 T2", "새 상태", "R95"],
    },
    {
      label: "검증 계약",
      title: "계약이 증명을 확인한다",
      subtitle: "같은 두 송금에 다른 채택 규칙을 적용한다",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**증명자**와 검증자가 보는 자료를 구분한다.",
      narration: "증명자는 중간 계산을 사용한다. 검증 계약은 공개 입력과 증명을 대조한다.",
      mentions: ["증명자", "검증 계약"],
    },
    {
      label: "처리",
      title: "확인한 결론을 제한한다",
      subtitle: "같은 두 송금에 다른 채택 규칙을 적용한다",
      diagram: trace(cells10),
      takeaway: "**조건부 채택**은 정보 공개와 다르다.",
      narration: "검증 계약이 확인하는 것은 새 상태로 이어지는 계산이다. 거래를 구할 수 있는지와 공개 범위는 따로 봐야 한다.",
      mentions: ["새 상태", "검증 계약"],
    },
  ],
};
