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

const cells2 = [["기준 블록", "받은 문서"], ["응답 본문", "JSON"], ["다음 위원회", "6개"], ["확정 기록", "7개"], ["Base", "5개와 6개"], ["길이 대조", "불일치"], ["Electra", "6개와 7개"], ["읽기 성공", "U1422"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc26-s2",
  tag: "자료형",
  question: "어느 자료형으로 읽힐까?",
  scenes: [
    {
      label: "확정 기록",
      title: "두 배열의 길이를 센다",
      subtitle: "다음 위원회와 확정 기록 순서",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**JSON**에 증명 경로 두 개가 있다.",
      narration: "응답 본문의 다음 위원회에 6개, 확정 기록에 7개가 있다.",
      mentions: ["응답 본문", "다음 위원회", "6개", "확정 기록"],
    },
    {
      label: "길이 대조",
      title: "Base와 대조한다",
      subtitle: "다음 위원회와 확정 기록 순서",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**Base**의 두 길이와 다르다.",
      narration: "Base는 5개와 6개를 기대하므로 이 응답과 맞지 않는다.",
      mentions: ["6개", "Base", "5개와 6개"],
    },
    {
      label: "읽기 성공",
      title: "Electra로 읽는다",
      subtitle: "다음 위원회와 확정 기록 순서",
      diagram: trace(cells2),
      takeaway: "**읽기 성공** 뒤에 검증할 일이 남아 있다.",
      narration: "Electra의 두 길이 6개와 7개가 U1422와 일치한다.",
      mentions: ["6개", "7개", "Electra", "6개와 7개"],
    },
  ],
};

const cells3 = [["기준 블록", "받은 문서"], ["첫 에포크", "364,032"], ["슬롯 수", "32배"], ["첫 슬롯", "11,649,024"], ["한 기간", "256에포크"], ["기간 번호", "1,422"], ["실행 경로", "4개"], ["계정 기준", "실행 루트"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc26-s3",
  tag: "포크",
  question: "어느 기간에 속할까?",
  scenes: [
    {
      label: "첫 슬롯",
      title: "첫 슬롯으로 바꾼다",
      subtitle: "메인넷 일렉트라 경계",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "한 에포크는 **32**슬롯이다.",
      narration: "첫 에포크 364,032에 32를 곱하면 첫 슬롯은 11,649,024다.",
      mentions: ["첫 에포크", "364,032", "첫 슬롯", "11,649,024"],
    },
    {
      label: "기간 번호",
      title: "에포크를 기간으로 바꾼다",
      subtitle: "메인넷 일렉트라 경계",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**256**에포크가 한 기간이다.",
      narration: "364,032를 256으로 나눈 몫이 기간 번호 1,422다.",
      mentions: ["364,032", "기간 번호", "1,422"],
    },
    {
      label: "계정 기준",
      title: "실행 헤더를 구분한다",
      subtitle: "메인넷 일렉트라 경계",
      diagram: trace(cells3),
      takeaway: "계정 증명에는 **실행 루트**가 필요하다.",
      narration: "실행 경로의 값 4개로 헤더를 확인하면 계정 기준으로 쓸 실행 루트를 읽을 수 있다.",
      mentions: ["실행 경로", "4개", "계정 기준", "실행 루트"],
    },
  ],
};

const cells6 = [["기준 블록", "받은 문서"], ["포크", "일렉트라"], ["위원회 경로", "6개"], ["확정 경로", "7개"], ["실행 경로", "4개"], ["확인 결과", "유효"], ["저장 상태", "유지"], ["항목별 값", "확인 완료"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc26-s6",
  tag: "되짚기",
  question: "무엇을 확인했을까?",
  scenes: [
    {
      label: "확정 경로",
      title: "자료형을 다시 고른다",
      subtitle: "U1422 한 건의 결과",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**일렉트라**의 두 경로를 구분한다.",
      narration: "위원회 경로는 값 6개, 확정 경로는 7개다.",
      mentions: ["위원회 경로", "6개", "확정 경로", "7개"],
    },
    {
      label: "확인 결과",
      title: "실행 헤더의 경로도 본다",
      subtitle: "U1422 한 건의 결과",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**4개**는 실행 헤더를 확인할 때 쓴다.",
      narration: "실행 경로까지 대조한 뒤 서명을 포함한 모든 검사를 통과해야 확인 결과가 유효하다.",
      mentions: ["실행 경로", "확인 결과", "유효"],
    },
    {
      label: "항목별 값",
      title: "확인과 적용을 구분한다",
      subtitle: "U1422 한 건의 결과",
      diagram: trace(cells6),
      takeaway: "**저장 상태**는 갱신 함수에서 바뀐다.",
      narration: "항목별 값의 확인 결과가 유효해도 저장 상태는 유지된다.",
      mentions: ["확인 결과", "유효", "저장 상태", "유지"],
    },
  ],
};
