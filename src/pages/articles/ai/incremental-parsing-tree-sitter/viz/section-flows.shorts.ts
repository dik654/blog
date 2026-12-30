import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 옛 트리는 파서가 선택적으로 받는 입력이다. 생성 중인 코드에는 별도의 후보 검사를 보여 준다.
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });

export const INC_DECODER: ShortExplainerSpec = {
  id: "inc-decoder",
  tag: "6절 경계",
  question: "파서와 다음 토큰 검사기는 무엇을 받아 무엇을 돌려줄까?",
  scenes: [
    {
      label: "parser", title: "편집한 코드와 옛 트리에서 새 구문 트리를 얻는다", subtitle: "6절 · 이미 쓴 코드 분석",
      diagram: {
        nodes: [
          box("code", "코드 한 줄", "1을 10으로", 0, 0),
          box("old", "옛 트리", "수정 위치 반영", 0, 1),
          box("parser", "Tree-sitter", "구문 분석", 1, 0),
          box("new", "새 구문 트리", "바뀐 구조", 1, 1, "accent"),
        ],
        edges: [{ from: "code", to: "parser" }, { from: "old", to: "parser", dashed: true }, { from: "parser", to: "new" }],
        pulses: [{ from: "parser", to: "new", kind: "payload" }], highlight: ["new"],
      },
      takeaway: "수정한 위치를 반영한 **옛 트리**가 있으면 달라지지 않은 부분을 다시 쓸 수 있다",
      narration: "Tree-sitter가 받는 입력은 코드 한 줄과 선택적으로 주는 옛 트리다. 처음 분석할 때는 코드만 준다. 두 경우 모두 결과는 새 구문 트리다.",
      mentions: ["Tree-sitter", "옛 트리", "새 구문 트리"],
    },
    {
      label: "matcher", title: "생성 중에는 다음에 쓸 수 있는 토큰을 찾는다", subtitle: "6절 · 아직 쓰지 않은 토큰 검사",
      diagram: {
        nodes: [box("code", "코드 한 줄", "현재 접두사", 0, 0), box("match", "문법 검사기", "후보 검사", 1, 0), box("mask", "토큰 마스크", "허용한 번호", 1, 1, "accent")],
        edges: [{ from: "code", to: "match" }, { from: "match", to: "mask" }],
        pulses: [{ from: "match", to: "mask", kind: "payload" }], highlight: ["mask"],
      },
      takeaway: "다음 토큰 검사기의 출력은 **토큰 마스크**다",
      narration: "코드 한 줄을 아직 쓰는 중이라면 문법 검사기에 현재 접두사를 준다. 다음에 올 수 있는 토큰을 번호별로 표시한 결과가 토큰 마스크다.",
      mentions: ["문법 검사기", "토큰 마스크"],
    },
    {
      label: "함께", title: "생성을 마치면 완성한 코드를 다시 분석한다", subtitle: "6절 · 생성할 때와 완성한 뒤",
      diagram: {
        nodes: [box("code", "코드 한 줄", "생성 중", 0, 0), box("mask", "토큰 마스크", "다음 후보 제한", 1, 0), box("done", "완성한 코드", "생성 종료", 1, 1), box("check", "다시 분석", "파서·컴파일러", 0, 1, "accent")],
        edges: [{ from: "code", to: "mask" }, { from: "mask", to: "done" }, { from: "done", to: "check" }],
        pulses: [{ from: "done", to: "check", kind: "payload" }], highlight: ["check"],
      },
      takeaway: "**완성한 코드**는 파서나 컴파일러로 다시 분석한다",
      narration: "코드를 쓰는 동안에는 토큰 마스크를 적용해 다음 후보를 제한한다. 생성을 마치면 완성한 코드를 파서나 컴파일러에 넘겨 다시 분석한다. 실행 권한을 주는 것은 아니다.",
      mentions: ["토큰 마스크", "완성한 코드", "다시 분석"],
    },
  ],
};
