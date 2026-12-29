import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import CosmosCoreLocator, { CosmosCoreMapReturn } from "../CosmosCoreLocator";
import MempoolLifecycleViz from "./viz/MempoolLifecycleViz";
import CallbackRaceViz from "./viz/CallbackRaceViz";
import ReapCeilingViz from "./viz/ReapCeilingViz";
import CommitLockViz from "./viz/CommitLockViz";
import RecheckCursorViz from "./viz/RecheckCursorViz";
import { codeRefs } from "./codeRefs";
import { cometbftMempoolTree } from "./fileTrees";
import { MEMPOOL_CHECKTX, MEMPOOL_REAP } from "./viz/sectionHeads.shorts";

const sourceCommit = "0880b4d378f347ab16e54ec677ff50d803f37d62";

export default function ModernCometBFTMempoolArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">거래 두 건으로 따라가는 후보 목록 한 세대</h2>
          <MempoolLifecycleViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              Node N의 높이(height, 블록에 매긴 번호)는 40이고, mempool(블록에 아직 담기지 않은 거래가 기다리는 곳)에는 이미
              900 bytes의 거래(transaction)가 있다고 하자. 여기에 80-byte 거래 두 건이 거의 동시에 도착하는데, <code>T1</code>은
              <code>alice→bob 10</code>, <code>T2</code>는 <code>carol→dave 5</code>다. pool에 담을 수 있는 크기의 설정값
              <code>MaxTxsBytes</code>는 1,000 bytes다.
            </p>
            <p className="text-lg leading-8">
              두 요청이 node 자체의 검사와 application(블록체인 위에서 거래를 처리하는 프로그램)의 <code>CheckTx</code>를
              통과해도 블록에 들어간 것은 아니다. 이미 본 거래 목록(cache), 지금 대기 중인 목록(active pool), proposer(이번 블록을
              제안하는 node)가 읽어 간 사본(snapshot), Commit까지 끝난 application 상태는 저마다 따로 관리된다.
            </p>
            <p>
              앞 글의 P2P Reactor가 다른 node에서 전달받은 거래는 여기서 처음으로 내 node의 application 상태를 기준으로 판정받는다.
              거래가 전달되는 경로가 궁금하면 <Link to="/cs/blockchain/cometbft-p2p#reactor">P2P 글의 CheckTx 경계</Link>부터 이어
              읽으면 된다.
            </p>
          </div>
          <ContentBoundary article="cometbft-mempool" />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>네 가지 상태를 “mempool” 하나로 뭉뚱그리면 안 된다</h3>
            <ul>
              <li><strong>Seen cache</strong>는 같은 bytes를 CheckTx에 되풀이해 보내지 않으려는 중복 표식이다.</li>
              <li><strong>Active pool</strong>은 이 node가 지금 제안 후보로 들고 있는, 순서가 있는 목록이다.</li>
              <li><strong>Reap 결과</strong>는 그 순간의 목록을 bytes·gas(실행에 드는 비용 단위) 한도까지 읽어 낸 사본이다.</li>
              <li><strong>Committed state</strong>는 합의가 정한 블록을 application이 Commit해 디스크에 남긴 상태다.</li>
            </ul>
            <p>
              CheckTx에 성공했다는 것은 active pool에 들어갈 자격을 얻었다는 내 node의 확인일 뿐이다. 다른 node의 pool에 있는지,
              proposer가 고를지, 실행 단계인 FinalizeBlock과 Commit에서 어떻게 될지는 아직 정해지지 않았다.
            </p>
            <h3>코드는 tag 이름보다 commit 번호를 기준으로 읽는다</h3>
            <p>
              아래의 처리 순서는 CometBFT v0.40.0의 content commit <code>{sourceCommit}</code>에서 발췌했고,
              <code>mempool/clist_mempool.go</code>, <code>mempool/mempool.go</code>, <code>state/execution.go</code>의 실제 구현을
              기준으로 삼는다.
            </p>
          </div>
          <CosmosCoreLocator
            currentSlug="cometbft-mempool"
            region="CheckTx admission부터 Commit 뒤 recheck까지"
            question="같은 거래가 cache에는 있는데 pool에는 없거나, CheckTx를 통과하고도 다시 지워지는 것은 왜일까?"
          />
        </section>

        <section id="checktx" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">용량을 두 번 확인해도 byte 한도는 넘을 수 있다</h2>
          <ShortExplainer spec={MEMPOOL_CHECKTX} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>CheckTx</code>는 먼저 Update의 write lock(다른 작업을 모두 막는 잠금)과 함께 잡을 수 없는 read lock을 잡는다.
              그러고는 pool의 거래 수와 raw bytes(거래 원본의 길이), 거래 한 건의 최대 크기, 설정했다면 실행하는
              <code>preCheck</code>, application과의 연결, TxKey(거래를 식별하는 값) cache를 차례로 확인한 뒤, 처음 보는 key면
              <code>CheckTxAsync</code>를 호출한다. 응답을 기다리지 않고 요청만 보내는 호출이다.
            </p>
          </div>
          <CallbackRaceViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              응답이 오면 실행되는 callback 함수는 application이 돌려준 Code와 <code>postCheck</code> 결과를 본 뒤
              <code>isFull</code>(pool이 찼는지 보는 검사)을 다시 호출한다. 그런데 이 두 번째 검사와 pool에 넣는
              <code>addTx</code>는 중간에 끼어들 수 없는 한 번의 동작(원자 연산)으로 묶여 있지 않다. 공식 코드의 주석도 “한도 초과
              가능성을 줄인다”고만 말한다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="CheckTx 검사 원문" onClick={() => sidebar.open("checktx-gates", codeRefs["checktx-gates"])} />
            <CodeViewButton label="Callback 접수 원문" onClick={() => sidebar.open("callback-admission", codeRefs["callback-admission"])} />
          </div>

          <ExplainedFormula
            question="900/1,000 bytes에서 80-byte callback 두 개가 동시에 끝나면 왜 1,060 bytes가 될 수 있을까?"
            idea={<>두 callback이 똑같이 900 bytes를 읽고 각자 통과할 수 있다. 검사와 counter 증가가 원자적으로 묶여 있지 않으니, 하나씩 따지면 둘 다 맞는 판단이어도 합친 결과가 한도 안이라는 보장은 없다.</>}
            formula={String.raw`900+80=980\le1000\quad(\text{각 callback}),\qquad 900+80+80=1060>1000\quad(\text{최종})`}
            annotatedFormula={String.raw`\underbrace{900+80=980\le1000}_{T1과\ T2가\ 각각\ 관찰},\qquad\underbrace{900+80+80=1060>1000}_{두\ addTx\ 이후}`}
            operations={[
              { expression: String.raw`900+80=980`, annotation: ["T1 callback이 통과", "T2 callback도 같은 900을 보면 통과", "두 관찰은 서로의 삽입을 아직 모름"] },
              { expression: String.raw`900+80+80=1060`, annotation: ["두 callback이 addTx 실행", "txsBytes는 atomic add로 정확히 1060", "하지만 설정 한도 1000은 초과"] },
            ]}
            terms={[
              { symbol: "900", name: "관찰한 pool bytes", description: "두 callback이 isFull에서 똑같이 읽을 수 있는 시작값이다." },
              { symbol: "80", name: "각 transaction 크기", description: "T1과 T2 각각의 raw byte 길이다." },
              { symbol: "1000", name: "MaxTxsBytes", description: "이 node의 설정값이며, 자리를 원자적으로 예약하는 counter는 아니다." },
            ]}
            assumptions={[
              "T1과 T2의 첫 CheckTx callback이 시간상 겹치고, 둘 다 application Code와 postCheck를 통과한다.",
              "두 callback 모두 상대의 addTx보다 먼저 isFull에서 900을 읽는다.",
              "txsBytes.Add는 counter를 안전하게 더하지만, 검사부터 삽입까지를 한 줄로 세우지는(직렬화하지는) 않는다.",
              "이 예는 일어날 수 있는 실행 순서(interleaving) 하나이며, 실행할 때마다 한도를 넘는다는 뜻은 아니다.",
            ]}
            interpretation="두 번째 용량 검사는 쓸모 있는 방어지만 엄격한 자리 예약은 아니다. 이 구현을 설명하면서 MaxTxsBytes가 절대 넘지 않는 한도라고 약속해서는 안 된다."
          />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>cache에 있다고 pool에도 있는 것은 아니다</h3>
            <p>
              cache는 거래를 application에 보내기 전에 key부터 차지해 둔다. 그래서 callback을 기다리는 거래는 cache에는 있어도
              pool에는 아직 없다. callback에서 용량 때문에 거절되면 그 key를 다시 빼고, application이나 postCheck가 invalid로 판정한
              거래도 <code>KeepInvalidTxsInCache=false</code>라면 뺀다.
            </p>
            <p>
              거꾸로, 블록에 담긴 valid 거래는 active pool에서 지워져도 cache에는 남을 수 있다. 이미 Commit한 bytes가 gossip(node끼리
              소식을 퍼뜨리는 전송)을 타고 곧바로 돌아와 다시 CheckTx되는 일을 줄이려는 것이다. 그러니 cache에 있다는 사실(cache
              hit)을 지금 제안 후보라거나 영원히 invalid라는 뜻으로 읽으면 안 된다.
            </p>
          </div>

          <div id="paper-cometbft-mempool-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · mempool/clist_mempool.go" citeKey={1} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/mempool/clist_mempool.go`}>
              <p><strong>문제:</strong> 여러 요청이 동시에 들어오는 상황에서 node의 접수, 중복 억제, 제안 후보 목록을 어떻게 관리하는가.</p>
              <p><strong>기여:</strong> CheckTx 입구 검사, cache 선점, 비동기 callback, CList(연결 목록)·TxKey map·byte counter 삽입을 구현한다.</p>
              <p><strong>전제:</strong> v0.40.0의 CList mempool과 호환되는 ABCI application(합의 엔진과 ABCI 규약으로 대화하는 프로그램)을 쓴다.</p>
              <p><strong>근거 범위:</strong> 한 node의 첫 접수와 메모리 안의 후보 상태까지다.</p>
              <p><strong>말하지 않는 것:</strong> 엄격한 용량 한도, 다른 node의 목록 구성, 블록 포함이나 Commit은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="clist" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Reap은 지금 목록을 제안 재료로 읽어 내는 한 순간이다</h2>
          <ShortExplainer spec={MEMPOOL_REAP} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              접수된 거래는 <code>CList</code>(연결 목록) 뒤에 붙고, TxKey map과 raw byte counter도 함께 갱신된다. 목록의 순서는 이
              node에 도착한 순서와 callback이 끝난 순서를 따르기 때문에, 다른 node의 목록은 순서도 담긴 거래도 다를 수 있다.
            </p>
          </div>
          <ReapCeilingViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>ReapMaxBytesMaxGas</code>는 목록 맨 앞부터 거래를 읽으며, 블록에 담을 때의 protobuf(직렬화 형식) encoded
              size와 <code>GasWanted</code>(거래가 요청한 gas)를 따로따로 더한다. 어느 한쪽이라도 한도를 넘기면 그 마지막 거래는 반환
              slice(돌려주는 배열)에서 뺀다. 거래 원본의 byte만 더하면 encoding에 덧붙는 크기를 놓친다.
            </p>
            <p>
              <code>TxsAvailable</code>은 채널에 값 하나만 담을 수 있는(capacity-1) 신호로, 높이마다 한 번만 울린다. “후보가 적어도
              하나 있으니 다시 읽으라”는 뜻이지 거래가 몇 건인지 알려 주지는 않으므로, 신호를 받은 쪽(consumer)은 깨어난 뒤 pool을
              다시 조회해야 한다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Reap과 signal 원문" onClick={() => sidebar.open("reap-signal", codeRefs["reap-signal"])} />
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>Reap에 뽑혔다고 블록에 담긴 것은 아니다</h3>
            <p>
              proposer는 reap 결과를 <code>PrepareProposal</code>에 넘기는데, 이 단계에서 application이 목록을 바꿀 수 있다. 그 뒤
              다른 validator(블록을 검증하고 투표하는 node)는 <code>ProcessProposal</code>로 제안을 판정한다. mempool에 있었다거나 한
              번 reap됐다는 사실만으로는 그 거래가 결정된 블록에 들어간다고 약속할 수 없다.
            </p>
          </div>
        </section>

        <section id="recheck" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Update가 끝나기 전에는 이전 상태 기준의 접수가 끼어들지 못한다</h2>
          <CommitLockViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              BlockExecutor(블록 실행을 맡는 부분)는 mempool write lock을 잡고, application에 이미 보낸 CheckTx의 callback을
              <code>FlushAppConn</code>으로 모두 끝내고 나면, application <code>Commit</code>이 새 상태 X41을 디스크에 남긴다.
              mempool Update는 별도 goroutine(Go에서 동시에 돌아가는 작업 단위)에서 실행되지만 unlock 함수까지 넘겨받으므로, Update와
              (설정한 경우의) 재검사 recheck가 끝날 때까지 새 CheckTx와 reap은 기다린다.
            </p>
            <p>
              <code>Update(41)</code>는 새 pre/postCheck를 설치하고 블록 B41에 담긴 T1을 active pool에서 지운다. Commit된 valid 거래인
              T1의 key는 cache에 남긴다. T2처럼 pool에 남은 거래는 <code>CheckTxType_Recheck</code> 유형으로 X41에서 다시 검사한다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Commit과 Update 잠금 원문" onClick={() => sidebar.open("commit-update", codeRefs["commit-update"])} />
            <CodeViewButton label="Update와 recheck 원문" onClick={() => sidebar.open("update-recheck", codeRefs["update-recheck"])} />
          </div>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>Commit으로 바뀐 조건을 다시 따진다</h3>
            <p>
              B41의 다른 거래가 Carol의 잔액을 써 버렸다면, X40에서 통과했던 T2가 X41에서는 실패할 수 있다. recheck callback은 시작할 때
              잡아 둔 cursor(지금 확인할 위치)와 end(마지막 위치) 사이에서 응답에 해당하는 거래를 찾고, invalid면 pool에서 지운다.
            </p>
          </div>
          <RecheckCursorViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              응답이 늦거나 빠지면, cursor가 순서대로 찾아 나아가는 동안 일부 항목을 건너뛸 수 있다. 정해 둔 시간
              <code>RecheckTimeout</code>이 지나면 recheck 상태를 done으로 바꾸고 늦게 온 응답은 버린다. 시간이 다 됐다는 것은 남은
              거래가 모두 valid라는 증명이 아니다.
            </p>
            <h3>실패한 자리에 따라 남는 상태가 다르다</h3>
            <ul>
              <li>처음의 용량·preCheck·cache 검사에서 실패하면 application CheckTx를 부르기 전에 호출한 쪽에 error가 돌아간다.</li>
              <li>application Code나 postCheck에서 실패하면 pool에 넣지 않고, 설정에 따라 cache key를 지운다.</li>
              <li>callback이 동시에 끝나면 설정한 한도를 넘길 수 있으므로, 관찰한 bytes 값을 엄격한 자리 예약처럼 쓰면 안 된다.</li>
              <li>FlushAppConn이나 application Commit이 실패하면 write lock을 풀고 BlockExecutor에 error를 반환한다.</li>
              <li>예전 방식(legacy)의 비동기 Update에서 error가 나면 panic하며, process를 다시 띄운 뒤의 복구 방식은 이 함수가 보장하지 않는다.</li>
              <li>recheck timeout이 나면 로그와 남은 대기 건수를 기록하고 그대로 진행하므로, 남은 후보가 새 상태에서 다 판정되지 않았을 수 있다.</li>
            </ul>
            <h3>스스로 확인할 질문</h3>
            <ol>
              <li>cache에는 있는데 active pool에는 없는 거래가 생기는 두 시점을 설명할 수 있는가?</li>
              <li>두 callback이 각자 용량 검사를 통과하고도 합쳐서 한도를 넘는 실행 순서를 계산할 수 있는가?</li>
              <li>reap의 encoded bytes·GasWanted 한도와 접수 때의 raw byte 한도를 구분할 수 있는가?</li>
              <li>mempool lock이 FlushAppConn·Commit·Update·Recheck 전체를 감싸는 이유를 설명할 수 있는가?</li>
              <li>recheck timeout을 valid 판정으로 읽으면 안 되는 이유를 말할 수 있는가?</li>
            </ol>
          </div>

          <div id="paper-cometbft-mempool-interface-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · state/execution.go · mempool/mempool.go" citeKey={2} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/state/execution.go`}>
              <p><strong>문제:</strong> Commit된 application 상태와 node의 후보 목록이 서로 다른 세대를 보지 않게 하는 방법.</p>
              <p><strong>기여:</strong> mempool write lock, 대기 중인 CheckTx 비우기(flush), Commit, 비동기 Update·recheck, unlock의 순서를 구현한다.</p>
              <p><strong>전제:</strong> v0.40.0의 BlockExecutor와 CListMempool interface를 함께 쓴다.</p>
              <p><strong>근거 범위:</strong> 한 node에서 application 상태와 mempool이 다음 세대로 넘어가는 구간이다.</p>
              <p><strong>말하지 않는 것:</strong> 다른 node의 pool 순서, 모든 recheck 응답의 완료, process crash 뒤의 자동 복구, 바깥 시스템에 정확히 한 번만 반영하는 일(external exactly-once)은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <CosmosCoreMapReturn
          currentSlug="cometbft-mempool"
          closure="CometBFT v0.40.0 mempool은 cache, active pool, reap 사본, committed state를 따로 관리한다. CheckTx callback의 두 번째 용량 확인은 엄격한 자리 예약이 아니고, Commit 뒤에는 같은 write lock 구간에서 Update와 recheck를 거쳐 새 application 상태에 맞는 내 node의 후보 목록을 다시 만든다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ cometbft: cometbftMempoolTree }}
        projectMetas={{
          cometbft: {
            id: "cometbft",
            label: "CometBFT v0.40.0 · Go",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </>
  );
}
