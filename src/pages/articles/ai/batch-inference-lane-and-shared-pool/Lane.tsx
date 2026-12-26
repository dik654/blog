import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { BATCH_DAY_PROFILE_SHORT, BATCH_DEADLINE_SHORT } from "./viz/pool.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: lane-math(빈 시간 셈) → deadline(마감과 시간대). 숫자는 ../batch-inference-lane-and-shared-pool.tsx 머리 주석. */
export default function Lane() {
  return (
    <>
      <section id="lane-math" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 대화형이 남긴 빈 GPU-시간이 배치의 재료다</h2>
        <ShortExplainer spec={BATCH_DAY_PROFILE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            차선이 쓸모 있는지는 두 수를 견주면 알 수 있다. 하나는 대화형이 하루에 비워 두는 GPU-시간이고, 다른 하나는 배치 일감이 필요로 하는 GPU-시간이다. 풀의 크기를 첨두에 맞춰 정하다 보니 첨두가 아닌 시간은 구조적으로 비게 된다.
          </p>
          <p className="leading-7">
            일감 쪽은 token으로 센다. 하루에 2억 token을 처리해야 하고 GPU 한 장이 초당 1,000 token을 낸다고 가정하면, 한 장은 한 시간에 3,600,000 token을 처리하므로 필요한 양은 55.6 GPU-시간이다. 아래 계산에서 이 값을 빈 시간과 맞춰 본다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 빈 시간과 배치 일감"
          question="하루 2억 token의 배치 일감을 위해 GPU를 더 사야 할까, 아니면 풀의 빈 시간으로 충분할까?"
          scope="설명용 가정이다. 풀 16 GPU, 대화형은 낮 10시간 12장·나머지 14시간 4장, GPU 한 장의 배치 처리량 1,000 token/s."
          steps={[
            {
              label: "대화형이 쓰는 양",
              expression: "12 × 10 + 4 × 14",
              result: "176 GPU-시간",
              reason: "낮 120과 밤 56을 더한 값이다.",
            },
            {
              label: "빈 양",
              expression: "16 × 24 − 176",
              result: "208 GPU-시간",
              reason: "풀 전체 384에서 대화형 사용을 뺀 나머지로, 사용률 45.8%가 남기는 몫이다.",
            },
            {
              label: "배치 일감이 필요한 양",
              expression: "200,000,000 ÷ (1,000 × 3,600)",
              result: "55.6 GPU-시간",
              reason: "한 장이 한 시간에 3,600,000 token을 처리한다.",
            },
            {
              label: "전용 GPU를 사면",
              expression: "55.6 ÷ 24 = 2.3 → 올림",
              result: "3장",
              reason: "하루 내내 돌려도 2.3장이 필요하고 장 수는 정수여서 3장이 되며, 72 GPU-시간을 사 놓고 55.6만 쓴다.",
            },
          ]}
          conclusion="빈 208 GPU-시간은 필요량 55.6의 3.7배여서 추가 GPU 없이도 일감이 들어간다."
          caveats={["처리량 1,000 token/s와 하루 2억 token은 가정이다. 모델과 입출력 길이에 따라 크게 달라지므로 내 엔진에서 잰 값을 써야 한다.", "빈 시간이 하루에 고르게 있지 않고 밤에 몰린다는 점은 다음 절에서 따로 본다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            공급자의 반값을 설명하는 그림 하나가 여기서 나온다. 즉시 응답을 약속하지 않은 일감은 빈 자리가 생길 때 넣으면 되니, 장비를 따로 사지 않고도 채울 수 있다. 다만 공급자가 실제로 이렇게 하는지는 문서에 없다.
          </p>
          <p className="leading-7">
            값싼 자리에 값싼 일감을 맞추는 이 논리는 <Link to="/cs/ai/own-vs-rent-inference-capacity">자체 장비와 임대의 비교</Link>에서 쉬는 가속기를 팔지 못한 재고로 보던 관점과 같다.
          </p>
        </div>
      </section>

      <section id="deadline" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 빈 시간이 밤에 몰려 있으니 마감은 시간대로 센다</h2>
        <ShortExplainer spec={BATCH_DEADLINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            빈 208 GPU-시간이 있다 해도 언제 비는지가 문제다. 밤 14시간에는 12장씩 비지만 낮 10시간에는 4장씩밖에 비지 않으니, 55.6 GPU-시간을 밤에 12장으로 돌리면 55.6 ÷ 12 = 4.6시간에 끝난다.
          </p>
          <p className="leading-7">
            낮의 빈 4장만 쓰면 55.6 ÷ 4 = 13.9시간이 걸리고, 낮 10시간 안에는 40 GPU-시간밖에 처리하지 못한다. 그래서 일감을 받을 때는 마감까지 남은 시간대마다 얼마나 빌지를 더해 보고 받을지 말지를 정한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            공개 API가 24시간 창과 만료를 둔 것도 밑에 같은 계산이 있어서로 읽힌다. 창을 넘기면 Anthropic은 남은 요청을 expired로 두고 청구하지 않으며, OpenAI는 끝난 응답을 남기고 그만큼만 청구한다.
          </p>
          <p className="leading-7">
            내 차선에도 같은 규칙을 두면 된다. 접수할 때 마감을 받고, 마감까지의 예상 빈 시간이 필요량보다 작으면 거절하거나 쪼개서 일부만 받고, 넘긴 건에는 건별로 만료 표시를 달아 돌려준다. 만료를 숨기고 조용히 버리면 호출자는 결과가 빠졌다는 사실조차 모른다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">돌리는 시간대</th>
                <th className="py-2 pr-3">빈 GPU</th>
                <th className="py-2">55.6 GPU-시간 소요</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">밤 14시간</td>
                <td className="py-2 pr-3">12장</td>
                <td className="py-2">4.6시간</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">낮 10시간</td>
                <td className="py-2 pr-3">4장</td>
                <td className="py-2">13.9시간(낮에는 40까지)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            밤에 12장을 쓰려면 낮에 12장을 요구하는 대화형과 같은 풀을 나눠 써야 하고, 아침에 대화형이 늘면 배치가 자리를 내줘야 한다. 누가 어떤 규칙으로 물러나는지는 다음 절에서 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
