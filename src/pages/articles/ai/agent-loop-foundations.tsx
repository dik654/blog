import Opening from "./agent-loop-foundations/Opening";
import Mechanism from "./agent-loop-foundations/Mechanism";
import Exits from "./agent-loop-foundations/Exits";

/**
 * 에이전트 루프: 도구 하나를 쥔 모델을 돌려 본다 (3권 1장)
 *
 * 쇼츠형 설명(ShortExplainer)과 짧은 본문으로 쓴 글. 장면 데이터: ./agent-loop-foundations/viz/loop.shorts.ts (spec id agent-loop-first-run)
 * 근거(모두 2026-12-24 확인): Anthropic Tool use overview·Handle tool calls·Handling stop reasons 문서,
 *   "Building effective agents", OpenAI Agents SDK Running agents 문서, ReAct 논문 초록(arXiv:2210.03629).
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   요청 "실패한 테스트를 고쳐 줘", 테스트 12개 중 1개 실패(11 통과), 도구 run_tests 하나(선택 인자 filter·verbose), 편집 도구 없음.
 *   모델 호출 4번 = tool_use 3 + end_turn 1, 도구 실행 3번, messages 1 → 3 → 5 → 7개(마지막 응답 포함 8개).
 *   입력 토큰 500 → 760 → 1,230 → 1,440 (합 3,930), 출력 60·70·60·250 (합 440), 도구 결과 200·400·150.
 *   한 번 호출이면 입력 500. 최종 기록 1,440 + 250 = 1,690.
 *   턴 상한 6(가정)이면 4턴 사용·2턴 남음. 4번째도 tool_use였다면(결과 150) 입력 1,650·1,860, 6번째까지 합 7,440. 토큰 예산 20,000(가정).
 */
export default function AgentLoopFoundationsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Exits />
    </div>
  );
}
