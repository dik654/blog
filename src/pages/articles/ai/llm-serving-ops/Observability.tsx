import ExplainedFormula from "@/components/ui/explained-formula";
import SignalControlViz from "./viz/SignalControlViz";
import DiffInDiffViz from "./viz/DiffInDiffViz";

const signals = [
  [
    "User SLI",
    "client TTFT · TPOT · completion · valid response",
    "SLO와 paging의 기준",
  ],
  [
    "Gateway",
    "route time · attempts · fallback · deadline",
    "정책과 retry 증폭",
  ],
  [
    "Runtime",
    "waiting/running · queue/prefill/decode time · KV usage",
    "memory·scheduler 압력",
  ],
  [
    "Fleet",
    "ready replica · Pending Pod · node/model ready time",
    "도착하지 않은 capacity",
  ],
  [
    "Workload",
    "prompt/output length · tools · tenant · priority",
    "mix 변화와 noisy neighbor",
  ],
] as const;

export default function Observability() {
  return (
    <section id="observability-aiops" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        운영 결정을 재현하려면 어떤 관측값을 남겨야 할까?
      </h2>

      <SignalControlViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          vLLM은 running·waiting request, KV cache usage, prompt/output token, TTFT·inter-token latency, queue·prefill·decode time 같은 metric을 내놓는다. 하나하나 요긴하지만 model version과 workload가 다른 값을 한 그래프에 섞으면 원인을 놓친다.</p>
        <p className="leading-8">
          Request ID와 trace ID를 기준으로 gateway route, runtime instance, artifact version, prompt/output length bucket을 이어 두어야 “긴 prompt가 늘었다”와 “같은 prompt가 느려졌다”를 가를 수 있다.
        </p>
      </div>


      <figure data-viz="serving-signal-evidence-ledger" className="not-prose my-10 overflow-hidden rounded-xl border border-border/70 bg-card">
        <figcaption className="border-b bg-muted/20 px-5 py-5 sm:px-7">
          <p className="text-xs font-bold text-primary">TRACE-ALIGNED SIGNALS</p>
          <h3 className="mt-2 text-lg font-bold tracking-tight sm:text-xl">계층별 관측값을 같은 요청과 배포 파일, 작업 부하에 맞춰 비교한다</h3>
        </figcaption>
        <div className="grid gap-3 p-5 sm:p-7 lg:grid-cols-5">
          {signals.map(([layer, metric, question], index) => (
            <article key={layer} className="min-w-0 rounded-lg border bg-background p-5">
              <div className="flex items-center justify-between gap-3">
                <strong className="text-sm">{layer}</strong>
                <span className="font-mono text-xs font-bold text-primary">0{index + 1}</span>
              </div>
              <p className="mt-4 break-words font-mono text-xs leading-5 text-primary">{metric}</p>
              <p className="mt-4 border-t pt-4 text-xs leading-5 text-muted-foreground">{question}</p>
            </article>
          ))}
        </div>
      </figure>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>서비스 수준 목표를 정할 때는 요청 특성과 백분위수부터 정한다</h3>
        <p className="leading-8">
          Interactive chat의 TTFT와 batch summarization의 완료 시간은 같은 SLO가 아니다. Model alias, priority, prompt/output length bucket, streaming 여부별로 어떤 요청을 valid event로 셀지 정하고, 그중 기준을 만족한 비율을 SLI로 삼는다. 취소도 client가 떠난 것과 server가 deadline을 넘긴 것을 나눠야 실패율이 왜곡되지 않는다.
        </p>

        <h3>오류 예산을 소진하는 속도에 따라 담당자를 호출한다</h3>
        <p className="leading-8">
          GPU utilization과 waiting request는 진단과 scale에 쓸모가 있지만, 사용자에게 영향이 없는데도 당직자를 깨울 수 있다. 그래서 paging은 TTFT·completion·error 같은 SLO event가 허용 실패 비율을 얼마나 빨리 써 버리는지에 건다.</p>
        <p className="leading-8">
          짧은 spike와 긴 장애를 함께 잡으려면 긴 window와 짧은 window를 겹친다. traffic이 적은 서비스는 한두 건만으로 burn rate가 치솟을 수 있어 최소 event 수나 synthetic probe를 함께 둔다.
        </p>
      </div>

      <ExplainedFormula
        question="지금 실패율은 SLO가 허용한 속도의 몇 배로 error budget을 쓰는가?"
        idea={
          <>
            SLO가 허용하는 실패 비율은 1−SLO다. 같은 window의 실제 bad event 비율을 이 값으로 나누면 budget이 정상 속도의 몇 배로 닳는지가 나온다.
          </>
        }
        formula={String.raw`r_{\mathrm{burn}}=\frac{N_{\mathrm{bad}}/N_{\mathrm{total}}}{1-S_{\mathrm{SLO}}}`}
        annotatedFormula={String.raw`r_{\mathrm{burn}}=\frac{\underbrace{N_{\mathrm{bad}}/N_{\mathrm{total}}}_{\text{실제 실패 비율}}}{\underbrace{1-S_{\mathrm{SLO}}}_{\text{SLO가 허용한 실패 비율}}}`}
        operations={[
          { expression: String.raw`\frac{N_{\mathrm{bad}}/N_{\mathrm{total}}}{1-S_{\mathrm{SLO}}}`, annotation: ["같은 window의 실제 실패 비율을 SLO가","허용한 실패 비율 1−SLO로 나눈다.","99.9% SLO에 실패율 1%면 1%/0.1%=10"] },
        ]}
        terms={[
          {
            symbol: "N_{\\mathrm{bad}}",
            name: "bad events",
            description:
              "그 window에서 latency·error·validity SLO를 지키지 못한 event 수다.",
          },
          {
            symbol: "N_{\\mathrm{total}}",
            name: "valid events",
            description: "같은 SLO 정의에 들어가는 전체 event 수다.",
          },
          {
            symbol: "S_{\\mathrm{SLO}}",
            name: "SLO target",
            description: "99.9%라면 허용 실패 비율은 0.1%다.",
          },
          {
            symbol: "r_{\\mathrm{burn}}",
            name: "burn rate",
            description:
              "1이면 window 전체에서 허용한 평균 속도이고, 10이면 그 열 배로 budget을 쓴다.",
          },
        ]}
        assumptions={[
          "분자와 분모는 같은 event 정의와 같은 관측 window를 쓴다.",
          "Low-traffic 서비스는 rate의 통계적 불안정성을 따로 다룬다.",
        ]}
        interpretation="99.9% SLO에서 실제 실패율이 1%라면 burn rate는 10이다. 원인 metric의 절대 임계치를 보는 대신 남은 error budget과 대응 시간을 바로 이어 볼 수 있다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>자동으로 조치한 뒤 결과를 다시 확인한다</h3>
        <p className="leading-8">
          <em>closed-loop</em>는 업계에서 그대로 쓰는 제어 용어라 억지로 옮기지 않는다. Metric을 보고 scale이나 route를 바꿨다면 같은 workload와 SLI에서 나아졌는지 다시 재고, 효과가 없거나 부작용이 생기면 중단하거나 rollback해야 한다는 뜻이다. 단순 threshold action도 자동화이긴 하지만 결과를 되먹이지 않으면 closed-loop가 아니다.
        </p>
      </div>

      <ExplainedFormula
        question="운영 변경 한 번이 실제로 사용자 SLI를 개선했다고 언제 말할 수 있는가?"
        idea={
          <>
            변경 전후의 SLI 차이에서 자연 변동과 workload mix 변화를 걷어 낸다. 실무에서는 canary와 control을 같은 시간대에 견주고 prompt/output bucket별 차이까지 확인한다.
          </>
        }
        formula={String.raw`\begin{aligned}
\Delta_{\mathrm{after}}&=S_{\mathrm{canary,after}}-S_{\mathrm{control,after}}\\
\Delta_{\mathrm{before}}&=S_{\mathrm{canary,before}}-S_{\mathrm{control,before}}\\
\Delta_{\mathrm{effect}}&=\Delta_{\mathrm{after}}-\Delta_{\mathrm{before}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\Delta_{\mathrm{after}}&=\underbrace{S_{\mathrm{canary,after}}-S_{\mathrm{control,after}}}_{\text{변경 후 두 집단 차이}}\\
\Delta_{\mathrm{before}}&=\underbrace{S_{\mathrm{canary,before}}-S_{\mathrm{control,before}}}_{\text{변경 전 두 집단 차이}}\\
\Delta_{\mathrm{effect}}&=\underbrace{\Delta_{\mathrm{after}}-\Delta_{\mathrm{before}}}_{\text{차이의 차이}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\Delta_{\mathrm{after}}\\[4pt]=\underbrace{S_{\mathrm{canary,after}}-S_{\mathrm{control,after}}}_{\text{변경 후 두 집단 차이}}\\[12pt]\Delta_{\mathrm{before}}\\[4pt]=\underbrace{S_{\mathrm{canary,before}}-S_{\mathrm{control,before}}}_{\text{변경 전 두 집단 차이}}\\[12pt]\Delta_{\mathrm{effect}}\\[4pt]=\underbrace{\Delta_{\mathrm{after}}-\Delta_{\mathrm{before}}}_{\text{차이의 차이}}\end{gathered}`}
        operations={[
          { expression: String.raw`S_{\mathrm{canary,after}}-S_{\mathrm{control,after}}`, annotation: ["변경 후 같은 시간대에 canary SLI에서","control SLI를 빼 traffic이 가벼워진 효과처럼","두 집단이 같이 겪은 변동을 상쇄한다."] },
          { expression: String.raw`S_{\mathrm{canary,before}}-S_{\mathrm{control,before}}`, annotation: ["변경 전부터 두 집단 사이에 있던 차이다.","canary route가 원래 빨랐다면 여기서 드러난다."] },
          { expression: String.raw`\Delta_{\mathrm{after}}-\Delta_{\mathrm{before}}`, annotation: ["변경 후 차이에서 변경 전 차이를 빼","변경 자체가 만든 TTFT·success rate 효과만","남긴다. control도 같이 좋아졌으면 0 근처"] },
        ]}
        terms={[
          {
            symbol: "S",
            name: "비교할 SLI",
            description:
              "TTFT percentile, success rate, cost efficiency처럼 좋아지는 방향을 밝힌 지표 하나다.",
          },
          {
            symbol: "\\Delta_{\\mathrm{after}},\\Delta_{\\mathrm{before}}",
            name: "시점별 집단 차이",
            description:
              "각 시점의 canary SLI와 control SLI 차이다.",
          },
          {
            symbol: "\\mathrm{canary}",
            name: "변경군",
            description:
              "새 route·replica·artifact나 policy를 적용한 traffic이다.",
          },
          {
            symbol: "\\mathrm{control}",
            name: "대조군",
            description:
              "같은 시간대에 기존 설정으로 처리한 비교 traffic이다.",
          },
          {
            symbol: "\\Delta_{\\mathrm{effect}}",
            name: "차이의 차이",
            description:
              "공통 traffic 변화와 기존 집단 차이를 일부 상쇄한 추정량이다.",
          },
        ]}
        assumptions={[
          "Canary와 control의 traffic assignment가 견줄 만해야 하고 큰 selection bias가 없어야 한다.",
          "이 식만으로 인과성이 보장되지는 않으므로 sample size, confidence interval, guardrail metric을 함께 본다.",
        ]}
        interpretation="변경 직후 TTFT가 낮아졌다는 것만으로 성공이라 말하지 않는다. Control도 같은 폭으로 좋아졌다면 traffic이 가벼워진 결과일 수 있다."
      />

      <DiffInDiffViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>자율 운영은 권한보다 검증 범위를 먼저 늘린다</h3>
        <ol className="leading-8">
          <li>
            출발점은 metric·trace·artifact provenance로 사람이 장애를 재현할 수 있게 하는 것이다.
          </li>
          <li>그다음 runbook의 진단과 추천을 자동화하되, 실행하기 전에 근거를 남긴다.</li>
          <li>
            실행을 맡길 때는 되돌릴 수 있는 scale·route 변경부터이며, 최대 폭·cooldown·deadline을 건다.
          </li>
          <li>
            범위를 넓히는 것은 같은 SLI의 사후 검증과 rollback을 거듭 통과한 동작뿐이다.
          </li>
        </ol>
        <p className="leading-8">
          경계를 이렇게 밝혀 두면 결정론적 policy와 model의 판단이 구분되고, 장애가 났을 때 어떤 입력이 어떤 변경을 만들었는지도 따라갈 수 있다.
        </p>
      </div>
    </section>
  );
}
