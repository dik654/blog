import ShortExplainer from "@/components/viz/ShortExplainer";
import { TEACHER_CACHE_SHORT } from "./viz/pipeline.shorts";
import {
  RETRIEVAL_NEGATIVE_COUNT,
  RETRIEVAL_SOURCE_LINKS,
} from "@/content/retrieval-embedding-distillation-pipeline";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import TemperatureViz from "./viz/TemperatureViz";

export default function Distillation() {
  return (
    <section id="distillation" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Teacher score cache
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
      <div className="not-prose my-6">
        <ShortExplainer spec={TEACHER_CACHE_SHORT} />
      </div>
        <p className="leading-7">
          각 query에 positive와 negative {RETRIEVAL_NEGATIVE_COUNT}개가 준비되면 teacher로 후보별 relevance score를 미리 계산한다.
        </p>
        <p className="leading-7">
          학습 파일에는
          teacher embedding 전체가 아니라{" "}
          <strong>query당 {RETRIEVAL_NEGATIVE_COUNT + 1}개 scalar</strong>를
          저장한다. 그러면 student 학습 중에 teacher forward와 teacher VRAM이 사라지고,
          같은 후보의 label을 재현할 수 있다.
        </p>



        <ExplainedFormula
          question="Teacher가 후보들 사이에 매긴 상대적 relevance를 student에게 어떻게 전달할까?"
          idea={
            <p>
              Query마다 positive와 15개 negative를 하나의 목록으로 묶는다. Teacher와 student 점수를 같은 temperature의 확률분포로 바꾼 뒤 두
              분포의 차이를 줄인다.
            </p>
          }
          formula={String.raw`\begin{aligned}
\mathcal D(q)&=\{p,n_1,\ldots,n_{15}\}\\
P_i^T&=\frac{e^{t_i/\tau}}{\sum_j e^{t_j/\tau}},\qquad
P_i^S=\frac{e^{s_i/\tau}}{\sum_j e^{s_j/\tau}}\\
\mathcal L(q)&=D_{\mathrm{KL}}(P^T\Vert P^S)
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
\mathcal D(q)&=\{\underbrace{p}_{\text{positive}},\underbrace{n_1,\ldots,n_{15}}_{\text{저장된 negative 15개}}\}\\
P_i^T&=\underbrace{\frac{e^{t_i/\tau}}{\sum_j e^{t_j/\tau}}}_{\text{teacher 후보 분포}},\qquad
P_i^S=\underbrace{\frac{e^{s_i/\tau}}{\sum_j e^{s_j/\tau}}}_{\text{student 후보 분포}}\\
\mathcal L(q)&=\underbrace{D_{\mathrm{KL}}(P^T\Vert P^S)}_{\text{teacher 기준 분포 차이}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal D(q)=\{\underbrace{p}_{\text{positive}},\underbrace{n_1,\ldots,n_{15}}_{\substack{\text{저장된}\\[2pt]\text{negative 15개}}}\}\\[9pt]P_i^T=\underbrace{\frac{e^{t_i/\tau}}{\sum_j e^{t_j/\tau}}}_{\text{teacher 후보 분포}},\\[8pt]P_i^S=\underbrace{\frac{e^{s_i/\tau}}{\sum_j e^{s_j/\tau}}}_{\text{student 후보 분포}}\\[9pt]\mathcal L(q)=\underbrace{D_{\mathrm{KL}}(P^T\Vert P^S)}_{\text{teacher 기준 분포 차이}}\end{gathered}`}
          operations={[
            { expression: String.raw`\{p,n_1,\ldots,n_{15}\}`, annotation: ["query마다 positive 1개 + negative 15개", "teacher score 16개 scalar만 저장"] },
            { expression: String.raw`\frac{e^{t_i/\tau}}{\sum_j e^{t_j/\tau}}`, annotation: ["teacher score를 16개 후보 안의", "확률로 바꾼다. τ가 낮을수록", "상위 후보 차이를 더 강조"] },
            { expression: String.raw`D_{\mathrm{KL}}(P^T\Vert P^S)`, annotation: ["같은 후보 목록 위에서 student 분포를", "teacher 분포 쪽으로 당긴다", "embedding 좌표가 아니라 상대 순위 전달"] },
          ]}
          terms={[
            { symbol: "\\mathcal D(q)", name: "query-local candidate set", description: "한 query의 positive와 저장된 negative 15개다." },
            { symbol: "t_i, s_i", name: "teacher·student score", description: "같은 candidate i에서 두 모델이 계산한 scalar relevance score다." },
            { symbol: "\\tau", name: "temperature", description: "후보 확률분포가 상위 점수에 얼마나 집중되는지 조절하는 양수다." },
            { symbol: "P^T,P^S", name: "listwise distributions", description: "동일 candidate support 위의 teacher target과 student prediction이다." },
            { symbol: "D_{\\mathrm{KL}}", name: "KL divergence", description: "Teacher 분포를 기준으로 student 분포가 다른 정도를 재는 방향성 있는 차이다." },
          ]}
          assumptions={[
            "Teacher와 student는 정확히 같은 candidate 목록과 순서를 쓴다.",
            "Teacher별 score scale과 두 teacher의 결합 규칙을 먼저 고정한다.",
            "In-batch negative를 더하면 teacher target의 support도 같은 방식으로 넓혀야 한다.",
          ]}
          interpretation="낮은 temperature는 teacher가 높게 둔 후보의 차이를 더 강조한다. KL은 embedding 좌표 자체가 아니라 지금 후보 목록 안의 상대 점수 분포를 전달한다."
        />
        <div className="not-prose my-6">
          <TemperatureViz />
        </div>
        <p className="leading-7">
          Student score는 cosine similarity이고 loss는 query별 후보군 안에서 teacher와 student의 분포를 맞춘다. 여기서는 in-batch
          negative를 loss에 더하지 않아 저장한 teacher 후보와 student 후보의 support를 일치시킨다. Temperature가 작을수록 상위 후보의 차이가 더
          강조된다.
        </p>
        <p className="rounded-xl border-l-4 border-amber-400 bg-amber-500/5 p-4 text-sm leading-6">
          <strong>teacher를 둘 이상 쓸 때:</strong> teacher마다 score scale이 달라
          calibration과 결합식을 먼저 정해야 한다. 평균·max·mixture 중 무엇을
          쓰는지는 score schema와 함께 기록한다.
        </p>
        <div id="distillation-source" className="scroll-mt-24">
          <CitationBlock source={RETRIEVAL_SOURCE_LINKS.distillation.label} citeKey={6} type="paper" href={RETRIEVAL_SOURCE_LINKS.distillation.href}>
            큰 모델의 softened output을 작은 모델에 전달하는 지식 증류의 기준 논문이다. 후보 목록 단위의 scalar cache와 KL 구성은 이 글이 제안하는 설계다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
