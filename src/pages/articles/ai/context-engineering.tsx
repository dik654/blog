import Opening from "./context-engineering/Opening";
import Trimming from "./context-engineering/Trimming";
import Choosing from "./context-engineering/Choosing";

/**
 * 긴 작업에서 창이 차오른다: 지우기·압축·식별자·큰 창 (3권 5장)
 *
 * 쇼츠형 설명(ShortExplainer)과 짧은 본문으로 쓴 글. 장면 데이터: ./context-engineering/viz/context.shorts.ts (spec id context-fills-up)
 * 근거(모두 2026-12-24 확인): Claude Platform Docs의 Context windows·Context editing·Compaction(개요, on demand),
 *   Anthropic Engineering의 "Effective context engineering for AI agents"·"Effective harnesses for long-running agents"·
 *   "Harness design for long-running application development"·"Scaling Managed Agents".
 * 6장(agent-prompt-cache-and-cost)이 같은 숫자를 쓴다. 바꾸지 말 것. 아래는 모두 설명용 가정이고 실측이 아니다.
 * 공유 숫자표:
 *   - 사례: 1·2장과 같은 "실패한 테스트 하나를 고쳐 달라"가 40턴으로 길어진 작업. 도구 4개(read_file, edit_file, run_tests, search_code).
 *   - 고정 앞부분(시스템 지시 + 도구 정의 넷) 954 token(2장: 150×4=600에 안내 354).
 *   - 턴마다 쌓이는 양 1,500 token = 모델 출력 300(도구 호출 포함) + 도구 결과 1,200.
 *   - 40턴을 마친 뒤 다음 요청의 입력: 954 + 40×1,500 = 60,954 (모델 출력 12,000, 도구 결과 48,000, 도구 결과의 몫 78.7%).
 *   - k번째 요청의 입력은 954 + (k-1)×1,500: 1번째 954, 40번째 59,454, 40번 합 1,208,160(캐시 없음).
 *   - 지우기: 최근 3개 유지(문서 기본), 37개를 20 token 자리표시로 → 60,954 - 37×1,200 + 37×20 = 17,294.
 *     문서 기본 발동선 100,000은 68번째 요청(954 + 67×1,500 = 101,454)에서 처음 넘는다. 최근 5개 유지면 19,654.
 *   - 요약(압축): 요약 3,000 → 새 창 954 + 3,000 = 3,954. 최근 3턴(4,500)을 원문으로 두면 8,454.
 *   - 식별자: 파일 12개, 도구 결과 파일 하나 1,200, 식별자 하나 10 → 전문 12×1,200 = 14,400, 식별자만 12×10 = 120, 둘만 읽으면 120 + 2×1,200 = 2,520.
 *   - 맡기기: 탐색 10턴 = 15,000 token을 하위 창에 두고 요약 1,500만 돌려받음(문서 인용: 대개 1,000~2,000).
 *   - 1M 창이 넘치는 턴: 954 + 666×1,500 = 999,954 → 667번째 턴.
 */
export default function ContextEngineeringArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Trimming />
      <Choosing />
    </div>
  );
}
