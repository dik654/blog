import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOOP_GROWTH_SHORT } from "./viz/growth.shorts";
import { LOOP_CODE_SHORT, WHO_DECIDES_SHORT, WHO_RUNS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TABLE_WRAP = "my-6 overflow-x-auto rounded-md border";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(inside-loop) → 2(why-runtime) → 3(agent-definition, agent-step-and-horizon) → 4(request-trace). 숫자는 agent-loop-foundations.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="inside-loop" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 매번 가는 요청에는 도구 설명과 지금까지의 기록이 전부 들어 있다</h2>
        <ShortExplainer spec={LOOP_GROWTH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">모델은 호출 사이에 아무것도 기억하지 않는다. 둘째 호출이 첫째 호출을 아는 듯 보이는 것은 내 코드가 첫째 호출의 요청과 응답, 도구 결과를 같은 목록(messages)에 쌓아 두었다가 둘째 호출에 처음부터 다시 실어 보내기 때문이다.</p>
          <p className="leading-7">도구 설명(tools)도 요청마다 같이 간다. Handle tool calls 문서(2026-12-24 확인)가 도구 결과를 보낼 때 지키라고 한 것은 세 가지다. 같은 tools로 요청을 보내고, 앞의 메시지들을 그대로 두고, 응답의 content를 바꾸지 않은 채 assistant 메시지로 붙이는 것이다.</p>
          <p className="leading-7">
            첫째 호출에서 돌아온 응답과, 그에 답하는 둘째 요청의 새 메시지는 아래 모양이다. 값은 이 사례용이고 필드 이름은 문서의 것이다.
          </p>
        </div>
        <pre className={PRE}>{`// 응답 1 (stop_reason: "tool_use") — 모델이 낸 것
{ "role": "assistant",
  "content": [
    { "type": "tool_use", "id": "call_1",
      "name": "run_tests", "input": {} } ] }

// 요청 2에 붙이는 새 메시지 — 내 코드가 만든 것
{ "role": "user",
  "content": [
    { "type": "tool_result", "tool_use_id": "call_1",
      "content": "11 passed, 1 failed: test_parse_date" } ] }`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            여기서 읽을 것이 둘 있다. 모델이 낸 것은 이름(name)과 인자(input)와 식별자(id)가 든 글일 뿐이고, 결과는 그 식별자(tool_use_id)로 짝을 지어 user 메시지에 담긴다. 또 결과를 되돌리는 메시지의 역할이 user라서, 형태로는 "도구가 말했다"가 아니라 "내 쪽이 알려 줬다"가 된다. 이 짝이 맞지 않으면 문서가 설명하듯 tool_use ids가 tool_result 없이 발견되었다는 오류가 난다.
          </p>
          <p className="leading-7">
            기록이 통째로 가니 입력은 호출마다 이전 입력에 앞선 응답과 결과를 더한 만큼 커진다. 사례에서는 500, 760, 1,230, 1,440토큰(가정)이고 합이 3,930이다. 최종 기록의 길이는 1,690토큰(1,440에 마지막 응답 250)이므로, 같은 내용을 네 번 나눠 읽은 값이 합에 들어 있는 셈이다. 이렇게 반복되는 앞부분을 싸게 읽는 방법은 따로 있고, 비용의 구조는{" "}
            <Link to="/cs/ai/tool-calling-lifecycle-and-costs">도구 호출 수명주기와 비용</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="why-runtime" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 모델은 요청만 내고, 루프의 주인은 내 코드다</h2>
        <ShortExplainer spec={WHO_RUNS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">Tool use overview(2026-12-24 확인)는 도구 사용을 이렇게 요약한다. 모델이 도구를 부를지 판단해 "구조화된 호출을 돌려주면, 그 호출을 내 애플리케이션이(클라이언트 도구) 또는 Anthropic이(서버 도구) 실행한다"는 것이다.</p>
          <p className="leading-7">내가 정의한 run_tests는 앞쪽, 곧 내 쪽에서 실행되는 클라이언트 도구다. 웹 검색 같은 서버 도구는 제공사의 서버가 실행해 결과가 같은 응답에 들어오지만, 이 글은 클라이언트 도구만 쓴다.</p>
          <p className="leading-7">
            이 분리가 곧 안전 장치다. 모델이 "run_tests를 불러 달라"고 했어도 실제로 부를지는 내 코드가 정한다. 호출 전에 인자가 허용 범위인지 검사하고, 사람의 승인이 필요한 도구면 멈춰 세우고, 샌드박스 안에서만 실행하는 일이 모두 모델과 도구 사이의 이 틈에서 일어난다. 모델의 제안과 런타임의 강제를 가르는 이 논지는 승인과 격리 장에서 다시 쓰인다.
          </p>
          <p className="leading-7">
            결과를 어떻게 적어 돌려줄지도 내 책임이다. 도구가 실패했으면 실패했다고, 호출이 틀렸으면 틀렸다고 알려야 모델이 다음 요청을 고칠 수 있는데, 이 규칙은 8절에서 다룬다. 지금은 루프의 주인이 내 코드라는 한 문장만 가져가면 된다. 모델을 바꿔 끼워도 루프는 그대로이고, 루프의 규칙을 바꿔도 모델은 모른다.
          </p>
        </div>
      </section>

      <section id="agent-definition" data-teach-level="3" className="scroll-mt-20">
        <span id="agent-step-and-horizon" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">6. 다음 행동을 모델이 정하면 에이전트, 한 바퀴는 한 스텝</h2>
        <ShortExplainer spec={WHO_DECIDES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">이 사례에서 순서를 정한 것은 모델이다. 전체를 돌릴지, 하나만 자세히 볼지, 비슷한 테스트도 볼지를 매번 결과를 보고 골랐고, 이것이 에이전트의 정의다. Anthropic은 에이전트를 "모델이 스스로 과정과 도구 사용을 이끄는 시스템"으로, 워크플로를 "미리 정한 코드 경로로 모델과 도구를 엮은 시스템"으로 가른다(2026-12-24 확인).</p>
          <p className="leading-7">단계마다 모델을 부른다고 에이전트가 되지는 않는다. 기준은 다음에 무엇을 할지를 누가 정하느냐다. 사람 승인 없이 오래 도는 점을 강조해 부르는 "자율 에이전트(autonomous agent)"도 같은 정의에 자율성의 정도만 얹은 말이다.</p>
          <p className="leading-7">이 글은 호출 한 번과 도구 실행 한 번을 합친 한 바퀴(모델 호출 → 요청이 오면 실행 → 결과 붙이기)를 한 스텝으로 센다. 사례는 스텝 3개를 돌고 네 번째 호출에서 끝났으니 모델 호출은 4번, 도구 실행은 3번이다. 스텝을 무엇으로 세는지는 제품마다 다르다.</p>
          <p className="leading-7">OpenAI Agents SDK는 모델 호출 하나를 "턴"으로 세어 max_turns로 제한하므로(Running agents, 2026-12-24 확인) 이 글의 4번 호출은 곧 4턴이다. 숫자를 비교하려면 어느 쪽 기준인지부터 확인해야 한다.</p>
          <p className="leading-7">
            한 작업이 감당해야 하는 스텝 수, 시간, 예산의 범위를 이 묶음에서는 작업의 호흡(horizon)이라 부른다. 상한을 6턴(가정)으로 두면 사례는 4턴을 쓰고 2턴이 남는다. 호흡이 길어지면 앞 결과가 틀렸을 때의 오류가 뒤로 쌓이므로, 상한만 키워서는 긴 작업을 믿을 수 없고 중간 저장과 다시 확인하는 장치가 함께 있어야 한다. 그 장치는 긴 작업 장에서 다룬다.
          </p>
        </div>
      </section>

      <section id="request-trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 루프의 정체는 stop_reason을 보며 도는 반복문 하나</h2>
        <ShortExplainer spec={LOOP_CODE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">내 코드가 하는 일을 줄이면 아래 반복문이 된다. 응답을 받아 stop_reason이 tool_use이면 요청된 도구를 모두 실행하고 결과를 붙여 다시 호출하며, 다른 값이면 반복을 멈춘다. Anthropic 문서에도 같은 순서가 다섯 걸음으로 적혀 있다.</p>
          <p className="leading-7">각 도구를 실행하고, 응답 content를 assistant 메시지로, 결과를 user 메시지로 붙인 뒤 같은 tools로 다시 보내며, 다음 응답이 또 tool_use이면 이를 되풀이하는 순서다(2026-12-24 확인).</p>
        </div>
        <pre className={PRE}>{`messages = [user("실패한 테스트를 고쳐 줘")]
for turn in range(1, MAX_TURNS + 1):          # 상한은 내 코드가 정함
    resp = call_model(messages, tools=[run_tests])
    messages.append(assistant(resp.content))   # 응답을 바꾸지 않고 붙임
    if resp.stop_reason != "tool_use":
        break                                  # end_turn 등: 반복 종료
    results = [run(b) for b in resp.content if b.type == "tool_use"]
    messages.append(user(results))             # tool_result는 한 메시지에 모음`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 사례를 반복문에 넣으면 상태가 아래처럼 바뀐다. messages는 호출마다 1, 3, 5, 7개이고 마지막 응답이 붙어 8개로 끝나며, 호출 입력의 크기는 앞 절의 숫자를 따른다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[600px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">턴</th>
                <th className="p-3">보내는 messages</th>
                <th className="p-3">응답 stop_reason</th>
                <th className="p-3">반복문이 하는 일</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">1</td><td className="p-3">1개 (요청)</td><td className="p-3">tool_use</td><td className="p-3">run_tests 실행, 2개 붙임</td></tr>
              <tr className="border-b"><td className="p-3">2</td><td className="p-3">3개</td><td className="p-3">tool_use</td><td className="p-3">filter로 실행, 2개 붙임</td></tr>
              <tr className="border-b"><td className="p-3">3</td><td className="p-3">5개</td><td className="p-3">tool_use</td><td className="p-3">비슷한 이름 실행, 2개 붙임</td></tr>
              <tr><td className="p-3">4</td><td className="p-3">7개</td><td className="p-3">end_turn</td><td className="p-3">응답을 붙이고 break</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 반복문에는 숨은 가정이 둘 있다. 응답 하나에 tool_use 블록이 여럿 올 수 있으니 도구 실행은 목록으로 처리하고 결과는 한 user 메시지에 모아야 한다(병렬 호출은 2장). 또 tool_use가 아닌 값을 전부 같은 break로 끝내면 위험하다. end_turn과 max_tokens와 refusal은 내 코드가 해야 할 일이 전혀 다르기 때문이며, 이 차이가 9절의 내용이다.
          </p>
        </div>
      </section>
    </>
  );
}
