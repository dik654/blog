import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  ModelArtifactRegistryLocator,
  ModelArtifactRegistryReturn,
} from "../shared/ModelDeliveryPathLocator";
import ModelArtifactRegistryViz from "./ModelArtifactRegistryViz";
import AliasPinViz from "./viz/AliasPinViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MR_STORE, MR_PARITY, MR_FAIL } from "./viz/sectionHeads.shorts";

export default function ModelArtifactRegistryArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 승인한 v21과 고객 요청을 받는 v21이 같은지 끝까지 따라간다</h2>
        <ModelArtifactRegistryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            고객 문의의 위험도를 분류하는 <code>prod.ml_team.claims_model</code>을
            배포한다고 해 보자. 학습 실행 <code>run-27</code>이 모델 파일 묶음을
            만들었고, 레지스트리는 이를 바꿀 수 없는 버전 <code>v21</code>로
            등록했다. 승인자는 <code>Champion</code> 별명이 가리키던 v21을
            승인했고, 새 endpoint도 v21을 읽었다고 보고한다.
          </p>
          <p>
            이름이 같다는 것만으로는 여기서 끝나지 않는다. 데이터베이스의 v21 행이 실제
            object의 바이트를 가리키는지, 승인하던 순간 별명이 어느 버전이었는지, 배포
            명세와 실행 중인 Pod가 같은 bundle·container·config digest를 쓰는지를 차례로
            맞춰 봐야 한다. 어느 한 경계라도 끊기면 “승인한 모델을 배포했다”는 말은
            증명되지 않는다.
          </p>
          <p>
            여기 나오는 run ID, 모델 이름, 버전, digest, 승인자와 시각은 흐름 전체를
            설명하려고 지어낸 가정이며, 특정 회사의 배포 기록이나 측정 결과가 아니다.
          </p>
        </div>

        <TermBreakdown
          title="한 모델을 따라간 뒤에 붙이는 네 이름"
          items={[
            {
              term: "Backend store",
              description: "실행 ID, 모델 버전, 지표, tag, object URI 같은 작은 기록을 보관한다.",
              example: "run-27이 claims_model v21과 bundle URI를 만들었다는 행을 저장한다.",
              boundary: "행이 남아 있다고 실제 모델 바이트까지 되살릴 수 있다는 뜻은 아니다.",
            },
            {
              term: "Artifact store",
              description: "가중치, tokenizer, signature, 검증 fixture 같은 큰 파일을 보관한다.",
              example: "v21 bundle의 실제 바이트와 파일별 digest를 object storage에 둔다.",
              boundary: "URI가 있다는 것만으로는 읽기 권한·내용·schema가 맞다고 볼 수 없다.",
            },
            {
              term: "Immutable version",
              description: "특정 실행과 모델 파일 묶음에 고정한 등록 단위.",
              example: "claims_model v21은 시간이 지나도 같은 승인 대상을 가리킨다.",
              boundary: "registry나 모델 이름이 다르면 같은 버전 번호가 다른 대상을 뜻할 수 있다.",
            },
            {
              term: "Mutable alias",
              description: "Champion처럼 다른 고정 버전으로 옮겨 달 수 있는 선택용 이름.",
              example: "오늘의 Champion은 v21이지만 다음 승인 뒤에는 v25가 될 수 있다.",
              boundary: "과거의 승인 기록에는 별명만 두지 말고 그때 해석한 버전과 digest를 남긴다.",
            },
          ]}
        />
        <ContentBoundary article="model-artifact-registry" />
        <ModelArtifactRegistryLocator />
      </section>

      <section id="store-integrity" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          2. 데이터베이스 행과 필수 파일 네 개는 함께 되살아나야 한다</h2><ShortExplainer spec={MR_STORE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            v21의 필수 파일을 <code>weights.safetensors</code>, <code>tokenizer.json</code>,
            <code>signature.json</code>, <code>fixture.jsonl</code>로 정했다고 해
            보자. backend DB에는 이 목록과 object URI가 있고 실제 바이트는
            object store에 있다. DB backup만 성공하고 object가 지워졌다면,
            v21이라는 이름은 남아도 모델을 다시 읽을 수 없다.
          </p>
          <p>
            파일마다 있는지, 배포 identity가 읽을 수 있는지, 적어 둔 digest와
            같은지, 필요한 schema를 갖췄는지를 모두 검사한다. 네 파일 가운데 하나라도 실패하면
            <code>replayable=false</code>로 두고 promotion 대상에서 뺀다. 백업
            복구 시험도 DB와 object store의 같은 복구 시점을 짝지어 해야 한다.
          </p>
        </div>
        <ExplainedFormula
          question="기록된 모델 버전을 정말 다시 읽을 수 있다고 판정하려면 어떤 검사를 모두 통과해야 할까?"
          idea={
            <p>
              backend metadata가 복구됐는지부터 보고, 필수 파일마다 존재·읽기·digest·schema를 검사한다. 하나라도 거짓이면 전체 판정도 거짓이다.</p>
          }
          formula={String.raw`Q_{replay}=Q_{meta}\land\bigwedge_{a\in A_{req}}(E_a\land R_a\land D_a\land S_a)`}
          annotatedFormula={String.raw`\begin{aligned}q_a&=\underbrace{E_a\land R_a\land D_a\land S_a}_{\text{파일 a의 존재·읽기·digest·schema 검사}}\\q_A&=\underbrace{\bigwedge_{a\in A_{req}}q_a}_{\text{필수 파일 전체를 AND}}\\Q_{replay}&=\underbrace{Q_{meta}\land q_A}_{\text{metadata와 실제 object를 공동 판정}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}q_a=\underbrace{E_a\land R_a\land D_a\land S_a}_{\substack{\text{파일 a의}\\[2pt]\text{존재·읽기·digest·schema 검사}}}\\[9pt]q_A=\underbrace{\bigwedge_{a\in A_{req}}q_a}_{\text{필수 파일 전체를 AND}}\\[9pt]Q_{replay}=\underbrace{Q_{meta}\land q_A}_{\substack{\text{metadata와 실제 object를}\\[2pt]\text{공동 판정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`E_a\land R_a\land D_a\land S_a`,
              annotation: [
                "한 파일에 필요한 네 검사를 묶어",
                "위치만 남거나 내용이 바뀐 파일을 실패로 판정",
              ],
            },
            {
              expression: String.raw`\bigwedge_{a\in A_{req}}`,
              annotation: [
                "필수 파일의 판정을 모두 AND해",
                "tokenizer나 signature 하나의 누락도 숨기지 않음",
              ],
            },
            {
              expression: String.raw`Q_{meta}\land q_A`,
              annotation: [
                "DB 기록과 object 검사를 다시 결합해",
                "두 저장소가 함께 복구된 경우만 재생 가능으로 판정",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`A_{req}`,
              name: "필수 파일 집합",
              description: "모델을 읽고, 입력을 검사하고, smoke test를 돌리는 데 필요한 파일 목록.",
            },
            {
              symbol: String.raw`E_a,R_a`,
              name: "존재 · 읽기",
              description: "object가 있고 실제 배포 identity로 내려받을 수 있는지를 나타낸다.",
            },
            {
              symbol: String.raw`D_a,S_a`,
              name: "내용 · 해석",
              description: "내려받은 바이트의 digest와 shape·입력 signature 같은 schema가 기록과 같은지를 나타낸다.",
            },
            {
              symbol: String.raw`Q_{replay}`,
              name: "재생 가능 판정",
              description: "그 버전을 실제로 load해 검증할 수 있다는 최종 gate.",
            },
          ]}
          assumptions={[
            "필수 파일 목록 자체도 버전 관리하고, v21의 승인 기록에 고정한다.",
            "검사는 개발자 노트북이 아니라 실제 배포와 같은 network path, 같은 identity로 한다.",
            "retention 정책이 DB 행보다 object를 먼저 지워 dangling reference를 만들지 않게 한다.",
          ]}
          interpretation="v21의 DB 행이 살아 있어도 tokenizer.json이 사라졌다면 네 파일의 AND는 false다. v21은 등록돼 있지만 다시 실행할 수 있는 배포 후보는 아닌 셈이다."
        />
        <div id="paper-mlflow-artifact-store" className="scroll-mt-24">
          <CitationBlock
            source="MLflow · Backend Stores와 Artifact Stores"
            citeKey={1}
            href="https://mlflow.org/docs/latest/tracking/backend-stores/"
          >
            2026-10-26에 확인한 공식 문서는 run·model·trace의 metadata는 backend
            store에, 가중치 같은 큰 파일은 artifact store에 둔다고 구분한다.
            MLflow 3.17.1에 그 기능이 있다는 것은 확인했지만, 두 저장소를 같은 시점에 백업하는 일과 위
            digest gate가 저절로 갖춰진다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="alias-promotion" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          3. 움직이는 Champion은 승인 순간의 v21로 바꿔 적는다</h2>
        <AliasPinViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>Champion</code>은 운영에 쓸 모델을 사람이 읽기 좋게 부르는
            별명이다. 오늘은 v21을 가리키지만 다음 주에는 v25로 옮겨 갈 수 있다. 배포
            기록에 <code>models:/prod.ml_team.claims_model@Champion</code>만 남기면,
            나중에 같은 문자열을 읽었을 때 다른 모델이 올 수 있다.
          </p>
          <p>
            승인 작업은 Champion을 한 번 해석해 v21을 얻고, 실제 bundle을 다시 hash한
            다음 모델 이름·별명·고정 버전·digest·정책·승인자·시각을
            <code>promotion-84</code>에 묶는다. 별명이 옮겨 가도 과거 결정은 이 기록으로
            다시 찾을 수 있다.
          </p>
        </div>
        <ExplainedFormula
          question="Champion이 나중에 옮겨 가도 승인한 모델을 다시 찾으려면 무엇을 고정해야 할까?"
          idea={
            <p>
              승인 시각의 별명을 고정 버전으로 해석하고 실제 바이트의 digest를 확인한 다음, 선택과 승인 근거를 한 기록에 묶는다.
            </p>
          }
          formula={String.raw`v^*=resolve(m,\alpha,t),\quad \rho=(m,\alpha,v^*,d,p,h,t)`}
          annotatedFormula={String.raw`\begin{aligned}v^*&=\underbrace{resolve(m,\alpha,t)}_{\text{승인 시각의 별명을 고정 버전으로 해석}}\\q_d&=\underbrace{\mathbf1[H(B_{v^*})=d]}_{\text{실제 bundle bytes를 기록 digest와 비교}}\\\rho&=\underbrace{(m,\alpha,v^*,d,p,h,t)}_{\text{선택·내용·정책·승인자·시각을 한 기록으로 고정}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}v^*=\underbrace{resolve(m,\alpha,t)}_{\substack{\text{승인 시각의 별명을}\\[2pt]\text{고정 버전으로 해석}}}\\[9pt]q_d=\underbrace{\mathbf1[H(B_{v^*})=d]}_{\substack{\text{실제 bundle bytes를}\\[2pt]\text{기록 digest와 비교}}}\\[9pt]\rho=\underbrace{(m,\alpha,v^*,d,p,h,t)}_{\substack{\text{선택·내용·정책·승인자·시각을}\\[2pt]\text{한 기록으로 고정}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`resolve(m,\alpha,t)`,
              annotation: [
                "모델 m의 별명 α를 승인 시각 t에 조회해",
                "이후 이동하지 않는 버전 v*를 얻음",
              ],
            },
            {
              expression: String.raw`\mathbf1[H(B_{v^*})=d]`,
              annotation: [
                "버전이 가리킨 실제 바이트를 다시 hash해",
                "registry pointer와 저장 내용의 일치를 확인",
              ],
            },
            {
              expression: String.raw`(m,\alpha,v^*,d,p,h,t)`,
              annotation: [
                "선택 identity와 승인 근거를 한 묶음으로 저장해",
                "과거 결정을 별명의 현재 값과 분리",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`m,\alpha`,
              name: "모델 · 별명",
              description: "등록한 모델 identity와, Champion처럼 바꿀 수 있는 선택 이름.",
            },
            {
              symbol: String.raw`v^*,d`,
              name: "고정 버전 · digest",
              description: "승인 순간에 고른 v21과 그 bundle 내용의 식별값.",
            },
            {
              symbol: String.raw`p,h,t`,
              name: "정책 · 승인자 · 시각",
              description: "통과한 정책 revision, 결정 권한을 가진 주체, 승인 시각.",
            },
            {
              symbol: String.raw`\rho`,
              name: "승인 기록",
              description: "별명이 옮겨 가도 과거의 선택을 다시 확인하게 해 주는 promotion 기록.",
            },
          ]}
          assumptions={[
            "별명 변경과 registry mutation은 감사 로그에 남는다.",
            "승인자는 정책이 요구한 역할 분리와 권한을 갖춘다.",
            "v21의 무결성 gate와 입력 signature 검사가 승인 전에 통과했다.",
          ]}
          interpretation="Champion만 저장했다면 별명이 v25로 옮겨 간 뒤에 promotion-84가 무엇을 승인했는지 알 수 없다. v21과 digest를 함께 고정해야 과거 승인을 재현할 수 있다."
        />
        <pre className="not-prose my-6 max-w-full overflow-x-auto rounded-xl border border-border bg-muted/20 p-4 text-sm leading-6"><code>{`from mlflow import MlflowClient

# 바꿀 수 있는 Champion을 결정하는 시점에 한 번 해석한다.
client = MlflowClient()
resolved = client.get_model_version_by_alias(
    "prod.ml_team.claims_model",
    "Champion",
)

# 승인 기록에는 별명만 두지 않고 고정 버전과 실제 내용의 식별값을 남긴다.
promotion_receipt = {
    "promotion_id": "promotion-84",
    "model_name": resolved.name,
    "alias": "Champion",
    "resolved_version": resolved.version,
    "bundle_digest": "sha256:9b7e...",
    "policy_revision": "release-policy-v6",
}`}</code></pre>
        <div id="paper-mlflow-registry" className="scroll-mt-24">
          <CitationBlock
            source="MLflow 3.17.1 · Model Registry Workflows"
            citeKey={2}
            href="https://github.com/mlflow/mlflow/blob/v3.17.1/docs/docs/classic-ml/model-registry/workflow.mdx"
          >
            공식 workflow는 model version을 고정 단위로 두고, alias는 특정 version에
            붙였다가 다시 옮겨 달 수 있는 이름으로 설명한다. 이 기능은 alias를 해석해 줄
            뿐이며, 여기서 쓰는 promotion-84 형식과 승인 통제는 따로 설계한 것이다.
          </CitationBlock>
        </div>
      </section>

      <section id="deployment-parity" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          4. READY 표시 대신 승인 기록과 실행 중인 endpoint를 맞춰 본다</h2><ShortExplainer spec={MR_PARITY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            배포 controller는 promotion-84에서 v21을 읽어 배포 명세에 고정한다. 새
            Pod는 시작할 때 loaded model version, bundle digest, container digest,
            serving config digest를 runtime attestation으로 내보낸다. controller는
            이 값을 승인 기록과 견준 뒤에야 새 Pod를 트래픽 대상에 넣는다.
          </p>
          <p>
            기존 v17과 새 v21이 canary 동안 90%·10%로 함께 도는 것은 오류가 아니다.
            허용 버전과 트래픽 비율이 배포 기록에 적혀 있다면 의도한 중간 상태다.
            거꾸로 endpoint 상태가 READY여도 새 Pod가 v17을 읽었거나 v21의 config
            digest가 다르면 parity는 실패다.
          </p>
        </div>
        <ExplainedFormula
          question="승인 기록과 실제 실행 상태가 같다고 판정하려면 어떤 항목을 견줘야 할까?"
          idea={
            <p>
              모델 버전뿐 아니라 모델 bundle, container, serving config의 digest를 각각 견주고 모두 같을 때만 트래픽을 허용한다.
            </p>
          }
          formula={String.raw`Q_{serve}=Q_v\land Q_b\land Q_c\land Q_g\land Q_{smoke}`}
          annotatedFormula={String.raw`\begin{aligned}Q_v&=\underbrace{\mathbf1[v_{run}=v_{approved}]}_{\text{실행 버전과 승인 버전 비교}}\\Q_bQ_cQ_g&=\underbrace{\mathbf1[d_b=d_b^*]\mathbf1[d_c=d_c^*]\mathbf1[d_g=d_g^*]}_{\text{bundle·container·config digest 비교}}\\Q_{serve}&=\underbrace{Q_v\land Q_b\land Q_c\land Q_g\land Q_{smoke}}_{\text{identity와 실제 예측을 모두 통과}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}Q_v=\underbrace{\mathbf1[v_{run}=v_{approved}]}_{\substack{\text{실행 버전과}\\[2pt]\text{승인 버전 비교}}}\\[9pt]Q_bQ_cQ_g=\\[8pt]\underbrace{\mathbf1[d_b{=}d_b^*]\mathbf1[d_c{=}d_c^*]\mathbf1[d_g{=}d_g^*]}_{\substack{\text{bundle·container·config}\\[2pt]\text{digest 비교}}}\\[9pt]Q_{serve}=\\[8pt]\underbrace{\begin{gathered}Q_v\land Q_b\land Q_c\\[8pt]\land Q_g\land Q_{smoke}\end{gathered}}_{\substack{\text{identity와 실제 예측을}\\[2pt]\text{모두 통과}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\mathbf1[v_{run}=v_{approved}]`,
              annotation: [
                "Pod가 실제로 읽은 버전을 승인 기록과 비교해",
                "READY인 오래된 v17 Pod를 실패로 판정",
              ],
            },
            {
              expression: String.raw`Q_bQ_cQ_g`,
              annotation: [
                "모델 파일·실행 image·설정을 각각 대조해",
                "같은 v21 이름 아래의 다른 실행 조건을 탐지",
              ],
            },
            {
              expression: String.raw`Q_{serve}`,
              annotation: [
                "identity 대조와 smoke prediction을 모두 AND해",
                "일치한 새 Pod에만 트래픽 편입을 허용",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`v_{run},v_{approved}`,
              name: "실행 버전 · 승인 버전",
              description: "지금 Pod가 읽은 모델 버전과 promotion-84가 고정한 버전.",
            },
            {
              symbol: String.raw`d_b,d_c,d_g`,
              name: "Bundle · container · config digest",
              description: "모델 내용, 실행 image, serving 설정을 각각 식별한다.",
            },
            {
              symbol: String.raw`Q_{smoke}`,
              name: "Smoke prediction",
              description: "고정 fixture를 실제 endpoint에 넣어 signature와 최소 동작을 확인한 결과.",
            },
            {
              symbol: String.raw`Q_{serve}`,
              name: "트래픽 편입 gate",
              description: "새 Pod가 승인한 실행 계약을 채워 요청을 받아도 된다는 판정.",
            },
          ]}
          assumptions={[
            "runtime attestation은 Pod가 실제로 load를 마친 뒤에 만든다.",
            "controller가 읽는 승인 기록은 바꿀 수 없고 배포마다 고유하다.",
            "canary에서는 허용 버전 집합과 버전별 트래픽 비율을 따로 배포 기록에 고정한다.",
          ]}
          interpretation="claims-prod가 READY여도 loaded_version=v17이면 Qv가 false다. version이 v21이어도 config digest가 다르면 Qg가 false이므로 새 Pod에는 트래픽을 보내지 않는다."
        />

        <div id="databricks-unity-catalog" className="mt-10 scroll-mt-24">
          <h3 className="text-xl font-bold">
            Unity Catalog를 써도 이름, 권한, 배포 상태는 서로 다른 경계다</h3>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Databricks의 지금 공식 lifecycle은 <code>catalog.schema.model</code>이라는
              세 단계 이름과 model version, alias를 쓴다. 이름을 안다고 실행할
              수 있는 것은 아니다. catalog·schema를 쓸 권한과 model 실행 권한이
              있어야 하고, <code>prod</code> catalog에 등록했다고 해서 production
              traffic을 받고 있다는 뜻도 아니다.
            </p>
            <p>
              endpoint를 update할 때는 Champion을 먼저 해석해 얻은 version을 served
              entity에 넣고, 배포한 뒤에는 endpoint가 실제로 읽은 version과 smoke prediction을
              확인한다. 별명을 바로 읽는 batch workload는 다음 실행에서 새 version을
              알아서 받게 되므로, 감사할 수 있는 고정 배포와 일부러 최신 별명을
              따르는 작업은 구분해야 한다.
            </p>
          </div>
          <CitationBlock
            source="Databricks · Models in Unity Catalog"
            citeKey={3}
            href="https://learn.microsoft.com/en-us/azure/databricks/machine-learning/manage-model-lifecycle/"
          >
            2026-10-26에 확인한 공식 문서는 세 단계 모델 이름, 바꿀 수 있는 alias,
            version 번호로 불러오기, alias를 해석해 serving endpoint를 갱신하는 흐름을
            구분한다. Unity Catalog를 쓰는지와 runtime의 version parity는 별개로
            검증해야 한다.
          </CitationBlock>
          <CitationBlock
            source="Databricks · Create custom model serving endpoints"
            citeKey={4}
            href="https://learn.microsoft.com/en-us/azure/databricks/machine-learning/model-serving/create-manage-serving-endpoints"
          >
            공식 endpoint 생성 흐름은 Unity Catalog 모델과 명시한 version, 여러 served
            entity의 traffic percentage를 설정한다. endpoint의 READY 상태가 여기의
            bundle·container·config digest 검사를 대신한다고 주장하지는 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="failure-paths" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          5. 어느 경계에서 깨졌느냐에 따라 막을 곳과 다시 할 일이 달라진다</h2><ShortExplainer spec={MR_FAIL} />
        <div className="not-prose max-w-full overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-y border-border bg-muted/30">
                <th className="px-3 py-3">관찰한 상태</th>
                <th className="px-3 py-3">판정</th>
                <th className="px-3 py-3">차단 위치</th>
                <th className="px-3 py-3">복구 뒤 확인</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                ["DB에는 v21, object 하나 없음", "재생 불가", "promotion 전", "같은 복구 시점의 object와 digest"],
                ["Champion은 v25, promotion-84는 v21", "정상적인 과거 기록", "차단 없음", "배포가 promotion-84의 v21을 유지하는지"],
                ["endpoint READY, loaded v17", "배포 parity 실패", "Service endpoint 편입 전", "v21 runtime attestation과 smoke prediction"],
                ["canary v17 90%·v21 10%", "명세와 같으면 정상", "허용 비율 초과 시", "버전별 요청·오류·traffic fraction"],
                ["v21이지만 config digest 불일치", "실행 계약 실패", "트래픽 확대 전", "승인 config로 새 Pod 재배포"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell} className="px-3 py-3 leading-6 text-muted-foreground">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            레지스트리의 책임은 파일을 등록하는 데서 끝나지 않는다. 그렇다고 레지스트리가
            Kubernetes rollout을 직접 되돌려 주거나 object backup을 알아서 복원한다고
            넘겨짚어서도 안 된다. 저장소 복구, 승인 상태, 배포 controller, runtime
            probe마다 authoritative writer를 따로 두고 서로 주고받는 identity를 고정해야
            한다.
          </p>
          <p>
            다음 글에서는 이 묶음을 빈 worker로 가져가 같은 결과를 다시 만들 수 있는지
            검사한다. 레지스트리 parity를 통과해도 GPU·library·난수 stream이 다르면
            수치 결과가 달라질 수 있어서, 어느 수준까지 재현할지를 따로 선언해야 한다.
          </p>
        </div>
        <ModelArtifactRegistryReturn />
      </section>
    </div>
  );
}
