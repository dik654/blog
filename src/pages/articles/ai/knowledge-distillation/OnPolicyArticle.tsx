import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import DistillationLearningFlowViz from "./viz/DistillationLearningFlowViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OP_FEEDBACK, OP_RELEASE } from "./viz/on-policy-sections.shorts";
import PrefixSourceViz from "./viz/PrefixSourceViz";
import TeacherInterfaceViz from "./viz/TeacherInterfaceViz";
import TeacherRoutingViz from "./viz/TeacherRoutingViz";
import DistillationPathLocator, {
  DistillationMapReturn,
} from "./DistillationPathLocator";

export default function OnPolicyDistillationArticle() {
  return (
    <article>
      <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
        <header>
          <p className="text-sm font-semibold text-primary">
            먼저 prefix를 누가 만들었는가
          </p>
          <h2 className="mt-2 text-3xl font-bold">
            Student가 방문한 상태에서 다시 배운다
          </h2>
        </header>
        <DistillationLearningFlowViz mode="on-policy" />
        <p className="text-lg leading-8">
          고정 teacher response만 배운 student는 inference 때 자기 token을
          이어 붙여 다른 prefix를 만든다. On-policy distillation은 현재 student
          rollout을 teacher에게 다시 보여 주고 같은 prefix의 다음-token
          distribution을 target으로 받는 방식으로 이 state-distribution
          mismatch를 줄인다.
        </p>
        <ContentBoundary article="on-policy-distillation" />
        <DistillationPathLocator current="on-policy" />
      </section>
      <section id="state-mismatch" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            01 · visited state
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            고정 A→B와 student의 A→X는 다른 학습 상태다
          </h2>
        </header>
        <PrefixSourceViz />
        <p>
          Autoregressive decoding에서는 방금 생성한 token이 다음 input이 되기 때문에,
          고정 teacher sequence만 배운 student는 자기가 실수한 뒤에 어떤 token을
          내야 하는지 본 적이 없다.
        </p>
        <ExplainedFormula
          question="Fixed response와 student rollout을 어떤 mixture로 고르는가?"
          idea={
            <>
              λ는 example마다 현재 student가 만든 prefix를 쓸 확률이다. 어느 prefix가 뽑히든 다음-token target은 teacher가 주며, λ는 teacher weight가 아니다.
            </>
          }
          formula={String.raw`s\sim(1-\lambda)d_{\rm fixed}+\lambda d_{\pi_s}`}
          annotatedFormula={String.raw`\begin{aligned}b&=\underbrace{\operatorname{Bernoulli}(\lambda)}_{\text{student prefix 사용 여부 추첨}}\\[4pt]s&=\underbrace{(1-b)s_{\rm fixed}+b\,s_{\pi_s}}_{\text{학습할 prefix source 선택}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\operatorname{Bernoulli}(\lambda)`,
              annotation: [
                "0과 1 사이 λ로 source flag를 뽑아",
                "fixed와 student state 비율을 통제",
              ],
            },
            {
              expression: String.raw`(1-b)s_{\rm fixed}+b\,s_{\pi_s}`,
              annotation: [
                "flag가 0이면 고정, 1이면 student prefix를 골라",
                "teacher가 채점할 실제 state 결정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\lambda`,
              name: "on-policy mixture",
              description: "Student-generated prefix를 쓸 확률",
            },
            {
              symbol: String.raw`d_{\rm fixed}`,
              name: "fixed-prefix distribution",
              description: "Dataset·teacher response가 만든 state 분포",
            },
            {
              symbol: String.raw`d_{\pi_s}`,
              name: "student-visited distribution",
              description:
                "현재 student policy가 rollout에서 방문한 state",
            },
            {
              symbol: "b",
              name: "source flag",
              description:
                "이번 example의 prefix source를 고르는 0/1 변수",
            },
          ]}
          assumptions={[
            "Sampling으로는 gradient를 보내지 않는다.",
            "λ schedule과 decoding policy는 artifact에 남긴다.",
            "λ=1이어도 target은 teacher가 준다.",
          ]}
          interpretation="λ=0은 fixed response, λ=1은 student rollout이다. λ=.5는 두 source를 섞을 뿐 teacher confidence를 절반으로 낮춘다는 뜻은 아니다."
        />
        <p>
          두 경우 모두 target은 teacher가 주고, 달라지는 것은 그 target을 받는
          prefix다. λ=1이면 student가 자기 rollout이 방문한 prefix(student
          rollout distribution, 위 식의 d_{"{π_s}"}) 위에서 배우고 λ=0이면
          dataset·teacher response가 만든 고정 prefix(d_{"{fixed}"}) 위에서만
          배우는데, 이 갈림은{" "}
          <Link
            className="text-primary hover:underline"
            to="/cs/ai/rl-foundations-for-llm-post-training#on-vs-off-policy"
          >
            on-policy·off-policy 학습
          </Link>
          구분의 한 사례다. On-policy distillation이라는 이름은 이 축에서
          student rollout distribution 쪽을 가리킨다.
        </p>
      </section>
      <section id="teacher-feedback" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            02 · dense correction
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            같은 prefix에서 두 모델의 다음-token 분포를 비교한다
          </h2>
        </header>
        <ShortExplainer spec={OP_FEEDBACK} />
        <p>
          Student가 만든 prefix s를 teacher와 student에 똑같이 넣는다. Teacher
          distribution은 stop-gradient target으로 두고 student distribution만
          update하며, feedback은 선택 token 하나가 아니라 vocabulary 전체의 상대
          정보다.
        </p>
        <p>
          이렇게 매 token마다 teacher의 vocabulary 확률 분포 전체를 신호로 쓰는
          것을 token-level teacher signal이라고 부른다. 정답 token 하나만
          맞히라는 신호보다 훨씬 조밀해서, 같은 prefix에서 student가 무엇을
          더 배우고 덜 배워야 하는지 위치마다 알 수 있다.
        </p>
        <ExplainedFormula
          question="Student-visited prefix의 token feedback은 어떻게 계산하는가?"
          idea={
            <>
              같은 prefix에서 teacher q와 student p를 만든 뒤, teacher support를 student가 덮도록 forward KL을 평균한다.
            </>
          }
          formula={String.raw`L_{\rm OP}=\mathbb E_{s\sim d_{\pi_s}}D_{\rm KL}(q_t(\cdot\mid s)\Vert p_s(\cdot\mid s))`}
          annotatedFormula={String.raw`\begin{aligned}s&\sim\underbrace{d_{\pi_s}}_{\text{현재 student가 방문한 prefix}}\\[4pt]q&=\underbrace{q_t(\cdot\mid s)}_{\text{teacher의 다음-token target}}\\[4pt]p&=\underbrace{p_s(\cdot\mid s)}_{\text{student의 다음-token 분포}}\\[4pt]L_{\rm OP}&=\underbrace{\mathbb E_sD_{\rm KL}(q\Vert p)}_{\text{방문 state에서 teacher support 모방}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}s\sim\underbrace{d_{\pi_s}}_{\text{현재 student가 방문한 prefix}}\\[9pt]q=\underbrace{q_t(\cdot\mid s)}_{\text{teacher의 다음-token target}}\\[9pt]p=\underbrace{p_s(\cdot\mid s)}_{\text{student의 다음-token 분포}}\\[9pt]L_{\rm OP}=\underbrace{\mathbb E_sD_{\rm KL}(q\Vert p)}_{\substack{\text{방문 state에서}\\[2pt]\text{teacher support 모방}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`s\sim d_{\pi_s}`,
              annotation: [
                "현재 student로 rollout해",
                "실제 inference에 가까운 prefix 수집",
              ],
            },
            {
              expression: String.raw`q_t(\cdot\mid s)`,
              annotation: [
                "동일 prefix를 frozen teacher에 넣어",
                "vocabulary 전체 target 생성",
              ],
            },
            {
              expression: String.raw`D_{\rm KL}(q\Vert p)`,
              annotation: [
                "teacher expectation으로 student 누락을 벌줘",
                "dense token feedback으로 update",
              ],
            },
          ]}
          terms={[
            {
              symbol: "s",
              name: "visited prefix",
              description: "Student가 지금까지 생성한 token sequence",
            },
            {
              symbol: "q_t",
              name: "teacher token distribution",
              description: "같은 prefix에 대한 frozen target",
            },
            {
              symbol: "p_s",
              name: "student token distribution",
              description: "Update 대상인 현재 policy",
            },
            {
              symbol: String.raw`d_{\pi_s}`,
              name: "student state distribution",
              description: "현재 policy rollout이 만드는 prefix 분포",
            },
          ]}
          assumptions={[
            "Teacher와 student의 vocabulary가 같거나 explicit mapping이 있다.",
            "Teacher scoring cost와 cache policy를 기록한다.",
            "Teacher가 틀리는 slice에는 hard·verifier anchor가 필요하다.",
          ]}
          interpretation="Student가 A→X를 만들면 teacher도 A→X 뒤를 채점한다. 고정 A→B→C만 되풀이할 때와 달리 student가 실제로 낸 실수 뒤의 correction을 배운다."
        />
        <div id="paper-gkd">
          <CitationBlock
            source="Agarwal et al. — On-Policy Distillation of Language Models"
            citeKey={1}
            type="paper"
            href="https://arxiv.org/abs/2306.13649"
          >
            <p>
              <strong>문제:</strong> 고정 data와 student rollout 사이의 state
              mismatch를 줄이는 일
            </p>
            <p>
              <strong>기여:</strong> On/off-policy mixture에서 teacher
              divergence를 줄이는 GKD를 제안했다.
            </p>
            <p>
              <strong>전제:</strong> 논문의 model·task·sampling·divergence 조건
            </p>
            <p>
              <strong>근거 범위:</strong> Language-model distillation
              실험
            </p>
            <p>
              <strong>말하지 않는 것:</strong> On-policy data가 teacher 오류나
              reward hacking을 저절로 없애 주지는 않는다.
            </p>
          </CitationBlock>
        </div>
      </section>
      <section id="multi-teacher" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · policy-space integration
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            Teacher는 prompt domain을 보고 고른다
          </h2>
        </header>
        <TeacherRoutingViz />
        <p>
          Math·instruction·SWE teacher를 checkpoint 평균으로 합치려면
          representation이 정렬돼 있다고 가정해야 한다. Policy-space
          integration은 그 대신 prompt domain k를 먼저 정하고, student rollout
          s에는 그 domain의 frozen teacher qk를 target으로 붙인다.
        </p>
        <ExplainedFormula
          question="Multi-teacher on-policy loss에서 domain mixture는 어디에 들어가는가?"
          idea={
            <>
              Domain k를 target mixture ρ로 뽑아 그 prompt에서 student rollout을 만들면, teacher k가 같은 prefix를 채점한다.
            </>
          }
          formula={String.raw`L=\sum_k\rho_k\,\mathbb E_{s\sim d_{\pi_s}(\cdot\mid k)}D(q_k(\cdot\mid s)\Vert p_s(\cdot\mid s))`}
          annotatedFormula={String.raw`\begin{aligned}k&\sim\underbrace{\rho}_{\text{target domain mixture}}\\[4pt]s&\sim\underbrace{d_{\pi_s}(\cdot\mid k)}_{\text{domain prompt의 student rollout}}\\[4pt]q_k&=\underbrace{q_k(\cdot\mid s)}_{\text{선택 domain teacher의 feedback}}\\[4pt]L&=\underbrace{\sum_k\rho_k\,\mathbb E_sD(q_k\Vert p_s)}_{\text{domain별 loss를 목표 비율로 통합}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}k\sim\underbrace{\rho}_{\text{target domain mixture}}\\[9pt]s\sim\underbrace{d_{\pi_s}(\cdot\mid k)}_{\substack{\text{domain prompt의}\\[2pt]\text{student rollout}}}\\[9pt]q_k=\underbrace{q_k(\cdot\mid s)}_{\substack{\text{선택 domain teacher의}\\[2pt]\text{feedback}}}\\[9pt]L=\underbrace{\sum_k\rho_k\,\mathbb E_sD(q_k\Vert p_s)}_{\substack{\text{domain별 loss를}\\[2pt]\text{목표 비율로 통합}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`k\sim\rho`,
              annotation: [
                "배포 목표 비율로 domain을 선택해",
                "specialist routing과 batch mixture 고정",
              ],
            },
            {
              expression: String.raw`s\sim d_{\pi_s}(\cdot\mid k)`,
              annotation: [
                "선택 domain prompt에서 student가 생성해",
                "현재 capability의 visited state 수집",
              ],
            },
            {
              expression: String.raw`\sum_k\rho_k\mathbb E_sD(q_k\Vert p_s)`,
              annotation: [
                "각 specialist feedback을 domain weight로 합쳐",
                "한 student policy objective 생성",
              ],
            },
          ]}
          terms={[
            {
              symbol: "k",
              name: "domain index",
              description: "Math·instruction·SWE 같은 specialist domain",
            },
            {
              symbol: String.raw`\rho_k`,
              name: "target domain weight",
              description: "Training과 배포에서 원하는 domain 비율",
            },
            {
              symbol: "q_k",
              name: "domain teacher",
              description: "Domain k의 frozen token policy",
            },
            {
              symbol: "p_s",
              name: "shared student",
              description: "모든 domain capability를 담을 하나의 policy",
            },
          ]}
          assumptions={[
            "Prompt domain label과 routing rule은 고정한다.",
            "Teacher의 vocabulary와 chat template 호환성을 확인한다.",
            "Worst-domain과 general capability regression은 따로 승인한다.",
          ]}
          interpretation="평균 score가 좋다는 것만으로는 승인하지 않는다. 한 specialist를 합치는 동안 다른 domain이 무너지지 않는지 worst-domain slice를 함께 본다."
        />
        <div id="paper-mopd">
          <CitationBlock
            source="MOPD — Multi-Teacher On-Policy Distillation"
            citeKey={2}
            type="paper"
            href="https://arxiv.org/abs/2606.30406"
          >
            <p>
              <strong>문제:</strong> Domain별 post-training capability를 한
              student에 통합하는 일
            </p>
            <p>
              <strong>기여:</strong> Student rollout에서 specialist teacher를
              route하는 policy-space 증류를 평가했다.
            </p>
            <p>
              <strong>전제:</strong> 논문의 teacher origin·domain·model·training
              조건
            </p>
            <p>
              <strong>근거 범위:</strong> 보고된 LLM capability-integration
              실험
            </p>
            <p>
              <strong>말하지 않는 것:</strong> 임의 checkpoint 조합이나 모든
              domain의 무손실 통합을 보장하지는 않는다.
            </p>
          </CitationBlock>
        </div>
      </section>
      <section id="motif-mopd-case" className="mb-16 scroll-mt-20 space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            04 · Motif 3 case
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            Motif 3는 선택 token의 log-probability를 썼다
          </h2>
        </header>
        <TeacherInterfaceViz />
        <p>
          Motif 3의 MOPD에서 on-policy trajectory를 만드는 것은 general SFT
          student다. Prompt domain에 맞는 일곱 specialist 가운데 하나가 sample된
          token마다 scalar log probability를 매긴다.
        </p>
        <p>
          Generation policy와 update 직전 old policy 사이의 차이는 ICE-POP
          importance filter로 제한하고, environment reward와 reference-policy KL은
          이 distillation objective에 넣지 않는다.
        </p>
        <p>
          앞 절의 full-vocabulary divergence를 구현하는 길이 이것 하나는 아니다.
          같은 on-policy·multi-teacher 틀에서도 teacher interface는 full
          distribution, top-k logits, chosen-token scalar처럼 달라질 수 있다.
          Motif의 정확한 식과 7-teacher pipeline은{" "}
          <Link className="text-primary hover:underline" to="/cs/ai/motif-3-architecture#post-training">
            Motif 3 구조 글
          </Link>
          에서 다룬다.
        </p>
        <div id="paper-motif3-mopd">
          <CitationBlock
            source="Motif 3: Technical Report — selected-token MOPD"
            citeKey={3}
            type="paper"
            href="https://arxiv.org/abs/2608.09119"
          >
            <p><strong>문제:</strong> RL·SFT로 만든 일곱 specialist capability를 general student에 통합하는 일</p>
            <p><strong>기여:</strong> Student rollout의 sampled token에 대한 routed-teacher log probability와 ICE-POP filter를 사용했다.</p>
            <p><strong>전제:</strong> Motif 3의 same-origin teacher·domain routing·policy-version·tokenizer 조건</p>
            <p><strong>근거 범위:</strong> 보고서의 구체적 MOPD implementation과 final model evaluation</p>
            <p><strong>말하지 않는 것:</strong> Chosen-token scalar가 full-vocabulary KL보다 항상 좋거나 long-horizon credit assignment를 해결한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
      <section id="release-gate" className="mb-16 scroll-mt-20 space-y-5">
        <header>
          <p className="text-sm font-semibold text-primary">
            05 · release gate
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            비용과 domain별 품질을 함께 본다
          </h2>
        </header>
        <ShortExplainer spec={OP_RELEASE} />
        <p>
          λ schedule과 sampler, teacher revision, token divergence, rollout
          quality, domain mixture, cost, independent evaluation은 모두 남겨 둔다.
          같은 model 세대를 teacher로 되풀이하는 문제는{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/ai/self-distillation"
          >
            self-distillation
          </a>
          에서 따로 다룬다.
        </p>
      </section>
      <DistillationMapReturn current="on-policy" />
    </article>
  );
}
