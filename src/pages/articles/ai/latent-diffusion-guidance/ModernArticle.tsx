import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { nagTree } from "./fileTree";
import {
  EvidenceFields,
  LearningHeader,
  LearningTerm,
} from "../diffusion-shared";
import LatentPipelineViz from "./LatentPipelineViz";
import { GuidanceExtrapolationViz } from "./viz/GuidanceExtrapolationViz";
import {
  COMPRESSION_HEAD_SHORT,
  EVALUATION_HEAD_SHORT,
  GUIDANCE_HEAD_SHORT,
} from "./viz/sectionHeads.shorts";
import {
  DiffusionLearningLocator,
  DiffusionLearningMapReturn,
} from "../shared/DiffusionLearningLocator";

export default function LatentDiffusionGuidanceArticle() {
  const sidebar = useCodeSidebar();
  return (
    <>
    <article id="overview" className="space-y-16">
      <DiffusionLearningLocator current="latent" />
      <section id="compression" className="space-y-6">
        <LearningHeader
          n="00"
          kicker="먼저 복원할 공간을 바꾼다"
          title="잠재 확산에서는 픽셀을 압축할 때 일부 정보가 사라진다"
        />
        <ShortExplainer spec={COMPRESSION_HEAD_SHORT} />
        <p className="text-lg leading-8">
          먼저 <strong>잠재 병목</strong>(latent bottleneck) 하나만 보자.
          인코더가 큰 픽셀 격자를 더 작은 공간 텐서로 바꾸고, 디코더가 그
          텐서를 다시 그림으로 되돌린다. 디퓨전은 그 사이에 놓인 잠재값에서
          돌아간다.
        </p>
        <LearningTerm
          name="잠재 디퓨전의 병목(latent bottleneck)"
          shape="픽셀 x → 인코더 E → 잠재값 z → 디코더 D → 복원 x̂"
          meaning="반복 복원에 드는 공간 계산량을 줄이려고, 미리 학습한 오토인코더가 만든 압축 표현에서 디퓨전을 수행하는 설계다."
          example="512×512 그림을 가로·세로 8배씩 줄이면 잠재 격자가 64×64가 되어, 위치 수가 262,144개에서 4,096개로 64배 준다."
          boundary="채널 수·네트워크 너비·어텐션·NFE(복원기 호출 수)가 달라 실제 속도 향상은 정확히 64배가 아니다. 인코더가 버린 세부는 디퓨전이 원본에서 되찾을 수도 없다."
        />
        <ExplainedFormula
          question="위치 수 감소를 계산할 때 축소 배율을 왜 한 번이 아니라 제곱해서 쓸까?"
          idea="그림에는 높이와 너비 두 축이 있다. 각 축을 f배 줄이면 전체 위치 수는 f×f배 줄어든다."
          formula={String.raw`N_{\rm pixel}=HW,\qquad N_{\rm latent}=\frac{H}{f}\frac{W}{f}=\frac{HW}{f^2}`}
          annotatedFormula={String.raw`\begin{aligned}
N_{\rm pixel}&=\underbrace{H\times W}_{\text{두 공간 축을 곱함}}\\
H_z&=\underbrace{H/f}_{\text{높이를 줄임}}\\
W_z&=\underbrace{W/f}_{\text{너비를 줄임}}\\
N_{\rm latent}&=\underbrace{H_zW_z=HW/f^2}_{\text{위치 수를 계산}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`H\times W`,
              annotation: [
                "높이와 너비를 곱해",
                "전체 위치 수를 구한다",
              ],
            },
            {
              expression: String.raw`(H/f)(W/f)`,
              annotation: [
                "두 축을 각각 f로 나누어",
                "압축한 격자의 크기를 구한다",
              ],
            },
            {
              expression: String.raw`HW/f^2`,
              annotation: [
                "두 축의 감소를 함께 반영해",
                "위치 수가 f^2배 줄어듦을 확인한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`f`,
              name: "공간 축소 배율",
              description: "높이와 너비 각각을 줄이는 배율이다.",
            },
            {
              symbol: String.raw`N_{\rm latent}`,
              name: "잠재 위치 수",
              description: "복원기가 반복해서 처리하는 공간 칸의 수다.",
            },
          ]}
          assumptions={[
            "H와 W가 f로 나누어떨어진다.",
            "위치 수는 FLOPs와 지연을 정하는 유일한 요인이 아니다.",
          ]}
          interpretation="H=W=512, f=8이면 262,144/4,096=64다. 이 값은 위치 수가 줄어드는 비율일 뿐 끝에서 끝까지의 속도 향상을 보장하지 않는다."
        />
      </section>

      <section id="pipeline" className="space-y-6">
        <LearningHeader
          n="01"
          kicker="부품마다 기록을 남긴다"
          title="잠재 확산의 네 구성 요소를 바꿀 때 어떤 입출력을 맞춰야 할까?"
        />
        <LatentPipelineViz />
        <LearningTerm
          name="잠재 디퓨전 부품 계약"
          shape="오토인코더 · 조건 인코더 · 복원기/표본추출기 · 디코더"
          meaning="제품 이름 대신 부품마다 입력 모양, 배율, 산출물 판본, 출력의 뜻을 따로 적어 두는 파이프라인 경계다."
          example={
            <>
              오토인코더는 <code>3×512×512→4×64×64</code>를 맡고, 텍스트
              인코더는 토큰 열을, 복원기는 잠재값과 같은 모양의 목표를,
              표본추출기는 시간에 따른 갱신을 맡는다.
            </>
          }
          boundary="Stable Diffusion이라는 이름만으로는 텍스트 길이·잠재값 배율·예측 대상·표본추출기가 정해지지 않는다. 판본마다 계약을 확인해야 한다."
        />
        <ExplainedFormula
          question="인코딩한 값을 그대로 쓰지 않고 배율 s와 함께 적어 두는 이유는 무엇일까?"
          idea="오토인코더가 만든 잠재값 분포의 숫자 크기와, 복원기가 학습 때 본 입력의 크기가 맞아야 한다. 모양이 같아도 배율이 다르면 잡음 일정이 뜻하는 바가 달라진다."
          formula={String.raw`z=s\,E(x),\qquad \widehat x=D(z/s)`}
          annotatedFormula={String.raw`\begin{aligned}
e&=\underbrace{E(x)}_{\text{픽셀을 잠재값으로 인코딩}}\\
z&=\underbrace{s\,e}_{\text{복원기 입력 배율에 맞춤}}\\
\widehat x&=\underbrace{D(z/s)}_{\text{배율을 되돌려 디코딩}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`E(x)`,
              annotation: [
                "픽셀 입력을 인코더에 넣어",
                "압축 표현을 만든다",
              ],
            },
            {
              expression: String.raw`s\,E(x)`,
              annotation: [
                "판본이 정한 배율을 잠재값에 곱해",
                "복원기가 학습한 분포에 맞춘다",
              ],
            },
            {
              expression: String.raw`D(z/s)`,
              annotation: [
                "표본추출로 얻은 잠재값의 배율을 되돌려",
                "디코더가 기대하는 영역에서 픽셀을 복원한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`s`,
              name: "잠재값 배율",
              description:
                "오토인코더 잠재값과 디퓨전 입력의 숫자 크기를 맞추는, 체크포인트마다 정해진 계약이다.",
            },
            {
              symbol: String.raw`D`,
              name: "이미지 디코더",
              description: "압축 표현을 픽셀 출력으로 복원한다.",
            },
          ]}
          assumptions={[
            "인코더·디코더·배율이 같은 산출물 계열에서 나왔다.",
            "디코더 입력 규약을 체크포인트 메타데이터로 확인한다.",
          ]}
          interpretation="모양이 같아도 s가 틀리면 표본추출기가 의도한 신호 대 잡음비와 디코더가 기대하는 입력 분포가 어긋난다."
        />
      </section>

      <section id="guidance" className="space-y-6">
        <LearningHeader
          n="02"
          kicker="조건 방향만 따로 떼어 본다"
          title="분류기 없는 안내는 두 예측의 차이를 키운다"
        />
        <ShortExplainer spec={GUIDANCE_HEAD_SHORT} />
        <LearningTerm
          name="분류기 없는 안내(classifier-free guidance, CFG)"
          shape="조건 없는 예측 + w×(조건 예측 − 조건 없는 예측)"
          meaning="학습할 때 조건을 일부러 비워(condition dropout) 신경망 하나가 조건이 있을 때와 없을 때의 두 동작을 함께 익힌다. 표본을 뽑을 때는 그 차이를 조건이 민 방향으로 쓴다."
          example="εu=2, εc=1.5이면 w=1에서 1.5, w=3에서 0.5다."
          boundary="큰 w는 prompt 충실도를 높일 수 있지만 포화(saturation)·결함(artifact)·다양성 손실을 낳는다. 두 갈래의 실제 계산량도 따로 적어 두어야 한다."
        />
        <ExplainedFormula
          question="조건 예측 전체를 w배 하지 않고 조건 예측과 조건 없는 예측의 차이에 w를 곱하는 이유는 무엇일까?"
          idea="조건 없는 갈래가 공통된 생성 방향을 맡고, 두 예측의 차이가 조건 때문에 더해진 방향을 따로 떼어 낸다. 키우는 것은 그 추가 방향뿐이다."
          formula={String.raw`\widehat\epsilon=\epsilon_u+w(\epsilon_c-\epsilon_u)`}
          annotatedFormula={String.raw`\begin{aligned}
d_c&=\underbrace{\epsilon_c-\epsilon_u}_{\text{조건만의 방향}}\\
g_c&=\underbrace{w\,d_c}_{\text{조건 방향을 w배}}\\
\widehat\epsilon&=\underbrace{\epsilon_u+g_c}_{\text{공통 방향과 안내를 합성}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`\epsilon_c-\epsilon_u`,
              annotation: [
                "조건 예측에서 조건 없는 예측을 빼",
                "조건이 더한 방향만 떼어 낸다",
              ],
            },
            {
              expression: String.raw`w(\epsilon_c-\epsilon_u)`,
              annotation: [
                "그 추가 방향에 w를 곱해",
                "조건을 따르는 강도를 조절한다",
              ],
            },
            {
              expression: String.raw`\epsilon_u+w(\epsilon_c-\epsilon_u)`,
              annotation: [
                "공통 생성 방향에 w배한 조건 방향을 더해",
                "안내된 예측을 만든다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\epsilon_u`,
              name: "조건 없는 예측",
              description: "조건을 비운 갈래의 출력이다.",
            },
            {
              symbol: String.raw`\epsilon_c`,
              name: "조건 예측",
              description: "텍스트 같은 조건을 준 갈래의 출력이다.",
            },
            {
              symbol: String.raw`w`,
              name: "안내 계수",
              description: "조건만의 방향에 곱하는, 표본추출 때의 이득이다.",
            },
          ]}
          assumptions={[
            "학습에서 조건을 비워 가며 두 동작을 함께 익혔다.",
            "두 갈래가 같은 잡음 낀 잠재값과 같은 시점을 평가한다.",
          ]}
          interpretation="w=1이면 εc와 정확히 같고 w=0이면 εu다. w>1이면 조건 방향으로 바깥까지 밀어 나간다(extrapolation)."
        />
        <GuidanceExtrapolationViz />
        <LearningTerm
          name="분류기 안내(CFG 이전 방식)"
          shape="ŝ = ∇log p(xₜ) + w·∇_{xₜ} log p(y|xₜ)"
          meaning="디퓨전 모델과 따로, 잡음 낀 입력마다 라벨을 맞히는 분류기 p(y|xₜ)를 학습한다. 그 분류기의 기울기('이 방향으로 가면 y일 확률이 커진다')를 조건 없는 점수에 더해 조건 방향으로 민다."
          example="디퓨전 모델은 그대로 두고, ImageNet 분류기처럼 잡음 수준마다 동작하도록 다시 학습한 분류기 하나만 추가한다."
          boundary="잡음 낀 입력에서도 잘 동작하는 분류기를 따로 학습해야 하고, 기울기가 이미지 품질이 아니라 분류기의 확신을 높이는 적대적(adversarial) 방향으로 흐를 수 있다. CFG가 나온 이유가 바로 이것이다."
        />
        <p className="text-sm leading-7 text-muted-foreground">
          CFG는 이 별도 분류기를 없애고, 조건을 비워 가며 학습한 디퓨전 모델
          하나가 <code>εᵤ</code>와 <code>ε_c</code> 두 역할을 모두 맡게
          한다. 두 방법 모두 &ldquo;조건 없는 방향에 조건 방향을 더한다&rdquo;는
          같은 발상이지만, 분류기 안내는 그 방향을 <strong>외부 분류기의
          기울기</strong>에서 얻고 CFG는 <strong>같은 신경망의 조건 예측과
          조건 없는 예측의 차이</strong>에서 얻는다. 추가 학습도, 추가 적대적 실패 모드도 없이 안내 방향을 얻는 것이 CFG의
          이점이다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          같은 외삽(extrapolation) 발상을 어텐션 출력 수준으로 옮기면
          Normalized Attention Guidance(NAG)가 된다. 잡음 예측 εᵤ·ε_c 대신
          긍정·부정 어텐션 출력 사이에 같은 꼴의 외삽을 적용하고, 여기에 두
          단계가 더 붙는다. 먼저 L1 노름(절댓값의 합) 기준의 clamp(τ)로 결과가
          원래 노름의 τ배를 넘지 못하게 누르고, 이어서 원래 값과 α만큼 섞어
          되돌린다.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          CFG에는 없는 안전장치이며, 안내 계수가 클수록 외삽이 원래
          어텐션 출력에서 점점 멀어지다 결국 무너지는 현상(few-step·distilled
          모델에서 CFG가 자주 실패하는 지점)을 줄이려고 더했다.
        </p>
        <div className="flex flex-wrap gap-2">
          <CodeViewButton
            label="NAGAttnProcessor2_0 — 외삽·clamp·섞기 실제 구현"
            onClick={() => sidebar.open("nag-guidance-branch", codeRefs["nag-guidance-branch"])}
          />
        </div>
      </section>

      <section id="evaluation" className="space-y-6">
        <LearningHeader
          n="03"
          kicker="좋아 보이는 한 장에서 출시 판정까지"
          title="출시 전에는 품질과 분포의 포괄 범위, 조건 충족 여부와 비용을 따진다"
        />
        <ShortExplainer spec={EVALUATION_HEAD_SHORT} />
        <LearningTerm
          name="조건부 디퓨전 출시 판정(release gate)"
          shape="재구성 ∧ 품질 ∧ 포괄 ∧ 조건 ∧ 지연"
          meaning="오토인코더와 안내가 만든 서로 다른 맞바꿈을 한 지표에 숨기지 않고, 지표마다 기준선을 두어 필수 기준을 모두 통과해야 배포하는 평가 계약이다."
          example="FID가 좋아져도 prompt 충실도가 낮거나 p95(95번째 백분위수) 지연이 예산을 넘으면 출시하지 않는다."
          boundary="지표 기준선은 데이터셋·평가기·표본 수·하드웨어·표본추출기 판본과 함께 판본을 매겨 둬야 한다."
        />
        <ExplainedFormula
          question="평가 점수를 평균 내지 않고 AND로 묶는 이유는 무엇일까?"
          idea="한 축이 크게 좋아졌다고 다른 축의 실패가 상쇄되면 실제 제품 계약이 깨진다. 필수 조건마다 참거짓을 판정하고 모두 참일 때만 출시한다."
          formula={String.raw`G_{\rm release}=G_{\rm recon}\land G_{\rm quality}\land G_{\rm coverage}\land G_{\rm condition}\land G_{\rm latency}`}
          annotatedFormula={String.raw`\begin{aligned}
G_s&=\underbrace{G_{\rm quality}\land G_{\rm coverage}}_{\text{품질과 분포 범위를 모두 판정}}\\
G_p&=\underbrace{G_{\rm condition}\land G_{\rm latency}}_{\text{조건 준수와 비용을 모두 판정}}\\
G_{\rm release}&=\underbrace{G_{\rm recon}\land G_s\land G_p}_{\text{필수 기준을 모두 AND로 결합}}
\end{aligned}`} mobileFormula={String.raw`\begin{aligned} G_s&=\underbrace{G_{\rm quality}\land G_{\rm coverage}}_{\substack{\text{품질과 분포 범위를}\\[2pt]\text{모두 판정}}}\\[8pt]G_p&=\underbrace{G_{\rm condition}\land G_{\rm latency}}_{\substack{\text{조건 준수와 비용을}\\[2pt]\text{모두 판정}}}\\[8pt]G_{\rm release}&=\underbrace{G_{\rm recon}\land G_s\land G_p}_{\substack{\text{필수 기준을 모두}\\[2pt]\text{AND로 결합}}} \end{aligned}`}
          operations={[
            {
              expression: String.raw`G_{\rm quality}\land G_{\rm coverage}`,
              annotation: [
                "충실도와 분포 포괄을 둘 다 요구해",
                "선명하지만 한쪽으로 쏠린 결과가 좋은 평균에 묻히는 일을 막는다",
              ],
            },
            {
              expression: String.raw`G_{\rm recon}\land G_{\rm condition}`,
              annotation: [
                "압축의 상한과 조건 충실도를 함께 확인해",
                "서로 다른 단계의 실패를 분리한다",
              ],
            },
            {
              expression: String.raw`\bigwedge_i G_i`,
              annotation: [
                "모든 필수 기준을 AND로 결합해",
                "한 실패를 다른 점수로 상쇄하지 않는 출시 판정을 만든다",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`G_i`,
              name: "판본이 있는 통과 기준",
              description:
                "지표·기준선·데이터셋·산출물 판본을 가진 참거짓 판정이다.",
            },
          ]}
          assumptions={[
            "지표 구현과 표본 집단을 고정한다.",
            "지연은 목표 하드웨어·정밀도·배치·표본추출기에서 잰다.",
          ]}
          interpretation="출시 기록에는 오토인코더, 텍스트 인코더, 복원기, 스케줄러, 표본추출기, w, 정밀도와 평가기 판본을 함께 남겨야 한다."
        />
        <div id="paper-latent-diffusion">
          <CitationBlock
            source="Rombach et al. · High-Resolution Image Synthesis with Latent Diffusion Models"
            citeKey={1}
            href="https://arxiv.org/abs/2112.10752"
          >
            <EvidenceFields
              problem="픽셀 공간 디퓨전의 높은 학습·표본추출 계산량"
              contribution="미리 학습한 오토인코더의 잠재값에서 복원하고 교차 어텐션으로 조건을 주입"
              assumptions="오토인코더 압축 비율·잠재값 배율·U-Net·데이터셋 설정"
              scope="논문의 생성·인페인팅·초해상도 실험"
              notClaim="압축이 손실 없다거나 모든 모달리티에서 같은 속도 향상을 보장한다는 뜻이 아님"
            />
          </CitationBlock>
        </div>
        <div id="paper-classifier-free-guidance">
          <CitationBlock
            source="Ho & Salimans · Classifier-Free Diffusion Guidance"
            citeKey={2}
            href="https://arxiv.org/abs/2207.12598"
          >
            <EvidenceFields
              problem="별도 분류기 없이 조건 충실도와 다양성을 조절하는 문제"
              contribution="조건 비우기 학습과 조건 예측·조건 없는 예측 점수 결합"
              assumptions="조건부 디퓨전·조건 비우기·안내 식"
              scope="논문의 ImageNet IS·FID 맞바꿈"
              notClaim="큰 안내 계수가 항상 더 좋거나 추가 계산이 없다는 뜻이 아님"
            />
          </CitationBlock>
        </div>
        <div data-viz="latent-diffusion-concepts">
          <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
            title="잠재 생성의 개념 조합"
            description="압축을 이해한 뒤 부품과 조건을 붙이고 마지막에 출시를 판정한다."
            steps={[
              { label: "압축", detail: "픽셀↔잠재값 손실 통로" },
              { label: "계약", detail: "인코더·복원기·표본추출기·디코더" },
              { label: "안내", detail: "조건만의 방향을 w배" },
              { label: "출시", detail: "품질·포괄·비용 판정" },
            ]}
          />
        </div>
        <ContentBoundary article="latent-diffusion-guidance" />
      </section>
      <DiffusionLearningMapReturn current="latent" />
    </article>
    <CodeSidebar
      codeRefKey={sidebar.codeRefKey}
      codeRef={sidebar.codeRef}
      onClose={sidebar.close}
      onNavigate={sidebar.navigate}
      codeRefs={codeRefs}
      fileTrees={{ nag: nagTree }}
      projectMetas={{
        nag: {
          id: "nag",
          label: "Normalized-Attention-Guidance · Python",
          badgeClass: "bg-yellow-500/10 border-yellow-500 text-yellow-700",
        },
      }}
    />
    </>
  );
}
