import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_3, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import DefiDexLocator, { DefiDexMapReturn } from "../DefiDexLocator";
import { AuthorityViz, DydxOrderLifecycleViz, OrderPathViz } from "./viz/ModernDydxViz";
import IndexerReplayViz from "./viz/IndexerReplayViz";
import { officialDydxCodeRefs } from "./officialCodeRefs";
import { dydxTree } from "./fileTrees";

const COMMIT = "5935cb7c5dd684b17836e75093fc5c3ca5019ea3";
const SOURCE = `https://github.com/dydxprotocol/v4-chain/tree/${COMMIT}`;
const RELEASE = "https://github.com/dydxprotocol/v4-chain/releases/tag/protocol%2Fv9.7.1";

export default function ModernDydxArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">

        <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">주문이 접수된 뒤 언제 잔액이 바뀔까?</h2>
        <DydxOrderLifecycleViz />
        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">앨리스(Alice)는 101에 10계약을 사겠다고 하고 밥(Bob)은 100에 6계약을 팔겠다고 한다. 두 주문이 한 검증자의 주문장에 도착한 뒤 누가 체결 후보를 만들고 검사할까? 프로그램이 결과를 실행하고 블록을 확정한 뒤 조회 화면에 표시할 때까지 따라가 보자.</p>

        <p className="text-lg leading-8"><strong>dYdX에서 같은 주문을 보고도 서로 다른 답을 얻을 수 있다.</strong> 각 노드는 메모리 주문장(MemClob)을 관리하고 제안자는 처리할 작업을 대기열에 담는다. 합의로 확정한 상태와 조회용 인덱서가 PostgreSQL에 만든 장부도 관리하는 주체와 복구 방법이 다르다.</p>
        <p>CometBFT가 제안을 결정하고 Cosmos SDK가 상태를 확정하는 과정은 <Link to="/cs/blockchain/cometbft-abci" className="font-bold text-primary hover:underline">ABCI++</Link>와 <Link to="/cs/blockchain/cosmos-sdk" className="font-bold text-primary hover:underline">Cosmos SDK</Link>에서 다뤘다. 여기서는 dYdX Chain <code>protocol/v9.7.1</code>의 주문 종류와 지정가 주문장(CLOB)의 작업이 그 과정에 어떻게 들어가는지 살펴본다.</p>
        <DefiDexLocator
          currentSlug="dydx"
          region="주문 접수·작업 제안·합의와 실행·조회 장부"
          question="앨리스의 매수 주문과 밥의 매도 주문은 언제 모든 검증자가 인정하는 체결로 바뀔까?"
        />
        <ContentBoundary article="dydx" />
      </section>

      <section id="orderbook-architecture" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">주문 종류에 따라 보관할 곳과 만료 기준이 달라진다</h2>
        <OrderPathViz />
        <p>단기 주문은 <code>OrderFlags=0</code>이고 블록 높이로 만료 시점을 정한다. CheckTx 검사를 통과하면 각 노드가 메모리 주문장에 넣고 이웃에게 전한다. 장기 주문, 조건부 주문, 시간 가중 평균 가격(TWAP) 주문은 상태를 저장하는 주문이다. 키와 값으로 이뤄진 저장소(KV)에 보관하다가 실행할 수 있을 때 메모리 주문장에도 반영한다.</p>
        <p>한 노드가 접수했다고 해서 블록에 실리거나 체결됐다는 뜻은 아니다. 노드마다 단기 주문을 받은 순서가 달라 잠시 주문장이 서로 달라지기도 한다. v9.7.1은 단기 주문도 CheckTx에서 계정 순자산 등급에 따른 한도를 검사하도록 고쳤다. 이 검사를 통과해도 정산은 아직 남아 있다.</p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="OrderId로 주문의 보관 방식을 고르는 코드" onClick={() => sidebar.open("dydx-order-flags", officialDydxCodeRefs["dydx-order-flags"])} />
        </div>
        <aside className="border-l-2 border-destructive/70 pl-4 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">분류 검사</strong> v9.7.1의 <code>x/clob/types</code> 공식 테스트는 0부터 512까지 살핀다. 0·32·64·128·256 이외의 값을 단기 주문이나 상태를 보존하는 주문으로 잘못 분류하지 않는지 확인한다. 같은 순서로 정렬하는 보조 함수에 중복 OrderId를 넣으면 panic이 나면서 즉시 실패한다.</aside>
      </section>

      <section id="matching-engine" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">남은 주문이 8계약과 5계약이면 얼마나 체결할 수 있을까?</h2>
        <ShortExplainer spec={SECTION_3} />
        <ExplainedFormula
          question="앨리스와 밥의 주문에서 체결 후보는 몇 계약일까?"
          idea={<>매수 한도가 매도 한도 이상이면 가격 조건이 맞는다. 양쪽 주문에서 이미 체결된 양을 빼고 두 잔량 중 작은 쪽을 상한으로 삼는다.</>}
          formula={String.raw`p_{bid}\ge p_{ask},\qquad q_{candidate}=\min(q_{bid}-f_{bid},\;q_{ask}-f_{ask})`}
            mobileFormula={String.raw`\begin{aligned}
p_{bid}&\ge p_{ask},\\
q_{candidate}&=\min(q_{bid}-f_{bid},\\
&\qquad q_{ask}-f_{ask}).
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
\underbrace{101\ge100}_{\text{가격 조건}} &\\
q_{candidate}&=\min(\underbrace{10-2}_{\text{앨리스 잔량 8}},\underbrace{6-1}_{\text{밥 잔량 5}})\\
&=\underbrace{5}_{\text{후보 상한}}.
\end{aligned}`}
          operations={[
            { expression: String.raw`101\ge100`, annotation: ["앨리스가 낼 수 있는 최고 가격이 밥이 받을 최저 가격보다 높아 두 주문의 가격이 맞는다."] },
            { expression: String.raw`10-2=8`, annotation: ["앨리스의 10계약 중 2계약이 이미 체결돼 8계약이 남았다."] },
            { expression: String.raw`6-1=5`, annotation: ["밥의 6계약 중 1계약이 이미 체결돼 5계약이 남았다."] },
            { expression: String.raw`\min(8,5)=5`, annotation: ["최대 5계약이지만 담보와 포지션, 보유량을 줄이는 주문인지 여부(reduce-only), 요청 빈도 제한도 확인해야 한다."] },
          ]}
          terms={[
            { symbol: String.raw`p_{bid},p_{ask}`, name: "지정 가격", description: "매수자가 낼 최대 가격과 매도자가 받을 최소 가격이다." },
            { symbol: String.raw`q_{bid},q_{ask}`, name: "주문 수량", description: "각 주문의 처음 수량을 정수 단위로 나타낸 값이다." },
            { symbol: String.raw`f_{bid},f_{ask}`, name: "누적 체결량", description: "해당 주문에 이미 누적된 체결 수량이다." },
            { symbol: String.raw`q_{candidate}`, name: "체결 후보의 상한", description: "두 주문의 잔량만으로 계산한 최대 체결 가능량이다." },
          ]}
          assumptions={[
            "가격과 수량이 시장의 호가 단위, 수량 단위와 정수 단위 조건에 맞는다고 가정한다.",
            "두 주문 모두 만료되거나 취소되지 않았고 같은 주문장의 같은 거래쌍을 가리킨다.",
            "실제 체결 가격, 유동성을 공급하거나 가져가는 역할(maker와 taker), 수수료는 이 식만으로 정할 수 없다.",
            "FinalizeBlock에서 프로그램을 실행할 때 담보와 포지션의 변화를 따로 검사해야 한다.",
          ]}
          interpretation="5계약이 체결되면 밥의 잔량이 먼저 0이 된다. 실행까지 성공하면 누적 체결량은 앨리스가 7, 밥이 6이다. 위험 검사를 통과하지 못하면 이 계산만으로 체인에 체결 기록이 생기지 않는다."
        />
        <p>각 노드의 체결 엔진은 거래할 수 있는 물량을 찾고 작업 대기열을 만든다. 이번 블록의 제안자는 그 대기열에서 단기 주문 등록, 체결, 제거 등의 작업을 꺼내 <code>MsgProposedOperations</code>로 묶는다. 다른 검증자가 검사하고 프로그램이 실행할 후보이므로 이 목록만 보고 체결을 확정할 수 없다.</p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="PrepareProposal에서 작업을 넣는 순서" onClick={() => sidebar.open("dydx-prepare-proposal", officialDydxCodeRefs["dydx-prepare-proposal"])} />
        </div>
      </section>

      <section id="cosmos-integration" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">제안을 받아들인 뒤에도 체결 조건을 검사한다</h2>
        <AuthorityViz />
        <p>검증자의 <code>ProcessProposalHandler</code>는 제안의 바이트를 읽어 트랜잭션 순서와 프로그램이 삽입해야 하는 필수 메시지, 중복 여부, <code>ValidateBasic</code> 결과를 검사한다. REJECT가 나오면 해당 제안을 합의 후보에서 뺀다. ACCEPT가 나와도 5계약만큼 잔액과 포지션이 바뀌었다는 뜻은 아니다.</p>
        <p>결정된 블록을 <code>FinalizeBlock</code>에서 실행할 때 <code>ProposedOperations</code> 처리기가 <code>ProcessProposerOperations</code>를 호출한다. 여기서 작업 순서와 남은 체결 가능량을 확인하고 담보와 포지션의 변화를 상태에 반영한다. 실행과 블록 저장이 끝나야 잔액과 포지션, 체결량이 확정된다.</p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="ProcessProposal ACCEPT·REJECT" onClick={() => sidebar.open("dydx-process-proposal", officialDydxCodeRefs["dydx-process-proposal"])} />
          <CodeViewButton label="FinalizeBlock에서 작업을 실행하는 순서" onClick={() => sidebar.open("dydx-proposed-operations", officialDydxCodeRefs["dydx-proposed-operations"])} />
        </div>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["해석 실패", "ProcessProposal", "REJECT", "상태 변경 없음"],
            ["필수 거래 순서 오류", "ProcessProposal", "REJECT", "다른 제안 필요"],
            ["담보·작업 오류", "FinalizeBlock", "execution error", "정산 미완료"],
            ["인덱서 중단", "파생 계층", "API stale", "체인 확정 기록 유지"],
          ].map(([cause, stage, result, state]) => (
            <div key={cause} className="min-w-0 bg-background p-4">
              <strong className="break-keep text-xs">{cause}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">지점 · {stage}</p>
              <p className="mt-1 text-xs leading-5 text-primary">{result}</p>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">{state}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="indexer" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록 기록으로 조회 화면을 다시 만든다</h2>
        <IndexerReplayViz />
        <p>프로토콜은 거래마다 발생한 이벤트에 세부 유형, 버전, 바이트, 블록 안의 순서를 붙여 임시 저장소에 모은다. EndBlocker에서 <code>ProduceBlock</code>이 한 블록의 이벤트를 묶으면 전송기가 인덱서로 보낸다. 인덱서는 이를 주문, 체결, 계정, 시세 조회 화면에 맞게 정리한다.</p>
        <p>이벤트가 늦게 오거나 두 번 오기도 하고 순서가 뒤바뀌기도 한다. 저장 형식을 바꿔야 할 때도 있다. 블록의 높이와 해시, 트랜잭션과 이벤트의 순번, 버전을 함께 저장하면 중복을 걸러 내고 중단된 지점부터 다시 처리할 수 있다.</p>
        <p>조회용 장부를 비워도 보관한 원본 이벤트로 같은 결과를 다시 만들 수 있어야 한다. 인덱서 API의 응답에 이의가 생기면 체인에 확정된 상태와 이벤트를 기준으로 대조한다.</p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="버전이 붙은 인덱서 이벤트" onClick={() => sidebar.open("dydx-indexer-event", officialDydxCodeRefs["dydx-indexer-event"])} />
        </div>
        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">[M] 원문에서 확인한 범위</strong> macOS arm64, Go 1.26.2에서 <code>protocol/v9.7.1</code>의 <code>./x/clob/types</code>와 <code>./app/process</code> 테스트를 <code>GOMAXPROCS=2</code>, <code>-p 1</code>로 실행해 모두 통과했다. 첫 실행은 188.26초, 최대 RSS는 1,619,886,080바이트, 스왑 사용량은 0이었다. 실제 검증자 네트워크에서 거래 성능을 측정하거나 5계약의 정산을 끝까지 실행했다는 주장은 아니다.</aside>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공개 코드와 두 가지 테스트로 어디까지 확인했을까?</h2>
        <ShortExplainer spec={SECTION_6} />
        <div id="paper-dydx-protocol-v971">
          <CitationBlock type="code" citeKey={1} source="dydxprotocol/v4-chain · protocol/v9.7.1 · commit 5935cb7" href={SOURCE}>
            <p><strong>문제</strong> 각 노드의 주문장에서 본 주문을 합의할 수 있는 작업으로 바꾸고 프로그램의 상태에 반영해야 한다.</p>
            <p><strong>주요 기여</strong> OrderId 구분값, PrepareProposal과 ProcessProposal, 주문장 처리기, 버전이 붙은 인덱서 이벤트의 소스 코드를 함께 제공한다.</p>
            <p><strong>전제</strong> v9.7.1에서 쓰는 Cosmos SDK와 CometBFT의 분기 버전, 모듈 순서, 시장과 하위 계정 상태를 기준으로 한다.</p>
            <p><strong>근거 범위</strong> 지정한 판본의 소스 코드와 두 패키지의 공식 테스트에서 확인한 범위까지다.</p>
            <p><strong>한계</strong> 각 노드가 가격과 시간 순으로 주문을 정렬해도 모든 주문의 도착 순서가 공정하다는 보장은 없다. 단위 테스트 통과만으로 메인넷 운영의 안정성을 판단할 수도 없다.</p>
          </CitationBlock>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">2026-09-14 공개된 v9.7.1부터는 단기 주문의 순자산 등급별 한도를 CheckTx에서 검사한다. 이후 main 브랜치에서 요청 빈도 제한을 바꾼 내용은 이 버전의 설명에 넣지 않았다.{" "} <a href={RELEASE} className="font-bold text-primary hover:underline">v9.7.1 릴리스 보기</a></p>
      </section>

      <DefiDexMapReturn
        currentSlug="dydx"
        closure="노드의 메모리 주문장에 모인 주문에서 제안자가 작업 후보를 만든다. 검증자가 제안 형식을 검사해도 프로그램 실행과 블록 저장이 끝나야 정산이 확정된다. 인덱서는 이 결과를 조회하기 편한 모양으로 다시 정리한다."
      />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={officialDydxCodeRefs}
        fileTrees={{ dydx: dydxTree }}
        projectMetas={{
          dydx: {
            id: "dydx",
            label: "dydxprotocol · v4-chain protocol/v9.7.1",
            badgeClass: "border-sky-500 bg-sky-500/10 text-sky-700",
          },
        }}
      />
    </article>
  );
}
