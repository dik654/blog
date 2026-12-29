import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  GpbftBoundaryViz,
  GpbftFailureBoundaryViz,
  GpbftRecoveryPseudocodeViz,
  GpbftRequestTraceViz,
} from "./viz/ModernGpbftViz";
import { QuorumOverlapViz, RoundStructureViz } from "./viz/QuorumMapViz";

export default function ModernGossipBftArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">GossiPBFT · 전파와 결정의 경계</p>
          <h2 className="break-keep text-3xl font-bold tracking-tight">Gossip이 메시지를 퍼뜨리면 GPBFT가 투표권을 센다</h2>
        </header>
        <GpbftRequestTraceViz />

        <p className="text-lg leading-8 text-foreground/90">
          GossiPBFT에서 먼저 할 일은 <strong>메시지를 받았다는 사실과 같은 값을 결정했다는 사실을 분리하는 것</strong>이다. Gossip은 QUALITY·PREPARE·COMMIT 같은 메시지를 가능한 한 많은 참여자에게 퍼뜨린다. GPBFT는 이 중 유효한 메시지를 단계와 값별로 모은다. 같은 위원회의 투표권으로 정족수를 채웠다는 증거를 다음 단계로 넘긴다.
        </p>

        <p>
          위원회 전체의 투표권이 120이고 A에게 45, B에게 34, C에게 26, D에게 15가 있다고 하자. A가 후보 체인 X를 보내고 B도 X를 지지해도 합이 79다. 이 글에서 다루는 규격의 강한 정족수(strong quorum)는 <code>ceil(2×120÷3)=80</code>이므로 아직 부족하다.
        </p>
        <p>
          D의 투표권 15를 더하면 94가 되어 해당 단계를 통과한다. 그렇다고 QUALITY에서 모은 94를 PREPARE나 COMMIT에서 다시 셀 수는 없다. 단계마다 새로 서명한 표를 모아야 하고 앞 단계의 어떤 근거로 그 표를 보낼 수 있었는지도 확인해야 한다.
        </p>

        <aside className="rounded-lg border border-primary/30 bg-primary/5 p-5 text-sm leading-6">
          <strong>한 번 받은 메시지로는 결정할 수 없다.</strong> GossiPBFT가 작은 메시지를 여러 차례 주고받는 이유는 단계마다 같은 값에 투표할 자격을 입증하기 위해서다. 이 근거가 쌓여야 결정을 되돌릴 수 없게 된다.
        </aside>

        <p>
          투표권 80 이상이 X를 지지했다면 왜 한 번 더 투표할까? 두 노드가 각각 본 80이 같은 메시지 집합에서 나왔다는 보장이 없기 때문이다. 단계를 바꿀 때 이전 정족수의 집계 서명인 <em>justification</em>을 요구하면 메시지가 늦거나 빠져도 다음 표의 근거를 검증할 수 있다.
        </p>

        <GpbftBoundaryViz />

        <p>
          공식 FIP은 프로토콜 이름을 <strong>GossiPBFT</strong>라고 쓴다. 이 글에서 살펴볼 Go 구현에서는 <code>gpbft</code> 패키지에 단계별 상태를 관리하는 코드를 뒀다. 여기서는 투표권 정족수와 단계 전환, bottom을 이용한 복구, 시간 초과와 재전파를 다룬다. 후보 체인이 Filecoin Expected Consensus 규칙에 맞는지, 결정 인증서가 EC의 분기 선택을 어떻게 제한하는지는 뒤의 F3 통합 글에서 살펴본다.
        </p>
      </section>

      <section id="quorum-phase" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">01 · 숫자와 단계</p>
          <h2 className="break-keep text-2xl font-bold">전체 투표권 120 중 79는 부족하고 80부터 통과한다</h2>
        </header>
        <QuorumOverlapViz />

        <p>
          참여자마다 위원회의 투표권 표에 따라 서로 다른 투표권을 갖는다. 같은 참여자가 같은 라운드와 단계에서 메시지를 두 번 보내도 투표권은 한 번만 센다. 다른 인스턴스나 라운드, 다른 값의 표는 합계에서 뺀다.
        </p>

        <ExplainedFormula
          question="전체 투표권이 W일 때 강한 정족수의 최솟값 Q는 얼마일까?"
          idea={<>FIP-0086과 go-f3 v0.8.15는 전체 투표권의 2/3를 올림한 값을 기준으로 쓴다. W=120이면 2W/3가 정확히 80이므로 80부터 통과한다.</>}
          formula={String.raw`Q=\left\lceil\frac{2W}{3}\right\rceil=\left\lceil\frac{2\times120}{3}\right\rceil=80`}
          mobileFormula={String.raw`\begin{gathered}Q=\left\lceil\frac{2W}{3}\right\rceil\\=\left\lceil\frac{2\times120}{3}\right\rceil=80\end{gathered}`}
          annotatedFormula={String.raw`\underbrace{Q}_{\text{최소 strong quorum}}=\left\lceil\frac{2\times\underbrace{120}_{W}}{3}\right\rceil=\underbrace{80}_{\text{통과 시작점}}`}
          operations={[
            { expression: String.raw`2\times120=240`, annotation: ["전체 투표권 120에 2를 곱한다.", "이때 더하는 값은 각 참여자의 투표권이다."] },
            { expression: String.raw`240\div3=80`, annotation: ["3으로 나눈 2/3 기준은 80이다.", "정수이므로 올림해도 80이다."] },
            { expression: String.raw`79<80\le94`, annotation: ["A+B의 79는 모자란다.", "A+B+D의 94는 통과한다."] },
          ]}
          terms={[
            { symbol: "W", name: "위원회 전체 투표권", description: "한 인스턴스에 고정한 위원회 투표권의 합이다." },
            { symbol: "Q", name: "강한 정족수 기준", description: "같은 라운드와 단계에서 같은 값에 모여야 하는 최소 투표권이다." },
            { symbol: String.raw`\lceil\;\rceil`, name: "올림", description: "2W/3가 정수가 아니면 다음 정수로 올린다." },
          ]}
          assumptions={[
            "같은 인스턴스에서 검증을 마친 투표권 표를 쓴다.",
            "같은 발신자가 중복해서 보낸 표는 한 번만 센다.",
            "서명 도메인과 인스턴스, 라운드, 단계, 값과 추가 데이터(supplemental data)를 검증한다.",
          ]}
          interpretation="이 규격은 2/3에 정확히 도달해도 통과한다. W=120이면 80은 통과하고 79는 실패한다. 다른 프로토콜의 >2/3 조건과 혼동하면 경계값 시험이 틀린다."
        />

        <p>
          각각 80을 채운 두 정족수가 서로 다른 값을 지지할 수 있을까? 두 집합의 투표권을 더하고 전체 120을 빼면 최소한 얼마나 겹치는지 알 수 있다. 겹치는 투표권이 모두 비잔틴 참여자에게 속할 수 없다는 가정과 정직한 참여자가 충돌하는 표를 만들지 않는다는 단계 규칙을 함께 살펴야 한다.
        </p>

        <ExplainedFormula
          question="투표권이 각각 80인 두 정족수는 최소 얼마를 공유할까?"
          idea={<>두 정족수의 합에서 전체 위원회의 투표권을 빼면 최소한 얼마나 겹치는지 계산할 수 있다. 비잔틴 참여자의 투표권이 W/3보다 작다면 교집합의 투표권 40 중에는 정직한 참여자의 몫이 반드시 있다.</>}
          formula={String.raw`w(Q_1\cap Q_2)\ge q_1+q_2-W=80+80-120=40`}
          mobileFormula={String.raw`\begin{gathered}w(Q_1\cap Q_2)\\\ge q_1+q_2-W\\=80+80-120=40\end{gathered}`}
          annotatedFormula={String.raw`\underbrace{w(Q_1\cap Q_2)}_{\text{공유 투표권}}\ge\underbrace{80+80}_{\text{두 정족수}}-\underbrace{120}_{\text{전체}}=\underbrace{40}_{W/3}`}
          operations={[
            { expression: String.raw`80+80=160`, annotation: ["두 서명자 집합의 투표권을 더한다.", "두 집합에 모두 속한 참여자의 투표권은 두 번 들어갔다."] },
            { expression: String.raw`160-120=40`, annotation: ["전체 투표권 120을 빼면", "두 집합이 서로 공유해야 하는 최소 투표권이 남는다."] },
          ]}
          terms={[
            { symbol: String.raw`Q_1,Q_2`, name: "두 서명자 집합", description: "같은 위원회에서 서로 충돌할 가능성이 있는 두 정족수다." },
            { symbol: String.raw`q_1,q_2`, name: "각 집합의 투표권", description: "이 예에서는 각각 최소 기준인 80을 채웠다." },
            { symbol: String.raw`w(Q_1\cap Q_2)`, name: "교집합 투표권", description: "양쪽에 모두 속한 서명자들의 투표권 합이다." },
          ]}
          assumptions={[
            "비잔틴 참여자의 투표권은 W/3보다 작다.",
            "같은 위원회와 같은 서명 도메인에서 두 정족수를 검증한다.",
            "정직한 참여자는 프로토콜이 금지한 충돌 표를 만들지 않는다.",
          ]}
          interpretation="교집합의 크기를 계산해도 안전성을 곧바로 보장하지는 못한다. 최소 40의 공통 투표권 중 일부는 정직한 참여자의 몫이다. 그 참여자가 단계별 규칙에 따라 양쪽의 충돌하는 표에 서명하지 않아야 서로 모순된 인증서가 생기지 않는다."
        />

        <h3 className="text-xl font-semibold">라운드에 따라 첫 단계가 달라진다</h3>
        <RoundStructureViz />
        <p>
          라운드 0은 <strong>QUALITY → PREPARE → COMMIT</strong> 순으로 진행한다. QUALITY에서 입력 체인의 앞부분이 어디까지 충분한 지지를 받았는지 확인하고 후보 집합을 만든다.
        </p>
        <p>
          라운드 1부터는 QUALITY 자리에 <strong>CONVERGE</strong>가 온다. 허용된 후보 중 투표권에 따라 보정한 티켓이 가장 좋은 제안을 골라 여러 노드가 보는 후보의 차이를 좁힌다. <strong>DECIDE</strong>는 라운드 반복 밖에 있다. 같은 값에 대한 DECIDE 표로 강한 정족수를 채워 반환할 인증서를 만든다.
        </p>

        <div id="paper-fip86-gpbft">
          <CitationBlock source="FIP-0086 — GossiPBFT Consensus" citeKey={1} href="https://github.com/filecoin-project/FIPs/blob/c856d99b126cb52a0436c4838da55ec84495cfa7/FIPS/fip-0086.md">
            <p><strong>문제:</strong> Filecoin에서 참여자마다 투표권이 다른 위원회가 제각각인 EC 체인 입력을 받아 하나의 영구 결정을 내려야 한다.</p>
            <p><strong>기여:</strong> 강한 정족수 ceil(2W/3)와 QUALITY·CONVERGE·PREPARE·COMMIT·DECIDE의 규칙, 앞선 투표의 근거(justification)를 확인하고 다시 전파하는 절차를 정의했다.</p>
            <p><strong>전제:</strong> 비잔틴 참여자의 QAP가 1/3 미만이다. 인스턴스마다 위원회와 기준 체인, 네트워크와 부분 동기 시간 모델을 고정한다.</p>
            <p><strong>근거 범위:</strong> c856d99에 고정한 GPBFT 규격과 여기에 명시한 안전성 및 진행성 속성을 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 일정한 실제 지연 시간이나 Gossip이 메시지를 정확히 한 번 전달한다는 보장, EC 후보의 유효성 전체는 다루지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="recovery" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">02 · 멈춘 라운드의 복구</p>
          <h2 className="break-keep text-2xl font-bold">후보의 근거가 부족하면 bottom에 투표해 다음 라운드를 연다</h2>
        </header>
        <GpbftRecoveryPseudocodeViz />

        <p>
          <strong>bottom(⊥)</strong>에 투표해도 “빈 체인을 최종 결정했다”는 뜻은 아니다. PREPARE에서 현재 제안에 강한 정족수가 모이지 않았거나 더는 모이기 어렵다고 판단하면 COMMIT에서 “이번 round에는 특정 후보를 결정하지 않겠다”는 뜻으로 bottom에 표를 보낸다. COMMIT(bottom)이 강한 정족수를 채우면 기존 제안을 유지한 채 다음 라운드로 넘어간다.
        </p>

        <p>
          가장 많이 보이는 후보를 그대로 고르면 왜 문제가 될까? 네트워크가 나뉜 동안에는 다른 노드에서 가장 많은 표를 받은 후보가 다를 수 있다. 다음 라운드의 CONVERGE에서는 후보 집합에 있거나 이전 라운드에서 결정될 수 있었다는 증거가 있는 제안만 비교한다. 이렇게 해야 다시 진행하면서도 이전 단계에서 이미 생겼을 수 있는 안전한 근거를 보존한다.
        </p>

        <ExplainedFormula
          question="FIP에서 라운드를 거듭할수록 더 오래 기다리는 이유는 무엇일까?"
          idea={<>부분 동기 모델에서는 정직한 노드 사이의 전달 지연이 Δ 이내로 줄어드는 시점(GST)을 미리 알 수 없다. 앞 라운드가 너무 짧았다면 대기 시간에 계수 b를 곱해 검증과 왕복에 필요한 시간을 늘린다.</>}
          formula={String.raw`T_r=2\Delta\,b^r`}
          annotatedFormula={String.raw`\underbrace{T_r}_{\text{대기 시간}}=\underbrace{2\Delta}_{\text{왕복 기준}}\times\underbrace{b^r}_{\text{증가 배수}}`}
          operations={[
            { expression: String.raw`2\Delta`, annotation: ["규격의 의사 코드에 나오는 초기 제한 시간이다.", "Δ는 GST 뒤 편도 전달 시간의 상한이다."] },
            { expression: String.raw`b^r`, annotation: ["라운드를 거듭할 때마다 더 오래 기다린다.", "b는 1보다 큰 증가 계수다."] },
          ]}
          terms={[
            { symbol: String.raw`T_r`, name: "round timeout", description: "라운드 r에서 다음 단계로 나아갈 때까지 기다리는 시간을 설명한 값이다." },
            { symbol: String.raw`\Delta`, name: "GST 뒤 전달 상한", description: "부분 동기 가정이 성립한 뒤 정직한 노드 사이의 편도 전달 시간 상한이다." },
            { symbol: "b", name: "대기 시간 증가 계수", description: "라운드가 늘 때 제한 시간을 늘리는 1보다 큰 계수다." },
            { symbol: "r", name: "라운드 번호", description: "0에서 시작하는 현재 합의 라운드의 번호다." },
          ]}
          assumptions={[
            "GST 뒤에는 정직한 참여자끼리 일정한 시간 안에 메시지를 주고받을 수 있는 경로가 생긴다.",
            "충분한 투표권을 가진 정직한 참여자들이 접속해 유효한 메시지를 다시 보낸다.",
            "실제 구현의 타이머와 작업 일정 조정 비용은 설정과 환경에 따라 달라진다.",
          ]}
          interpretation="제한 시간이 지나도 안전성을 지키는 기준은 그대로다. 네트워크가 계속 갈라져 있으면 아무리 기다려도 종료를 보장할 수 없다. 연결이 회복된 뒤에는 더 오래 기다리고 메시지를 다시 보내 누락된 근거를 전달할 여유가 생긴다."
        />

        <p>
          현재 단계가 멈추면 이번 라운드와 직전 라운드에서 다음 근거를 복원하는 데 필요한 QUALITY, CONVERGE, PREPARE, COMMIT 또는 DECIDE 메시지만 다시 보낸다. 과거 메시지를 모두 무한히 퍼뜨리지는 않는다. 송신 측의 발행 성공 기록만으로 상대가 받았는지 알 수 없으므로 단계가 바뀌는지와 재전파 횟수를 함께 관찰한다.
        </p>

        <div id="paper-gof3-gpbft">
          <CitationBlock source="go-f3 v0.8.15 — gpbft.go" citeKey={2} type="code" href="https://github.com/filecoin-project/go-f3/blob/v0.8.15/gpbft/gpbft.go">
            <p><strong>문제:</strong> 메시지가 늦거나 중복되거나 순서가 뒤섞여도 단계와 라운드를 안전하게 바꿔야 한다.</p>
            <p><strong>기여:</strong> QUALITY와 CONVERGE의 선택, PREPARE의 bottom 분기, COMMIT·DECIDE로의 전환, 시간 초과와 선별적인 재전파를 구현했다.</p>
            <p><strong>전제:</strong> go-f3 v0.8.15의 커밋 a1f286d에서 검증한 투표권 표와 서명, 추가 데이터를 쓴다.</p>
            <p><strong>근거 범위:</strong> 해당 구현의 노드에서 GPBFT 상태가 바뀌는 규칙과 quorumState의 판정을 다룬다.</p>
            <p><strong>말하지 않는 것:</strong> 네트워크 전달이나 배포 설정, Filecoin EC 제안의 유효성을 자동으로 보장하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-gof3-quorum">
          <CitationBlock source="go-f3 v0.8.15 — validator.go and quorumState" citeKey={3} type="code" href="https://github.com/filecoin-project/go-f3/tree/v0.8.15/gpbft">
            <p><strong>문제:</strong> 도메인이나 단계, 앞선 투표의 근거가 잘못됐거나 투표권이 부족하면 다음 단계로 넘어가면 안 된다.</p>
            <p><strong>기여:</strong> 네트워크 이름을 포함해 서명을 검증하고 단계별 제약과 앞선 투표의 근거를 확인한다. 투표권을 집계해 ceil(2W/3) 기준을 적용한다.</p>
            <p><strong>전제:</strong> v0.8.15의 위원회와 액터 ID, 공개키와 네트워크 이름, 투표권 표를 정확하게 고정한다.</p>
            <p><strong>근거 범위:</strong> 이 버전의 패키지에서 메시지를 검증하고 정족수를 집계하는 과정에 한정한다.</p>
            <p><strong>말하지 않는 것:</strong> 오래된 투표권 표를 신뢰할 근거나 참여자의 경제성, 인증서 동기화 전체를 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold text-primary">03 · 안전성과 진행성 확인</p>
          <h2 className="break-keep text-2xl font-bold">통신이 끊겨도 충돌은 0건이어야 하고 회복 뒤에는 하나를 결정해야 한다</h2>
        </header>
        <GpbftFailureBoundaryViz />

        <p>
          안전성과 진행성을 한데 묶어 “성공”으로 표시하면 실패 원인을 놓친다. 네트워크가 갈라져 결정이 멈췄다면 진행성 문제일 수 있다. 양쪽이 서로 충돌하는 인증서를 만들었다면 즉시 안전성 실패로 판단한다. 충돌하는 인증서는 없어도 통신을 회복한 뒤 계속 라운드만 바뀐다면 안전성을 지켰어도 진행성은 잃은 셈이다.
        </p>

        <h3 className="text-xl font-semibold">경계값으로 구현을 검증한다</h3>
        <p>
          전체 투표권이 120이면 79는 실패하고 80은 통과해야 한다. 발신자가 같은 표를 한 번 더 넣어도 합계가 늘면 안 된다. 네트워크 이름과 인스턴스, 라운드와 단계, 값과 추가 데이터, 앞선 투표의 근거가 어긋난 메시지는 명시적인 오류로 거절하고 로컬 상태를 유지해야 한다.
        </p>
        <p>
          네트워크가 둘로 나뉘어 서로 다른 후보를 받는 상황을 시험한다. 나뉘어 있을 때 충돌하는 결정은 0건이어야 하고 다시 연결되면 하나의 인증서가 나와야 한다.
        </p>

        <h3 className="text-xl font-semibold">결정의 근거를 다시 짚어 볼 질문</h3>
        <ul className="list-disc space-y-2 pl-6">
          <li>Gossip으로 메시지를 보낸 기록만으로 왜 유효한 투표나 결정을 확인할 수 없을까?</li>
          <li>W=120일 때 왜 79는 부족하고 80은 충분할까? 투표권이 각각 80인 두 정족수는 최소 얼마를 공유할까?</li>
          <li>라운드 0의 QUALITY와 그 뒤 라운드의 CONVERGE는 각각 무엇을 할까?</li>
          <li>PREPARE와 COMMIT, DECIDE에서 모은 투표권을 왜 서로 더할 수 없을까?</li>
          <li>bottom은 무엇을 결정하지 않겠다는 표일까? 빈 체인의 결정과는 어떻게 다를까?</li>
          <li>더 오래 기다리고 다시 전파하면 안전성 기준을 그대로 두고도 왜 진행성을 높일 수 있을까?</li>
        </ul>

        <p className="rounded-lg border border-border bg-muted/30 p-5 text-sm leading-7">
          <strong>마지막 경계:</strong> GPBFT가 결정과 인증서를 반환하면 이번 합의 인스턴스의 출력이 생긴다. 앱에 그 체인이 반영됐는지, 어떤 과거 상태에서 다음 위원회를 읽는지, EC가 확정한 앞부분에서 벗어나는 분기를 거부하는지는 F3 통합 계층에서 다시 확인해야 한다.
        </p>
      </section>
    </article>
  );
}
