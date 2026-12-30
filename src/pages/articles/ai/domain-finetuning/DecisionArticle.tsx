import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import DomainAdaptationPathLocator, {
  DomainAdaptationMapReturn,
} from "./DomainAdaptationPathLocator";
import {
  DomainAdaptationTraceViz,
  EvidenceMissingViz,
  GapOwnershipMap,
  InterventionFunnelViz,
} from "./DomainDecisionViz";
import { DOMAIN_ADAPTATION_FIXTURE as FIXTURE } from "./calculations";
import ObjectiveUpdateAxesViz from "./viz/ObjectiveUpdateAxesViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DIAGNOSE_SHORT } from "./viz/diagnose.shorts";
import { BRANCHES_SHORT } from "./viz/branches.shorts";
import { EVIDENCE_SHORT } from "./viz/evidence.shorts";
import { REVIEW_SHORT } from "./viz/review.shorts";

const STATE_BOUNDARIES = [
  {
    state: "요청 context",
    contains: "현재 문서 passage·source revision·요청 지시",
    changedBy: "Prompt·retrieval pipeline",
    check: "응답이 사용한 문서 revision을 연결할 수 있는가",
  },
  {
    state: "모델 가중치",
    contains: "학습 corpus에서 반복된 언어·표현 패턴",
    changedBy: "Pretraining·continued pretraining",
    check: "같은 문체의 held-out 문장을 더 잘 예측·이해하는가",
  },
  {
    state: "행동 update",
    contains: "원하는 응답·label·schema·abstention 예시",
    changedBy: "SFT 또는 다른 task objective",
    check: "새 input에서도 target 행동을 재현하는가",
  },
  {
    state: "실행 환경",
    contains: "VRAM·latency·throughput·artifact loading 계약",
    changedBy: "Serving 설정·압축·update 범위",
    check: "품질을 유지하며 배포 한도를 지키는가",
  },
] as const;

export default function DomainAdaptationDecisionArticle() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <section
        id="overview"
        data-teach-level="1"
        data-assumed-case="current-policy-question"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          1. 도메인 실패는 틀린 상태의 위치부터
        </h2>

        <DomainAdaptationTraceViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            고객이 “{FIXTURE.request}”라고 묻는 상황을 가정해 보자. Base model은 이전 규정을 답하고 근거도 연결하지 못한다. 이 사례에서 먼저 바꿀 것은 model weight가 아니라 요청 시점의 외부 context다.
          </p>
          <p>
            검색기가 <code>{FIXTURE.sourceRevision}</code> 문서를 찾아 passage와 revision을 넣어 주면 model weight는 그대로인데도 현재 조항과 근거를 함께 돌려줄 수 있다. 이 흐름이 retrieval-augmented generation, 줄여서 RAG다. 전문 문체를 계속 잘못 읽거나 원하는 출력 행동을 번번이 어기는 문제라면 사정이 달라서, 바꿔야 할 상태가 따로 있다.
          </p>
          <p>
            요청·revision·후보 점수는 설명하려고 둔 가정 [A]이고 실제 서비스에서 잰 값이 아니다. 어떤 제품을 들일지 정하려는 것이 아니라, 실패를 어느 상태의 문제로 읽어야 하는지를 따져 본다.
          </p>
        </div>
        <ContentBoundary article="domain-finetuning" />
        <DomainAdaptationPathLocator current="decision-map" />
      </section>

      <section id="diagnose" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          2. 실패를 네 상태 위치로 나누기
        </h2>
      <ShortExplainer spec={DIAGNOSE_SHORT} />

        <GapOwnershipMap />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            최신 사실을 모르는 것도, 전문 문장을 읽지 못하는 것도 겉으로는 똑같이 오답이다. 그러니 같은 실패 sample에 현재 문서를 넣어 보고, 출력 지시만 바꿔 보고, runtime 제약은 따로 재야 한다. 한 가지만 바꾼 반례를 대 보면 문제가 어느 상태에서 생겼는지 좁혀진다.
          </p>
          <p>
            오늘 바뀐 규정과 출처는 외부 문서에 두는 편이 자연스럽다. 특허 문장 구조처럼 unlabeled corpus에 되풀이되는 패턴은 continued pretraining 후보가 되고, 사실은 맞는데 JSON schema를 어긴다면 input과 desired response가 있는 SFT 후보로 넘어간다. VRAM과 latency는 지식 문제가 아니어서 serving 설정과 update 범위를 따로 볼 일이다.
          </p>
          <p>
            요청 하나에 문제가 여럿 겹치기도 한다. RAG로 현재 사실을 넣어 줘도 출력 행동이 계속 틀리면 RAG와 SFT를 함께 쓸 수 있다. 다만 조합할 수 있다고 해서 둘의 책임이 같아지는 것은 아니다.
          </p>
        </div>
      </section>

      <section id="state-boundary" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          3. 학습 목표와 업데이트 범위는 다른 축
        </h2>

        <ObjectiveUpdateAxesViz />

        <div className="not-prose overflow-hidden border-y border-border">
          <div className="hidden grid-cols-[9rem_1.2fr_1fr_1.2fr] gap-3 border-b border-border bg-muted/25 px-4 py-3 text-[10px] font-black text-muted-foreground sm:grid">
            <span>상태</span><span>담긴 내용</span><span>바꾸는 과정</span><span>확인할 결과</span>
          </div>
          {STATE_BOUNDARIES.map((row) => (
            <div key={row.state} className="grid gap-2 border-b border-border px-3 py-4 last:border-b-0 sm:grid-cols-[9rem_1.2fr_1fr_1.2fr] sm:gap-3 sm:px-4">
              <strong className="text-sm">{row.state}</strong>
              <span className="break-keep text-xs leading-5">{row.contains}</span>
              <span className="break-keep text-xs font-semibold leading-5 text-primary">{row.changedBy}</span>
              <span className="break-keep text-xs leading-5 text-muted-foreground">{row.check}</span>
            </div>
          ))}
        </div>

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            RAG가 바꾸는 것은 요청 시점의 context다. Continued pretraining은 unlabeled corpus로 language-model objective를 이어 가며 weight를 바꾸고, SFT는 input과 원하는 response의 예시로 행동을 가르친다. 세 이름은 저마다 다른 상태와 학습 신호를 가리킨다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PEFT는 축이 또 다르다. LoRA처럼 base weight 대부분은 고정하고 작은 update만 학습하는 방법은 “무엇을 학습할지”가 아니라 “어느 parameter를 바꿀지”를 정한다. 그러니 SFT objective를 LoRA update로 학습하는 것도 가능하고, SFT와 PEFT를 경쟁 방법처럼 한 줄에 세우면 판단이 흐려진다. 반대편에 있는 전체 weight 갱신은 여기서 평가하지 않는다.
          </p>
        </div>
      </section>

      <section id="candidates" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          4. 후보를 다 펼친 뒤 hard requirement부터
        </h2>

        <InterventionFunnelViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 사례는 현재 문서 revision을 돌려줘야 한다. 그래서 source를 연결하지 못하는 후보는 target 점수가 아무리 높아도 먼저 떨어진다. 남은 후보에는 설명용 target gain 3 이상, general change -1 이상, cost 3 이하를 적용한다.
          </p>
          <p>
            RAG와 RAG+SFT는 품질 조건을 넘지만, 조합 쪽은 cost가 4라서 예산 3을 벗어난다. 결국 조건을 모두 맞추는 가장 작은 후보인 RAG를 고른다. 실제 환경이라면 gain·회귀·비용의 단위와 임계값을 결과를 보기 전에 정해야 하며, 지금 숫자는 고르는 순서만 보여 주는 가정 [A]다.
          </p>
        </div>

        <ExplainedFormula
          question="요구 조건과 품질 한도를 다 맞추는 가장 작은 개입은 어떻게 고를까?"
          idea={(
            <p>
              현재 근거, target gain, general regression, 예산을 모두 넘긴 집합부터 만들고, 그 안에서 비용과 복잡도가 작은 후보를 고른다.
            </p>
          )}
          formula={String.raw`\mathcal E=\{a:H(a)=1,\Delta_t(a)\ge g_{\min},\Delta_g(a)\ge-\varepsilon,C(a)\le B\},\qquad a^*=\operatorname*{arg\,min}_{a\in\mathcal E}C(a)`}
          annotatedFormula={String.raw`\begin{aligned}\mathcal H&=\underbrace{\{a:H(a)=1\}}_{\text{현재 근거를 반환하는 후보}}\\\mathcal Q&=\underbrace{\{a\in\mathcal H:\Delta_t(a)\ge g_{\min},\Delta_g(a)\ge-\varepsilon\}}_{\text{target·회귀 조건 통과}}\\\mathcal E&=\underbrace{\{a\in\mathcal Q:C(a)\le B\}}_{\text{예산 안의 후보}}\\a^*&=\underbrace{\operatorname*{arg\,min}_{a\in\mathcal E}C(a)}_{\text{통과 후보 중 가장 작은 비용}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal H=\underbrace{\{a:H(a)=1\}}_{\text{현재 근거를 반환하는 후보}}\\[9pt]\mathcal Q=\underbrace{\begin{gathered}\{a\in\mathcal H:\\[8pt]\Delta_t(a)\ge g_{\min},\\[8pt]\Delta_g(a)\ge-\varepsilon\}\end{gathered}}_{\text{target·회귀 조건 통과}}\\[9pt]\mathcal E=\underbrace{\{a\in\mathcal Q:C(a)\le B\}}_{\text{예산 안의 후보}}\\[9pt]a^*=\underbrace{\operatorname*{arg\,min}_{a\in\mathcal E}C(a)}_{\text{통과 후보 중 가장 작은 비용}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`H(a)=1`,
              annotation: ["요청이 반드시 요구한 현재 근거를 확인해", "점수로 메울 수 없는 후보부터 걸러 낸다."],
            },
            {
              expression: String.raw`\Delta_t(a)\ge g_{\min},\Delta_g(a)\ge-\varepsilon`,
              annotation: ["목표 개선과 일반 능력 회귀를 각각 비교해", "한 점수가 다른 실패를 가리지 못하게 한다."],
            },
            {
              expression: String.raw`C(a)\le B`,
              annotation: ["같은 단위로 정한 비용을 예산과 비교해", "실행할 수 없는 후보를 걸러 낸다."],
            },
            {
              expression: String.raw`\operatorname*{arg\,min}_{a\in\mathcal E}C(a)`,
              annotation: ["모든 조건을 통과한 후보 안에서만", "비용과 복잡도가 작은 개입을 고른다."],
            },
          ]}
          terms={[
            { symbol: "H(a)", name: "Hard requirement", description: "이 사례에서는 현재 source revision이 답에 연결돼야 한다는 조건이다." },
            { symbol: String.raw`\Delta_t`, name: "Target gain", description: "같은 validation에서 목표 지표가 baseline보다 늘어난 양이다." },
            { symbol: String.raw`\Delta_g`, name: "General change", description: "같은 general suite에서 baseline과 달라진 값이다." },
            { symbol: "C(a), B", name: "Cost and budget", description: "학습·서빙·운영에 드는 비용과 허용 예산이다." },
          ]}
          assumptions={[
            "후보는 같은 base·validation split·평가 revision에서 견준다.",
            "Hard requirement와 threshold는 결과를 보기 전에 고정한다.",
            "설명용 cost 1–4는 실제 금액이나 GPU 시간이 아니다.",
          ]}
          interpretation="설명용 후보 가운데 현재 근거, target gain 3 이상, general change -1 이상, cost 3 이하를 모두 맞추는 것은 RAG뿐이다. 그래서 RAG를 고르지만, 이 결과를 다른 서비스의 측정값처럼 다시 쓸 수는 없다."
        />

        <CalculationWalkthrough
          title="다섯 후보가 하나로 줄어드는 계산"
          question="설명용 조건을 어떤 순서로 걸면 RAG가 남을까?"
          scope="점수와 비용은 모두 선택 절차를 설명하려고 둔 가정 [A]다."
          steps={[
            {
              label: "후보 생성",
              expression: "Prompt, RAG, continued pretraining, SFT, RAG+SFT",
              result: "5개",
              reason: "실패를 바꿀 수 있는 상태 위치마다 개입을 빠짐없이 먼저 적는다.",
            },
            {
              label: "현재 근거 조건",
              expression: "H(a)=1",
              result: "RAG, RAG+SFT · 2개",
              reason: "현재 source revision을 답에 연결하지 못하는 후보 셋을 뺀다.",
            },
            {
              label: "품질 조건",
              expression: "target ≥ 3, general ≥ -1",
              result: "2개 유지",
              reason: "두 후보 모두 설명용 gain과 회귀 한도는 넘는다.",
            },
            {
              label: "예산 조건",
              expression: "cost ≤ 3",
              result: "RAG · 1개",
              reason: "cost 4인 RAG+SFT를 빼면 cost 2인 RAG만 남는다.",
            },
          ]}
          conclusion="target 점수가 높은 것부터 집지 않고, 점수로 메울 수 없는 요구 조건과 회귀·예산을 먼저 통과시킨 뒤에 가장 작은 개입을 고른다."
          caveats={[
            "실제 hard requirement와 임계값은 서비스 위험·SLO·데이터 권리에 따라 달라진다.",
            "후보 하나가 떨어졌다고 그 메커니즘이 나쁘다는 뜻은 아니다. 이 요청의 상태 위치와 맞지 않았을 뿐이다.",
          ]}
        />
      </section>

      <section id="failure" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          5. 근거가 없으면 성공한 답처럼 꾸미지 않는다
        </h2>

        <EvidenceMissingViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            RAG를 골랐어도 검색 결과가 늘 있는 것은 아니다. 현재 문서가 없거나 revision이 어긋났는데도 생성기는 base weight의 기억으로 답을 채울 수 있는데, 그런 답으로는 최신성 요구를 증명하지 못한다.
          </p>
          <p>
            그래서 이때는 답을 만들지 말고{" "}
            <code>evidence_status=missing</code>으로 끝내야 한다. 실제 서비스에서 재시도, human review, 사용자 문구를 어떻게 운영할지는 별도의 실무 문서와 runbook에서 정할 일이다.
          </p>
        </div>
      </section>

      <section id="branches" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          6. 남은 질문을 하나씩 여는 세부 글
        </h2>
      <ShortExplainer spec={BRANCHES_SHORT} />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          <Link to="/cs/ai/continued-pretraining#overview" className="min-w-0 bg-background px-4 py-5 hover:bg-muted/25">
            <span className="text-[10px] font-black text-primary">언어 패턴</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Continued pretraining</strong>
            <span className="mt-2 block break-keep text-xs leading-5 text-muted-foreground">Corpus mixture가 weight와 forgetting을 어떻게 바꾸는지 다룬다.</span>
          </Link>
          <Link to="/cs/ai/domain-task-finetuning#overview" className="min-w-0 bg-background px-4 py-5 hover:bg-muted/25">
            <span className="text-[10px] font-black text-primary">출력 행동</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Task fine-tuning</strong>
            <span className="mt-2 block break-keep text-xs leading-5 text-muted-foreground">Demonstration과 loss mask가 행동을 어떻게 가르치는지 다룬다.</span>
          </Link>
          <Link to="/cs/ai/domain-data-governance#overview" className="min-w-0 bg-background px-4 py-5 hover:bg-muted/25">
            <span className="text-[10px] font-black text-primary">근거 경계</span>
            <strong className="mt-2 block break-keep text-sm leading-6">데이터 경계</strong>
            <span className="mt-2 block break-keep text-xs leading-5 text-muted-foreground">Group·time·rights가 주장할 수 있는 범위를 어떻게 제한하는지 다룬다.</span>
          </Link>
        </div>

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            여기서 RAG는 현재 사실을 외부 context에 둔다는 경계까지만 다뤘다. Chunking·embedding·retrieval·generation의 속사정은
            <Link to="/cs/ai/rag-pipeline#overview"> RAG pipeline 글</Link>에서 더 깊이 들어간다. LoRA의 저랭크 update는
            <Link to="/cs/ai/lora-finetuning#lora"> LoRA 글</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="evidence" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          7. 논문의 증명이 이 선택표를 대신하지는 않는다
        </h2>
      <ShortExplainer spec={EVIDENCE_SHORT} />

        <div className="not-prose space-y-5">
          <CitationBlock type="paper" citeKey={1} source="Lewis et al. — Retrieval-Augmented Generation" href="https://arxiv.org/abs/2005.11401">
            Parametric memory와 검색해 온 non-parametric memory를 결합한 원 연구 [O]다. 논문의 Wikipedia index와 task 결과가 모든 최신성·citation 요구를 저절로 보장한다는 뜻은 아니다.
          </CitationBlock>
          <CitationBlock type="paper" citeKey={2} source="Gururangan et al. — Don’t Stop Pretraining" href="https://aclanthology.org/2020.acl-main.740/">
            RoBERTa를 네 domain, 여덟 classification task에서 DAPT·TAPT로 적응시킨 연구 [O]다. 이 결과를 모든 decoder LLM과 도메인에 그대로 넓히지는 않는다.
          </CitationBlock>
          <CitationBlock type="paper" citeKey={3} source="Ouyang et al. — InstructGPT" href="https://arxiv.org/abs/2203.02155">
            사람이 쓴 demonstration으로 supervised baseline을 학습한 pipeline [O]다. 논문의 prompt·annotator·model 범위가 모든 업무 행동을 대표하지는 않는다.
          </CitationBlock>
          <CitationBlock type="paper" citeKey={4} source="Hu et al. — LoRA" href="https://arxiv.org/abs/2106.09685">
            고정한 base weight에 저랭크 trainable update를 덧붙이는 방법 [O]이다. Trainable parameter가 줄었다는 것만으로 실제 latency·memory·품질에서 앞선다고 확정할 수는 없다.
          </CitationBlock>
        </div>
      </section>

      <DomainAdaptationMapReturn current="decision-map" />

      <section id="review" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">8. 다음 실패에서는 어떤 상태를 바꿀까</h2>
      <ShortExplainer spec={REVIEW_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <ol>
            <li>오늘 바뀐 규정과 문서 revision이 필요할 때, model weight부터 바꾸지 않는 까닭은 무엇일까? (답: 1·3절)</li>
            <li>SFT objective를 LoRA로 학습할 수 있는 것은 두 이름이 각각 어떤 질문에 답하기 때문일까? (답: 3절)</li>
            <li>Target gain이 가장 큰 continued pretraining 후보가 설명용 사례에서 뽑히지 않는 까닭은 무엇일까? (답: 4절)</li>
          </ol>
        </div>
      </section>
    </div>
  );
}
