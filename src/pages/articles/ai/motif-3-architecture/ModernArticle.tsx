import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import {
  ModelArchitectureCaseLocator,
  ModelArchitectureCaseMapReturn,
} from "../shared/ModelArchitectureCaseLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ExpertRoutingViz from "./viz/ExpertRoutingViz";
import GdlaHeadsViz from "./viz/GdlaHeadsViz";
import MhcFlowViz from "./viz/MhcFlowViz";
import MopdSignalViz from "./viz/MopdSignalViz";
import MotifGdlaViz from "./viz/MotifGdlaViz";
import { EVIDENCE_HEAD_SHORT, GDLA_HEAD_SHORT, MHC_HEAD_SHORT, OVERVIEW_HEAD_SHORT, POLYNORM_HEAD_SHORT, POST_TRAINING_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const configRows = [
  ["전체 / token당 활성", "약 314B / 13.2B"],
  ["Main layers", "53 = dense 2 + sparse MoE 51"],
  ["Routed / shared experts", "384 top-8 / 1"],
  ["Query / KV heads", "80 / 16"],
  ["Signal / noise heads", "64 / 16 (g=4)"],
  ["Attention schedule", "full 1 + sliding-window 3 반복"],
  ["Context", "262,144 tokens"],
] as const;

export default function Motif3ArchitectureArticle() {
  return (
    <article className="space-y-16">
      <ModelArchitectureCaseLocator current="motif" />
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-black tracking-[0.18em] text-primary">00 · 공개 자료의 범위</p>
          <h2 className="text-2xl font-black leading-tight sm:text-3xl">Motif 3는 토큰 하나에 매개변수를 몇 개 쓸까?</h2>
          <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
          <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">Motif 3는 매개변수가 총 3,140억 개(314B)인 전문가 혼합 모델(MoE)이다. 토큰 하나를 처리할 때는 이 가운데 약 132억 개(13.2B)가 활성화된다. 2026년 8월 10일에 공개된 기술 보고서 v1은 핵심 어텐션을 <strong>Grouped Differential Latent Attention(GDLA)</strong>이라고 부른다. MDLA는 이 약칭을 잘못 쓴 표기다. 정식 가중치는 MIT 라이선스로 배포된다.</p>
        </header>
        <MotifGdlaViz />
        <p className="font-semibold">구조와 후처리 학습을 함께 설계한 모델이다. 성능을 해석할 때는 GDLA의 효과와 학습 시스템, 데이터, 후처리 학습의 영향을 구분해야 한다. 먼저 그림에서 세 숫자를 확인해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>전체 314B 가운데 한 token이 활성화하는 parameter는 약 13.2B일까?</li><li>희소층마다 routed expert 384개를 모두 계산할까?</li><li>16개 noise head를 네 번 대응시키면 64개 signal head와 같은 묶음 수가 될까?</li></ol>
        <p>답은 <strong>예, 아니요, 예</strong>이다. 모델이 보관하는 전체 가중치와 토큰마다 계산에 쓰는 가중치는 다르다. 마지막 질문은 GDLA에서 신호 헤드와 잡음 헤드를 어떻게 짝짓는지 묻는다.</p>
        <ContentBoundary article="motif-3-architecture" />
        <ExpertRoutingViz />
        <TermLesson
          name="Motif 3 system configuration"
          oneLine="314B weight capacity 가운데 token마다 약 13.2B를 활성화하고, GDLA·modified mHC·Expert-Specific PolyNorm·MTP와 7개 specialist의 MOPD를 조합한 decoder-only MoE이다."
          shape="token → [modified mHC → GDLA → modified mHC → MoE] × 53 → MTP-assisted decode"
          example="Sparse 51층에서는 token 하나가 routed expert 384개 중 8개와 shared expert 1개를 통과한다."
          boundary="314B는 weight residency, 13.2B는 활성 parameter 장부이다. 둘 중 어느 숫자도 VRAM·latency·품질과 같지 않다."
        />
        <div className="not-prose overflow-hidden rounded-lg border border-border">
          <dl className="grid md:grid-cols-2">
            {configRows.map(([label, value]) => <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4 border-b border-border px-5 py-3 odd:md:border-r"><dt className="text-sm font-bold text-muted-foreground">{label}</dt><dd className="text-sm font-black">{value}</dd></div>)}
          </dl>
        </div>
        <p className="text-sm leading-7 text-muted-foreground">
          Router·Top-k·shared expert의 일반 원리는 <Link className="text-primary hover:underline" to="/cs/ai/mixture-of-experts">MoE 글</Link>이, MTP objective와 self-speculative serving의 경계는 <Link className="text-primary hover:underline" to="/cs/ai/vllm-spec-decode">MTP 글</Link>이 맡는다.
        </p>
      </section>

      <section id="gdla" className="space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-black tracking-[0.18em] text-primary">01 · 두 축의 결합</p>
          <h2 className="text-2xl font-black leading-tight sm:text-3xl">GDLA는 압축한 키와 값을 두 경로에서 함께 읽는다</h2>
          <ShortExplainer spec={GDLA_HEAD_SHORT} />
          <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">MLA는 키와 값(KV)을 압축해 저장 공간을 줄인다. GDA는 신호를 읽는 헤드에 계산을 더 배분하고, 여러 헤드가 잡음 쪽 계산을 공유하게 한다. Motif 3에서는 두 쿼리 경로가 압축된 KV를 함께 읽으므로 잡음용 KV 캐시를 따로 둘 필요가 없다. 토큰마다 λ로 잡음을 얼마나 뺄지 정하고 출력 게이트로 결과를 조절한다.</p>
        </header>
        <div className="grid gap-5 md:grid-cols-2">
          <TermLesson name="MLA latent KV compression" oneLine="Token의 key와 value 정보를 작은 joint latent cKV로 내린 뒤 필요할 때 head representation으로 확장하는 cache 설계이다." shape="xₜ → [cKVₜ ; rotary keyₜ] → normalized latent → K,V heads" example="Motif 3의 query/KV low-rank dimension은 1,024/512이고 expanded KV heads는 16개이다." boundary="Low-rank compression은 정보 손실·projection compute와 맞바꾸는 선택이며, 모든 model에서 같은 cache 감소율을 보장하지는 않는다." />
          <TermLesson name="Grouped Differential Attention" oneLine="Signal query head를 noise query head보다 더 많이 두고, 작은 noise-head 집합의 output을 group마다 반복해 차분하는 attention이다." shape="64 signal heads − λₜ ⊙ Repeat₄(16 noise heads)" example="g=4이면 80 query heads 중 signal 64개, noise 16개가 된다." boundary="두 map을 빼는 것을 실제 음향 noise source 분리나 causal relevance의 증명으로 읽지 않는다." />
        </div>
        <GdlaHeadsViz />
        <ExplainedFormula
          question="64개 signal head와 16개 noise head는 어떻게 같은 shape로 차분될까?"
          idea="Noise output 하나를 group 안의 signal head 네 개에 반복하고, 각 signal head가 현재 token에서 예측한 0–1 계수로 suppression 양을 정한다."
          formula={String.raw`\mathbf D_t=\mathbf H_{S,t}-\boldsymbol\lambda_t\odot\operatorname{Repeat}_g(\mathbf H_{N,t}),\quad \boldsymbol\lambda_t=\sigma(\mathbf x_t\mathbf W^\lambda)`}
          annotatedFormula={String.raw`\mathbf D_t=\underbrace{\mathbf H_{S,t}}_{\text{signal attention output}}-\underbrace{\boldsymbol\lambda_t\odot\operatorname{Repeat}_g(\mathbf H_{N,t})}_{\substack{\text{noise output을 group shape로 반복하고}\\[2pt]\text{token별 suppression 비율을 곱함}}}`} mobileFormula={String.raw`\begin{gathered}\mathbf D_t=\underbrace{\mathbf H_{S,t}}_{\text{signal attention output}}\\[8pt]-\underbrace{\boldsymbol\lambda_t\odot\operatorname{Repeat}_g(\mathbf H_{N,t})}_{\substack{\text{noise output을 group shape로}\\[2pt]\text{반복하고}\\[2pt]\text{token별 suppression 비율을 곱함}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\operatorname{Repeat}_g(\mathbf H_{N,t})`, annotation: ["작은 noise-head 집합을 g번 반복해", "signal-head output과 shape를 맞춘다"] },
            { expression: String.raw`\boldsymbol\lambda_t\odot\operatorname{Repeat}_g(\mathbf H_{N,t})`, annotation: ["각 signal head의 token별 계수로", "뺄 noise 기여를 0–1 범위에서 조절한다"] },
            { expression: String.raw`\begin{gathered}\mathbf H_{S,t}\\[4pt]-\boldsymbol\lambda_t\odot\operatorname{Repeat}_g(\mathbf H_{N,t})\end{gathered}`, annotation: ["공통으로 잡힌 output 기여를 빼서", "차분 representation을 만든다"] },
          ]}
          terms={[
            { symbol: String.raw`\mathbf H_S`, name: "signal-head output", description: "64개 signal query가 shared K/V를 읽은 output이다." },
            { symbol: String.raw`\mathbf H_N`, name: "noise-head output", description: "16개 noise query가 같은 shared K/V를 읽은 output이다." },
            { symbol: "g", name: "grouped ratio", description: "Noise output 하나를 대응시킬 signal head 수이며 Motif 3에서는 4이다." },
            { symbol: String.raw`\boldsymbol\lambda_t`, name: "token-dependent coefficient", description: "Signal head마다 현재 token에서 sigmoid로 예측한 suppression 비율이다." },
          ]}
          assumptions={["Signal과 noise path는 같은 compressed KV와 positional reference를 쓴다.", "λ가 0–1이므로 noise term을 반전하거나 1보다 크게 증폭하지 않는다.", "‘Noise’는 학습된 attention path의 이름이며, 사람이 지정한 irrelevant token mask가 아니다."]}
          interpretation="노이즈 캔슬링 이어폰 비유는 subtraction 직관까지만 맞는다. HN이 실제 noise의 ground truth라는 보장도, D가 항상 더 sparse하거나 해석하기 쉽다는 보장도 없다."
        />
        <AlgorithmBlock
          title="한 token의 GDLA forward"
          input={["hidden state xₜ", "compressed query/KV projections", "causal or sliding-window mask", "group ratio g=4"]}
          steps={[
            { code: "cQ ← RMSNorm(xₜ WQa); [qContent, qRoPE] ← cQ WQb", note: "Query도 low-rank latent를 거쳐 signal/noise heads로 확장한다." },
            { code: "[cKV, kRoPE] ← xₜ WKVa; [KContent, V] ← RMSNorm(cKV) WKVb", note: "두 query path가 공유할 16 KV heads를 한 번만 만든다." },
            { code: "HS ← Attention(Qsignal, K, V, mask); HN ← Attention(Qnoise, K, V, mask)", note: "Layer schedule에 따라 full causal 또는 window 128 mask를 쓴다." },
            { code: "λ ← sigmoid(xₜ Wλ); D ← HS − λ ⊙ Repeatg(HN)", note: "Noise output을 signal shape로 반복한 뒤 token별로 뺀다." },
            { code: "G ← sigmoid(reshape(cQ WG)); output ← vec(G ⊙ D) WO", note: "차분 뒤 element-wise output gate와 projection을 적용한다." },
          ]}
          output="GDLA token-mixing update"
        />
        <p className="text-sm leading-7 text-muted-foreground">
          MLA와 GDA는 서로 다른 병목에서 출발한다. MLA는 decode가 옮기는 KV cache의 크기를 줄이는
          <Link className="text-primary hover:underline" to="/cs/ai/differential-attention#boundary"> memory 축</Link>이고,
          <Link className="text-primary hover:underline" to="/cs/ai/differential-attention"> differential attention</Link>의
          signal·noise 차분은 attention이 무엇에 점수를 주는지를 바꾸는 selectivity 축이다(원래 mechanism은 대칭 head를 쓰고, GDA는 그 head 비율을 비대칭으로 바꾼 변형이다).
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          GDLA에서 두 축이 만나는 자리는 두 query path(signal, noise)가 별도 KV cache 없이 같은 compressed latent를 읽는 곳이다. 대신 비용이 두 가지 새로 든다.
          latent 하나를 signal·noise 두 경로가 각각 복원해야 하고, token별 λ·output gate 계산도 MLA 하나만 쓸 때보다 늘어난다.
        </p>
      </section>

      <section id="mhc" className="space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-black tracking-[0.18em] text-primary">02 · Depth information flow</p>
          <h2 className="text-2xl font-black leading-tight sm:text-3xl">mHC는 토큰마다 네 잔차 경로를 어떻게 섞을까?</h2>
          <ShortExplainer spec={MHC_HEAD_SHORT} />
          <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">일반적인 잔차 연결은 직전 상태에 하위 층의 출력을 더한다. Motif 3의 수정된 mHC는 네 경로의 상태를 모아 하위 층의 입력 하나를 만들고, 그 출력을 네 경로에 다시 나눠 준다. 그동안 기존 상태끼리도 섞는다. 이때 쓰는 이중 확률 행렬은 각 행의 합과 각 열의 합이 모두 1이다. 섞는 비율은 토큰마다 정한다.</p>
        </header>
        <TermLesson name="Modified manifold-constrained hyper-connections" oneLine="네 parallel residual stream의 pre·residual·post mapping을 token마다 만들되 residual matrix의 모든 행·열 합을 1로 제한하는 연결 구조이다." shape="4 streams → Hpre reduction → F → Hpost broadcast + Hres stream mixing" example="Motif 3는 post multiplier st를 training 중 2에서 1로 낮춘다. 그러면 post mapping H_post의 각 weight가 가질 수 있는 범위, 곧 layer마다 update를 몇 배까지 키울 수 있는지가 (0,2)에서 (0,1)로 옮겨 간다." boundary="Doubly-stochastic constraint가 loss convergence나 모든 depth의 안정성을 자동으로 증명하지는 않으며, mapping 계산·memory 비용이 더해진다." />
        <MhcFlowViz />
        <ExplainedFormula
          question="한 sublayer 뒤 네 residual stream은 어떤 두 경로를 합칠까?"
          idea="첫 경로는 기존 stream을 convex mixing하고, 둘째 경로는 pre-map으로 고른 sublayer input을 계산한 뒤 post-map으로 네 stream에 다시 배분한다."
          formula={String.raw`\mathbf X_{\ell+1}=\mathbf H_{\rm res}\mathbf X_\ell+\mathbf H_{\rm post}^{\top}F_\ell(\mathbf H_{\rm pre}\mathbf X_\ell)`}
          annotatedFormula={String.raw`\begin{gathered}\mathbf X_{\ell+1}=\underbrace{\mathbf H_{\rm res}\mathbf X_\ell}_{\substack{\text{기존 네 residual stream을}\\[2pt]\text{doubly-stochastic하게 혼합}}}\\[8pt]+\underbrace{\mathbf H_{\rm post}^{\top}F_\ell(\mathbf H_{\rm pre}\mathbf X_\ell)}_{\substack{\text{stream을 하나로 줄여 sublayer 계산 후}\\[2pt]\text{네 stream으로 다시 배분}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\mathbf X_{\ell+1}=\underbrace{\mathbf H_{\rm res}\mathbf X_\ell}_{\substack{\text{기존 네 residual stream을}\\[2pt]\text{doubly-stochastic하게 혼합}}}\\[8pt]+\underbrace{\mathbf H_{\rm post}^{\top}F_\ell(\mathbf H_{\rm pre}\mathbf X_\ell)}_{\substack{\text{stream을 하나로 줄여}\\[2pt]\text{sublayer 계산 후}\\[2pt]\text{네 stream으로 다시 배분}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\mathbf H_{\rm pre}\mathbf X_\ell`, annotation: ["네 stream의 token별 비중을 골라", "sublayer input 하나로 줄인다"] },
            { expression: String.raw`F_\ell(\mathbf H_{\rm pre}\mathbf X_\ell)`, annotation: ["고른 input에 attention 또는 FFN을 적용해", "새 update를 계산한다"] },
            { expression: String.raw`\begin{gathered}\mathbf H_{\rm res}\mathbf X_\ell\\[4pt]+\mathbf H_{\rm post}^{\top}F_\ell(\mathbf H_{\rm pre}\mathbf X_\ell)\end{gathered}`, annotation: ["기존 정보 흐름과 새 update를 합쳐", "다음 layer의 네 stream을 만든다"] },
          ]}
          terms={[
            { symbol: String.raw`\mathbf X_\ell`, name: "parallel residual streams", description: "Layer ℓ에서 token별로 유지하는 4×d state이다." },
            { symbol: String.raw`\mathbf H_{\rm pre}`, name: "pre mapping", description: "네 stream을 sublayer input 하나로 줄이는 nonnegative vector이다." },
            { symbol: String.raw`\mathbf H_{\rm res}`, name: "residual mixing", description: "행·열 합이 1인 4×4 doubly-stochastic matrix이다." },
            { symbol: String.raw`\mathbf H_{\rm post}`, name: "post mapping", description: "Sublayer output을 네 stream에 다시 쓰는 vector이다." },
          ]}
          assumptions={["Mapping은 token마다 동적으로 계산한다.", "Sinkhorn normalization과 mapping logits는 보고서상 FP32로 계산한다.", "Motif의 2→1 annealing은 원 mHC 전체와 구분한 model-specific modification이다."]}
          interpretation="네 stream은 네 개의 독립 모델이 아니다. 같은 layer 안에서 정보가 지나갈 residual width를 늘리고, 제약된 mixing으로 update source를 다시 배치한다."
        />
        <p className="text-sm leading-7 text-muted-foreground">
          H_res를 이중 확률 행렬로 제한하는 원리와 이 제약이 없을 때 신호가 급격히 커질 수 있는 이유는
          <Link className="text-primary hover:underline" to="/cs/ai/hyper-connections-residual-streams"> 하이퍼 연결과 mHC를 설명한 글</Link>에서
          다룬다. 여기서는 Motif 3에서 후단 배율을 2에서 1로 서서히 낮추는 방법을 살핀다.
        </p>
      </section>

      <section id="polynorm" className="space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-black tracking-[0.18em] text-primary">03 · Expert specialization</p>
          <h2 className="text-2xl font-black leading-tight sm:text-3xl">PolyNorm은 전문가마다 다른 반응 곡선을 배운다</h2>
          <ShortExplainer spec={POLYNORM_HEAD_SHORT} />
          <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">어떤 토큰을 맡느냐에 따라 전문가가 자주 받는 입력도 달라진다. 모든 전문가에게 같은 SiLU 게이트를 쓰면 이 차이를 반응 곡선에 담기 어렵다. Expert-Specific PolyNorm은 1차, 2차, 3차 항을 각 항의 제곱평균제곱근(RMS)으로 나눠 크기를 맞춘 뒤, 전문가마다 따로 배운 계수로 세 항을 합친다.</p>
        </header>
        <ExplainedFormula
          question="Expert i는 input z에서 어떤 polynomial activation을 만들까?"
          idea="각 차수의 magnitude를 RMS로 먼저 나눠 scale 폭주를 줄인 뒤, expert별로 학습한 0–1 coefficient와 제한된 bias를 합친다."
          formula={String.raw`\operatorname{PolyNorm}_i(\mathbf z)=\sum_{n=1}^{3}a_{i,n}\frac{\mathbf z^n}{\operatorname{RMS}(\mathbf z^n)}+b_i`}
          annotatedFormula={String.raw`\begin{gathered}\operatorname{PolyNorm}_i(\mathbf z)\\[8pt]=\underbrace{\sum_{n=1}^{3}}_{\substack{\text{1·2·3차}\\[2pt]\text{basis 누적}}}\;\underbrace{a_{i,n}}_{\substack{\text{expert i의}\\[2pt]\text{차수별 비중}}}\;\underbrace{\frac{\mathbf z^n}{\operatorname{RMS}(\mathbf z^n)}}_{\substack{\text{각 polynomial 성분을}\\[2pt]\text{token hidden 차원에서 정규화}}}+\underbrace{b_i}_{\substack{\text{expert별}\\[2pt]\text{제한 bias}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\operatorname{PolyNorm}_i(\mathbf z)\\[8pt]=\underbrace{\sum_{n=1}^{3}}_{\substack{\text{1·2·3차}\\[2pt]\text{basis}\\[2pt]\text{누적}}}\,\underbrace{a_{i,n}}_{\substack{\text{expert i의}\\[2pt]\text{차수별}\\[2pt]\text{비중}}}\;\underbrace{\frac{\mathbf z^n}{\operatorname{RMS}(\mathbf z^n)}}_{\substack{\text{각 polynomial}\\[2pt]\text{성분을}\\[2pt]\text{token hidden}\\[2pt]\text{차원에서}\\[2pt]\text{정규화}}}\\[8pt]+\underbrace{b_i}_{\substack{\text{expert별}\\[2pt]\text{제한 bias}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\frac{\mathbf z^n}{\operatorname{RMS}(\mathbf z^n)}`, annotation: ["각 차수의 input scale을 나눠", "polynomial magnitude를 따로 통제한다"] },
            { expression: String.raw`a_{i,n}\frac{\mathbf z^n}{\operatorname{RMS}(\mathbf z^n)}`, annotation: ["expert·차수별 coefficient를 곱해", "서로 다른 nonlinear response를 만든다"] },
            { expression: String.raw`\sum_{n=1}^{3}a_{i,n}\frac{\mathbf z^n}{\operatorname{RMS}(\mathbf z^n)}+b_i`, annotation: ["세 normalized basis와 bias를 합쳐", "expert gate activation을 완성한다"] },
          ]}
          terms={[
            { symbol: "i", name: "expert index", description: "384 routed expert 또는 shared expert를 구분하는 번호이다." },
            { symbol: "n", name: "polynomial order", description: "1·2·3차 element-wise basis의 차수이다." },
            { symbol: String.raw`a_{i,n}`, name: "expert coefficient", description: "Sigmoid parameterization으로 0과 1 사이에 둔 차수별 weight이다." },
            { symbol: String.raw`b_i`, name: "expert bias", description: "−0.5와 0.5 사이로 clip한 expert별 bias이다." },
          ]}
          assumptions={["RMS는 token별 hidden dimension에서 계산한다.", "Polynomial coefficient의 차이가 사람이 해석할 수 있는 domain specialization을 뜻하지는 않는다.", "보고서의 effective-rank 비교는 약 10B controlled model 범위의 결과이다."]}
          interpretation="PolyNorm은 expert마다 activation shape가 달라지게 두면서 outlier를 통제하려는 방법이다. Motif 3 전체 benchmark의 결과를 이 component 하나의 몫으로 돌릴 수는 없다."
        />
      </section>

      <section id="post-training" className="space-y-6">
        <header className="space-y-3">
          <p className="text-xs font-black tracking-[0.18em] text-primary">04 · Capability integration</p>
          <h2 className="text-2xl font-black leading-tight sm:text-3xl">일곱 교사 모델의 판단을 한 모델에 어떻게 모을까?</h2>
          <ShortExplainer spec={POST_TRAINING_HEAD_SHORT} />
          <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">일곱 교사는 모두 지도 미세 조정(SFT)을 마친 같은 범용 모델에서 출발한다. 분야별 교사 여섯은 GRPO로 훈련하고 소프트웨어 공학을 맡을 교사는 SFT로 훈련한다. 마지막 단계인 MOPD에서는 범용 SFT 모델이 학생이 되어 답을 생성한다. 여기서 질문의 분야를 맡은 교사는 학생이 실제로 고른 토큰마다 자신이 그 토큰에 매긴 로그 확률을 돌려준다.</p>
        </header>
        <TermLesson name="Motif 3 selected-token MOPD" oneLine="Full vocabulary KL 대신 student가 실제로 sample한 token 하나에 대한 teacher·old-student log-probability 차이를 token별 distillation signal로 쓰는 multi-teacher OPD 변형이다." shape="student rollout yₜ → domain teacher log πT(yₜ|hₜ) → ICE-POP weight → student update" example="Agentic prompt는 agent teacher, math prompt는 math teacher로 route하며, environment reward와 reference KL은 MOPD loss에서 제외한다." boundary="일반 MOPD가 항상 chosen-token scalar만 쓰는 것은 아니다. 이것은 Motif 3 보고서가 고른 구체적인 구현이다." />
        <MopdSignalViz />
        <ExplainedFormula
          question="Motif 3 MOPD는 sampled token 하나에서 어떤 방향의 update를 만들까?"
          idea="Teacher가 old student보다 sampled token을 더 지지하면 positive signal, 덜 지지하면 negative signal을 만들고, generation·old policy mismatch가 허용 범위인 token만 쓴다."
          formula={String.raw`d_t=\operatorname{sg}\!\left[\log\frac{\pi_{T(x)}(y_t\mid h_t)}{\pi_{\rm old}(y_t\mid h_t)}\right],\quad \mathcal L_{\rm MOPD}=-\mathbb E_t[\widetilde w_t d_t\log\pi_\theta(y_t\mid h_t)]`}
          annotatedFormula={String.raw`\begin{gathered}d_t=\underbrace{\operatorname{sg}\!\left[\log\frac{\pi_{T(x)}(y_t\mid h_t)}{\pi_{\rm old}(y_t\mid h_t)}\right]}_{\substack{\text{선택 token을 teacher가 old student보다}\\[2pt]\text{얼마나 더 지지하는지 고정 signal로 계산}}},\\[16pt]\mathcal L=-\underbrace{\mathbb E_t[\widetilde w_t d_t\log\pi_\theta(y_t\mid h_t)]}_{\substack{\text{허용 token만 importance-weight해}\\[2pt]\text{현재 student log probability를 update}}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}d_t=\underbrace{\operatorname{sg}\!\left[\log\frac{\pi_{T(x)}(y_t\mid h_t)}{\pi_{\rm old}(y_t\mid h_t)}\right]}_{\substack{\text{선택 token을 teacher가}\\[2pt]\text{old student보다}\\[2pt]\text{얼마나 더 지지하는지}\\[2pt]\text{고정 signal로 계산}}},\\[13pt]\mathcal L=-\underbrace{\mathbb E_t[\widetilde w_t d_t\log\pi_\theta(y_t\mid h_t)]}_{\substack{\text{허용 token만}\\[2pt]\text{importance-weight해}\\[2pt]\text{현재 student log probability를}\\[2pt]\text{update}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\log\frac{\pi_{T(x)}(y_t\mid h_t)}{\pi_{\rm old}(y_t\mid h_t)}`, annotation: ["같은 sampled token의 teacher·old 지지를 비교해", "token별 distillation 방향을 만든다"] },
            { expression: String.raw`\operatorname{sg}[\cdot]`, annotation: ["teacher signal 경로를 detach하므로", "현재 student parameter만 update한다"] },
            { expression: String.raw`\widetilde w_t d_t\log\pi_\theta(y_t\mid h_t)`, annotation: ["policy mismatch filter와 teacher 방향을 곱해", "sampled token의 update 기여를 정한다"] },
          ]}
          terms={[
            { symbol: String.raw`T(x)`, name: "routed teacher", description: "Prompt x의 domain에 배정한 specialist이다." },
            { symbol: String.raw`\pi_{\rm old}`, name: "old student", description: "현재 update 직전의 student policy이다." },
            { symbol: String.raw`\widetilde w_t`, name: "ICE-POP filtered weight", description: "보고서에서는 0.5–5.0 밖의 importance ratio token을 0으로 버린다." },
            { symbol: String.raw`h_t`, name: "student prefix", description: "Prompt와 t 이전까지 student가 생성한 token이다." },
          ]}
          assumptions={["Teacher routing과 tokenizer는 고정돼 있다.", "Motif 3는 full-vocabulary distribution을 계산할 수 있지만 이 run에서는 쓰지 않았다.", "Environment reward와 reference-policy KL은 이 MOPD objective에 들어가지 않는다."]}
          interpretation="RL의 terminal reward와 달리 teacher가 sampled token마다 방향을 준다. 다만 vocabulary 전체 KL보다 훨씬 적은 teacher 정보만 쓰고, long-horizon credit assignment를 자동으로 해결하지도 않는다."
        />
        <p className="text-sm leading-7 text-muted-foreground">
          OPD의 일반 state-distribution mismatch와 full-vocabulary objective는 <Link className="text-primary hover:underline" to="/cs/ai/on-policy-distillation">On-Policy Distillation 글</Link>에서, RL teacher의 GRPO·verifier 조건은 <Link className="text-primary hover:underline" to="/cs/ai/open-r1">Open-R1 글</Link>에서 이어진다.
        </p>
      </section>

      <section id="evidence" className="space-y-6">
        <LessonHeader number="05" eyebrow="근거의 강도" title="공개 설정과 두 실험은 각각 어디까지 설명할까?" figure={<ShortExplainer spec={EVIDENCE_HEAD_SHORT} />}>
          공개 설정에서 확인할 수 있는 것은 모델의 구조다. 약 10B 규모의 통제 실험에서는 GDLA가 손실 3.2에 도달하기까지 MLA보다 토큰을 9.2% 적게 썼다. PolyNorm의 유효 랭크도 이 규모에서 비교했다. 314B 모델의 벤치마크 점수에는 구조와 12.5T 토큰 사전 학습, 시스템 최적화, 후처리 학습의 영향이 모두 들어 있다.
        </LessonHeader>
        <div id="paper-motif3" className="scroll-mt-24"><CitationBlock source="Motif 3: Technical Report" citeKey={1} href="https://arxiv.org/abs/2608.09119"><EvidenceGrid problem="Sparse expert capacity와 KV 효율·attention selectivity·deep optimization·capability integration을 함께 확장" contribution="314B-A13.2B MoE, GDLA, modified mHC, PolyNorm, MTP와 MOPD 통합" assumptions="v1 model·data·training system·sampling·benchmark protocol" scope="공개 configuration, 약 10B diagnostics, full-model report와 evaluation" notClaim="GDLA·PolyNorm·mHC 각각의 314B 독립 기여나 모든 hardware의 우위" /></CitationBlock></div>
        <div id="paper-gda" className="scroll-mt-24"><CitationBlock source="Grouped Differential Attention" citeKey={2} href="https://arxiv.org/abs/2510.06949"><EvidenceGrid problem="대칭 Differential Attention이 signal과 noise에 같은 head capacity를 할당" contribution="Signal head를 더 많이 두고 noise output을 controlled repetition하는 GDA" assumptions="논문의 model scale·head ratio·pretraining/continual-training 조건" scope="GDA formulation과 보고된 generalization·stability comparison" notClaim="Noise head가 실제 irrelevant token을 식별한다는 해석" /></CitationBlock></div>
        <div id="paper-mhc" className="scroll-mt-24"><CitationBlock source="mHC: Manifold-Constrained Hyper-Connections" citeKey={3} href="https://arxiv.org/abs/2512.24880"><EvidenceGrid problem="Unconstrained hyper-connections의 identity mapping 손실과 training instability" contribution="Residual mixing을 manifold에 투영하고 efficient implementation 제안" assumptions="원 mHC paper의 architecture·scale·infrastructure" scope="원 mHC mechanism과 공개 scaling experiment" notClaim="Motif의 post scale 2→1 annealing까지 원 논문이 제안했다는 주장" /></CitationBlock></div>
        <div className="not-prose rounded-lg border border-border p-5 text-sm leading-7 text-muted-foreground">
          <p><strong className="text-foreground">Artifact 경계:</strong> 정식 <a className="text-primary hover:underline" href="https://huggingface.co/Motif-Technologies/Motif-3" target="_blank" rel="noreferrer">Motif-3 model card</a>는 현재 MIT checkpoint·MTP deployment를, <a className="text-primary hover:underline" href="https://github.com/MotifTechnologies/motif3-training-example" target="_blank" rel="noreferrer">training example</a>은 B200 4×8 GPU용 train-only framework를 공개한다. Base checkpoint에서 MTP head가 빠졌다는 설명과 instruction checkpoint의 built-in MTP는 서로 섞지 않는다.</p>
        </div>
      </section>
      <ModelArchitectureCaseMapReturn current="motif" />
    </article>
  );
}
