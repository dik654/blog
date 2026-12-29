import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CODE_PROGRAM_SHORT } from "./viz/program.shorts";
import { RESULT_PASSES_SHORT } from "./viz/passes.shorts";
import { CODE_COST_SHORT } from "./viz/cost.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(result-passes) → 2(code-mode-definition) → 3(code-mode-cost). 숫자는 ../agent-code-mode.tsx 머리 주석의 공유 숫자표. */
export default function Programs() {
  return (
    <>
      <section id="result-passes" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 큰 결과는 모델을 두 번 지나고 그 뒤로도 기록에 남는다</h2>
        <ShortExplainer spec={RESULT_PASSES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            CI 기록 도구를 붙인 뒤 모델이 "test_total이 최근 30일에 언제 실패했는지"를 알아내야 한다고 하자. 도구는 30일치 실행 결과 10,000행을 돌려주고, 한 행을 10 token으로 보면 결과 하나가 100,000 token이다(설명용 가정).
          </p>
          <p className="leading-7">
            모델에게 필요한 것은 test_total이 실패한 실행 25개의 로그뿐인데, 직접 호출 방식에서는 10,000행에서 그 25개를 고르는 일까지 모델 몫이다. 결과를 창에서 읽어야 고를 수 있기 때문이다.
          </p>
          <p className="leading-7">
            그래서 요청 세 번이 이렇게 흘러간다. 첫 요청에서 모델이 조회 도구를 부르면, 두 번째 요청의 입력에 100,000이 실려 모델이 그것을 읽는다. 이어 모델은 실행 25개의 로그를 부르는 호출 25개를 적는데, 25개의 인자를 모델이 다시 적는 이 일이 두 번째 통과이다.
          </p>
          <p className="leading-7">
            로그 25개가 각 1,200 token이면 30,000이 더 들어오고, 세 번째 요청의 입력에는 100,000과 30,000이 함께 실린다. 읽는 일은 한 번이어도 기록은 이후 요청마다 따라오기 때문에, 큰 결과는 작업이 끝날 때까지 창 자리를 차지한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 문제는 먼저 도구 설계로 줄인다. Anthropic의 "Writing tools for agents"는 쪽 나누기, 범위 선택, 필터링, 잘라내기를 알맞은 기본값과 함께 두라고 쓰고, Claude Code는 도구 응답을 기본 25,000 token으로 제한한다고 밝힌다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            같은 글에는 응답 형식을 고르게 하는 인자의 예도 있다. 같은 Slack 응답이 상세 형식에서는 206 token, 간결 형식에서는 72 token이었다. 이 값은 제공사가 제시한 값이고 이 글의 가정이 아니다.
          </p>
          <p className="leading-7">
            도구를 내가 고칠 수 있다면 조회 도구에 test 이름과 상태 필터를 달아 25행만 돌려주게 하는 쪽이 가장 싸다. 하지만 남이 만든 도구 서버는 고칠 수 없고, 조건이 그때그때 달라져 필터를 미리 정할 수 없는 일도 있다. 이럴 때 필터를 모델이 짜서 대신 돌리게 하는 것이 다음 절의 방법이다.
          </p>
        </div>
      </section>

      <section id="code-mode-definition" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 모델이 프로그램을 쓰면 도구 호출과 결과 거르기가 실행 환경 안에서 돈다</h2>
        <ShortExplainer spec={CODE_PROGRAM_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 방식을 programmatic tool calling, 또는 코드 모드라고 부른다. 모델은 도구를 하나씩 고르는 대신 도구 호출을 함수로 부르는 짧은 프로그램을 쓰고, 그 프로그램은 실행 환경이 돌리며, 모델이 받는 것은 최종 출력뿐이다.
          </p>
          <p className="leading-7">
            사례의 프로그램은 30일 기록을 받아 test_total이 실패한 실행 25개를 고르고, 그 로그 25개를 한꺼번에 요청한다. 이어 로그마다 실패한 단언문 줄을 뽑아 같은 메시지끼리 묶은 뒤, 다섯 줄 요약만 출력한다.
          </p>
          <p className="leading-7">
            Anthropic 문서의 설명은 이렇다. 도구 정의에 allowed_callers를 두면 그 도구를 코드 실행 안에서 부를 수 있고, 모델은 Python으로 도구를 비동기 함수처럼 부른다. 프로그램이 도구를 부르면 실행이 멈추고 API가 tool_use 블록을 돌려주며, 내 앱이 결과를 보내면 실행이 이어진다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            핵심은 그 사이의 결과가 모델의 창에 들어가지 않는다는 점이다. 문서에는 프로그램이 부른 도구의 결과가 컨텍스트에 더해지지 않고 최종 코드 출력만 들어가며, 토큰 계산에서도 최종 실행 결과와 모델 응답만 센다고 나와 있다. 도구 실행은 여전히 내 앱이 하고, 프로그램은 제공사의 샌드박스 컨테이너에서 돈다.
          </p>
          <p className="leading-7">
            OpenAI의 programmatic tool calling은 같은 생각을 JavaScript로 구현했다. Responses API에서는 programmatic_tool_calling 도구를 켜고 도구마다 allowed_callers에 "programmatic"을 준다. 프로그램은 매번 새로운 격리 런타임에서 돌고, 모델은 program_output 항목으로 최종 결과를 받는다(2026-12-24 확인).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">비교</th>
                <th className="py-2 pr-3">Anthropic</th>
                <th className="py-2">OpenAI</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">프로그램 언어</td>
                <td className="py-2 pr-3">Python (코드 실행 도구)</td>
                <td className="py-2">JavaScript</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">허용 표시</td>
                <td className="py-2 pr-3">allowed_callers에 코드 실행 지정</td>
                <td className="py-2">allowed_callers에 programmatic 지정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">프로그램이 도는 곳</td>
                <td className="py-2 pr-3">제공사의 샌드박스 컨테이너</td>
                <td className="py-2">제공사의 격리된 런타임(네트워크·파일 없음)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">도구가 실행되는 곳</td>
                <td className="py-2 pr-3">내 앱(결과를 돌려줌)</td>
                <td className="py-2">원래 도구가 도는 곳 그대로</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">모델이 받는 것</td>
                <td className="py-2 pr-3">코드의 최종 출력</td>
                <td className="py-2">program_output의 최종 결과</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic의 "Code execution with MCP" 글은 이 패턴을 MCP에 적용하면서 같은 두 문제에 이름을 붙인다. 도구 정의가 창을 채우고, 중간 결과가 토큰을 더 쓴다는 것이다. 글의 예에서는 1만 행 스프레드시트를 코드로 걸러 모델이 1만 행 대신 5행만 보게 한다.
          </p>
          <p className="leading-7">
            같은 글은 이 방식이 공짜가 아니라고도 짚는다. 에이전트가 쓴 코드를 돌리려면 알맞은 샌드박스, 자원 한도, 감시가 필요한데, 이런 운영 부담과 보안 고려는 직접 호출에 없던 것이므로 이득과 견줘 판단하라는 것이다.
          </p>
          <p className="leading-7">
            두 방법은 서로 독립이어서, 정의 문제는 찾아 싣기가 맡고 결과 문제는 프로그램이 맡는다. 같이 쓸 때는 OpenAI 문서의 말대로 이미 돌고 있는 프로그램이 도구 검색을 할 수 없으니, deferred 도구는 프로그램이 시작하기 전에 모델이 먼저 불러와야 한다.
          </p>
        </div>
      </section>

      <section id="code-mode-cost" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 같은 일의 모델 통과는 231,000 token에서 400으로 줄지만, 틀리면 다시 쓴다</h2>
        <ShortExplainer spec={CODE_COST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사례의 두 길을 모델 경계를 지나는 token만으로 비교해 보자. 앞 절의 가정(조회 결과 100,000, 로그 25개 × 1,200, 호출 25개를 적는 출력 25 × 40)을 그대로 쓰고, 프로그램 길이 250과 요약 150 token은 새 가정이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 직접 호출 대 프로그램"
          question="test_total의 30일 실패 기록을 모으는 일에서 모델 경계를 지나는 token은 두 길에서 각각 얼마일까?"
          scope="이 작업이 더하는 입력과 출력만 센다. 두 길에 똑같은 앞부분 954·검색 몫·최종 답은 뺀다. 코드 실행의 요금, 컨테이너 시작 시간, 도구 실행 시간은 포함하지 않는다."
          steps={[
            {
              label: "직접: 조회 결과가 읽히는 입력",
              expression: "10,000행 × 10",
              result: "100,000",
              reason: "두 번째 요청의 입력에 조회 결과 전체가 실린다.",
            },
            {
              label: "직접: 호출 25개를 다시 적는 출력",
              expression: "25 × 40",
              result: "1,000",
              reason: "모델이 고른 실행 25개의 인자를 호출마다 다시 적는다.",
            },
            {
              label: "직접: 세 번째 요청의 입력",
              expression: "100,000 + 25 × 1,200 = 100,000 + 30,000",
              result: "130,000",
              reason: "조회 결과는 기록에 남아 있는 데다 로그 25개가 더해진다.",
            },
            {
              label: "직접 합계",
              expression: "100,000 + 130,000 + 1,000",
              result: "231,000",
              reason: "같은 100,000이 두 요청의 입력으로 두 번 계산된다.",
            },
            {
              label: "프로그램 합계",
              expression: "프로그램 출력 250 + 요약 5줄 입력 150",
              result: "400",
              reason: "조회 결과와 로그는 실행 환경 안에만 있고, 두 번째 요청의 입력으로 가는 것은 요약뿐이다.",
            },
            {
              label: "프로그램이 한 번 틀린 경우",
              expression: "400 + 다시 쓴 프로그램 250 + 오류 메시지 100 = 750, 231,000 ÷ 750",
              result: "약 308배",
              reason: "단언문 정규식이 틀려 한 번 고치는 경우이며, 다시 쓰기와 오류 100은 새 가정이다.",
            },
          ]}
          conclusion="이 사례에서 모델 경계를 지나는 token은 231,000에서 400(재시도 한 번이면 750)으로 줄고, 줄이는 힘은 걸러진 데이터의 크기에서 나온다."
          caveats={[
            "결과가 25행뿐인 작은 조회였다면 직접 호출의 결과 몫이 250이라 프로그램 250보다 나을 것이 없다.",
            "프로그램은 오류가 나도 모델이 읽을 수 있는 짧은 메시지만 돌려줘야 한다. 실행 요금과 지연은 이 장부에 넣지 않았다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            제공사가 제시한 값은 8% 증가부터 98.7% 감소까지 폭이 넓다. 모두 제공사 문서나 글의 내부 평가이며, 요점은 일의 모양이 다르면 방향까지 달라진다는 것이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">출처</th>
                <th className="py-2 pr-3">상황</th>
                <th className="py-2">제시한 값</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic 문서</td>
                <td className="py-2 pr-3">도구 75개 프로젝트 관리 에이전트 평가</td>
                <td className="py-2">청구 입력 token 약 38% 감소, 정확도 변화 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic 문서</td>
                <td className="py-2 pr-3">턴마다 순차 호출 한두 번인 벤치마크</td>
                <td className="py-2">점수 변화 없고 비용 약 8% 증가</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic 글</td>
                <td className="py-2 pr-3">복잡한 조사 작업 평균</td>
                <td className="py-2">43,588에서 27,297 token(37% 감소)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic 글</td>
                <td className="py-2 pr-3">MCP 도구 호출을 코드로 바꾼 예</td>
                <td className="py-2">150,000에서 2,000 token(98.7%)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 눈여겨볼 곳은 두 번째 행이다. 호출이 한두 번뿐이고 모델이 매 결과를 보고 판단해야 하는 일은 프로그램이 모델 왕복을 건너뛸 수 없어 이득이 없고, 컨테이너와 프로그램 쓰기의 고정 비용만 더 든다. 문서도 순차 단일 호출 흐름과 작은 응답을 약한 적합으로 꼽는다.
          </p>
          <p className="leading-7">
            잘 맞는 일은 반대 모양으로, 항목 수십 개를 같은 방식으로 조회하는 일, 큰 결과를 거르고 합치는 일, 조사처럼 조회와 걸러내기를 되풀이하는 일이 그렇다. 확신이 서지 않으면 문서의 권고대로 allowed_callers를 켠 쪽과 끈 쪽의 청구 입력 token을 대표 트래픽에서 직접 재 보면 된다.
          </p>
          <p className="leading-7">
            token이 줄어든 만큼 새로 생긴 책임도 있다. 모델이 쓴 코드가 돌고 그 코드가 도구를 부르기 때문이며, 프로그램이 안전하게 도는 조건은 다음 절에서 본다. 같은 일을 <Link to="/cs/ai/code-mode-runtime-contracts">실행 계약</Link> 쪽에서는 부분 실패와 결과 공개 범위로 따로 푼다.
          </p>
        </div>
      </section>
    </>
  );
}
