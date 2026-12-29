import ShortExplainer from "@/components/viz/ShortExplainer";
import { PBFT } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { AutobahnLaneCutViz, BFTAxisTableViz, BFTSameTraceViz } from "./viz/ModernBFTComparisonViz";
import AutobahnBacklogCutViz from "./viz/AutobahnBacklogCutViz";
import HotStuffChainViz from "./viz/HotStuffChainViz";
import QuorumOverlapViz from "./viz/QuorumOverlapViz";

function Note({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border bg-card p-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <div className="mt-2 text-sm leading-6 text-muted-foreground">{children}</div>
    </div>
  );
}

export default function ModernBFTComparisonArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">BFT 비교</p>
          <h2 className="text-3xl font-bold tracking-tight">같은 요청을 받은 세 방식은 주 노드가 멈추면 무엇을 넘길까?</h2>
        </header>
        <BFTSameTraceViz />

        <p className="text-lg leading-8 text-foreground/90">
          앞에서 PBFT의 준비 인증서(prepared certificate)와 HotStuff의 정족수 인증서(QC) 사슬, 뷰 진행을 맡는 페이스메이커를 살펴봤다. 이번에는 Alice의 요청 T1을 받은 뒤 주 노드가 한 번 멈춘 상황을 비교한다. 논문에 나온 최고 초당 처리량(TPS)만 보면 놓치기 쉬운 <strong>데이터가 들어오는 위치, 커밋 증거, 장애 뒤 새 주 노드에게 넘기는 상태</strong>를 추적한다.
        </p>
        <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6">
          <strong>주 노드가 멈춘 뒤에도 남는 증거가 다르다.</strong> PBFT는 순번별로 준비를 마쳤다는 증거를 넘긴다. HotStuff는 가장 높은 QC의 가지를, Autobahn은 계속 자라는 차선의 끝점과 목록을 뒷받침하는 증거를 넘긴다.
        </aside>

        <div className="grid gap-4 md:grid-cols-2">
          <Note title="세 방식에 공통으로 적용한 조건">
            복제본 A·B·C·D 네 대에서 비잔틴 장애가 생기는 복제본은 최대 한 대다. 인증된 통신 경로에서 같은 요청 T1과 같은 주 노드 장애를 비교한다. n=4, f=1이라 정족수 2f+1은 세 대다.
          </Note>
          <Note title="먼저 확인할 질문">
            인증서 하나로 어디까지 확인할 수 있을까? 데이터를 다시 받을 수 있는지, 순서에 합의했는지, 확정과 실행을 마쳤는지, 클라이언트에 응답했는지를 따로 확인한다.
          </Note>
        </div>

        <p>
          세 방식 모두 정족수 사이에 공통으로 참여한 정상 복제본이 투표 규칙을 지켜야 충돌하는 결정을 막을 수 있다. 다만 다음 주 노드에 넘기는 증거가 다르다.
        </p>
        <p>
          PBFT는 뷰를 바꿀 때 순번별로 준비한 상태를 싣고 HotStuff는 안전한 가지를 QC 사슬로 잇는다. Autobahn은 복제본별 차선에서 데이터를 먼저 퍼뜨리고 합의할 때 각 차선의 어느 위치까지 포함할지 정한다. 이 차이는 통신이 원활할 때의 지연과 장애 뒤 밀린 요청을 처리하는 방식에 영향을 준다.
        </p>
      </section>

      <section id="pbft" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · PBFT</p>
          <h2 className="mt-2 text-2xl font-bold">PBFT는 순번마다 준비한 증거를 다음 뷰로 넘긴다</h2>
        </header>
        <ShortExplainer spec={PBFT} />

        <p>
          주 노드는 T1에 뷰 7과 순번 42를 붙여 PRE-PREPARE를 보낸다. 보조 노드는 이 조합을 받아들이면 PREPARE를 전파한다. 한 복제본이 PRE-PREPARE와 서로 다른 보조 노드가 보낸 일치하는 PREPARE 2f개를 모으면 준비 상태(prepared)가 된다.
        </p>
        <p>
          같은 뷰와 순번, 요청 해시에 대한 COMMIT 2f+1개를 받으면 그 복제본에서 확정된다(locally committed). n=4, f=1이면 준비할 때 PREPARE 두 개, 확정할 때 COMMIT 세 개가 필요하다.
        </p>
        <p>
          장애로 제한 시간이 지나도 이전 상태는 남아 있다. 각 복제본은 안정된 체크포인트와 그 이후 순번의 준비 인증서를 VIEW-CHANGE에 담는다. 새 주 노드는 VIEW-CHANGE 2f+1개에서 안전한 요청 집합을 만들고 NEW-VIEW로 증명한다. 이 근거에 따라 순번 42의 요청을 이어받아야 하므로 같은 자리에 다른 요청을 넣으면 이전 준비 증거와 충돌한다.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Note title="PBFT가 직접 보존하는 것">뷰와 순번, 요청 해시별로 준비한 상태와 안정된 체크포인트를 보존한다.</Note>
          <Note title="별도로 복구할 것">요청 본문과 체크포인트 뒤의 실행 기록, 클라이언트 요청의 중복 여부와 응답을 복구해야 한다.</Note>
        </div>
        <div id="paper-pbft-comparison">
          <CitationBlock source="Castro·Liskov — Practical Byzantine Fault Tolerance" citeKey={1} href="https://pmg.csail.mit.edu/papers/osdi99.pdf">
            <p><strong>문제:</strong> 복제본 일부가 임의로 잘못 행동해도 복제 상태 기계가 명령을 같은 순서로 실행해야 한다.</p>
            <p><strong>이 글에서 확인한 부분:</strong> §4의 PRE-PREPARE·PREPARE·COMMIT과 §4.4의 체크포인트 및 뷰 변경을 살펴봤다.</p>
            <p><strong>경계:</strong> 1999년 논문의 고정된 참여자 집합과 인증 방식, NFS 평가를 다룬다. 지금의 광역 통신망이나 다른 서명 구현의 성능까지 알 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="hotstuff" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · HotStuff</p>
          <h2 className="mt-2 text-2xl font-bold">HotStuff는 QC 사슬로 안전한 가지를 잇는다</h2>
        </header>
        <HotStuffChainViz />

        <p>
          HotStuff는 새 블록을 제안할 때 부모와 그 부모를 뒷받침하는 QC를 함께 보낸다. 복제본은 현재 잠금(lock)을 건 가지를 잇거나 더 높은 뷰의 유효한 QC가 다른 가지를 뒷받침할 때만 투표한다. n=4, f=1이면 같은 블록과 뷰에 대한 표 세 개가 QC를 이룬다. QC 하나로 그 블록을 인증해도 곧바로 확정할 수는 없다.
        </p>

        <p>
          Chained HotStuff에서 B11이 QC10을, B12가 QC11을, B13이 QC12를 들고 바로 앞의 부모를 이어야 B10을 확정할 수 있다. 주 노드가 멈추면 페이스메이커가 뷰를 바꾼다. 새 주 노드는 NEW-VIEW 2f+1개에서 가장 높은 유효 QC를 찾아 그 가지를 잇는 제안을 만든다. 각 복제본은 자기 잠금과 안전한 투표 조건을 다시 확인한다.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Note title="주 노드를 바꾸기가 단순해진 이유">평소에도 주 노드를 바꿀 때도 QC와 블록 가지라는 같은 증거를 쓴다.</Note>
          <Note title="여전히 남는 비용">원문 전파와 표 및 QC 검증, 시간 초과 처리와 페이스메이커 동기화에 비용이 든다. 빠진 블록과 실행 상태도 복구해야 한다.</Note>
        </div>
        <div id="paper-hotstuff-comparison">
          <CitationBlock source="Yin et al. — HotStuff v6" citeKey={2} href="https://arxiv.org/abs/1803.05069v6">
            <p><strong>문제:</strong> 부분 동기 환경에서 주 노드를 간단히 바꿀 수 있으면서 실제 메시지 지연에 맞춰 진행하는 BFT를 구성한다.</p>
            <p><strong>이 글에서 확인한 부분:</strong> Basic HotStuff의 safeNode와 잠금, Chained HotStuff의 한 단계와 두 단계, 세 단계 사슬과 페이스메이커의 분리를 살펴봤다.</p>
            <p><strong>경계:</strong> 논문이 말하는 선형 통신량은 해당 메시지와 인증자 모델에 한정된다. 원문 바이트와 모든 변형의 전체 비용이 항상 O(n)이라는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="autobahn" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · Autobahn</p>
          <h2 className="mt-2 text-2xl font-bold">Autobahn은 차선마다 거래를 퍼뜨린 뒤 끝점 목록에 합의한다</h2>
        </header>
        <AutobahnLaneCutViz />

        <p>
          각 복제본은 자기 차선(lane)에서 자동차(car)를 따로 제안하고 표를 모은다. 한 자동차에 f+1표가 모이면 가용성 증명(PoA)이 생긴다. f+1명 중 적어도 한 명은 정상이라 필요할 때 데이터를 다시 보낼 수 있다. 복제본은 같은 차선의 이전 위치를 받아 투표한 뒤에만 다음 위치에 투표한다. 따라서 인증된 끝점 하나가 앞선 기록도 가져올 수 있다는 근거가 된다.
        </p>
        <p>
          합의를 맡은 주 노드는 각 차선에서 자신이 본 최신 인증 끝점을 모아 목록(cut)을 제안한다. 느린 경로에서는 준비 표 2f+1개로 PrepareQC를 만들고 확인 응답(Confirm-Ack) 2f+1개로 CommitQC를 만든다.
        </p>
        <p>
          통신 상태가 좋은 구간의 빠른 경로에서는 준비 표 n개를 모두 받으면 Confirm 단계를 생략할 수 있다. CommitQC를 받은 복제본은 빠진 차선 기록을 동기화하고 모든 차선을 같은 규칙으로 엮어 전체 순서를 정한다.
        </p>
        <p>
          주 노드가 멈춰도 각 차선에서는 데이터를 계속 퍼뜨릴 수 있다. 시간 초과 메시지(Timeout) 2f+1개로 만든 인증서(TC)에 각 복제본의 highQC와 highProp이 들어간다. 새 주 노드는 TC의 가장 높은 PrepareQC와 f+1회 나타난 제안을 비교해 이전 뷰에서 확정됐을 수 있는 목록을 보존한다.
        </p>
        <AutobahnBacklogCutViz />

        <p>
          장애가 끝나면 그동안 자란 각 차선의 최신 끝점만 가리키면 된다. 차선 전체를 다시 제안할 필요는 없지만 빠진 거래 원문을 받는 동기화(SYNC) 비용은 여전히 든다.
        </p>
        <div id="paper-autobahn">
          <CitationBlock source="Giridharan et al. — Autobahn v4" citeKey={3} href="https://arxiv.org/abs/2401.10369v4">
            <p><strong>문제:</strong> 통신이 원활할 때 지연을 줄이고 잠깐의 통신 장애 뒤에는 밀린 작업을 따라잡아야 한다.</p>
            <p><strong>이 글에서 확인한 부분:</strong> §5.1의 자동차와 PoA, §5.2의 끝점 목록과 준비 및 확인(Prepare/Confirm), §5.3의 TC와 제안을 선택하는 방법을 살펴봤다.</p>
            <p><strong>경계:</strong> 논문의 지연 시간과 처리량, 장애 뒤 작업이 밀리는 시간은 논문의 구현과 배포 조건에서 나온 결과다. 다른 장비에서도 같은 배수로 차이가 난다고 일반화하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="comparison" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">04 · 비교</p>
          <h2 className="mt-2 text-2xl font-bold">안전성을 확인한 뒤 같은 조건에서 성능을 나눠 잰다</h2>
        </header>
        <QuorumOverlapViz />

        <ExplainedFormula
          question="투표권이 같은 BFT에서 두 확정 정족수가 정상 복제본을 적어도 하나 공유하려면 몇 곳이 겹쳐야 할까?"
          idea={<>두 집합의 크기를 더했을 때 전체 복제본 수를 넘는 만큼은 반드시 겹친다. n=3f+1, q=2f+1이면 교집합에 적어도 f+1명이 있다. 비잔틴 복제본은 최대 f명이므로 정상 복제본이 한 명 이상 남는다.</>}
          formula={String.raw`\begin{aligned}|Q_1\cap Q_2|&\ge 2q-n\\&=f+1>f\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}|Q_1\cap Q_2|\\\ge 2q-n\\=f+1>f\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{|Q_1\cap Q_2|}_{\text{두 quorum의 공통 signer}}&\ge \underbrace{2q-n}_{\text{전체 수를 넘는 중복분}}\\&=\underbrace{f+1>f}_{\text{Byzantine 최대 수보다 큼}}\end{aligned}`}
          operations={[
            { expression: String.raw`2q-n`, annotation: ["두 정족수의 크기를 더한 뒤", "전체 복제본 수를 빼면 교집합의 최소 크기가 나온다.", "n=4, q=3이면 2·3−4=2다."] },
            { expression: String.raw`f+1>f`, annotation: ["공통으로 참여한 두 명 중 비잔틴 복제본은", "최대 한 명이라 정상 복제본이 남는다."] },
          ]}
          terms={[
            { symbol: "n", name: "전체 복제본 수", description: "같은 시점의 참여자 집합에 속하고 투표권이 같은 복제본 수다." },
            { symbol: "f", name: "장애 한도", description: "프로토콜이 허용한다고 가정한 비잔틴 복제본 수의 상한이다." },
            { symbol: "q", name: "정족수 크기", description: "한 인증서에 필요한 서로 다른 유효 서명자 수다. 여기서는 2f+1명이다." },
            { symbol: "Q_1,Q_2", name: "두 서명자 집합", description: "충돌할 가능성이 있는 두 인증서에 서명한 이들의 집합이다." },
          ]}
          assumptions={[
            "복제본 n=3f+1명의 구성이 고정되고 투표권은 모두 같다.",
            "서명자의 신원과 단계, 뷰와 값, 서명을 검증한다. 같은 서명자는 한 번만 센다.",
            "정상 복제본은 각 프로토콜의 잠금 및 투표 규칙을 지킨다.",
            "지분에 따라 표의 무게가 달라지면 해당 시점의 투표권을 더해야 한다. 서명자 수만으로는 정족수를 판단할 수 없다.",
          ]}
          interpretation="n=4, f=1, q=3이면 두 정족수에 적어도 두 명이 겹치고 그중 한 명 이상은 정상이다. q를 2로 낮추면 {A,B}와 {C,D}처럼 겹치지 않는 서명자들로도 인증서를 만들 수 있어 이 논리를 쓸 수 없다. 교집합의 크기 외에 정상 복제본의 투표를 제한하는 규칙도 필요하다."
        />

        <BFTAxisTableViz />

        <div className="grid gap-4 md:grid-cols-2">
          <Note title="안전성 통과 조건">
            같은 자리에 다른 제안을 보낸 경우와 메시지 누락, 통신 단절과 재시작을 시험해도 충돌하는 확정은 0건이어야 한다. 한 번이라도 충돌하면 평균 처리량이 높아도 후보에서 제외한다.
          </Note>
          <Note title="그 뒤 비교할 결과">
            통신이 원활할 때의 지연과 장애 중 밀린 작업량, 회복 시간과 실제 원문 처리량을 따로 잰다. 단계별 네트워크 바이트와 서명 검증에 쓴 CPU, 동기화 바이트도 각각 기록한다.
          </Note>
        </div>

        <p>
          같은 비교를 재현하려면 참여자 집합과 장애 위치, 네트워크 지연 기록을 먼저 고정한다. 원문 크기와 묶음 단위, 유입 부하와 암호 구현, 장비와 지역, 클라이언트 측정 지점도 같아야 한다.
        </p>
        <p>
          통신이 원활할 때 지연이 100ms이고 회복에 8초가 걸리는 후보와 지연이 140ms이고 회복에 0.8초가 걸리는 후보를 비교해 보자. 한 숫자로 순위를 매길 수는 없다. 실제 통신 장애의 빈도, 지연 시간 목표(SLO)와 허용할 수 있는 대기 작업량에 따라 선택이 달라진다.
        </p>
        <p>
          “Autobahn이 가장 새로우니 선택한다”는 판단으로는 부족하다. 장애가 나면 PBFT는 순번별 준비 상태를, HotStuff는 QC 사슬의 가지를, Autobahn은 차선의 데이터와 끝점 목록을 이어받는다. 구현을 고를 때는 우리 시스템에 어떤 상태가 이미 있고 장애 뒤 어떤 증거와 데이터를 복구할 수 있는지부터 확인해야 한다.
        </p>
      </section>
    </article>
  );
}
