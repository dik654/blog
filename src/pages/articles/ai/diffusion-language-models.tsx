import ShortExplainer from "@/components/viz/ShortExplainer";
import { DLM_BOUNDARY, DLM_REVERSE } from "./diffusion-language-models/viz/sections.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import DiffusionLanguageRefinementViz from "./diffusion-language-models/viz/DiffusionLanguageRefinementViz";
import ForwardMaskingViz from "./diffusion-language-models/viz/ForwardMaskingViz";
import RuntimeCacheViz from "./diffusion-language-models/viz/RuntimeCacheViz";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "./shared/DiffusionLearningLocator";

export default function DiffusionLanguageModelsArticle() {
  return (
    <div id="overview" className="space-y-16">
      <DiffusionLearningLocator current="language" />
      <section id="ar-vs-diffusion" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          확산 언어 모델은 문장 전체의 빈칸을 여러 번에 걸쳐 채운다
        </h2>
        <DiffusionLanguageRefinementViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            autoregressive language model은 왼쪽 prefix가 정해지면 다음 token 하나의 확률을 낸다. diffusion language model은 거꾸로 가는 길을 정하기 전에 forward process부터 만든다. 다 완성된 token sequence를 MASK로 조금씩 가려 가는 과정이다. 반대 방향으로 갈 때는 지금 보이는 token 전체를 써서 가려진 위치를 복원한다. 둘 다 확률 model이지만 확률을 쪼개는 방식(factorization)과 sampling 중에 들고 있는 상태가 다르다.
          </p>
          <p>
            data를 단순한 noise 상태로 보냈다가 reverse step 여러 번으로 되돌린다는 점은 image diffusion과 닮았다. 그러나 language token은 이산적인 범주라는 점이 다르다. 대표적인 masked diffusion은 Gaussian 값을 조금씩 더하지 않고, 원 token을 한번 들어가면 빠져나오지 않는(absorbing) 특별한 상태인 <code>[MASK]</code>로 바꾼다.
          </p>
          <p>
            “Diffusion LLM은 image diffusion을 text에 그대로 옮긴 것”이라는 말은 절반만 맞다. 생성 원리는 공유한다. 그러나 corruption kernel, output 분포, loss, runtime은 모두 이산 token에 맞춰 새로 설계한다.
          </p>
        </div>
        <ContentBoundary article="diffusion-language-models" />
      </section>

      <section id="forward-objective" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          정방향 과정에서 토큰마다 원래 값을 남길지 MASK로 바꿀지 정한다
        </h2>
        <ForwardMaskingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Clean sequence <code>x</code>에서 noise time <code>t∈[0,1]</code>를 뽑은 뒤, 각 위치를 확률 <code>t</code>로 MASK로 바꾼다. <code>t=0.2</code>이면 평균 20%가 가려지고, <code>t=1</code>이면 모든 위치가 MASK가 된다. network는 가려진 위치의 원 token만 cross-entropy로 맞힌다.
          </p>
          <p>
            BERT가 15%를 고정해 가리는 masked-language modeling과 겉모양은 비슷하다. 하지만 맡은 일은 같지 않은데, masked diffusion은 0에서 1까지 여러 mask ratio를 학습하고, 그렇게 배운 denoiser를 실제 생성용 reverse chain에 쓴다.
          </p>
          <p>
            MDLM은 absorbing mask process와 SUBS parameterization을 써서, objective를 mask ratio별로 가중한 masked-LM loss의 혼합(mixture)까지 단순하게 만들었다.
          </p>
        </div>
        <ExplainedFormula
          question="time t에서 token 하나는 어떤 확률로 원래 값을 지키고 어떤 확률로 MASK가 될까?"
          idea="이산 상태는 평균낼 수 없으니, 두 가지 범주형 결과에 확률 질량을 나눠 담는다. 1−t는 원 token에, t는 absorbing MASK 상태에 둔다."
          formula={String.raw`q(x_t^i\mid x_0^i)=(1-t)\,\delta_{x_0^i}+t\,\delta_{m}`}
          annotatedFormula={String.raw`\begin{gathered}q(x_t^i\mid x_0^i)=\underbrace{(1-t)\,\delta_{x_0^i}}_{\text{원 token을 유지하는 질량}}+\underbrace{t\,\delta_m}_{\text{MASK state로 보내는 질량}},\\[8pt] \underbrace{(1-t)+t}_{\text{전체 확률 질량}}=1\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}q(x_t^i\mid x_0^i)\\[8pt]=\underbrace{(1-t)\,\delta_{x_0^i}}_{\text{원 token을 유지하는 질량}}\\[8pt]{}+\underbrace{t\,\delta_m}_{\text{MASK state로 보내는 질량}},\\[8pt]\underbrace{(1-t)+t}_{\text{전체 확률 질량}}=1\end{gathered}`}
          operations={[
            { expression: String.raw`(1-t)\,\delta_{x_0^i}`, annotation: ["낮은 noise time에는 큰 질량을 원 token에 두어", "보이는 context를 유지"] },
            { expression: String.raw`t\,\delta_m`, annotation: ["남은 질량을 특별한 MASK category에 두어", "복원해야 할 위치 생성"] },
            { expression: String.raw`(1-t)+t`, annotation: ["두 outcome의 질량을 더해", "categorical probability 1 유지"] },
          ]}
          terms={[
            { symbol: String.raw`x_0^i`, name: "Clean token", description: "원래 sequence의 i번째 vocabulary token이다." },
            { symbol: "m", name: "Absorbing MASK", description: "forward에서 한번 들어가면 원 token 정보가 사라지는 특별한 상태다." },
            { symbol: "t", name: "Masking time", description: "이 단순한 schedule에서 각 위치가 MASK일 확률이다." },
          ]}
          assumptions={["token 위치마다 따로 masking하는 absorbing process의 가장 단순한 꼴이다.", "실제 논문에는 continuous-time 표기, schedule 가중치, padding과 condition token의 masking 규칙이 더 붙는다."]}
          interpretation="이 식에서 token ID를 숫자로 보간하는 일은 없다. 원 token과 MASK라는 두 범주형 결과 사이에서 확률 질량만 옮겨 갈 뿐이다."
        />
        <ExplainedFormula
          question="loss는 왜 MASK가 된 위치에서만 원 token의 log probability를 계산할까?"
          idea="보이는 token은 정답이 이미 입력에 있으니 베끼는 데 loss를 주지 않는다. indicator로 가려진 위치만 골라낸 다음, time별 weight를 곱해 reverse process 전체의 likelihood bound에 맞춘다."
          formula={String.raw`\mathcal L(\theta)=\mathbb E_{x,t,x_t}\!\left[w(t)\sum_{i=1}^{L}\mathbf 1[x_t^i=m]\,\big(-\log p_\theta(x_0^i\mid x_t,t)\big)\right]`}
          annotatedFormula={String.raw`\mathcal L(\theta)=\mathbb E\!\left[\underbrace{w(t)}_{\text{noise-time 가중치}}\underbrace{\sum_{i=1}^{L}\mathbf 1[x_t^i=m]}_{\text{MASK 위치만 선택}}\underbrace{\big(-\log p_\theta(x_0^i\mid x_t,t)\big)}_{\text{원 token의 cross-entropy}}\right]`}
          mobileFormula={String.raw`\begin{gathered}\mathcal L(\theta)=\mathbb E\!\Big[\\[8pt]\underbrace{w(t)}_{\substack{\text{noise-time}\\[2pt]\text{가중치}}}\quad\underbrace{\sum_{i=1}^{L}\mathbf 1[x_t^i=m]}_{\substack{\text{MASK 위치만}\\[2pt]\text{선택}}}\\[8pt]\underbrace{\big(-\log p_\theta(x_0^i\mid x_t,t)\big)}_{\text{원 token의 cross-entropy}}\Big]\end{gathered}`}
          operations={[
            { expression: String.raw`\mathbf 1[x_t^i=m]`, annotation: ["현재 위치가 MASK인지 확인해", "보이는 token의 trivial copy loss 제거"] },
            { expression: String.raw`-\log p_\theta(x_0^i\mid x_t,t)`, annotation: ["원 token에 준 확률을 negative log로 바꿔", "틀린 복원에 큰 penalty 부여"] },
            { expression: String.raw`w(t)\sum_{i=1}^{L}`, annotation: ["time별 가중치와 모든 masked 위치를 합쳐", "한 sequence의 denoising objective 구성"] },
          ]}
          terms={[
            { symbol: "L", name: "Sequence length", description: "지금 학습하는 sequence의 token 위치 수다." },
            { symbol: String.raw`p_\theta`, name: "Mask predictor", description: "양쪽 문맥을 모두 읽고 가려진 위치마다 vocabulary 분포를 낸다." },
            { symbol: "w(t)", name: "Time weighting", description: "고른 variational objective와 schedule에 맞춰 noise time별 기여를 조절한다." },
          ]}
          assumptions={["conditioning prompt는 남기고 response 위치만 가리는 SFT에서는 indicator의 범위가 response로 좁혀진다.", "정확한 w(t)는 MDLM·LLaDA 같은 formulation마다 다르므로 상수 하나로 일반화하지 않는다."]}
          interpretation="모양은 masked-LM loss를 닮았지만, 무작위 mask ratio와 reverse sampler까지 함께 정해야 생성 diffusion의 약속이 갖춰진다."
        />
        <div id="paper-mdlm" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Sahoo et al. · Simple and Effective Masked Diffusion Language Models"
            citeKey={1}
            href="https://arxiv.org/abs/2406.07524"
          >
            NeurIPS 2024의 MDLM은 absorbing MASK와 SUBS parameterization으로 continuous-time variational objective를 가중 masked-LM loss로 단순화하고, encoder-only backbone과 semi-autoregressive sampler를 평가했다. perplexity 결과는 그 data·model·sampler 범위 안의 것이다.
          </CitationBlock>
        </div>
      </section>

      <section id="reverse-sampling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          역방향 과정에서 여러 칸을 함께 채우고 일부는 다시 지우며 확정한 칸을 늘린다
        </h2>
        <ShortExplainer spec={DLM_REVERSE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            sampling은 response를 모두 가린 상태에서 출발한다. step마다 양방향 Transformer가 가려진 위치 전부의 vocabulary 분포를 낸다. 그 가운데 일부 token을 채운 뒤, 다음 time의 mask 수에 맞춰 신뢰도가 낮은 위치를 다시 MASK로 돌려보낼 수도 있다. AR은 왼쪽 token을 한번 정하면 영영 바꾸지 않는다. 여기서는 뒤쪽 문맥을 보고 앞쪽 후보를 고치는 길이 열린다.
          </p>
          <p>
            그렇다고 거듭 고친 결과가 늘 정답 쪽으로 가는 것은 아니다. 초반에 잘못 뽑은 고신뢰도 token이 그대로 굳거나, confidence가 calibration되지 않아 중요한 token이 계속 remask될 수 있다. step 수, remasking schedule, token 고르는 방식은 quality와 latency를 함께 흔드는 sampler hyperparameter다.
          </p>
        </div>
        <AlgorithmBlock
          title="Low-confidence remasking을 쓰는 masked diffusion sampler"
          input={["prompt tokens p", "response length L", "sampling steps S", "trained mask predictor p_θ", "temperature와 remask schedule"]}
          steps={[
            { code: "r ← [MASK]^L", note: "응답 영역 L개를 전부 absorbing MASK 상태로 초기화한다." },
            { code: "for k = S, S−1, …, 1:", note: "mask가 많은 상태에서 적은 상태 쪽으로 reverse time을 진행한다." },
            { code: "  logits ← p_θ(concat(p, r), t=k/S)", note: "causal mask 없이 prompt와 지금의 response 전체를 읽는다." },
            { code: "  candidates, confidence ← sample(logits at masked positions)", note: "forward 한 번에 가려진 위치 전부의 token 후보와 신뢰도를 얻는다." },
            { code: "  r[masked] ← candidates", note: "이번 step에서는 가려진 위치를 일단 채워 둔다." },
            { code: "  keep_count ← schedule(k−1, S, L)", note: "다음 step까지 확정해 둘 token 수를 정한다." },
            { code: "  r[lowest_confidence outside keep_count] ← [MASK]", note: "미덥지 않은 token은 다음 forward에서 문맥 전체를 보고 다시 예측하게 한다." },
          ]}
          repeatUntil="reverse step S번을 마치거나 MASK가 모두 없어질 때까지 되풀이한다."
          output="완성된 response token sequence r"
        />
        <div id="paper-llada" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Nie et al. · Large Language Diffusion Models (LLaDA)"
            citeKey={2}
            href="https://arxiv.org/abs/2502.09992"
          >
            LLaDA는 무작위 mask ratio pretraining과 SFT, low-confidence remasking을 대규모 language model에 적용했다. 8B benchmark와 reversal-task 결과는 저자가 스스로 보고한 것이며, diffusion이 GPT 계열 전체보다 낫다는 일반 결론은 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="runtime-blocks" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          토큰을 병렬로 뽑으려면 단계마다 전체 문맥을 다시 읽는 비용이 든다
        </h2>
        <RuntimeCacheViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            full-sequence masked diffusion은 forward 한 번에 여러 token을 채울 수 있다. 그런데 다음 reverse step에 가면 여러 위치의 token 상태가 바뀌어 있으니, sequence 전체의 attention을 다시 계산하는 것이 기본이다. decoder-only AR의 causal prefix처럼 “앞부분은 영영 바뀌지 않는다”고 기댈 수 없어서, 흔한 token 단위 KV cache를 그대로 쓰기 어렵다.
          </p>
          <p>
            그래서 속도는 <code>한 step에서 채운 유효 token 수</code>만 보고 판단하지 않는다.
            sequence length, sampling step 수, block size, forward latency, remask 비율, quality를 함께 재야 한다. LLaDA 논문도 system 수준의 KV-cache 최적화가 없는 초기 구현이라는 한계를 적어 두었다.
          </p>
          <p>
            block diffusion은 이 비용을 덜어 보려는 절충안이다. block 사이는 autoregressive하게 확정해 앞 block을 causal prefix로 cache해 두고, 지금 block 안에서만 diffusion으로 token 여러 개를 고친다. full diffusion이 미래 block까지 다 보면서 앞 token을 자유롭게 고치던 장점은 여기서 일부 내려놓는다.
          </p>
        </div>
        <TermBreakdown
          title="AR·full diffusion·block diffusion의 runtime 경계"
          items={[
            { term: "Autoregressive", description: "다음 token 하나를 내고, 이미 확정한 prefix의 K/V를 다시 쓴다.", boundary: "forward 한 번에 나오는 위치 수는 적지만 cache와 streaming이 단순하다." },
            { term: "Full-sequence diffusion", description: "응답 전체의 가려진 위치를 함께 예측하고 여러 step에 걸쳐 고친다.", boundary: "상태가 통째로 바뀌므로 보통의 causal KV cache와 고정 prefix라는 가정이 잘 맞지 않는다." },
            { term: "Block diffusion", description: "끝난 block은 causal prefix로 확정하고, 지금 block 안에서만 diffusion으로 다듬는다.", boundary: "block 바깥의 미래 문맥을 써서 아무 순서로나 고치는 일은 제한된다." },
            { term: "Semi-autoregressive sampling", description: "token 묶음을 순서대로 만들되 묶음 안에서는 masked generation을 쓰는 넓은 계열이다.", boundary: "논문마다 block의 정의, training objective, cache 범위가 달라서 이름이 같다는 이유만으로 속도를 비교하지 않는다." },
          ]}
        />
        <div id="paper-block-diffusion" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Arriola et al. · Block Diffusion: Interpolating Between Autoregressive and Diffusion Language Models"
            citeKey={3}
            href="https://openreview.net/pdf?id=tyEyYT267x"
          >
            ICLR 2025의 Block Diffusion은 block 사이의 AR factorization과 block 안의 diffusion을 결합해, 길이 제한 없는 생성과 일부 KV caching을 지원한다. 그렇다고 full diffusion을 빠르게 하는 유일한 방법이라는 뜻도, 어떤 block size에서나 AR·diffusion보다 빠르다는 보장도 아니다.
          </CitationBlock>
        </div>
        <ProgressiveDetail
          title="Dream처럼 AR checkpoint에서 출발한 Diffusion LLM도 같은 계열일까?"
          preview="mask 기반 discrete diffusion이라는 큰 계열은 같지만 initialization, noise rescheduling, training data가 달라서, 결과를 LLaDA나 MDLM의 것으로 그대로 돌릴 수 없다."
        >
          <p>
            Dream 7B는 AR 기반 initialization과 context에 맞춰 조절하는 token 단위 noise rescheduling을 썼다고 보고했다.
            LLaDA나 MDLM을 처음부터 학습한 실험 recipe와는 설정이 다르다. 2025년 preprint의 planning·coding·infilling 결과도 그 checkpoint와 evaluation 안에서 읽어야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="world-model-boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          확산 언어 모델과 물리 세계의 변화를 예측하는 모델은 어떻게 다를까?
        </h2>
        <ShortExplainer spec={DLM_BOUNDARY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Diffusion LLM은 아무 순서로나 생성하고 빈칸을 채우는(infilling) 식으로 language sequence를 고치는 새 policy를 내놓았다.
            그러나 token sequence를 복원하는 능력과 action 뒤의 물리 상태를 예측하는 능력은 별개다.
          </p>
          <p>
            world model까지 가려면 visual state와 time, action을 함께 표현해야 한다. dynamics objective와 closed-loop evaluation도 더 있어야 한다.
          </p>
          <p>
            diffusion backbone을 VLM·VLA에 붙이는 연구도 나왔지만 아직 빠르게 바뀌는 단계다. “양방향으로 token을 고치니 계획도 잘 세울 것”이라는 직관만으로는 robot 성공률이 정해지지 않는다.
          </p>
          <p>
            base model과 데이터, inference budget을 똑같이 두고 AR policy와 diffusion policy를 비교해야 한다. 이때는 trajectory 성공률만이 아니라 latency와 실패에서 회복하는 모습도 함께 본다.
          </p>
          <p>
            큰 지도 위에 다시 올려 보면 <Link to="/cs/ai/modern-image-model-stack">image stack</Link>은 spatial sample 생성을, Diffusion LLM은 이산 sequence 다듬기를, world model은 action에 따라 달라지는 시간 전이를 맡는다. 세 축은 서로 결합할 수 있지만, 이름이 비슷하다는 이유로 한 줄짜리 진화로 묶이지는 않는다.
          </p>
        </div>
      </section>
      <DiffusionLearningMapReturn current="language" />
    </div>
  );
}
