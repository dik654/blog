import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import PruningPathLocator, { PruningMapReturn } from "./PruningPathLocator";
import MaskProductViz from "./viz/MaskProductViz";
import { PruningMaskViz } from "./viz/ModernPruningViz";
import RemovalUnitViz from "./viz/RemovalUnitViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PRUNING_HANDOFF } from "./viz/handoff.shorts";

export default function PruningArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          weight 하나를 “남길지” 표시하는 것부터 시작한다
        </h2>
        <PruningMaskViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Pruning</strong>은 모델의 일부 연결이나 계산 단위를 제거 대상으로 확정하는 압축 절차다. 숫자 0을 적어 넣는다고 실제 계산까지 사라지는 것은 아니다.
          </p>
          <p>
            여기서 다루는 것은 mask와 sparsity까지다. 불규칙한 weight 제거는{" "}
            <a href="/cs/ai/unstructured-pruning">unstructured pruning</a>, shape
            축소는 <a href="/cs/ai/structured-pruning">structured pruning</a>, LLM
            one-shot 방법은 <a href="/cs/ai/one-shot-llm-pruning">별도 글</a>,
            복구와 배포는{" "}
            <a href="/cs/ai/pruning-recovery-deployment">release 글</a>에서 이어진다.
          </p>
        </div>
        <p className="font-semibold">읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Weight 10개 중 4개를 남기면 density는 0.4일까?</li>
          <li>Sparsity가 0.6이면 latency도 반드시 60% 줄어들까?</li>
          <li>Dense tensor에 0만 써 두면 kernel이 그 계산을 알아서 건너뛸까?</li>
        </ol>
        <p>답은 <strong>예, 아니요, 아니요</strong>다. Mask의 통계, 실제 저장 형식, 지원 kernel, 실행 시간은 서로 다른 측정값이다.</p>
        <PruningPathLocator current="mask-contract" />
        <ContentBoundary article="pruning" />
        <TermBreakdown
          title="Pruning의 첫 네 용어"
          items={[
            {
              term: "Weight",
              description: "입력에 곱해지는 학습된 숫자다.",
              example: "Linear layer의 W[i,j]가 그 예다.",
              boundary:
                "값이 0이어도 dense kernel은 그 자리를 계산할 수 있다.",
            },
            {
              term: "Mask M",
              description: "제거 후보마다 남길지를 0/1로 적어 둔 tensor다.",
              example: "M[i,j]=0이면 그 연결을 지운다.",
              boundary:
                "Mask가 어느 tensor의 몇 번째 generation 것인지 함께 적는다.",
            },
            {
              term: "Density ρ",
              description: "대상 자리 가운데 남긴 비율이다.",
              example: "10개 중 4개를 남기면 ρ=.4다.",
              boundary: "대상 layer가 바뀌면 개수가 같아도 비율이 달라진다.",
            },
            {
              term: "Sparsity s",
              description: "대상 자리 가운데 지운 비율이다.",
              example: "ρ=.4면 s=.6이다.",
              boundary: "파일 크기, FLOPs, latency의 감소율과 같은 숫자가 아니다.",
            },
          ]}
        />
      </section>

      <section id="mask-shape" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          mask를 weight 위에 올리면 남는 연결이 정해진다
        </h2>
        <MaskProductViz />
        <ExplainedFormula
          question="Weight 10개 중 4개를 남겼다는 말은 식으로 어떻게 고정할까?"
          idea={
            <p>
              Shape가 같은 binary mask를 원소별로 곱한 뒤, mask 안의 1 개수를 전체 대상 수로 나눈다.
            </p>
          }
          formula={String.raw`W'=M\odot W,\quad \rho=\lVert M\rVert_0/N,\quad s=1-\rho`}
          annotatedFormula={String.raw`\begin{aligned}W'&=\underbrace{M\odot W}_{\text{제거할 연결을 0으로 봉인}}\\K&=\underbrace{\lVert M\rVert_0}_{\text{mask의 1을 세어 남은 수 계산}}\\\rho&=\underbrace{K/N}_{\text{전체 대상 수로 나눠 density 계산}}\\s&=\underbrace{1-\rho}_{\text{남은 비율을 전체에서 빼 제거 비율 계산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}W'=\underbrace{M\odot W}_{\text{제거할 연결을 0으로 봉인}}\\[9pt]K=\underbrace{\lVert M\rVert_0}_{\text{mask의 1을 세어 남은 수 계산}}\\[9pt]\rho=\underbrace{K/N}_{\substack{\text{전체 대상 수로 나눠}\\[2pt]\text{density 계산}}}\\[9pt]s=\underbrace{1-\rho}_{\substack{\text{남은 비율을 전체에서 빼}\\[2pt]\text{제거 비율 계산}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`M\odot W`,
              annotation: [
                "mask와 weight를 자리별로 곱해",
                "제거한 연결을 0으로 봉인",
              ],
            },
            {
              expression: String.raw`\lVert M\rVert_0`,
              annotation: ["mask의 1만 세어", "남은 연결 수 계산"],
            },
            {
              expression: String.raw`K/N`,
              annotation: [
                "남은 수를 전체 수로 나눠",
                "규모와 무관한 density 계산",
              ],
            },
            {
              expression: String.raw`1-\rho`,
              annotation: ["전체 비율에서 density를 빼", "제거 비율 계산"],
            },
          ]}
          terms={[
            {
              symbol: "W",
              name: "원래 weights",
              description: "Pruning 전의 tensor다.",
            },
            {
              symbol: "M",
              name: "Binary mask",
              description: "W와 shape가 같은 0/1 표시다.",
            },
            {
              symbol: String.raw`W'`,
              name: "Masked weights",
              description: "Mask를 적용한 뒤 쓰는 tensor다.",
            },
            {
              symbol: "N",
              name: "대상 수",
              description: "Pruning 분모에 넣은 전체 자리 수다.",
            },
            {
              symbol: String.raw`\rho,s`,
              name: "Density·sparsity",
              description: "남긴 비율과 지운 비율이다.",
            },
          ]}
          assumptions={[
            "M의 값은 0 아니면 1이고 shape는 W와 같다.",
            "대상 tensor와 분모 N부터 정한다.",
            "Dense tensor의 0을 runtime이 지웠다고 보지 않는다.",
          ]}
          interpretation="K=4, N=10이면 density=.4, sparsity=.6이다. 다만 W′를 dense format과 dense GEMM으로 돌리면 계산 shape는 그대로다."
        />
      </section>

      <section id="removal-unit" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          다음은 “무엇을 한 단위로 지울까”
        </h2>
        <RemovalUnitViz />
        <TermBreakdown
          title="제거 단위가 바꾸는 실행 형태"
          items={[
            {
              term: "Individual weight",
              description: "행렬에서 아무 원소나 하나씩 지운다.",
              example: "좌표마다 불규칙한 mask가 생긴다.",
              boundary: "Value만으로는 안 되고 index와 sparse kernel까지 있어야 한다.",
            },
            {
              term: "N:M group",
              description: "작은 local group마다 정해진 개수만 남긴다.",
              example: "2:4는 네 자리마다 두 자리를 남긴다.",
              boundary: "전체 비율만 50%로 맞춘 arbitrary mask와는 다르다.",
            },
            {
              term: "Channel·head",
              description: "연결된 dimension을 통째로 지운다.",
              example: "현재 layer의 output 폭과 다음 layer의 input 폭이 함께 줄어든다.",
              boundary: "Residual·projection 경로의 shape도 맞춰야 한다.",
            },
          ]}
        />
      </section>

      <section id="handoff" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          mask 숫자에서 멈추지 말고 누가 받아 쓸지 적는다
        </h2>
        <ShortExplainer spec={PRUNING_HANDOFF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Pruning receipt에는 base checkpoint와 대상 tensor, removal unit, mask generation, density 분모, export format, 그리고 예상 consumer를 남긴다. 이 handoff가 빠지면 “60% sparse”는 저장에도 실행에도 아무 뜻 없는 통계가 될 수 있다.
          </p>
        </div>
      </section>
      <PruningMapReturn current="mask-contract" />
    </div>
  );
}
