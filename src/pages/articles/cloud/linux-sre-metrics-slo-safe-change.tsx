import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import SymptomCauseViz from "./linux-sre-metrics-slo-safe-change/viz/SymptomCauseViz";
import StagedRolloutViz from "./linux-sre-metrics-slo-safe-change/viz/StagedRolloutViz";
import DownloadCutoffViz from "./linux-sre-metrics-slo-safe-change/viz/DownloadCutoffViz";
import DriftTableViz from "./linux-sre-metrics-slo-safe-change/viz/DriftTableViz";
import IncidentHourViz from "./linux-sre-metrics-slo-safe-change/viz/IncidentHourViz";
import RandomWindowViz from "./linux-sre-metrics-slo-safe-change/viz/RandomWindowViz";
import RequestGridViz from "./linux-sre-metrics-slo-safe-change/viz/RequestGridViz";
import ThreeLoopsViz from "./linux-sre-metrics-slo-safe-change/viz/ThreeLoopsViz";
import TwoPathsViz from "./linux-sre-metrics-slo-safe-change/viz/TwoPathsViz";
import { SRE_BUDGET_SPEC, SRE_LIMIT_SPEC, SRE_NAMES_SPEC, SRE_OVERVIEW_SPEC, SRE_REVIEW_SPEC, SRE_SOURCE_SPEC, SRE_TOIL_SPEC } from "./linux-sre-metrics-slo-safe-change/viz/section-leads.shorts";
import { codeRefs } from "./linux-sre-metrics-slo-safe-change/codeRefs";
import { linuxSreTrees } from "./linux-sre-metrics-slo-safe-change/fileTree";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function LinuxSreMetricsSloSafeChangeArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />;
  return (
    <>
      <div className="space-y-16">
        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">1. 수만 대 서버는 왜 같은 06:00 UTC에 한꺼번에 네트워크를 잃었을까?</h2>
          <ShortExplainer spec={SRE_OVERVIEW_SPEC} />
          <div className={prose}>
            <p>
              2023년 3월 8일 06:00 UTC, Datadog의 다섯 지역·세 클라우드에 흩어진 Ubuntu 22.04 노드가 한 시간 안에 차례로 네트워크를 잃었다. 지역끼리는 아무 연결도 없었는데 전체 인스턴스의 60% 이상이 같은 시간대에 끊겼고, 복구에는 하루가 넘게 걸렸다.
            </p>
            <p>
              여러 지역에서 한 시간 안에 같은 systemd 보안 패치를 설치한 이유는 무엇일까? 당시 노드에 설정된 apt-daily-upgrade.timer가 매일 06:00 UTC부터 최대 60분의 무작위 지연을 두고 설치를 시작했기 때문이다.
            </p>
            <p>
              답부터 적으면, 서버를 SRE 관점으로 운영한다는 말에는 세 가지가 담긴다. 첫째, 호출(page)은 사용자가 겪는 증상 지표가 SLO를 깎는 속도에 걸고, CPU·디스크 같은 원인 지표는 "왜"를 찾는 대시보드에 둔다.
            </p>
            <p>
              둘째, 모든 변경은 한 경로로만, 비교 대상(control)을 남기며 단계적으로 넣되 그 경로 밖에서 바뀐 것(drift)을 찾아낸다. 셋째, 반복 수작업(toil)을 각 사람 시간의 50% 아래로 묶고 남는 시간을 그 자동화에 쓴다.
            </p>
            <p>
              Datadog 사건은 둘째 원칙을 거스른 사례였다. 코드·설정·패치는 지역별·클러스터별·노드별로 일주일에서 한 달씩 재우며 넣는 조직이었는데, 노드 안의 타이머라는 두 번째 변경 경로가 그 절차를 우회해 전 지역을 한 시간에 바꿨다.
            </p>
            <p>
              그 경로가 systemd-networkd를 재시작했을 때 Cilium의 라우팅 규칙이 지워진 커널 쪽 사정은{" "}
              <a href="/cs/cloud/linux-systemd-boot-change-incidents#overview">systemd 글</a>에서 끝까지 따라갔다.
            </p>
            <p>
              여기서는 여러 지역의 변경이 한 시간에 몰린 이유와 그 범위를 줄이는 방법을 SRE 원칙에 비춰 본다. SLI·SLO·오류 예산의 정의와 다중 창 소진율 경보 표는{" "}
              <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes SRE 글</a>이 Google SRE 책 원문으로 다룬다.
            </p>
            <p>
              같은 정의를 서버 한 층 아래에서 쓰면 물음은 셋이 된다. 서버 지표 가운데 무엇이 SLI가 되고 무엇이 대시보드에 남는가, OS 변경은 어떻게 넣는가, 서버 운영의 어떤 일이 toil인가.
            </p>
          </div>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">2. 서버 운영에는 관측과 변경, 반복 작업이 함께 따른다</h2>
          <ThreeLoopsViz />
          <div className={prose}>
            <p>
              바깥에서 본 SRE식 서버 운영은 세 고리로 돌아간다. 관측 고리는 지표를 두 묶음으로 나누는데, 사용자가 겪는 것(성공률·지연)을 SLI로 삼아 SLO 목표를 두고 그 목표가 깎이는 속도로 호출한다.
            </p>
            <p>
              서버가 보여 주는 것(사용률·포화·오류)은 호출된 사람이 원인을 좁히는 대시보드가 된다. 어느 지표가 어느 묶음인지는 층마다 다르다.
            </p>
            <p>
              변경 고리는 서버에 들어가는 모든 바뀜(패키지·설정·커널·이미지)을 한 파이프라인으로 모은다. 작은 비율부터 넣고 바뀐 쪽(canary)과 안 바뀐 쪽(control)의 지표를 견줘 다음 단계로 갈지 정한다. 파이프라인 밖에서 바뀐 서버가 없는지, 원하는 상태와 실제 상태를 주기적으로 맞춰 보는 일도 여기에 든다.
            </p>
            <p>
              노동 고리는 사람이 하는 일을 센다. 손으로 반복하고, 자동화할 수 있고, 끝나도 서비스가 나아지지 않으며, 서버 수에 비례해 늘어나는 일이 toil이다. 이것을 측정해 상한을 두고 남는 시간으로 자동화를 만든다.
            </p>
            <p>
              그런데 자동화 자체도 변경이라 변경 고리를 지나야 한다. unattended-upgrades는 패치라는 toil을 없앤 자동화였지만 문(gate) 없이 돌아 사고가 됐다.
            </p>
            <p>
              세 고리는 (가정) 서버 100대 위의 API 하나와 Datadog의 실제 타임라인으로 따라간다. 각 서버 지표가 커널의 어느 파일에서 오는지는{" "}
              <a href="/cs/cloud/linux-observability-proc-psi-perf-ebpf#overview">서버를 관측하는 도구</a>가, 호출 뒤의 첫 60초 진단은{" "}
              <a href="/cs/cloud/linux-server-interview-incident-map#picture">장애 지도</a>가 맡는다.
            </p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">3. 30일 99.9%의 예산 43.2분, 노드 하나의 40분 장애가 쓴 1.4%</h2>
          <ShortExplainer spec={SRE_BUDGET_SPEC} />
          <div className={prose}>
            <p>
              (가정) 서버 100대 위에서 초당 1,000 요청을 받는 API가 있다. SLI는 "성공한 요청 ÷ 전체 요청"이고 SLO는 30일 동안 99.9%라서, 허용되는 실패는 0.1%다.
            </p>
            <p>
              이 비율을 시간으로 바꾸면 30 × 24 × 60 × 0.001 = 43.2분이 된다. 한 달 동안 서비스가 완전히 멈춰도 되는 시간이 43.2분이라는 뜻이며, 이 몫을 오류 예산(error budget)이라고 부른다.
            </p>
          </div>
          <RequestGridViz />
          <div className={prose}>
            <p>
              어느 날 한 노드의 로그 디스크가 가득 차서 그 노드의 앱이 40분 동안 재시작을 반복했다. 100대 중 1대라 요청의 1%가 그 노드로 갔고, 그 요청은 절반쯤 실패했다고 하자.
            </p>
            <p>
              평소 오류율 1%(가정)에 이 장애가 0.5%를 더하니 전체 성공률은 98.5%, 오류율은 1.5%다. 허용 오류율 0.1%의 15배이므로 소진율(burn rate)은 15가 된다. 이 속도가 1시간 이어지면 예산의 15 × 1 ÷ 720 = 2.08%가 사라지는데, 40분이었으니 1.39%다.
            </p>
            <p>
              호출 기준과 견주면 어긋난 곳이 드러난다. Google SRE workbook의 99.9% SLO 권장 표는 1시간과 5분 창이 함께 소진율 14.4를 넘거나, 6시간과 30분 창이 함께 6을 넘으면 호출한다. 15는 장애 중의 속도일 뿐이고 1시간 창의 평균은 장애가 40분째여도 (20분 × 10 + 40분 × 15) ÷ 60 = 13.33이라, 1h/5m 호출은 울리지 않는다.
            </p>
            <p>
              반면 6h/30m 호출은 평소 소진율 10이 이미 6을 넘으므로 장애 전부터 켜져 있다. 장애가 나도 새로 알려 주는 것이 없으니, 이 사례는 평소 오류율과 SLO가 맞지 않아 경보 설계가 어긋난 경우다.
            </p>
            <p>
              반대로 같은 디스크가 94%까지 찼을 뿐 아직 아무 요청도 실패하지 않은 T+5분에는 성공률이 그대로라 디스크 때문에 새로 울리는 호출은 없다. 이 글은 ticket을 확인하고 조치하는 일이 디스크가 가득 차기 전에 끝날 여유가 있다고 전제하므로(가정), 그 시점에는 "4시간 뒤 가득 찬다"는 예측을 담은 ticket이면 된다. 그 여유가 사라져 지금 개입해야만 확실히 닥칠 장애를 막을 수 있다면, 아직 실패가 없어도 선제 호출한다.
            </p>
          </div>
          <figure className="not-prose my-6">
            <svg viewBox="0 0 480 120" className="h-auto w-full" role="img" aria-label="허용 오류율 0.1%와 장애 중 오류율 1.5%의 길이 비교, 그리고 43.2분 예산 가운데 0.6분 소진">
              <text x="0" y="12" fontSize="10" fontWeight="700" className="fill-foreground">소진율 = 장애 중 오류율 ÷ 허용 오류율</text>
              <rect x="0" y="18" width="30" height="12" rx="2" fill="#16a34a" />
              <text x="36" y="28" fontSize="9" className="fill-foreground">허용 0.1%</text>
              <rect x="0" y="34" width="450" height="12" rx="2" fill="#dc2626" />
              <text x="0" y="58" fontSize="9" fill="#dc2626" fontWeight="700">장애 중 1.5% = 허용의 15배 → 소진율 15</text>
              <text x="0" y="80" fontSize="10" fontWeight="700" className="fill-foreground">30일 예산 43.2분 = 2,592,000건</text>
              <rect x="0" y="86" width="480" height="20" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
              <rect x="0" y="86" width="6.7" height="20" rx="1" fill="#dc2626" />
              <text x="12" y="100" fontSize="9" fill="#dc2626" fontWeight="700">40분 × 15 ÷ 43,200분 = 1.39% (0.6분, 36,000건)</text>
              <text x="478" y="100" fontSize="9" textAnchor="end" className="fill-muted-foreground">남은 98.61%</text>
            </svg>
            <figcaption className="mt-2 text-xs text-muted-foreground">위 두 막대의 길이 비가 소진율 15다. 아래 막대는 한 달 예산 전체이며, 빨간 조각은 40분 장애 동안 쓴 1.39%다. 같은 조각이 72개 모이면 막대가 끝난다.</figcaption>
          </figure>
          <CalculationWalkthrough
            title="오류 예산 43.2분과 40분 장애의 소진"
            question="30일 SLO 99.9%인 API에서 한 노드의 40분 장애 동안 예산의 몇 %가 나갈까?"
            scope="초당 1,000 요청, 서버 100대, 장애 노드 1대의 요청 절반 실패로 가정한다. 소진율 정의는 SRE workbook 5장(오류율 ÷ 허용 오류율)을 따른다."
            steps={[
              { label: "허용 오류율", expression: "1 − 0.999", result: "0.1%", reason: "SLO의 나머지가 예산이다." },
              { label: "예산을 시간으로", expression: "30 × 24 × 60 × 0.001", result: "43.2분", reason: "완전 중단으로 환산한 한 달 허용 시간이다. 요청 수로는 2,592,000,000 × 0.001 = 2,592,000건이다." },
              { label: "장애 중 오류율", expression: "1% 노드 × 50% 실패 + 99% × 1% 평소 오류", result: "1.5%", reason: "평소 오류율 1%(가정)가 깔린 위에 장애 노드가 0.5%를 더한다." },
              { label: "소진율", expression: "1.5% ÷ 0.1%", result: "15", reason: "장애 중에는 허용 속도의 15배로 예산을 쓴다. 평소에는 10이다." },
              { label: "1시간 창 평균", expression: "(20 × 10 + 40 × 15) ÷ 60", result: "13.33", reason: "장애 40분째에도 임계 14.4에 못 미쳐 1h/5m 호출은 울리지 않는다. 6h/30m은 평소 10이 6을 넘어 장애 전부터 켜져 있다." },
              { label: "40분 동안 쓴 예산", expression: "15 × (40 ÷ 60) ÷ 720", result: "1.39%", reason: "소진율 × 창 길이 ÷ SLO 기간(720시간). 요청 수로는 40 × 60 × 1,000 × 1.5% = 36,000건 = 2,592,000의 1.39%다." },
            ]}
            conclusion="40분짜리 한 노드 장애 동안 한 달 예산의 1.4%가 나갔다. 그중 장애 노드가 더한 몫(오류율 0.5%, 소진율 5)은 5 × (40 ÷ 60) ÷ 720 ≈ 0.46%이고 나머지는 평소 오류다. 호출을 이 속도(소진율)에 거는 원칙은 평소 속도가 임계보다 낮아야 작동하는데, 이 사례는 그렇지 않다. 아직 실패가 없고 포화 전에 조치할 여유가 있는 디스크 94%는 ticket으로 보낸다."
            caveats={["평소 오류율 1%는 설명을 위해 높게 잡았다. 실제로는 평소 오류율 1%만으로도 소진율 10이라 한 달 예산을 넘으므로, 이런 서비스라면 SLO 자체를 다시 봐야 한다.", "요청 기반 SLI는 트래픽이 적은 새벽에 몇 건의 실패로도 소진율이 튄다. workbook은 저트래픽 서비스에 최소 요청 수 조건이나 합성 트래픽을 권한다."]}
          />
          <div className={prose}>
            <p>
              임계가 의도대로 작동하는 모습은 위 API와 섞지 말고 별도의 예로 보자. (가정) 평소 오류율이 0.05%(소진율 0.5)인 다른 서비스에서 장애 중 전체 오류율이 2.55%(소진율 25.5)가 됐다고 하면, 1시간 창 평균은 장애 t분째에 0.5 + 25 × t ÷ 60이라 약 33분에 14.4를 넘고 그때 1h/5m 호출이 울린다.
            </p>
            <p>
              40분째 평균은 17.17이다. 6시간 창은 장애 전 0.5, 40분 뒤에도 3.28이라 6h/30m은 켜지지 않는다.
            </p>
          </div>
        </section>

        <section id="symptom-cause" data-teach-level="1" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">4. 디스크 94%에는 호출하지 않고 성공률 98.5%에는 호출한다</h2>
          <SymptomCauseViz />
          <div className={prose}>
            <p>
              3절의 장애를 시간순으로 다시 보자. T+5분에 한 노드의 디스크가 94%인데, 사용자는 아무것도 느끼지 못하고 ticket을 받아 포화 전에 조치할 여유도 남아 있다(가정).
            </p>
            <p>
              그 ticket이 제때 처리되지 않았고 여유가 사라진 시점의 선제 호출도 빠졌다고(가정) 하자. T+4시간 5분에 디스크가 100%가 되어 앱이 로그를 못 써 죽기 시작하면 성공률이 98.5%로 떨어진다. 그래도 새 호출은 없다. 1h/5m은 조건에 못 미치고 6h/30m은 처음부터 켜져 있었기 때문이다.
            </p>
            <p>
              제목의 "98.5%에는 호출한다"는 증상을 호출 대상으로 삼는다는 원칙이며, 이 수치의 경보 규칙은 그 원칙을 제대로 실행하지 못한다. 장애를 빨리 알아챌 근거는 따로 있다. 성공률이 99.0%에서 98.5%로, p99 지연이 180 ms에서 2,400 ms로 바뀌고 재시작 수가 12로 는다. 자동으로 사람을 부르는 신호는 아니어서, T+4시간 7분에 on-call이 대시보드를 열어 보았다고(가정) 하면 디스크와 재시작 수가 빨간 것을 보고 디스크 글의 진단으로 간다.
            </p>
            <p>
              Google SRE 책 6장은 이 구분을 "무엇이 고장 났는가(what)와 왜(why)"로 적는다. what이 증상이고 why가 원인이다.
            </p>
            <p>
              호출을 증상에 거는 이유는 둘이다. 원인 지표는 사용자에게 영향이 없어도 움직이므로, 거기 걸면 새벽에 사람을 깨워 놓고 "지켜보기"밖에 할 일이 없는 경보가 쌓이고 경보가 잦아지면 사람은 경보를 건너뛰기 시작한다. 게다가 원인은 여럿이라 다 늘어놓을 수 없지만 증상은 사용자가 겪는 몇 가지로 좁혀진다.
            </p>
            <p>
              같은 장은 사용자 쪽 지표로 지연·트래픽·오류·포화 네 가지, 이른바 golden signal을 꼽는다. 지연은 성공한 요청과 실패한 요청을 나눠 재야 한다. DB 연결이 끊겨 곧바로 돌아온 500은 아주 빨라서, 섞어 재면 평균이 좋아 보이기 때문이다.
            </p>
            <p>
              포화는 "지금 트래픽의 두 배를 받을 수 있는가"라는 물음인데, 서버 쪽 USE의 포화와 이름은 같아도 층이 다르다.
            </p>
            <p>
              층이 다르다는 점이 마지막 열쇠다. 이 서비스 팀에게 "노드 디스크 100%"는 원인이지만, 노드를 제공하는 플랫폼 팀에게는 자기 사용자가 겪는 증상이다. 책은 이를 "한 사람의 증상은 다른 사람의 원인"이라고 적는다.
            </p>
            <p>
              그래서 같은 서버 지표라도 어느 팀의 SLI가 될지는 그 팀의 사용자가 누구인지에서 정해진다.
            </p>
          </div>
          <div id="paper-sre-monitoring" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google · Site Reliability Engineering · Chapter 6 Monitoring Distributed Systems (sre.google, 2026-10-17 확인)" citeKey={1} href="https://sre.google/sre-book/monitoring-distributed-systems/">
              <q>The four golden signals of monitoring are latency, traffic, errors, and saturation.</q> 같은 장은 "what's broken"을 증상으로, "why"를 원인으로 적고, 증상을 잡는 데 원인보다 훨씬 많은 노력을 들이되 원인은 "매우 확실하고 매우 임박한" 것만 신경 쓰라고 권한다. 다층 시스템에서는 한 사람의 증상이 다른 사람의 원인이 된다는 문장도 이 장에 있다. "4시간 뒤 디스크가 찬다"는 말은 이 장에서 포화 예측의 예로 나온다. 장은 문제에 가까워진 포화를 호출 대상에 넣고 거의 다 찬 상태도 임박으로 보지만(각주 25), 4시간이라는 숫자로 ticket과 호출을 가르지는 않는다.
            </CitationBlock>
          </div>
        </section>

        <section id="names" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">5. SLI와 소진율, 카나리 배포와 설정 차이, 반복 작업을 구분한다</h2>
          <ShortExplainer spec={SRE_NAMES_SPEC} />
          <div className={prose}>
            <p>
              앞 절에서 쓴 말에 표준 이름을 붙여 보자. 서비스 수준을 수치로 잰 것이 SLI(service level indicator), 그 SLI의 목표가 SLO(objective), SLO를 어겼을 때의 결과를 적은 계약이 SLA(agreement)다.
            </p>
            <p>
              1 − SLO가 오류 예산이고, 지금 오류율을 허용 오류율로 나눈 배수가 소진율이다. 소진율에 긴 창과 짧은 창을 함께 거는 다중 창 경보는 Kubernetes SRE 글이 표로 다룬다.
            </p>
            <p>
              변경 쪽에서는 먼저 바뀐 일부를 canary, 안 바뀐 나머지를 control이라고 부른다. SRE workbook 16장은 canarying을 "변경의 부분적이고 시간 제한된 배포와 그 평가"로 정의한다.
            </p>
            <p>
              평가가 들어 있다는 점이 중요하다. 일부에만 배포해 놓고 보지 않으면 느린 배포일 뿐 canary가 아니다. 평가를 통과해야 다음 비율로 넓어지는 지점이 문(gate)이고, 단계 사이에 기다리는 시간이 bake다.
            </p>
            <p>
              서버의 "원하는 상태"(어떤 패키지 버전, 어떤 설정 파일)와 "실제 상태"가 어긋난 것은 configuration drift라고 한다. drift는 보통 파이프라인 밖의 변경 경로에서 온다. 누군가 SSH로 고친 설정, 노드 안의 자동 업데이트 타이머, 재부팅 뒤 되살아난 기본값이 그런 예다.
            </p>
            <p>
              구성 관리 도구가 주기적으로 두 상태를 맞춰 보는 일이 drift 감지다.
            </p>
            <p>
              노동 쪽의 이름은 toil이다. SRE 책 5장은 toil을 "운영 서비스에 묶인 일 가운데 손으로 하고, 반복되고, 자동화할 수 있고, 전술적이고, 끝나도 남는 가치가 없고, 서비스가 커지는 만큼 늘어나는 경향이 있는 일"로 정의한다.
            </p>
            <p>
              여섯 특성을 다 갖출 필요는 없으며, 많이 갖출수록 toil에 가깝다. 책은 "스크립트를 손으로 실행하는 시간"도 toil이라고 특히 짚는다.
            </p>
          </div>
          <div id="paper-sre-canary" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google · The Site Reliability Workbook · Chapter 16 Canarying Releases (sre.google, 2026-10-17 확인)" citeKey={2} href="https://sre.google/workbook/canarying-releases/">
              <q>We define canarying as a partial and time-limited deployment of a change in a service and its evaluation.</q> 같은 장은 예시 그림으로 이 점을 보인다. 5% canary가 20% 오류를 내면 전체 오류율은 1%라 예산 소모가 canary 크기에 비례하고, 전체 지표만 보면 canary의 오류가 묻히므로 canary와 control을 나눠 봐야 한다.
            </CitationBlock>
          </div>
        </section>

        <section id="change-path" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">6. Datadog의 두 변경 경로 중 한쪽에는 검증 절차가 없었다</h2>
          <TwoPathsViz />
          <div className={prose}>
            <p>
              Datadog의 사후 분석을 변경 경로라는 눈으로 다시 읽어 보자. 첫째 경로는 조직의 파이프라인이다. 새 코드·보안 패치·설정이 지역별, 클러스터별, 노드별로 들어가고 단계 사이에 일주일에서 한 달을 재운다.
            </p>
            <p>
              보안 패치는 이 경로에서 노드를 통째로 주기적으로 교체하는 방식으로 반영됐다. Ubuntu 22.04로의 이전도 여기를 거쳐 수개월에 걸쳐 진행돼, 사건 당시 fleet의 90% 이상이 22.04였다.
            </p>
            <p>
              둘째 경로는 각 노드 안의 apt-daily-upgrade.timer다. Ubuntu 기본값 그대로였고, 06:00에 최대 60분 무작위 지연으로 unattended-upgrade를 돌려 -security 포켓의 패키지를 설치한다. Datadog는 이 경로에 의존하지 않았지만 끄지도 않았는데, "수년간 아무 문제 없었다"는 것이 그 이유였다.
            </p>
            <p>
              3월 7일 Ubuntu가 systemd CVE 패치(249.11-0ubuntu3.7)를 -security에 올리자, 다음 날 06:00~07:00 UTC에 이 경로가 전 지역에서 동시에 그것을 설치했다.
            </p>
          </div>
          <IncidentHourViz />
          <div className={prose}>
            <p>
              결과는 둘째 경로의 모양 그대로였다. 지역 사이에 아무 결합이 없는데도 모두 같은 한 시간에 바뀌었고, 바뀌지 않은 비교 대상도 남지 않은 셈이다. 06:00에 첫 업그레이드가 돌고 3분 뒤인 06:03에 내부 모니터링이 경보를 올렸으며, 06:31에는 fleet의 상당 부분이 꺼져 사용자 눈에도 보였다.
            </p>
            <p>
              AWS에서는 네트워크를 잃은 인스턴스를 Auto Scaling이 비정상으로 판정해 06:00~07:00 사이 10분마다 8% 이상을 종료·교체했고, 08:00까지 한 지역 인스턴스의 약 60%가 교체됐다.
            </p>
            <p>
              Datadog가 사후에 한 조치도 변경 경로의 말로 읽힌다. 둘째 경로(문제의 보안 업데이트 채널)를 전 지역에서 껐고, 같은 재시작이 다시 와도 라우팅 표를 건드리지 않도록 systemd-networkd 설정을 바꿨으며, 비슷한 "숨은 경로"가 또 없는지 인프라를 감사했다.
            </p>
            <p>
              패치 내용(networkd가 모르는 규칙을 지우는 동작)은 systemd 글의 몫이다. 여기서 가져갈 교훈은 "문 없는 변경 경로는 아무리 작아도 fleet 전체의 상관관계가 된다"는 것이다.
            </p>
          </div>
          <div id="paper-datadog-deep-dive" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Datadog Engineering · 2023-03-08 incident: A deep dive into our incident response · Part 2 platform-level impact (2026-10-17 확인)" citeKey={3} href="https://www.datadoghq.com/blog/engineering/2023-03-08-deep-dive-into-platform-level-impact/">
              <q>This configuration explains why all our hosts ran apt-upgrade between 06:00 and 07:00 UTC every day.</q> 같은 글은 apt-daily.timer(06:00·18:00, 최대 12시간 지연)와 apt-daily-upgrade.timer(06:00, 최대 60분 지연)의 유닛 파일을 인용한다. 22.04 노드가 fleet의 90% 이상이었고, 새 systemd 버전은 18:50 UTC 이후에야 받아져 그 전에 18:00 다운로드를 끝낸 노드는 무사했다고 적는다. AWS 한 지역에서는 06:00~07:00 사이 10분마다 8% 넘는 인스턴스가 종료됐고 08:00까지 약 60%가 교체됐다.
            </CitationBlock>
          </div>
          <div id="paper-datadog-summary" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Datadog · 2023-03-08 Incident: Infrastructure connectivity issue affecting multiple regions (2026-10-17 확인)" citeKey={4} href="https://www.datadoghq.com/blog/2023-03-08-multiregion-infrastructure-connectivity-issue/">
              06:00 UTC에 첫 업데이트가 실행됐고 3분 뒤인 06:03에 내부 경보가 울렸다. 06:31 첫 상태 페이지 갱신, 09:13 웹 접근 복구, 16:44 첫 주요 서비스 정상, 3월 9일 08:58 전 지역 정상 선언. <q>Whenever we push new code, security patches or configuration changes to our platform, we do so region-by-region, cluster-by-cluster, node-by-node.</q> 당시 OS 이미지의 자동 업데이트 시간이 06:00~07:00 UTC로 설정돼 있어, 서로 연결되지 않은 지역들도 같은 시간대에 영향을 받았다고 설명한다.
            </CitationBlock>
          </div>
        </section>

        <section id="staged-rollout" data-teach-level="4" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">7. 1% → 10% → 50%로 배포하며 단계마다 장애 확산을 막는다</h2>
          <StagedRolloutViz />
          <div className={prose}>
            <p>
              같은 패치를 (가정) 1,000대 fleet에 첫째 경로로 넣는다면 어떻게 될까? 1단계는 10대(1%)이고 나머지 990대가 control이다.
            </p>
            <p>
              하루를 재우며 두 묶음의 지표를 견준다. 사용자 쪽에서는 그 노드로 간 요청의 성공률과 p99를, 서버 쪽에서는 재시작 수·PSI·네트워크 drop·커널 로그의 오류를 본다. 차이가 없으면 100대(10%)로, 다시 하루 뒤 500대(50%)로 넓히면 된다.
            </p>
            <p>
              이 패치가 Datadog의 것처럼 노드의 네트워크를 끊는다면, 1단계에서 10대가 끊기고 거기서 멈춘다. 영향은 fleet의 1%, 사용자 쪽 오류율로는 1% × 100% = 1%다.
            </p>
            <p>
              3절의 예산 계산을 대 보면 하루 종일 방치해도 1 ÷ 0.1 = 소진율 10, 예산의 10 × 24 ÷ 720 = 33%다. 크지만 전부는 아니며, 실제로는 문이 몇 분 안에 닫힌다. workbook의 표현으로는 canary의 예산 소모가 canary 크기에 비례한다.
            </p>
            <p>
              위 그림의 3단계처럼 결함이 50%에서야 드러나기도 한다. 특정 인스턴스 타입이나 커널 버전에서만 나는 결함은 표본이 커져야 보인다. 그래서 workbook은 단계마다 보는 지표를 달리하라고 적는다.
            </p>
            <p>
              작은 단계에서는 "가장 확실하게 나쁜 것"(크래시·연결 끊김)을, 큰 단계에서는 분산이 큰 지표(지연 분포·대기열)를 본다. 그리고 전체 평균 대신 canary와 control을 나눠 봐야 한다. 5% canary가 20% 오류를 내도 전체는 1%라 다른 잡음과 구분되지 않기 때문이다.
            </p>
            <p>
              이 방식의 비용은 시간이다. 세 단계에 하루씩 쓰면 패치가 fleet 전체에 닿기까지 사흘이 걸린다. 보안 패치처럼 급한 변경은 단계를 시간 단위로 줄이되 문은 없애지 않는다.
            </p>
            <p>
              Datadog의 첫째 경로가 "일주일에서 한 달"을 재우는 것도 같은 저울질의 결과다. 그 경로를 우회한 둘째 경로는 사흘이 아니라 한 시간 만에 전부를 바꿨다.
            </p>
          </div>
          <AlgorithmBlock
            title="문이 있는 단계적 롤아웃"
            input={["fleet: 1,000대 (가정)", "변경: OS 패키지 한 벌 (systemd 패치 등)", "단계: 1% → 10% → 50% → 100%, 단계마다 bake 1일 (가정)", "지표: 사용자 쪽(성공률·p99), 서버 쪽(재시작·PSI·drop·커널 오류)"]}
            steps={[
              { code: "for stage in [1%, 10%, 50%, 100%]:", note: "비율은 예시다. 급한 보안 패치는 bake를 시간 단위로 줄이되 단계 자체는 유지한다." },
              { code: "  canary = pick(stage) ; control = rest", note: "canary는 여러 지역·인스턴스 타입·커널을 대표하도록 고른다. 한 지역에서만 고르면 지역 특유 결함을 못 본다." },
              { code: "  apply(canary) ; sleep(bake)", note: "적용은 파이프라인이 맡는다. 노드 안의 타이머가 아니라 바깥에서 밀어 넣어야 '언제 누가 바꿨는지'가 남는다." },
              { code: "  if |metric(canary) − metric(control)| > tolerance: rollback(canary); stop", note: "여기가 문이다. 전체 평균이 아니라 두 묶음의 차이를 보며, 3단계에서 20% vs 1%면 500대를 되돌리고 멈춘다." },
              { code: "  record(stage, metrics)", note: "통과한 단계의 지표를 남겨 두면 다음 변경의 tolerance를 정하는 근거가 된다." },
              { code: "drift_check(): for node in fleet: assert actual(node) == desired(node)", note: "롤아웃과 별개로 주기적으로 돈다. 파이프라인 밖에서 바뀐 노드(둘째 경로)를 찾아내는 유일한 방법이다." },
            ]}
            output="변경이 fleet 전체에 닿거나, 어느 단계의 문에서 멈춰 그 단계까지만 영향을 받고 되돌려진다. 어느 쪽이든 '무엇이 언제 어디까지 바뀌었는지'가 기록에 남는다."
            repeatUntil="100% 단계의 bake가 끝나고 drift_check가 0건을 보고할 때까지다."
          />
        </section>

        <section id="config-drift" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">8. 원하는 상태를 적어 두어야 실제와의 차이를 센다</h2>
          <DriftTableViz />
          <div className={prose}>
            <p>
              7절의 drift_check가 성립하려면 "원하는 상태"가 어딘가에 적혀 있어야 한다. 어떤 노드에 어떤 패키지 버전과 어떤 설정 파일이 있어야 하는지를 코드(이미지 정의, Ansible·Puppet 선언, Terraform)로 두고 버전 관리하는 것이 전제다.
            </p>
            <p>
              적혀 있지 않은 상태는 비교할 수 없으며, 비교할 수 없는 drift는 발견되지 않는다.
            </p>
            <p>
              SRE workbook 14장은 설정 변경에도 코드와 같은 규율을 요구한다. 커밋 시점에 의미를 검증해 잘못된 설정을 막고, 전역 일괄 반영을 피해 점진적으로 밀어 넣어 100% 중단 전에 멈출 수 있게 하며, 되돌리기를 임시 수정보다 앞세운다. Kubernetes가 Pod를 한꺼번에 바꾸지 않고 rolling update를 쓰는 이유도 같은 문단에서 설명한다.
            </p>
            <p>
              drift의 흔한 출처는 셋이다. 사람이 SSH로 들어가 고친 설정은 다음 배포 때 덮이거나, 영원히 남아 그 노드만 다르게 만든다.
            </p>
            <p>
              노드 안의 자동화(unattended-upgrades, dnf-automatic, cron)는 파이프라인 모르게 패키지를 바꾼다. 재부팅은 메모리에만 있던 변경(sysctl, ip rule)을 지워 "원하는 상태"가 어디였는지를 되묻는다.
            </p>
            <p>
              Datadog의 둘째 경로가 두 번째 출처였다. Reddit의 2023년 Pi-Day 장애는 클러스터마다 손으로 쌓인 구성 차이("inconsistency")가 업그레이드 때 터진, 첫 번째 출처의 예다.
            </p>
            <p>
              감지한 drift를 다루는 길은 둘로 갈린다. 자동으로 원하는 상태로 되돌리면(수렴) 사람이 급히 고친 것까지 지워지므로, 되돌리기 전에 "왜 달라졌는가"를 적어 두는 쪽이 안전하다. 어느 쪽이든 drift 건수 자체를 지표로 두면 둘째 경로가 열려 있는지를 사고 전에 알 수 있다.
            </p>
            <p>
              Datadog의 노드는 매일 06:00~07:00에 패키지 버전이 조금씩 바뀌고 있었으니, 그 변화를 세는 눈이 있었다면 둘째 경로는 2020년 12월의 systemd 변경 이후 2년 동안 보였을 것이다.
            </p>
          </div>
          <div id="paper-sre-config" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google · The Site Reliability Workbook · Chapter 14 Configuration Design and Best Practices (sre.google, 2026-10-17 확인)" citeKey={5} href="https://sre.google/workbook/configuration-design/">
              <q>When deploying a new configuration, it is important to avoid a global all-at-once push.</q> 점진적으로 밀어 넣어야 100% 중단 전에 문제를 감지하고 멈출 수 있으며, Kubernetes가 rolling update를 쓰는 이유가 이것이라고 적는다. 이어서 되돌리기가 임시 수정보다 사고 시간을 더 빨리 줄인다고 설명한다.
            </CitationBlock>
          </div>
        </section>

        <section id="source" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">9. 원문 세 줄의 06:00과 60분, 배포판이 달라도 같은 창</h2>
          <ShortExplainer spec={SRE_SOURCE_SPEC} />
          <div className={prose}>
            <p>
              Debian apt 저장소의 debian/apt-daily-upgrade.timer는 열한 줄짜리다. OnCalendar=*-*-* 6:00, RandomizedDelaySec=60m, Persistent=true. Datadog 글이 인용한 파일이 이것이며, 이 세 줄이 "모든 노드가 06:00~07:00"을 만든다.
            </p>
            <p>
              무작위 지연은 노드마다 시작 시각을 흩어 놓는다. 그래도 이 사례에서는 여러 지역이 한 시간 안에 같은 변경을 받았다. 노드 묶음마다 OnCalendar를 다르게 두면 시작 시간대를 나눌 수 있다. 단계적으로 배포하려면 먼저 적용한 묶음의 결과를 보고 다음 묶음으로 넘어갈지 결정하는 절차도 필요하다.
            </p>
          </div>
          <RandomWindowViz />
          <DownloadCutoffViz />
          <div className={prose}>
            <p>
              apt-daily.timer(다운로드)는 06:00과 18:00에 최대 12시간 지연이라 사실상 하루 종일 흩어져 돈다. 이 흩어짐이 Datadog에서 피해 범위를 줄였다. 새 systemd는 Google Cloud 저장소에 18:50 UTC에 올라왔는데, 18:00 다운로드를 그 전에 끝낸 노드에는 다음 날 06:00 업그레이드 때 설치할 것이 없었기 때문이다.
            </p>
            <p>
              apt-daily-upgrade.service의 After= 줄에는 systemd-networkd.service가 들어 있다. 업그레이드가 networkd 뒤에 돌고, 그 업그레이드가 systemd 패키지면 networkd를 재시작한다는 순서를 원문에서 볼 수 있다.
            </p>
            <p>
              어떤 패키지를 자동으로 올릴지는 /etc/apt/apt.conf.d/50unattended-upgrades의 Allowed-Origins가 정한다. Ubuntu 기본은 release 포켓과 -security 포켓이고 -updates·-proposed·-backports는 주석으로 꺼져 있다. "보안만"이라는 범위 제한은 변경 횟수를 줄여 주지만, 보안 패치 자체가 데몬 재시작을 동반하는 경우는 걸러 주지 못한다. systemd CVE 패치가 바로 그 경우였다.
            </p>
            <p>
              RHEL·Fedora 계열의 dnf-automatic은 기본이 다르다. dnf-automatic.timer는 같은 06:00 + 60분이지만 automatic.conf의 apply_updates가 no라 내려받기만 하고 설치하지 않는다. upgrade_type은 default(모든 업데이트), reboot는 never다.
            </p>
            <p>
              설치까지 하려면 apply_updates = yes로 바꾸거나 dnf-automatic-install.timer를 켜야 한다. 둘째 경로가 기본으로 열려 있는지(Ubuntu) 닫혀 있는지(RHEL 계열)가 배포판마다 다르다는 사실은 fleet를 섞어 쓰는 조직이 알아 둘 만하다.
            </p>
            <p>
              고치는 길은 셋 중 하나다. 둘째 경로를 끄고(timer disable 또는 unattended-upgrades 제거) 패치를 첫째 경로에만 태울 수 있다.
            </p>
            <p>
              경로를 남기려면 Allowed-Origins를 더 좁히고 노드 묶음마다 OnCalendar를 다르게 두어 자체 단계를 만든다. 최소한으로는 Automatic-Reboot와, 재시작을 동반하는 패키지(systemd·커널·libc)를 Package-Blacklist로 뺀다. 어느 쪽을 택하든 그 결정은 8절의 "원하는 상태"에 적혀 drift_check의 대상이 되어야 한다.
            </p>
          </div>
          {code("apt-upgrade-timer", "apt-daily-upgrade.timer")}
          {code("apt-download-timer", "apt-daily.timer")}
          {code("apt-upgrade-service", "apt-daily-upgrade.service")}
          {code("unattended-origins", "50unattended-upgrades Allowed-Origins")}
          {code("unattended-readme", "unattended-upgrades 기본 동작")}
          {code("dnf-automatic-timer", "dnf-automatic.timer")}
          {code("dnf-automatic-conf", "automatic.conf 기본값")}
          {code("dnf-automatic-doc", "apply_updates 문서")}
        </section>

        <section id="toil" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">10. 반복 작업을 줄이는 자동화에도 패치와 같은 변경 검토가 필요하다</h2>
          <ShortExplainer spec={SRE_TOIL_SPEC} />
          <div className={prose}>
            <p>
              서버 운영에서 toil은 어디에 있을까? 5절의 여섯 특성에 대 보면 금방 보인다. 보안 패치를 서버마다 손으로 적용하는 일, 가득 찬 디스크의 로그를 지우는 일, 메모리가 새는 데몬을 주기적으로 재시작하는 일, 인증서를 갱신하는 일이 그렇다.
            </p>
            <p>
              하나같이 손으로 하고, 반복되고, 자동화할 수 있고, 끝나도 서비스가 나아지지 않으며, 서버 수에 비례해 늘어난다. 100대에서 10분이면 1,000대에서는 100분이다.
            </p>
            <p>
              Google SRE 책 5장은 이 일을 각 SRE 시간의 50% 아래로 묶는다고 적는다. 나머지 50% 이상은 앞으로의 toil을 줄이거나 서비스 기능을 더하는 엔지니어링에 쓴다.
            </p>
            <p>
              이 비율을 공개 목표로 두는 까닭은 toil이 내버려 두면 시간의 100%를 채우기 때문이다. 그렇게 되면 SRE 조직은 서비스 크기에 비례해 커져야 하는 Ops 팀이 되고 만다. 책은 분기 설문의 평균이 약 33%였다고 덧붙인다.
            </p>
            <p>
              이 눈으로 보면 unattended-upgrades는 정확히 "패치라는 toil을 없앤 자동화"다. 그런데 Datadog 사건은 자동화에 붙는 또 하나의 조건을 드러낸다. toil을 자동화로 바꾸면 그 자동화는 변경 고리로 들어가야 한다.
            </p>
            <p>
              사람이 손으로 하던 패치는 느려서라도 서버마다 시차가 있었는데, 자동화는 그 시차를 한 시간 창으로 압축했고 문도 없었다. toil은 줄었지만 변경의 상관관계는 커진 셈이다.
            </p>
            <p>
              그래서 서버 운영에서 toil을 줄이는 일은 두 단계다. 먼저 반복 작업을 세어 보자. 책이 권하듯 "스크립트를 손으로 돌리는 시간"까지 넣어 toil 비율을 재면 어디부터 자동화할지가 보인다.
            </p>
            <p>
              그다음 자동화를 파이프라인에 넣는다. 패치 자동화라면 노드 안의 타이머가 아니라 바깥의 롤아웃 도구가 단계적으로 밀어 넣고, 디스크 정리 자동화라면 그 스크립트의 배포도 단계적으로 한다. Kubernetes에서 이 역할을 맡는 것이 controller와 operator인데, 그쪽은 Kubernetes SRE 글이 다룬다.
            </p>
          </div>
          <div id="paper-sre-toil" className="not-prose my-8 scroll-mt-24">
            <CitationBlock source="Google · Site Reliability Engineering · Chapter 5 Eliminating Toil (sre.google, 2026-10-17 확인)" citeKey={6} href="https://sre.google/sre-book/eliminating-toil/">
              <q>Our SRE organization has an advertised goal of keeping operational work (i.e., toil) below 50% of each SRE's time.</q> 같은 장은 toil을 manual·repetitive·automatable·tactical·no enduring value·O(n) with service growth 여섯 특성으로 정의하고, 자동화 스크립트를 손으로 실행하는 시간도 toil이라고 적는다. 분기 설문의 평균 toil은 약 33%라고 덧붙인다.
            </CitationBlock>
          </div>
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">11. 호출은 소진율에, 변경은 한 경로에, 노동은 50% 아래에: 그 한계</h2>
          <ShortExplainer spec={SRE_LIMIT_SPEC} />
          <div className={prose}>
            <p>
              먼저 경보를 바꾼다. CPU 80%·디스크 90% 같은 서버 임계 경보는 대응할 시간이 충분하면 호출에서 ticket으로 내리고, 호출은 서비스 SLI의 소진율에 건다. 이때 평소 소진율이 임계보다 낮은지부터 확인해야 하는데, 3절의 API처럼 평소가 10이면 6h/30m은 늘 켜져 있으므로 평소 오류를 줄이거나 SLO를 다시 정해야 한다. 서버 지표는 대시보드에 USE 격자 모양으로 두어 불려 온 사람이 바로 "왜"로 내려갈 수 있게 한다.
            </p>
            <p>
              예외는 SRE 책이 말하는 "매우 확실하고 매우 임박한" 원인이다. 4시간 뒤 가득 찰 디스크라도 사용자 실패가 아직 없고 ticket 확인과 조치가 포화 전에 끝나면 ticket으로 두지만, 처리가 밀리거나 더 빨리 차서 그 여유가 사라지면 선제 호출한다.
            </p>
            <p>
              여유는 예측 시각만으로 정해지지 않는다. ticket을 다음 근무일에야 본다면 4시간은 모자라고, 응답하기 전에 이미 실패가 시작됐다면 예측이 아니라 증상이므로 SLI 쪽 호출 기준으로 다룬다. 대응 시간이 충분한지로 ticket을 고르는 생각은 SRE workbook 5장의 소진율 경보에서 빌려 왔고, 이를 디스크에 적용한 것은 이 글의 판단이다.
            </p>
            <p>
              변경은 한 경로로 모은다. 서버 안의 자동 업데이트 타이머·cron·사람의 SSH 변경을 찾아 끄거나 파이프라인으로 옮기고, 남긴 것은 "원하는 상태"에 적어 drift_check 대상으로 둔다.
            </p>
            <p>
              파이프라인은 단계마다 canary·control 비교라는 문을 두며, 급한 변경은 bake를 줄이되 문은 없애지 않는다. 사후에는 Datadog처럼 같은 종류의 숨은 경로가 또 없는지 감사한다.
            </p>
            <p>
              한계도 적어 둔다. 사용자가 뚜렷하지 않은 내부 서버(빌드 머신, 배치 노드)는 SLI를 정하기 어려운데, 그때는 그 서버를 쓰는 팀을 사용자로 삼는다. 요청이 적은 서비스는 몇 건의 실패에도 소진율이 튀어 최소 요청 수 조건이 필요하다.
            </p>
            <p>
              단계적 롤아웃은 시간을 쓰므로, 공격이 진행 중인 보안 패치라면 bake를 분 단위로 줄이는 판단이 필요하다. drift 감지는 적어 둔 것만 비교하니 적지 않은 상태(메모리의 sysctl, 수동 ip rule)는 재부팅 뒤에야 드러난다.
            </p>
            <p>
              수치 가운데 서버 100대·초당 1,000 요청·1,000대 fleet·단계 비율은 가정이고, Datadog의 시각·비율은 그 회사의 사후 분석에 적힌 것만 옮겼다. 사고 뒤 비난 없이 사실을 적는 postmortem의 작성 기준과 blameless 원칙은{" "}
              <a href="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#overview">Kubernetes SRE 글</a>이 SRE 책 15장으로 다루며, Datadog의 두 글 자체가 그 형식의 좋은 예다.
            </p>
          </div>
          <ContentBoundary article="linux-sre-metrics-slo-safe-change" />
        </section>

        <section id="review-questions" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">12. 같은 사례로 다음 숫자를 예상해 보자</h2>
          <ShortExplainer spec={SRE_REVIEW_SPEC} />
          <div className={prose}>
            <p>
              3절의 API가 SLO를 99.95%로 올리면 예산은 몇 분이 되고, 같은 40분 장애는 예산의 몇 %를 쓸까? 호출 임계 14.4와 6이 그대로일 때 장애 전의 호출은 어떤 상태일까? (답: 3절)
            </p>
            <p>
              7절의 1,000대 fleet에서 1단계를 1%가 아니라 5%로 시작했고 패치가 그 노드를 모두 끊었다면, 사용자 쪽 오류율과 한 시간 동안의 예산 소진은 얼마일까? (답: 7절)
            </p>
            <p>
              RHEL 계열 노드에 dnf-automatic을 설치만 하고 설정을 바꾸지 않았다면 Datadog과 같은 사건이 날 수 있을까? 어느 설정 한 줄이 그 답을 정할까? (답: 9절)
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
        fileTrees={linuxSreTrees}
        projectMetas={{
          apt: { id: "apt", label: "Debian apt 원문 (main, 2026-10-12)", badgeClass: "bg-rose-500/10 border-rose-500 text-rose-700" },
          "unattended-upgrades": { id: "unattended-upgrades", label: "unattended-upgrades 원문", badgeClass: "bg-amber-500/10 border-amber-500 text-amber-700" },
          dnf: { id: "dnf", label: "dnf 4.23.0 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
        }}
      />
    </>
  );
}
