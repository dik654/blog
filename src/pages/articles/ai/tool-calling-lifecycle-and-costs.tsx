import { CodeSidebar, useCodeSidebar } from "@/components/code";
import Opening from "./tool-calling-lifecycle-and-costs/Opening";
import Execution from "./tool-calling-lifecycle-and-costs/Execution";
import Recovery from "./tool-calling-lifecycle-and-costs/Recovery";
import Limits from "./tool-calling-lifecycle-and-costs/Limits";
import { codeRefs, fileTrees } from "./tool-calling-lifecycle-and-costs/codeRefs";

/**
 * 도구 정의와 호출의 계약: 스키마, 병렬 호출, 오류 결과, 입력 비용
 *
 * 쇼츠형 설명(ShortExplainer)을 절마다 먼저 보이고, 문단은 이유와 함정만 쓴다. 코드는 본문에 나열하지 않고 CodeSidebar로 연다.
 * 장면 데이터: ./tool-calling-lifecycle-and-costs/viz/{contract,catch,sections}.shorts.ts (감사: node scripts/audit-short-explainer.mjs)
 * 근거: Claude Platform Docs(Tool use overview, Define tools, Handle tool calls, Parallel tool use, Strict tool use),
 *       Anthropic Engineering "Writing tools for agents", OpenAI Function calling guide. 모두 2026-12-24에 열어 확인.
 * 1장(agent-loop-foundations)과의 경계: 1장은 도구 하나(run_tests)로 모델을 4번 불러 실패 테스트(test_parse_date)의 수정 방법을 글로 제안하고, 파일은 고치지 않는다.
 *   이 글은 별도의 가정 사례(test_total)를 도구 넷(read_file, edit_file, run_tests, search_code)으로 고치며 호출 형식과 오류 처리를 다룬다.
 * 공유 숫자(가정 사례, 실측 아님):
 *   - 도구 4개, 실패 테스트 1건(test_total), 모델 응답(=요청) 6번:
 *     ① run_tests → ② read_file 둘(병렬) → ③ edit_file path "cart.py"(오류 결과) → ④ edit_file path "src/cart.py" → ⑤ run_tests(통과) → ⑥ 최종 답.
 *   - 틀린 호출 3가지: 인자 누락(edit_file에 new_text 없음) / 엉뚱한 도구(읽을 자리에 search_code) / 틀린 값(path "cart.py").
 *   - 읽기 80ms(가정) 둘: 순차 160ms, 병렬 80ms (모델 처리·전송 시간 제외).
 *   - 도구 정의 150 token(가정) × 4 = 600, 도구 사용 안내 354(공식 표의 한 모델 값) → 요청당 954, 6번 5,724.
 *     설명을 도구마다 40 token 늘리면 요청당 1,114, 6번 6,684, 늘어난 합 960 token.
 *   - 재시도 4회, 0.5초에서 두 배, 상한 2초 → 0.5·1·2·2초, 합 5.5초(가정).
 *   - 제공사가 제시한 값: 응답 형식 선택으로 상세 206 token 대 간결 72 token(Writing tools for agents).
 */
export default function ToolCallingLifecycleAndCostsArticle() {
  const sidebar = useCodeSidebar();
  const open = (key: keyof typeof codeRefs) => sidebar.open(key, codeRefs[key]);
  return (
    <div className="space-y-16">
      <Opening onOpenCode={open} />
      <Execution onOpenCode={open} />
      <Recovery />
      <Limits />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={fileTrees}
      />
    </div>
  );
}
