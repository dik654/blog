import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEMORY_LAYERS_SHORT } from "./viz/layers.shorts";
import { MEMORY_MEMO_SHORT } from "./viz/memo.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(memo). 숫자는 ../agent-memory-lifecycle.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 어제 알아낸 것을 오늘 새 세션은 모른다</h2>
        <ShortExplainer spec={MEMORY_LAYERS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            실패한 테스트 하나를 고쳐 달라는 일을 어제 에이전트가 끝냈다고 해 보자(설명용으로 구성한 가정 사례이다). 고치는 데 8턴이 걸렸는데, 그 대부분은 이 저장소는 테스트 전에 DB를 띄워야 한다는 사실을 알아내는 데 쓰였다.
          </p>
          <p className="leading-7">
            오늘 같은 저장소에서 다른 테스트가 실패해 새 세션을 열면, 에이전트는 똑같이 연결 오류를 만나고 똑같이 8턴을 헤맨다. 어제 알아낸 것이 어디에도 남아 있지 않기 때문이다.
          </p>
          <p className="leading-7">
            이유는 <Link to="/cs/ai/agent-loop-foundations#request-trace">1장</Link>에서 본 구조에 있다. 모델은 호출 사이에 기억이 없어서 내 코드가 보내는 기록이 곧 모델이 아는 전부이고, 세션이 끝나면 그 기록을 담던 창도 함께 사라진다.
          </p>
          <p className="leading-7">
            그렇다면 내일의 세션은 오늘 배운 것을 어떻게 알 수 있을까. 무엇을 적어 두고 무엇을 매번 창에 실어야 하는지가 이 장의 질문이다. 위 그림으로 전체 흐름을 먼저 보고, 이어서 숫자로 확인해 보자.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 먼저 볼 것은 한 줄짜리 메모가 싸게 적히지만 그것을 매번 전부 실으면 창이 메모로 채워진다는 점이다. 그래서 창에는 작은 색인만 싣고 본문은 필요할 때 읽는다.
          </p>
          <p className="leading-7">
            또 하나는 메모가 틀릴 수 있다는 점이다. 틀린 줄이 색인에 있으면 모든 새 세션이 그것을 믿고 시작하므로, 메모를 고치고 줄이는 일을 세션 밖에서 따로 맡는 구조가 필요해진다.
          </p>
          <p className="leading-7">
            다루지 않는 것도 미리 밝혀 둔다. 창이 가득 차 오래된 대화를 요약해 이어 가는 압축은 같은 세션 안의 일이라 메모리가 아니며, 창에 무엇을 넣을지는 <Link to="/cs/ai/context-engineering">5장</Link>이 먼저 정한다.
          </p>
        </div>
        <ContentBoundary article="agent-memory-lifecycle" />
      </section>

      <section id="memo" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 메모 파일 한 줄이면 같은 실패를 한 번 덜 겪는다</h2>
        <ShortExplainer spec={MEMORY_MEMO_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 단순한 해법은 알아낸 것을 파일에 적어 두고 다음 세션이 그 파일을 읽게 하는 것이다. 어제 세션이 끝나기 전에 한 줄을 적었다고 하자. 테스트 전에 DB 컨테이너를 먼저 띄우고, 띄운 뒤에야 테스트를 돌린다는 내용이다.
          </p>
          <p className="leading-7">
            오늘의 새 세션이 이 파일을 읽으면 8턴의 탐색이 사라진다. 메모 한 줄은 60 token이고 헤맨 8턴이 새로 쌓은 기록은 8 × 1,500 = 12,000 token이니, 한 번만 맞아도 메모가 먼저 이긴다.
          </p>
          <p className="leading-7">
            Anthropic의 메모리 도구 문서는 이 방식을 그대로 도구로 만들어 두었다(2026-12-24 확인). 모델이 파일을 만들고 읽고 고치고 지우는 명령을 요청하면, 내 앱이 /memories 아래에서 실제로 실행하고 결과를 돌려준다.
          </p>
          <p className="leading-7">
            저장소는 클라이언트가 구현한다. 명령은 view, create, str_replace, insert, delete, rename 여섯 개이고, 도구가 켜져 있으면 시스템 지시에 작업 전에 먼저 메모 디렉터리를 보라는 문장이 자동으로 붙는다.
          </p>
          <p className="leading-7">
            그래서 내 앱이 맡을 일도 분명하다. 경로가 /memories 밖으로 벗어나지 않게 막고, 파일 크기에 상한을 두고, 오래 읽히지 않은 파일을 지우는 일이 문서가 말하는 내 책임이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">누가 쓰나</th>
                <th className="py-2 pr-3">어디에 두나</th>
                <th className="py-2">예</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">에이전트가 스스로</td>
                <td className="py-2 pr-3">메모 파일(메모리 도구의 /memories)</td>
                <td className="py-2">DB를 먼저 띄운다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">사람이</td>
                <td className="py-2 pr-3">저장소의 지시 파일</td>
                <td className="py-2">테스트 명령은 이것이다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            하지만 메모는 한 번 적으면 끝나는 일이 아니다. 한 달 동안 세션을 수십 번 열면 메모도 수백 개로 늘고, 그때부터는 메모를 어떻게 읽히느냐가 문제가 된다. 다음 절에서 메모를 층으로 나누는 이유를 숫자로 확인해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
