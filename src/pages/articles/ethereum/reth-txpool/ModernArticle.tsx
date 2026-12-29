import ShortExplainer from "@/components/viz/ShortExplainer";
import { VALID, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import RethTxpoolLocator, { RethTxpoolMapReturn } from "./RethTxpoolLocator";
import { rethTxpoolV281Tree } from "./fileTree";
import { RETH_TXPOOL_PROJECT_META, rethTxpoolCodeRefs } from "./modernCodeRefs";
import RethTxpoolLifecycleViz from "./viz/RethTxpoolLifecycleViz";
import TxStateBitsViz from "./viz/TxStateBitsViz";
import BestHeadsViz from "./viz/BestHeadsViz";
import ReorgOldOnlyViz from "./viz/ReorgOldOnlyViz";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">검사를 통과한 T7과 T8은 왜 다른 곳에서 기다릴까?</h2>
        <RethTxpoolLifecycleViz />
        <p className="text-lg leading-8">Alice가 보낸 T7과 T8, Bob이 보낸 T4가 차례로 도착했다. 규칙에 맞는 거래인데도 당장 실행할 수 있는 건 마지막에 온 T4뿐이다. T7은 수수료 한도가 낮고 T8은 그 T7을 기다려야 한다.</p>
        <RethTxpoolLocator current="reth-txpool" />
        <p className="leading-7">Reth는 아직 블록에 들어가지 않은 거래를 노드마다 따로 보관한다. 이 거래 대기열을 TxPool이라고 한다. 블록을 만드는 코드에는 지금 실행할 수 있는 거래 중 보낸 사람별로 가장 앞선 거래를 먼저 보여 준다.</p>
        <p className="text-sm text-muted-foreground">기준 체인에서 Alice의 다음 거래 순번인 논스는 7이다. 다음 블록의 기본 수수료는 가스당 42 gwei, T7이 낼 수 있는 한도는 40 gwei라고 하자. 설명을 위한 값이다. 실제 네트워크나 Reth의 기본 설정을 나타내지 않는다.</p>
      </section>

      <section id="validation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래 규칙을 어긴 경우와 계정을 읽지 못한 경우를 가린다</h2>
        <ShortExplainer spec={VALID} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["Valid", "거래의 형식과 보낸 사람의 현재 상태가 조건에 맞는다.", "분류에 필요한 자료와 함께 대기열로 넘긴다."],
            ["Invalid", "거래 종류와 포크, 순번과 잔액, 블롭 등의 규칙에 어긋난다.", "거래 해시와 거절 이유를 기록한다."],
            ["Error", "최신 상태를 읽을 수 없다.", "거래가 틀렸다고 단정하지 않는다."],
          ].map(([title, body, result]) => <div key={title} className="bg-background p-4"><strong className="text-sm text-primary">{title}</strong><p className="mt-2 text-xs leading-5">{body}</p><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{result}</p></div>)}
        </div>
        <p>Reth v2.8.1은 먼저 거래 종류와 포크, 크기와 가스 한도, 수수료 필드와 체인 식별자를 확인한다. 계정 상태를 읽기 전에도 알 수 있는 값이다. 그다음 최신 상태에서 보낸 사람의 순번과 잔액, 바이트코드를 살피고 블롭 거래에 딸린 별도 자료도 검사한다.</p>
        <p>규칙 위반은 <code>Invalid</code>, 자료를 가져오는 도중의 오류는 <code>Error</code>다. 두 검사를 통과한 경우에만 <code>Valid</code>가 된다.</p>
        <p>검사를 통과하면 그때 읽은 잔액과 순번, 거래가 들어온 경로에 따라 정한 전파 여부를 대기열로 넘긴다. <code>Valid</code>만으로는 다음 블록에 들어간다고 볼 수 없다. T7처럼 기본 수수료가 내려가기를 기다리는 경우도 있다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("validation-pipeline", rethTxpoolCodeRefs["validation-pipeline"])} /><span className="text-xs text-muted-foreground">eth.rs L401–435·L661–730 · 실제 검증 분기</span><CodeViewButton onClick={() => sidebar.open("validation-outcome", rethTxpoolCodeRefs["validation-outcome"])} /><span className="text-xs text-muted-foreground">pool/mod.rs L571–637 · Valid만 삽입</span></div>
      </section>

      <section id="classification" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래가 기다리는 이유에 따라 네 곳으로 나눈다</h2>
        <TxStateBitsViz />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5">
            <thead><tr className="text-muted-foreground"><th className="px-3 py-3">서브풀</th><th className="px-3 py-3">현재 부족한 조건</th><th className="px-3 py-3">예시</th><th className="px-3 py-3">조건이 바뀌면</th></tr></thead>
            <tbody>{[
              ["Pending", "앞 거래와 순번, 잔액과 가스, 수수료 조건을 모두 충족한다.", "Bob의 T4", "보낸 사람의 첫 후보로 나갈 수 있다."],
              ["BaseFee", "일반 거래의 한도가 다음 기본 수수료보다 낮다.", "T7 · 40 < 42", "기본 수수료가 내려가면 다시 본다."],
              ["Queued", "순번이 비거나 앞 거래가 대기 중이거나 잔액과 가스 조건이 맞지 않는다.", "T8은 T7을 기다린다.", "앞 거래와 계정 상태를 다시 확인한다."],
              ["Blob", "블롭 거래의 기본 수수료나 블롭 수수료, 앞 거래 등의 조건이 맞지 않는다.", "예시 블롭 거래 B9", "두 수수료와 계정 조건을 모두 확인한다."],
            ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p><code>TxState</code>는 각 조건을 비트 하나로 표시한다. <code>NO_NONCE_GAPS</code>는 순번이 비지 않았는지, <code>ENOUGH_BALANCE</code>는 잔액이 충분한지, <code>ENOUGH_FEE_CAP_BLOCK</code>은 한도가 기본 수수료를 감당할 수 있는지를 나타낸다. 이렇게 두면 새 블록의 영향을 받은 계정과 조건을 골라 다시 볼 수 있다.</p>
        <p>예를 들어 어느 시점에 기본 수수료가 20.5 gwei로 내려왔다고 하자. T7의 40 gwei 한도 안에 들어온다. Alice의 순번과 잔액도 맞으면 T7을 Pending으로 옮긴다. 이 값은 앞서 본 42 gwei에서 한 블록 만에 바뀌었다고 가정한 수치가 아니다.</p>
        <p>v2.8.1에서는 블롭 거래가 기다리는 <code>Blob</code>이 따로 있다. 세 곳만 표시하면 이 경우를 놓친다. 블롭 거래는 블록에 넣는 형식과 대기 중에 함께 보관하는 첨부 자료의 크기와 저장 경로가 다르다. 일반 거래에 쓰는 메모리 관리 방식을 그대로 적용할 수 없다.</p>
        <p>보관 한도를 정할 때는 거래 수와 바이트 수, 한 발신자가 차지한 양과 블롭 첨부 자료를 함께 본다. 공간이 부족해 T7을 내보내면 뒤의 T8도 다시 분류한다. 대기열에서 지운 거래가 곧 합의 규칙을 어긴 거래가 되는 것은 아니다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("subpool-state", rethTxpoolCodeRefs["subpool-state"])} /><span className="text-xs text-muted-foreground">state.rs L3–48·L143–205 · 네 서브풀 결정</span></div>
        <ExplainedFormula
          question="같은 순번의 T7을 다른 거래로 바꾸려면 수수료 한도가 얼마나 높아야 할까?"
          idea="교체에 필요한 인상률은 노드가 잦은 교체를 제한하려고 정하는 정책이다. 합의 규칙으로 고정된 값은 아니다. 비교할 항목마다 인상률을 적용하고 웨이(wei) 단위에서 올린다."
          formula={String.raw`F^{\mathrm{new}}_i\ge\left\lceil F^{\mathrm{old}}_i\frac{100+b}{100}\right\rceil`}
          annotatedFormula={String.raw`F^{\mathrm{new}}_i\ge\left\lceil \underbrace{F^{\mathrm{old}}_i}_{\text{기존 한도}}\underbrace{\frac{100+b}{100}}_{\text{인상 배수}}\right\rceil`}
          mobileFormula={"F^{\\rm new}_i\\ge\\left\\lceil F^{\\rm old}_i\\frac{100+b}{100}\\right\\rceil"}
          operations={[
            { expression: String.raw`F^{\mathrm{old}}_i`, annotation: ["같은 사람이 보낸 같은 순번의 기존 거래다.", "최대 수수료와 팁, 블롭 수수료 중 무엇을 비교할지는 종류와 설정에 달려 있다."] },
            { expression: String.raw`\frac{100+b}{100}`, annotation: ["예에서 b=10이면 1.1배다.", "40 gwei는 44 gwei가 된다.", "3 gwei는 3.3 gwei에 해당하는 정수 웨이가 된다."] },
          ]}
          terms={[
            { symbol: "i", name: "비교할 항목", description: "거래 종류와 Reth 설정에 따라 비교하는 수수료 항목이다." },
            { symbol: "b", name: "인상률", description: "거래 교체에 필요하다고 노드가 정한 백분율이다." },
            { symbol: String.raw`\lceil\cdot\rceil`, name: "정수 올림", description: "웨이 단위에서 필요한 인상분이 줄지 않도록 올림한다." },
          ]}
          assumptions={[
            "보낸 사람과 순번이 같고 두 거래가 기본 형식 검사를 통과했다고 가정한다.",
            "10%는 계산을 위한 예다. 실제 판본과 PriceBumpConfig 설정을 확인해야 한다.",
            "비교해야 할 항목이 하나라도 기준에 모자라면 교체를 거절할 수 있다.",
          ]}
          interpretation="T7의 최대 수수료가 40 gwei이고 최대 팁이 3 gwei라고 하자. 두 항목을 모두 10% 올려야 하는 경우 각 한도는 최소 44 gwei와 3.3 gwei여야 한다. 실제 판단은 고정한 Reth 설정과 거래 종류에 따른다."
        />
      </section>

      <section id="ordering" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">보낸 사람마다 맨 앞 거래 하나씩만 비교한다</h2>
        <BestHeadsViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["01", "거래 순서", "Alice의 T7 다음은 T8이다. Bob은 T4부터다."],
            ["02", "맨 앞 후보", "기본 수수료가 40 gwei 이하로 내려가 나머지 조건도 맞으면 T7과 T4를 비교한다."],
            ["03", "우선순위", "기본 설정에서는 블록 생산자에게 돌아가는 가스당 팁을 본다."],
            ["04", "다음 순번", "T7을 내보내고 조건이 맞으면 T8을 후보로 올린다."],
          ].map(([step, title, body]) => <div key={step} className="bg-background p-4"><span className="text-[9px] font-bold text-primary">{step}</span><strong className="mt-2 block text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p><code>TransactionOrdering</code>은 거래의 우선순위를 계산한다. 기본 구현인 <code>CoinbaseTipOrdering</code>은 기본 수수료를 빼고 실제로 낼 수 있는 가스당 팁을 비교한다. 기본 수수료가 정확히 40 gwei면 T7의 팁은 0이다. 그림에서 T7의 팁이 더 크다고 한 장면에서는 기본 수수료가 40보다 낮다고 가정한다.</p>
        <p>순번은 <code>BestTransactions</code>가 지킨다. 보낸 사람마다 맨 앞 거래만 모아 비교한다. 순번 N을 내보낸 뒤에야 같은 사람의 N+1을 후보로 올린다.</p>
        <p>블록을 구성하는 쪽은 전체 가스와 블롭 가스 한도, 실행 결과와 자체 정책도 확인한다. T7을 유효하지 않다고 표시하면 뒤의 T8도 건너뛴다. 후보가 된 거래가 꼭 블록에 들어가는 것은 아니다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("ordering-policy", rethTxpoolCodeRefs["ordering-policy"])} /><span className="text-xs text-muted-foreground">ordering.rs L39–85 · 우선순위 정책</span><CodeViewButton onClick={() => sidebar.open("sender-head-order", rethTxpoolCodeRefs["sender-head-order"])} /><span className="text-xs text-muted-foreground">best.rs L87–120·L206–248 · 순번에 맞춰 후보 내보내기</span></div>
      </section>

      <section id="canonical-update" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기준 체인이 바뀌면 빠진 거래를 다시 검사한다</h2>
        <ReorgOldOnlyViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["새 기준 블록", "다음 기본 수수료와 블롭 수수료 계산"],
            ["계정 변경", "새 순번과 잔액 반영"],
            ["포함된 거래", "새 갈래에 실린 거래 제거"],
            ["이전 갈래에만 있는 거래", "거래와 첨부 자료 복원"],
            ["재검사", "외부에서 받은 거래와 같은 절차 적용"],
          ].map(([title, body]) => <div key={title} className="bg-background p-3"><strong className="text-xs">{title}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>블록이 추가되면 그 안에 든 거래를 대기열에서 뺀다. 계정과 다음 수수료도 갱신한다. T7이 들어가 Alice의 순번이 8이 되면 T8이 맨 앞에 온다. 반대로 수수료가 오르면 Pending의 거래가 BaseFee나 Blob으로 옮겨 갈 수 있다.</p>
        <p>기준 체인의 갈래가 바뀌면 먼저 새 갈래의 계정 상태와 블록에 실린 거래를 반영한다. 예전 갈래에만 있던 거래는 블록에 넣는 형식에서 대기열에 넣는 형식으로 되돌린다. 블롭 거래라면 첨부 자료도 다시 붙인다. 그 뒤 <code>add_external_transactions</code>를 거쳐 현재 기준 체인의 상태로 다시 검사한다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("reorg-reinjection", rethTxpoolCodeRefs["reorg-reinjection"])} /><span className="text-xs text-muted-foreground">maintain.rs L382–435 · 새 갈래 반영 뒤 빠진 거래 재검사</span></div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth v2.8.1에서 분류와 선택 순서를 확인한다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 release" citeKey={1} href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"><p>Reth v2.8.1을 기준으로 삼았다.</p><p>개발 중인 브랜치나 다른 체인의 설정, 대상 노드에서의 성능은 별도 확인이 필요하다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Ethereum transaction validator" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/transaction-pool/src/validate/eth.rs"><p>계정 상태를 읽기 전후의 검사와 Valid, Invalid, Error의 구분, 블롭 첨부 자료 확인 순서를 살폈다.</p><p>입구의 검사를 통과해도 실행에 성공하거나 블록에 포함된다는 보장은 없다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · subpool state" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/transaction-pool/src/pool/state.rs"><p>Pending과 BaseFee, Queued와 Blob에 거래를 나누는 비트를 확인했다.</p><p>대기열의 한도와 교체 정책은 실행 설정을 따로 확인해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · best transaction iterator" citeKey={4} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/transaction-pool/src/pool/best.rs"><p>보낸 사람마다 앞선 거래를 고르고 다음 순번을 후보로 올리는 코드를 확인했다.</p><p>블록을 만드는 쪽의 최종 선택과 블록의 유효성까지 이 코드 하나로 결정되지는 않는다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · transaction pool maintenance" citeKey={5} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/transaction-pool/src/maintain.rs"><p>새 블록이 오거나 기준 체인이 바뀔 때 이전 갈래에서 빠진 거래를 다시 검사하는 순서를 살폈다.</p><p>재시작이나 자원이 부족한 상황의 복구 결과는 해당 장비에서 따로 확인해야 한다.</p></CitationBlock>
      </section>

      <section id="review" className="not-prose border-y border-border py-5" aria-labelledby="reth-txpool-review">
        <h2 id="reth-txpool-review" className="mt-2 text-xl font-bold">Alice의 두 거래가 기다리다 다시 후보가 되는 과정</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-4">
          {[["01 · 검증", "Valid와 Pending은 어떻게 다를까?"], ["02 · 분류", "T7과 T8은 왜 다른 곳에서 기다릴까?"], ["03 · 선택", "왜 T8보다 T7을 먼저 내보낼까?"], ["04 · 체인 변경", "왜 T7을 다시 검증할까?"]].map(([title, body]) => <li key={title} className="bg-background p-4"><strong className="block text-xs text-primary">{title}</strong><span className="mt-2 block">{body}</span></li>)}
        </ol>
      </section>

      <RethTxpoolMapReturn current="reth-txpool" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethTxpoolCodeRefs} fileTrees={{ reth: rethTxpoolV281Tree }} projectMetas={RETH_TXPOOL_PROJECT_META} />
    </article>
  );
}
