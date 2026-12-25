import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { ESTIMATE_ASOF, ESTIMATE_ROWS } from "./estimateTable";
import EstimateScatterViz from "./viz/EstimateScatterViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(history) → 5(causes) → 6(mixed). 변천 표는 ./estimateTable.ts에서 가져온다(갱신은 그 파일만). */
export default function Trend() {
  return (
    <>
      <section id="history" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. RSA-2048 추정은 2019년 2,000만에서 2026년 10만 미만 주장까지 내려왔습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 표는 {ESTIMATE_ASOF} 기준으로 논문 초록이나 본문에서 직접 읽은 값만 모았습니다. 시기를 다시 확인해 갱신하는 표라서 본문과 떼어 한 파일에 두었고, 마지막 열은 이 글이 어디까지 읽었는지입니다. 한 줄씩 독립으로 읽어야 하고 열을 가로질러 가장 작은 큐비트와 가장 짧은 시간을 골라 합치면 안 됩니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">시점</th>
                <th className="py-2 pr-3">물리 큐비트</th>
                <th className="py-2 pr-3">시간</th>
                <th className="py-2 pr-3">부호·방식</th>
                <th className="py-2 pr-3">핵심 가정</th>
                <th className="py-2">읽은 범위</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {ESTIMATE_ROWS.map((r) => (
                <tr key={r.when} className="border-b">
                  <td className="py-2 pr-3">{r.when}</td>
                  <td className="py-2 pr-3">{r.physical}</td>
                  <td className="py-2 pr-3">{r.time}</td>
                  <td className="py-2 pr-3">{r.code}</td>
                  <td className="py-2 pr-3">{r.assumption}</td>
                  <td className="py-2">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표를 읽으면서 먼저 눈에 띄는 것은 시간 열입니다. 큐비트가 줄 때 시간이 같이 줄지 않고 오히려 늘어납니다. 2019년의 8시간이 2025년에는 4.96일이 되었고, 2026년 초의 한 달은 이어서 늘어난 값입니다. 다음 절은 이 거래를 큐비트와 시간의 곱으로 봅니다.
          </p>
        </div>
      </section>

      <section id="causes" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 큐비트가 줄어든 만큼 시간이 늘었고 하드웨어 가정은 그대로입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2019년, 2025년, 2026년 초 추정이 쓴 하드웨어 가정(0.1%, 1 µs, 10 µs)은 같습니다. 그러니 이 표에서 줄어든 숫자는 장치가 좋아져서가 아니라 회로, 부호, 배치를 바꿔서 나온 것입니다. 2025년 초록은 근사 나머지 산술, 쉬는 큐비트를 묶는 저장, 매직 상태 재배를 이유로 들었습니다.
          </p>
        </div>
        <EstimateScatterViz />
        <CalculationWalkthrough
          title="계산 장부 · 큐비트와 시간의 곱"
          question="큐비트가 20배 줄었다면 같은 일을 하는 데 쓰는 자원도 20배 줄었나요?"
          scope="각 추정서의 물리 큐비트와 총 시간을 곱한 큐비트·시간입니다. 2019는 초록의 약 2,000만과 8시간, 2025는 897,864개와 4.96일(119.04시간), 2026-02는 10만 미만 상한과 한 달(720시간)입니다."
          steps={[
            {
              label: "2019",
              expression: "2×10⁷ × 8시간",
              result: "1.6×10⁸ 큐비트·시간",
              reason: "기준점입니다. 초록이 약이라고 적은 값이라 자릿수 비교용입니다.",
            },
            {
              label: "2025-05",
              expression: "897,864 × 119.04시간",
              result: "약 1.07×10⁸",
              reason: "큐비트는 20분의 1 이하로 줄었지만 시간이 약 15배 늘어 곱은 1.5배만 줄었습니다.",
            },
            {
              label: "2026-02(상한)",
              expression: "10⁵ × 720시간",
              result: "7.2×10⁷ 이하",
              reason: "큐비트는 다시 9배 줄었고 시간은 약 6배 늘어 곱은 비슷한 자릿수입니다. 10만 미만은 상한이라 부등호입니다.",
            },
          ]}
          conclusion="큐비트 수의 하락은 상당 부분 시간으로 갚았으므로 곱으로 보면 변화가 훨씬 작습니다."
          caveats={["이것은 헤드라인의 큐비트 수만 보지 말라는 설명용 비교입니다. 큐비트 수는 장치를 짓는 비용이고 시간은 실행 비용이라 어느 쪽이 더 비싼지는 장치에 따라 다릅니다.", "2026-02의 한 달은 1 µs 주기 그림 설명에서, 2019의 8시간은 초록에서 읽은 값이라 소수점 아래는 의미가 없습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그렇다고 개선이 환상이라는 뜻은 아닙니다. 2025년 초록은 Toffoli 수가 2024년 방식의 100분의 1 이하로 줄었다고 적었고, 이것은 큐비트와 시간 어느 쪽으로도 갚을 수 있는 순이득입니다. 요점은 표의 한 열이 아니라 큐비트·시간·가정을 함께 봐야 한다는 것입니다.
          </p>
        </div>
      </section>

      <section id="mixed" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 가정이 다른 추정은 같은 표의 같은 열로 비교할 수 없습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2026-02 추정서는 같은 논문 안에서도 가정을 바꾼 구성을 함께 적었습니다. 81개 처리 장치로 약 100만 큐비트를 만들면 주기 1 ms, 물리 오류 10⁻⁴에서 세 달이 걸린다는 그림 설명이 있습니다. 이 값을 위 표 한 줄에 섞으면 큐비트·시간·주기·오류율 넷이 한꺼번에 바뀌어 읽을 수 없습니다.
          </p>
          <p className="leading-7">
            2026-05 원자 모듈식 추정은 더 눈에 띕니다. 약 50만 큐비트라는 숫자는 위 표의 2025년 값과 비슷해 보이지만 모듈 사이 벨 쌍을 초당 10⁵개 만들 수 있고 측정이 1 ms라는 가정 위에 있어, 위 표의 1 µs 주기와 척도가 다릅니다. 큐비트 수가 비슷해 보여도 시간 열에는 같은 척도가 없습니다.
          </p>
          <p className="leading-7">
            2026-02 논문은 실시간 디코더를 범위 밖이라고 직접 적었습니다. 앞 글에서 본 대로 디코더의 처리율과 지연은 벽시계 시간을 정하는 가정이므로, 이 표의 시간 열은 &quot;디코더가 문제없이 따라간다면&quot;이라는 조건이 붙은 값입니다. 읽을 때마다 빠진 층이 없는지 점검합니다.
          </p>
        </div>
      </section>
    </>
  );
}
