import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import CosmosCoreLocator, { CosmosCoreMapReturn } from "../CosmosCoreLocator";
import { cosmosTree } from "./fileTrees";
import { officialCosmosCodeRefs } from "./officialCodeRefs";
import { CosmosTxViz, ExecutionModeViz } from "./viz/ModernCosmosSDKViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CheckStateCarryViz from "./viz/CheckStateCarryViz";
import { COSMOS_COMMIT, COSMOS_ROUTE } from "./viz/sectionHeads.shorts";
import RunTxBranchViz from "./viz/RunTxBranchViz";

const COMMIT = "64fd208a11fb54f7ffdca1a1290c2cfbbc254e49";
const SOURCE = `https://github.com/cosmos/cosmos-sdk/tree/${COMMIT}`;

export default function ModernCosmosSDKArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">
            CheckTx OK, 송금 성공, 영구 저장은 왜 서로 다른 결과일까
          </h2>
        </div>

        <CosmosTxViz />

        <p className="max-w-3xl break-keep text-base leading-7 text-muted-foreground">
          높이 40에서 Alice는 100 stake, Bob은 20 stake를 갖고 있다. Alice가 수수료(fee) 1과 송금액 10을
          담은 거래(transaction)에 서명해 보낸다. 같은 바이트(bytes)가 CheckTx, FinalizeBlock의 ante,
          bank MsgSend, root Commit을 차례로 지나는 동안 어느 장부에 무엇이 남는지 끝까지 따라가 보자.
        </p>

        <p className="text-lg leading-8">
          <strong>Cosmos SDK는 합의 엔진이 아니라, 합의를 거친 거래를 애플리케이션 상태(state)로 해석하는 틀이다.</strong>{" "}
          거래 바이트의 순서를 정하고 블록에 담는 일은 CometBFT가 맡는다. 앱 쪽에서는 BaseApp이 실행 방식(mode)과
          상태 사본(branch)을 고르면, AnteHandler가 거래의 겉봉투를 검사하고 bank MsgServer와 keeper가 실제 잔액
          규칙을 실행한다.
        </p>
        <p>
          합의와 앱 사이의 ABCI 요청 순서, 제안(proposal) 권한, 장애 뒤 다시 실행하는 과정은
          <Link to="/cs/blockchain/cometbft-abci" className="ml-1 font-bold text-primary hover:underline">CometBFT ABCI 글</Link>에서
          다룬다. 여기서는 Cosmos SDK v0.55.0 안에서 <strong>거래 한 건의 상태가 어디에 쓰이고 언제 확정된 값이 되는지</strong>에만
          집중한다.
        </p>
        <CosmosCoreLocator
          currentSlug="cosmos-sdk"
          region="Transaction 해석 · state branch · durable commit"
          question="Alice가 보낸 MsgSend 한 건은 언제부터 Bob의 잔액을 바꾼 committed state가 될까?"
        />
        <ContentBoundary article="cosmos-sdk" />
      </section>

      <section id="baseapp" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 거래라도 실행 방식마다 쓰는 장부가 다르다</h2>
        <CheckStateCarryViz />
        <p>
          CheckTx와 FinalizeBlock이 같은 저장 원본(root)을 직접 고치면 곤란하므로 BaseApp의
          <code>stateManager</code>는 실행 방식마다 상태를 따로 둔다. CheckTx에서도 <code>runTx</code>는 ante를 통과한 뒤
          <code>runMsgs</code>를 부르지만, <code>runMsgs</code>는 FinalizeBlock이나 simulate가 아니면 첫 message를
          실행하기 전에 멈춘다. 송금 10을 옮기는 bank MsgSend 처리기(handler)가 CheckTx에서 실행되지 않는 까닭이다.
        </p>
        <p>
          그렇다고 CheckTx를 곧바로 버리는 모의 실행(simulation)으로 보면 안 된다. ante가 성공하며 바꾼 값은 이
          노드만 가진 check state에 쌓이고, 다음 CheckTx가 순번(sequence) 충돌을 판단할 때 그 값을 읽는다. 다만
          확정된 상태를 읽는 조회(committed query)에는 보이지 않으며, 블록 Commit 뒤에는 최신 root에서 다시 만들어진다.
        </p>

        <ExecutionModeViz />

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="CheckTx가 유지되는 공식 테스트" onClick={() => sidebar.open("cosmos-check-commit-tests", officialCosmosCodeRefs["cosmos-check-commit-tests"])} />
          <CodeViewButton label="Working AppHash와 Commit" onClick={() => sidebar.open("cosmos-working-commit", officialCosmosCodeRefs["cosmos-working-commit"])} />
        </div>

        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">정확히 말하면:</strong> CheckTx OK는 이 노드의 현재 대기열(mempool)
          접수를 통과했다는 뜻이다. 블록에 담긴다는 것, 모든 검증자(validator)에서 결과가 같다는 것, bank 송금이
          성공한다는 것, 영구 저장(durable Commit)된다는 것 가운데 어느 것도 보장하지 않는다.
        </aside>

        <div id="paper-cosmos-baseapp-v055" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={1} source="cosmos/cosmos-sdk · v0.55.0 BaseApp" href={`${SOURCE}/baseapp`}>
            <p><strong>문제:</strong> ABCI 요청, 모의 실행, 조회를 서로 다른 실행 권한과 상태 수명에 이어야 한다.</p>
            <p><strong>핵심 기여:</strong> 실행 방식별 context, CheckTx·FinalizeBlock 상태, 거래별 branch와 Commit 경계를 구현한다.</p>
            <p><strong>고정한 버전:</strong> v0.55.0이 가리키는 commit <code>{COMMIT.slice(0, 12)}</code>이다.</p>
            <p><strong>일반화 금지:</strong> CheckTx OK를 블록 포함이나 영구 저장된 앱 상태라는 뜻으로 넓히지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="runtx-pipeline" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 거래 안에서도 ante와 message는 다른 사본을 쓴다</h2>
        <RunTxBranchViz />
        <p>
          <code>RunTx</code>가 먼저 만드는 것은 ante만 쓰는 임시 사본(cache)이다. ante가 실패하면 이 사본은 버려진다.
          성공하면 fee 차감과 sequence 증가를 지금 실행 방식의 상위 상태(parent)에 합치고 나서 message만 쓰는
          사본을 새로 만든다. 그러므로 FinalizeBlock에서 bank message가 실패하면, message가 계산한 잔액 변경만
          버려지고 ante에서 이미 반영한 fee와 sequence는 남을 수 있다.
        </p>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["ANTE 실패", "fee·sequence 0", "첫 child를 합치기 전에 반환한다."],
            ["MESSAGE 실패", "ante만 남음", "Message child는 버리고 fee·sequence는 유지한다."],
            ["전체 성공", "ante + message", "두 branch를 순서대로 block parent에 합친다."],
          ].map(([result, state, detail]) => (
            <div key={result} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-primary">{result}</span>
              <strong className="mt-2 block break-keep text-sm leading-6">{state}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>

        <ExplainedFormula
          question="Gas limit은 ante와 message를 어떻게 거래 하나의 한도로 묶을까?"
          idea="ante, message, 뒤처리(post-handler)가 쓴 양을 같은 계량기(gas meter)에 차례로 더한다. Gas는 실제 흐른 시간이 아니라, 누가 실행해도 같은 값이 나오도록 체인 코드가 정한 셈 단위다."
          formula={String.raw`G_{used}=G_{ante}+\sum_{i=1}^{m}G_{msg_i}+G_{post}\le G_{limit}`}
          annotatedFormula={String.raw`\underbrace{G_{used}}_{\text{누적 소비}}=\underbrace{G_{ante}}_{\text{봉투 검사}}+\underbrace{\sum_{i=1}^{m}G_{msg_i}}_{\text{message 실행}}+\underbrace{G_{post}}_{\text{후처리}}\le\underbrace{G_{limit}}_{\text{tx 상한}}`}
          operations={[
            { expression: String.raw`G_{ante}=30`, annotation: ["설명용 수치", "tx bytes·fee·signature·sequence 검사"] },
            { expression: String.raw`G_{msg}=50`, annotation: ["MsgSend routing과 keeper store 접근"] },
            { expression: String.raw`G_{post}=5`, annotation: ["선택한 post-handler의 소비"] },
            { expression: String.raw`30+50+5=85`, annotation: ["limit 80이면 message child를 합치지 않음", "실제 gas 표는 chain release 설정에 귀속"] },
          ]}
          terms={[
            { symbol: String.raw`G_{ante}`, name: "ante gas", description: "거래 겉봉투를 검사하는 데 든 gas다. 어느 노드에서나 같은 값이다." },
            { symbol: String.raw`G_{msg_i}`, name: "message gas", description: "i번째 MsgServer와 keeper 실행에 든 gas다." },
            { symbol: String.raw`G_{post}`, name: "post gas", description: "설정해 둔 post-handler가 쓴 gas다." },
            { symbol: String.raw`G_{limit}`, name: "gas limit", description: "거래가 신청한 앱 gas 상한이다." },
          ]}
          assumptions={[
            "30·50·5는 branch 동작을 설명하려고 둔 가정값이며 v0.55.0 측정값이 아니다.",
            "실제 gas 비용은 체인의 ante 구성, message와 store 구현에 따라 달라진다.",
            "Block gas meter와 transaction gas meter는 별도 한도다.",
            "Out-of-gas는 복구 경로(recovery path)에서 거래 실패로 바뀐다.",
          ]}
          interpretation="Gas가 모자라 message가 실패할 때, ante가 이미 parent에 합친 fee·sequence와 message child의 잔액 변경은 같은 방식으로 처리되지 않는다. 두 cache의 경계를 함께 봐야 한다."
        />

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="RunTx의 두 cache branch" onClick={() => sidebar.open("cosmos-runtx-branches", officialCosmosCodeRefs["cosmos-runtx-branches"])} />
          <CodeViewButton label="공식 실패 경계 테스트" onClick={() => sidebar.open("cosmos-branch-tests", officialCosmosCodeRefs["cosmos-branch-tests"])} />
        </div>
      </section>

      <section id="module-architecture" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">처리기는 MsgServiceRouter가 찾고, 상태를 고칠 권한은 keeper에 있다</h2>
        <ShortExplainer spec={COSMOS_ROUTE} />
        <p>
          거래를 해석(decode)해 얻은 <code>MsgSend</code>는 protobuf type URL을 따라 bank MsgServer로 연결된다.
          MsgServer는 주소와 금액(amount), 화폐 단위(denom)별 송금 허용 정책, 받을 수 없게 막아 둔 수신자
          (blocked recipient)를 확인한 다음 bank keeper의 <code>SendCoins</code>를 부른다. 서명이 맞는 것과 bank의
          송금 규칙을 통과하는 것은 별개의 단계다.
        </p>
        <p>
          keeper를 따로 두는 것은 파일 정리에 그치지 않는다. 앱을 조립할 때(wiring) bank 모듈에 자기 저장소 접근
          수단(store service)과 꼭 필요한 account keeper interface만 주면, 다른 모듈이 잔액 key를 직접 고쳐 bank가
          지켜야 할 조건(invariant)을 우회하기 어려워진다. 거꾸로 넓은 raw store나 지나치게 큰 interface를 함께 쓰면
          이 권한 경계도 약해진다.
        </p>

        <div className="not-prose grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-y border-border py-5 text-center">
          <div className="min-w-0 p-2"><strong className="break-keep text-xs">MsgSend</strong><p className="mt-1 text-[10px] text-muted-foreground">type URL·fields</p></div>
          <span aria-hidden className="text-primary">→</span>
          <div className="min-w-0 p-2"><strong className="break-keep text-xs">Bank MsgServer</strong><p className="mt-1 text-[10px] text-muted-foreground">송금 규칙 검사</p></div>
          <span aria-hidden className="text-primary">→</span>
          <div className="min-w-0 p-2"><strong className="break-keep text-xs">Bank keeper</strong><p className="mt-1 text-[10px] text-muted-foreground">balance key 수정</p></div>
        </div>

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Bank MsgSend 실제 검사" onClick={() => sidebar.open("cosmos-bank-send", officialCosmosCodeRefs["cosmos-bank-send"])} />
        </div>

        <div id="paper-cosmos-ante-bank-v055" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={2} source="cosmos/cosmos-sdk · v0.55.0 auth ante · bank MsgServer" href={`${SOURCE}/x/bank/keeper/msg_server.go`}>
            <p><strong>문제:</strong> 거래를 보낸 사람과 fee를 검사하는 일과, bank의 송금 정책과 잔액을 검사하는 일을 나눠야 한다.</p>
            <p><strong>핵심 기여:</strong> 순서가 정해진 ante decorator들과 MsgServiceRouter·bank keeper 경계를 구현한다.</p>
            <p><strong>전제:</strong> 앱이 v0.55.0 기본 ante chain과 bank MsgServer를 이 순서로 조립(wiring)해야 한다.</p>
            <p><strong>일반화 금지:</strong> 직접 바꾼 ante chain이나 다른 모듈도 같은 정책을 쓴다고 가정하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="state-management" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Child Write, Working AppHash, root Commit은 세 가지 다른 단계</h2>
        <ShortExplainer spec={COSMOS_COMMIT} />
        <p>
          CacheMultiStore의 <code>Write()</code>는 하위 사본(child)에서 바꾼 key를 상위 사본(parent)에 합친다.
          FinalizeBlock의 <code>workingHash()</code>는 성공한 블록 사본을 root multistore에 쓴 뒤 다음 AppHash를
          계산하고, 마지막 <code>app.cms.Commit()</code>에 이르러서야 root store의 다음 version이 저장된다. 앞 단계가
          성공했다고 해서 마지막 단계의 영구 저장까지 끝났다고 읽으면 안 된다.
        </p>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["CHILD WRITE", "parent branch", "고른 임시 변경을 상위 초안에 합친다."],
            ["WORKING HASH", "next AppHash", "지금까지 쓴 값(write set)의 root를 Commit 전에 계산한다."],
            ["ROOT COMMIT", "durable version", "substore를 각각 다음 version으로 저장한다."],
          ].map(([boundary, output, detail]) => (
            <div key={boundary} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-primary">{boundary}</span>
              <strong className="mt-2 block break-keep text-sm leading-6">{output}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>

        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">[M] 공식 테스트 다시 실행:</strong>{" "}
          <code>{"go test ./baseapp -run '^(TestBaseAppAnteHandler|TestABCI_CheckTx)$' -count=1"}</code>이
          commit <code>{COMMIT.slice(0, 12)}</code>에서 통과했다. 걸린 시간은 45.59초, 최대 RSS는 1,342,226,432 bytes,
          swap은 0이었다. 두 테스트가 다루는 상태 동작을 확인한 결과일 뿐, SDK 전체의 성능 측정이 아니다.
        </aside>

        <div id="paper-cosmos-cachemulti-v055" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={3} source="cosmos/cosmos-sdk · v0.55.0 CacheMultiStore · baseapp tests" href={`${SOURCE}/baseapp/baseapp_test.go`}>
            <p><strong>문제:</strong> ante 실패, message 실패, 전체 성공은 남겨야 할 상태가 각각 다르다.</p>
            <p><strong>핵심 기여:</strong> 겹쳐 만든 cache branch의 Write 시점과 실행 방식별 상태 재설정을 공식 테스트로 고정한다.</p>
            <p><strong>확인한 범위:</strong> TestBaseAppAnteHandler와 TestABCI_CheckTx에서 상태가 바뀌고 초기화되는 동작이다.</p>
            <p><strong>일반화 금지:</strong> 외부 API 호출이나 체인 밖에서 이미 일어난 일(off-chain side effect)까지 CacheMultiStore가 되돌린다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <CosmosCoreMapReturn
        currentSlug="cosmos-sdk"
        closure="Cosmos SDK v0.55에서 거래 한 건은 CheckTx의 노드 전용 상태, FinalizeBlock의 ante parent와 message child, root multistore를 차례로 지난다. ante가 실패하면 첫 child를 버리고, message가 실패하면 ante 변경만 남는다. Working AppHash를 계산한 뒤에도 root Commit이 끝나야 다음 조회가 읽는 영구 저장 version이 된다."
      />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={officialCosmosCodeRefs}
        fileTrees={{ "cosmos-sdk": cosmosTree }}
      />
    </article>
  );
}
