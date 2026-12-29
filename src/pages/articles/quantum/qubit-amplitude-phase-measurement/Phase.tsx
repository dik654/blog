import { GLOBAL } from "./viz/sectionHeads.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import BlochSphere3D from "@/components/viz/quantum/BlochSphere3D";
import { BLOCH_SPHERE_SHORT } from "./viz/bloch.shorts";
import PhaseArrowsViz from "./viz/PhaseArrowsViz";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(phase) → 2(global) → 3(bloch). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Phase() {
  return (
    <>
      <section id="phase" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 두 진폭 사이의 각도가 달라지면 H 뒤의 확률은 어떻게 바뀔까?</h2>
        <PhaseArrowsViz />

        <div className={PROSE}>
          <p className="leading-7">
            복소수를 평면에 그린 화살표로 보자. 길이가 복소수의 크기이고 기준 방향에서 돌아간 각도가 위상이다. 음수의 위상은 180도다. 진폭에 복소수를 쓰면 두 가지 부호로 나타냈던 방향을 0도부터 360도까지 연속으로 바꿀 수 있다.
          </p>
          <p className="leading-7">
            상태를 (1÷√2, e^(iφ)÷√2)로 적자. 두 진폭의 크기는 같고 둘째만 각도 φ(파이)만큼 돌렸다. 바로 측정하면 φ가 얼마든 0과 1이 반반이다. 이 각도가 확률에 주는 영향을 보려면 앞에서처럼 H 게이트를 거쳐 재면 된다.
          </p>
          <p className="leading-7">
            H를 거친 뒤 0에 대응하는 진폭은 두 진폭의 합을 √2로 나눈 값이다. 그림에서는 길이가 각각 ½인 화살표 두 개를 이어 더한다. 사이각이 φ일 때 합의 길이를 제곱하면 확률 cos²(φ÷2)를 얻는다. φ가 0도면 두 화살표의 방향이 같아 확률은 1이다. 180도면 서로 지워져 확률은 0이다.
          </p>
        </div>

        <div className="my-6 min-w-0 [overflow-wrap:anywhere]">
          <table className="w-full table-fixed border-collapse text-sm leading-6 sm:table-auto sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-1.5 sm:pr-3">둘째 진폭의 각도 φ</th>
                <th className="py-2 pr-1.5 sm:pr-3">바로 재면 0의 확률</th>
                <th className="py-2">H 뒤에 재면 0의 확률</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">0도</td><td className="py-2 pr-1.5 sm:pr-3">50%</td><td className="py-2">100%</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">60도</td><td className="py-2 pr-1.5 sm:pr-3">50%</td><td className="py-2">75%</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">90도</td><td className="py-2 pr-1.5 sm:pr-3">50%</td><td className="py-2">50%</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">120도</td><td className="py-2 pr-1.5 sm:pr-3">50%</td><td className="py-2">25%</td></tr>
              <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">180도</td><td className="py-2 pr-1.5 sm:pr-3">50%</td><td className="py-2">0%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 첫 줄과 마지막 줄은 1절의 A와 B에 해당한다. 상대 위상이 각각 0도와 180도다. 90도에서는 H를 거쳐도 반반이다. 270도에서도 반반이라 이 방법만으로는 둘을 구별하지 못한다. 6절의 구에서 두 점을 가려낼 다른 측정 방향을 찾아보자.
          </p>
          <p className="leading-7">
            실제 장치에서는 마이크로파나 레이저 펄스의 위상과 지속 시간으로 각도를 조절한다. 제어 신호의 위상이 흔들리면 계산에 오류가 생길 수 있다.
          </p>
        </div>
      </section>

      <section id="global" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 두 진폭을 같은 각도로 돌려도 왜 확률은 그대로일까?</h2>
        <ShortExplainer spec={GLOBAL} />

        <div className={PROSE}>
          <p className="leading-7">
            두 화살표를 같은 각도로 돌리면 두 진폭 사이의 각도는 그대로다. 두 진폭에 공통으로 붙는 위상을 전역 위상이라고 한다. 어떤 연산과 측정을 이어 붙여도 전역 위상만 바꿔서는 결과의 확률을 바꿀 수 없다.
          </p>
          <p className="leading-7">
            (1÷√2, 1÷√2)의 두 진폭에 모두 −1을 곱해 (−1÷√2, −1÷√2)로 만들자. H는 선형 연산이므로 먼저 곱한 −1이 결과에도 그대로 곱해진다. H를 거친 상태는 (−1, 0)이다. 첫째 진폭의 크기를 제곱하면 여전히 1이므로 측정 결과는 항상 0이다.
          </p>
          <p className="leading-7">
            둘째 진폭에만 −1을 곱하면 (1÷√2, −1÷√2)가 된다. 앞서 본 B이므로 H를 거치면 항상 1이 나온다. 둘 다 부호를 바꿀 때와 달리 한쪽만 바꾸면 두 진폭 사이의 각도인 상대 위상이 달라진다.
          </p>
          <p className="leading-7">
            상태를 구별하는 데 독립적으로 정할 수 있는 값은 몇 개일까? 복소수 두 개를 적는 데 실수 네 개가 든다. 길이를 1로 고정하고 전역 위상을 빼면 두 값이 남는다. 두 결과의 확률 비율과 상대 위상이다. 이 두 값으로 구 위의 점을 정할 수 있다.
          </p>
        </div>
      </section>

      <section id="bloch" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 블로흐 구에서 큐비트 하나를 점으로 나타낸다</h2>
        <ShortExplainer spec={BLOCH_SPHERE_SHORT} />

        <div className={PROSE}>
          <p className="leading-7">
            큐비트 하나의 순수 상태를 (cos(θ÷2), e^(iφ)·sin(θ÷2))로 적으면 각도 두 개로 구 표면의 한 점을 정할 수 있다. θ(세타)는 북극에서 내려온 각도이고 φ는 적도를 따라 돈 각도다. 이 구를 블로흐 구라고 한다.
          </p>
          <p className="leading-7">
            북극이 0, 남극이 1이다. 상태 A인 (1÷√2, 1÷√2)는 θ가 90도이고 φ가 0도인 적도 앞쪽 점이다. 상태 B는 φ가 180도인 적도 뒤쪽 점이다. 북남 축으로 재면 확률은 같아도 두 점은 구에서 서로 정반대에 있다.
          </p>
          <p className="leading-7">
            식에 θ÷2가 들어 있어서 구 위의 각도는 상태 벡터 사이 각도의 두 배다. 0과 1은 서로 직각인 상태 벡터인데 구에서는 북극과 남극으로 180도 떨어져 있다. 구 위에서 정반대인 두 점이 곧 완전히 구별되는 상태다.
          </p>
        </div>

        <div className={PROSE}>
          <p className="leading-7">
            게이트는 구 위의 점을 돌린다. X는 북극과 남극을 맞바꾼다. Z는 경도만 반 바퀴 돌려 적도 앞뒤 두 점을 맞바꾼다. H는 비스듬한 축을 중심으로 반 바퀴 돌려 북극과 적도 앞쪽 점을 바꾼다. 처음에 A와 B가 H를 거쳐 0과 1로 갈린 것도 두 점이 각각 북극과 남극으로 갔기 때문이다.
          </p>
          <p className="leading-7">
            경도가 90도인 적도 위의 점은 (1÷√2, i÷√2)다. H를 거쳐도 반반이던 표의 90도 줄이 이 점이다. 270도인 점과 구별하려면 옆으로 난 축을 따라 측정해야 한다.
          </p>
          <p className="leading-7">
            블로흐 구 하나로 그릴 수 있는 범위는 큐비트 하나다. 얽힌 큐비트 둘의 상태 전체는 구 두 개만으로 그릴 수 없다. 얽힘 편에서는 그 이유를 살펴본다.
          </p>
        </div>
        <BlochSphere3D
          title="구 위의 점을 게이트로 돌려 보기"
          description="상태를 고르고 X, Z, H를 걸면 구가 파란 축을 중심으로 돈다. 가로로 끌면 시점이 돌아가고, 점선의 길이에서 북남 축으로 잴 때의 확률이 나온다."
          note="이상적인 게이트의 회전이다. 위쪽이 북극(0), 화면 쪽이 앞(적도 앞), 오른쪽이 옆이다."
          presets={["zero", "one", "plus", "minus", "side", "tilt"]}
          gates={["X", "Z", "H"]}
          initial="zero"
          ariaLabel="블로흐 구 위의 상태 화살표와 X, Z, H 게이트에 따른 회전"
        />
        <ProgressiveDetail
          title="구 안쪽의 점은 어떤 상태일까?"
          preview="잡음이 섞인 혼합 상태는 화살표가 짧아져 구 안쪽에 놓인다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              지금까지 본 순수 상태는 구 표면에 있다. 환경과 얽혀 위상 정보가 흐려지면 화살표가 짧아져 구 안쪽으로 들어온다. 중심에 가까울수록 어느 축으로 재도 반반에 가깝다. 에너지 완화 시간 T1은 바닥 상태 쪽으로 돌아가는 데 걸리는 시간의 척도다. 위상 결맞음 시간 T2는 적도 방향의 성분이 줄어드는 시간의 척도다. 구체적인 수치는 장치 편에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
