import Opening from "./thinking-tokens-and-effort/Opening";
import Knob from "./thinking-tokens-and-effort/Knob";
import Limits from "./thinking-tokens-and-effort/Limits";

/**
 * 답하기 전에 쓰는 글: 생각 토큰과 노력 단계 (1권 효율 장)
 *
 * 장면 데이터: ./thinking-tokens-and-effort/viz/thinking.shorts.ts (spec id thinking-tokens-cost)
 * 근거(모두 2026-12-25에 열어 확인): Claude Platform Docs "Effort", "Adaptive thinking", "Thinking pricing", "Task budgets",
 *   OpenAI "Reasoning models" 안내, Google AI Studio "Thinking". 논문 네 편은 초록만 읽음(글 끝 "확인하지 못한 것").
 * 공유 숫자:
 *   - 한 공급자 문서의 시험 값: 수도 질문 생각 0~6토큰, 가격 문제 90~163토큰, 출력 505토큰 중 생각 163토큰.
 *   - 같은 문서의 과금 예: 입력 2,000·생각 3,000·답 500, 입력 4달러·출력 20달러(100만 토큰당) → 0.008 + 0.06 + 0.01 = 0.078, 생각 77퍼센트.
 *   - (가정) 하루 100만 건, 90퍼센트가 쉬운 질문, 출력 100만 토큰당 10달러. 고정 160토큰은 1,600달러, 적응형 평균 21.7토큰은 217달러.
 * 3권 에이전트 글과의 경계: 에이전트 루프 전체의 생각 예산은 그 글이 맡고, 이 글은 한 번의 호출과 한 번의 도구 왕복까지만 다룬다.
 */
export default function ThinkingTokensAndEffortArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Knob />
      <Limits />
    </div>
  );
}
