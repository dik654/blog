import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEMORY_WRITER_SHORT } from "./viz/writer.shorts";
import { MEMORY_WRONG_SHORT } from "./viz/wrong.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(single-writer) → 7(wrong-note). 숫자는 ../agent-memory-lifecycle.tsx 머리 주석의 공유 숫자. */
export default function Risks() {
  return (
    <>
      <section id="single-writer" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 한 문서에는 쓰는 주체를 하나만 둔다</h2>
        <ShortExplainer spec={MEMORY_WRITER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            메모를 늘리다 보면 여러 에이전트나 여러 세션이 같은 파일에 쓰게 된다. Anthropic의 글에는 이 지점에서 측정한 사례가 있다. 계약 문서를 모으는 위키를 여러 에이전트가 하나의 표에 같이 쓰자, 한쪽 저장이 다른 쪽 줄을 지워 버렸다.
          </p>
          <p className="leading-7">
            채점할 사실 57개 가운데 살아남은 것은 41개였다. 계약마다 쪽을 따로 두고 쪽마다 한 에이전트만 쓰게 바꾸자 57개가 모두 남았고, 요구 조건을 채운 비율도 72퍼센트에서 100퍼센트가 되었다(글의 평가 조건에서 나온 값이며 요약 도구로 읽었다).
          </p>
          <p className="leading-7">
            같은 원칙은 사람이 쓰는 문서에도 맞는다. 여러 사람이 한 문서의 같은 자리를 고치면 서로의 줄을 덮어쓰기 쉬워서, 문서마다 맡은 쪽을 정해 두는 편이 안전하다.
          </p>
          <p className="leading-7">
            메모리 도구의 명령에도 같은 흔적이 남아 있다. create는 이미 있는 경로면 오류를 돌려주는 것이 기준 동작이고, rename은 도착 경로가 있으면 덮어쓰지 않고 오류를 낸다. 덮어쓰기를 막는 쪽이 기본값인 셈이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구성</th>
                <th className="py-2 pr-3">결과(글의 측정)</th>
                <th className="py-2">이유</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">여러 에이전트가 하나의 표에 쓴다</td>
                <td className="py-2 pr-3">57개 중 41개 생존</td>
                <td className="py-2">저장이 서로의 줄을 지움</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">계약마다 쪽을 나눠 한 에이전트가 쓴다</td>
                <td className="py-2 pr-3">57개 모두 생존</td>
                <td className="py-2">쓰는 주체가 하나</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사례에 옮기면 테스트 환경 메모는 한 파일을 한 주체가 갱신하게 둔다. 새 세션이 같은 파일에 덧붙이고 싶으면 새 파일을 만들게 하고, 합치는 일은 앞 절의 정리 작업이 맡는다.
          </p>
        </div>
      </section>

      <section id="wrong-note" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 틀린 메모 하나는 모든 세션에 번진다</h2>
        <ShortExplainer spec={MEMORY_WRONG_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            메모를 읽는 세션은 그것이 맞는지 의심하지 않고 따른다. Anthropic의 글도 처음부터 틀렸거나 환경이 바뀌어 낡아진 메모를 다음 세션이 읽고 믿는다고 경고한다. 게임 플레이 시험에서는 한 건물의 위치가 틀리게 적히자 그 뒤로 길을 잘못 돌았다고 보고한다.
          </p>
          <p className="leading-7">
            사례로 옮겨 보자. 누군가 DB 포트를 바꿨는데 메모에는 옛 포트가 남아 있고, 그 줄이 색인에 있다. 한 달에 세션이 40번 열리고 그중 25번이 테스트를 돌린다고 가정하면 계산이 단순해진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 틀린 포트 메모 한 줄"
          question="틀린 포트가 적힌 메모를 그대로 두면 한 달에 얼마가 들고, 두 번 만에 고치면 얼마가 들까?"
          scope="설명용 가정이다. 한 달 세션 40번 중 테스트를 돌리는 세션 25번, 틀린 줄 때문에 헤매는 턴 3개, 턴마다 쌓이는 기록 1,500 token(앞 장 값)."
          steps={[
            {
              label: "세션 한 번의 낭비",
              expression: "3 × 1,500",
              result: "4,500 token",
              reason: "틀린 포트로 접속을 시도하고 실패를 읽고 다시 알아내는 3턴이 새로 쌓인다.",
            },
            {
              label: "그대로 둔 한 달",
              expression: "25 × 4,500",
              result: "112,500 token",
              reason: "색인에 있으니 테스트를 돌리는 25번이 모두 같은 줄을 믿고 시작한다.",
            },
            {
              label: "두 번 만에 고친 경우",
              expression: "2 × 4,500",
              result: "9,000 token",
              reason: "정리 작업이 두 번째 실패 기록을 원문과 대조해 메모를 고치면 이후는 정상이다.",
            },
            {
              label: "차이",
              expression: "112,500 − 9,000",
              result: "103,500 token",
              reason: "메모를 쓰는 비용보다 고치는 길이 없을 때의 비용이 훨씬 크다.",
            },
          ]}
          conclusion="틀린 줄을 방치하면 한 달에 112,500 token이고, 두 번 만에 고치면 9,000 token이다."
          caveats={["세션 횟수와 헤매는 턴 수는 가정이며, 실제 피해는 틀린 내용이 얼마나 자주 쓰이는지에 달려 있다.", "이 계산은 token만 센 것이라 틀린 메모가 코드를 잘못 고치게 하는 위험은 들어 있지 않다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            고치는 길은 세 갈래다. 메모에 출처와 확인한 날을 적어 의심할 근거를 남기고, 정리 작업이 원문 기록과 대조하게 하고, 사람이 메모를 열어 보고 지울 수 있게 한다.
          </p>
          <p className="leading-7">
            메모리 도구 문서도 비슷한 조치를 권한다. 오래 읽히지 않은 파일을 주기적으로 지우고, 민감한 정보를 쓰기 전에 걸러내고, 파일 크기에 상한을 두라는 것이다. 이 책임은 모델이 아니라 내 앱에 있다.
          </p>
          <p className="leading-7">
            여기서 다룬 것은 메모가 쓰이는 경로가 사람이 아니라 파일이라는 점에서 생기는 위험이다. 악의로 틀린 메모가 만들어지는 경우는 이 장이 아니라 뒤의 보안 장에서 따로 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
