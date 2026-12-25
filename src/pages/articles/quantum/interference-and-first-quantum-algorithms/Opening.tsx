import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import AmplitudeStepViz from "@/components/viz/quantum/AmplitudeStepViz";
import { INTERFERENCE_PATHS_SHORT } from "./viz/paths.shorts";
import { HH_CELLS, HH_VARIANTS } from "./viz/hh-cells.amp";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(H 두 번이 원래대로인 이유) → parallel(모든 답을 동시에의 정확한 뜻). 숫자는 ../interference-and-first-quantum-algorithms.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 모든 경우를 동시에 계산하는데 왜 답이 무작위가 아닐까요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            양자컴퓨터는 모든 경우를 동시에 계산한다는 설명을 한 번쯤 들었을 것입니다. 그런데 정렬이나 데이터베이스 조회가 빨라진다는 근거는 없고, 비트 세 개짜리 숨은 값은 질문 한 번에 알아낼 수 있다고 합니다. 이 둘 사이를 잇는 것이 간섭입니다.
          </p>
          <p className="leading-7">
            간섭은 신비한 현상이 아니라 진폭을 더하는 계산입니다. 어떤 결과에 이르는 길이 여럿이면 그 길마다의 진폭을 더한 것이 그 결과의 진폭이고, 부호가 반대인 길끼리는 서로 지웁니다. 알고리즘을 설계한다는 것은 오답으로 가는 길이 서로 지워지고 정답으로 가는 길이 겹치게 부호를 배치하는 일입니다.
          </p>
          <p className="leading-7">
            이 글은 <Link to="/cs/quantum/quantum-gates-and-reversible-circuits">게이트와 회로</Link>에서 만든 도구(H 줄, 위상 되차기)로 가장 작은 간섭 예 셋을 손으로 끝까지 따라갑니다. 먼저 H 두 번이 왜 제자리로 돌아오는지를 그림으로 봅니다.
          </p>
        </div>
        <ShortExplainer spec={INTERFERENCE_PATHS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 끝 1로 가는 길은 둘이고 진폭이 +0.5와 −0.5라 지워집니다. 끝 0으로 가는 길은 둘 다 +0.5라 합이 1이 되어 항상 0이 나옵니다. 중간 값을 둘 다 가졌던 상태가 &quot;그냥 반반&quot;이 아니라 부호까지 가진 상태라는 점이 차이를 만듭니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 두 H 사이에 무엇을 끼우나"
          question="0에서 시작해 H, (끼우는 것), H를 걸고 잴 때 0이 나올 확률은 끼우는 것에 따라 어떻게 달라지나요?"
          scope="설명용 값입니다. 진폭은 소수 둘째 자리까지 쓰고 확률은 진폭의 제곱입니다. 중간 측정은 결과를 확인한 뒤 다음 게이트를 거는 것입니다."
          steps={[
            {
              label: "아무것도 안 끼움",
              expression: "0 칸: 0.5 + 0.5, 1 칸: 0.5 − 0.5",
              result: "(1, 0): 0이 나올 확률 1",
              reason: "끝 1로 가는 두 길이 +0.5, −0.5라 지워집니다.",
            },
            {
              label: "Z를 끼움",
              expression: "중간 (0.71, −0.71) → 0 칸: 0.5 − 0.5, 1 칸: 0.5 + 0.5",
              result: "(0, 1): 0이 나올 확률 0",
              reason: "Z가 1 칸의 부호를 바꿔 이번에는 끝 0으로 가는 길이 지워지고 항상 1이 나옵니다.",
            },
            {
              label: "중간에 측정함",
              expression: "중간 결과가 0이면 (1, 0), 1이면 (0, 1)에서 각각 H",
              result: "(0.71, ±0.71): 확률 0.5",
              reason: "중간에 어느 길인지 확인하면 두 길이 합쳐질 기회가 없어 간섭이 사라지고 결과는 반반입니다.",
            },
          ]}
          conclusion="같은 두 번의 H가 끼우는 것에 따라 항상 0, 항상 1, 반반으로 갈립니다. 확률이 아니라 진폭의 부호가 결과를 정합니다."
          caveats={["측정 말고도 주변 환경이 어느 길인지 알게 되면 같은 일이 일어나고, 이것이 하드웨어에서 결어긋남이라 부르는 오류의 본질입니다."]}
        />
        <AmplitudeStepViz
          title="두 H 사이에 무엇을 끼우느냐에 따라 두 칸의 부호가 달라집니다"
          description="끼우는 것을 고르고 단계를 넘기며 0 칸과 1 칸의 진폭이 어떻게 지워지고 모이는지 봅니다. 위로 선 막대는 +, 아래로 처진 막대는 −입니다."
          note="설명용 값이며 0.71은 1÷√2의 반올림입니다."
          cells={HH_CELLS}
          variants={HH_VARIANTS}
          ariaLabel="두 H 사이에 아무것도 없거나 Z 또는 측정을 끼울 때의 두 칸 진폭"
        />
        <ContentBoundary article="interference-and-first-quantum-algorithms" />
      </section>

      <section id="parallel" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 모든 x의 f(x)가 상태에 들어가도 재면 하나만 나옵니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            두 비트 입력 x에 H를 걸면 00부터 11까지 네 칸이 모두 0.5입니다. 여기에 함수 f를 가역 회로로 한 번 걸면 상태는 네 칸마다 x와 f(x)가 짝지어진 모습이 되어, 네 입력의 결과가 한 상태 안에 모두 들어 있습니다. 이 점은 맞습니다.
          </p>
          <p className="leading-7">
            그러나 재는 순간 확률 0.25로 x 하나와 그 f(x)만 나옵니다. 아무 설계 없이 재면 무작위로 입력 하나를 골라 고전으로 계산한 것과 같은 결과입니다. 동시에 계산한다는 말은 &quot;상태 안에 들어 있다&quot;까지만 참이고, 꺼내 쓸 수 있다는 뜻은 아닙니다.
          </p>
          <p className="leading-7">
            이득은 문제에 구조가 있을 때 생깁니다. 주기처럼 전체에 걸친 성질 하나가 필요하면 진폭을 간섭시켜 그 성질만 남길 수 있습니다. 구조가 없는 탐색이라면 얻을 수 있는 최대가 Grover의 제곱근이고, 그보다 빠를 수 없다는 증명이 알려져 있습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">알려진 큰 이득</th>
                <th className="py-2 pr-3">구조</th>
                <th className="py-2">이 시리즈에서</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">주기 찾기</td>
                <td className="py-2 pr-3">함수가 반복되는 간격</td>
                <td className="py-2">5절 Simon, 다음 글들의 푸리에 변환과 Shor</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">양자계 시뮬레이션</td>
                <td className="py-2 pr-3">계 자체가 진폭의 간섭</td>
                <td className="py-2">이 글의 범위 밖</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">제곱근 탐색</td>
                <td className="py-2 pr-3">없음(판정만 가능)</td>
                <td className="py-2"><Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">Grover와 암호 위험</Link></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            따라서 양자컴퓨터는 빠른 범용 컴퓨터가 아닙니다. 정렬, 웹 서버, 대부분의 최적화와 기계학습 학습이 빨라진다는 근거는 없고, 이 글의 세 알고리즘도 모두 구조가 있는 문제에서만 이깁니다. 다음 절의 가장 작은 예가 그 구조를 보여 줍니다.
          </p>
        </div>
      </section>
    </>
  );
}
