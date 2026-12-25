import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { SIMON_CELLS, SIMON_VARIANTS } from "./viz/simon-cells.amp";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: simon(숨은 주기) → bridge(Shor로 가는 다리). 숫자는 ../interference-and-first-quantum-algorithms.tsx 머리 주석. */
export default function Simon() {
  return (
    <>
      <section id="simon" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. Simon 문제는 숨은 주기를 찾아 지수 격차를 만듭니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이번 상자의 함수 f는 비트열을 받아 비트열을 주는데, 숨은 비트열 s가 있어서 x와 x⊕s(각 자리를 더해 2로 나눈 나머지)가 항상 같은 값을 냅니다. 이것이 XOR 주기입니다. s를 알아내야 하고 값 자체는 이름표일 뿐입니다.
          </p>
          <p className="leading-7">
            고전은 입력을 이것저것 넣어 같은 출력이 두 번 나올 때까지(충돌) 기다려야 합니다. 비트 수 n에 대해 대략 2^(n/2)번이 드는 생일 문제 계산입니다. 양자 회로는 n번 남짓 돌려 s와 만나 짝수가 되는 y를 하나씩 얻고 연립 방정식으로 s를 풉니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 2비트, s=11인 Simon"
          question="f(00)=f(11), f(01)=f(10)인 함수에서 회로를 한 번 돌리면 무엇이 나오고 s는 어떻게 풀리나요?"
          scope="설명용 값입니다. 입력 H 줄 뒤 상자가 f(x)를 보조 줄에 적고, 보조 줄을 재고, 입력에 H 줄을 다시 건 뒤 입력을 잽니다. 칸 순서는 00, 01, 10, 11입니다."
          steps={[
            {
              label: "보조 줄을 재면 입력이 둘로 좁혀짐",
              expression: "f 값이 a면 입력은 {00, 11}, b면 {01, 10}",
              result: "(0.71, 0, 0, 0.71) 또는 (0, 0.71, 0.71, 0)",
              reason: "같은 출력을 내는 x 두 개가 남습니다. 어느 쪽이 남는지는 무작위입니다.",
            },
            {
              label: "{00, 11}에 H 줄",
              expression: "0.71 × (0.5, 0.5, 0.5, 0.5) + 0.71 × (0.5, −0.5, −0.5, 0.5)",
              result: "(0.71, 0, 0, 0.71)",
              reason: "01과 10 칸은 +0.35와 −0.35로 지워지고 00과 11만 남습니다.",
            },
            {
              label: "{01, 10}에 H 줄",
              expression: "0.71 × (0.5, −0.5, 0.5, −0.5) + 0.71 × (0.5, 0.5, −0.5, −0.5)",
              result: "(0.71, 0, 0, −0.71)",
              reason: "이번에도 01과 10이 지워져 00과 11만 남습니다. 부호가 달라도 확률은 같습니다.",
            },
            {
              label: "나오는 y로 s를 풂",
              expression: "y=11이면 s의 두 자리를 더하면 짝수",
              result: "s=11",
              reason: "측정 y는 항상 s와 겹침이 짝수인 값입니다(00 또는 11). y=00은 정보가 없어 다시 돌리고, y=11이 나오면 s가 0이 아니므로 s=11입니다.",
            },
          ]}
          conclusion="y=11을 받으면 풀립니다. 매번 확률 1/2이라 평균 두 번 돌립니다."
          caveats={["일반 n에서는 서로 독립인 y를 n−1개 모아 연립 방정식을 풉니다. 회로 실행이 n번 남짓인 것은 그래서입니다."]}
        />
        <AmplitudeStepViz
          title="보조 줄을 잰 뒤 입력 두 칸에 H 줄을 걸면 01과 10이 지워집니다"
          description="보조 줄이 어느 값으로 나오든 H 줄 뒤에는 00과 11만 남습니다. 두 경우를 나란히 봅니다."
          note="설명용 값이며 0.71은 1÷√2의 반올림입니다. 칸 이름은 입력 두 비트입니다."
          cells={SIMON_CELLS}
          variants={SIMON_VARIANTS}
          ariaLabel="s=11인 Simon 회로에서 H 줄 앞뒤의 네 칸 진폭"
        />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">비트 수 n</th>
                <th className="py-2 pr-3">고전(충돌 대기, 대략 2^(n/2))</th>
                <th className="py-2">양자(회로 실행, 대략 n)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">10</td>
                <td className="py-2 pr-3">32</td>
                <td className="py-2">10</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">20</td>
                <td className="py-2 pr-3">1,024</td>
                <td className="py-2">20</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">40</td>
                <td className="py-2 pr-3">1,048,576</td>
                <td className="py-2">40</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표는 상수배를 무시한 어림값(가정)이라 격차의 모양만 봅니다. 고전은 n이 20 늘 때마다 약 천 배가 늘고 양자는 20이 늘 뿐이라, 이것이 질문 횟수로 센 지수 격차입니다. 고전 알고리즘은 무작위를 써도 약 2^(n/2)번 이상 물어야 한다는 하한이 알려져 있어 이 지수 격차가 줄지 않는다는 점이 Simon이 중요한 이유입니다(원 논문이 아닌 백과 설명으로 확인).
          </p>
        </div>
      </section>

      <section id="bridge" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. XOR 주기를 덧셈 주기로 바꾸면 Shor가 됩니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Simon의 구조를 한 줄로 줄이면 &quot;함수가 반복되는 간격을 간섭으로 읽는다&quot;입니다. 이 간격이 XOR 대신 덧셈이면, 즉 a^x를 N으로 나눈 나머지가 r마다 되풀이된다면 같은 아이디어가 인수분해로 이어집니다. 그 15의 반복 길이 계산은 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#source">암호 위험 글의 8절</Link>에 있습니다.
          </p>
          <p className="leading-7">
            다만 읽는 줄이 바뀝니다. XOR 주기에서는 H 줄만으로 충분했지만 덧셈 주기는 H 줄이 읽지 못해 양자 푸리에 변환이라는 다른 줄이 필요합니다. 이 글의 H 줄이 그 줄의 가장 작은 형태이고, 이어지는 글이 푸리에 변환과 위상 추정으로 그 자리를 채웁니다.
          </p>
          <p className="leading-7">
            이 글의 세 알고리즘이 보여 준 공통점을 정리하면 다음과 같습니다. 상자를 한 번 불러 모든 x에 부호를 새기고, 다시 H 줄로 간섭시켜 오답 칸을 지우고, 정답 칸에 진폭을 모읍니다. 이 순서가 아닌 계산, 예컨대 구조 없는 큰 데이터 처리는 같은 방법으로 이득을 얻지 못합니다.
          </p>
        </div>
      </section>
    </>
  );
}
