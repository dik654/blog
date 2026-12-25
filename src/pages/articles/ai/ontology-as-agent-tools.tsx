import Opening from "./ontology-as-agent-tools/Opening";
import Tools from "./ontology-as-agent-tools/Tools";
import Permissions from "./ontology-as-agent-tools/Permissions";
import Close from "./ontology-as-agent-tools/Close";

/**
 * 에이전트에게 표 대신 객체와 행위를 준다: 도구 노출, 권한 상속, 질의가 틀리는 모습 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/tools.shorts.ts(spec id ontology-agent-tools-q3). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25 확인): 한 제품 문서 넷(챗봇 도구, 온톨로지 MCP, AI FDE, 설계 검증 — 요약 도구로 읽음), arXiv 2311.07509·2411.07763 초록.
 *   도구 정의·MCP 계약·승인과 샌드박스의 원리는 다시 쓰지 않고 3권 글(tool-calling-lifecycle-and-costs, mcp-primitives, agent-approval-and-sandbox, agent-code-mode)로 보낸다.
 * 공유 숫자(모두 설명용 가정, 예제 회사 다온부품유통, .ops-logs/l_example_names.md): SO-1042/2 15일 지연, 부품 P-00417, 청솔정밀 S-203(20일·15,000원)과
 *   마루씰 S-311(7일·18,500원), 해오름부품 S-402(심사 중), 수량 40 → 추가 비용 140,000원, 승인 한도 100,000원.
 * 실행 확인: SQLite와 파이썬 20여 줄로 만든 도구 세 개(틀린 SQL 다섯 가지, 도구 두 번 호출, 권한 시험). 이 글에서만 더한 행은 2절과 10절에 밝힘. 모델을 실제로 호출한 실험은 하지 않음.
 */
export default function OntologyAsAgentToolsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Tools />
      <Permissions />
      <Close />
    </div>
  );
}
