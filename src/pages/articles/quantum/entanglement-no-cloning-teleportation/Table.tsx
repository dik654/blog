import { TABLE } from "./viz/sectionHeads.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { ENTANGLEMENT_TEST_SHORT } from "./viz/table.shorts";
import { BELL_BUILD_VARIANTS, BELL_CELLS } from "./viz/bell-build.amp";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 0(table) → 1(product) → 2(bell). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Table() {
  return (
    <>
      <section id="table" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 독립적으로 준비한 두 큐비트의 진폭은 행과 열을 곱해 구한다</h2>
        <ShortExplainer spec={TABLE} />

        <div className={PROSE}>
          <p className="leading-7">
            두 큐비트의 진폭을 2×2 표에 적는다. 첫 큐비트의 값 0과 1로 행을 정하고, 둘째 큐비트의 값 0과 1로 열을 정한다. 첫 행에는 00과 01, 다음 행에는 10과 11의 진폭을 적는다. 네 진폭의 절댓값을 각각 제곱해 더하면 1이다.
          </p>
          <p className="leading-7">
            두 큐비트를 따로 준비해 첫째의 진폭이 (p, q), 둘째의 진폭이 (r, s)라고 하자. 각 칸에서 행과 열의 진폭을 곱하면 첫 행은 pr, ps가 되고 둘째 행은 qr, qs가 된다.
          </p>
          <p className="leading-7">
            예를 들어 첫째가 (0.71, 0.71)이고 둘째가 (1, 0)이면 네 칸은 (0.71, 0, 0.71, 0)이다. 여기서 0.71은 1÷√2를 반올림한 값이다. 00과 10만 나올 수 있으므로 첫째는 0과 1이 반반, 둘째는 늘 0이다. 이때는 두 큐비트의 상태를 따로 적을 수 있다.
          </p>
          <p className="leading-7">
            큐비트를 한 개씩 더할 때마다 칸 수가 두 배로 늘어난다. 3개면 8칸, 10개면 1,024칸, 50개면 약 1.1×10¹⁵칸이다. 고전 컴퓨터에서 상태를 통째로 적으려면 이만한 표가 필요해도 한 번 측정해 읽는 값은 여전히 n비트다.
          </p>
          <p className="leading-7">
            제곱합이 1인 표 가운데는 어떤 p, q, r, s를 골라도 네 칸을 맞출 수 없는 표가 있다. 그럴 때는 두 큐비트의 상태를 따로 적을 수 없다. 두 대각선의 곱을 비교해 이런 표를 찾아보자.
          </p>
        </div>
      </section>

      <section id="product" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 두 대각선의 곱을 빼면 얽힘을 가릴 수 있다</h2>
        <ShortExplainer spec={ENTANGLEMENT_TEST_SHORT} />

        <div className={PROSE}>
          <p className="leading-7">
            네 칸을 00, 01, 10, 11 순으로 a, b, c, d라고 하자. 곱으로 만든 표라면 ad = pr×qs이고 bc = ps×qr이다. 똑같은 네 수를 순서만 바꿔 곱했으므로 ad − bc는 0이다.
          </p>
          <p className="leading-7">
            두 큐비트의 순수 상태, 곧 지금처럼 진폭 네 개로 적은 상태에서는 그 역도 성립한다. ad − bc가 0이면 두 상태의 곱으로 쓸 수 있다. 0이 아니면 그렇게 쓸 수 없고, 이때 두 큐비트가 얽혔다고 한다. 큐비트가 셋 이상일 때는 더 일반적인 판별법이 필요하다.
          </p>
        </div>

        <div className={PROSE}>
          <p className="leading-7">
            그림의 두 번째 표 (0.71, 0, 0, 0.71)에서는 00과 11만 나오고 01과 10은 나오지 않는다. 각 큐비트만 보면 0과 1이 반반인데 두 값은 항상 같다. 반올림 전 값으로 계산하면 ad − bc = ½이다. 이 관계는 두 큐비트의 상태를 한 표에 적어야 드러난다.
          </p>
          <p className="leading-7">
            빈칸이 없어도 얽힐 수 있다. (½, ½, ½, −½)에서는 ad − bc = −¼ − ¼ = −½이다. 네 진폭이 모두 0과 다르지만 두 상태의 곱으로 쓸 수 없다.
          </p>
        </div>
      </section>

      <section id="bell" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. H와 CNOT을 차례로 걸면 벨 상태가 된다</h2>
        <AmplitudeStepViz
          title="H와 CNOT이 네 칸의 진폭을 옮기는 모습"
          description="시작 상태를 고른 뒤 단계를 넘기며 막대를 비교해 보자. 위로 선 막대는 양수(+), 아래로 뻗은 막대는 음수(−)다. 점선은 바로 앞 단계의 진폭을 나타낸다."
          note="설명용 예에서 0.71은 1÷√2를 반올림한 값이다."
          cells={BELL_CELLS}
          variants={BELL_BUILD_VARIANTS}
          ariaLabel="시작 상태 네 가지에서 H와 CNOT을 걸 때 네 칸의 진폭 변화"
        />

        <div className={PROSE}>
          <p className="leading-7">
            H 게이트를 첫 큐비트에 걸어 0과 1의 확률을 반반으로 만든다. 이어서 CNOT 게이트를 건다. 첫 큐비트가 1인 칸에서만 둘째의 값을 뒤집는 연산이다. 00과 01은 그대로 두고 10은 11로, 11은 10으로 옮긴다.
          </p>
          <p className="leading-7">
            둘 다 0인 상태 00에서 시작하면 H를 거쳐 (00 + 10)÷√2가 된다. CNOT이 10의 진폭을 11로 옮기면 (00 + 11)÷√2가 된다. 앞에서 본 대각선 두 칸에만 0.71씩 남은 표다.
          </p>
          <p className="leading-7">
            시작 상태를 00, 01, 10, 11로 바꿔 가며 같은 연산을 해 보자. 서로 완전히 구별할 수 있는 얽힌 상태 네 가지가 나온다. 이 네 가지를 벨 상태라고 한다.
          </p>
        </div>

        <div className="my-6 min-w-0 [overflow-wrap:anywhere]">
          <table className="w-full table-fixed border-collapse text-[13px] leading-5 sm:table-auto sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="w-[15%] py-2 pr-1.5 sm:w-auto sm:pr-3">시작</th>
                <th className="py-2 pr-1.5 sm:pr-3">H 뒤</th>
                <th className="py-2 pr-1.5 sm:pr-3">CNOT 뒤(벨 상태)</th>
                <th className="w-[18%] py-2 sm:w-auto">ad − bc</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">00</td><td className="py-2 pr-1.5 sm:pr-3">(00 + 10)÷√2</td><td className="py-2 pr-1.5 sm:pr-3">(00 + 11)÷√2</td><td className="py-2">½</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">01</td><td className="py-2 pr-1.5 sm:pr-3">(01 + 11)÷√2</td><td className="py-2 pr-1.5 sm:pr-3">(01 + 10)÷√2</td><td className="py-2">−½</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">10</td><td className="py-2 pr-1.5 sm:pr-3">(00 − 10)÷√2</td><td className="py-2 pr-1.5 sm:pr-3">(00 − 11)÷√2</td><td className="py-2">−½</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">11</td><td className="py-2 pr-1.5 sm:pr-3">(01 − 11)÷√2</td><td className="py-2 pr-1.5 sm:pr-3">(01 − 10)÷√2</td><td className="py-2">½</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            네 경우 모두 ad − bc가 0과 다르므로 두 큐비트가 얽혀 있다. 실제 장치에서는 두 큐비트를 함께 다루는 게이트가 한 큐비트만 다루는 게이트보다 오류를 일으키기 쉽다고 알려져 있다. 그래서 CNOT 한 번도 부담이 된다. 구체적인 오류율은 장치 편에서 확인할 문제다. 게이트를 나타내는 행렬은 회로 편에서 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
