import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { CNOT_CELLS, CNOT_VARIANTS } from "./viz/cnot-cells.amp";
import { GARBAGE_CELLS, GARBAGE_VARIANTS } from "./viz/garbage-cells.amp";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: cnot-bell(두 큐비트 게이트) → reversible(가역 계산과 역계산). 숫자는 ../quantum-gates-and-reversible-circuits.tsx 머리 주석. */
export default function Reversible() {
  return (
    <>
      <section id="cnot-bell" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 두 큐비트를 엮는 CNOT은 네 칸 중 두 칸을 맞바꿉니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            큐비트 둘의 상태는 00, 01, 10, 11 네 칸의 진폭 목록입니다. CNOT은 첫째 큐비트(제어)가 1일 때만 둘째 큐비트(대상)를 뒤집는 게이트라서, 제어가 1인 10과 11 두 칸의 진폭을 서로 맞바꾸고 앞의 두 칸은 그대로 둡니다.
          </p>
          <p className="leading-7">
            이것만으로 두 큐비트가 엮입니다. 둘 다 0으로 시작해 (1, 0, 0, 0)인 상태에서 첫째에 H를 걸면 00 칸과 10 칸이 0.71씩 나눠 가져 (0.71, 0, 0.71, 0)이 됩니다. 여기에 CNOT을 걸면 10 칸의 0.71이 11 칸으로 가서 (0.71, 0, 0, 0.71)이 됩니다.
          </p>
          <p className="leading-7">
            결과는 00이거나 11이고 01과 10은 나오지 않습니다. 두 큐비트를 따로따로 적을 수 없는 이 상태가 벨 상태이며, 왜 쪼개지지 않는지는 <Link to="/cs/quantum/entanglement-no-cloning-teleportation">얽힘 글</Link>의 2×2 판별로 확인합니다. 여기서는 게이트 두 개로 만들어진다는 것만 봅니다.
          </p>
        </div>
        <AmplitudeStepViz
          title="CNOT은 칸을 옮기고 CZ는 한 칸의 부호만 바꿉니다"
          description="게이트마다 네 칸의 진폭이 어떻게 바뀌는지 단계별로 봅니다. 위로 선 막대는 +, 아래로 처진 막대는 −이고 점선 틀은 바로 앞 단계입니다."
          note="설명용 값이며 0.71은 1÷√2의 반올림입니다."
          cells={CNOT_CELLS}
          variants={CNOT_VARIANTS}
          ariaLabel="CNOT과 CZ가 두 큐비트 네 칸의 진폭을 바꾸는 과정"
        />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">게이트</th>
                <th className="py-2 pr-3">누가 조건인가</th>
                <th className="py-2">진폭 목록에서 하는 일</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">CNOT</td>
                <td className="py-2 pr-3">제어 1개</td>
                <td className="py-2">네 칸 중 10과 11을 맞바꿈</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">CZ</td>
                <td className="py-2 pr-3">두 큐비트가 대칭</td>
                <td className="py-2">11 칸의 부호만 뒤집음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Toffoli</td>
                <td className="py-2 pr-3">제어 2개</td>
                <td className="py-2">여덟 칸 중 110과 111을 맞바꿈(AND를 되돌릴 수 있게 만든 것)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            실무에서는 이 게이트들이 하드웨어가 기본으로 주는 게이트가 아닐 수 있다는 점이 중요합니다. 2026년 12월 기준으로 초전도 장치는 CZ 계열, 이온 장치는 빛으로 이온 둘을 엮는 게이트, 중성 원자 장치는 들뜬 원자끼리의 상호작용을 쓰는 CZ를 기본으로 두는 구성이 흔하고, 컴파일러가 회로를 그 게이트로 다시 씁니다.
          </p>
          <p className="leading-7">
            더 큰 비용은 연결성에서 옵니다. 큐비트가 한 줄로 이어져 이웃끼리만 게이트를 걸 수 있다고 가정하면(설명용 가정), 위치 0과 위치 4의 큐비트가 CNOT 하려면 한쪽을 세 칸 옮겨야 합니다. SWAP 하나가 CNOT 셋이므로 3 × 3 = 9개를 쓰고 목적 CNOT 1개를 더해 두 큐비트 게이트가 모두 10개입니다.
          </p>
          <p className="leading-7">
            회로에 적힌 게이트 하나가 장치에서는 열 개가 될 수 있다는 뜻이고, 그래서 연결이 촘촘한 장치(이온·중성 원자)와 이웃만 이어진 장치(초전도)를 비교할 때 게이트 수가 같이 나옵니다. 다음 절은 고전 함수를 이 게이트들로 옮기는 방법입니다.
          </p>
        </div>
      </section>

      <section id="reversible" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 계산에 쓴 보조 큐비트는 거꾸로 돌려 0으로 되돌립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            고전 함수 f(x)를 양자 회로에 넣는 표준 방법은 입력을 지우지 않고 결과를 새 줄에 XOR로 적는 것입니다. (x, y)를 (x, y⊕f(x))로 바꾸면 입력 x가 남아 있으므로 거꾸로 돌릴 수 있고, y가 0에서 시작했다면 y에 f(x)가 그대로 적힙니다.
          </p>
          <p className="leading-7">
            함수 안에서 AND가 둘 이상 이어지면 중간값을 담을 보조 큐비트가 필요합니다. Toffoli는 제어를 둘만 받으므로 a·b·c를 한 번에 못 계산하고, a·b를 보조 줄 w에 먼저 적은 뒤 w와 c를 제어로 삼아 결과 줄을 뒤집는 사다리를 만듭니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · a·b·c를 가역 회로로"
          question="세 입력 a, b, c가 모두 1일 때 결과 줄을 뒤집는 회로에서 보조 줄과 게이트 수는 얼마나 필요한가요?"
          scope="설명용 구성입니다. 입력 a=b=c=1, 보조 줄 w=0, 결과 줄 out=0에서 시작하고 Toffoli만 씁니다. 게이트 하나의 비용은 같다고 두고 개수만 셉니다."
          steps={[
            {
              label: "계산: w에 a·b를 적음",
              expression: "w = 0 ⊕ (1·1)",
              result: "w = 1",
              reason: "Toffoli 1번. 제어가 a와 b이고 대상이 w입니다. 여기까지가 계산입니다.",
            },
            {
              label: "사용: 결과 줄을 뒤집음",
              expression: "out = 0 ⊕ (w·c) = 0 ⊕ (1·1)",
              result: "out = 1",
              reason: "Toffoli 2번. 제어가 w와 c이고 대상이 out입니다. 답은 여기서 결과 줄에 적혔습니다.",
            },
            {
              label: "역계산: w를 지움",
              expression: "w = 1 ⊕ (1·1)",
              result: "w = 0",
              reason: "Toffoli 3번. 1번과 똑같은 게이트를 한 번 더 걸어 w를 0으로 되돌립니다. 입력 a, b, c와 결과 out은 건드리지 않습니다.",
            },
            {
              label: "입력이 하나라도 0이면",
              expression: "a=1, b=1, c=0",
              result: "w: 0→1→0, out = 0",
              reason: "w는 같은 경로로 켜졌다 꺼지고 결과 줄은 뒤집히지 않습니다. 여덟 입력 모두 w는 마지막에 0입니다.",
            },
            {
              label: "입력이 n개일 때 게이트 수",
              expression: "2(n − 2) + 1",
              result: "n=3이면 3개, n=8이면 13개",
              reason: "보조 줄 n−2개를 차례로 계산해 쓰고 거꾸로 지우는 사다리 구성입니다. 계산·역계산이 2(n−2)개, 결과 적기가 1개입니다.",
            },
          ]}
          conclusion="보조 줄은 0에서 시작해 0으로 끝나고, 게이트 셋 가운데 둘이 계산과 역계산입니다. 가역으로 만든 대가는 대략 계산 비용의 두 배입니다."
          caveats={[
            "보조 줄을 지우지 않고 재사용하는 구성이나 측정으로 지우는 방법도 있지만, 여기서는 가장 단순한 사다리만 셌습니다.",
            "자원 추정서가 큐비트 수와 Toffoli 수 두 축으로 적히는 것은 이 보조 줄과 이 게이트 때문이고, 구체적 숫자는 해당 추정서를 열어 확인해야 합니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            왜 굳이 보조 줄을 0으로 되돌릴까요. 남겨 두면 그 줄이 입력의 갈래를 기억하는 증인이 되기 때문입니다. 첫째 큐비트가 (0.71, 0.71)이고 보조 줄 w가 첫째를 복사해 가진 상태를 (0.71, 0, 0, 0.71)(칸 순서는 첫째·w)로 둡니다.
          </p>
          <p className="leading-7">
            이 상태에서 첫째에 H를 걸면 칸 순서 00, 01, 10, 11의 진폭이 0.5, 0.5, 0.5, −0.5가 됩니다. 첫째가 0일 확률은 0.25 + 0.25 = 0.5입니다. w가 비어 있었다면 H를 두 번 건 첫째는 항상 0이어야 했으니, 남은 w 때문에 간섭이 반쯤 사라진 셈입니다.
          </p>
          </div>
        <AmplitudeStepViz
          title="보조 줄을 비우지 않으면 H 뒤에 0이 반만 남습니다"
          description="같은 첫 큐비트에 H를 걸 때, 보조 줄 w에 복사가 남아 있는 경우와 비운 경우의 네 칸을 나란히 봅니다."
          note="설명용 값입니다. 첫 큐비트가 0일 확률은 칸 00과 01의 제곱의 합입니다."
          cells={GARBAGE_CELLS}
          variants={GARBAGE_VARIANTS}
          ariaLabel="보조 줄에 복사가 남은 경우와 비운 경우의 H 뒤 진폭"
        />
        <div className={PROSE}>
          <p className="leading-7">
            고전 코드를 그대로 올린다는 그림이 틀린 이유가 여기 있습니다. 지우기, 덮어쓰기, 분기가 모두 쓰레기를 남기거나 되돌릴 수 없는 일이라서, 임시 변수 하나하나가 계산과 역계산의 짝으로 다시 설계됩니다.
          </p>
        </div>
      </section>
    </>
  );
}
