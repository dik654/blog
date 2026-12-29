import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import CosmosCoreLocator, { CosmosCoreMapReturn } from "../CosmosCoreLocator";
import { RecoveryDecisionViz, StateRecoveryViz, StateSyncBoundaryViz } from "./viz/ModernStateViz";
import CrashPointViz from "./viz/CrashPointViz";
import { STATE_REPLAY, STATE_SYNC } from "./viz/sectionHeads.shorts";
import { codeRefs } from "./codeRefs";
import { cometbftStateTree } from "./fileTrees";

const sourceCommit = "0880b4d378f347ab16e54ec677ff50d803f37d62";

export default function ModernCometBFTStateArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">높이 42의 잔액 변경을 한 번만 반영하는 재시작</h2>
          <StateRecoveryViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              <code>B42</code>에는 <code>alice→bob 10</code> transaction <code>T1</code>이 들어 있다. Node N은 block 원본과
              <code>FinalizeBlock</code> 결과를 저장하고 application <code>Commit</code>까지 마쳤는데, 새 CometBFT <code>State</code>를
              저장하기 직전에 종료됐다.
            </p>
            <p className="text-lg leading-8">
              그래서 디스크에는 BlockStore 높이 42, State 높이 41, application 높이 42가 남는다. CometBFT는 가장 높은 숫자를 그대로
              고르지 않고, 각 저장 기록의 owner와 AppHash를 대조한 뒤 application은 건드리지 않은 채 State만 42로 다시 만든다.
            </p>
            <p>
              앞 글의 mempool은 transaction이 block 후보가 되기 전까지를 다뤘다. 후보와 Commit 경계가 필요하면
              <Link to="/cs/blockchain/cometbft-mempool#recheck"> mempool의 Commit 뒤 재검사</Link>부터 이어 읽으면 된다.
            </p>
          </div>
          <ContentBoundary article="cometbft-state" />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>네 기록은 같은 사실의 복제본이 아니다</h3>
            <ul>
              <li><strong>BlockStore</strong>는 합의한 block bytes·parts·commit을 <code>Base…Height</code> 범위로 보존한다.</li>
              <li><strong>FinalizeBlock 응답</strong>은 State Store DB에 height와 함께 남아, 다음 State를 다시 계산할 때 입력이 된다.</li>
              <li><strong>State snapshot</strong>은 마지막 block 위치와 다음 block을 검증할 validator·parameter·AppHash를 담는다.</li>
              <li><strong>Application DB</strong>는 잔액처럼 서비스가 정의한 business state를 갖고, committed height·AppHash도 여기가 소유한다.</li>
            </ul>
            <p>
              따라서 <code>F42</code>를 “별도 ABCI response 서버”로 이해하면 안 된다. 높이별 응답도, crash recovery용 마지막 응답도
              CometBFT State Store가 같은 DB에 저장한다. 그렇다고 이 기록이 Application DB를 대신할 수는 없다.
            </p>
          </div>
          <CosmosCoreLocator
            currentSlug="cometbft-state"
            region="서로 다른 저장 기록을 맞춰 보는 crash replay"
            question="Block 42를 Commit한 직후 node가 종료되면, 같은 transaction을 두 번 실행하지 않고 어디서부터 복구해야 할까?"
          />
        </section>

        <section id="durable-stores" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">저장 순서가 만드는 복구 가능한 한 칸 차이</h2>
          <CrashPointViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Consensus State는 B42와 seen commit을 BlockStore에 먼저 저장하고 WAL에 높이 종료를 동기 기록한다. BlockExecutor는
              <code>FinalizeBlock</code>으로 F42를 계산해 State Store DB에 저장한 다음에야 application <code>Commit</code>을
              호출하며, <code>state.AppHash=X42</code>인 S42를 저장하는 일이 마지막이다.
            </p>
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              이 순서는 여러 DB를 하나의 원자 transaction으로 묶지 않는다. 대신 어느 지점에서 종료돼도 BlockStore가 State보다 두 칸
              이상 앞서지 않게 하고, application Commit 뒤에는 F42를 남겨 State만 복구할 수 있게 한다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="영속화 순서 원문" onClick={() => sidebar.open("persistence-order", codeRefs["persistence-order"])} />
            <CodeViewButton label="State 구조체 원문" onClick={() => sidebar.open("state-struct", codeRefs["state-struct"])} />
            <CodeViewButton label="F42 저장·조회 원문" onClick={() => sidebar.open("finalize-receipt", codeRefs["finalize-receipt"])} />
          </div>

          <ExplainedFormula
            question="다시 시작할 때 어느 저장 기록이 뒤졌는지 먼저 어떤 값으로 표시할 수 있을까?"
            idea={<>BlockStore 최고 높이에서 State와 application 높이를 각각 뺀다. 이 값만으로 복구가 결정되지는 않지만, 가능한 종료 지점은 빠르게 가를 수 있다.</>}
            formula={String.raw`g_s=H_b-H_s,\qquad g_a=H_b-H_a`}
            annotatedFormula={String.raw`\underbrace{g_s=H_b-H_s}_{\text{State가 뒤진 높이}},\qquad\underbrace{g_a=H_b-H_a}_{\text{application이 뒤진 높이}}`}
            operations={[
              { expression: String.raw`42-41=1`, annotation: ["BlockStore B42", "State S41", "State 저장 전 종료 가능"] },
              { expression: String.raw`42-42=0`, annotation: ["Application A42", "Commit 완료", "실제 app 재실행 금지"] },
              { expression: String.raw`(g_s,g_a)=(1,0)`, annotation: ["F42 height 확인", "mock app replay", "S42만 저장"] },
            ]}
            terms={[
              { symbol: "H_b", name: "BlockStore height", description: "연속 보존한 마지막 block의 높이다." },
              { symbol: "H_s", name: "State height", description: "State.LastBlockHeight의 값이다." },
              { symbol: "H_a", name: "Application height", description: "ABCI Info가 보고한 마지막 committed height다." },
              { symbol: "g_s,g_a", name: "높이 차이", description: "Block 원본에 비해 두 상태가 얼마나 뒤졌는지 나타낸다." },
            ]}
            assumptions={[
              "세 높이는 같은 chain·genesis·application instance에서 읽는다.",
              "BlockStore Base가 필요한 replay 구간보다 높다면 원본이 prune된 상태라서 별도 error다.",
              "높이가 같아도 AppHash가 다르면 복구 성공으로 보지 않는다.",
              "Application이나 State가 BlockStore보다 앞선 조합은 자동 rollback하지 않는다.",
            ]}
            interpretation="(Hb,Hs,Ha)=(42,41,42)는 application Commit 뒤 State 저장 전에 종료된 경우와 맞는다. 다만 저장된 F42와 최종 AppHash까지 확인해야 같은 실행의 기록이라고 판단할 수 있다."
          />

          <div id="paper-cometbft-state-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · State·Block persistence" citeKey={1} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/state/execution.go`}>
              <p><strong>문제:</strong> 합의 원본, application 결과, 다음 검증 State가 서로 다른 저장 경계에 남는다.</p>
              <p><strong>기여:</strong> Block→FinalizeBlock response→application Commit→State 순서와 crash recovery receipt를 구현한다.</p>
              <p><strong>전제:</strong> v0.40.0 consensus·State Store·ABCI application 계약을 함께 사용한다.</p>
              <p><strong>근거 범위:</strong> 한 node의 block 적용 과정에서 생기는 durable height와 AppHash다.</p>
              <p><strong>말하지 않는 것:</strong> 여러 DB의 원자 commit, external API exactly-once, 손상된 디스크 자동 복구를 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="replay" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">높이 조합마다 누가 replay를 맡을까?</h2>
          <ShortExplainer spec={STATE_REPLAY} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              다시 시작한 Handshaker는 application의 <code>Info</code> 응답에서 <code>H_a</code>와 AppHash를 읽고, BlockStore의
              <code>Base·Height</code>와 <code>State.LastBlockHeight</code>를 대조한다. 정상적인 CometBFT 기록이라면
              <code>H_s≤H_b≤H_s+1</code>이어야 하고, application은 <code>H_b</code>보다 앞설 수 없다.
            </p>
            <p>
              B42·S41·A42에서는 <code>LoadLastFinalizeBlockResponse(42)</code>로 F42를 읽고
              <code>newMockProxyApp(F42)</code>을 만든다. <code>replayBlock</code>은 B42와 F42로 S42를 계산하되 application DB에는
              T1을 다시 적용하지 않으며, 끝으로 S42의 AppHash가 application이 보고한 X42와 같은지 확인한다.
            </p>
          </div>
          <RecoveryDecisionViz />
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="높이 불변식 원문" onClick={() => sidebar.open("replay-guards", codeRefs["replay-guards"])} />
            <CodeViewButton label="Replay 분기 원문" onClick={() => sidebar.open("replay-decision", codeRefs["replay-decision"])} />
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>실제 application replay가 필요한 경우</h3>
            <p>
              B42·S41·A41이면 application도 41에 있으니 B42를 실제 application에 실행해 A42와 S42를 함께 만든다. B42·S42·A40처럼
              State만 앞선 경우에도 A41…A42를 실제 application에 replay하지만, 이미 앞서 있는 State를 다시 전진시키지는 않는다.
            </p>
            <h3>어떤 조합에서 멈추는가</h3>
            <ul>
              <li>Application이 BlockStore보다 앞서면 <code>ErrAppBlockHeightTooHigh</code>를 반환한다.</li>
              <li>State가 BlockStore보다 앞서거나 BlockStore가 State보다 두 칸 이상 앞서면 내부 불변식 위반이라 중단한다.</li>
              <li>Application이 뒤졌는데 필요한 block이 이미 prune됐다면 <code>ErrAppBlockHeightTooLow</code>를 반환한다.</li>
              <li>Height가 같아도 AppHash가 다르면 assertion이 실패한다. 숫자가 일치한다고 같은 상태임이 증명되지는 않는다.</li>
              <li>F42가 없거나 저장된 receipt height가 다르면 mock replay를 추측으로 대신하지 않는다.</li>
            </ul>
          </div>
          <div id="paper-cometbft-blockstore-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · consensus/replay.go" citeKey={2} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/consensus/replay.go`}>
              <p><strong>문제:</strong> 재시작 시 BlockStore·State·application의 durable progress가 다를 수 있다.</p>
              <p><strong>기여:</strong> Height 불변식, real application replay, saved response 기반 mock replay와 AppHash 검사를 구현한다.</p>
              <p><strong>전제:</strong> 필요한 block 구간과 마지막 FinalizeBlock 응답이 local store에 남아 있다.</p>
              <p><strong>근거 범위:</strong> ABCI handshake부터 local crash replay가 끝날 때까지의 분기다.</p>
              <p><strong>말하지 않는 것:</strong> 임의 DB 손상 복구, 잘못 초기화한 application 자동 rollback, 외부 side effect 중복 제거를 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="state-sync" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">새 node의 state sync, 로컬 crash replay와 다른 문제</h2>
          <ShortExplainer spec={STATE_SYNC} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Crash replay는 같은 node의 local records를 대조한다. State sync는 genesis부터 모든 block을 실행하는 대신 외부에서 application
              snapshot chunk를 받는다. 그래서 <code>trust_height·trust_hash·trust_period</code>로 light client 신뢰 기준부터 세워야 한다.
            </p>
            <p>
              State provider는 snapshot height <code>h</code>뿐 아니라 <code>h+1</code>과 <code>h+2</code>의 verified light blocks를 읽어
              Last·Current·Next validator set을 구성한다. Chunk 적용 뒤 application이 보고한 height·AppHash·app version이 trusted state와
              모두 맞아야 <code>Bootstrap</code>으로 State와 seen commit을 저장하고 block sync로 전진한다.
            </p>
          </div>
          <StateSyncBoundaryViz />
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="State sync 검증 원문" onClick={() => sidebar.open("state-sync-verify", codeRefs["state-sync-verify"])} />
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>Snapshot bytes를 받은 것만으로는 신뢰가 생기지 않는다</h3>
            <p>
              Snapshot provider와 trusted header provider는 맡은 책임이 다르다. Application이 모든 chunk를 적용했다고 응답해도 그것만으로는
              부족하며, 적용한 결과의 AppHash와 height가 light client로 검증한 값과 일치해야 새 node의 시작점이 된다.
            </p>
            <h3>이 글만으로 답해 볼 질문</h3>
            <ol>
              <li>F42가 State Store와 별도 서버에 있는 것이 아닌데도 별도 receipt로 구분하는 이유는 무엇일까?</li>
              <li>B42·S41·A42에서 실제 application 대신 mock application을 쓰는 까닭은 무엇일까?</li>
              <li>B42·S41·A41과 B42·S42·A40의 replay 경로는 어떻게 다를까?</li>
              <li>Height가 모두 42여도 AppHash 비교가 필요한 반례를 하나 만들어 볼 수 있을까?</li>
              <li>State sync에서 h·h+1·h+2 header는 각각 어디에 쓰일까?</li>
            </ol>
          </div>
          <div id="paper-cometbft-state-sync-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · statesync/syncer.go · stateprovider.go" citeKey={3} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/statesync/syncer.go`}>
              <p><strong>문제:</strong> 외부 snapshot으로 복원한 application state를 검증된 consensus state에 연결한다.</p>
              <p><strong>기여:</strong> Trusted AppHash·State·commit 조회, chunk 적용, app version·height·hash 확인과 local bootstrap을 구현한다.</p>
              <p><strong>전제:</strong> 유효한 trust anchor, light client providers와 application snapshot protocol 지원이 필요하다.</p>
              <p><strong>근거 범위:</strong> Snapshot 선택부터 State·seen commit bootstrap까지의 검증 경계다.</p>
              <p><strong>말하지 않는 것:</strong> 임의 provider의 정직성, 만료된 trust root의 안전성, snapshot 밖 external state를 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <CosmosCoreMapReturn
          currentSlug="cometbft-state"
          closure="CometBFT는 BlockStore·State Store의 FinalizeBlock receipt·State snapshot·application DB를 서로 다른 durable progress로 다룬다. 다시 시작할 때는 height 불변식과 AppHash를 보고 real replay와 mock replay를 고르며, 새 node의 state sync에는 light-client trust와 snapshot 결과 검증이 따로 필요하다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ cometbft: cometbftStateTree }}
        projectMetas={{ cometbft: { id: "cometbft", label: "CometBFT v0.40.0 · Go", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" } }}
      />
    </>
  );
}
