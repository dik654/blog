import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXECUTE_BLOCK_HEAD, SAVE_STATE_HEAD, VALIDATE_BLOCK_HEAD } from "./viz/sectionHeads.shorts";
import CosmosCoreLocator, { CosmosCoreMapReturn } from "../CosmosCoreLocator";
import BlockExecutorTraceViz from "./viz/BlockExecutorTraceViz";
import AppHashLagViz from "./viz/AppHashLagViz";
import { codeRefs } from "./codeRefs";
import { cometbftExecutionTree } from "./fileTrees";

const sourceCommit = "0880b4d378f347ab16e54ec677ff50d803f37d62";

export default function ModernCometBFTExecutionArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">결정된 B41이 세 저장 위치에 같은 높이로 남기까지</h2>
          <BlockExecutorTraceViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              높이 40의 CometBFT State를 <code>C40</code>, application이 디스크에 남긴 상태(durable state)를 <code>X40</code>이라
              부르고, 두 상태가 함께 가리키는 요약 값(commitment)은 <code>A40</code>이라 하자. 합의는 Alice가 Bob에게 10을 보내는
              transaction이 담긴 <code>B41</code>을 결정해 block store에 적었지만, application은 아직 <code>X40</code>이다.
            </p>
            <p className="text-lg leading-8">
              <code>BlockExecutor.ApplyBlock</code>은 먼저 B41이 C40의 정확한 다음 block인지 검사한 뒤 application에서 결과
              <code>R41</code>과 <code>A41</code>을 계산한다. 그러고 나서 R41, application state, CometBFT State를 중간에 멈춰도
              복구할 수 있는 순서로 저장하는데, 이 세 저장은 하나의 database transaction으로 묶이지 않는다.
            </p>
            <p>
              B41이 결정되기 전에 누가 무엇을 호출할 수 있는지는 <Link to="/cs/blockchain/cometbft-abci#overview">ABCI++ 글</Link>에서
              다뤘다. 여기서는 결정된 B41을 받은 다음의 검증과 저장, 재시작만 살핀다.
            </p>
          </div>
          <ContentBoundary article="cometbft-execution" />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>네 저장 위치가 말해 주는 사실은 서로 다르다</h3>
            <p>
              BlockStore의 B41은 합의가 순서를 결정했다는 증거다. FinalizeBlock이 계산한 transaction 결과와 update, A41은
              StateStore의 R41에 남아 나중에 복구할 때 근거가 된다.
            </p>
            <p>
              Application의 committed height가 41이면 실제 업무 상태(business state)가 디스크에 남았다는 뜻이다. CometBFT State
              C41은 다음 height의 validator·parameter·history commitment를 계산할 때 입력으로 쓴다.
            </p>
            <p>
              장애 로그에 “height 41 처리 완료”라고만 적으면 어느 기록을 가리키는지 알 길이 없다. Block height, 저장한 Finalize
              response, node State height, application committed height와 AppHash를 따로따로 적어야 한다.
            </p>
            <h3>코드는 release 이름에 더해 content commit까지 고정했다</h3>
            <p>
              아래 패널의 기준은 <code>v0.40.0</code> annotated tag가 가리키는 content commit <code>{sourceCommit}</code>의
              <code>state/validation.go</code>, <code>state/execution.go</code>, <code>consensus/replay.go</code>다. 기존 글에 있던
              교육용 재작성 코드는 공식 구현의 근거에서 뺐다.
            </p>
          </div>
          <CosmosCoreLocator
            currentSlug="cometbft-execution"
            region="결정된 block의 검증·실행·영속화"
            question="합의가 B41을 정했는데 왜 아직 처리가 끝난 게 아닐까? h41은 어떤 순서로 저장해야 완성될까?"
          />
        </section>

        <section id="validate-block" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">B41은 C40 바로 다음에 붙는 block일까?</h2>
          <ShortExplainer spec={VALIDATE_BLOCK_HEAD} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              B41이 같은 hash와 예상 height로 이미 검증돼 cache에 남아 있지 않다면 <code>ApplyBlock</code>은
              <code>validateBlock</code>을 부른다. 맨 앞의 <code>Block.ValidateBasic</code>이 block 안의 형식과 hash 관계를 살피고,
              이어서 현재 C40의 version, chain ID, 다음 height, LastBlockID, Header commitment와 하나씩 맞춰 본다.
            </p>
          </div>
          <AppHashLagViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              B41 Header의 AppHash 자리에는 B41을 실행해 나올 A41이 아니라 <strong>실행 전 commitment A40</strong>이 있어야
              하고, A41은 다음 B42 Header에 들어간다. ValidatorsHash와 ConsensusHash, LastResultsHash도 마찬가지로 C40이 기억하는
              이전 결과와 맞아야 한다.
            </p>
          </div>
          <ExplainedFormula
            question="B41이 C40 위에서 실행할 수 있는 하나뿐인 다음 block이려면 어떤 연결을 확인해야 할까?"
            idea={<>Height, 직전 block의 식별값, 실행 전 application commitment가 모두 함께 이어져야 한다. 하나라도 어긋나면 다른 history나 다른 state 위에 B41을 적용하려는 셈이다.</>}
            formula={String.raw`\begin{aligned}h_B&=h_C+1\\B_{41}.\mathrm{LastBlockID}&=C_{40}.\mathrm{LastBlockID}\\B_{41}.\mathrm{AppHash}&=C_{40}.\mathrm{AppHash}=A_{40}\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}h_B&=\underbrace{h_C+1}_{\text{바로 다음 높이}}\\B_{41}.\mathrm{LastBlockID}&=\underbrace{C_{40}.\mathrm{LastBlockID}}_{\text{같은 직전 block}}\\B_{41}.\mathrm{AppHash}&=\underbrace{C_{40}.\mathrm{AppHash}=A_{40}}_{\text{실행 전 app commitment}}\end{aligned}`}
            operations={[
              { expression: String.raw`h_C+1`, annotation: ["C40 뒤에는 B41만 허용", "첫 block은 InitialHeight 규칙", "B42를 바로 적용하면 거절"] },
              { expression: String.raw`C_{40}.\mathrm{LastBlockID}`, annotation: ["직전 block hash와 part-set", "같은 history인지 확인", "다른 branch 실행을 차단"] },
              { expression: String.raw`A_{40}`, annotation: ["B41 실행 전 commitment", "A41과 비교하지 않음", "A41은 B42 Header에 연결"] },
            ]}
            terms={[
              { symbol: "h_B", name: "Block height", description: "검증하는 B41의 Header height다." },
              { symbol: "h_C", name: "State height", description: "C40의 LastBlockHeight다." },
              { symbol: "LastBlockID", name: "History link", description: "직전 block hash와 part-set header를 묶은 식별값이다." },
              { symbol: "A40", name: "Previous AppHash", description: "B41을 실행하기 전 application state의 commitment다." },
            ]}
            assumptions={[
              "첫 block은 LastBlockHeight+1 대신 설정해 둔 InitialHeight를 쓴다.",
              "Version·chain ID·validator·parameter·results commitment도 함께 일치해야 한다.",
              "LastCommit은 B40의 BlockID와 height 40을 state.LastValidators로 검증한다.",
              "구조 검증을 통과해도 T지급의 업무 처리가 성공한다는 보장은 없다.",
            ]}
            interpretation="C40 위에 B41을 실행하려면 B41이 같은 history와 같은 이전 application state를 가리켜야 한다. 이 조건이 맞아도 transaction은 FinalizeBlock에서 실패 result를 낼 수 있다."
          />
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="validateBlock 원문" onClick={() => sidebar.open("validate-block", codeRefs["validate-block"])} />
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>LastCommit, time, evidence 검사는 서로 다른 실패를 찾는다</h3>
            <p>
              InitialHeight가 아니라면 Header의 LastCommit은 B40에 대한 commit이어야 한다. <code>state.LastValidators.VerifyCommit</code>이
              chain ID, B40 BlockID, height 40과 서명의 voting power를 검사한다. ProposerAddress에는 올바른 길이와 현재 validator set 포함이라는 두 조건이 붙는다.
            </p>
            <p>
              Block time은 이전 시간보다 커야 할 뿐 아니라 LastCommit의 voting power 가중 중앙값 시간(weighted median time)과도
              같아야 한다. Evidence의 bytes 크기는 consensus parameter 한도를 넘지 못한다.
            </p>
            <p>
              Evidence 내용이 그 시점 기준으로 유효한지는 proposal validation 경로의 <code>EvidencePool.CheckEvidence</code>가
              맡는다. 이미 검증한 같은 block이면 <code>lastValidatedBlock</code> cache를 써서 중복 검사를 줄인다.
            </p>
            <p>
              검증에 실패하면 application의 FinalizeBlock을 부르지 않는다. 잘못된 block이 업무 상태에 닿지 못하도록 여기서 막고
              멈추는(fail-closed) 문인 셈이다.
            </p>
          </div>
          <div id="paper-cometbft-validation-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · state/validation.go" citeKey={1} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/state/validation.go`}>
              <p><strong>문제:</strong> B41이 현재 C40의 정확한 다음 상태 전이인지 실행하기 전에 확인한다.</p>
              <p><strong>기여:</strong> 구조·height·history·commitment·LastCommit·time·evidence size를 서로 다른 조건으로 나눠 검사한다.</p>
              <p><strong>전제:</strong> C40과 과거의 validator·consensus parameter 정보가 정확히 불러와져 있어야 한다.</p>
              <p><strong>근거 범위:</strong> CometBFT block과 chain State 사이의 구조적·암호학적 연결이다.</p>
              <p><strong>말하지 않는 것:</strong> T지급의 업무 성공, application Commit, 외부 효과는 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="execute-block" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Finalize 결과를 먼저 저장하고 다음 State 후보를 계산한다</h2>
          <ShortExplainer spec={EXECUTE_BLOCK_HEAD} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              검증을 통과한 B41은 <code>RequestFinalizeBlock</code>에 담겨 application으로 간다. 입력에는 block의 식별값과
              height·time, B40에서 결정된 commit, misbehavior, 순서가 정해진 transaction bytes가 들어간다.
            </p>
            <p>
              그러면 application은 transaction별 result, validator·parameter update, event와 A41을 돌려준다.
            </p>
            <p>
              B41에 transaction이 두 건이면 <code>TxResults</code>도 두 건이어야 한다. 수가 다르면 BlockExecutor는 R41을 저장하지도
              Commit하지도 않고 오류를 돌려준다. 반면 개별 transaction의 result가 실패 code여도 응답의 위치와 개수가 맞으면 block의
              상태 전이는 계속될 수 있다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="ApplyBlock 원문" onClick={() => sidebar.open("apply-block", codeRefs["apply-block"])} />
            <CodeViewButton label="updateState 원문" onClick={() => sidebar.open("update-state", codeRefs["update-state"])} />
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>R41은 application Commit보다 먼저 저장한다</h3>
            <p>
              <code>SaveFinalizeBlockResponse(41, R41)</code>이 먼저 성공해야 validator update 검증과 <code>updateState</code>로
              넘어간다. 이 기록 덕분에 application이 h41까지 commit한 뒤 node가 죽어도, 실제 application에 FinalizeBlock을 두 번
              적용하지 않고 C41을 다시 만들 수 있다.
            </p>
            <h3>updateState가 만든 C41*는 AppHash가 아직 비어 있다</h3>
            <p>
              <code>updateState</code>는 LastBlockHeight·ID·time, 세 validator snapshot, consensus parameter와 LastResultsHash를
              계산한다. Height 41에서 나온 validator update는 h43부터 적용되도록 시점을 적어 두고, parameter update는 h42부터 적용할
              값을 준비한다.
            </p>
            <p>
              돌려받은 C41*의 AppHash는 <code>nil</code>이며, application Commit이 성공한 뒤에야 R41.AppHash로 채운다.
            </p>
          </div>
          <ExplainedFormula
            question="B41 실행 결과와 최종 CometBFT State는 어떤 순서로 만들어질까?"
            idea={<>Application이 R41과 X41 후보를 계산하면 BlockExecutor가 C41*를 만든다. 그 뒤 application Commit이 성공한 것을 확인해야 A41을 넣은 C41을 저장할 수 있다.</>}
            formula={String.raw`\begin{aligned}R_{41},X_{41}^{*}&=F(X_{40},B_{41})\\C_{41}^{*}&=U(C_{40},B_{41},R_{41}),\quad C_{41}^{*}.\mathrm{AppHash}=\varnothing\\\mathrm{Commit}(X_{41}^{*})&\Rightarrow X_{41}\;\mathrm{durable}\\C_{41}&=C_{41}^{*}[\mathrm{AppHash}\leftarrow R_{41}.\mathrm{AppHash}]\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}R_{41},X_{41}^{*}&=\underbrace{F(X_{40},B_{41})}_{\text{FinalizeBlock 계산}}\\C_{41}^{*}&=\underbrace{U(C_{40},B_{41},R_{41})}_{\text{CometBFT next State}},\quad \mathrm{AppHash}=\varnothing\\\mathrm{Commit}(X_{41}^{*})&\Rightarrow\underbrace{X_{41}\;\mathrm{durable}}_{\text{application 영속화}}\\C_{41}&=\underbrace{C_{41}^{*}[\mathrm{AppHash}\leftarrow A_{41}]}_{\text{StateStore 저장}}\end{aligned}`}
            operations={[
              { expression: String.raw`F(X_{40},B_{41})`, annotation: ["결정된 transaction 순서 실행", "R41과 A41 계산", "아직 disk commit 아님"] },
              { expression: String.raw`U(C_{40},B_{41},R_{41})`, annotation: ["validator·parameter 갱신", "LastResultsHash 계산", "AppHash는 nil 유지"] },
              { expression: String.raw`\mathrm{Commit}(X_{41}^{*})`, annotation: ["application이 먼저 durable", "반환 전 영속화 계약", "성공 뒤 C41 저장 가능"] },
            ]}
            terms={[
              { symbol: "R41", name: "Finalize response", description: "TxResults, validator·parameter update, event와 A41을 담아 저장할 수 있는 결과다." },
              { symbol: "X41*", name: "Application candidate", description: "FinalizeBlock으로 계산했지만 아직 Commit하지 않은 application state다." },
              { symbol: "C41*", name: "Node State candidate", description: "Header와 R41은 반영했지만 AppHash가 아직 비어 있는 CometBFT State다." },
              { symbol: "C41", name: "Saved node State", description: "Commit이 성공한 뒤 A41을 넣어 StateStore에 저장한, 다음 height의 입력이다." },
            ]}
            assumptions={[
              "FinalizeBlock은 같은 X40과 B41에는 같은 R41을 돌려준다.",
              "Application은 Commit을 반환하기 전에 X41을 디스크에 남긴다.",
              "R41 저장, application Commit, C41 저장은 하나의 atomic transaction으로 묶이지 않는다.",
              "외부 결제(payment)·webhook에는 이 식 밖에서 중복 처리를 막는(idempotency) 기록이 따로 필요하다.",
            ]}
            interpretation="R41 계산에 성공했다고 끝난 것은 아니다. R41을 먼저 저장하고, application Commit이 성공한 뒤에야 A41을 담은 C41을 저장한다."
          />
        </section>

        <section id="save-state" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Commit 뒤에 멈추면 남은 높이로 다시 할 일을 고른다</h2>
          <ShortExplainer spec={SAVE_STATE_HEAD} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>Commit</code>은 mempool을 잠그고 대기 중인 ABCI 요청을 모두 내보낸(flush) 다음 application Commit을 부른다.
              성공하면 <code>asyncUpdateMempool</code>을 goroutine으로 띄우고 바로 돌아온다. 잠금은 Mempool Update가 끝날 때까지
              유지되지만, 그동안에도 ApplyBlock은 evidence pool 갱신과 C41 저장을 이어 갈 수 있다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Commit 순서 원문" onClick={() => sidebar.open("commit-order", codeRefs["commit-order"])} />
            <CodeViewButton label="Replay 분기 원문" onClick={() => sidebar.open("replay-decision", codeRefs["replay-decision"])} />
          </div>
          <div className="not-prose my-8 overflow-hidden border border-border">
            <div className="grid grid-cols-[4rem_4rem_4rem_minmax(0,1fr)] gap-px bg-border text-[10px] leading-5 sm:grid-cols-[7rem_7rem_7rem_minmax(0,1fr)] sm:text-sm">
              <strong className="bg-muted p-2.5 sm:p-3">BlockStore</strong>
              <strong className="bg-muted p-2.5 sm:p-3">StateStore</strong>
              <strong className="bg-muted p-2.5 sm:p-3">Application</strong>
              <strong className="bg-muted p-2.5 sm:p-3">재시작 때 할 일</strong>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 sm:p-3">h40</span>
              <span className="bg-background p-2.5 sm:p-3">h40</span>
              <span className="bg-background p-2.5 sm:p-3">실제 application에 B41을 다시 실행(replay)해 R41·Commit·C41 저장을 다시 한다.</span>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 sm:p-3">h40</span>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 sm:p-3">저장해 둔 R41을 돌려주는 가짜(mock) application으로 C41만 다시 만든다.</span>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 sm:p-3">AppHash를 맞춰 본 뒤 다음 height로 넘어간다.</span>
              <span className="bg-background p-2.5 sm:p-3">h40</span>
              <span className="bg-background p-2.5 sm:p-3">h40</span>
              <span className="bg-background p-2.5 sm:p-3">h41</span>
              <span className="bg-background p-2.5 font-semibold text-destructive sm:p-3">Application이 BlockStore보다 앞선, 있을 수 없는 조합으로 보고 멈춘다.</span>
            </div>
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>Timeout은 실행되지 않았다는 증거가 아니다</h3>
            <p>
              FinalizeBlock이나 Commit의 응답을 받지 못했어도 원격 application에서는 요청이 끝났을 수 있다. 호출한 쪽의 timeout만
              보고 B41을 다시 적용하면 transaction과 외부 부수 효과가 두 번 일어날 수 있다. 그래서 재시작할 때는 마지막 응답 대신
              디스크에 남은 block·response·State와 application <code>Info</code>의 height·AppHash를 보고 판단한다.
            </p>
            <h3>EventBus는 완료를 보증하는 영수증이 아니다</h3>
            <p>
              v0.40.0 원문은 Commit과 State Save 사이에서 crash가 나면 replay 중에 event를 다시 발행하지 않는다고 적어 둔다.
              반대로 다른 crash 구간에서는 event가 중복될 수 있다.
            </p>
            <p>
              따라서 consumer는 event를 한 번 받았다고 정산이 끝난 것으로 여기면 안 된다. block height·tx index 같은 고유 key로 체인
              상태를 다시 조회하고, 여러 번 처리해도 결과가 같게(idempotent) 만들어야 한다.
            </p>
            <h3>실패했을 때의 동작을 한 줄씩 나눠 보면</h3>
            <ul>
              <li>Header commitment나 LastCommit이 틀리면 application을 실행하기 전에 B41을 거절한다.</li>
              <li>Transaction 수와 result 수가 다르면 R41을 저장하지도 Commit하지도 않는다.</li>
              <li>Application Commit이 실패하면 C41을 저장하지 않는다.</li>
              <li>Application은 h41인데 StateStore가 h40이면 R41의 mock application으로 C41만 복원한다.</li>
              <li>Application이나 StateStore가 BlockStore보다 앞서면 자동으로 진행하지 않고 불변 조건 위반(invariant failure)으로 멈춘다.</li>
            </ul>
          </div>
          <div id="paper-cometbft-execution-v040" className="scroll-mt-24">
            <CitationBlock source="CometBFT v0.40.0 · state/execution.go · consensus/replay.go" citeKey={2} type="code" href={`https://github.com/cometbft/cometbft/blob/${sourceCommit}/state/execution.go`}>
              <p><strong>문제:</strong> 합의된 B41을 application과 여러 CometBFT store에 복구할 수 있는 순서로 반영한다.</p>
              <p><strong>기여:</strong> ApplyBlock의 순서, Commit 전 결과 저장, mempool 잠금·비동기 Update, height 조합별 real·mock replay를 구현한다.</p>
              <p><strong>전제:</strong> Application이 Commit의 영속화 약속(durability 계약)을 지키고, local block·response를 가지고 있으며, chain 설정이 같아야 한다.</p>
              <p><strong>근거 범위:</strong> v0.40.0 node/application의 상태 전이와 local 재시작이다.</p>
              <p><strong>말하지 않는 것:</strong> 외부 payment·webhook이 정확히 한 번(exactly-once) 처리되는 것, 손상된 database의 자동 수리, 임의 rollback은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>이 글만으로 답해 볼 질문</h3>
            <ol>
              <li>B41 Header의 AppHash가 A41이 아니라 A40인 까닭은 무엇일까?</li>
              <li>R41 저장이 application Commit보다 앞서는 까닭을 crash 위치와 연결해 설명할 수 있을까?</li>
              <li>C41*의 AppHash가 비어 있는 까닭은 무엇이고, 마지막에 언제 채울까?</li>
              <li>BlockStore h41, StateStore h40일 때 application이 h40인지 h41인지에 따라 replay 대상은 왜 달라질까?</li>
              <li>EventBus 구독자는 왜 영속 기록과 idempotency key를 따로 가져야 할까?</li>
            </ol>
          </div>
        </section>

        <CosmosCoreMapReturn
          currentSlug="cometbft-execution"
          closure="BlockExecutor는 합의된 B41을 곧바로 끝난 것으로 치지 않는다. C40과 이어지는지 검사하고 R41을 먼저 저장한 뒤 application X41을 Commit하며, 마지막에 A41을 넣은 C41을 저장한다. 재시작할 때는 BlockStore·StateStore·application height 조합을 보고 실제 application replay와 저장한 response의 replay를 가른다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ cometbft: cometbftExecutionTree }}
        projectMetas={{
          cometbft: {
            id: "cometbft",
            label: "CometBFT · Go",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </>
  );
}
