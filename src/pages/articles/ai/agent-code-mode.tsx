import Opening from "./agent-code-mode/Opening";
import Programs from "./agent-code-mode/Programs";
import Limits from "./agent-code-mode/Limits";

/**
 * 도구가 백 개가 되면: 찾아서 싣고, 코드로 부른다 (3권 7장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 함정만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./agent-code-mode/viz/tools.shorts.ts (spec id tools-at-scale, 감사: node scripts/audit-short-explainer.mjs)
 * 근거(모두 2026-12-24 확인): Claude Platform Docs의 Tool search tool·Programmatic tool calling·Tool use with prompt caching,
 *   Anthropic Engineering의 "Introducing advanced tool use"·"Code execution with MCP"·"Writing tools for agents",
 *   OpenAI의 Tool search·Programmatic Tool Calling 가이드.
 * 2장(도구 정의 150 token)·5장·6장과 같은 사례를 쓴다: "실패한 테스트 하나를 고쳐 달라". 앞 장 숫자는 바꾸지 않는다.
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 앞 장 고정 앞부분 954 = 도구 정의 150 × 4 + 안내 354. 저장소 도구 서버 다섯 개로 60개가 늘어 64개: 150 × 64 + 354 = 9,954.
 *   - 40번 요청의 정의 몫(캐시 없음): 전부 싣기 9,954 × 40 = 398,160.
 *     찾아서 싣기: 앞부분 954 + 검색 도구 150 = 1,104 × 40 = 44,160, 찾은 3개 450을 2~40번째 39번 = 17,550, 합 61,710, 차이 336,450(약 84.5%).
 *   - 5분 수명 캐시(쓰기 1.25, 읽기 0.1): 전부 싣기 12,442.5 + 38,820.6 = 51,263.1. 찾아서 싣기 5,685.6 + 2,272.5 = 7,958.1(약 6.4배).
 *   - 128개로 늘리면 19,554 × 40 = 782,160. 3개 대신 5개를 찾으면 44,160 + 39 × 750 = 73,410.
 *   - 큰 결과: CI 기록 도구가 30일치 10,000행 × 10 token = 100,000. test_total이 실패한 실행 25개의 로그 25 × 1,200 = 30,000.
 *     직접 호출: 두 번째 요청 입력 100,000 + 출력(호출 25개를 다시 적기) 25 × 40 = 1,000 + 세 번째 요청 입력 130,000 = 231,000.
 *     프로그램: 프로그램 출력 250 + 요약 5줄 입력 150 = 400, 한 번 틀려 다시 쓰면 400 + 250 + 오류 100 = 750(231,000 ÷ 750 약 308배). 호출 26번 = 조회 1 + 로그 25.
 *   - 제공사가 제시한 값(가정 아님): 서버 다섯 개 58개 도구 약 55K token, 프로그램 호출 평균 43,588에서 27,297 token,
 *     MCP 예 150,000에서 2,000 token, 75개 도구 평가 청구 입력 약 38% 감소와 순차 호출 벤치마크 비용 약 8% 증가, 응답 형식 상세 206 대 간결 72.
 */
export default function AgentCodeModeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Programs />
      <Limits />
    </div>
  );
}
