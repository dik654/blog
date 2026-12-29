import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { CertificateCatchupViz, FilecoinF3TraceViz, InstancePowerViz, ReleaseStatusViz } from "./viz/ModernFilecoinF3Viz";
import ForkChoiceFenceViz from "./viz/ForkChoiceFenceViz";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { f3Tree } from "./fileTrees";

const FIP_0086 = "https://github.com/filecoin-project/FIPs/blob/c856d99b126cb52a0436c4838da55ec84495cfa7/FIPS/fip-0086.md";
const GO_F3_COMMIT = "a1f286dd58bce369d79a3a725df7ba03af09a759";
const GO_F3_CERTS = `https://github.com/filecoin-project/go-f3/blob/${GO_F3_COMMIT}/certs/certs.go`;
const GO_F3_CERTSTORE = `https://github.com/filecoin-project/go-f3/blob/${GO_F3_COMMIT}/certstore/certstore.go`;
const LOTUS_COMMIT = "29d72bdf77d13e6e3e20264d7a9167feb2a41ab0";
const LOTUS_LF3 = `https://github.com/filecoin-project/lotus/tree/${LOTUS_COMMIT}/chain/lf3`;

export default function ModernFilecoinF3Article() {
  const sidebar = useCodeSidebar();
  return <>
  <article className="min-w-0 space-y-14 wrap-anywhere">
    <section id="overview" className="space-y-6">
      <p className="text-sm font-semibold text-primary">Filecoin F3와 송금 M5</p>
      <h2 className="text-3xl font-bold tracking-tight">송금이 든 블록을 언제 확정할 수 있을까?</h2>
      <FilecoinF3TraceViz />
      <p className="text-lg leading-8 text-foreground/90">
        앨리스가 밥에게 보낸 송금 M5가 블록 D에 들어갔다고 하자. 그림에서 D는 T101이다. 기대 합의(Expected Consensus, EC)가 지금 선택한 체인의 끝을 헤드(head)라고 한다. D가 지금 헤드여도 나중에 다른 갈래가 선택되면 송금 기록이 있는 D가 빠질 수 있다.
      </p>
      <p>
        F3는 앞서 확정한 기준점 B, 그 위에 EC가 제안한 체인 B→C→D, 이번 합의 회차(instance)의 투표권 표를 함께 사용한다. 그림의 T98→T100→T101이 B→C→D에 해당한다. GPBFT는 위원마다 가진 투표권을 반영해 앞에서부터 어느 구간까지 확정할지 결정한다. 그 결정에 서명 근거를 붙여 만든 기록이 확정 인증서다.
      </p>
      <p>
        EC는 유효한 체인을 후보로 내고 GPBFT는 투표로 결정의 근거를 남긴다. F3는 회차에 맞는 기준점과 위원회를 확인하고 인증서를 차례로 동기화한다. 이후 EC는 확정 지점을 정확히 포함하는 갈래 안에서만 가중치를 비교한다. F3가 멈춰도 EC는 계속 새 블록을 받을 수 있지만 새 인증서가 없으면 F3의 확정 지점은 그대로다.
      </p>
      <aside className="rounded-lg border border-primary/30 bg-primary/5 p-5 text-sm leading-6">
        <strong>확정 여부는 어떻게 다시 확인할까?</strong> 인증서를 순서대로 읽으면 어느 회차에 어떤 위원회가 어느 기준점에서 어디까지 확정했는지 검증할 수 있다. 현재 가중치가 가장 크다는 사실만으로는 이 결정을 알 수 없다. 다음에 체인을 고를 때도 이미 확정한 구간을 지켜야 한다.
      </aside>
    </section>

    <section id="ec-f3-boundary" className="space-y-6">
      <p className="text-sm font-semibold text-primary">01 · EC 후보와 확정 기준점, 위원회</p>
      <h2 className="mt-2 text-2xl font-bold">후보가 바뀌어도 이번 회차의 기준점과 투표권 표는 그대로다</h2>
      <InstancePowerViz />
      <p>
        F3의 한 회차에 노드가 제안하는 값은 그 노드가 관찰한 시점에 EC가 채택한 체인이다. 합의가 끝나기 전에는 이 후보가 달라질 수 있다.
      </p>
      <p>
        기준점까지의 앞 구간은 이전 인증서에서 이미 확정했다. 후보가 바뀌었다고 기준점까지 되돌리면 이전 합의가 무효가 된다. 그래서 새 후보를 받을 때 기록을 식별하는 값(commitment)을 대조하고 같은 앞 구간을 그대로 잇는지 확인한다.
      </p>
      <div className="not-prose flex flex-wrap gap-3">
        <CodeViewButton label="인증서 연속 검증 · v0.8.15" onClick={() => sidebar.open("f3-run", codeRefs["f3-run"])} />
        <CodeViewButton label="강한 정족수 · v0.8.15" onClick={() => sidebar.open("gpbft-run", codeRefs["gpbft-run"])} />
      </div>
      <p>
        투표권도 현재 헤드에서 임의로 읽지 않는다. 프로토콜 설정 명세(manifest)가 정한 만큼 과거로 거슬러 올라가 확정된 체인의 상태를 참조한다. 이 기준으로 해당 회차의 위원회와 서명 키, 환산한 투표권을 정한다. 투표권 표의 내용 식별자(CID), 네트워크 이름, 회차와 부가 데이터도 함께 대조한다.
      </p>
      <p>
        i회차 인증서는 그때의 투표권 표 PTᵢ로 검증한다. 현재 표를 쓰면 위원이나 가중치가 달라져 과거 결정을 다른 기준으로 해석하게 된다.
      </p>
      <ExplainedFormula
        question="인증서에 서명한 위원들의 투표권이 강한 정족수를 채웠을까?"
        idea={<>먼저 네트워크·회차·기준점·결정 내용과 집계 서명이 모두 같은 합의를 가리키는지 검증한다. 그 회차의 표에서 유효한 서명자마다 투표권을 한 번만 더한다. 합계가 전체 투표권의 2/3를 올림한 값 이상이면 강한 정족수를 채운다.</>}
        formula={String.raw`q(C_i)=\sum_{v\in Signers(C_i)}w_i(v),\qquad q(C_i)\ge\left\lceil\frac{2W_i}{3}\right\rceil`}
        mobileFormula={String.raw`\begin{gathered}q(C_i)=\sum_{v\in Signers(C_i)}w_i(v)\\[3pt]q(C_i)\ge\left\lceil\frac{2W_i}{3}\right\rceil\end{gathered}`}
        annotatedFormula={String.raw`\begin{gathered}\underbrace{q(C_i)}_{\text{서명자 투표권 합}}=\sum_{v\in Signers(C_i)}\underbrace{w_i(v)}_{\text{당시의 투표권}}\\[6pt]\underbrace{q(C_i)\ge\left\lceil\frac{2W_i}{3}\right\rceil}_{\text{강한 정족수 조건}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{v\in Signers(C_i)}w_i(v)`, annotation: ["유효한 서명자마다 투표권을 한 번씩 더한다.", "가중치는 해당 회차의 표 PT_i에서 읽는다.", "현재 81이어도 PT_i에서 79면 79를 쓴다."] },
          { expression: String.raw`\left\lceil\frac{2W_i}{3}\right\rceil`, annotation: ["W_i=120이면 문턱은 ceil(240/3)=80이다.", "q=79는 문턱에 못 미친다.", "q=80부터 강한 정족수를 채운다."] },
        ]}
        terms={[
          { symbol: "C_i", name: "회차별 인증서", description: "i회차의 기준점과 결정, 부가 데이터와 서명 근거를 담는다." },
          { symbol: "w_i(v)", name: "당시 투표권", description: "i회차 투표권 표에서 참여자 v에게 부여한 가중치다." },
          { symbol: "W_i", name: "전체 투표권", description: "같은 표에서 투표 자격이 있는 위원들의 투표권을 모두 더한 값이다." },
          { symbol: "q(C_i)", name: "서명자의 투표권 합계", description: "유효한 인증서 서명자의 투표권을 중복 없이 더한 값이다." },
        ]}
        assumptions={[
          "인증서와 투표권 표는 같은 네트워크, 회차, 설정 명세 버전에 속한다.",
          "서명자의 위원 자격, 서명 키와 집계 서명, 서명자 중복 여부를 확인한다.",
          "비잔틴 위원들의 투표권은 프로토콜에서 정한 허용 한계인 1/3 미만이다.",
          "정족수를 채운 인증서는 GPBFT 결정의 근거다. 애플리케이션에서 거래 실행이 성공했다는 사실까지 증명하지는 않는다.",
        ]}
        interpretation="W_i=120이면 문턱은 ceil(240/3)=80이다. q=79는 통과하지 못하고 q=80부터 통과한다. 현재 표로 81이어도 PT_i에서 79라면 과거 인증서는 강한 정족수를 채우지 못했다."
      />
      <div id="paper-fip86-f3">
        <CitationBlock source="FIP-0086 — Fast Finality in Filecoin" citeKey={1} href={FIP_0086}>
          <p><strong>문제</strong> 기대 합의에서는 블록이 더 쌓여 거래의 확신이 높아지기까지 오래 걸릴 수 있다. 더 빨리 검증할 수 있는 확정 지점으로 이를 보완한다.</p>
          <p><strong>기여</strong> EC와 F3가 주고받는 값, GPBFT 인증서, 투표권 표의 변경과 동기화, 확정된 구간을 지키는 체인 선택 규칙을 정한다.</p>
          <p><strong>전제</strong> 비잔틴 참여자의 QAP가 1/3 미만이고 위원회와 설정 명세의 버전, EC 호환 조건과 네트워크 시간 조건이 맞아야 한다.</p>
          <p><strong>근거 범위</strong> 최종 FIP 리비전 c856d99에 명시한 F3의 동작과 배포 모형을 다룬다.</p>
          <p><strong>한계</strong> 일정한 지연 시간에 대한 서비스 수준 협약(SLA)이나 현재 Go API의 세부 동작을 보장하지 않는다. F3가 멈춰도 EC 헤드가 자동으로 확정되지는 않는다.</p>
        </CitationBlock>
      </div>
    </section>

    <section id="cert-sync" className="space-y-6">
      <p className="text-sm font-semibold text-primary">02 · 인증서 동기화와 체인 선택</p>
      <h2 className="mt-2 text-2xl font-bold">인증서와 투표권 표를 한 회차씩 확인한다</h2>
      <CertificateCatchupViz />
      <p>
        최신 인증서 한 장과 집계 서명만 받아서는 서명자가 누구인지 판단할 믿을 만한 표가 없다. 뒤처진 노드는 이미 신뢰한 인증서 Cᵢ와 다음 회차를 검증할 투표권 표에서 시작한다.
      </p>
      <p>
        먼저 다음 회차 번호와 네트워크, 기준점의 연결 관계, 결정한 체인과 부가 데이터를 확인한다. 해당 회차의 투표권 표로 서명과 정족수를 검증한다. 검증한 인증서에 담긴 변경분을 적용해 다음 표를 만든 뒤에야 그다음 인증서를 검사한다.
      </p>
      <p>
        중간 회차가 빠졌거나 오래된 표가 섞였으면 마지막으로 신뢰한 상태에서 멈춘다.
      </p>
      <ForkChoiceFenceViz />
      <p>
        첫 절의 송금 예시에서는 인증서 C42로 T101까지 확정했다. 이번에는 B→C까지만 확정한 별도 예를 보자. D와 D′는 모두 C를 잇지만 X는 C를 포함하지 않는다. 이때는 X의 가중치가 가장 커도 선택할 수 없다.
      </p>
      <ExplainedFormula
        question="확정 지점 F가 생긴 뒤 EC는 어떤 순서로 체인의 끝을 고를까?"
        idea={<>각 후보가 F와 그 앞의 기록을 정확히 포함하는지 먼저 확인한다. 통과한 유효한 갈래 중에서만 EC 가중치가 가장 큰 갈래를 고른다. 가중치가 아무리 커도 F와 충돌하는 갈래는 제외한다.</>}
        formula={String.raw`Head=\underset{B\in Valid:\;F\preceq B}{\operatorname{argmax}}\;W_{EC}(B)`}
        mobileFormula={String.raw`\begin{gathered}Head=\\\underset{\substack{B\in Valid\\ F\preceq B}}{\operatorname{argmax}}\;W_{EC}(B)\end{gathered}`}
        annotatedFormula={String.raw`Head=\underbrace{\underset{B\in Valid:\;F\preceq B}{\operatorname{argmax}}}_{\text{F를 잇는 갈래만}}\;\underbrace{W_{EC}(B)}_{\text{EC 가중치 최대}}`}
        operations={[
          { expression: String.raw`F\preceq B`, annotation: ["B가 F까지 같은 기록을 포함하는지 본다.", "앞 구간의 식별값을 정확히 대조한다.", "F=C면 C와 충돌하는 X(130)는 제외한다."] },
          { expression: String.raw`W_{EC}(B)`, annotation: ["확정 구간을 지킨 갈래끼리만 비교한다.", "C→D=100, C→D′=110이면 D′가 헤드다."] },
        ]}
        terms={[
          { symbol: "F", name: "최근 확정 지점", description: "연속으로 검증한 인증서의 마지막 결정이 고정한 체인 앞 구간의 끝이다." },
          { symbol: "F\\preceq B", name: "앞 구간의 일치", description: "식에서 B는 후보 갈래 전체다. F까지의 기록과 식별값을 정확히 포함해야 한다." },
          { symbol: "Valid", name: "유효한 후보", description: "기대 합의의 전체 검증을 통과한 갈래들이다." },
          { symbol: "W_{EC}(B)", name: "EC 체인 가중치", description: "확정 구간을 지킨 갈래 중에서 헤드를 고르는 기존 EC 점수다." },
        ]}
        assumptions={[
          "신뢰한 기준점부터 F까지 인증서와 회차별 투표권 표를 검증했다.",
          "높이가 같아도 앞 구간이 다를 수 있으므로 체인 키와 식별값까지 정확히 대조한다.",
          "후보 갈래는 EC의 전체 검증을 통과했다.",
          "F 뒤에서는 헤드가 바뀔 수 있다. 외부 처리를 허용하려면 애플리케이션 상태 영수증도 확인한다.",
        ]}
        interpretation="F=C이고 C→D의 가중치가 100일 때, C와 충돌하는 X는 가중치가 130이어도 후보에서 빠진다. C→D와 C→D′의 가중치가 각각 100과 110이면 두 갈래를 비교해 D′를 헤드로 고를 수 있다."
      />
      <div id="paper-gof3-cert-v0815">
        <CitationBlock source="go-f3 v0.8.15 — certificate validation and store" citeKey={2} type="code" href={GO_F3_CERTS}>
          <p><strong>문제</strong> 뒤처진 노드는 다른 노드가 보내 준 인증서를 그대로 믿지 않고 위원회와 확정된 체인의 변화를 따라가야 한다.</p>
          <p><strong>기여</strong> 회차가 이어지는지 확인하고 기준점, ECChain과 당시 위원회의 서명을 검증한다. 투표권 표의 변경분과 CID를 다음 회차에 연결한다.</p>
          <p><strong>전제</strong> go-f3 v0.8.15 커밋 a1f286d와 신뢰할 수 있는 첫 인증서·투표권 표, 네트워크 이름을 고정한다.</p>
          <p><strong>근거 범위</strong> 지정한 버전의 <code>certs.go</code>와 <a className="underline" href={GO_F3_CERTSTORE}>certstore</a>에서 인증서를 검증하고 저장하는 경로를 다룬다.</p>
          <p><strong>한계</strong> 다른 노드가 언제든 응답한다는 보장은 없다. 처음에 무엇을 신뢰할지와 애플리케이션이 상태 변경을 실행했는지도 따로 확인한다.</p>
        </CitationBlock>
      </div>
      <div id="paper-lotus-f3-v1383">
        <CitationBlock source="Lotus v1.38.3 — chain/lf3 integration" citeKey={3} type="code" href={LOTUS_LF3}>
          <p><strong>문제</strong> Lotus의 EC 체인과 파워 상태, API를 외부 go-f3 모듈의 시작부터 종료까지 일관되게 연결해야 한다.</p>
          <p><strong>기여</strong> 설정 명세와 EC 어댑터를 연결하고 투표권 표와 인증서를 조회한다. 합의 참여를 시작하고 끝내는 과정도 구현한다.</p>
          <p><strong>전제</strong> Lotus v1.38.3 커밋 29d72bd와 호환되는 go-f3, 설정과 네트워크 활성화 조건을 사용한다.</p>
          <p><strong>근거 범위</strong> 해당 Lotus F3 어댑터와 노드 내부 API를 연결하는 부분만 다룬다.</p>
          <p><strong>한계</strong> 이 코드는 FIP의 정확성을 증명하지 않는다. 배포마다 다른 설정 명세와 후속 브리지 작업의 안전성도 별도로 확인해야 한다.</p>
        </CitationBlock>
      </div>
    </section>

    <section id="release" className="space-y-6">
      <p className="text-sm font-semibold text-primary">03 · 확정 지연과 외부 처리 조건</p>
      <h2 className="mt-2 text-2xl font-bold">EC가 진행해도 F3의 확정 지점은 멈춰 있을 수 있다</h2>
      <ReleaseStatusViz />
      <p>F3 참여자들이 멈추거나 인증서 전파가 중단돼도 EC는 새 헤드를 고를 수 있다. 운영 화면에 EC 높이만 표시하면 사용자는 새 블록까지 확정됐다고 오해하기 쉽다.</p>
      <p>현재 EC 높이(<code>ec_head_height</code>), 마지막 F3 회차(<code>latest_f3_instance</code>), 확정 시점(<code>finalized_epoch</code>), 인증서가 나온 뒤 지난 시간과 동기화 오류를 각각 표시한다. 출금이나 브리지의 확정 지점을 이용하는 작업은 인증서와 애플리케이션 상태 영수증이 모두 맞을 때만 허용한다.</p>
      <p>
        노드를 처음 시작하는 시험에서 오래된 투표권 표, 빠진 회차, 다른 네트워크, 끊긴 기준점 연결, 유효하지 않은 집계 서명을 한 가지씩 재현한다. 하나라도 발견하면 마지막으로 신뢰한 인증서에서 멈춘다. 다른 노드에 요청하되 재시도 횟수를 제한한다. 최신 인증서 한 장을 강제로 받아들이지 않는다.
      </p>
      <p>
        체인 선택 시험에서는 확정 지점 C와 충돌하는 더 무거운 갈래 X를 제외하고 C를 잇는 D와 D′만 가중치로 비교한다. 되돌릴 수 있는 것은 아직 외부에서 처리하지 않은 로컬 후보와 캐시뿐이다. 이미 확정된 구간은 되돌리지 않는다.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <aside className="rounded-lg border border-border p-4">
          <h3 className="font-semibold">통과 기록</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">신뢰한 기준점, 연속한 회차, 인증서 요약값, 투표권 표의 CID, 확정 구간과 애플리케이션 상태 루트를 남긴다.</p>
        </aside>
        <aside className="rounded-lg border border-border p-4">
          <h3 className="font-semibold">중단 조건</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">인증서의 적용 범위·서명·투표권 표·기준점 중 하나라도 맞지 않으면 멈춘다. F3 확정 지연이 서비스 수준 목표(SLO)를 넘거나 헤드 후보가 확정 구간을 벗어나도 멈춘다.</p>
        </aside>
      </div>
      <h3 className="text-xl font-semibold">송금 기록으로 풀어 보는 10문제</h3>
      <p>기초 6문제에서는 후보와 기준점의 차이, F3가 멈춘 상태, 회차별 위원회, 인증서 검증에 필요한 정보, 투표권 표의 변경분과 체인 선택 조건을 확인한다.</p>
      <p>심화 4문제에서는 오래된 표와 빠진 회차를 처리하는 방법, 확정 지연에 대응하는 기준, 확정 지점과 충돌하는 무거운 갈래를 제외하는 시험, 노드가 처음 시작해 외부 처리를 허용하기까지의 시험을 설계한다. 어느 기록부터 신뢰하고 실패하면 어떻게 할지까지 설명해 본다.</p>
    </section>
  </article>
  <CodeSidebar
    codeRefKey={sidebar.codeRefKey}
    codeRef={sidebar.codeRef}
    onClose={sidebar.close}
    onNavigate={sidebar.navigate}
    codeRefs={codeRefs}
    fileTrees={{ "go-f3": f3Tree }}
    projectMetas={{
      "go-f3": {
        id: "go-f3",
        label: "go-f3 · Go",
        badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
      },
    }}
  />
  </>;
}
