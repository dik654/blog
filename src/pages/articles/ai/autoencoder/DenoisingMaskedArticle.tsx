import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW_HEAD_SHORT, DENOISING_HEAD_SHORT, CHOICE_HEAD_SHORT } from "./viz/denoisingHeads.shorts";
import MaskedPatchFlowViz from "./viz/MaskedPatchFlowViz";
import AutoencoderSeriesLocator, { AutoencoderMapReturn } from "./shared/AutoencoderSeriesLocator";

export default function DenoisingMaskedArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20">
      <AutoencoderSeriesLocator current="denoising-masked" />
      <h2 className="mb-4 text-2xl font-bold">입력과 정답을 다르게</h2>
      <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">원본 <code>[1.0, 0.0, 0.8, 0.2]</code>에서 셋째 값을 숨긴다. Encoder는 숨긴 입력만 보지만, 복원 결과는 값이 모두 남아 있는 원본과 비교한다.</p></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>기본 autoencoder는 입력과 정답이 같다. Denoising에서는 원본 <code>x</code>에서 손상본 <code>x̃</code>를 만들어 encoder에 넣고, decoder의 결과는 원래 <code>x</code>와 비교한다. 입력과 정답을 일부러 어긋나게 두면 손상본을 그대로 복사하는 길이 막힌다. 셋째 값을 가리는 것은 교육용 가정이며, 실제 손상 규칙은 자료의 구조와 이후 과제에 맞는지 검증해야 한다.</p></div>
      <TermBreakdown title="손상과 복원의 대상을 한 줄씩 나눈다" items={[
        { term: "Clean target · x", description: "복원해야 할 원본 sample이다.", example: "Noise를 넣기 전 image이다.", boundary: "Class label이 아니라 입력에서 나온 target이다." },
        { term: "Corruption · q(x̃|x)", description: "Clean sample에서 encoder input을 뽑는 확률 규칙이다.", example: "Pixel dropout 20% 또는 Gaussian noise σ=0.1이다.", boundary: "실제 nuisance와 무관한 corruption은 필요한 signal까지 지울 수 있다." },
        { term: "Corrupted input · x̃", description: "Encoder가 실제로 보는 손상된 sample이다.", example: "다섯 pixel 중 하나가 0으로 바뀐 vector이다.", boundary: "Target도 x̃로 두면 clean reconstruction 계약이 아니다." },
        { term: "Clean reconstruction", description: "Decoder output을 원본 x와 비교하는 학습 목표이다.", example: "가려진 pixel까지 원래 값에 가깝게 만든다.", boundary: "복원에 성공해도 모든 downstream robustness가 보장되지는 않는다." },
      ]} />
      <ContentBoundary article="denoising-masked-autoencoders" />
    </section>

    <section id="denoising" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">손상본에서 원본으로</h2>
      <ShortExplainer spec={DENOISING_HEAD_SHORT} />
      <ExplainedFormula question="왜 x̃를 넣고도 loss는 x와 계산할까?" idea={<p>같은 clean sample에서 여러 손상본을 뽑고 모두 같은 원본으로 돌아오게 한다. Model은 손상 그 자체를 복사하는 대신 반복되는 data structure를 이용해야 한다.</p>} formula={String.raw`\min_{\theta,\phi}\mathbb E_{x}\mathbb E_{\tilde x\sim q(\tilde x\mid x)}[\ell(x,g_\phi(f_\theta(\tilde x)))]`} annotatedFormula={String.raw`\begin{aligned}\tilde x&\sim\underbrace{q(\tilde x\mid x)}_{\text{clean x에서 손상본 생성}}\\\hat x&=\underbrace{g_\phi(f_\theta(\tilde x))}_{\text{손상본만 보고 복원}}\\e(x,\tilde x)&=\underbrace{\ell(x,\hat x)}_{\text{clean target과 비교}}\\\mathcal L&=\underbrace{\mathbb E_x\mathbb E_{\tilde x\mid x}[e]}_{\text{sample·손상 우연성을 평균}}\end{aligned}`} operations={[
        { expression: String.raw`\tilde x\sim q(\tilde x\mid x)`, annotation: ["clean x를 조건으로", "명시한 규칙에서 손상본을 만든다"] },
        { expression: String.raw`f_\theta(\tilde x)`, annotation: ["원본이 아닌 손상본만 보고", "복원에 필요한 latent를 계산한다"] },
        { expression: String.raw`\ell(x,g_\phi(f_\theta(\tilde x)))`, annotation: ["decoder output을 손상본이 아니라", "clean target과 비교한다"] },
        { expression: String.raw`\mathbb E_x\mathbb E_{\tilde x\mid x}`, annotation: ["sample과 corruption 우연성을", "전체 objective로 평균한다"] },
      ]} terms={[
        { symbol: "q(x̃|x)", name: "Corruption distribution", description: "Clean x에서 noisy·masked input을 만드는 규칙이다." },
        { symbol: "x̃", name: "Corrupted input", description: "Encoder가 받는 값이다." },
        { symbol: "x", name: "Clean target", description: "Decoder output과 비교할 원본이다." },
      ]} assumptions={["Corruption 뒤에도 원본을 추론할 structure가 남는다.", "Training corruption이 배포 nuisance 또는 representation 목적과 관련된다.", "Loss가 target domain과 맞는다."]} interpretation="Noise를 넣는 행위 자체가 robustness를 보장하지는 않는다. Corruption 종류·세기와 clean validation·downstream 결과를 함께 보고 고른다." />
      <div id="paper-denoising-autoencoder" className="not-prose mt-8 scroll-mt-24"><CitationBlock source="Vincent et al. — Extracting and Composing Robust Features with Denoising Autoencoders" citeKey={1} type="paper" href="https://doi.org/10.1145/1390156.1390294">Corrupted input에서 clean input을 복원하는 objective와 당시 stacked pretraining 실험을 제안한다. 임의 noise가 모든 task의 robust feature를 만든다고 일반화하지는 않는다.</CitationBlock></div>
    </section>

    <section id="masking" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">보이는 조각만 계산</h2>
      <MaskedPatchFlowViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>Image를 patch로 나누고 mask set <code>M</code>을 고른다. MAE에서는 visible patch만 무거운 encoder에 보내고, lightweight decoder가 mask token과 visible representation을 받아 missing content를 복원한다.</p></div>
      <ExplainedFormula question="Masking이 계산량과 학습 target을 어떻게 동시에 바꿀까?" idea={<p>Encoder workload는 visible set V로 줄이고, loss는 숨긴 set M에 집중한다. 같은 mask ratio라도 modality·patch size에 따라 정보량이 다르다.</p>} formula={String.raw`V=\{1,\dots,N\}\setminus M,\quad \mathcal L_{\rm mask}=\frac1{|M|}\sum_{i\in M}\lVert x_i-\hat x_i\rVert_2^2`} annotatedFormula={String.raw`\begin{aligned}V&=\underbrace{\{1,\ldots,N\}\setminus M}_{\text{encoder가 볼 patch 선택}}\\e_i&=\underbrace{\lVert x_i-\hat x_i\rVert_2^2}_{\text{숨긴 patch의 복원 오차}}\\\mathcal L_{\rm mask}&=\underbrace{\frac1{|M|}\sum_{i\in M}e_i}_{\text{masked patch만 평균}}\end{aligned}`} operations={[
        { expression: String.raw`\{1,\dots,N\}\setminus M`, annotation: ["전체 patch에서 mask를 제외해", "encoder가 볼 visible set을 만든다"] },
        { expression: String.raw`\sum_{i\in M}`, annotation: ["학습 신호를", "숨긴 위치에만 누적한다"] },
        { expression: String.raw`1/|M|`, annotation: ["mask 개수가 바뀌어도", "patch당 loss scale로 비교한다"] },
      ]} terms={[
        { symbol: "M", name: "Masked index set", description: "Encoder에서 숨길 patch 위치이다." },
        { symbol: "V", name: "Visible index set", description: "무거운 encoder가 실제 처리하는 patch이다." },
        { symbol: "N", name: "Total patches", description: "Image를 patchify한 뒤의 전체 token 수이다." },
      ]} assumptions={["Mask sampling과 patchification 규칙이 재현 가능하다.", "Decoder는 target patch coordinate와 같은 order를 사용한다."]} interpretation="Image MAE의 높은 mask ratio는 spatial redundancy와 asymmetric architecture를 이용한 recipe이다. Text·audio에 같은 숫자를 복사하지 않는다." />
      <div id="paper-masked-autoencoder" className="not-prose mt-8 scroll-mt-24"><CitationBlock source="He et al. — Masked Autoencoders Are Scalable Vision Learners" citeKey={2} type="paper" href="https://arxiv.org/abs/2111.06377">Visible patch만 처리하는 encoder와 lightweight decoder, 높은 image masking ratio를 조합한다. ImageNet·ViT 조건의 결과를 모든 modality의 최적 mask recipe로 확대하지는 않는다.</CitationBlock></div>
    </section>

    <section id="choice" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">무엇을 바꿀까</h2>
      <ShortExplainer spec={CHOICE_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><ul>
        <li><strong>Denoising</strong><br />Input corruption을 바꾸고 clean target을 유지한다.</li>
        <li><strong>Masked AE</strong><br />Structured missing region과 encoder compute 범위를 함께 바꾼다.</li>
        <li><strong><Link to="/cs/ai/sparse-autoencoder">Sparse AE</Link></strong><br />Latent activation 수와 dictionary frontier를 제한한다.</li>
        <li><strong><Link to="/cs/ai/vae">VAE</Link></strong><br />Deterministic code 대신 approximate posterior와 prior를 도입한다.</li>
      </ul></div>
      <AutoencoderMapReturn current="denoising-masked" />
    </section>
  </div>;
}
