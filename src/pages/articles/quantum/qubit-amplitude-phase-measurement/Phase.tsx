import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import BlochSphere3D from "@/components/viz/quantum/BlochSphere3D";
import { BLOCH_SPHERE_SHORT } from "./viz/bloch.shorts";
import PhaseArrowsViz from "./viz/PhaseArrowsViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(phase) → 2(global) → 3(bloch). 숫자는 ../qubit-amplitude-phase-measurement.tsx 머리 주석의 공유 숫자. */
export default function Phase() {
  return (
    <>
      <section id="phase" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 복소 진폭에서는 두 진폭 사이의 각도가 다음 게이트 뒤의 확률을 정합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            음수는 각도가 180도인 복소수입니다. 복소수는 평면의 화살표이고 길이가 크기, 기준 방향에서 돈 각도가 위상입니다. 진폭을 복소수로 넓히면 부호 둘만 있던 자리에 0도에서 360도까지의 연속값이 들어옵니다.
          </p>
          <p className="leading-7">
            상태를 (1÷√2, e^(iφ)÷√2)로 쓰겠습니다. 두 진폭의 크기는 같게 두고 둘째 진폭만 각도 φ(파이)만큼 돌린 것이며, 바로 재면 φ와 무관하게 0과 1이 반반입니다. 각도는 H 게이트를 걸어야 보입니다.
          </p>
          <p className="leading-7">
            H 뒤의 0 진폭은 두 화살표를 더한 것이라, 크기가 같은 화살표 둘을 각도 φ만큼 벌려 더한 길이가 결과를 정합니다. 계산하면 0이 나올 확률은 cos²(φ÷2)입니다. φ가 0도면 두 화살표가 겹쳐 확률 1이고 180도면 서로 지워져 확률 0입니다.
          </p>
        </div>
        <PhaseArrowsViz />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">둘째 진폭의 각도 φ</th>
                <th className="py-2 pr-3">바로 재면 0의 확률</th>
                <th className="py-2">H 뒤에 재면 0의 확률</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">0도</td><td className="py-2 pr-3">50%</td><td className="py-2">100%</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">60도</td><td className="py-2 pr-3">50%</td><td className="py-2">75%</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">90도</td><td className="py-2 pr-3">50%</td><td className="py-2">50%</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">120도</td><td className="py-2 pr-3">50%</td><td className="py-2">25%</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">180도</td><td className="py-2 pr-3">50%</td><td className="py-2">0%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 위쪽 줄과 아래쪽 줄이 앞 절의 두 상태(0도와 180도)입니다. 90도 줄이 흥미로운 이유는 H 뒤에도 반반이라 이 측정 하나로는 90도와 270도를 구별하지 못한다는 점이고, 구별하려면 다른 방향으로 재야 합니다. 6절의 구가 그 방향을 보여 줍니다.
          </p>
          <p className="leading-7">
            이 각도는 실제 장치에서 마이크로파나 레이저 펄스의 위상과 지속 시간으로 정해집니다. 그래서 제어 신호의 위상이 흔들리면 그대로 계산 오류가 됩니다.
          </p>
        </div>
      </section>

      <section id="global" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 두 진폭을 함께 돌린 각도는 어떤 측정으로도 보이지 않습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            각도가 이렇게 중요한데 상태를 구별하는 데 쓰이지 않는 각도가 하나 있습니다. 두 진폭에 같은 각도를 한꺼번에 곱하는 것을 전역 위상이라 하며, 이 변화는 어떤 연산과 어떤 측정을 이어 붙여도 결과 확률을 바꾸지 못합니다.
          </p>
          <p className="leading-7">
            작은 예로 (1÷√2, 1÷√2)에 −1을 곱한 (−1÷√2, −1÷√2)를 봅니다. 연산은 진폭에 선형으로 작용하므로 H 게이트 뒤에는 (−1, 0)이 되고 크기의 제곱은 여전히 1이라 &ldquo;항상 0&rdquo;입니다. 곱한 −1이 끝까지 따라다니기만 합니다.
          </p>
          <p className="leading-7">
            반면 한쪽 진폭만 바꾼 (1÷√2, −1÷√2)는 앞 절의 두 번째 상태이고 H 뒤에 항상 1이 됩니다. 부호를 둘 다 바꾸면 같은 상태, 하나만 바꾸면 다른 상태입니다. 의미가 있는 것은 두 진폭 사이의 상대 위상뿐입니다.
          </p>
          <p className="leading-7">
            이 사실 때문에 상태의 자유도가 줄어듭니다. 복소수 두 개는 실수 네 개인데 길이 조건 하나와 전역 위상 하나를 빼면 자유로운 값이 둘, 즉 확률 비율과 상대 위상만 남습니다. 다음 절의 구가 이 둘을 그림으로 옮긴 것입니다.
          </p>
        </div>
      </section>

      <section id="bloch" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 블로흐 구: 큐비트 하나의 모든 상태는 구 표면의 점입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            남은 두 값을 각도 둘로 쓰면 구가 됩니다. 상태를 (cos(θ÷2), e^(iφ)·sin(θ÷2))로 쓰면 θ(세타)는 북극에서 내려온 각이고 φ는 적도를 따라 돈 각입니다. 이 구를 블로흐 구라 합니다.
          </p>
          <p className="leading-7">
            북극이 0, 남극이 1입니다. 앞 절의 (1÷√2, 1÷√2)는 θ가 90도이고 φ가 0도인 적도 앞쪽 점이고, 두 번째 상태는 φ가 180도인 적도 뒤쪽 점입니다. 위도가 같아 확률은 같고 구 위에서는 정반대 편입니다.
          </p>
          <p className="leading-7">
            식의 θ÷2 때문에 구 위의 각도는 상태 벡터 사이의 각도의 두 배입니다. 0과 1은 서로 직각인 상태 벡터인데 구에서는 북극과 남극으로 180도 떨어져 있고, 구 위에서 정반대인 두 점이 완전히 구별되는 상태입니다.
          </p>
        </div>
        <ShortExplainer spec={BLOCH_SPHERE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이제 게이트를 회전으로 읽을 수 있습니다. X는 북극과 남극을 맞바꾸고, Z는 경도만 반 바퀴 돌려 적도의 두 점을 맞바꾸며, H는 북극을 적도 앞쪽 점으로 보내는 비스듬한 반 바퀴입니다. 처음 두 상태가 H 뒤에 극으로 갈린 것도 적도 앞뒤 점이 H에서 각각 북극과 남극으로 가기 때문입니다.
          </p>
          <p className="leading-7">
            적도 위에서 경도가 90도인 점도 있습니다. (1÷√2, i÷√2)이고 H 뒤에 반반이 나오는 표의 90도 줄이 이 점입니다. 이 점을 구별하려면 앞뒤 축이 아닌 옆 축으로 재야 합니다.
          </p>
          <p className="leading-7">
            한계도 분명합니다. 블로흐 구는 큐비트 하나짜리 그림이고, 얽힌 큐비트 둘은 구 두 개로 그릴 수 없습니다. 이 한계가 다음 글의 출발점입니다.
          </p>
        </div>
        <BlochSphere3D
          title="구 위의 점을 게이트로 돌려 보기"
          description="상태를 고르고 X, Z, H를 걸면 구가 파란 축을 중심으로 도는 모습이 보입니다. 가로로 끌면 시점이 돌아가고, 점선의 길이가 북남 축으로 잴 때의 확률을 정합니다."
          note="이상적인 게이트의 회전입니다. 위쪽이 북극(0), 화면 쪽이 앞(적도 앞), 오른쪽이 옆입니다."
          presets={["zero", "one", "plus", "minus", "side", "tilt"]}
          gates={["X", "Z", "H"]}
          initial="zero"
          ariaLabel="블로흐 구 위의 상태 화살표와 X, Z, H 게이트에 따른 회전"
        />
        <ProgressiveDetail
          title="구 안쪽의 점은 무엇인가"
          preview="잡음이 섞인 상태는 화살표가 짧아져 구 안쪽에 놓입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              지금까지의 상태는 모두 구 표면에 있었습니다. 환경과 섞여 위상 정보가 흐려지면 화살표가 짧아져 구 안쪽에 놓이고, 중심에 가까울수록 어느 축으로 재도 반반에 가깝습니다. 하드웨어 사양의 에너지 완화 시간 T1은 화살표가 바닥 상태 쪽으로 끌려가는 속도, 위상 결맞음 시간 T2는 적도 위 화살표가 중심축으로 쪼그라드는 속도로 읽을 수 있습니다. 구체적인 수치는 하드웨어 글에서 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
