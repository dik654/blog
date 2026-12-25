import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import BlochSphere3D from "@/components/viz/quantum/BlochSphere3D";
import { UNCOMPUTE_SHORT } from "./viz/uncompute.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(실무 장면과 역계산 쇼츠) → gate-matrix(게이트는 길이를 보존하는 행렬). 숫자는 ../quantum-gates-and-reversible-circuits.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 고전 코드의 if 한 줄은 양자 회로에서 무엇이 될까요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            고전 코드에 &quot;a와 b와 c가 모두 1이면 결과 비트를 뒤집는다&quot;는 한 줄이 있다고 해 봅시다. 이 줄을 양자 회로로 옮기려는 순간 규칙이 둘 생깁니다. 입력을 지울 수 없고, 계산하느라 쓴 임시 값을 남겨 둘 수도 없습니다.
          </p>
          <p className="leading-7">
            양자컴퓨터를 소개하는 글에서 &quot;회로&quot;라는 말은 자주 나오지만 회로가 하는 일은 대개 그림 한 장으로 넘어갑니다. 이 글은 그 그림을 읽는 법을 다룹니다. 게이트가 무엇이어야 하는지, 고전 계산을 어떻게 옮기는지, 어떤 게이트가 비싸서 따로 세는지입니다.
          </p>
          <p className="leading-7">
            <Link to="/cs/quantum/qubit-amplitude-phase-measurement">큐비트 한 개의 진폭과 위상</Link>, <Link to="/cs/quantum/entanglement-no-cloning-teleportation">큐비트 여러 개의 얽힘</Link>을 이미 읽었다면 바로 이어집니다. 읽지 않았다면 이 글의 계산은 진폭을 두 숫자로 적는 것만 알면 따라갈 수 있습니다.
          </p>
          <p className="leading-7">
            암호를 위협하는 쪽이 궁금해서 오셨다면 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자컴퓨터가 바꾸는 계산과 암호 위험</Link>이 입구이고, 이 글은 그 글에서 &quot;정답 칸의 부호만 바꾼다&quot;고 한 줄로 지나간 부분을 회로로 풀어 줍니다.
          </p>
        </div>
        <ShortExplainer spec={UNCOMPUTE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림이 보이는 핵심은 둘입니다. 고전 AND는 입력 둘에서 출력 하나를 내므로 되돌릴 수 없어서, 양자에서는 입력을 그대로 두고 결과를 새 줄에 옮겨 적습니다. 그 과정에서 남는 중간값은 계산을 거꾸로 돌려 비워야 합니다.
          </p>
          <p className="leading-7">
            비우지 않으면 중간값이 &quot;입력이 어느 갈래였는지&quot;를 기억해 버려 간섭이 깨집니다. 이 글 4절에서 숫자로 확인하고, 간섭 자체는 <Link to="/cs/quantum/interference-and-first-quantum-algorithms">다음 글</Link>이 이어 받습니다.
          </p>
        </div>
        <ContentBoundary article="quantum-gates-and-reversible-circuits" />
      </section>

      <section id="gate-matrix" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 게이트는 길이를 바꾸지 않는 행렬이라 되돌릴 수 있습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트 하나의 상태는 진폭 두 개 (α, β)이고 α²과 β²의 합이 1이어야 합니다(복소수 진폭이면 절댓값의 제곱의 합입니다). 게이트는 이 두 숫자에 곱하는 2×2 행렬이고, 곱한 뒤에도 합이 1이어야 하므로 아무 행렬이나 쓸 수 없습니다.
          </p>
          <p className="leading-7">
            합을 1로 지키는 행렬은 길이를 보존하는 행렬이라 부르고 양자 쪽에서는 유니터리라 합니다. 이런 행렬은 반드시 역행렬이 있어서 결과에서 입력을 거꾸로 계산할 수 있습니다. 모든 양자 게이트는 되돌릴 수 있다는 규칙이 여기서 나옵니다.
          </p>
          <p className="leading-7">
            행렬 곱셈이 낯설다면 <Link to="/cs/ai/math-matrices-svd">행렬과 선형 변환</Link>, 복소수 진폭이 낯설다면 <Link to="/cs/ai/math-complex-numbers-oscillations">복소수와 진동</Link>을 먼저 보세요. 이 글의 계산은 실수 진폭만으로 충분합니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">게이트</th>
                <th className="py-2 pr-3">(α, β)가 바뀌는 방식</th>
                <th className="py-2">하는 일</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">X</td>
                <td className="py-2 pr-3">(α, β) → (β, α)</td>
                <td className="py-2">0과 1을 맞바꿈(NOT)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Z</td>
                <td className="py-2 pr-3">(α, β) → (α, −β)</td>
                <td className="py-2">1 칸의 부호만 뒤집음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">H</td>
                <td className="py-2 pr-3">(α, β) → ((α+β)/√2, (α−β)/√2)</td>
                <td className="py-2">0·1 상태와 합·차 상태를 오감</td>
              </tr>
            </tbody>
          </table>
        </div>
        <BlochSphere3D
          title="X, Z, H는 구를 어느 축으로 돌리나"
          description="상태를 고르고 게이트를 걸어 보세요. 게이트마다 파란 회전축이 다르고, 구를 돌려도 화살표의 길이는 그대로입니다. 길이를 보존하는 변환이 곧 회전이기 때문입니다."
          note="이상적인 게이트의 회전입니다. 위쪽이 북극(0), 화면 쪽이 앞, 오른쪽이 옆입니다. 구의 해석은 큐비트 하나 글의 6절에 있습니다."
          presets={["zero", "plus", "tilt"]}
          gates={["X", "Z", "H"]}
          initial="zero"
          ariaLabel="블로흐 구 위의 상태가 X, Z, H에 따라 회전하는 모습"
        />
        <CalculationWalkthrough
          title="계산 장부 · 게이트가 허용되는 조건"
          question="진폭 (0.6, 0.8)에 H를 걸면 길이가 보존되고, 한 칸을 지우는 행렬은 왜 게이트가 될 수 없나요?"
          scope="설명용 값입니다. 0.6² + 0.8² = 0.36 + 0.64 = 1인 상태를 씁니다. 반올림은 소수 둘째 자리입니다."
          steps={[
            {
              label: "H를 건 뒤의 두 진폭",
              expression: "(0.6 + 0.8)/1.414, (0.6 − 0.8)/1.414",
              result: "(0.99, −0.14)",
              reason: "합과 차를 √2로 나눕니다. 0.8 쪽이 더 커서 차가 음수가 됩니다.",
            },
            {
              label: "길이 확인",
              expression: "0.99² + 0.14²",
              result: "0.98 + 0.02 = 1",
              reason: "확률의 합이 1로 유지되므로 허용되는 변환입니다.",
            },
            {
              label: "H를 한 번 더",
              expression: "(0.99 − 0.14)/1.414, (0.99 + 0.14)/1.414",
              result: "(0.6, 0.8)",
              reason: "H를 두 번 걸면 원래대로 돌아옵니다. 그래서 H의 역행렬은 H 자신입니다.",
            },
            {
              label: "허용되지 않는 예",
              expression: "(α, β) → (α, 0)",
              result: "(0.6, 0): 0.36",
              reason: "1 칸을 지우면 확률의 합이 0.36으로 줄고, (0.6, 0.8)과 (0.6, 0.5)가 같은 결과로 가므로 되돌릴 수도 없습니다.",
            },
          ]}
          conclusion="길이를 지키는 행렬은 되돌릴 수 있고, 한 칸을 지우는 행렬은 둘 다 어깁니다. 고전 AND가 양자에서 그대로 안 되는 것과 같은 이유입니다."
          caveats={["복소수 진폭에서는 제곱 대신 절댓값의 제곱을 더합니다.", "X·Z·H 외에 위상을 돌리는 S와 T가 있고 6절에서 다룹니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            회로도는 이 행렬들을 늘어놓은 그림입니다. 가로선 하나가 큐비트 하나이고 왼쪽에서 오른쪽이 시간 순서이며, 선 위의 상자가 게이트, 맨 끝의 계기판이 측정입니다. 선은 전선이 아니라 큐비트가 겪는 일의 순서라고 읽으면 됩니다.
          </p>
          <p className="leading-7">
            이 그림은 하드웨어 배선도가 아닙니다. 실제로는 한 자리에 가만히 있는 큐비트에 펄스를 차례로 쏘고, 컴파일러가 회로의 게이트를 그 장치가 기본으로 제공하는 게이트로 바꿉니다. 다음 절은 두 큐비트가 엮이는 게이트를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
