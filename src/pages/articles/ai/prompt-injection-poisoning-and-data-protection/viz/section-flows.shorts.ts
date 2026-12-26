import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/prompt-injection-poisoning-and-data-protection의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 ‘요청 하나’(장애 보고서 91 요약)다. 방어 관점의 관계만 그린다.
 */
type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

/** cells는 이 장면의 상자 전부이고 마지막 상자(들) 가운데 fresh에 적은 것이 새 요소다. edges는 from>to 표기다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  cells: readonly Cell[],
  edges: readonly string[],
  fresh: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const list = edges.map((edge) => {
    const [from, to] = edge.split(">");
    return { from, to };
  });
  const last = list[list.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: cells.map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: tone ?? "base" })),
      edges: list,
      pulses: last ? [{ ...last, kind: "request" }] : [],
      highlight: fresh,
    },
    takeaway,
    narration,
    mentions,
  };
}

const REQ: Cell = ["req", "요청 하나", "보고서 91 요약", 0, 0, "accent"];

/* 2절 tool-retrieval-injection */
const TOOL: Cell = ["tool", "도구 결과", "숨은 지시", 0, 1, "warn"];
const STORE: Cell = ["store", "검색 저장소", "미리 심은 글", 1, 1, "warn"];
const TAG: Cell = ["tag", "자료 표시", "지시와 분리", 1, 2];
const SCOPE: Cell = ["scope", "범위 확인", "요청 밖이면", 0, 2, "accent"];

export const PI_TOOL: ShortExplainerSpec = {
  id: "pi-tool",
  tag: "2절 도구 결과",
  question: "읽은 결과는 지시일까?",
  scenes: [
    scene("도구", "도구가 돌려준 글에 지시가 숨는다", "tool injection", [REQ, TOOL], ["req>tool"], ["tool"],
      "**도구 결과** 속 문장은 자료일 뿐이다",
      "요청 하나를 처리하며 부른 도구 결과에 숨은 지시가 있을 수 있다. API 응답이나 읽은 파일 내용이 그 자리다.",
      ["요청 하나", "도구 결과", "숨은 지시"]),
    scene("저장소", "검색 문서는 미리 오염될 수 있다", "retrieval poisoning", [REQ, TOOL, STORE], ["req>tool", "tool>store"], ["store"],
      "**검색 저장소**의 글은 검색 때 올라온다",
      "RAG가 참조하는 검색 저장소에 미리 심은 글은 검색 순간에 올라온다. 도구 결과와 함께 indirect injection의 두 모양이다.",
      ["검색 저장소", "도구 결과", "미리 심은 글"]),
    scene("표시", "가져온 내용을 자료로 감싼다", "instruction-data separation", [REQ, TOOL, STORE, TAG], ["req>tool", "tool>store", "store>tag"], ["tag"],
      "**자료 표시**는 완화이며 완전하지 않다",
      "가져온 내용을 지시와 분리해 자료 표시를 붙인다. 명령형 문장을 찾아 표시해도 모두 잡지는 못한다.",
      ["자료 표시"]),
    scene("범위", "요청 범위 밖의 행동은 따로 확인한다", "tool guardrail로 넘김", [REQ, TOOL, STORE, TAG, SCOPE], ["req>tool", "tool>store", "store>tag", "tag>scope"], ["scope"],
      "**범위 확인**이 요청에 없던 행동을 거른다",
      "모델이 제안한 다음 행동이 요청의 범위 밖이면 범위 확인에서 도구 검사로 넘긴다. 실행 직전의 확인과 같은 자리다.",
      ["범위 확인"]),
  ],
};

/* 4절 secret-leakage */
const INFO: Cell = ["info", "민감 정보", "key·내부 문서", 0, 1, "warn"];
const RESP: Cell = ["resp", "응답에 노출", "leakage", 1, 1];
const EXT: Cell = ["ext", "외부 호출", "exfiltration", 0, 2];
const TOKEN: Cell = ["token", "좁힌 토큰", "작업별 발급", 1, 2, "store"];

export const PI_SECRET: ShortExplainerSpec = {
  id: "pi-secret",
  tag: "4절 비밀과 권한",
  question: "어디로 새 나갈까?",
  scenes: [
    scene("대상", "주입이 노리는 것은 민감한 정보다", "system prompt·API key", [REQ, INFO], ["req>info"], ["info"],
      "**민감 정보**가 주입의 피해 대상이다",
      "요청 하나를 처리하는 에이전트는 system prompt, API key, 내부 문서 같은 민감 정보에 닿아 있을 수 있다.",
      ["요청 하나", "민감 정보"]),
    scene("응답", "답 속에 그대로 드러나는 길", "secret leakage", [REQ, INFO, RESP], ["req>info", "info>resp"], ["resp"],
      "**응답에 노출**되면 leakage라 부른다",
      "첫 번째 길은 응답에 노출되는 것이다. 출력 채널로 새는 결과를 secret leakage라 부른다.",
      ["응답에 노출", "leakage"]),
    scene("호출", "화면 밖으로 빠져나가는 길", "data exfiltration", [REQ, INFO, RESP, EXT], ["req>info", "info>resp", "info>ext"], ["ext"],
      "**외부 호출**은 사용자가 못 볼 수 있다",
      "두 번째 길은 이메일이나 webhook 같은 외부 호출이다. 사용자가 화면에서 알아채지 못할 수 있어 도구 검사가 특히 중요하다.",
      ["외부 호출"]),
    scene("좁히기", "토큰을 작업마다 좁게 발급한다", "credential isolation", [REQ, INFO, RESP, EXT, TOKEN], ["req>info", "info>resp", "info>ext"], ["token"],
      "**좁힌 토큰**은 번지는 범위를 줄인다",
      "작업마다 좁힌 토큰을 발급하면 주입이 성공해도 닿는 범위가 그만큼으로 준다. 주입 자체를 막는 것은 아니다.",
      ["좁힌 토큰"]),
  ],
};
