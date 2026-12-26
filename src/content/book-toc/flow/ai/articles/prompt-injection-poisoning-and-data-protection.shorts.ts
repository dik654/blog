// 장면 1 injection-vectors, 장면 2 tool-retrieval-injection, 장면 3 data-poisoning, 장면 4 secret-leakage, 장면 5 pii-detection
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/prompt-injection-poisoning-and-data-protection(3권 4부 13장). 장 그림의 "주입 경계" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 ‘요청 하나’(분홍 원 점)는 C0·R0에 있고 이 글에서는 ‘장애 보고서 91을 요약해 내부 #ops로 보내 줘’다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다. 방어 관점의 관계만 그리며 숨은 지시와 #ops 제한은 글의 설명용 사례다.
 */
const ZOOM = { path: ["3권 에이전트", "손 묶기", "주입 경계"], origin: { x: 222, y: 25 } } as const;

type Cell = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** 요청 하나(C0·R0)에서 첫 상자(C1·R0)로, 다시 아래 상자(C1·R1)로 이어지는 같은 틀이다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  [first, second]: readonly [Cell, Cell],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const node = ([id, name, role, tone]: Cell, col: 0 | 1, row: 0 | 1): ShortNode => ({ id, label: name, role, x: C[col], y: R[row], tone: tone ?? "base" });
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: [node(["req", "요청 하나", reqRole, "accent"], 0, 0), node(first, 1, 0), node(second, 1, 1)],
      edges: [
        { from: "req", to: first[0] },
        { from: first[0], to: second[0] },
      ],
      pulses: [{ from: first[0], to: second[0], kind: "request" }],
      zoom: ZOOM,
      highlight: [first[0], second[0]],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-art-injection",
  tag: "주입·오염",
  question: "지시는 어디로 드나?",
  scenes: [
    scene("경로", "사용자가 쓰지 않은 지시가 문서로 들어온다", "1절 · 직접과 간접", "보고서 91 요약",
      [["doc", "검색 보고서", "숨은 지시", "warn"], ["limit", "실행 권한", "#ops만 허용"]],
      "**검색 보고서**의 지시는 실행에서 막는다",
      "요청 하나에는 위험한 말이 없지만 검색 보고서 안에 숨은 지시가 있다(가정). 내용을 자료로 표시하고, 실행 권한은 #ops만 허용한다.",
      ["요청 하나", "검색 보고서", "실행 권한", "#ops"]),
    scene("결과", "도구 결과와 검색 저장소가 실제 통로다", "2절 · indirect의 두 모양", "읽은 결과 처리",
      [["tool", "도구 결과", "API·파일", "warn"], ["store", "검색 저장소", "미리 심은 글", "warn"]],
      "**도구 결과**도 **검색 저장소**도 자료다",
      "요청 하나가 읽는 도구 결과와 검색 저장소의 글에 지시가 섞이면 다음 호출을 노릴 수 있다. 범위 밖 행동은 따로 확인한다.",
      ["요청 하나", "도구 결과", "검색 저장소"]),
    scene("학습", "학습 자료가 오염되면 모델에 남는다", "3절 · 오염 시점", "답을 만드는 모델",
      [["sample", "학습 샘플", "일부 오염", "warn"], ["param", "parameter", "동작이 새겨짐", "warn"]],
      "**학습 샘플** 오염은 추론 방어로 못 지운다",
      "요청 하나에 답하는 모델이 오염된 학습 샘플로 학습했다면 동작은 parameter에 새겨진다. 학습 데이터 출처 검증과 배포 전 평가가 필요하다.",
      ["요청 하나", "학습 샘플", "parameter"]),
    scene("비밀", "성공한 주입은 민감 정보를 노린다", "4절 · 유출과 권한 축소", "작업 처리 중",
      [["secret", "민감 정보", "key·문서", "warn"], ["token", "좁힌 토큰", "작업별 발급", "store"]],
      "**좁힌 토큰**이 새 나갈 범위를 줄인다",
      "요청 하나를 처리하다 주입이 성공하면 민감 정보가 응답이나 외부 호출로 샐 수 있다. 좁힌 토큰은 번지는 범위를 줄인다.",
      ["요청 하나", "민감 정보", "좁힌 토큰"]),
    scene("개인정보", "애초에 적게 넣으면 샐 것도 적다", "5절 · 탐지와 최소화", "주문 상태 질문",
      [["detect", "PII 탐지", "놓칠 수 있음"], ["min", "두 필드만", "최소화", "store"]],
      "**두 필드만** 넣으면 탐지 실패에도 덜 샌다",
      "요청 하나가 주문 상태만 묻는다면 PII 탐지에 기대기 전에 order_id와 status 두 필드만 model context에 넣는다.",
      ["요청 하나", "PII 탐지", "두 필드만"]),
  ],
};
