import Opening from "./agent-memory-lifecycle/Opening";
import Layers from "./agent-memory-lifecycle/Layers";
import Risks from "./agent-memory-lifecycle/Risks";
import Limits from "./agent-memory-lifecycle/Limits";

/**
 * 세션이 끝나도 남는 것: 메모리와 지시 파일 (3권 8장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./agent-memory-lifecycle/viz/layers.shorts.ts (spec id agent-memory-layers, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-24에 열어 확인): Anthropic Engineering "The components of agent memory"(2026-11-06), Claude Platform Docs "Memory tool",
 *   Claude Code Docs "How Claude remembers your project", Anthropic Engineering "Effective context engineering for AI agents",
 *   AGENTS.md 사이트, OpenAI "Harness engineering"(2026-02-11), Agent Development Kit "Memory".
 * 5장(context-engineering)·6장(캐시)과 같은 사례: "실패한 테스트 하나를 고쳐 달라"(턴마다 쌓이는 기록 1,500 token, 고정 앞부분 954 token은 바꾸지 않는다).
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 어제 DB를 띄워야 한다는 것을 알아내는 데 8턴. 새로 쌓인 기록 8 × 1,500 = 12,000. 메모 한 줄 본문 60 token.
 *   - 한 달 뒤 메모 300개, 메모 본문 평균 400 token, 색인 한 줄 25 token.
 *   - 전부 싣기 300 × 400 = 120,000. 색인 300 × 25 = 7,500이지만 처음 200줄만 읽히면 5,000(100개 메모는 안 보임).
 *   - 정리 뒤 90개: 색인 90 × 25 = 2,250 + 필요한 메모 2개 읽기 2 × 400 = 800 → 세션당 3,050. 120,000 ÷ 3,050 ≈ 39배.
 *   - 색인을 고정 앞부분에 얹으면 954 + 2,250 = 3,204.
 *   - 틀린 포트 메모: 한 달 세션 40번 중 테스트를 돌리는 25번, 헤매는 3턴 → 25 × 3 × 1,500 = 112,500. 두 번 만에 고치면 2 × 4,500 = 9,000, 차이 103,500.
 * 확인한 값(2026-12-24): Claude Code 자동 메모 색인은 처음 200줄 또는 25KB를 세션 시작에 읽음, 지시 파일은 파일당 200줄 안팎 권고.
 *   Anthropic 글의 57개 중 41개 대 57개(한 문서에 여러 쓰기 주체 대 한 주체), 61퍼센트 대 53퍼센트(위키+검색 대 검색)는 그 글의 평가 조건.
 */
export default function AgentMemoryLifecycleArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Layers />
      <Risks />
      <Limits />
    </div>
  );
}
