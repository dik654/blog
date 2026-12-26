import Opening from "./agent-prompt-cache-and-cost/Opening";
import Mechanism from "./agent-prompt-cache-and-cost/Mechanism";
import Breaking from "./agent-prompt-cache-and-cost/Breaking";
import Limits from "./agent-prompt-cache-and-cost/Limits";

/**
 * 같은 앞부분을 다시 내지 않는다: 프롬프트 캐시와 비용
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./agent-prompt-cache-and-cost/viz/cache.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: Claude Platform Docs(Prompt caching, Advisor tool, Effort), OpenAI Prompt caching guide, MCP 2026-07-28 changelog,
 *       Anthropic Engineering "How we built our multi-agent research system". 모두 2026-12-24에 열어 확인.
 * 5장(context-engineering)과 같은 사례를 쓴다: "실패한 테스트 하나를 고쳐 달라"가 40턴으로 길어졌다(값을 바꾸지 않는다).
 * 공유 숫자(가정 사례, 실측 아님):
 *   - 고정 앞부분(시스템 지시 + 도구 4개 정의) 954 token, 턴마다 쌓이는 양 1,500(모델 출력 300 + 도구 결과 1,200).
 *   - n번째 요청의 입력 = 954 + 1,500n. 40번째 = 60,954. 40번 합 = 38,160 + 1,230,000 = 1,268,160. 출력 합 12,000, 비율 약 106.
 *   - 5분 수명(쓰기 1.25, 읽기 0.1): 3,067.5 + 120,720.6 + 73,125 = 196,913.1 (약 15.5%). 쓴 양 60,954 + 읽은 양 1,207,206 = 1,268,160.
 *   - 1시간 수명(쓰기 2): 4,908 + 117,000 + 120,720.6 = 242,628.6 (약 19.1%). 매 턴 만료(5분 수명, 쓰기만): 1.25 × 1,268,160 = 1,585,200.
 *   - 지시에 시각을 넣어 매 턴 지시 이후가 깨짐(도구 정의 600에 표시, 최소 길이 600 이하 모델): 3,067.5 + 2,340 + 1,552,882.5 = 1,558,290 (약 23% 비쌈).
 *   - 손익분기: 5분 수명 읽기 1번, 1시간 수명 읽기 2번(앞부분 P 기준 1.25+0.1r < 1+r, 2+0.1r < 1+r).
 *   - 21번째 요청 입력 32,454: 적중 4,970.4(30,954×0.1 + 1,500×1.25), 만료·도구 변경 40,567.5(32,454×1.25), 차이 35,597.1. 합계 232,510.2.
 *   - 31번째 요청에서 45,000을 요약 5,000(가정)으로 압축: 6,470.4 대 8,220.4(추가 1,750), 이후 요청마다 4,000 절감.
 * 확인한 배수·수명(2026-12-24): Anthropic 쓰기 1.25(5분)·2(1시간), 읽기 0.1(일부 모델 0.05·0.025), 표시 최대 4, 최소 길이 512~4,096.
 *   OpenAI 기본 켜짐, 최신 세대 최소 1,024 token, 수명 ttl 기본 최소 30분·12시간 선택.
 */
export default function AgentPromptCacheAndCostArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Breaking />
      <Limits />
    </div>
  );
}
