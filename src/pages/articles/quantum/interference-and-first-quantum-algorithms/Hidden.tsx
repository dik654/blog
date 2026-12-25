import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { HIDDEN_STRING_SHORT } from "./viz/hidden.shorts";
import { HIDDEN_CELLS, HIDDEN_VARIANTS } from "./viz/hidden-cells.amp";
import { ORACLE_CELLS, ORACLE_VARIANTS } from "./viz/oracle-cells.amp";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: deutsch(상수·균형 가리기) → hidden-string(숨은 비트열). 숫자는 ../interference-and-first-quantum-algorithms.tsx 머리 주석. */
export default function Hidden() {
  return (
    <>
      <section id="deutsch" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 한 번 물어 상수인지 균형인지 가립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            상자 안의 함수 f는 비트 하나를 받아 비트 하나를 줍니다. f가 입력과 상관없이 같은 값을 내는 상수 함수(f=0 또는 f=1)인지, 입력에 따라 값이 갈리는 균형 함수(f=x 또는 f=1−x)인지를 가려야 합니다. 고전은 f(0)과 f(1)을 모두 물어야 하니 두 번입니다.
          </p>
          <p className="leading-7">
            양자 회로는 입력 줄에 H, 보조 줄을 마이너스 상태로 두고, 판정 회로를 한 번 부른 뒤 입력 줄에 H를 다시 걸어 잽니다. 판정 회로가 위상 되차기로 입력의 0 칸과 1 칸에 (−1)^f(0)과 (−1)^f(1)을 곱하므로 H 뒤 0 칸의 진폭은 두 부호의 평균입니다.
          </p>
        </div>
        <AmplitudeStepViz
          title="f가 네 가지일 때 입력 두 칸이 판정 뒤와 H 뒤에 어떻게 달라지나"
          description="f를 고르고 단계를 넘기면 부호가 새겨지는 칸과 마지막 H 뒤에 모이는 칸이 보입니다. 위로 선 막대는 +, 아래로 처진 막대는 −입니다."
          note="설명용 값이며 0.71은 1÷√2의 반올림입니다."
          cells={ORACLE_CELLS}
          variants={ORACLE_VARIANTS}
          ariaLabel="f 네 가지에서 입력 두 칸의 진폭 변화"
        />
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">f</th>
                <th className="py-2 pr-3">판정 뒤 입력 진폭</th>
                <th className="py-2 pr-3">마지막 H 뒤 (0 칸, 1 칸)</th>
                <th className="py-2">측정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">f = 0 (상수)</td>
                <td className="py-2 pr-3">(0.71, 0.71)</td>
                <td className="py-2 pr-3">(1, 0)</td>
                <td className="py-2">0</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">f = 1 (상수)</td>
                <td className="py-2 pr-3">(−0.71, −0.71)</td>
                <td className="py-2 pr-3">(−1, 0)</td>
                <td className="py-2">0</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">f = x (균형)</td>
                <td className="py-2 pr-3">(0.71, −0.71)</td>
                <td className="py-2 pr-3">(0, 1)</td>
                <td className="py-2">1</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">f = 1−x (균형)</td>
                <td className="py-2 pr-3">(−0.71, 0.71)</td>
                <td className="py-2 pr-3">(0, −1)</td>
                <td className="py-2">1</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            측정이 0이면 상수, 1이면 균형이고 전체 부호 −1은 측정에 보이지 않습니다. f(0)과 f(1)이라는 개별 값은 어디에도 나오지 않고 두 값이 같은지 다른지라는 전체 성질 하나만 남았다는 점이 중요합니다.
          </p>
          <p className="leading-7">
            입력이 n비트로 늘어도 같은 회로가 한 번의 질문으로 상수와 균형을 가립니다. 결정적으로 답하는 고전 방법은 최악에 2^(n−1)+1번이 필요해서 n=10이면 513번 대 1번이지만, 오류를 조금 허용하는 고전 무작위 방법은 몇 번만 물어도 충분하므로 이 격차는 교육용입니다.
          </p>
        </div>
      </section>

      <section id="hidden-string" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 숨은 비트열은 한 번 물어 한 번에 읽습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이제 상자 안에 비트열 s가 숨어 있습니다. 상자에 x를 넣으면 s와 x가 둘 다 1인 자리의 수가 홀수일 때 1, 짝수일 때 0을 돌려줍니다. s=101이라면 x=110은 첫째 자리만 겹쳐 1, x=111은 첫째와 셋째가 겹쳐 0입니다.
          </p>
          <p className="leading-7">
            고전은 비트마다 질문 하나가 필요해서 100, 010, 001을 넣어 세 번 묻습니다. 한 번의 질문이 알려 주는 정보가 한 비트라서 줄일 수 없습니다. 양자 회로는 이전 절의 구성을 큐비트 셋으로 늘려 한 번만 묻고 s 전체를 읽습니다.
          </p>
        </div>
        <ShortExplainer spec={HIDDEN_STRING_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · s=101을 한 번에 읽기"
          question="큐비트 셋의 H 줄, 숨은 상자 한 번, H 줄을 거치면 왜 101이 나오나요?"
          scope="설명용 값입니다. 칸 순서는 000, 001, 010, 011, 100, 101, 110, 111이고 진폭은 소수 둘째 자리 반올림입니다. 상자는 답이 1인 x의 부호를 바꾸는 위상 되차기 형태로 부릅니다."
          steps={[
            {
              label: "H 줄",
              expression: "1 / (2 × 1.414)",
              result: "여덟 칸 모두 0.35",
              reason: "000에서 시작해 H를 셋 걸면 여덟 칸의 진폭이 같습니다. 0.35² × 8 = 1입니다.",
            },
            {
              label: "숨은 상자(한 번)",
              expression: "x와 101의 겹침이 홀수인 칸에 −1",
              result: "+ − + − − + − +",
              reason: "001, 011, 100, 110의 겹침이 홀수라 그 칸 진폭이 −0.35로 바뀝니다. 질문은 이 한 번이 전부입니다.",
            },
            {
              label: "곱으로 다시 읽기",
              expression: "첫째 (0.71, −0.71) × 둘째 (0.71, 0.71) × 셋째 (0.71, −0.71)",
              result: "여덟 칸과 일치",
              reason: "s의 1인 자리의 큐비트만 마이너스 상태가 됩니다. 여덟 칸의 부호 무늬가 큐비트별 상태의 곱으로 쪼개집니다.",
            },
            {
              label: "H 줄 다시",
              expression: "H(마이너스) = 1, H(플러스) = 0",
              result: "1, 0, 1",
              reason: "H 두 번이 제자리로 돌아오는 1절의 성질을 큐비트마다 적용합니다. 마이너스 상태였던 자리는 항상 1, 플러스였던 자리는 항상 0이 나옵니다.",
            },
          ]}
          conclusion="측정값 101이 곧 s입니다. 질문 한 번에 세 비트를 얻어 고전의 세 번과 대비되고, n비트라면 n번 대 1번입니다."
          caveats={[
            "질문 횟수를 세는 모형에서의 이득입니다. 실제로는 상자를 회로로 만드는 비용이 들고, 이 상자는 s의 1인 자리마다 CNOT 하나면 만들어져(s=101이면 2개) 회로 안에 s가 이미 들어 있습니다.",
            "실용 응용은 없습니다. 구조가 있으면 간섭이 답 전체를 한 번에 끌어낸다는 것을 보이는 교육용 예입니다.",
          ]}
        />
        <AmplitudeStepViz
          title="여덟 칸의 부호 무늬가 한 번의 질문으로 새겨지고 H 줄이 한 칸으로 모읍니다"
          description="세 단계를 넘기며 여덟 칸의 진폭이 같은 크기에서 부호 무늬로, 다시 한 칸으로 바뀌는 모습을 봅니다."
          note="설명용 값이며 0.35는 1÷(2√2)의 반올림입니다. 칸 이름은 큐비트 셋의 값입니다."
          cells={HIDDEN_CELLS}
          variants={HIDDEN_VARIANTS}
          ariaLabel="s=101일 때 여덟 칸의 진폭 변화"
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 회로는 앞 절의 상수·균형 판정과 같은 모양입니다. 약속(상수 또는 균형)만 달라졌을 뿐이고, 앞 글의 위상 되차기와 이 글의 간섭이 합쳐진 것이 두 알고리즘의 전부입니다. 다음 절은 같은 틀에서 이득이 지수로 벌어지는 문제를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
