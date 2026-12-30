import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import BurnRateWindowViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/BurnRateWindowViz";
import BudgetAreaViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/BudgetAreaViz";
import BudgetLedgerViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/BudgetLedgerViz";
import BurnSlopeViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/BurnSlopeViz";
import DnsOutageViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/DnsOutageViz";
import IpRangeViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/IpRangeViz";
import MeasurePointViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/MeasurePointViz";
import SelectorMatchViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/SelectorMatchViz";
import VersionSkewViz from "./kubernetes-sre-slo-burn-rate-upgrades/viz/VersionSkewViz";
import { SRE_DECISION, SRE_LOOP, SRE_NAMES, SRE_OVERVIEW, SRE_REVIEW, SRE_SYMPTOM } from "./kubernetes-sre-slo-burn-rate-upgrades/viz/sections.shorts";
import { codeRefs } from "./kubernetes-sre-slo-burn-rate-upgrades/codeRefs";
import { kubernetesSreTrees } from "./kubernetes-sre-slo-burn-rate-upgrades/fileTree";
import KubernetesSeriesLocator, { KubernetesMapReturn } from "./kubernetes-shared/KubernetesSeriesLocator";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

function ToilLoopViz() {
  return (
    <figure className="not-prose my-6 grid gap-3 sm:grid-cols-3" aria-label="반복 수동 작업을 제어 루프로 옮기는 세 사례">
      {[
        ["매일 재시작", "메모리 누수 Pod", "limit·수정 배포"],
        ["노드마다 명령", "drain·uncordon", "PDB를 지키는 자동화"],
        ["부하마다 수정", "CoreDNS limit", "autoscaler"],
      ].map(([manual, target, automation]) => (
        <div key={manual} className="rounded-xl border border-border p-4">
          <span className="text-xs font-bold text-rose-600">사람이 반복</span>
          <strong className="mt-2 block text-sm">{manual}</strong>
          <p className="mt-2 text-xs text-muted-foreground">{target}</p>
          <div className="my-3 h-px bg-border" />
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">상태 수렴으로 이동</span>
          <p className="mt-2 text-sm">{automation}</p>
        </div>
      ))}
      <figcaption className="sm:col-span-3 text-xs text-muted-foreground">같은 조치를 사람이 다시 실행하는 대신, 관측값과 목표 상태의 차이를 제어 루프가 줄인다.</figcaption>
    </figure>
  );
}

function PostmortemRecordViz() {
  const items = [
    ["영향", "실패 90,000건 · budget 3.47%"],
    ["탐지", "장애 6분 뒤 경보가 발견"],
    ["원인", "근인과 기여 조건을 분리"],
    ["후속", "담당자·기한·검증 방법"],
  ];
  return (
    <figure className="not-prose my-6" aria-label="장애 사례 한 건을 회고 보고서로 정리하는 과정">
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
        {items.map(([label, value]) => (
          <div key={label} className="bg-background p-4">
            <strong className="text-xs text-primary">{label}</strong>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">경보와 postmortem이 같은 SLI·error budget 단위를 쓰면 사고의 영향과 개선 효과를 이어서 검증할 수 있다.</figcaption>
    </figure>
  );
}

export default function KubernetesSreSloBurnRateUpgradesArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. DNS가 한 시간 넘게 죽었는데 왜 아무도 깨지 않았을까?</h2>
          <ShortExplainer spec={SRE_OVERVIEW} />
          <KubernetesSeriesLocator current="operations" question="사용자 영향과 원인 지표를 어떤 기준으로 연결해 알림·변경·복구를 결정할까?" bridge="checkout 경로의 지표를 사용자 영향과 연결해 알림·변경·복구를 결정하는 과정을 따라간다." />
          <div className={prose}>
            <p>
              2019년 1월 7일 Zalando의 한 Kubernetes cluster에서 CoreDNS Pod들이 동시에 OOMKill되더니, 다시 뜨자마자 같은 부하에 또 죽기를 반복했다. cluster 안의 이름 해석이 모두 멎은 채 고객은 한 시간 넘게 오류 페이지를 봤는데, 사후 보고서의 기여 요인에는 memory limit 100Mi 말고도 하나가 더 적혀 있다.
            </p>
            <p>
              cluster 안에서 cluster를 감시하던 monitoring이 cluster와 함께 멈추는 바람에 당직자 호출까지 늦어진 것이다.
            </p>
            <p>
              이 글은 그 한 시간을 묻는다. 운영자는 무엇을 재고 얼마나 나빠졌을 때 사람을 깨워야 할까? 업그레이드 같은 위험한 변경은 어떤 규칙으로 집행하며, 사고 뒤에 무엇을 적어야 다음 사고가 짧아질까? 답부터 말하면, 사용자가 겪는 실패 비율을 SLO로 약속하고 그 허용 실패량(error budget)이 평소의 몇 배로 닳는지(burn rate)를 보고 깨운다.
            </p>
            <p>
              변경은 budget이 남아 있을 때만 version skew 규칙 안에서 한 단계씩 집행하고, 사고 뒤에는 사람이 아니라 시스템을 고치는 postmortem을 쓴다.
            </p>
            <p>
              근거는 Google SRE 책과 Workbook 원문, Kubernetes v1.37.1 kubeadm·admission 코드, 공개된 Kubernetes 장애 보고서 여섯 건이다. SLO와 burn rate의 정의 자체는{" "}
              <a href="/cs/ai/llm-serving-ops#observability-aiops">LLM 서빙 운영</a>에 이미 있으니 여기서는 Kubernetes 운영의 숫자로 다시 세며, 시리즈 전체 지도는{" "}
              <a href="/cs/cloud/kubernetes-concept-map#overview">Kubernetes 개념 지도</a>에서 볼 수 있다.
            </p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 측정부터 장애 회고까지 다섯 단계로 운영한다</h2>
          <ShortExplainer spec={SRE_LOOP} />
          <div className={prose}>
            <p>
              바깥에서 보면 흐름은 다섯 칸이다. 서비스가 사용자에게 어떻게 보이는지 숫자로 재고, 그 숫자가 어디까지 나빠져도 되는지 약속하며, 약속이 깨질 속도가 되면 사람을 깨운다. 약속이 지켜지는 동안에는 배포와 업그레이드를 집행하고, 약속을 깬 사고가 끝나면 왜 그랬는지 적어 다음 고리에 반영한다.
            </p>
            <p>
              Kubernetes에서 이 고리는 두 층에서 돈다. 사용자가 보는 층은 Service나 Ingress를 지나는 요청의 성공률과 지연이고, 그 아래 Pod의 재시작 수, 노드의 CPU throttling, CoreDNS의 메모리는 사용자가 보지 못하는 원인 층이다. 깨우는 기준은 사용자가 보는 층에 두고 원인 층은 깨어난 뒤 읽는 자료로 쓰는데, 왜 그래야 하는지는 7절의 사례에서 드러난다.
            </p>
            <p>
              이 글이 다루지 않는 것도 적어 두자. Pod가 Ready가 되는 요청 경로는 <a href="/cs/cloud/kubernetes-request-path-and-cka#overview">Kubernetes 요청 경로</a>에, rollout·PDB·drain의 동작 자체는{" "}
              <a href="/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#overview">rollout과 종료</a>에, 백업·RPO·RTO는{" "}
              <a href="/cs/cloud/cloud-reliability-observability-iac#overview">클라우드 신뢰성</a>에서 다루며, 여기서 따지는 것은 그 동작들을 언제, 어떤 숫자를 보고 실행할지다.
            </p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 초당 1,000건씩 30일간 성공률 99.9%를 지키려면 전면 중단은 43.2분, 실패는 약 259만 건까지다</h2>
          <figure className="not-prose my-6">
            <svg viewBox="0 0 480 96" className="h-auto w-full" role="img" aria-label="30일 오류 예산 2,592,000개 가운데 10분 장애가 쓴 90,000개">
              <text x="0" y="12" fontSize="10" fontWeight="700" className="fill-foreground">30일 오류 예산 = 0.1% × 25억 9,200만 요청 = 2,592,000개</text>
              <rect x="0" y="20" width="480" height="26" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="0" y="20" width="16.7" height="26" rx="2" fill="#dc2626" />
              <line x1="16.7" y1="20" x2="16.7" y2="62" stroke="#dc2626" strokeWidth="1" strokeDasharray="2 2" />
              <text x="22" y="60" fontSize="9" fill="#dc2626" fontWeight="700">10분 × 1,000/s × 15% = 90,000개 (3.47%)</text>
              <text x="478" y="60" fontSize="9" textAnchor="end" className="fill-muted-foreground">남은 2,502,000개 (96.53%)</text>
              <text x="0" y="84" fontSize="9" className="fill-muted-foreground">같은 속도면 2,592,000 ÷ 90,000 × 10분 ≈ 4.8시간 뒤 바닥</text>
              <text x="478" y="84" fontSize="9" textAnchor="end" className="fill-muted-foreground">한 칸 = 90,000개</text>
            </svg>
            <figcaption className="mt-2 text-xs text-muted-foreground">회색 막대가 한 달 budget 전체이고 빨간 조각이 10분 장애가 쓴 몫이다. 빨간 조각 하나를 한 칸으로 치면, 같은 장애가 28번 더 나면 막대가 끝난다.</figcaption>
          </figure>
          <div className={prose}>
            <p>
              (가정) 초당 1,000개 요청을 받는 checkout Service를 두고, 운영팀이 30일 동안 요청의 99.9%는 성공해야 한다고 약속했다고 하자. 먼저 셀 것은 이 약속이 허락하는 실패의 총량이다. 30일은 43,200분이라 그 0.1%는 43.2분인데, 모든 요청이 실패하는 완전 중단이라면 한 달에 43.2분까지 멈출 수 있다는 뜻이다.
            </p>
            <p>
              같은 양을 요청 수로 세면 초당 1,000개 × 2,592,000초 = 25억 9,200만 개 가운데 0.1%인 259만 2,000개다. 완전히 멈추지 않고 일부만 실패하는 보통의 장애에는 이 단위가 더 쓸모 있다. 어느 쪽으로 세든 이 총량이 error budget이며, 운영의 모든 결정은 budget을 얼마나 썼고 얼마나 빨리 쓰는 중인지를 보고 내린다.
            </p>
            <p>
              이제 장애 하나를 넣어 보자. (가정) 10분 동안 요청의 15%가 5xx로 끝났다면 실패한 요청은 0.15 × 1,000 × 600 = 90,000개, budget 259만 2,000개의 3.47%다. 한 달 몫의 3.5%를 10분에 쓴 셈이니, 이 속도가 계속되면 약 4.8시간 뒤에 budget이 바닥난다.
            </p>
          </div>
          <CalculationWalkthrough
            title="30일 99.9% SLO의 error budget과 장애 한 건의 소비"
            question="초당 1,000개 요청을 받는 서비스가 10분 동안 15% 오류를 내면 한 달 budget의 몇 %를 쓸까?"
            scope="SLO 기간 30일, 목표 99.9%, 트래픽은 초당 1,000개로 일정하다고 가정한다. 요청 하나가 성공 아니면 실패 둘 중 하나로 끝나는 가용성 SLI만 센다."
            steps={[
              { label: "허용 실패 비율", expression: "1 − 0.999", result: "0.001 = 0.1%", reason: "SLO가 성공률이면 1에서 빼서 실패율의 상한을 얻는다. 이 0.1%가 모든 계산의 분모다." },
              { label: "시간으로 센 budget", expression: "30일 × 24 × 60 × 0.001", result: "43.2분", reason: "모든 요청이 실패하는 완전 중단으로 환산한 양이며, 트래픽이 일정하다는 가정이 여기 숨어 있다." },
              { label: "요청 수로 센 budget", expression: "1,000 × 2,592,000 × 0.001", result: "2,592,000개", reason: "30일은 2,592,000초다. 일부만 실패하는 장애는 이 단위로 세야 한다." },
              { label: "장애의 실패 요청", expression: "0.15 × 1,000 × 600", result: "90,000개", reason: "오류율 15%가 600초 이어진 결과다. 성공한 85%는 budget을 쓰지 않는다." },
              { label: "소비한 budget", expression: "90,000 ÷ 2,592,000", result: "3.47%", reason: "10분짜리 장애 하나가 한 달 허용량의 3.5%인 셈이고, 같은 장애가 28번 더 나면 budget이 끝난다." },
            ]}
            conclusion="budget은 43.2분 또는 259만 개이고 이 장애는 그중 3.47%를 썼다. 이 소비가 평소 허용 속도의 몇 배인지를 세면 깨울지 정할 수 있다."
            caveats={["트래픽이 시간대마다 다르면 분 단위 budget은 맞지 않는다. Workbook이 요청 수 기반 SLI를 권하는 까닭이다.", "지연 SLO(예: 99%가 300ms 안)는 느린 요청을 실패로 세는 식으로 같은 틀에 넣는다."]}
          />
        </section>

        <section id="burn-rate" data-teach-level="1" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. 한 시간 오류율 2.5%는 허용 속도의 25배로 호출 기준 14.4배를 넘는다</h2>
          <BurnSlopeViz />
          <div className="not-prose my-6 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center" aria-label="burn rate와 Page 임계값 계산">
            <div className="rounded-xl border border-border p-4 text-center">
              <span className="text-xs text-muted-foreground">관측한 burn rate</span>
              <strong className="mt-2 block font-mono text-lg text-primary">2.5% ÷ 0.1% = 25배</strong>
            </div>
            <span className="hidden text-muted-foreground sm:block" aria-hidden="true">&gt;</span>
            <div className="rounded-xl border border-border p-4 text-center">
              <span className="text-xs text-muted-foreground">1시간 Page 문턱</span>
              <strong className="mt-2 block font-mono text-lg text-foreground">2% × 720h ÷ 1h = 14.4배</strong>
            </div>
          </div>
          <div className={prose}>
            <p>
              budget을 정확히 30일에 다 쓰는 속도가 있다. 실패율이 꾸준히 0.1%면 30일째에 budget이 0이 되는데, Workbook은 이 속도를 burn rate 1이라 부른다. 어떤 창에서 잰 실패율을 0.1%로 나눈 값이 그 창의 burn rate다. 앞 절의 장애가 끝난 직후 지난 1시간 창을 보면 실패 90,000개 ÷ 요청 3,600,000개 = 2.5%, 곧 burn rate 25가 나온다.
            </p>
            <p>
              이 속도라면 budget은 30일 ÷ 25 = 1.2일 만에 바닥난다.
            </p>
            </div>
          <BudgetAreaViz />
          <div className={prose}>
            <p>
              그렇다면 몇 배부터 사람을 깨워야 할까? Workbook은 거꾸로 간다. 1시간 창에서 한 달 budget의 2%를 썼다면 깨울 만하다고 먼저 정하고, 그 소비를 만드는 burn rate를 구한다. 소비한 budget 비율 = burn rate × 창 길이 ÷ SLO 기간이므로 burn rate = 0.02 × 720시간 ÷ 1시간 = 14.4다. 6시간 창에서 5%면 6, 3일 창에서 10%면 1이다.
            </p>
            </div>
          <div className={prose}>
            <p>
              세 숫자 14.4·6·1은 급한 정도가 서로 다르다. 14.4배는 약 이틀, 6배는 닷새 안에 budget이 끝나는 속도라 둘 다 Page이고, 1배는 정확히 한 달을 쓰는 속도라 다음 근무일에 볼 Ticket이면 된다. 우리 장애의 25배는 첫 줄을 넘는다.
            </p>
          </div>
          <ExplainedFormula
            question="측정 구간과 소진율에 따라 오류 예산을 몇 % 쓰게 될까?"
            idea="소진율은 허용한 속도의 몇 배로 오류 예산을 쓰는지 나타낸다. 측정 구간의 길이를 SLO 기간으로 나눈 값에 이 배수를 곱하면 그동안 쓴 예산의 비율이 나온다."
            formula={"\\text{consumed}=\\text{burn rate}\\times\\frac{\\text{window}}{\\text{period}}"}
            annotatedFormula={"\\underbrace{\\text{consumed}}_{\\text{budget 중 쓴 비율}}=\\underbrace{\\text{burn rate}}_{\\text{실패율}\\div(1-\\text{SLO})}\\times\\underbrace{\\frac{\\text{window}}{\\text{period}}}_{\\text{창이 기간에서 차지하는 몫}}"} mobileFormula={String.raw`\begin{gathered}\underbrace{\text{consumed}}_{\text{budget 중 쓴 비율}}\\[8pt]=\underbrace{\text{burn rate}}_{\substack{\text{실패율}\\[2pt]\div(1-\text{SLO})}}\times\underbrace{\frac{\text{window}}{\text{period}}}_{\substack{\text{창이 기간에서}\\[2pt]\text{차지하는 몫}}}\end{gathered}`}
            operations={[
              { expression: "\\begin{gathered}\\text{burn rate}\\\\[4pt]=\\text{error ratio}\\div(1-\\text{SLO})\\end{gathered}", annotation: ["1시간 창은 2.5% ÷ 0.1% = 25다.", "장애 중 5분 창은 15% ÷ 0.1% = 150이 된다."] },
              { expression: "\\begin{gathered}\\text{consumed}\\\\[4pt]=25\\times 1\\,\\text{h}\\div 720\\,\\text{h}\\end{gathered}", annotation: ["0.0347, 곧 3.47%로 3절에서 요청 수로 센 값과 같다."] },
              { expression: "\\begin{gathered}\\text{burn rate}\\\\[4pt]=0.02\\times 720\\div 1\\end{gathered}", annotation: ["1시간에 2%를 쓰는 속도는 14.4배, Workbook Table 5-8의 첫 줄이다."] },
            ]}
            terms={[
              { symbol: "\\text{window}", name: "경보 창", description: "실패율을 평균 내는 시간 길이. 1시간, 6시간, 3일처럼 SLO 기간보다 훨씬 짧다." },
              { symbol: "\\text{period}", name: "SLO 기간", description: "오류 예산을 계산하는 전체 기간이다. 이 글에서는 30일 = 720시간이다." },
              { symbol: "1-\\text{SLO}", name: "허용 실패 비율", description: "99.9%면 0.001이다. 임계값은 burn rate × 0.001로 적는다." },
            ]}
            assumptions={["창 안에서 트래픽이 일정하다고 본다. 트래픽이 적은 새벽에는 같은 실패 수가 더 높은 비율로 보인다."]}
            interpretation="같은 burn rate라도 창이 길수록 많은 budget을 쓴 뒤에야 알게 된다. 큰 소진은 짧은 창으로 빨리, 작은 소진은 긴 창으로 늦게라도 잡도록 창을 여러 개 두는 이유다."
          />
          <CalculationWalkthrough
            title="Workbook Table 5-8의 세 줄을 다시 계산하기"
            question="1시간에 2%, 6시간에 5%, 3일에 10%를 쓰면 각각 소진율이 몇 배일까?"
            scope="SLO 기간 30일 = 720시간. 소비 비율을 먼저 정하고 burn rate를 거꾸로 구한다."
            steps={[
              { label: "Page · 1시간", expression: "0.02 × 720 ÷ 1", result: "14.4", reason: "한 시간에 budget 2%를 쓰는 속도다. 이대로면 50시간, 약 2일 만에 budget이 끝난다." },
              { label: "Page · 6시간", expression: "0.05 × 720 ÷ 6", result: "6", reason: "여섯 시간에 5%를 쓰면 5일 만에 끝나므로 아직 Page다." },
              { label: "Ticket · 3일", expression: "0.10 × 720 ÷ 72", result: "1", reason: "사흘에 10%는 정확히 한 달에 budget을 다 쓰는 속도라, 급하지 않은 Ticket이다." },
              { label: "우리 장애", expression: "0.025 ÷ 0.001", result: "25", reason: "1시간 창 평균 2.5%는 첫 줄 14.4를 넘으므로 Page 대상이다." },
            ]}
            conclusion="세 줄은 '얼마나 쓰면 깨울지'를 먼저 정한 결과이고, burn rate는 그 결정을 실패율 임계값으로 바꾼 숫자다."
            caveats={["Workbook은 이 값을 99.9% SLO의 출발점으로 제시한다. SLO가 99%면 허용 실패율이 1%라 같은 burn rate의 임계값은 10배 커진다."]}
          />
          <div id="paper-workbook-table" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google SRE Workbook · Chapter 5 Alerting on SLOs · Table 5-8 (2026-10-17 확인)" citeKey={1} href="https://sre.google/workbook/alerting-on-slos/">
              <q>We recommend 2% budget consumption in one hour and 5% budget consumption in six hours as reasonable starting numbers for paging, and 10% budget consumption in three days as a good baseline for ticket alerts.</q> Table 5-8은 이 세 줄을 긴 창 1h·6h·3d, 짧은 창 5m·30m·6h, burn rate 14.4·6·1로 적는다. 같은 장에는 짧은 창을 긴 창의 1/12로 두라는 지침과 "a constant 0.1% error rate uses exactly all of the error budget: a burn rate of 1"이라는 문장도 있다.
            </CitationBlock>
          </div>
        </section>

        <section id="names" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. SLI와 SLO로 오류 예산과 소진율을 구한다</h2>
          <ShortExplainer spec={SRE_NAMES} />
          <div className={prose}>
            <p>
              앞 두 절의 숫자에 표준 이름을 붙여 보자. 서비스 수준의 한 측면을 신중하게 정의해 잰 양이 SLI(service level indicator)이고, 이 글에서는 "checkout Service를 지난 요청 가운데 5xx가 아닌 비율"을 가리킨다. SLI가 지켜야 할 목표값은 SLO(service level objective)로, 여기서는 30일 99.9%다.
            </p>
            <p>
              SLO를 어겼을 때의 결과(환불·위약금)까지 적은 계약은 SLA(service level agreement)인데, 운영팀이 매일 보는 숫자는 SLA가 아니라 SLO다. 1 − SLO만큼 허용하는 실패의 총량은 error budget, 어떤 창의 실패율을 1 − SLO로 나눈 배수는 burn rate다. 길고 짧은 창 둘이 모두 임계값을 넘을 때만 울리는 경보를 multiwindow multi-burn-rate alert라 한다.
            </p>
            <p>
              SRE 책은 사용자 대면 시스템에서 네 가지만 잴 수 있다면 지연(latency), 트래픽(traffic), 오류(errors), 포화(saturation)를 재라며 이를 four golden signals라 부른다. SLI를 고를 때는 보통 지연과 오류를 보고, 포화는 원인 층의 신호인 셈이다. 손으로 반복하는 운영 작업인 toil은 10절에서, 사고 뒤에 쓰는 보고서인 postmortem은 11절에서 다룬다.
            </p>
            </div>
          <MeasurePointViz />
          <div className={prose}>
            <p>
              이름이 붙었으니 다시 Kubernetes로 돌아가자. SLI는 어디서 재야 할까? Pod 안의 앱 지표는 Pod가 죽으면 같이 사라지고, Pod가 Service에서 빠진 동안의 실패는 아예 세지 못한다. 그래서 Ingress·Gateway나 Service 앞단처럼 사용자에게 가장 가까운 지점에서 잰다. Pod가 Service 뒤에 붙었다 빠지는 경로는 <a href="/cs/cloud/kubernetes-network-packet-path#overview">Kubernetes 패킷 경로</a>에서 따라갈 수 있다.
            </p>
          </div>
          <div id="paper-sre-sli" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google SRE Book · Chapter 4 Service Level Objectives (2026-10-17 확인)" citeKey={2} href="https://sre.google/sre-book/service-level-objectives/">
              <q>An SLI is a service level indicator—a carefully defined quantitative measure of some aspect of the level of service that is provided.</q> 같은 장은 SLO를 "a target value or range of values for a service level that is measured by an SLI"로, SLA를 "an explicit or implicit contract with your users that includes consequences of meeting (or missing) the SLOs"로 정의한다. 예시 SLO 문장은 "99% of Get RPC calls will complete in less than 100 ms."다.
            </CitationBlock>
          </div>
        </section>

        <section id="multiwindow" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. 긴 구간에서는 누적 소진량을, 짧은 구간에서는 계속 소진 중인지 확인한다</h2>
          <BurnRateWindowViz />
          <div className={prose}>
            <p>
              1시간 창 하나로만 경보를 걸면 두 가지가 어긋난다. 먼저 15% 오류가 시작된 뒤 1시간 평균이 1.44%를 넘기까지 15% × t ÷ 60 ≥ 1.44%, 곧 약 5.8분이 걸리는데 이 정도는 받아들일 만하다. 문제는 오류가 멎은 뒤에도 사건이 1시간 창 밖으로 완전히 밀려날 때까지 평균이 임계값 위에 머문다는 점이다. 10분짜리 사건이면 끝난 뒤 약 55분을 더 울려, 당직자는 복구된 서비스를 두고 한 시간 가까이 경보를 끄지 못한다.
            </p>
            <p>
              Workbook의 해법은 창을 하나 더 두는 것이다. 긴 창(1시간)은 "충분히 큰 소진인가"를, 그 1/12인 짧은 창(5분)은 "지금도 진행 중인가"를 맡는다. 둘 다 임계값을 넘을 때만 울리니 시작은 긴 창이 넘는 순간, 해제는 짧은 창이 내려오는 순간이며, 위 그림에서 두 순간을 분 단위로 볼 수 있다.
            </p>
          </div>
          <div className={prose}>
            <p>아래 의사코드는 경보 규칙 하나가 1분마다 평가되는 순서다. 줄마다 장애 시작 6분 뒤(16분 시점)의 값을 적었다.</p>
          </div>
          <AlgorithmBlock
            title="multiwindow burn-rate 경보 한 줄의 평가 순서"
            input={["slo = 0.999, period = 30일", "long = 1h, short = 5m, burn = 14.4 (Table 5-8 첫 줄)", "errors(w), requests(w): 지난 w 동안의 실패 수와 요청 수"]}
            steps={[
              { code: "threshold = burn × (1 − slo)", note: "14.4 × 0.001 = 0.0144. 창과 무관하게 같은 값이다." },
              { code: "ratio_long = errors(long) / requests(long)", note: "16분 시점에 지난 1시간의 실패는 15% × 6분 = 54,000개, 요청은 3,600,000개라 1.5%가 된다." },
              { code: "ratio_short = errors(short) / requests(short)", note: "지난 5분은 모두 장애 중이라 15%다. 11분 시점에도 이미 3%로 임계값 위였다." },
              { code: "if ratio_long > threshold and ratio_short > threshold: fire(page)", note: "1.5% > 1.44%이고 15% > 1.44%라 처음으로 둘 다 참이 되어 Page가 울린다. 11분에는 긴 창이 0.25%라 울리지 않았다." },
              { code: "elif firing and ratio_short <= threshold: resolve()", note: "오류가 20분에 멎으면 25분에 짧은 창이 0%가 되어 해제된다. 긴 창은 여전히 2.5%지만 AND 조건이 깨지기 때문이다." },
            ]}
            repeatUntil="1분마다 다시 평가한다. 6시간/30분 줄(burn 6)과 3일/6시간 줄(burn 1)도 같은 순서로 따로 평가하되, 큰 줄이 울리면 작은 줄은 억제한다."
            output="16분에 Page 시작, 25분에 해제. 긴 창 하나만 썼다면 75분까지 울렸을 것이다. Workbook의 예시 PromQL은 job:slo_errors_per_request:ratio_rate1h > (14.4*0.001) and ratio_rate5m > (14.4*0.001)이다."
          />
        </section>

        <section id="symptom-cause" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 사용자 증상으로 담당자를 호출하고 원인 지표로 문제를 좁힌다</h2>
          <ShortExplainer spec={SRE_SYMPTOM} />
          <div className={prose}>
            <p>
              SRE 책은 monitoring이 답해야 할 질문을 무엇이 고장 났는가(증상)와 왜 고장 났는가(원인)로 나눈다. 앞 절까지의 경보는 모두 증상, 곧 사용자가 보는 실패율에 걸려 있었다. 원인 층의 지표에 경보를 걸면 왜 안 될까? 공개 장애 보고서 세 건을 보면 같은 증상 뒤에 운영자가 예상하지 못한 원인이 숨어 있었다.
            </p>
            <p>
              loveholidays의 GKE cluster에서는 배포가 멈추고 새 Pod 절반이 Pending에 머물렀다. Pod의 Event에는 "0/256 nodes are available: 1 node(s) were unschedulable, 173 Insufficient memory, 214 node(s) didn't match node selector, 87 Insufficient cpu"라고 찍혔다.
            </p>
            </div>
          <IpRangeViz />
          <div className={prose}>
            <p>
              증상만 보면 자원 부족이라 Cluster Autoscaler가 노드를 더 만들어야 했지만, 원인은 Pod용 IP 범위 /16(65,536개)을 노드당 /24(256개)씩 미리 떼어 주는 규칙에 있었다. 상한은 65,536 ÷ 256 = 256노드였고, 팀은 노드당 Pod 110개 기준으로 65,536 ÷ 110 ≈ 595노드를 기대했다. 자원 지표를 아무리 들여다봐도 IP 상한은 나오지 않는다.
            </p>
            <p>
              kubernetes/kubernetes#67577(2018-08-20 개설, 2020-11-01 종료)에서는 CPU 사용량이 limit보다 훨씬 낮은 컨테이너가 throttle되어 지연이 튀었고, limit을 40m에서 100m·200m으로 올려도 같았다. 원인은 커널 CFS bandwidth 코드의 결함으로, 수정 커밋 de53fd7ae가 들어간 커널에서 사라진 문제다. CPU 사용률 경보는 조용했고 지연 SLI만 증상을 보였다.
            </p>
            <p>
              limit이 CFS quota로 바뀌는 과정은{" "} <a href="/cs/cloud/kubernetes-requests-limits-allocatable-qos#overview">requests와 limits</a>와 <a href="/cs/cloud/linux-containers-cgroup-namespace#overview">cgroup과 namespace</a>에서 볼 수 있다.
            </p>
            <p>
              Reddit의 2023년 3월 14일 장애에서 API server 로그는 쓰기 요청의 타임아웃을 보였다. 원인은 그 쓰기 자체가 아니라 모든 리소스를 검사하던 OPA admission webhook 호출의 타임아웃이었고, 그 webhook을 지우자 타임아웃은 곧바로 사라졌지만 cluster는 회복되지 않았다. 진짜 원인은 더 아래, 9절의 label에 있었던 것이다.
            </p>
            <p>
              다만 사후 보고서는 label 제거가 webhook 타임아웃으로 이어진 경로를 따로 적지 않았다. 적힌 것은 시각뿐인데, API server 로그가 폭증하기 약 5초 전에 OPA 로그가 끊겼고 폭증 2초 전부터 calico-node가 모든 노드의 경로를 잃기 시작했다. 증상에서 원인까지 두 층을 내려간 사례다.
            </p>
            <p>
              webhook 하나가 API 쓰기를 통째로 막을 수 있는 이유는 Kubernetes v1.37.1의 타입 정의에 있다. failurePolicy는 Ignore와 Fail 두 값 중 하나이고 비워 두면 Fail이며, timeoutSeconds는 기본 10초, 최대 30초다. Fail 정책의 webhook이 응답하지 않으면 모든 쓰기가 최대 30초씩 기다리다 거부되니, 증상은 "API server가 느리다"여도 원인은 webhook 하나다.
            </p>
          </div>
          {code("webhook-failure-policy", "FailurePolicy 두 값")}
          {code("webhook-defaults", "failurePolicy 기본값 Fail")}
          {code("webhook-timeout", "timeoutSeconds 기본 10초")}
          <div className={prose}>
            <p>
              golden signal 넷을 Kubernetes 운영에 놓아 보자. 지연과 오류는 Service·Ingress 앞에서 잰 SLI라 Page의 재료가 되고, 트래픽은 그 SLI의 분모이자 burn rate 창을 요청 수로 세는 근거다.
            </p>
            <p>
              포화는 노드의 CPU throttling(cgroup cpu.stat의 nr_throttled), 메모리 PSI, CoreDNS의 QPS 대비 메모리처럼 원인 층의 신호라서 대시보드와 Ticket으로 보낸다. 책은 성공한 요청과 실패한 요청의 지연을 분리하라고도 적는데, DB 연결이 끊겨 즉시 500을 돌려주면 평균 지연이 오히려 좋아 보이기 때문이다.
            </p>
          </div>
          <div id="paper-golden-signals" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google SRE Book · Chapter 6 Monitoring Distributed Systems (2026-10-17 확인)" citeKey={3} href="https://sre.google/sre-book/monitoring-distributed-systems/">
              <q>The four golden signals of monitoring are latency, traffic, errors, and saturation.</q> 같은 장은 monitoring이 답할 두 질문을 "what's broken, and why?"로 적는다. 또 "It's important to distinguish between the latency of successful requests and the latency of failed requests."라며 빠른 500이 평균 지연을 왜곡한다고 설명한다.
            </CitationBlock>
          </div>
        </section>

        <section id="budget-policy" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 오류 예산을 다 쓰면 배포를 멈추고 복원력을 높인다</h2>
          <BudgetLedgerViz />
          <div className={prose}>
            <p>
              error budget은 경보의 분모에 그치지 않고 변경의 허가증 노릇도 한다. SRE 책은 분기 SLO 99.999%인 서비스에서 어떤 문제가 예상 요청의 0.0002%를 실패시키면 그 분기 budget의 20%를 쓴 것이라고 계산한다. 그리고 budget이 남아 있는 한 새 release를 내보내다가, 소진되면 release를 멈춰 테스트와 복원력에 투자한다고 적는다. 제품팀과 SRE가 협상 대신 숫자로 결정하게 만드는 장치다.
            </p>
            <p>
              3절의 서비스에 적용해 보자. 월초에 budget 259만 개가 있고, (가정) 이 팀은 남은 budget이 20% 아래로 내려가면 새 기능 배포를 멈추기로 미리 정해 두었다. 10분짜리 장애가 3.47%를 쓰고 배포 중 잘못된 rollout이 5%를 더 썼다면 남은 budget은 91.5%라, 문턱 20%보다 한참 위이니 아직 배포할 수 있다.
            </p>
            <p>
              그런데 셋째 주에 큰 장애로 80%를 더 썼다면 남은 budget은 11.5%로 문턱 20% 아래가 된다. 이것으로 월말까지 버텨야 하므로 새 기능 배포를 멈추고, 그 달 남은 변경은 복원력을 높이는 것(PDB 추가, probe 수정, limit 조정)으로 제한한다.
            </p>
            <p>
              이 규칙이 작동하려면 budget을 세는 monitoring이 cluster 밖에 있어야 한다. Zalando의 보고서가 적은 기여 요인이 바로 이것으로, cluster 안의 monitoring이 cluster DNS에 의존해 함께 멈춘 탓에 사람이 알아채기까지 시간이 걸렸고, 후속 조치도 cluster 밖에서의 경보와 호출 실패 시 직접 escalation이었다. SLI를 재는 지점을 사용자 가까이 두라는 5절의 규칙과 같은 이유다.
            </p>
            </div>
          <DnsOutageViz />
          <div className={prose}>
            <p>
              같은 보고서의 다른 기여 요인은 Kubernetes 기본 DNS 설정이었다. Pod의 resolv.conf는 ndots:5라서 점이 5개 미만인 외부 이름을 조회할 때마다 search 도메인을 먼저 붙여 보는데, Node.js가 결과를 캐시하지 않으니 외부 이름 하나에 DNS 질의 10번이 나갔다.
            </p>
            <p>
              질의가 늘자 CoreDNS 메모리가 limit 100Mi를 넘어 OOMKill됐고, limit을 2000Mi로 올린 뒤에야 회복됐다. ndots와 search의 동작은{" "} <a href="/cs/cloud/linux-network-interface-route-netfilter-dns#overview">인터페이스·라우팅·netfilter·DNS</a>에, limit과 OOMKill은 <a href="/cs/cloud/linux-memory-page-cache-oom#overview">메모리와 OOM</a>에서 다룬다.
            </p>
          </div>
          <div id="paper-zalando-dns" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Zalando · Postmortem: Total DNS outage in Kubernetes cluster (2019-01-07, 2026-10-17 확인)" citeKey={4} href="https://github.com/zalando-incubator/kubernetes-on-aws/blob/dev/docs/postmortems/jan-2019-dns-outage.md">
              <q>This results in 10 DNS queries for every single DNS lookup of an cluster-external name by the application.</q> 같은 보고서는 CoreDNS Pod들이 "getting OOM Killed at the same time" 뒤 회복하지 못해 "total DNS outage"가 됐다고 적는다. 당직자가 memory requests/limits를 100Mi에서 2000Mi로 올린 뒤에야 회복했고, 고객 오류는 "for over 1 hour" 이어졌다.
            </CitationBlock>
          </div>
        </section>

        <section id="upgrade-skew" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. 업그레이드는 API 서버부터 한 단계씩 하고 kubelet은 최대 세 단계 뒤처질 수 있다</h2>
          <VersionSkewViz />
          <div className={prose}>
            <p>
              budget이 허락하는 변경 가운데 가장 큰 것은 cluster 업그레이드다. Kubernetes는 구성 요소 사이에 허용하는 버전 차이를 version skew policy로 정해 두었다. HA cluster의 kube-apiserver들은 서로 minor 1단계 안에 있어야 하고, kubelet과 kube-proxy는 kube-apiserver보다 새로울 수 없지만 minor 3단계까지는 오래돼도 된다.
            </p>
            <p>
              kube-controller-manager·kube-scheduler에는 1단계까지 오래된 것이, kubectl에는 위아래 1단계 차이가 허용된다.
            </p>
            <p>
              이 규칙에서 순서가 나온다. kube-apiserver를 한 minor 먼저 올리고, controller-manager와 scheduler, 노드를 drain한 뒤의 kubelet, 마지막으로 kube-proxy 차례다. 문서는 kubelet의 minor 업그레이드를 제자리에서 하는 것은 지원하지 않는다고 적는다.
            </p>
            <p>
              업그레이드 전 확인 항목에는 "등록된 admission webhook이 새 API server가 보낼 데이터를 처리할 수 있는지"를 넣는다. kubelet이 3단계 뒤처진 노드가 있다면 control plane보다 그 노드를 먼저 올려야 한다.
            </p>
            <p>
              kubeadm은 이 정책을 상수 세 개와 검사 함수 하나로 집행한다. v1.37.1의 cmd/kubeadm/app/phases/upgrade/policy.go 30~37행은 control plane 업그레이드·다운그레이드 폭을 1, kubelet 허용 차이를 3으로 두고, EnforceVersionPolicies(47행)는 목표 버전이 최소 지원 버전(kubeadm 버전 − 1, constants.go 486행) 아래면 거부한다.
            </p>
            <p>
              정식 릴리스로 minor 2단계를 뛰면 Mandatory 오류가, CI 버전이면 -f로 넘길 수 있는 Skippable 오류가 난다(83~92행). 새 버전 minor가 어떤 kubelet의 minor + 3보다 크면 detectTooOldKubelets(173행)가 그 버전 목록을 오류로 돌려준다.
            </p>
          </div>
          {code("skew-constants", "허용 skew 상수 1·1·3")}
          {code("skew-enforce", "EnforceVersionPolicies 검사")}
          {code("skew-old-kubelets", "너무 오래된 kubelet 탐지")}
          {code("skew-minimum-versions", "kubeadm 버전 − 1 · − 3")}
          <div className={prose}>
            <p>
              규칙을 다 지켜도 업그레이드는 cluster마다 다른 곳에서 터진다. Reddit은 가장 오래되고 큰 cluster를 1.23에서 1.24로 올리다 314분 동안 멈췄다.
            </p>
            </div>
          <SelectorMatchViz />
          <div className={prose}>
            <p>
              Calico route reflector의 nodeSelector와 peerSelector는 label node-role.kubernetes.io/master를 가리키고 있었다. 1.20대에 master라는 이름이 control-plane으로 바뀌었고 1.24는 실행 중인 cluster에서도 master label을 제거했으니 selector에 맞는 노드가 0개가 됐고, route reflector가 사라지자 Pod 간 경로 전파가 멈췄다.
            </p>
            <p>
              control plane을 껐다 켜도, webhook을 지워도 소용이 없자 몇 시간 뒤 백업에서 복원하는 쪽을 택했다. 보고서는 근인을 label이라 적으면서도 진짜 원인은 "Inconsistency", 곧 cluster마다 다른 맞춤 구성이라고 적는다. 이 사례에서 건질 규칙은 셋이다.
            </p>
            <p>
              릴리스 노트의 deprecation과 label 변경은 selector 목록과 대조하고, production과 같은 구성의 사전 cluster에서 먼저 올리며, 되돌리는 절차는 사고 전에 연습해 둔다. 다운그레이드도 policy.go에서 1단계만 허용되는 또 하나의 버전 변경이다. 노드 OS의 자동 업데이트가 두 번째 변경 경로가 되는 사례는 <a href="/cs/cloud/linux-systemd-boot-change-incidents#overview">systemd와 변경 사고</a>에서 다룬다.
            </p>
          </div>
          <div id="paper-version-skew" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Kubernetes docs · Version Skew Policy (website main, 2026-10-17 확인)" citeKey={5} href="https://kubernetes.io/releases/version-skew-policy/">
              <q>kubelet may be up to three minor versions older than kube-apiserver</q> 같은 문서는 kube-apiserver 인스턴스끼리 "within one minor version", kubectl은 "within one minor version (older or newer)"이라 적는다. 업그레이드 순서는 kube-apiserver → kube-controller-manager·kube-scheduler·cloud-controller-manager → kubelet(drain 뒤) → kube-proxy이고, "In-place minor version kubelet upgrades are not supported."라는 문장도 있다.
            </CitationBlock>
          </div>
          <div id="paper-reddit-piday" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Reddit Engineering · You Broke Reddit: The Pi-Day Outage (장애 2023-03-14, Wayback 사본으로 2026-10-17 확인)" citeKey={6} href="https://www.reddit.com/r/RedditEng/comments/11xx5o0/you_broke_reddit_the_piday_outage/">
              <q>In the 1.20 series, Kubernetes changed its terminology from "master" to "control-plane." And in 1.24, they removed references to "master," even from running clusters.</q> 같은 글은 중단을 "the 314-minute outage"로, 백업 복원을 "Restoring from a backup is scary, and we hate it."로, 시스템적 원인을 "Inconsistency"로 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="toil" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 반복하는 수동 복구를 컨트롤러에 맡기는 이유</h2>
          <ToilLoopViz />
          <div className={prose}>
            <p>
              SRE 책은 운영 작업 가운데 toil을 여섯 특성으로 가려낸다. 손으로 하는 일(manual), 반복되는 일(repetitive), 자동화할 수 있는 일(automatable), 사건에 끌려 다니는 일(tactical), 끝나도 서비스가 나아지지 않는 일(no enduring value), 서비스가 커지는 만큼 늘어나는 일(O(n) with service growth)이 그것이다.
            </p>
            <p>
              Google SRE 조직은 각 SRE 시간의 50% 미만을 toil에 쓰겠다는 목표를 내걸었다.
            </p>
            <p>
              (가정) Kubernetes 운영에서라면 toil은 이런 모양이다. 메모리가 새는 Pod를 매일 아침 kubectl rollout restart로 재시작하거나, 노드 커널 패치 때마다 노드 수십 대를 손으로 drain하고 uncordon하거나, 부하가 늘 때마다 CoreDNS limit을 손으로 올리는 일이다. 셋 다 반복되고 자동화할 수 있는데도 cluster가 커질수록 늘어난다.
            </p>
            <p>
              Kubernetes의 답은 그 자동화를 controller에 맡기는 것이다. 메모리 누수는 limit과 OOMKill 뒤 재시작으로, 노드 패치는 PDB를 지키며 drain하는 도구로, CoreDNS 크기는 autoscaler로 옮긴다. controller가 목표 상태를 복구하는 원리는 <a href="/cs/cloud/kubernetes-controllers-reconcile-deployment-job#overview">controller와 reconcile</a>에서 설명한다.
            </p>
            <p>
              toil을 가려내는 눈은 monitoring의 구멍도 찾아낸다. NRE Labs의 2018년 12월 장애에서 운영자는 kubectl get pods -n kube-system의 STATUS가 모두 Running인 것만 확인하고 넘어갔는데, RESTARTS 열에는 etcd와 kube-apiserver가 183번, kube-controller-manager가 91번 재시작한 기록이 남아 있었다.
            </p>
            <p>
              kubeadm이 만든 etcd static Pod의 liveness probe(etcdctl get foo, failureThreshold 8, timeoutSeconds 15)가 실패를 보고하는 바람에 kubelet이 건강한 etcd를 약 2분마다 죽이고 있었고, probe를 떼자 멎었다. 글쓴이의 표현으로는 "Etcd wasn't actually unhealthy, the kubelet just thought it was."다.
            </p>
            <p>
              kubelet을 손으로 재시작하는 toil이 반복되는 동안에도 RESTARTS라는 증거는 계속 쌓였다. probe 종류별 결과와 재시작 수 읽기는 <a href="/cs/cloud/kubernetes-pod-states-crashloop-probes-events#overview">Pod 상태와 probe</a>에서 볼 수 있다.
            </p>
            <p>
              Blue Matador의 2019년 6월 노드 OOM도 같은 모양이다. 이틀 연속 production 노드에 SystemOOM이 났고 원인은 requests·limits가 없던 fluentd 로그 수집 DaemonSet이었는데, 그 Pod가 다른 namespace에 있어 기본 namespace의 kubectl get pods에는 재시작이 보이지 않았던 탓에 운영자가 처음에 놓쳤다.
            </p>
            <p>
              조치는 requests 128Mi/100m, limits 1024Mi/250m 설정과 LimitRange·ResourceQuota였다. 노드 전체 OOM에서 limit 없는 BestEffort Pod가 먼저 희생되는 순서는 <a href="/cs/cloud/linux-memory-page-cache-oom#kubernetes-qos">메모리와 OOM</a> 11절에서 다룬다.
            </p>
          </div>
          <div id="paper-sre-toil" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google SRE Book · Chapter 5 Eliminating Toil (2026-10-17 확인)" citeKey={7} href="https://sre.google/sre-book/eliminating-toil/">
              <q>Our SRE organization has an advertised goal of keeping operational work (i.e., toil) below 50% of each SRE's time.</q> 같은 장은 toil을 "manual, repetitive, automatable, tactical, devoid of enduring value, and that scales linearly as a service grows"로 정의하고, 스크립트를 손으로 실행하는 시간도 toil이라고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="postmortem" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 어떤 장애를 회고할지 미리 정하고 시스템 개선에 집중한다</h2>
          <PostmortemRecordViz />
          <div className={prose}>
            <p>
              이 글이 인용한 여섯 사고에는 공통점이 하나 있다. 모두 공개된 postmortem이 있고, 그 문서는 "누가 잘못했나" 대신 "어떤 조건이 겹쳤나"를 적는다. SRE 책은 postmortem을 blameless로 쓰는 것을 SRE 문화의 신조로 두고, 사고 당시 모두가 자기가 가진 정보로 옳은 일을 했다고 가정한 채 기여 원인을 찾으라고 한다. 잘못을 지목하는 문화에서는 사람들이 문제를 드러내지 않기 때문이다.
            </p>
            <p>
              언제 쓸지도 사고 전에 정해 둔다. 책이 드는 공통 기준은 일정 기준 이상의 사용자 가시 중단·저하, 종류를 가리지 않는 데이터 손실, 당직자의 개입(rollback·트래픽 우회), 기준 이상의 해결 시간, 그리고 monitoring 실패다.
            </p>
            <p>
              마지막 항목은 사고를 시스템이 아니라 사람이 발견했다는 뜻이며, NRE Labs의 RESTARTS 183, Blue Matador의 다른 namespace, Zalando의 cluster 안 monitoring이 모두 여기에 든다.
            </p>
            <p>
              좋은 postmortem은 근인과 시스템적 원인을 구분한다. Reddit은 근인을 label 제거로 적고 진짜 원인은 cluster마다 다른 구성이라 적은 뒤, 구성의 표준화·코드화, pre-production cluster 확충, cluster 수명주기 도구를 조치로 잡았다. Zalando는 limit 100Mi를 근인으로 적고 노드별 DNS 캐시, cluster 밖 경보, VPA를 조치로 잡았다.
            </p>
            <p>
              둘 다 "다음에는 더 조심하자"가 아니라 사람이 조심하지 않아도 되는 구조를 적은 것이다.
            </p>
            <p>
              (가정) 3절의 서비스에서 10분짜리 15% 장애가 났다면 postmortem에는 영향(budget 3.47% 소비, 실패 요청 90,000개)과 탐지(16분 시점 Page, 곧 장애 시작 6분 뒤에 사람이 아니라 경보가 발견)를 적고, 근인과 기여 원인, 재발 방지 항목마다 담당자와 기한을 적는다. 영향 칸의 숫자가 3절과 4절의 계산 그대로이니 postmortem과 경보 설계가 같은 단위를 쓰는 셈이다.
            </p>
          </div>
          <div id="paper-sre-postmortem" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google SRE Book · Chapter 15 Postmortem Culture: Learning from Failure (2026-10-17 확인)" citeKey={8} href="https://sre.google/sre-book/postmortem-culture/">
              <q>A blamelessly written postmortem assumes that everyone involved in an incident had good intentions and did the right thing with the information they had.</q> 같은 장은 공통 트리거로 "User-visible downtime or degradation beyond a certain threshold", "Data loss of any kind", "On-call engineer intervention", "A resolution time above some threshold", "A monitoring failure"를 들고 기준을 사고 전에 정하라고 적는다.
            </CitationBlock>
          </div>
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">12. 경보는 사용자 영향에, 배포는 남은 오류 예산에 맞추는 운영 방안</h2>
          <ShortExplainer spec={SRE_DECISION} />
          <div className="not-prose grid gap-3 md:grid-cols-2">
            {[
              ["상태", "제안 단계 · 대상 환경에서 아직 측정하지 않음"],
              ["소유권", "Gateway가 SLI를 기록하고 Alertmanager가 알림 상태를 소유한다"],
              ["최소 구성", "외부 synthetic check + Gateway 오류율·지연 + Pod·Node 원인 지표"],
              ["가설", "multiwindow 경보가 단일 1시간 창보다 탐지 지연과 해제 지연을 함께 줄인다"],
              ["검증", "고정 요청률에서 3·10·60분 장애를 주고 MTTD·오탐·해제 시간을 비교한다"],
              ["되돌리기", "새 규칙을 mute하고 기존 경보를 다시 활성화하되 시계열과 incident ID는 보존한다"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border p-4">
                <strong className="text-sm text-primary">{label}</strong>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
              </div>
            ))}
          </div>
          <div className={prose}>
            <p>
              경보부터 정리하자. Page는 Service·Ingress 앞에서 잰 오류율·지연 SLI의 burn rate에 거는 것이 첫 원칙이다. 30일 99.9%라면 1시간/5분 창의 14.4배와 6시간/30분 창의 6배를 Page로, 3일/6시간 창의 1배를 Ticket으로 둔다. Pod 재시작 수, 노드 CPU throttling, CoreDNS 메모리 같은 원인 지표를 둘 곳은 대시보드와 Ticket이지 Page가 아니다.
            </p>
            <p>
              그 monitoring은 cluster 밖에서 돌린다. 변경은 budget이 허가하므로, 남은 budget이 미리 정한 문턱 아래로 내려가면 기능 배포를 멈추고 복원력 변경만 한다. 업그레이드는 API server → controller-manager·scheduler → (drain 뒤) kubelet → kube-proxy 순으로 minor 한 단계씩, kubelet 3단계·apiserver 1단계·kubectl ±1단계 규칙 안에서 진행한다.
            </p>
            <p>
              올리기 전에는 릴리스 노트의 label·API 제거를 selector와 webhook 설정에 대조하고, production과 같은 구성의 cluster에서 먼저 올린 뒤 되돌리는 절차까지 연습해 둔다.
            </p>
            <p>
              사고 뒤에는 기준에 맞으면 반드시 postmortem을 쓴다. 영향은 budget 단위로 적고, 근인 아래의 시스템적 원인과 사람이 조심하지 않아도 되는 조치까지 남긴다. 반복되는 손 작업이 보인다면? toil로 이름 붙여 controller나 도구로 옮기면 된다.
            </p>
            <p>
              이 글의 수치는 가정한 서비스에 Workbook의 식을 손으로 적용한 값이지 실제 monitoring을 돌려 잰 것이 아니다. 여섯 장애의 숫자는 각 보고서가 적은 그대로이며, 회사별 빈도나 일반성은 주장하지 않는다.
            </p>
            <p>
              CKA 범위에서 이 글이 닿는 영역은 Troubleshooting(30%)과 Cluster Architecture·Installation(25%)의 cluster lifecycle 항목이고, 전체 비중은{" "} <a href="/cs/cloud/kubernetes-concept-map#overview">Kubernetes 개념 지도</a>에서 볼 수 있다.
            </p>
            <p>
              이 결정은 대상 환경에서 burn-rate 규칙의 오탐이 단일 창보다 많거나, 외부 관측 지점이 실제 사용자 경로를 대표하지 못하거나, 운영자가 두 창의 증거로 원인을 추적할 수 없을 때 뒤집는다. 그때는 임계값·창·SLI 측정 위치를 각각 분리해 다시 실험한다.
            </p>
          </div>
          <KubernetesMapReturn current="operations" />
          <ContentBoundary article="kubernetes-sre-slo-burn-rate-upgrades" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">13. 같은 서비스로 다음 숫자를 예상해 보자</h2>
          <ShortExplainer spec={SRE_REVIEW} />
          <div className={prose}>
            <p>
              SLO를 99.95%로 올리면 3절의 budget은 몇 분, 몇 개 요청이 될까? 같은 10분짜리 15% 장애는 그 budget의 몇 %를 쓸까? (답: 3절) SLO가 99%인 서비스라면 1시간 창 Page 임계값은 실패율 몇 %이고, Table 5-8의 burn rate 14.4는 왜 바뀌지 않을까? (답: 4절)
            </p>
            <p>
              장애가 10분이 아니라 3분 만에 끝났다면 6절의 경보는 울렸을까? 1시간 창 평균의 최댓값으로 설명해 보자. (답: 6절)
            </p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={kubernetesSreTrees}
        projectMetas={{
          kubernetes: { id: "kubernetes", label: "Kubernetes v1.37.1 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
        }}
      />
    </>
  );
}
