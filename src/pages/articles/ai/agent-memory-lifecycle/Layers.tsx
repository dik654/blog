import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEMORY_BUDGET_SHORT } from "./viz/budget.shorts";
import { MEMORY_TIERS_SHORT } from "./viz/tiers.shorts";
import { MEMORY_SWEEP_SHORT } from "./viz/sweep.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(layers) → 4(injection-budget) → 5(lifecycle). 숫자는 ../agent-memory-lifecycle.tsx 머리 주석의 공유 숫자. */
export default function Layers() {
  return (
    <>
      <section id="layers" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 기록, 메모, 정리된 표현, 주입되는 색인의 네 층</h2>
        <ShortExplainer spec={MEMORY_TIERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Anthropic Engineering의 에이전트 메모리 글(2026-11-06 게시, 2026-12-24 확인)은 메모리를 에이전트가 경험에서 얻어 세션 사이에 남기고 나중에 읽는 지식이라고 정의한다. 모델 가중치를 바꾸는 것과 창 안의 학습은 이 정의에 들어가지 않는다.
          </p>
          <p className="leading-7">
            같은 글은 그 지식이 쌓이는 곳을 네 층으로 그린다. 맨 아래에는 검색할 수 있는 작업 기록이 있고, 그 위에 에이전트가 눈에 띈 것을 적은 메모와 메모를 정리한 위키 같은 표현이 놓이며, 맨 위에는 매 세션 처음부터 실리는 내용이 온다.
          </p>
          <p className="leading-7">
            층을 나누는 기준은 얼마나 자주 읽히느냐다. 아래로 갈수록 양이 많고 거의 읽히지 않으며, 위로 갈수록 양이 작고 모든 세션이 읽는다. 어제의 8턴 사례에 대입하면 층마다 모습이 이렇게 달라진다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">층</th>
                <th className="py-2 pr-3">어제 사례에서의 내용</th>
                <th className="py-2">누가 읽나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">기록</td>
                <td className="py-2 pr-3">8턴의 대화와 도구 결과 전부</td>
                <td className="py-2">정리 작업과 검색</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">메모</td>
                <td className="py-2 pr-3">DB를 먼저 띄운다는 한 줄 본문 약 60 token</td>
                <td className="py-2">필요하다고 판단한 세션</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">정리된 표현</td>
                <td className="py-2 pr-3">테스트 환경 준비를 한 쪽에 모은 문서</td>
                <td className="py-2">관련 질문이 나온 세션</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">주입되는 색인</td>
                <td className="py-2 pr-3">메모 한 줄당 제목과 힌트 약 25 token</td>
                <td className="py-2">모든 세션, 처음부터</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            Claude Code의 자동 메모가 이 구조를 실제로 구현한 예다(2026-12-24 확인). 메모 디렉터리에 색인 파일 하나와 메모마다 주제 파일이 있어서, 색인은 세션 시작 때 읽히고 주제 파일은 필요할 때 일반 파일 도구로 읽는다.
          </p>
          <p className="leading-7">
            이 층 나눔은 앞 장과도 이어진다. 5장에서 말한 식별자만 들고 있다가 필요할 때 읽는 방식이 곧 색인과 메모의 관계이고, 실제 제품에서 어떻게 보이는지는 사례 글 <Link to="/cs/ai/claude-code-instructions-memory">Claude Code의 지시와 메모리</Link>에서 볼 수 있다.
          </p>
        </div>
      </section>

      <section id="injection-budget" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 매 세션에 싣는 층은 작아야 한다: 120,000 token과 3,050 token</h2>
        <ShortExplainer spec={MEMORY_BUDGET_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한 달이 지나 메모가 300개가 되었다고 하자. 메모 하나의 본문은 평균 400 token, 색인 한 줄은 25 token이라고 가정한다. 이 가정으로 메모 전체를 매 세션에 싣는 방법과 색인만 싣는 방법을 견줘 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 메모 300개를 어떻게 싣나"
          question="메모가 300개일 때 전부 싣는 것과, 정리한 90개의 색인만 싣고 필요한 2개를 읽는 것은 매 세션 얼마나 차이가 날까?"
          scope="설명용 가정이다. 메모 본문 평균 400 token, 색인 한 줄 25 token, 정리 뒤 90개, 세션당 읽는 메모 2개. 가격 단가는 쓰지 않고 token 수만 센다."
          steps={[
            {
              label: "메모를 전부 싣는 방법",
              expression: "300 × 400",
              result: "120,000 token",
              reason: "일을 시작하기 전에 창의 상당 부분이 메모로 채워지는데, 대부분은 이번 일과 무관하다.",
            },
            {
              label: "정리하지 않은 색인",
              expression: "300 × 25",
              result: "7,500 token, 그러나 200줄 상한이면 5,000",
              reason: "Claude Code는 색인의 처음 200줄 또는 25KB만 읽으므로, 나머지 100개 메모는 색인에 이름이 있어도 보이지 않는다.",
            },
            {
              label: "정리 뒤 색인",
              expression: "90 × 25",
              result: "2,250 token",
              reason: "중복을 합치고 낡은 메모를 빼서 300개가 90개로 줄었다고 가정한다.",
            },
            {
              label: "필요한 메모를 읽는 양",
              expression: "2 × 400",
              result: "800 token",
              reason: "테스트 환경과 코드 스타일처럼 이번 일에 걸린 메모 두 개만 그때 읽는다.",
            },
            {
              label: "세션당 합계와 비율",
              expression: "2,250 + 800 = 3,050, 120,000 ÷ 3,050",
              result: "약 39배 차이",
              reason: "메모 수가 늘어도 실리는 양은 색인이 정리된 크기와 읽은 개수로만 정해진다.",
            },
          ]}
          conclusion="전부 실으면 매 세션 120,000 token이고, 정리한 색인과 필요한 본문만 읽으면 3,050 token이다."
          caveats={[
            "메모 크기와 개수는 모두 가정이며, 실제 비율은 메모의 길이 분포에 따라 달라진다.",
            "색인이 길어지면 앞 장의 고정 앞부분 954 token에 2,250이 더해져 3,204 token이 된다. 세션 중에 색인을 고치면 캐시가 깨지므로 시작 때 한 번 싣고 그대로 둔다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산에는 크기 말고도 읽을 것이 있다. 상한을 넘는 색인은 뒤쪽이 조용히 잘리고, 잘린 메모는 있어도 없는 것과 같다. 문서가 길어질수록 지시가 덜 지켜진다는 Claude Code 문서의 경고 역시 뿌리가 같다.
          </p>
          <p className="leading-7">
            그래서 주입 층의 크기는 설계로 정해야 한다. 색인은 한 줄에 한 메모로 짧게 쓰고, 상세는 아래 층으로 내리고, 낡은 줄은 뺀다. 이 일을 누가 언제 하느냐가 다음 절의 질문이다.
          </p>
          <p className="leading-7">
            고정 앞부분에 얹는 만큼 비용도 따라온다. 색인이 길어지면 매 요청의 앞부분이 길어지므로 <Link to="/cs/ai/agent-prompt-cache-and-cost">프롬프트 캐시</Link> 글의 손익이 그대로 적용된다.
          </p>
        </div>
      </section>

      <section id="lifecycle" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 층 사이는 세션 밖의 오프라인 정리가 옮긴다</h2>
        <ShortExplainer spec={MEMORY_SWEEP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            메모를 줄이는 일을 세션 안에서 하면 본 작업과 같은 창, 같은 턴을 나눠 써야 한다. 그래서 Anthropic의 글은 이 정리를 세션이 없을 때 따로 돌리는 오프라인 처리로 설명하고, 사람이 잠든 사이 기억이 굳는 현상에 빗대 드리밍이라 부른다.
          </p>
          <p className="leading-7">
            정리 작업은 기록을 읽어 틀린 메모를 고치고, 새 메모를 만들고, 메모를 위키 같은 표현으로 엮고, 맨 위 색인에 무엇을 둘지 정한다. 글에 따르면 맨 위 층에서 하는 일은 크게 보아 줄이는 것, 곧 상세를 아래로 내리고 링크만 남기는 것이다.
          </p>
          <p className="leading-7">
            정리가 중요한 것은 메모가 에이전트가 그 순간 눈에 띈 것을 적은 글이기 때문이다. 정리 작업은 메모를 원문 기록과 맞춰 볼 수 있어서, 메모만 읽는 세션이 할 수 없는 검증을 해낸다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">정리가 하는 일</th>
                <th className="py-2 pr-3">옮기는 방향</th>
                <th className="py-2">사례에서</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">고치기</td>
                <td className="py-2 pr-3">기록 → 메모</td>
                <td className="py-2">틀린 포트 번호를 원문으로 바로잡음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">합치기</td>
                <td className="py-2 pr-3">메모 → 정리된 표현</td>
                <td className="py-2">DB 관련 메모 열두 개를 한 문서로</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">줄이기</td>
                <td className="py-2 pr-3">표현 → 색인</td>
                <td className="py-2">300줄 색인을 90줄로</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            언제 쓰고 얼마나 자주 정리할지는 글도 아직 열린 질문이라고 적는다. 세션 안에서 쓰면 본 작업과 경쟁하고, 정리를 몰아서 하면 그동안 틀린 메모가 남는다. 그래서 여기서는 정리의 주기를 정하지 않고 구조만 다룬다.
          </p>
          <p className="leading-7">
            같은 글에는 모델이 좋아질수록 정해 둔 규칙보다 판단에 맡기는 편이 낫다는 관찰도 있다. 근거는 실패한 것만 적으라고 제한하면 메모의 이득이 줄었다는 측정인데, 글의 평가 조건에서 나온 결과이므로 모든 작업에 똑같이 들어맞지는 않을 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
