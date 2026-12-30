import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ContrastivePathLocator, {
  ContrastiveMapReturn,
} from "../contrastive-learning/ContrastivePathLocator";
import {
  EvaluationFailureViz,
  PairedDownstreamViz,
  ReleaseEvidenceFlowViz,
  StratifiedPairAuditViz,
} from "./ContrastiveEvaluationViz";
import { CONTRASTIVE_EVALUATION_FIXTURE as FIXTURE } from "./calculations";
import { CEV_BASELINE, CEV_DECISION } from "./viz/section-flows.shorts";

const STATE_OWNERS = [
  {
    state: "Candidate receipt",
    writer: "Miner·index build pipeline",
    readers: "Pair audit·evaluation job",
    fields: "encoder·miner·corpus index·depth·filter revision",
  },
  {
    state: "Pair verdict",
    writer: "Reviewer·adjudicator",
    readers: "Audit report·pair policy owner",
    fields: "positive·negative·unknown·rubric·agreement",
  },
  {
    state: "Metric receipt",
    writer: "Versioned evaluation job",
    readers: "Release gate",
    fields: "split·seed·metric code·slice·baseline·candidate",
  },
  {
    state: "Release decision",
    writer: "Release owner",
    readers: "Deployment pipeline·audit log",
    fields: "release·revise·block·rollback revision",
  },
] as const;

export default function ContrastiveEvaluationArticle() {
  return (
    <div className="space-y-10 sm:space-y-12">
      <section
        id="overview"
        data-teach-level="practice-entry"
        data-assumed-case="encoder-v8-release-audit"
        className="scroll-mt-20"
      >
        <h2 className="mb-5 text-2xl font-bold">
          1. 새 encoder의 출시는 두 근거를 모은 뒤에 정한다
        </h2>

        <ReleaseEvidenceFlowViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            운영 중인 <code>{FIXTURE.baselineRevision}</code>을 새 후보
            <code> {FIXTURE.candidateRevision}</code>로 바꿀지 판단한다고
            가정해 보자. 후보는 <code>{FIXTURE.minerRevision}</code>와
            <code> {FIXTURE.indexRevision}</code>에서 만들어졌는데, 이 이름과
            뒤의 수치는 절차를 설명하려고 가정한 것일 뿐 실제 측정 결과가 아니다.
          </p>
          <p>
            먼저 후보 pair에 잘못된 negative가 얼마나 섞였는지 검사하고, 그다음
            같은 데이터 split과 seed에서 기존 모델과 후보 모델을 비교한다.
            두 근거 가운데 하나라도 설명되지 않으면 출시를 멈추며, training loss가
            낮아졌다는 사실만으로 이 절차를 건너뛰지는 않는다.
          </p>
          <p>
            loss를 여기서 다시 유도하지는 않는다. pair의 의미, miner가 후보를
            고르는 방식, 같은 label의 경계, test를 선택에 다시 쓰면 안 되는
            이유는 아래 지도에 연결한 개념 글이 출발점이다.
          </p>
        </div>
        <ContentBoundary article="contrastive-evaluation" />
        <ContrastivePathLocator current="evaluation" />
      </section>

      <section id="baseline" data-teach-level="practice-1" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          2. 평가 전에 후보와 비교 조건의 writer를 한 곳으로 고정한다
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={CEV_BASELINE} /></div>

        <div className="not-prose overflow-hidden border-y border-border">
          <div className="hidden grid-cols-[10rem_12rem_12rem_minmax(0,1fr)] gap-3 border-b border-border bg-muted/25 px-4 py-3 text-[10px] font-black text-muted-foreground sm:grid">
            <span>상태</span><span>유일한 writer</span><span>읽는 쪽</span><span>고정할 필드</span>
          </div>
          {STATE_OWNERS.map((row) => (
            <div key={row.state} className="grid gap-2 border-b border-border px-3 py-4 last:border-b-0 sm:grid-cols-[10rem_12rem_12rem_minmax(0,1fr)] sm:gap-3 sm:px-4">
              <strong className="text-sm">{row.state}</strong>
              <span className="text-xs leading-5"><span className="mr-2 text-[9px] font-bold text-muted-foreground sm:hidden">WRITER</span>{row.writer}</span>
              <span className="text-xs leading-5"><span className="mr-2 text-[9px] font-bold text-muted-foreground sm:hidden">READER</span>{row.readers}</span>
              <span className="break-keep text-xs leading-5 text-muted-foreground">{row.fields}</span>
            </div>
          ))}
        </div>

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            평가 도중에 miner나 index가 새로 빌드되더라도 지금의 candidate
            receipt는 바뀌면 안 된다. reviewer는 관계 판정만 쓸 뿐 후보 목록을
            직접 고치지 않고, evaluation job도 metric receipt만 쓰고 배포 상태는
            건드리지 않는다. 최종 상태를 바꾸는 주체는 release owner 하나다.
          </p>
          <p>
            이 경계를 지키면 숫자가 나빠졌을 때 원인을 좁힐 수 있다. 반대로
            여러 프로세스가 같은 후보·판정·배포 상태를 덮어쓰면, 어떤 입력으로
            결정했는지 되짚기가 어려워진다.
          </p>
        </div>

        <TermBreakdown
          title="가장 작은 평가 기준선"
          items={[
            {
              term: "Immutable candidate snapshot",
              description: "Encoder·miner·index·filter revision과 후보 행을 같은 receipt로 보존한다.",
            },
            {
              term: "Versioned rubric",
              description: "Positive·negative·unknown의 업무상 의미와 재판정 규칙을 버전으로 남긴다.",
            },
            {
              term: "Paired evaluation manifest",
              description: "Baseline과 candidate에 같은 split·seed·metric 구현을 배정한다.",
            },
            {
              term: "Rollback target",
              description: `후보가 통과하지 못하면 ${FIXTURE.baselineRevision}을 계속 서비스한다.`,
            },
          ]}
        />
      </section>

      <section id="pair-audit" data-teach-level="practice-2" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          3. 구간마다 20개씩 본 결과를 전체 비율처럼 합치면 안 된다
        </h2>

        <StratifiedPairAuditViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            후보 1만 개를 유사도에 따라 높은 구간 100개, 중간 구간 900개,
            낮은 구간 9,000개로 나눴다고 가정하자. 구간마다 무작위로 20개씩
            검토했더니 실제 positive인 후보가 8개, 2개, 0개 나왔다. 표본 수를
            똑같이 맞춘 것은 위험 구간끼리 견주기 위해서이지, 세 구간의 모집단
            크기가 같다는 뜻은 아니다.
          </p>
          <p>
            그러니 <code>10/60=16.7%</code>는 검토한 60개 안에서 구한 단순
            비율이다. 설명용 모집단 비중을 반영하면 <code>(100×0.40 + 900×0.10 +
            9,000×0)/10,000=1.3%</code>가 되는데, 두 숫자는 서로 다른 질문에
            답한다. 실제 운영에서는 sampling probability와 미응답까지 반영한
            추정량을 통계 담당자와 확정해야 한다.
          </p>
        </div>

        <ExplainedFormula
          question="구간별 audit 결과를 전체 후보 모집단의 추정치로 어떻게 합칠까?"
          idea={(
            <p>
              구간마다 관측한 hidden-positive 비율에 그 구간의 모집단 비중을
              곱해 모두 더한다. 표본을 같은 수로 뽑았다고 해서 표본 행을 그대로
              합치지는 않는다.
            </p>
          )}
          formula={String.raw`\widehat r_b=F_b/R_b,\qquad \widehat r_{pop}=\sum_b (N_b/N)\widehat r_b`}
          annotatedFormula={String.raw`\begin{aligned}\widehat r_b&=\underbrace{F_b/R_b}_{\text{구간 b의 관측 hidden-positive 비율}}\\w_b&=\underbrace{N_b/N}_{\text{전체 후보 중 구간 b의 모집단 비중}}\\\widehat r_{pop}&=\underbrace{\sum_b w_b\widehat r_b}_{\text{구간 비율을 모집단 비중으로 합산}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat r_b=\underbrace{F_b/R_b}_{\substack{\text{구간 b의 관측}\\[2pt]\text{hidden-positive 비율}}}\\[9pt]w_b=\underbrace{N_b/N}_{\substack{\text{전체 후보 중}\\[2pt]\text{구간 b의 모집단 비중}}}\\[9pt]\widehat r_{pop}=\underbrace{\sum_b w_b\widehat r_b}_{\substack{\text{구간 비율을}\\[2pt]\text{모집단 비중으로 합산}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`F_b/R_b`,
              annotation: ["구간에서 hidden positive로 판정한 수를", "그 구간에서 검토한 수로 나눈다."],
            },
            {
              expression: String.raw`N_b/N`,
              annotation: ["해당 위험 구간의 후보 수를", "전체 후보 수로 나눠 비중을 구한다."],
            },
            {
              expression: String.raw`\sum_b w_b\widehat r_b`,
              annotation: ["구간별 관측 비율에 모집단 비중을 곱하고", "모든 구간의 값을 더한다."],
            },
          ]}
          terms={[
            { symbol: "b", name: "Audit stratum", description: "Similarity나 domain처럼 위험을 나눈 구간이다." },
            { symbol: String.raw`F_b`, name: "Hidden positives", description: "Negative 후보였지만 검토해 보니 positive로 판정된 수다." },
            { symbol: String.raw`R_b`, name: "Reviewed samples", description: "구간 b에서 실제로 관계를 판정한 표본 수다." },
            { symbol: String.raw`N_b`, name: "Stratum population", description: "후보 snapshot에서 구간 b에 속한 전체 수다." },
          ]}
          assumptions={[
            "각 구간 안에서 표본을 무작위로 뽑는다.",
            "Positive·negative·unknown rubric과 reviewer agreement를 따로 기록한다.",
            "모집단 크기와 표본 추출 확률을 candidate receipt에서 재현할 수 있다.",
            "이 설명용 가중치에는 복잡한 survey design이나 non-response가 들어 있지 않다.",
          ]}
          interpretation="구간별 관측 비율은 40%·10%·0%다. 같은 수의 표본을 그냥 합치면 16.7%지만 설명용 모집단 비중을 적용한 추정치는 1.3%다. 0/20에도 불확실성이 남으니 위험 0으로 읽으면 안 된다."
        />

        <CalculationWalkthrough
          title="세 위험 구간의 모집단 가중 추정치"
          question="구간별 모집단 100·900·9,000개와 관측 비율 40%·10%·0%를 어떻게 합칠까?"
          scope="모든 수치는 표본 설계를 설명하려는 가정이며, 실제 서비스에서 측정한 false-negative 값이 아니다."
          steps={[
            {
              label: "구간별 관측 비율",
              expression: "8/20, 2/20, 0/20",
              result: "40%, 10%, 0%",
              reason: "구간마다 hidden positive 수를 그 구간 표본 수로 나눈다.",
            },
            {
              label: "단순 표본 합계",
              expression: "(8+2+0) ÷ (20+20+20)",
              result: "16.7%",
              reason: "검토한 60개 안의 비율일 뿐 모집단 구성은 반영하지 않는다.",
            },
            {
              label: "모집단 비중 적용",
              expression: "100×.40 + 900×.10 + 9,000×0",
              result: "추정 hidden positive 130개",
              reason: "구간별 관측 비율을 그 구간의 전체 후보에 적용한다.",
            },
            {
              label: "전체 추정치",
              expression: "130 ÷ 10,000",
              result: `${(FIXTURE.weightedPopulationRate * 100).toFixed(1)}%`,
              reason: "구간별 추정 수를 전체 후보 수로 나눈다.",
            },
          ]}
          conclusion="표본을 같은 수로 뽑았더라도 모집단 비중이 크게 다르면 단순 표본 비율과 전체 모집단 추정치는 달라진다."
          caveats={[
            "낮은 구간의 0/20은 참 비율이 정확히 0이라는 뜻이 아니다. Wilson 95% 구간의 상한은 약 16.1%다.",
            "실제 release threshold는 오류 비용, 표본 비용, 도메인별 손실을 반영해 따로 정해야 한다.",
          ]}
        />
      </section>

      <section id="downstream" data-teach-level="practice-3" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          4. 같은 split·seed에서 뺀 차이만 모델을 바꾼 효과로 읽는다
        </h2>

        <PairedDownstreamViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            baseline과 후보에 서로 다른 seed나 데이터 split을 주면 점수 차이에
            모델 변경과 평가 변동이 뒤섞인다. 그래서 같은 seed 안에서 후보
            점수에서 baseline 점수를 빼고, 그 차이를 seed별로 모은다.
          </p>
          <p>
            설명용 gain <code>[+0.02, −0.01, 0, +0.01, −0.02]</code>를 더하면
            0이고 평균도 0이어서, 이 결과만으로는 새 encoder가 downstream task를
            개선했다고 볼 근거가 없다. 평균과 함께 seed 분산, worst-domain slice,
            실패 query를 같은 receipt에 남긴다.
          </p>
        </div>

        <ExplainedFormula
          question="seed가 만드는 흔들림과 candidate revision의 차이를 어떻게 가를까?"
          idea={(
            <p>
              seed마다 같은 split과 metric code로 낸 두 결과를 짝지어 뺀 다음,
              seed별 차이를 평균한다.
            </p>
          )}
          formula={String.raw`\Delta_s=M(\theta_{new},s)-M(\theta_{base},s),\qquad \overline\Delta=S^{-1}\sum_s\Delta_s`}
          annotatedFormula={String.raw`\begin{aligned}\Delta_s&=\underbrace{M(\theta_{new},s)-M(\theta_{base},s)}_{\text{같은 split·seed 안에서 짝지어 뺀 차이}}\\\overline\Delta&=\underbrace{\frac{1}{S}\sum_{s=1}^{S}\Delta_s}_{\text{seed별 paired gain의 평균}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\Delta_s\\[8pt]=\underbrace{M(\theta_{new},s)-M(\theta_{base},s)}_{\substack{\text{같은 split·seed 안에서}\\[2pt]\text{짝지어 뺀 차이}}}\\[9pt]\overline\Delta=\underbrace{\frac{1}{S}\sum_{s=1}^{S}\Delta_s}_{\text{seed별 paired gain의 평균}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`M(\theta_{new},s)-M(\theta_{base},s)`,
              annotation: ["같은 seed의 candidate 점수에서", "같은 seed의 baseline 점수를 뺀다."],
            },
            {
              expression: String.raw`\sum_s\Delta_s`,
              annotation: ["양수·음수·0인 차이를", "부호를 유지한 채 모두 더한다."],
            },
            {
              expression: String.raw`S^{-1}\sum_s\Delta_s`,
              annotation: ["차이 합을 seed 수로 나눠", "평균 paired gain을 구한다."],
            },
          ]}
          terms={[
            { symbol: String.raw`\theta_{new}`, name: "Candidate revision", description: `${FIXTURE.candidateRevision}의 고정된 model artifact다.` },
            { symbol: String.raw`\theta_{base}`, name: "Baseline revision", description: `${FIXTURE.baselineRevision}의 고정된 model artifact다.` },
            { symbol: "s", name: "Paired seed", description: "두 revision에 똑같이 적용하는 seed와 split 조합이다." },
            { symbol: String.raw`\Delta_s`, name: "Paired gain", description: "같은 seed 안에서 candidate와 baseline이 벌린 metric 차이다." },
          ]}
          assumptions={[
            "Baseline과 candidate는 같은 데이터 split·seed·metric 구현을 쓴다.",
            "Metric은 값이 클수록 좋은 방향으로 맞춘다.",
            "평균 하나 뒤에 숨지 않게 seed 분산과 중요한 domain slice를 함께 본다.",
          ]}
          interpretation={`설명용 차이를 더하면 0이고 seed 수는 ${FIXTURE.seedGains.length}이므로 평균 gain은 ${FIXTURE.meanSeedGain}이다. 그러니 이 사례는 release를 지지하지 않는다.`}
        />
      </section>

      <section id="failure-recovery" data-teach-level="practice-4" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          5. 평가 계약이 깨지면 결과를 격리하고 올바른 단계부터 다시 돌린다
        </h2>

        <EvaluationFailureViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            평가 실패와 모델 실패는 다른 일이다. index revision이 바뀌었거나 두
            모델의 split이 다르면 지금 숫자로는 모델의 우열을 말할 수 없는데,
            이때는 수치를 보정해 살리려 하지 말고 영향을 받은 receipt를 무효로
            표시한다.
          </p>
          <p>
            unknown 판정을 negative로 밀어 넣었다면 해당 rubric version의 pair
            rate를 다시 계산한다. test 결과를 pair 규칙 수정에 썼다면 그 test는
            더 이상 독립 test가 아니므로, validation으로 강등하고 새 holdout을
            마련해야 한다.
          </p>
        </div>

        <ol className="not-prose mt-6 grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["1", "발견", "receipt·revision·설정 차이를 찾는다."],
            ["2", "격리", "영향받은 audit·metric 결과를 출시 근거에서 뺀다."],
            ["3", "복구", "고정된 snapshot과 manifest를 다시 만든다."],
            ["4", "재실행", "무효가 된 첫 단계부터 같은 절차를 반복한다."],
            ["5", "재진입", "새 receipt가 gate를 통과할 때만 배포 후보로 돌린다."],
          ].map(([number, title, description]) => (
            <li key={number} className="min-w-0 bg-background px-3 py-4">
              <span className="font-mono text-[10px] font-black text-primary">{number}</span>
              <strong className="mt-2 block text-sm">{title}</strong>
              <span className="mt-2 block break-keep text-[10px] leading-5 text-muted-foreground">{description}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="decision" data-teach-level="practice-5" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          6. 이 가정에서는 출시하지 않고 pair policy를 고친다
        </h2>
        <div className="not-prose my-8"><ShortExplainer spec={CEV_DECISION} /></div>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          <div className="min-w-0 bg-background px-4 py-5">
            <span className="text-[10px] font-black text-primary">PAIR AUDIT</span>
            <strong className="mt-2 block text-lg">위험 확인</strong>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">높은 유사도 구간에서 8/20이 hidden positive다. 실제 threshold는 아직 정하지 않았다.</p>
          </div>
          <div className="min-w-0 bg-background px-4 py-5">
            <span className="text-[10px] font-black text-primary">DOWNSTREAM</span>
            <strong className="mt-2 block text-lg">평균 gain 0</strong>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">같은 split·seed의 paired difference에서는 개선 근거가 나오지 않았다.</p>
          </div>
          <div className="min-w-0 bg-primary/[0.08] px-4 py-5">
            <span className="text-[10px] font-black text-primary">DECISION</span>
            <strong className="mt-2 block text-lg">REVISE</strong>
            <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{FIXTURE.baselineRevision}을 유지하고 duplicate·multi-positive filter와 rubric을 고친다.</p>
          </div>
        </div>

        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            새 encoder가 언제나 나쁘다는 결론은 아니다. 지금 고정한
            후보·표본·downstream 조건에서는 출시 근거가 모자란다는 뜻이므로,
            pair policy를 고쳐 새 revision을 만든 뒤 audit와 paired comparison을
            다시 돌린다. 결론을 뒤집으려면 미리 합의한 pair-risk 한도와
            downstream gain, worst-slice 회귀 한도를 함께 통과해야 한다.
          </p>
        </div>

        <div className="not-prose mt-8 grid gap-4 lg:grid-cols-2">
          <CitationBlock
            type="paper"
            citeKey={1}
            source="Chuang et al. — Debiased Contrastive Learning"
            href="https://proceedings.neurips.cc/paper/2020/hash/63c3ddcc7b23daa1e42dc41f9a44a873-Abstract.html"
          >
            Unlabeled negative에 같은 latent class의 positive가 섞이는 sampling bias를 분석한다. 그렇다고 이 논문이 human audit·업무 rubric·release gate를 대신하는 것은 아니다.
          </CitationBlock>
          <CitationBlock
            type="paper"
            citeKey={2}
            source="Chen et al. — A Simple Framework for Contrastive Learning"
            href="https://proceedings.mlr.press/v119/chen20j.html"
          >
            Learned representation을 linear evaluation과 fine-tuning으로 평가한 연구 범위를 여기서 확인한다. 본문의 운영 threshold를 제시한 근거는 아니다.
          </CitationBlock>
          <CitationBlock
            type="paper"
            citeKey={3}
            source="NIST — Confidence Limits for a Proportion"
            href="https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm"
          >
            표본 비율에는 불확실성이 남고 Wilson·exact binomial 같은 confidence interval을 쓸 수 있다는 통계적 경계를 확인한다.
          </CitationBlock>
          <CitationBlock
            type="paper"
            citeKey={4}
            source="NIST — Proportions and Sample Size"
            href="https://www.itl.nist.gov/div898/handbook/ppc/section3/ppc333.htm"
          >
            원하는 정밀도에 따라 표본 수가 달라지며, 층화할 때는 stratum마다 표본 수를 설계해야 한다는 범위를 확인한다.
          </CitationBlock>
        </div>
      </section>

      <section id="return-map" data-teach-level="practice-return" className="scroll-mt-20">
        <ContrastiveMapReturn current="evaluation" />
      </section>
    </div>
  );
}
