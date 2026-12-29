import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import CosmosCoreLocator, { CosmosCoreMapReturn } from "../CosmosCoreLocator";
import { codeRefs } from "./codeRefs";
import { cometbftTree } from "./fileTrees";
import { officialCometBFTCodeRefs } from "./officialCodeRefs";
import CometBFTArchFlowViz from "./viz/CometBFTArchFlowViz";
import CrashReplayViz from "./viz/CrashReplayViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMET_LIFECYCLE, COMET_OWNERS, COMET_RESTART, COMET_SOURCE } from "./viz/sectionHeads.shorts";

const COMMIT = "0880b4d378f347ab16e54ec677ff50d803f37d62";
const SOURCE = `https://github.com/cometbft/cometbft/tree/${COMMIT}`;
const ALL_CODE_REFS = { ...codeRefs, ...officialCometBFTCodeRefs };

const OWNER_ROWS = [
  ["P2P · RPC", "바이트를 받아 peer(연결된 이웃 노드)에게 옮긴다.", "수신·전파", "/cs/blockchain/cometbft-p2p"],
  ["Mempool", "노드마다 다음 블록에 넣을 후보를 관리한다.", "CheckTx·recheck", "/cs/blockchain/cometbft-mempool"],
  ["Consensus", "제안(proposal)과 투표(vote)로 블록 순서를 정한다.", "height·round·commit", "/cs/blockchain/cometbft-consensus"],
  ["ABCI application", "순서가 정해진 바이트를 읽어 앱 상태를 바꾼다.", "FinalizeBlock·Commit", "/cs/blockchain/cometbft-abci"],
  ["BlockExecutor · stores", "블록·응답·AppHash·다음 State를 다시 살릴 수 있는 순서로 남긴다.", "검증·저장", "/cs/blockchain/cometbft-execution"],
] as const;

export default function Overview() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">

        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">
            세 단계가 성공했다는 말은 각각 무엇을 보여 줄까
          </h2>
        </div>

        <CometBFTArchFlowViz />

        <p>
          높이 40까지 저장한 노드에 Alice→Bob 10이라는 거래 바이트가 도착했다고 하자. 이 바이트가 어느 노드의
          후보 목록에 들어갔다가 검증자들이 결정했다는 증거가 되고, 앱의 높이 41 상태로 바뀌기까지를 한 번만
          끝까지 따라간다.
        </p>

        <p className="text-lg leading-8">
          <strong>CometBFT는 Alice와 Bob의 잔액 규칙을 모른다.</strong> P2P와 mempool로 속을 해석하지 않은
          바이트를 모으고, 검증자(validator) 투표로 정상 노드가 모두 따를 블록 순서를 정한 다음 ABCI를 거쳐
          앱에 넘긴다. ABCI는 합의 엔진과 앱이 요청과 응답을 주고받는 접점이다. 잔액·권한·수수료(fee)를
          해석하고 AppHash(앱 상태를 요약한 해시)를 계산하는 쪽은 앱이다.
        </p>
        <p>
          앞 글인 <Link to="/cs/blockchain/cosmos-sdk" className="font-bold text-primary hover:underline">Cosmos SDK transaction 글</Link>은
          앱 안에서 상태를 따로 떼어 고치는 갈래(state branch)를 다룬다. 이 글은 한 단계 위에서
          <strong> 어떤 바이트가 어느 높이의 입력이 되는지</strong>를 다룬다. 둘을 섞어 읽으면 합의에서
          커밋된 순간과 앱 상태가 디스크에 남은 순간을 같다고 오해할 수 있다.
        </p>
        <ContentBoundary article="cometbft" />
        <CosmosCoreLocator
          currentSlug="cometbft"
          region="거래 전달 · 순서 결정 · 앱에 넘기기"
          question="한 노드가 받은 거래는 언제 모든 검증자가 실행할 하나의 블록 순서가 될까?"
        />
      </section>

      <section id="owners" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">경로는 하나인데 상태를 쓰는 곳은 다섯이다</h2>
        <ShortExplainer spec={COMET_OWNERS} />
        <p>
          구성 요소는 앞 단계가 남긴 확인 기록을 입력으로 받을 뿐이고, 뒤 단계가 성공한다고 대신 약속하지
          않는다. RPC에서 성공 응답을 받은 거래가 다른 노드에는 없을 수 있고, 전체 투표력의 3분의 2를 넘는
          precommit(커밋 직전 투표)을 본 노드도 그 블록의 바이트는 아직 받지 못했을 수 있다.
        </p>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-5">
          {OWNER_ROWS.map(([owner, role, state, href], index) => (
            <Link key={owner} to={href} className="min-w-0 bg-background p-4 hover:bg-muted/40">
              <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-2 block break-keep text-sm leading-6">{owner}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{role}</p>
              <p className="mt-3 border-t border-border pt-2 text-[10px] font-bold text-primary">{state}</p>
            </Link>
          ))}
        </div>

        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">상태를 쓰는 곳:</strong> 어떤 거래가 mempool에 있는지는 노드마다
          따로이고, consensus는 블록 순서를 정한다. 앱은 거래 결과와 AppHash를 계산하며, BlockExecutor는 여러
          저장 지점을 차례대로 잇는다. 어느 한 구성 요소도 이 네 상태를 혼자 갖지 않는다.
        </aside>
      </section>

      <section id="lifecycle" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 코드에서 후보 등록·결정·저장은 어디서 갈릴까?</h2>
        <ShortExplainer spec={COMET_LIFECYCLE} />
        <p>
          v0.40.0의 <code>CListMempool.CheckTx</code>는 이 노드의 저장 여유와 중복 여부를 확인한 다음 앱의
          CheckTx를 비동기로, 곧 답을 기다리지 않는 방식으로 부른다. 통과했다는 결과는 이 노드가 거래를
          후보로 보관했다는 뜻이다.
        </p>
        <p>
          consensus의 <code>enterCommit</code>은 같은 라운드(round, 한 높이 안의 합의 시도)에 3분의 2를 넘는
          precommit이 있는지 확인한다. 그 해시의 블록 바이트까지 있어야 <code>finalizeCommit</code>으로
          넘어간다. 그 뒤 BlockExecutor가 FinalizeBlock 응답, 앱의 Commit, CometBFT State를 차례로 저장한다.
        </p>

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="CheckTx 후보 등록 코드" onClick={() => sidebar.open("cometbft-checktx-v040", officialCometBFTCodeRefs["cometbft-checktx-v040"])} />
          <CodeViewButton label="+2/3 precommit 판정 코드" onClick={() => sidebar.open("cometbft-entercommit-v040", officialCometBFTCodeRefs["cometbft-entercommit-v040"])} />
          <CodeViewButton label="FinalizeBlock·Commit 저장 순서" onClick={() => sidebar.open("cometbft-applycommit-v040", officialCometBFTCodeRefs["cometbft-applycommit-v040"])} />
        </div>

        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3">
          {[
            ["후보 등록", "CheckTx OK", "이 노드의 후보가 됐다는 뜻이다. 블록 포함·합의·실행은 아직 남았다."],
            ["결정", "+2/3 precommit", "어느 높이·라운드의 BlockID(블록 식별값)가 정해졌다는 증거다. 앱의 실행 결과는 아직 남았다."],
            ["저장", "Commit + State", "앱의 높이·AppHash와 CometBFT State가 맞아야 다음 높이의 기준이 된다."],
          ].map(([kind, receipt, boundary]) => (
            <div key={kind} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-primary">{kind}</span>
              <strong className="mt-2 block break-keep text-sm leading-6">{receipt}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{boundary}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">중간에 멈추면 마지막으로 남은 기록에서 다시 시작한다</h2>
        <ShortExplainer spec={COMET_RESTART} />
        <p>
          실패했을 때의 동작도 같은 지점을 기준으로 읽는다. CheckTx 뒤에 노드가 멈추면 커밋된 상태는 바뀌지
          않았고 클라이언트가 거래를 다시 보낼 수 있다. 3분의 2를 넘는 precommit은 모았는데 블록 바이트가
          없으면, consensus 쪽은 그 해시의 블록 조각(part)을 받을 때까지 앱 실행으로 넘어가지 않는다.
        </p>
        <CrashReplayViz />
        <p>
          앱의 Commit은 끝났는데 CometBFT State를 저장하기 전에 멈춘 경우는 더 조심해야 한다. 다시 켤 때 하는
          맞춰 보기(restart handshake)가 BlockStore와 저장해 둔 FinalizeBlock 응답, 앱의 높이·AppHash, CometBFT
          State를 견주어 빠진 단계를 다시 실행한다.
        </p>
        <p>
          이때 handshake는 저장해 둔 FinalizeBlock 응답을 돌려주는 가짜 앱(mock app)에 블록을 다시 실행해
          State만 맞추므로 실제 앱의 FinalizeBlock은 다시 부르지 않는다. 중복 위험은 앱이 BlockStore보다
          뒤처져 실제 앱에 블록을 다시 실행할 때 생긴다. 그때 FinalizeBlock 안에서 이메일이나 결제 API 같은
          바깥 작업을 무조건 다시 부르면 중복될 수 있으므로, 합의 상태에 남긴 보낼 일 목록(outbox)과 바뀌지
          않는 거래 ID로 따로 맞춰야 한다.
        </p>

        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs leading-5">
            <thead><tr className="border-y border-border"><th className="p-3">마지막 확인 기록</th><th className="p-3">기준 상태</th><th className="p-3">이어서 할 일</th></tr></thead>
            <tbody>
              <tr className="border-b border-border"><td className="p-3 font-bold">CheckTx OK</td><td className="p-3">h40 그대로</td><td className="p-3 text-muted-foreground">다시 퍼뜨리거나 다시 보낼 수 있고, 블록에 들어갔는지 다시 확인한다.</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-bold">+2/3 precommit, block 없음</td><td className="p-3">B41 순서 결정</td><td className="p-3 text-muted-foreground">같은 BlockID의 블록 조각을 받아 해시를 확인한다.</td></tr>
              <tr className="border-b border-border"><td className="p-3 font-bold">앱 h41, State h40</td><td className="p-3">앱이 한 단계 앞섬</td><td className="p-3 text-muted-foreground">높이·AppHash를 견주고, 저장한 FinalizeBlock 응답을 쓰는 가짜 앱에 다시 실행해 State를 저장한다.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">왜 CometBFT v0.40.0 한 시점의 코드만 읽을까?</h2>
        <ShortExplainer spec={COMET_SOURCE} />
        <p>
          저장소의 main 가지, 최신 문서, 실제로 실행하는 프로그램이 서로 다른 판이면 메서드 이름과 저장 순서가
          섞인다. 그래서 여기서는 tag v0.40.0이 가리키는 commit <code>{COMMIT.slice(0, 12)}</code>을 기준으로 읽었다.
          실제 노드를 분석할 때는 CometBFT의 semver(판 번호)·git SHA, ABCI 프로토콜, 앱의 실행 파일과 설정,
          chain ID·높이, 데이터베이스 스키마를 함께 남겨야 한다.
        </p>

        <div id="paper-cometbft-repository" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={1} source="cometbft/cometbft · v0.40.0" href={SOURCE}>
            <p><strong>문제:</strong> 거래 후보 등록, BFT 결정, 앱 상태 저장이 서로 다른 코드 경로에 있다.</p>
            <p><strong>확인한 구현:</strong> <code>mempool/clist_mempool.go</code>, <code>consensus/state.go</code>, <code>state/execution.go</code>다.</p>
            <p><strong>고정한 버전:</strong> v0.40.0 annotated tag가 가리키는 코드 commit <code>{COMMIT.slice(0, 12)}</code>다.</p>
            <p><strong>넓혀 말하지 않는 것:</strong> 이 시점의 코드만으로는 앱의 업무 규칙이나 바깥 작업이 정확히 한 번 실행된다고 보장하지 못한다.</p>
          </CitationBlock>
        </div>

        <div id="paper-cometbft-abci-spec" className="scroll-mt-24">
          <CitationBlock type="paper" citeKey={2} source="CometBFT v0.40.0 · ABCI++ methods" href={`${SOURCE}/spec/abci/abci%2B%2B_methods.md`}>
            <p><strong>문제:</strong> 합의 엔진과 앱 사이에서 누가 요청하고 응답할 수 있는지, 어떤 순서로 부르는지를 정한다.</p>
            <p><strong>직접 뒷받침하는 범위:</strong> CheckTx, PrepareProposal, ProcessProposal, FinalizeBlock, Commit의 뜻이다.</p>
            <p><strong>전제:</strong> 같은 v0.40.0 프로토콜과 호환되고 결정적으로(같은 입력이면 같은 결과가 나오게) 동작하는 앱을 써야 한다.</p>
            <p><strong>넓혀 말하지 않는 것:</strong> 앱 데이터베이스의 원자성(전부 반영되거나 전혀 안 되는 성질)이나 바깥 API의 정확히 한 번 실행까지 보장하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-cometbft-consensus-spec" className="scroll-mt-24">
          <CitationBlock type="paper" citeKey={3} source="CometBFT v0.40.0 · Byzantine consensus" href={`${SOURCE}/spec/consensus/consensus.md`}>
            <p><strong>문제:</strong> 규칙을 어기는(Byzantine) 검증자와 통신 지연이 있어도 블록 순서를 하나로 정한다.</p>
            <p><strong>직접 뒷받침하는 범위:</strong> proposal·prevote·precommit, 라운드 바꾸기, 커밋 증거다.</p>
            <p><strong>전제:</strong> 해당 판이 정한 투표력, 고장 허용 한도, 서명, 부분 동기(partial synchrony) 가정을 따른다.</p>
            <p><strong>넓혀 말하지 않는 것:</strong> 앱 실행, 저장의 내구성, 모든 배포 환경의 지연 시간까지 정하지는 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <CosmosCoreMapReturn
        currentSlug="cometbft"
        closure="CometBFT는 거래 바이트를 노드마다의 mempool 후보로 받고, proposal·prevote·precommit으로 블록 순서를 하나로 정한 뒤 ABCI 앱에 넘긴다. CheckTx OK, +2/3 precommit, FinalizeBlock 결과, 앱의 Commit은 서로 다른 곳이 남기는 별도 확인 기록이며, 블록·State·앱 높이와 AppHash가 맞아야 다음 높이의 저장된 기준이 된다."
      />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={ALL_CODE_REFS}
        fileTrees={{ cometbft: cometbftTree }}
      />
    </article>
  );
}
