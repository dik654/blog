import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOOP_SHORT } from "./viz/loop.shorts";
import { FOUR_CALLS_SHORT, ONCE_VS_LOOP_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TABLE_WRAP = "my-6 overflow-x-auto rounded-md border";

/** 본문 대응: S(overview, 1분 요약) → B(black-box, 한 번 호출과의 차이) → 0(small-case, 네 번의 응답). 숫자는 agent-loop-foundations.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 테스트 하나를 고쳐 달라는 요청이 네 번의 모델 호출이 된다</h2>
        <ShortExplainer spec={LOOP_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            저장소의 테스트 12개 중 하나가 실패한다. 여기에 "실패한 테스트를 고쳐 줘"라는 요청을 보내면서 테스트를 돌리는 도구 하나(run_tests)만 쥐여 주면, 모델은 곧바로 답을 쓰지 않는다. 테스트부터 돌려 달라고 요청하고, 결과를 받아 범위를 좁혀 다시 요청하다가, 네 번째 호출에서야 글로 답한다. 위 그림은 이 첫 실행을 1분 안에 보여 준다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 요청 한 건은 에이전트 묶음 전체에서 함께 쓰는 사례다. 뒤 장에서 같은 요청에 도구, 창, 권한, 시간이 하나씩 더해지니, 여기서 흐름을 기억해 두면 무엇이 달라졌는지 바로 읽힌다. 다만 같은 것은 요청의 말이고 저장소와 수치는 장마다 따로 가정할 수 있어서, 2장에서 실패하는 테스트는 test_parse_date가 아니라 test_total이다. 토큰 수와 턴 상한은 모두 설명용 가정이고, 따로 표시한 곳 말고는 실측값이 없다.
          </p>
          <p className="leading-7">
            그림의 여섯 장면은 이 글의 순서이기도 하다. 호출마다 기록이 통째로 다시 간다는 점(4절), 모델은 요청만 내고 루프를 쥔 것은 내 코드라는 점(5절과 7절), 끝나는 이유가 여럿이라는 점(9~10절)을 차례로 푼다. 처음부터 경로가 정해진 일에는 루프가 필요 없다는 이야기(11절)가 마지막이다. 토큰이 어떻게 계산되는지는{" "}
            <Link to="/cs/ai/llm-token-big-picture">토큰 하나가 나오기까지</Link>에서, 도구 호출의 비용 구조는{" "}
            <Link to="/cs/ai/tool-calling-lifecycle-and-costs">도구 호출 수명주기</Link> 글에서 따로 다룬다.
          </p>
        </div>
        <ContentBoundary article="agent-loop-foundations" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 모델 호출 한 번과 에이전트는 무엇이 다른가</h2>
        <ShortExplainer spec={ONCE_VS_LOOP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 요청을 도구 없이 한 번만 보내면 모델은 "테스트 코드와 날짜 처리 함수를 확인해 보세요" 같은 일반론을 돌려주고 끝난다. 실제 테스트 결과를 본 적이 없어 어디가 틀렸는지 모르고, 그 말이 맞는지 확인할 방법도 없다. 도구를 하나 붙이면 모델이 "먼저 테스트를 돌려 보겠다"고 요청할 수 있고, 그 결과가 다음 답의 근거가 된다.
          </p>
          <p className="leading-7">
            에이전트와 한 번의 호출을 가르는 것은 모델이 얼마나 똑똑한가가 아니라 구조다. 한 번의 호출은 요청 하나에 응답 하나로 끝나지만, 에이전트는 응답이 "도구를 불러 달라"인 동안 내 코드가 그 일을 하고 결과를 붙여 다시 호출하기를 되풀이한다. 되풀이이니 몇 번 돌지 미리 알 수 없고, 호출마다 비용이 쌓이며, 끝나는 이유도 따로 설계해야 한다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[520px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">비교</th>
                <th className="p-3">호출 한 번</th>
                <th className="p-3">이 글의 루프</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">모델 호출</td><td className="p-3">1번</td><td className="p-3">4번</td></tr>
              <tr className="border-b"><td className="p-3">도구 실행</td><td className="p-3">0번</td><td className="p-3">3번</td></tr>
              <tr className="border-b"><td className="p-3">입력 토큰 합(가정)</td><td className="p-3">500</td><td className="p-3">3,930</td></tr>
              <tr><td className="p-3">끝나는 조건</td><td className="p-3">응답이 오면 끝</td><td className="p-3">도구 호출 없는 응답, 또는 내 코드의 상한</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic의 Building effective agents(2026-12-24 확인)는 이 구분을 이렇게 정리한다. 워크플로는 미리 정한 코드 경로로 모델과 도구를 엮은 시스템이고, 에이전트는 모델이 스스로 과정과 도구 사용을 이끄는 시스템이라는 것이다. 이제 그 되풀이를 네 번의 응답으로 하나씩 열어 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 네 번의 응답을 하나씩 본다</h2>
        <ShortExplainer spec={FOUR_CALLS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            사례의 도구 run_tests는 선택 인자 두 개(filter: 이름 일부, verbose: 자세히 보기)를 받는다. 편집 도구는 일부러 주지 않았으니 모델은 코드를 고칠 수 없고, 원인을 찾아 고칠 방법을 글로 제안하는 데까지만 간다. 파일을 실제로 고치는 도구는 2장에서 붙는다. 숫자는 모두 가정이다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[640px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">호출</th>
                <th className="p-3">입력</th>
                <th className="p-3">응답(출력)</th>
                <th className="p-3">내 코드가 한 일</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">1</td><td className="p-3">500</td><td className="p-3">tool_use: run_tests() (60)</td><td className="p-3">전체 실행, 결과 200토큰: 11 통과·1 실패</td></tr>
              <tr className="border-b"><td className="p-3">2</td><td className="p-3">760</td><td className="p-3">tool_use: run_tests(filter="test_parse_date", verbose) (70)</td><td className="p-3">실패 하나만 자세히, 결과 400토큰: 날짜 형식 오류와 줄 번호</td></tr>
              <tr className="border-b"><td className="p-3">3</td><td className="p-3">1,230</td><td className="p-3">tool_use: run_tests(filter="parse") (60)</td><td className="p-3">이름이 비슷한 테스트 4개 실행, 결과 150토큰: 3 통과·1 실패</td></tr>
              <tr><td className="p-3">4</td><td className="p-3">1,440</td><td className="p-3">end_turn: 원인과 수정 제안 글 (250)</td><td className="p-3">글을 사용자에게 전달, 루프 종료</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">첫 응답은 전체를 돌려 어느 테스트가 실패하는지 확인하려는 요청이고, 돌아온 결과는 "11개 통과, 1개 실패(test_parse_date)"다. 둘째 응답은 그 실패 하나만 자세히 보려는 요청이라, 결과에 오류 메시지와 줄 번호가 들어온다.</p>
          <p className="leading-7">값이 "24/12/2026"인데 코드는 월/일/연도 순서로 읽는다는 내용이다. 셋째 응답은 같은 파일에서 이름이 비슷한 테스트를 돌려, 날짜를 슬래시로 쓸 때만 틀리고 ISO 형식(2026-12-24) 테스트는 통과함을 확인한다.</p>
          <p className="leading-7">넷째 응답에서 모델은 도구를 부르지 않고 "형식 문자열의 월과 일 순서를 바꾸면 되고, 편집 도구가 없어 파일은 고치지 않았다"고 글로 답한다.</p>
          <p className="leading-7">
            세 번째 호출의 입력 1,230토큰은 첫 요청 500토큰에 앞선 응답 60·70과 결과 200·400을 더한 값이다. 모델이 이전 호출을 기억해서가 아니라 내 코드가 기록을 매번 통째로 보내기 때문이며, 합산 3,930토큰이 한 번 호출의 500토큰보다 큰 까닭도 여기에 있다. 다음 절이 이 구조를 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
