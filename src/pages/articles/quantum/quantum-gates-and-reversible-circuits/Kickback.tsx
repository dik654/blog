import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import BlochSphere3D from "@/components/viz/quantum/BlochSphere3D";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { PHASE_KICKBACK_SHORT } from "./viz/kickback.shorts";
import { KICKBACK_CELLS, KICKBACK_VARIANTS } from "./viz/kickback-cells.amp";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: phase-kickback(판정 회로와 위상 되차기) → clifford-t(Clifford와 T). 숫자는 ../quantum-gates-and-reversible-circuits.tsx 머리 주석. */
export default function Kickback() {
  return (
    <>
      <section id="phase-kickback" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 판정 회로는 답을 적지 않고 정답 칸의 부호만 바꿉니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Grover 탐색을 설명하는 글은 &quot;정답 칸의 부호만 바꾼다&quot;고 쓰고 넘어갑니다(<Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#mechanism">네 칸으로 끝까지 계산한 예</Link>가 있습니다). 이 부호 바꾸기를 회로로 만드는 것이 위상 되차기이고, 앞 절의 가역 계산이 그 재료입니다.
          </p>
          <p className="leading-7">
            판정 회로는 x를 받아 f(x)가 1이면 보조 줄을 뒤집는 가역 회로입니다. 보조 줄이 0 또는 1로 정해져 있다면 f(x)의 값을 거기에 적는 것이지만, 보조 줄을 (0.71, −0.71) 상태로 준비해 두면 같은 회로가 전혀 다른 일을 합니다.
          </p>
        </div>
        <ShortExplainer spec={PHASE_KICKBACK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            열쇠는 (0.71, −0.71)을 뒤집으면 (−0.71, 0.71)이 되고 이것이 원래 상태에 −1을 곱한 것과 같다는 사실입니다. 보조 줄은 뒤집혀도 처음 상태 그대로이고, 곱해진 −1은 어딘가 남아야 하는데 그곳이 f(x)=1인 x의 진폭입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · CNOT 하나가 Z가 되는 장면"
          question="입력이 (0.71, 0.71), 보조 줄이 (0.71, −0.71)이고 f(x)=x일 때 CNOT 한 번으로 무엇이 바뀌나요?"
          scope="설명용 값입니다. 칸 순서는 (입력, 보조) = 00, 01, 10, 11이고 CNOT의 제어가 입력, 대상이 보조입니다. 소수 둘째 자리 반올림."
          steps={[
            {
              label: "시작 상태의 네 칸",
              expression: "0.71 × 0.71, 0.71 × (−0.71), ...",
              result: "(0.5, −0.5, 0.5, −0.5)",
              reason: "두 줄의 진폭을 곱해 네 칸을 만듭니다. 보조 줄의 −가 입력 0과 1 양쪽에 똑같이 붙어 있습니다.",
            },
            {
              label: "CNOT: 10과 11을 맞바꿈",
              expression: "(0.5, −0.5, 0.5, −0.5) → (0.5, −0.5, −0.5, 0.5)",
              result: "(0.5, −0.5, −0.5, 0.5)",
              reason: "f(x)=x이므로 입력이 1인 칸만 보조가 뒤집힙니다. 이 한 번이 판정 회로 전체입니다.",
            },
            {
              label: "다시 두 줄의 곱으로 읽기",
              expression: "입력 (0.71, −0.71) × 보조 (0.71, −0.71)",
              result: "입력 쪽이 (0.71, −0.71)",
              reason: "보조 줄은 (0.71, −0.71) 그대로이고 입력의 1 칸만 부호가 바뀌었습니다. 입력에 Z를 건 것과 같습니다.",
            },
          ]}
          conclusion="보조 줄을 마이너스 상태로 두면 'f(x)=1이면 뒤집기'가 'f(x)=1인 x의 진폭에 −1 곱하기'로 바뀌고, 보조 줄은 그대로입니다."
          caveats={["f가 한 비트의 항등 함수라 계산이 짧습니다. 일반 f에서도 |x⟩ 칸이 (−1)^f(x)배가 된다는 같은 결론이 나옵니다."]}
        />
        <AmplitudeStepViz
          title="CNOT 한 번이 입력의 1 쪽 두 칸에 −1을 곱합니다"
          description="입력 (0.71, 0.71), 보조 (0.71, −0.71)로 만든 네 칸이 CNOT 뒤에 어떻게 바뀌는지 봅니다."
          note="설명용 값이며 칸 이름은 (입력, 보조)입니다."
          cells={KICKBACK_CELLS}
          variants={KICKBACK_VARIANTS}
          ariaLabel="위상 되차기에서 CNOT 앞뒤의 네 칸 진폭"
        />
        <div className={PROSE}>
          <p className="leading-7">
            이렇게 만든 판정은 Grover뿐 아니라 다음 글의 알고리즘들도 씁니다. 숨은 비트열 문제에서는 f(x)가 두 비트열의 겹침이라 CNOT 몇 개로 끝나고, Grover에서는 f가 복잡해집니다.
          </p>
          <p className="leading-7">
            예를 들어 AES 키를 찾으려 한다면 판정 회로는 키 후보로 암호화를 한 번 돌려 알려진 평문의 암호문과 비교하고 같으면 보조 줄을 뒤집은 다음, 쓰레기를 지우려 암호화를 거꾸로 한 번 더 돌립니다. 한 번의 반복이 AES 두 번이라는 사실이 제곱근 이득의 실제 단위를 정합니다.
          </p>
        </div>
      </section>

      <section id="clifford-t" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. Clifford 게이트는 고전이 따라 하고 T가 그 벽을 넘습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            게이트의 종류는 무한한데 장치가 가진 것은 몇 개뿐입니다. 위상을 돌리는 게이트가 그 몇 개를 이해하는 열쇠입니다. Z는 1 칸의 진폭을 180도 돌리고(부호 반전), S는 90도, T는 45도 돌립니다. T를 두 번이면 S이고 S를 두 번이면 Z이며, T를 여덟 번 걸면 360도라 아무 일도 없습니다.
          </p>
          <p className="leading-7">
            H, S, CNOT 셋으로 만들 수 있는 회로를 Clifford 회로라고 부릅니다. 벨 상태를 만들고 오류를 정정하는 회로가 대부분 여기에 속하지만, Clifford 회로만으로는 고전 컴퓨터가 큐비트 수의 다항식 시간에 그대로 따라 계산할 수 있다는 정리(Gottesman–Knill)가 있습니다.
          </p>
          <p className="leading-7">
            여기에 T를 하나 더하면 어떤 계산이든 원하는 정밀도로 근사할 수 있게 됩니다. 보조 큐비트 없이 z축 회전 하나를 오차 ε로 근사하는 데 드는 T는 약 3·log₂(1/ε)개라고 한 연구가 보고합니다(저자 평가). 오차를 1/1,000에서 1/1,000,000으로 줄여도 약 30개에서 60개로 두 배가 될 뿐입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">게이트</th>
                <th className="py-2 pr-3">1 칸을 돌리는 각도</th>
                <th className="py-2">분류</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">Z</td>
                <td className="py-2 pr-3">180도</td>
                <td className="py-2">Clifford</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">S</td>
                <td className="py-2 pr-3">90도</td>
                <td className="py-2">Clifford</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">T</td>
                <td className="py-2 pr-3">45도</td>
                <td className="py-2">Clifford가 아님(따로 센다)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BlochSphere3D
          eyebrow="3D · 위상을 돌리는 게이트"
          title="Z, S, T는 같은 축을 180도, 90도, 45도 돕니다"
          description="적도 앞 점에서 시작해 Z, S, T를 걸어 보세요. 세 게이트는 모두 북남 축을 중심으로 돌 뿐이라 북남 축으로 잴 확률은 그대로이고, 도는 각도만 다릅니다."
          note="이상적인 게이트의 회전입니다. T를 여덟 번 걸면 360도라 제자리로 돌아옵니다."
          presets={["plus", "side", "tilt"]}
          gates={["Z", "S", "T"]}
          initial="plus"
          ariaLabel="블로흐 구 위의 상태가 Z, S, T에 따라 북남 축 둘레로 도는 모습"
        />
        <div className={PROSE}>
          <p className="leading-7">
            Toffoli는 Clifford 게이트와 T 일곱 개로 분해되는 구성이 교과서에 실려 있어서(설명용으로 7개로 둡니다), 앞 절의 8입력 AND는 13 × 7 = 91개의 T를 뜻합니다. 보조 줄을 더 쓰면 T를 줄이는 구성이 알려져 있지만 정확한 개수는 이 글에서 원문을 열어 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            이 구분이 실무에서 중요한 이유는 오류 정정이 붙은 컴퓨터에서 Clifford 게이트는 상대적으로 싸고 T와 Toffoli는 따로 만든 특수한 상태를 소비해야 해서 비싸다고 알려져 있기 때문입니다. 자원 추정서의 핵심 숫자가 &quot;Toffoli 몇 개&quot;로 적히는 이유이고, 그 비용 구조는 오류 정정을 다루는 글에서 이어집니다.
          </p>
          <p className="leading-7">
            그래서 &quot;양자 우위는 얽힘에서 온다&quot;는 말은 절반만 맞습니다. 얽힘을 아무리 많이 만들어도 Clifford만 쓰면 고전 컴퓨터가 계산하고, 고전이 못 따라오게 만드는 재료는 T 쪽에서 옵니다. 다음 글은 이 재료로 간섭을 설계하는 첫 알고리즘들입니다.
          </p>
        </div>
      </section>
    </>
  );
}
