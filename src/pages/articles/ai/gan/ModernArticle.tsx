import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { ganTree } from "./fileTree";
import GanGameViz from "./GanGameViz";
import OptimalDiscriminatorViz from "./viz/OptimalDiscriminatorViz";
import GeneratorSignalViz from "./viz/GeneratorSignalViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DISTRIBUTION_HEAD_SHORT, DISCRIMINATOR_HEAD_SHORT, OBJECTIVE_HEAD_SHORT, BOUNDARY_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { GanLearningLocator, GanLearningMapReturn } from "../shared/GanLearningLocator";

const ORIGINAL = "https://arxiv.org/abs/1406.2661";

export default function GanFoundationsArticle() {
  const sidebar = useCodeSidebar();
  return (
    <>
    <article id="overview" className="space-y-16">
      <GanLearningLocator current="game" />
      <section id="distribution" className="space-y-6">
        <Header
          n="00"
          kicker="먼저 만드는 것"
          title="생성기는 확률 값을 내놓지 않고 표본의 분포를 만든다"
        />
        <ShortExplainer spec={DISTRIBUTION_HEAD_SHORT} />
        <GanGameViz />
        <p className="text-lg leading-8">
          먼저 <strong>생성기</strong>(generator) 하나만 보자. 이미지·소리 같은
          데이터 표본 <code>x̃</code>를 곧바로 뽑기는 어려우니, 쉽게 뽑을 수 있는
          잠재 벡터(latent vector) <code>z</code>를 함수에 넣어 <code>x̃</code>로
          바꾼다. 이 함수가 생성기이고, 그림에서는 &ldquo;만드는 쪽&rdquo;이라
          부른다.
        </p>
        <Term
          name="암묵적 생성기와 푸시포워드(implicit generator pushforward)"
          shape="z → Gθ(z)=x̃"
          meaning="잠재 분포의 점들을 생성기가 데이터 공간으로 옮겼을 때 생기는 출력 분포이다."
          example="배치 32의 z∈ℝ²를 넣으면 32×3×64×64 크기의 이미지 텐서가 나온다."
          boundary="표본은 만들지만 정규화된 밀도 p_g(x), 표본에서 z로 되돌아가는 인코더, 가능도를 자동으로 주지는 않는다."
        />
        <ExplainedFormula
          question="생성기 출력의 분포를 왜 푸시포워드(pushforward)라고 부를까?"
          idea={
            <>
              먼저 잠재 벡터를 뽑고 같은 결정적 함수(deterministic map)를
              적용한다. 출력의 확률은 각 데이터 점에서 식으로 직접 계산한 값이
              아니라, 잠재 질량이 옮겨 가 쌓인 결과이다.
            </>
          }
          formula={String.raw`z\sim p_z,\qquad \widetilde x=G_\theta(z)\sim (G_\theta)_\#p_z`}
          annotatedFormula={String.raw`\begin{aligned}
\underbrace{z\sim p_z}_{\text{latent sampling}}&\\
\underbrace{\widetilde x=G_\theta(z)}_{\text{data sample로 변환}}&\\
\underbrace{\widetilde x\sim p_g}_{\text{output mass가 분포를 이룸}}&
\end{aligned}`}
          operations={[
            {
              expression: String.raw`z\sim p_z`,
              annotation: [
                "쉽게 뽑을 수 있는 입력 질량을 정해",
                "생성 과정의 무작위성을 제공한다",
              ],
            },
            {
              expression: String.raw`G_\theta(z)`,
              annotation: [
                "잠재 벡터를 학습된 함수에 넣어",
                "데이터 모양의 표본으로 바꾼다",
              ],
            },
            {
              expression: String.raw`(G_\theta)_\#p_z`,
              annotation: [
                "잠재 질량 전체를 같은 함수로 옮겨",
                "암묵적인 출력 분포를 정의한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "z",
              name: "잠재 표본",
              description: "단순한 사전분포(prior)에서 뽑은 생성기의 입력이다.",
            },
            {
              symbol: String.raw`G_\theta`,
              name: "생성기",
              description: "매개변수 θ를 가진 결정적 함수(mapping)이다.",
            },
          ]}
          assumptions={[
            "잠재 사전분포(prior)에서 표본을 뽑을 수 있다.",
            "생성기 출력의 모양(shape)이 데이터의 모양과 맞는다.",
          ]}
          interpretation="GAN의 첫 번째 계약은 밀도 평가가 아니라 z에서 x̃를 만드는 표본 추출 경로이다."
        />
      </section>
      <section id="discriminator" className="space-y-6">
        <Header
          n="01"
          kicker="비교 함수를 붙이기"
          title="판별기는 진짜 표본과 생성 표본을 같은 입력 공간에서 비교한다"
        />
        <ShortExplainer spec={DISCRIMINATOR_HEAD_SHORT} />
        <Term
          name="판별기(discriminator)"
          shape="Dφ(x)∈(0,1)"
          meaning="한 표본이 지금의 진짜 묶음(real batch) 쪽에서 왔다고 보는 점수를 내는, 미분 가능한 분류기이다. 그림에서는 &ldquo;가려내는 쪽&rdquo;이라 부른다."
          example="진짜 점수 0.8, 가짜 점수 0.2라면 지금의 D는 두 묶음을 쉽게 나눈다."
          boundary="유한한 D의 점수는 보정된 밀도비도, 두 분포가 같다는 증명도 아니다."
        />
        <OptimalDiscriminatorViz />
        <ExplainedFormula
          question="이상적인 판별기는 왜 진짜 밀도를 두 밀도의 합으로 나눌까?"
          idea={
            <>
              같은 x가 진짜 쪽 혼합에서 왔을 상대적인 질량을 계산한다. 분자는
              진짜 질량이고, 분모는 진짜와 생성 중 어느 한쪽에서 왔을 전체 후보
              질량이다.
            </>
          }
          formula={String.raw`D^*(x)=\frac{p_{\rm data}(x)}{p_{\rm data}(x)+p_g(x)}`}
          annotatedFormula={String.raw`D^*(x)=\frac{\overbrace{p_{\rm data}(x)}^{\text{x의 real mass}}}{\underbrace{p_{\rm data}(x)+p_g(x)}_{\text{x를 만들 수 있는 두 출처의 전체 mass}}}`} mobileFormula={String.raw`D^*(x)=\frac{\overbrace{p_{\rm data}(x)}^{\text{x의 real mass}}}{\underbrace{p_{\rm data}(x)+p_g(x)}_{\substack{\text{x를 만들 수 있는}\\[2pt]\text{두 출처의 전체 mass}}}}`}
          operations={[
            {
              expression: String.raw`p_{\rm data}(x)+p_g(x)`,
              annotation: [
                "진짜·생성 두 출처의 질량을 합쳐",
                "분류할 때 비교할 전체 기준량을 만든다",
              ],
            },
            {
              expression: String.raw`p_{\rm data}(x)/(p_{\rm data}(x){+}p_g(x))`,
              annotation: [
                "전체 후보 중 진짜의 몫을 나눠",
                "이상적인 출처 확률을 계산한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`D^*(x)`,
              name: "최적 판별기",
              description:
                "G를 고정하고 함수의 표현력이 충분할 때, 점마다 성립하는 최적해이다.",
            },
          ]}
          assumptions={[
            "G가 고정되고 D가 목적함수를 충분히 최적화한다.",
            "p_data와 p_g를 같은 기준 측도(dominating measure)에서 비교한다.",
          ]}
          interpretation="p_data=0.6, p_g=0.2이면 D*=0.75이다. 실제 신경망이 0.5를 냈다는 사실만으로 두 밀도가 같다고 결론 내리지는 않는다."
        />
      </section>
      <section id="objective" className="space-y-6">
        <Header
          n="02"
          kicker="생성기가 받는 방향"
          title="포화하지 않는 목적함수는 가짜 점수가 낮을 때 더 강한 방향을 준다"
        />
        <ShortExplainer spec={OBJECTIVE_HEAD_SHORT} />
        <Term
          name="포화하지 않는 생성 목적함수(non-saturating generator objective)"
          shape="−log D(G(z))"
          meaning="생성기가 만든 표본의 진짜 점수를 직접 높이도록 설계한 실전용 목적함수이다."
          example="D=0.01이면 로짓 기울기 크기가 약 0.99라 초기 신호가 강하다."
          boundary="한 번의 갱신에서 기울기가 나아진다는 것이지, 전역 수렴이나 mode를 다 덮는 정도(mode coverage)를 보장하지는 않는다."
        />
        <GeneratorSignalViz />
        <ExplainedFormula
          question="왜 D(G(z))에 음의 로그를 취할까?"
          idea={
            <>
              낮은 진짜 점수에 큰 벌점을 주고, 판별기를 통과한 방향을 생성기까지
              전달한다. 로그는 확률이 작은 영역의 차이를 크게 드러낸다.
            </>
          }
          formula={String.raw`\mathcal L_G^{\rm NS}=-\mathbb E_{z\sim p_z}\log D_\phi(G_\theta(z))`}
          annotatedFormula={String.raw`\begin{aligned}
\underbrace{s(z)=D_\phi(G_\theta(z))}_{\text{generated sample의 real score}}&\\
\underbrace{c(z)=-\log s(z)}_{\text{낮은 score를 큰 cost로 변환}}&\\
\mathcal L_G^{\rm NS}&=\underbrace{\mathbb E_z[c(z)]}_{\text{latent별 cost 평균}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{s(z)=D_\phi(G_\theta(z))}_{\text{generated sample의 real score}}\\[8pt]\underbrace{c(z)=-\log s(z)}_{\text{낮은 score를 큰 cost로 변환}}\\[8pt]\mathcal L_G^{\rm NS}=\underbrace{\mathbb E_z[c(z)]}_{\text{latent별 cost 평균}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`G_\theta(z)`,
              annotation: [
                "잠재 벡터를 생성 표본으로 바꿔",
                "D가 평가할 데이터 공간의 입력을 만든다",
              ],
            },
            {
              expression: String.raw`-\log D_\phi(\cdot)`,
              annotation: [
                "낮은 진짜 점수를 큰 비용으로 바꿔",
                "초기 생성기의 신호를 키운다",
              ],
            },
            {
              expression: String.raw`\mathbb E_z[\cdot]`,
              annotation: [
                "잠재 표본별 비용을 평균해",
                "모집단 목적함수를 근사한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\phi`,
              name: "판별기 매개변수",
              description:
                "G를 갱신하는 단계에서는 고정하지만 입력에 대한 기울기는 통과시킨다.",
            },
          ]}
          assumptions={[
            "D와 G가 미분 가능하다.",
            "미니배치가 잠재 표본에 대한 기댓값을 근사한다.",
          ]}
          interpretation="D=0.01에서 포화하는(saturating) 손실의 기울기 크기는 약 0.01이고 포화하지 않는 손실은 약 0.99이다. 다음 글은 이 신호가 두 optimizer 사이를 어떻게 오가는지 다룬다."
        />
        <AlgorithmBlock
          title="미니맥스 학습 — 한 번의 반복 (수렴할 때까지 되풀이)"
          input={[
            "진짜 데이터 분포에서 뽑을 수 있는 학습 데이터",
            "D의 매개변수 φ, G의 매개변수 θ (둘 다 무작위로 초기화)",
          ]}
          steps={[
            {
              code: "for k steps:",
              note: "D를 G보다 더 자주 갱신한다. D가 뒤처지면 G에게 줄 기울기 신호 자체가 부정확해지기 때문이다.",
            },
            {
              code: "  z_1..z_m ~ p(z), x_1..x_m ~ 학습 데이터",
              note: "잠재 벡터 묶음과 진짜 표본 묶음을 각각 m개씩 독립으로 뽑는다.",
            },
            {
              code: "  φ ← φ + η∇_φ (1/m)Σ[log D(x_i) + log(1−D(G(z_i)))]",
              note: "D가 진짜는 1에, 가짜는 0에 가깝게 내도록 기울기 상승(gradient ascent)을 한다.",
            },
            {
              code: "z_1..z_m ~ p(z)",
              note: "D 갱신이 끝나면 G의 차례이고, 잠재 벡터 묶음을 새로 뽑는다.",
            },
            {
              code: "θ ← θ + η∇_θ (1/m)Σ log D(G(z_i))",
              note: "포화하지 않는 버전이다. log(1−D(G(z)))를 내리는 대신 log D(G(z))를 올리는 쪽으로 기울기 상승을 하면, D가 확신할 때(D≈0)도 G에게 강한 기울기가 남는다.",
            },
          ]}
          output="학습된 G (데이터 분포를 근사하는 표본 생성기)"
          repeatUntil="D와 G의 손실이 안정된 균형에 이르거나 표본 품질 지표(FID 등)가 더 나아지지 않을 때까지 되풀이한다."
        />
        <CodeViewButton
          onClick={() =>
            sidebar.open(
              "minimax-training-loop",
              codeRefs["minimax-training-loop"],
            )
          }
        />
        <p className="leading-7">
          이제부터는 목적함수 하나가 아니라 갱신 순서를 봐야 한다.{" "}
          <a
            className="font-semibold text-primary underline"
            href="/cs/ai/gan-training-dynamics"
          >
            GAN training dynamics
          </a>
          에서 detach와 움직이는 상대를 이어서 다룬다.
        </p>
      </section>
      <section id="boundary" className="space-y-6">
        <Header
          n="03"
          kicker="여기서 아직 얻지 못한 것"
          title="표본 계약과 밀도·역변환·수렴 계약을 따로 둔다"
        />
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <ul className="space-y-3 leading-7">
          <li>
            — <strong>얻는 것:</strong> 잠재 벡터에서 데이터 표본으로 가는 빠른
            정방향 경로
          </li>
          <li>
            — <strong>얻지 못하는 것:</strong> 정확한 가능도와 임의의 표본에
            대응하는 잠재 코드
          </li>
          <li>
            — <strong>아직 판단하지 못하는 것:</strong> 학습의 수렴 여부와 목표
            mode를 다 덮는 정도
          </li>
        </ul>
        <div id="paper-original-gan">
          <CitationBlock
            source="Goodfellow et al. · Generative Adversarial Nets"
            citeKey={1}
            href={ORIGINAL}
          >
            <Evidence
              problem="가능도나 마르코프 체인 없이 생성기의 분포를 데이터 분포에 맞추는 문제"
              contribution="생성기와 판별기의 미니맥스 게임, 그리고 이상적인 최적 판별기 분석"
              assumptions="임의의 함수 표현력, 고정된 G, 이상적인 D 최적화"
              scope="원 논문의 명제·알고리즘·보고된 실험"
              notClaim="유한한 신경망 GAN의 전역 수렴이나 보정된 밀도비를 보장한다는 주장이 아니다"
            />
          </CitationBlock>
        </div>
        <div data-viz="gan-foundation-concept-ladder">
          <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
            title="GAN의 기초 개념은 이 순서로 쌓인다"
            description="표본 경로를 만든 뒤 출처 비교와 생성기 신호를 붙이고, 아직 얻지 못한 계약은 따로 떼어 둔다."
            steps={[
              { label: "표본", detail: "z를 G로 보내 x̃ 생성" },
              { label: "비교", detail: "진짜·가짜 출처 점수" },
              { label: "신호", detail: "−log 점수를 G로 전달" },
              { label: "경계", detail: "밀도·역변환·수렴은 별도" },
            ]}
          />
        </div>
        <ContentBoundary article="gan" />
      </section>
      <GanLearningMapReturn current="game" />
    </article>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ "pytorch-examples": ganTree }}
        projectMetas={{
          "pytorch-examples": {
            id: "pytorch-examples",
            label: "PyTorch examples · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </>
  );
}
function Header({
  n,
  kicker,
  title,
}: {
  n: string;
  kicker: string;
  title: string;
}) {
  return (
    <header>
      <p className="text-sm font-semibold text-primary">
        {n} · {kicker}
      </p>
      <h2 className="mt-2 text-2xl font-bold">{title}</h2>
    </header>
  );
}
function Term({
  name,
  shape,
  meaning,
  example,
  boundary,
}: {
  name: string;
  shape: string;
  meaning: string;
  example: string;
  boundary: string;
}) {
  return (
    <div className="border-l border-primary/70 pl-5">
      <p className="text-xs font-bold text-primary">용어 하나</p>
      <h3 className="mt-1 text-lg font-bold">{name}</h3>
      <p className="mt-2 font-mono text-sm font-black">{shape}</p>
      <p className="mt-3 leading-7">{meaning}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        <strong className="text-foreground">작은 예:</strong> {example}
      </p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        <strong className="text-foreground">경계:</strong> {boundary}
      </p>
    </div>
  );
}
function Evidence({
  problem,
  contribution,
  assumptions,
  scope,
  notClaim,
}: {
  problem: string;
  contribution: string;
  assumptions: string;
  scope: string;
  notClaim: string;
}) {
  return (
    <div className="space-y-2">
      <p>
        <strong>문제:</strong> {problem}
      </p>
      <p>
        <strong>핵심 아이디어:</strong> {contribution}
      </p>
      <p>
        <strong>중요 가정:</strong> {assumptions}
      </p>
      <p>
        <strong>근거 범위:</strong> {scope}
      </p>
      <p>
        <strong>일반화 금지:</strong> {notClaim}
      </p>
    </div>
  );
}
