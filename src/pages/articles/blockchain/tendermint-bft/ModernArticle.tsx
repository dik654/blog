import ShortExplainer from "@/components/viz/ShortExplainer";
import { VOTES, WAIT } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { TendermintFailureTable, TendermintLockTraceViz, TendermintRoundViz } from "./viz/ModernTendermintViz";
import QuorumOverlapViz from "./viz/QuorumOverlapViz";

export default function ModernTendermintArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3"><p className="text-sm font-semibold text-primary">Tendermint · 블록 한 칸을 정하는 과정</p><h2 className="text-3xl font-bold tracking-tight">제안자가 바뀌어도 어떻게 한 블록만 결정할까?</h2></header>
        <TendermintRoundViz />

      <p className="text-lg leading-8 text-foreground/90">
        Tendermint에서는 검증자들이 같은 블록에 보낸 1차 투표가 잠금의 근거가 된다. 그 근거를 확인한 검증자들은 해당 블록에 잠기고 2차 투표를 보낸다. 같은 라운드에서 그 블록을 지지한 2차 투표가 전체 투표권의 3분의 2를 넘어야 블록을 결정한다. 제안자가 멈춰 다음 라운드로 넘어가도 잠금은 남는다.
      </p>
      <p>
        높이 120에 블록 X를 제안했다고 하자. 지금 채울 블록의 위치를 높이(<em>height</em>)라고 한다. 이 자리를 채우지 못해 제안자를 바꾸며 다시 시도한 횟수가 라운드(<em>round</em>)다. 단계(<em>step</em>)를 보면 지금 제안을 기다리는지, 1차 투표나 2차 투표를 기다리는지 알 수 있다.
      </p>

      <aside className="border-l-2 border-primary bg-primary/5 p-5 text-sm leading-6"><strong>두 투표의 역할</strong>{" "}1차 투표가 정족수를 채우면 잠금을 걸거나 바꿀 근거가 생긴다. 2차 투표가 정족수를 채우면 블록을 결정할 수 있다. 라운드가 바뀌거나 대기 시간이 끝났다는 이유만으로 잠금을 바꿀 수는 없다.</aside>
    </section>

    <section id="protocol" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">01 · 두 번의 투표</p><h2 className="mt-2 text-2xl font-bold">nil은 “지금은 특정 블록을 지지하지 않는다”는 표다</h2></header>
        <ShortExplainer spec={VOTES} />

      <p>정해진 제안자가 블록을 보내면 검증자는 그 제안이 애플리케이션 규칙에 맞고 자신의 잠금과도 양립하는지 살핀다. 두 조건이 맞으면 그 블록에 1차 투표(<em>prevote</em>)를 한다. 제안이 늦거나 잘못됐고 지켜야 할 잠금도 없을 때는 nil에 1차 투표를 한다. 이번 라운드에서 특정 블록을 지지할 근거가 없다는 뜻이다. 이 표로 빈 블록을 확정할 수는 없다.</p>
      <p>같은 높이와 라운드에서 블록 B를 지지한 1차 투표가 전체 투표권의 3분의 2를 넘으면 잠금 변경 증명(Proof of Lock Change, PoLC)이 생긴다. 이 증거를 본 검증자는 B에 잠기고 B에 2차 투표(<em>precommit</em>)를 한다. 같은 라운드에서 B에 보낸 2차 투표도 3분의 2를 넘으면 B를 결정한다. 다른 체인이나 단계에서 표를 재사용할 수 없도록 체인 ID, 높이, 라운드, 투표 종류와 블록 ID를 함께 서명한다.</p>
      <ExplainedFormula question="검증자마다 투표권이 다르면 3분의 2를 넘었는지 어떻게 알까?" idea={<>유효한 서명을 보낸 검증자마다 투표권을 한 번씩 더한다. 서명 키가 몇 개인지만 세면 검증자별 차이를 놓친다. 경곗값을 반올림하지 않도록 양변에 3을 곱해 정수끼리 비교한다.</>} formula={String.raw`3W_{signed}>2W_{total}`}
      annotatedFormula={String.raw`\underbrace{3W_{signed}}_{\text{서명 power×3}}>\underbrace{2W_{total}}_{\text{전체 power×2}}`}
      operations={[
          { expression: String.raw`3W_{signed}`, annotation: ["서명한 검증자들의 투표권을 중복 없이 더하고 3을 곱한다.","전체 투표권이 100이면 키가 80개라도 투표권 합이 60인 경우 정족수를 채우지 못한다."] },
          { expression: String.raw`2W_{total}`, annotation: ["전체 투표권을 더해 2를 곱한다.","전체가 100이면 67은 201>200이므로 통과하고 66은 198에 그쳐 탈락한다."] },
        ]} terms={[{symbol:"W_{signed}",name:"서명한 투표권",description:"체인과 높이, 라운드, 투표 종류, 블록 ID가 모두 같은 표에 유효한 서명을 한 검증자들의 투표권 합이다. 한 검증자는 한 번만 센다."},{symbol:"W_{total}",name:"전체 투표권",description:"해당 높이에 적용하는 검증자 집합의 투표권을 모두 더한 값이다."},{symbol:"3,2",name:"정수 비교",description:"소수점이나 반올림 없이 3분의 2를 넘었는지 비교하려고 양쪽에 곱하는 수다."}]} assumptions={["같은 검증자의 투표권은 한 번만 더한다.","해당 높이의 검증자 집합과 투표권을 기준으로 삼는다.","서명과 체인 ID, 투표 종류, 높이와 라운드, 블록 ID를 모두 검증한다.","규칙을 어길 수 있는 비잔틴(Byzantine) 검증자의 투표권은 전체의 3분의 1 미만이라고 가정한다."]} interpretation="전체 투표권이 100이면 67은 통과하고 66은 부족하다. 검증자마다 투표권이 다를 수 있으므로 이들의 투표권 합으로 판정한다." />
      <div id="paper-tendermint-original"><CitationBlock source="Jae Kwon — Tendermint: Consensus without Mining" citeKey={1} href="https://tendermint.com/static/docs/tendermint.pdf"><p><strong>문제:</strong> 작업 증명(PoW) 채굴 없이도 비잔틴 장애를 견디면서 블록체인 원장의 결정을 확정할 수 있어야 한다.</p><p><strong>기여:</strong> 부분 동기 환경에서 비잔틴 검증자의 투표권이 1/3 미만일 때 라운드별로 블록체인 합의를 진행하는 초기 설계를 제시했다.</p><p><strong>전제와 범위:</strong> 2014년 초안 v0.6은 초기 설계를 보여 준다. 문서 자체에도 내용이 오래됐다는 표시가 있다. 현재 CometBFT의 통신 형식과 ABCI++, 상태 전이 규칙을 확인할 때는 이 초안을 기준으로 삼지 않는다.</p></CitationBlock></div>
    </section>

    <section id="locking" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">02 · 라운드를 건너는 잠금</p><h2 className="mt-2 text-2xl font-bold">새 제안만 보고 잠금을 버리면 결정이 둘로 갈릴 수 있다</h2></header>
        <TendermintLockTraceViz />

      <p>같은 높이와 라운드에서 특정 블록이나 nil에 모인 1차 투표가 전체 투표권의 3분의 2를 넘으면 그 표 묶음이 PoLC가 된다. 0라운드에서 A의 PoLC를 보고 A에 잠긴 검증자는 1라운드에 제안자가 근거 없이 B를 보내도 A를 지킨다. B로 바꾸려면 기존 잠금 라운드보다 높고 현재 라운드보다 낮은 라운드에서 B가 얻은 PoLC를 실제 표와 함께 확인해야 한다.</p>

      <QuorumOverlapViz />
      <p>이 조건이 왜 필요할까? 블록 하나를 이미 결정했다면 그 블록의 2차 투표 정족수와 충돌하는 블록의 1차 투표 정족수에는 정직한 검증자의 투표권이 반드시 겹친다. 이 검증자는 더 높은 라운드에서 정당한 증거를 얻기 전까지 잠금을 지킨다. 그래서 충돌하는 블록은 정족수를 채우지 못한다. 아직 결정을 내리지 못한 채 잠금만 갈렸다면 더 높은 라운드의 PoLC를 전달해 이전 잠금을 안전하게 한 블록으로 모을 수 있다.</p>
      <div id="paper-cometbft-consensus"><CitationBlock source="CometBFT v0.38.25 Specification — Byzantine Consensus Algorithm" citeKey={2} href="https://github.com/cometbft/cometbft/blob/v0.38.25/spec/consensus/consensus.md"><p><strong>문제:</strong> 높이와 라운드, 단계에 따라 언제 제안하고 1차와 2차 투표를 할지, 언제 결정하거나 다음 라운드로 넘어갈지 구현할 수 있는 상태 기계로 표현해야 한다.</p><p><strong>기여:</strong> 3분의 2 초과 기준과 PoLC, 잠금을 바꾸는 규칙, 공통 종료 조건과 타임아웃의 의미를 명시했다.</p><p><strong>전제와 범위:</strong> v0.38.25 태그의 규격이다. 다른 버전의 코드도 같은 순서로 실행된다고 가정하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="comparison" className="space-y-6">
      <header><p className="text-sm font-semibold text-primary">03 · 느린 네트워크와 운영 경계</p><h2 className="mt-2 text-2xl font-bold">충돌은 막더라도 투표가 멈출 수 있다</h2></header>
        <ShortExplainer spec={WAIT} />

      <p>부분 동기 네트워크에서는 언젠가 통신 지연이 일정한 범위 안에 들어온다. 언제부터 그럴지(GST), 지연이 얼마나 길어질지 미리 알 수는 없다. GST 전에는 여러 라운드가 잇달아 시간 초과로 끝날 수 있다. 그동안에도 서로 충돌하는 두 블록을 결정하지 않는 안전성은 지켜야 한다. 통신이 안정된 뒤 충분한 투표권을 가진 정직한 검증자들이 온라인에 있고 유효한 제안이 제때 도착하면 1차와 2차 투표가 정족수를 채워 합의가 다시 진행될 수 있다.</p>
      <p>타임아웃이 너무 짧으면 통신 지연이 평소 수준이어도 제안자가 자주 바뀐다. 너무 길면 실제 장애를 발견한 뒤에도 오래 기다린다. 지연의 상한을 모를 때는 라운드가 오를수록 대기 시간을 늘려 적절한 값을 찾는다. 다만 전체 투표권의 3분의 1 이상이 오프라인이면 3분의 2를 넘길 수 없어 체인이 멈춘다. 진행을 멈출 수는 있어도 충돌하는 결정을 내려서는 안 된다.</p>
      <TendermintFailureTable />
      <p>Tendermint는 합의 알고리즘이고 CometBFT는 이를 실행하는 프로그램이다. 블록 순서를 정하더라도 ABCI++ 애플리케이션이 비결정적으로 계산하면 노드마다 결과가 달라질 수 있다. 외부 결제를 한 번만 처리한다는 보장도 없다. 배포한 버전의 합의 규칙과 모든 노드의 상태 해시가 일치하는지 확인한다. 외부에 영향을 미치는 작업은 발송 대기함(outbox)이나 멱등성 영수증으로 따로 관리한다.</p>
    </section>
  </article>;
}
