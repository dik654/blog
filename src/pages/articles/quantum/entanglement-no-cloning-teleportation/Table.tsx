import ShortExplainer from "@/components/viz/ShortExplainer";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { ENTANGLEMENT_TEST_SHORT } from "./viz/table.shorts";
import { BELL_BUILD_VARIANTS, BELL_CELLS } from "./viz/bell-build.amp";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 0(table) → 1(product) → 2(bell). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Table() {
  return (
    <>
      <section id="table" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 두 큐비트의 상태는 네 칸 표이고, 독립이면 행과 열의 곱입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트 둘의 상태를 2×2 표로 적습니다. 행은 첫 큐비트가 0인지 1인지, 열은 둘째 큐비트가 0인지 1인지이고, 칸 안의 숫자가 그 조합이 나올 진폭입니다. 네 진폭의 제곱을 더하면 1이어야 하는 규칙은 하나일 때와 같습니다.
          </p>
          <p className="leading-7">
            두 큐비트가 서로 상관없이 준비되었다면 표가 쉽게 채워집니다. 첫 큐비트가 (p, q)이고 둘째가 (r, s)일 때 네 칸은 행의 진폭과 열의 진폭을 곱한 pr, ps, qr, qs입니다.
          </p>
          <p className="leading-7">
            작은 예로 첫 큐비트가 (0.71, 0.71)이고 둘째가 (1, 0)이면 네 칸은 (0.71, 0, 0.71, 0)입니다(가정). 00과 10에만 진폭이 있어 첫 큐비트는 반반이고 둘째는 늘 0이라는 뜻이며, 두 큐비트가 각자의 상태를 그대로 지닙니다.
          </p>
          <p className="leading-7">
            큐비트가 하나 늘면 칸이 두 배가 됩니다. 3개는 8칸, 10개는 1,024칸이고 50개는 약 1.1×10¹⁵칸입니다. 이 숫자는 고전 컴퓨터가 상태 전체를 적어 두려 할 때 드는 크기이고, 측정에서 나오는 정보량은 여전히 n비트입니다.
          </p>
          <p className="leading-7">
            그런데 네 칸에 아무 값이나 넣을 수는 있어도 모든 표가 곱으로 만들어지는 것은 아닙니다. 곱으로 만들 수 없는 표가 있다면 그것은 두 큐비트가 각자의 상태를 갖지 못하는 경우이고, 다음 절은 이를 가려내는 방법을 보입니다.
          </p>
        </div>
      </section>

      <section id="product" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 곱으로 쪼개지는 상태와 쪼개지지 않는 상태는 ad − bc로 가립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            네 칸을 왼쪽 위부터 a, b, c, d라 부르겠습니다. 표가 곱이라면 ad는 pr×qs이고 bc는 ps×qr이라 같은 네 숫자의 곱으로 서로 같아집니다. 따라서 ad − bc가 0이 아니면 이 표는 곱으로 쓸 수 없습니다.
          </p>
          <p className="leading-7">
            두 큐비트 상태에서는 반대도 성립합니다. ad − bc가 0이면 쪼갤 수 있고, 0이 아니면 쪼갤 수 없습니다. 쪼갤 수 없는 상태를 얽힘이라 부르고, 이 검사는 두 큐비트에서만 이렇게 간단하며 큐비트가 셋 이상이면 더 일반적인 방법이 필요합니다.
          </p>
        </div>
        <ShortExplainer spec={ENTANGLEMENT_TEST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 두 번째 표 (0.71, 0, 0, 0.71)은 00이거나 11일 뿐 01이나 10은 나오지 않는 상태입니다. 각 큐비트만 보면 반반인데 둘의 값은 항상 같아서, 두 큐비트의 정보가 개별 상태로는 적히지 않고 표 전체에만 있습니다. 이것이 얽힘입니다.
          </p>
          <p className="leading-7">
            0이 하나도 없는 표도 얽힘일 수 있어서 눈대중으로는 판단하기 어렵습니다. (½, ½, ½, −½)은 ad − bc가 −¼ − ¼ = −½로 0이 아니므로 얽혀 있고, 모든 칸이 0이 아닌데도 곱으로 쪼갤 수 없습니다.
          </p>
        </div>
      </section>

      <section id="bell" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 벨 상태는 H 게이트와 CNOT 게이트 두 개로 만듭니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            얽힌 상태를 만드는 데는 연산 둘이면 충분합니다. 하나는 앞 글의 H 게이트로 첫 큐비트를 반반으로 만들고, 다른 하나는 CNOT 게이트로 첫 큐비트가 1일 때만 둘째 큐비트를 뒤집습니다. CNOT은 표의 칸을 옮기는 규칙으로 읽으면 충분합니다. 00은 00, 01은 01, 10은 11, 11은 10으로 갑니다.
          </p>
          <p className="leading-7">
            둘 다 0인 상태 00에서 시작합니다. H 뒤에는 (00 + 10)÷√2이고, CNOT은 10을 11로 옮기므로 (00 + 11)÷√2가 됩니다. 이 상태의 표는 대각 두 칸에만 진폭 0.71이 있는 방금 본 얽힌 표입니다.
          </p>
          <p className="leading-7">
            시작 상태를 네 개로 바꾸면 얽힌 상태도 네 개가 나옵니다. 이 넷을 벨 상태라 부르며, 서로 완전히 구별되는 얽힘의 기본 표입니다.
          </p>
        </div>
        <AmplitudeStepViz
          title="H와 CNOT이 네 칸의 진폭을 옮기는 모습"
          description="시작 상태를 고르고 단계를 넘기면 칸마다의 진폭이 어떻게 바뀌는지 보입니다. 위로 선 막대는 +, 아래로 처진 막대는 −이고 점선 틀은 바로 앞 단계입니다."
          note="설명용 값이며 0.71은 1÷√2의 반올림입니다."
          cells={BELL_CELLS}
          variants={BELL_BUILD_VARIANTS}
          ariaLabel="시작 상태 네 가지에서 H와 CNOT을 걸 때 네 칸의 진폭 변화"
        />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">시작</th>
                <th className="py-2 pr-3">H 뒤</th>
                <th className="py-2 pr-3">CNOT 뒤(벨 상태)</th>
                <th className="py-2">ad − bc</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">00</td><td className="py-2 pr-3">(00 + 10)÷√2</td><td className="py-2 pr-3">(00 + 11)÷√2</td><td className="py-2">½</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">01</td><td className="py-2 pr-3">(01 + 11)÷√2</td><td className="py-2 pr-3">(01 + 10)÷√2</td><td className="py-2">−½</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">10</td><td className="py-2 pr-3">(00 − 10)÷√2</td><td className="py-2 pr-3">(00 − 11)÷√2</td><td className="py-2">−½</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">11</td><td className="py-2 pr-3">(01 − 11)÷√2</td><td className="py-2 pr-3">(01 − 10)÷√2</td><td className="py-2">½</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            넷 모두 ad − bc가 0이 아니라 얽혀 있습니다. 실제 장치에서 두 큐비트 게이트는 한 큐비트 게이트보다 오류가 크다고 알려져 있어 CNOT 한 번이 하드웨어에서 비싼 연산입니다. 구체 수치는 하드웨어 글에서 확인한 뒤 다루고, 게이트의 정확한 행렬은 게이트를 다루는 다음 글(대기)이 맡습니다.
          </p>
        </div>
      </section>
    </>
  );
}
