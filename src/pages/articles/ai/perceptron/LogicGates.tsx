import LogicGateViz from "./viz/LogicGateViz";
import GateBoundaryViz from "./viz/GateBoundaryViz";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOGIC_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function LogicGates() {
  return (
    <section
      id="logic-gates"
      data-teach-level="4"
      className="mb-16 scroll-mt-20"
    >
      <h2 className="text-2xl font-bold mb-6">
        5. 같은 입력도 경계의 위치와 방향을 바꾸면 다른 규칙이 된다
      </h2>
      <ShortExplainer spec={LOGIC_HEAD_SHORT} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          두 입력을 받는 퍼셉트론 하나만으로도 AND, OR, NAND 같은 기본 논리
          게이트를 표현할 수 있다. 입력은 같아도 가중치와 편향을 바꾸면 어느
          조합에서 출력이 1이 되는지가 달라진다. 퍼셉트론이 결국 하나의 직선
          경계를 학습한다는 사실은 작은 진리표로 확인할 수 있다.
        </p>
        <h3 className="text-xl font-semibold mt-6 mb-3">게이트별 수치 조합</h3>
      </div>
      <GateBoundaryViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          예를 들어 <strong>AND</strong>에는 <code>w₁=0.5</code>,{" "}
          <code>w₂=0.5</code>, <code>b=−0.7</code>을 둘 수 있다. 두 입력이
          모두 1일 때만 합이 0을 넘는다. 편향을 <code>−0.2</code>로 바꾸면
          입력 하나만 1이어도 통과하는 <strong>OR</strong>가 되고, 가중치의
          부호를 뒤집어 <code>w₁=w₂=−0.5</code>, <code>b=0.7</code>로 두면 AND
          출력을 반전한 <strong>NAND</strong>가 된다. 값 자체는 유일한 정답이
          아니며 같은 경계를 만드는 다른 조합도 가능하다.
        </p>
      </div>
      <div className="mt-8">
        <LogicGateViz />
      </div>
      <ExplainedFormula
        question="AND의 네 입력 중 (1,1)만 1인 쪽에 넣으려면 경계를 어디에 둘까?"
        idea={
          <>
            두 좌표를 같은 비중으로 더하고 기준을 0.7에 둔다. 그러면 합이 1인
            (1,1)만 통과하고, 합이 0.5 이하인 나머지는 통과하지 못한다.
          </>
        }
        formula={String.raw`z_{\mathrm{AND}}=0.5x_1+0.5x_2-0.7,\qquad \hat y=H(z_{\mathrm{AND}})`}
        annotatedFormula={String.raw`z_{\mathrm{AND}}=\underbrace{0.5x_1+0.5x_2}_{\text{두 입력 같은 비중}}\underbrace{-0.7}_{\text{판정 기준}},\qquad \hat y=\underbrace{H(z_{\mathrm{AND}})}_{\text{양수면 1}}`} mobileFormula={String.raw`\begin{gathered}z_{\mathrm{AND}}=\underbrace{0.5x_1+0.5x_2}_{\substack{\text{두 입력}\\[2pt]\text{같은 비중}}}\underbrace{-0.7}_{\substack{\text{판정}\\[2pt]\text{기준}}},\\[10pt]\hat y=\underbrace{H(z_{\mathrm{AND}})}_{\text{양수면 1}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`0.5x_1+0.5x_2`,
            annotation: ["(1,1)이면 1, (1,0)·(0,1)이면 0.5", "(0,0)이면 0"],
          },
          {
            expression: String.raw`-0.7`,
            annotation: [
              "합이 0.7을 넘어야 z>0",
              "(1,1)만 1−0.7=0.3>0으로 통과",
              "b=−0.2로 바꾸면 0.5도 통과해 OR",
            ],
          },
          {
            expression: String.raw`H(z_{\mathrm{AND}})`,
            annotation: [
              "z의 부호로 0/1 출력",
              "네 점을 가르는 직선 하나를 수치로 표현",
            ],
          },
        ]}
        terms={[
          {
            symbol: "x_1,x_2\\in\\{0,1\\}",
            name: "이진 입력",
            description: "진리표의 두 입력이다.",
          },
          {
            symbol: "0.5,0.5",
            name: "가중치",
            description: "두 입력을 같은 방향으로 점수화한다.",
          },
          {
            symbol: "-0.7",
            name: "편향",
            description:
              "두 입력의 합이 충분히 클 때만 점수가 양수가 되도록 경계를 옮긴다.",
          },
        ]}
        assumptions={[
          "이 수치 조합은 한 예일 뿐이며 같은 네 점을 나누는 해는 무수히 많다.",
        ]}
        interpretation="퍼셉트론은 기호 규칙을 외우지 않는다. 논리 게이트 예시는 네 점을 가르는 직선을 가중치와 편향으로 표현한다는 사실을 보여 준다."
      />
    </section>
  );
}
