// 장면 1 overview, 장면 2 json-decode, 장면 3 fork-shape, 장면 4 proof-context, 장면 5 validation-boundary, 장면 6 self-check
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
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "4장 시작점"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc26",
  tag: "갱신 형식",
  question: "U1422를 어떻게 읽을까?",
  scenes: [
    {
      label: "한 건",
      title: "JSON 한 건이 검증 후보가 된다",
      subtitle: "첫 저장 상태를 마련한 뒤",
      diagram: trace([["기준 블록", "받은 문서"], ["비콘 API", "JSON"], ["갱신 자료", "U1422"], ["포크", "일렉트라"], ["공통 입력", "변환"], ["머클 증명", "일치"], ["서명", "통과"], ["검증 후보", "한 건"]]),
      takeaway: "**U1422**는 검증을 통과한 뒤에야 적용을 검토한다.",
      narration: "비콘 API가 보낸 U1422를 공통 입력으로 바꾼 뒤 증명과 서명을 확인한다.",
      mentions: ["비콘 API", "U1422", "공통 입력", "서명"],
    },
    {
      label: "자료형",
      title: "배열 두 개가 모양을 알려 준다",
      subtitle: "다음 위원회와 확정 기록 순서",
      diagram: trace([["기준 블록", "받은 문서"], ["응답 본문", "JSON"], ["다음 위원회", "6개"], ["확정 기록", "7개"], ["Base", "5개와 6개"], ["길이 대조", "불일치"], ["Electra", "6개와 7개"], ["읽기 성공", "U1422"]]),
      takeaway: "**6개와 7개**를 요구하는 자료형과 일치한다.",
      narration: "다음 위원회에 6개, 확정 기록에 7개가 들어 있어 Electra로 읽는다.",
      mentions: ["다음 위원회", "6개", "확정 기록", "7개"],
    },
    {
      label: "포크",
      title: "기간 1,422가 시작한 슬롯을 찾는다",
      subtitle: "메인넷 일렉트라 경계",
      diagram: trace([["기준 블록", "받은 문서"], ["첫 에포크", "364,032"], ["슬롯 수", "32배"], ["첫 슬롯", "11,649,024"], ["한 기간", "256에포크"], ["기간 번호", "1,422"], ["실행 경로", "4개"], ["계정 기준", "실행 루트"]]),
      takeaway: "이때 계정 증명은 **실행 루트**와 대조한다.",
      narration: "첫 에포크 364,032에 32를 곱해 첫 슬롯을 구한다. 계정 증명을 확인할 때는 실행 루트를 쓴다.",
      mentions: ["첫 에포크", "364,032", "첫 슬롯", "실행 루트"],
    },
    {
      label: "증명",
      title: "다음 위원회가 기록에 들어 있을까?",
      subtitle: "일렉트라의 위원회 경로",
      diagram: trace([["기준 블록", "받은 문서"], ["위원회", "객체 루트"], ["위치 번호", "23"], ["경로", "6층"], ["계산 결과", "루트"], ["비콘 상태", "같은 값"], ["집계 서명", "확인"]]),
      takeaway: "**6층**을 다 올라가서 얻은 루트를 대조한다.",
      narration: "위치 번호 23에 따라 6층을 올라가 비콘 상태와 대조하고 집계 서명도 따로 확인한다.",
      mentions: ["위치 번호", "23", "6층", "비콘 상태"],
    },
    {
      label: "저장",
      title: "통과해도 저장 상태는 그대로다",
      subtitle: "서명 단계까지 모두 성공한 경우",
      diagram: trace([["기준 블록", "받은 문서"], ["정규화", "공통 입력"], ["참여 확인", "0명 초과"], ["시간과 기간", "유효"], ["경로 확인", "성공"], ["서명 확인", "성공"], ["반환값", "Ok(())"], ["저장 상태", "그대로"]]),
      takeaway: "**Ok(())**는 검증 함수가 돌려준 결과다.",
      narration: "공통 입력을 확인한 결과가 Ok(())여도 저장 상태는 그대로다.",
      mentions: ["공통 입력", "Ok(())", "저장 상태", "그대로"],
    },
    {
      label: "되짚기",
      title: "검증 전후로 바뀐 값을 찾는다",
      subtitle: "U1422 한 건의 결과",
      diagram: trace([["기준 블록", "받은 문서"], ["포크", "일렉트라"], ["위원회 경로", "6개"], ["확정 경로", "7개"], ["실행 경로", "4개"], ["확인 결과", "유효"], ["저장 상태", "유지"], ["항목별 값", "확인 완료"]]),
      takeaway: "**항목별 값**을 확인한 뒤 적용 여부를 판단한다.",
      narration: "일렉트라에서 위원회 경로와 확정 경로, 실행 경로의 길이를 구분한다. 항목별 값을 확인해도 저장 상태는 유지된다.",
      mentions: ["일렉트라", "위원회 경로", "확정 경로", "실행 경로"],
    },
  ],
};
