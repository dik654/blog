import ShortExplainer from "@/components/viz/ShortExplainer";
import { ORCH_SELECT } from "./viz/section-flows.shorts";
import AgentScoreChartViz from "./viz/AgentScoreChartViz";
import AgentSelectionViz from "./viz/AgentSelectionViz";
import ExplainedFormula from "@/components/ui/explained-formula";

const selectionSignals = [
  {
    title: "Capability",
    body: "탐색·구현·리뷰 가운데 실제로 필요한 작업 능력이 무엇인지 확인한다.",
  },
  {
    title: "Access",
    body: "읽고 쓸 경로와 network·secret 범위가 작업에 맞는지 본다.",
  },
  {
    title: "Cost",
    body: "모델 비용과 예상 latency에 병렬 실행을 합치는 비용까지 함께 본다.",
  },
] as const;

export default function AgentSelection() {
  return (
    <section id="agent-selection" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        작업 경계가 먼저이고 agent 선택은 그다음이다
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={ORCH_SELECT} />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          sub-agent를 고른다는 것은 이미 나눠 놓은 작업 계약을 어느 실행 환경에 맡길지 정하는 일이지, 이름이 멋진 역할을 고르는 일이 아니다. 탐색 결과만 필요한 작업에 write tool을 줄 이유가 없고, 같은 파일을 고치는 두 작업을 동시에 보내면 모델 성능과 무관하게 충돌이 난다.
        </p>
        <p className="leading-7">
          agent description을 매 turn마다 system prompt에 모두 넣으면 선택 노이즈와 context 비용이 커질 수 있다. 그래서 먼저 task contract로 후보를 좁힌 뒤, 필요한 capability와 permission을 갖춘 소수만 노출하는 편이 단순하다. “상위 11개” 같은 고정 숫자는 설계 원칙이 아니라 특정 snapshot의 tuning 값으로만 다뤄야 한다.
        </p>

        <div className="not-prose my-8">
          <AgentSelectionViz />
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 md:grid-cols-3">
        {selectionSignals.map((item) => (
          <article
            key={item.title}
            className="min-w-0 rounded-lg border border-border/70 bg-card p-4"
          >
            <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {item.body}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          metadata는 설명보다 contract에 가깝게 쓴다
        </h3>
        <p className="leading-7">
          agent definition에는 자연어 description만 넣지 않는다. allowed tools와 readable·writable path, network policy, model class, expected output schema, isolation mode를 함께 둔다. 선택기가 description을 잘 이해해도 runtime이 이 제약을 강제하지 않으면 실제 권한은 달라질 수 있다.
        </p>
        <p className="leading-7">
          태그는 빠른 1차 filtering에는 쓸 만하지만, keyword와 file extension만으로 domain fit을 확정하지는 않는다. 모호한 요청이라면 main agent가 먼저 deliverable과 scope를 구체화하고, 그래도 후보가 여럿 남을 때에만 semantic similarity나 작은 routing model을 쓴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          ranking 점수는 결과 품질과 위험을 분리해 본다
        </h3>
        <p className="leading-7">
          tag overlap, domain fit, 최근 성공률을 한 점수로 합치면 구현은 쉽다. 그 대가로 낮은 비용과 높은 권한 위험이 같은 숫자 안에서 상쇄될 수 있다. permission과 isolation 조건을 hard constraint로 먼저 통과시키고, 남은 후보의 품질·latency·비용을 비교하는 편이 안전하다.
        </p>

        <div className="not-prose my-8">
          <AgentScoreChartViz />
        </div>

        <p className="leading-7">
          최근 success rate는 “agent가 완료했다고 응답했는가”가 아니라 검증을 통과한 산출물로 계산한다. 쉬운 작업만 받은 agent가 유리해지는 selection bias도 줄여야 하므로, 지표는 작업 난이도와 유형별로 나눠 보고 표본이 적을 때는 confidence interval을 함께 본다.
        </p>

        <ExplainedFormula
          question="권한 조건을 통과한 후보 중 품질·latency·비용을 어떻게 비교할까?"
          idea={<>먼저 capability·path·network·isolation 같은 hard constraint를 하나라도 어긴 후보를 제거합니다. 남은 후보에만 같은 작업 slice에서 정규화한 검증 품질은 더하고 latency와 비용은 뺍니다.</>}
          formula={String.raw`S_i=w_qQ_i-w_lL_i-w_cC_i`}
          annotatedFormula={String.raw`S_i=\underbrace{w_qQ_i}_{\text{검증 품질 가산}}-\underbrace{w_lL_i}_{\text{latency 감점}}-\underbrace{w_cC_i}_{\text{비용 감점}}`}
          mobileFormula={String.raw`\begin{gathered}S_i=\underbrace{w_qQ_i}_{\text{검증 품질 가산}}\\[8pt]{}-\underbrace{w_lL_i}_{\text{latency 감점}}-\underbrace{w_cC_i}_{\text{비용 감점}}\end{gathered}`}
          operations={[
            { expression: String.raw`w_qQ_i`, annotation: ["verifier가 확인한 품질 Q에 가중치", "w=(0.6,0.25,0.15), Q=.9이면 .54"] },
            { expression: String.raw`w_lL_i`, annotation: ["deadline 기준으로 정규화한 latency를", "뺀다: .25×.4=.1"] },
            { expression: String.raw`w_cC_i`, annotation: ["handoff·검증·merge를 포함한 비용을", "뺀다: .15×.2=.03", "합치면 S=.54-.1-.03=.41"] },
          ]}
          terms={[
            { symbol: "S_i", name: "candidate score", description: "Hard constraint를 모두 통과한 agent i의 비교 점수다." },
            { symbol: "Q_i", name: "verified quality", description: "같은 task type·난이도 slice에서 verifier가 확인한 품질이다." },
            { symbol: "L_i", name: "normalized latency", description: "동일한 deadline을 기준으로 정규화한 end-to-end latency다." },
            { symbol: "C_i", name: "normalized cost", description: "모델 비용에 handoff·verification·merge 비용까지 더한 값이다." },
            { symbol: "w_q,w_l,w_c", name: "policy weights", description: "Workload가 품질·지연·비용을 얼마나 중요하게 보는지 나타낸다." },
          ]}
          assumptions={[
            "세 값은 같은 기간·task slice·verifier와 동일한 정규화 범위에서 측정한다.",
            "Permission·writable scope·required tool은 점수로 상쇄하지 않고 먼저 fail-closed한다.",
          ]}
          interpretation="w=(0.6,0.25,0.15), Q=.9, L=.4, C=.2이면 S=.41이다. 점수는 후보끼리 비교하는 정책 도구일 뿐 성공 확률이나 안전성을 증명하지 않으며, 표본이 적으면 uncertainty를 함께 표시해야 한다."
        />

        <h3 className="text-xl font-semibold mt-8 mb-3">
          agent pool은 새 work unit 경계에서 갱신한다
        </h3>
        <p className="leading-7">
          대화 중에 단어가 조금 바뀔 때마다 후보를 다시 고르면 prompt cache가 흔들리고 역할도 일관되지 않는다. 그래서 pool은 새로운 deliverable이 생기거나 기존 작업 계약이 끝났을 때 갱신하고, 진행 중인 worker는 같은 contract와 tool set을 유지한다.
        </p>
        <p className="leading-7">
          단순한 작업은 dedicated agent 없이 main agent가 직접 처리하는 선택지도 늘 남겨 둔다. delegation 자체가 목표가 되면 handoff와 검증 비용이 실제 작업보다 커질 수 있기 때문이다.
        </p>
      </div>
    </section>
  );
}
