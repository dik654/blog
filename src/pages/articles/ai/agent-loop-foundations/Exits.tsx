import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXIT_STATE_SHORT, OBSERVATION_SHORT, STOP_REASON_SHORT, WORKFLOW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TABLE_WRAP = "my-6 overflow-x-auto rounded-md border";

/** 본문 대응: 5(transition) → 6(stop-reasons) → 7(exit-states, workflow-next) → review(prediction-questions). 숫자는 agent-loop-foundations.tsx 머리 주석의 공유 숫자. */
export default function Exits() {
  return (
    <>
      <section id="transition" data-teach-level="5" className="scroll-mt-20">
        <span id="observation-contract" className="scroll-mt-20" />
        <span id="react-and-tool-augmented-llm" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">8. 결과가 다음 판단의 입력이라서 실패와 빈 결과를 다르게 적어야 한다</h2>
        <ShortExplainer spec={OBSERVATION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델이 다음 요청을 고르는 근거는 내 코드가 돌려준 tool_result, 곧 관찰(observation)뿐이다. 현재 기록을 보고 다음 행동의 후보 중 하나를 내는 모델의 이 역할을 이 글에서는 정책(policy)이라 부른다. 기록이 같으면 비슷한 요청이 나오고, 기록이 달라지면 요청도 달라진다. 사례의 첫 결과가 "1 failed"가 아니라 "0 tests ran"이었다면 모델은 테스트가 왜 실행되지 않았는지부터 찾았을 것이다.
          </p>
          <p className="leading-7">그래서 결과에는 "빈 성공"과 "실패"를 구분해 담아야 한다. 문서는 도구가 실패했거나 호출이 잘못되었을 때 tool_result의 is_error를 true로 두고, 내용에 무엇이 틀렸는지와 다음에 시도할 것을 적으라고 안내한다.</p>
          <p className="leading-7">"failed" 한 단어보다 "필터와 일치하는 테스트가 없음. 이름 일부를 줄여서 다시 요청"처럼 쓰는 편이 모델이 고쳐 부르기 쉽다는 뜻이다. 모델이 같은 도구를 계속 다시 부를 수도 있어서 재시도 횟수는 내 루프가 제한해야 한다(Handle tool calls, 2026-12-24 확인).</p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[620px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">상황</th>
                <th className="p-3">tool_result에 적을 것</th>
                <th className="p-3">모델의 다음 행동</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">테스트가 모두 통과</td><td className="p-3">"12 passed" (is_error 없음)</td><td className="p-3">끝내거나 다른 확인</td></tr>
              <tr className="border-b"><td className="p-3">필터와 맞는 테스트 없음</td><td className="p-3">"0 tests matched" (빈 결과, 오류 아님)</td><td className="p-3">필터를 바꿔 다시 요청</td></tr>
              <tr className="border-b"><td className="p-3">인자가 틀림</td><td className="p-3">is_error: true, 틀린 필드와 고칠 방법</td><td className="p-3">인자를 고쳐 다시 요청</td></tr>
              <tr><td className="p-3">실행 시간 초과</td><td className="p-3">is_error: true, "시간 초과, 결과를 모름"</td><td className="p-3">범위를 줄여 다시, 또는 포기 보고</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            함정은 시간 초과를 "0건 실행"으로 적는 일이다. 실행하지 못한 것과 실행했는데 비어 있는 것은 다음에 할 행동이 정반대다. 결과의 형식이 맞는다고 값이 사실이라는 보장까지 생기지는 않는다는 점도 기억해 두자. 결과 안에 웹 페이지나 외부 입력이 섞이면 그 속의 문장이 지시처럼 읽힐 수 있어, 문서도 그런 내용을 신뢰하지 말고 tool_result 안에만 두라고 경고한다. 이 문제는 읽은 글이 명령이 될 때 장에서 다룬다.
          </p>
          <p className="leading-7">
            기록을 보고 행동하고, 결과를 보고 다시 판단하는 이 되풀이에는 이름이 있다. 도구를 부를 수 있는 모델을 도구 보강 LLM(tool-augmented LLM)이라 하고, 그 위에서 이유를 적는 추론과 실제 행동을 번갈아 만드는 패턴을 ReAct라 한다. 논문은 질의응답과 사실 검증, 상호작용 과제에서 이 방식을 평가했다.
          </p>
        </div>
        <div id="paper-react" className="mt-8 scroll-mt-20">
          <CitationBlock source="ReAct, abstract, arXiv:2210.03629" citeKey={1} href="https://arxiv.org/abs/2210.03629">
            <q>explore the use of LLMs to generate both reasoning traces and task-specific actions in an interleaved manner</q>
          </CitationBlock>
          <div className={PROSE}>
            <p className="leading-7">
              초록(2026-12-24 확인)에 나온 평가 대상은 HotpotQA, Fever, ALFWorld, WebShop이다. 이 논문의 과제 성능을 운영 환경의 권한 검사나 중복 실행 방지가 보장된다는 말로 넓혀 읽으면 안 된다. 이 글의 루프는 ReAct의 상호작용 구조만 빌리고 그 결과 수치는 근거로 삼지 않는다.
            </p>
          </div>
        </div>
      </section>

      <section id="stop-reasons" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 멈춘 이유마다 내 코드가 할 일이 다르다</h2>
        <ShortExplainer spec={STOP_REASON_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            응답의 stop_reason은 모델이 왜 멈췄는지를 알려 주며, 루프는 이 값을 보고 갈라진다. 아래는 Handling stop reasons 문서(2026-12-24 확인)의 표를 이 글의 사례에 맞게 줄인 것이다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[640px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">stop_reason</th>
                <th className="p-3">뜻</th>
                <th className="p-3">내 루프가 할 일</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">tool_use</td><td className="p-3">도구 실행을 요청함</td><td className="p-3">도구를 실행하고 결과를 붙여 다시 호출</td></tr>
              <tr className="border-b"><td className="p-3">end_turn</td><td className="p-3">자연스럽게 답을 마침</td><td className="p-3">답을 쓰고 반복 종료(검증은 별도)</td></tr>
              <tr className="border-b"><td className="p-3">max_tokens</td><td className="p-3">출력 한도에 닿음</td><td className="p-3">한도를 올리거나 이어서 받음</td></tr>
              <tr className="border-b"><td className="p-3">refusal</td><td className="p-3">응답을 거절함</td><td className="p-3">stop_details를 읽고 대체 모델로 재시도</td></tr>
              <tr className="border-b"><td className="p-3">pause_turn</td><td className="p-3">서버 도구 루프가 반복 한도에서 멈춤(기본 10번)</td><td className="p-3">응답 content를 그대로 붙여 다시 보냄, user 메시지는 추가하지 않음</td></tr>
              <tr><td className="p-3">model_context_window_exceeded</td><td className="p-3">응답이 창을 채움</td><td className="p-3">잘린 응답으로 취급</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표에서 직접 겪을 것은 대부분 앞의 둘이고, 사례도 tool_use가 세 번, end_turn이 한 번이었다. 문제가 되는 것은 모델이 요청을 쓰다가 도중에 잘리는 max_tokens다. 문서 표에는 "한도를 올리거나 이어서 받으라"고만 적혀 있어서, 잘린 tool_use를 그대로 실행하지 말고 한도를 올려 다시 받는 쪽이 안전하다는 것은 이 글의 판단이다. 인자가 중간에 끊겼을 수 있기 때문이다.
          </p>
          <p className="leading-7">refusal은 오류가 아니라 정상적인 HTTP 200 응답으로 온다. 응답이 왔다고 내용이 있을 것이라 가정하면 안 되는 까닭이다. pause_turn은 제공사 서버가 도구 루프를 돌릴 때만 생기고, 내가 실행하는 클라이언트 도구를 부르려고 멈췄다면 pause_turn이 아니라 tool_use다.</p>
          <p className="leading-7">서버 도구를 쓰는 루프라면 이 값을 처리하는 분기를 꼭 넣어야 한다. 문서도 "서버 도구를 쓰는 모든 에이전트 루프에서 pause_turn을 처리하라"고 적고 있다.</p>
          <p className="leading-7">OpenAI Agents SDK의 루프도 비슷한 순서로 문서에 나와 있다. 실행기는 현재 에이전트의 모델을 부르고 응답을 보고 다음 일을 정한다. 최종 답이면 출력 가드레일을 확인한 뒤 결과를 돌려주고, 에이전트 넘김(handoff)이면 받는 에이전트로 바꿔 그 모델을 부른다. 도구 호출이면 도구를 실행하거나 승인을 기다린 다음 기본적으로 결과를 모델에 돌려준다(Running agents, 2026-12-24 확인).</p>
          <p className="leading-7">제공사마다 값의 이름은 달라도 "도구 요청이면 실행해 되돌리고, 아니면 끝낸다"는 구조는 같다.</p>
        </div>
      </section>

      <section id="exit-states" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 루프는 스스로 멈추지 않는다: 상한과 예산은 내 코드 몫</h2>
        <ShortExplainer spec={EXIT_STATE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            end_turn은 모델이 말을 마쳤다는 뜻이지 일이 끝났다는 뜻이 아니다. 사례의 네 번째 응답은 "형식의 월과 일 순서를 바꾸면 된다"는 제안이었고 파일은 그대로이며, 테스트를 다시 돌려 통과를 확인하지도 않았다. 이 종료를 "완료"라 부르려면 내 코드가 따로 검증해야 하므로, 종료 상태를 end_turn 하나로 두지 않고 갈라 둔다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[640px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">종료 상태</th>
                <th className="p-3">언제</th>
                <th className="p-3">사례에서</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">답함(end_turn)</td><td className="p-3">도구 호출 없는 응답</td><td className="p-3">4번째 호출, 제안 글</td></tr>
              <tr className="border-b"><td className="p-3">확인됨</td><td className="p-3">내 검증(테스트 재실행)이 통과</td><td className="p-3">이 사례는 편집 도구가 없어 해당 없음</td></tr>
              <tr className="border-b"><td className="p-3">턴 상한</td><td className="p-3">호출 횟수가 MAX_TURNS에 닿음</td><td className="p-3">상한 6이면 2턴이 남아 있었음</td></tr>
              <tr className="border-b"><td className="p-3">예산 초과</td><td className="p-3">토큰·시간·비용 합이 한도를 넘음</td><td className="p-3">입력 합 3,930, 예산 20,000(가정)이면 여유</td></tr>
              <tr className="border-b"><td className="p-3">거절</td><td className="p-3">refusal</td><td className="p-3">발생하지 않음</td></tr>
              <tr><td className="p-3">일시 정지</td><td className="p-3">서버 도구 반복 한도, 사람 승인 대기</td><td className="p-3">발생하지 않음</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">상한이 왜 필요한지는 사례를 조금 바꿔 보면 보인다. 넷째 응답이 end_turn이 아니라 또 run_tests 요청이었다고 하자(가정). 결과가 150토큰이면 다섯째 호출의 입력은 1,650, 여섯째는 1,860토큰이고, 여섯 번째까지의 입력 합은 7,440토큰이다.</p>
          <p className="leading-7">여기서 끊으면 손실이 작지만, 상한이 없으면 같은 요청이 되풀이될수록 기록이 길어져 호출이 점점 비싸진다. Building effective agents(2026-12-24 확인)도 최대 반복 횟수 같은 종료 조건을 두는 것이 흔하다고 적으면서, 자율성은 비용 증가와 오류 누적을 부른다고 경고한다.</p>
          <p className="leading-7">OpenAI Agents SDK에는 이 상한이 기본으로 들어 있다. 다음 턴이 max_turns를 넘으면 MaxTurnsExceeded 오류가 나고, max_turns=None으로 끌 수도 있다(Running agents, 2026-12-24 확인).</p>
          <p className="leading-7">상한에 닿았을 때를 위해 미리 정할 것이 둘 있다. 닿았다는 사실을 완료와 구분해 사용자에게 알리는 일, 그리고 그때까지의 증거(마지막 결과, 바뀐 파일, 남은 문제)를 남기는 일이다. 같은 요청이 세 번 되풀이되는지 감지하는 규칙은 상한과 별개로 넣을 수 있고, 어느 쪽이든 끊는 주체는 모델이 아니라 내 코드다.</p>
        </div>
      </section>

      <section id="workflow-next" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 경로가 정해진 일이면 루프 대신 워크플로</h2>
        <ShortExplainer spec={WORKFLOW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 사례를 매번 "테스트 실행 → 실패하면 오류 읽기 → 고치기 → 다시 실행"으로 처리한다면 모델이 순서를 고를 이유가 없다. 순서를 코드에 적고 각 칸에서만 모델을 부르면 호출 횟수가 정해지고, 상한과 예산 걱정이 줄고, 어디서 틀렸는지 찾기도 쉽다. Anthropic은 "가능한 가장 단순한 해법을 찾고 필요할 때만 복잡도를 올리라"고 권하며, 에이전트를 아예 만들지 않는 것이 답일 수 있다고까지 적는다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            에이전트가 값을 하는 때는 다음에 무엇을 읽을지 결과를 보기 전에는 알 수 없는 일이다. 오류가 어느 파일에서 났고 거기서 무엇을 더 열어야 하는지가 매번 달라지는 경우가 그렇다. 이 구분의 기준과 다섯 종류의 워크플로 형태는{" "}
            <Link to="/cs/ai/agent-control-boundaries">워크플로·루프·checkpoint 경계</Link> 글이 이어받는다. 이 글의 도구 하나는 다음 장에서 읽기, 편집, 검색 도구가 더해져 넷으로 늘어난다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 확인하지 못한 것"
          preview="제공사 문서 세 곳과 ReAct 초록만 열어 확인했고, 그 밖의 제품 동작은 다루지 않았다."
        >
          <div className={PROSE}>
            <p className="leading-7">열어 본 것은 Anthropic의 도구 사용 개요, 도구 호출 처리, 멈춤 이유 문서와 "Building effective agents" 글이다. 여기에 OpenAI Agents SDK의 실행 문서와 ReAct 논문 초록을 더했고, 모두 2026-12-24에 열었다.</p>
            <p className="leading-7">멈춤 이유 문서는 길어서 앞부분의 표와 pause_turn 절만 읽었고, 나머지 값(server_timeout, schema_enforcement_failed 등)은 풀지 않았다. 다른 제공사의 루프와 상한 기본값, 도구 호출 수 제한은 열어 보지 못해 쓰지 않았다.</p>
            <p className="leading-7">
              토큰 수, 턴 상한 6, 예산 20,000은 설명을 위한 가정이지 실측이 아니다. 모델 이름과 가격은 일부러 쓰지 않았다. 문서의 모델 표기와 단가가 자주 바뀌는 데다 글의 논지와도 상관이 없기 때문이다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            사례에서 둘째 호출의 결과(400토큰)가 더 길어 600토큰이었다면, 셋째와 넷째 호출의 입력은 각각 얼마일까? 입력 합은 얼마가 될까? (답: 3절, 4절)
          </p>
          <p className="leading-7">
            run_tests가 시간 초과로 끝났는데 결과에 "0 tests ran"이라고만 적어 돌려주면 모델은 무엇을 오해할까? 어떻게 적어야 할까? (답: 8절)
          </p>
          <p className="leading-7">
            넷째 응답의 stop_reason이 end_turn이 아니라 max_tokens였고 끝이 잘린 tool_use였다면 루프는 어떻게 해야 할까? 상한이 6일 때 이 일이 되풀이되면 어디서 끝날까? (답: 9절, 10절)
          </p>
        </div>
      </section>
    </>
  );
}
