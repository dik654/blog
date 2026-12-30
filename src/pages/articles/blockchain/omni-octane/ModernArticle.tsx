import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import CosmosEvmLocator, { CosmosEvmMapReturn } from "../CosmosEvmLocator";
import { codeRefs } from "./codeRefs";
import { omniTree } from "./fileTrees";
import { OctaneEvidenceBoundaryViz, OctanePayloadTraceViz } from "./viz/ModernOctaneViz";
import PrepareBuildViz from "./viz/PrepareBuildViz";
import EngineStatusPathViz from "./viz/EngineStatusPathViz";
import EventBranchViz from "./viz/EventBranchViz";

const SHA = "9864f25fa9bcb473ee34d2442012fc5fbd2683ea";
const REPO = `https://github.com/omni-network/omni/tree/${SHA}`;
const README = `https://github.com/omni-network/omni/blob/${SHA}/octane/README.md`;
const ABCI = `https://github.com/omni-network/omni/blob/${SHA}/octane/evmengine/keeper/abci.go`;
const MSG = `https://github.com/omni-network/omni/blob/${SHA}/octane/evmengine/keeper/msg_server.go`;
const EVENTS = `https://github.com/omni-network/omni/blob/${SHA}/octane/evmengine/keeper/events.go`;
const ENGINE = `https://github.com/omni-network/omni/blob/${SHA}/lib/ethclient/engineclient.go`;
const ENGINE_SPEC = "https://github.com/ethereum/execution-apis/tree/5aebdfdd45cadeb723be4bd45b4611b71c8b1c85";

export default function ModernOctaneArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">P101 하나가 확정되기까지</h2>
          <OctanePayloadTraceViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              CometBFT는 높이 101의 제안과 투표, commit 순서를 결정하고, 실행 클라이언트(execution client)는 H100 위에 EVM payload
              P101을 만들어 실행할 수 있는지와 어느 블록이 canonical head인지를 관리한다. 두 쪽의 상태는 Halo 앱 안의 Octane
              모듈이 ABCI와 인증된 Engine API 사이에서 이어 준다.
            </p>
            <p className="text-lg leading-8">
              출발점은 commit이 끝난 앱의 <code>AppHash A100</code>과 실행 head <code>H100</code>이다. 제안자가 <code>P101</code>을
              만들어 제안 <code>C101</code>로 내고 CometBFT가 <code>B101</code>을 확정한 뒤, 각 노드가 자기 실행 head를
              <code>EP101</code>로 옮길 때까지 같은 사례를 따라간다.
            </p>
          </div>
          <ContentBoundary article="omni-octane" />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>세 구성 요소가 각자 책임지는 상태</h3>
            <ul>
              <li><strong>CometBFT</strong>는 어느 제안이 높이 101의 블록으로 commit됐는지를 맡는다.</li>
              <li><strong>Halo·Octane</strong>이 챙기는 것은 payload 메시지와 keeper의 실행 head, 그리고 EVM 로그가 바꾸는 Cosmos 상태다.</li>
              <li><strong>실행 클라이언트</strong>는 payload 생성 캐시와 EVM 실행 판정, 자기 노드의 canonical chain을 맡는다.</li>
            </ul>
            <p>
              그래서 <code>payloadId</code>, <code>newPayloadV3 VALID</code>, CometBFT Commit, <code>forkchoiceUpdatedV3</code> 성공은
              서로 다른 완료 신호다. 앞에서 성공했다고 뒤도 성공했다고 넓혀 읽으면 노드가 어느 지점에서 멈췄는지 가려낼 수 없다.
            </p>
            <p>
              CometBFT의 ABCI++ 실행 순서가 낯설다면 <Link to="/cs/blockchain/cometbft-abci#overview">ABCI++ 한 요청 추적</Link>과
              <Link to="/cs/blockchain/cometbft-execution#overview"> BlockExecutor 저장 순서</Link>를 먼저 읽으면 이 글의 두 경계가 이어진다.
            </p>
          </div>

          <div id="paper-octane-snapshot" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={1} source="Omni Octane repository snapshot · 9864f25" href={REPO}>
              <p><strong>문제:</strong> CometBFT 앱과 EVM 실행 클라이언트가 실제로 어디에서 이어지는지 확인해야 한다.</p>
              <p><strong>기여:</strong> 고정한 monorepo에서 Halo 앱, Octane evmengine 모듈, Engine 클라이언트 연결 코드를 함께 볼 수 있다.</p>
              <p><strong>전제:</strong> commit과 Go 의존성, genesis·fork 설정, 실행 클라이언트 구성을 함께 고정한다.</p>
              <p><strong>근거 범위:</strong> commit {SHA.slice(0, 8)}의 공개 소스에 한정한다.</p>
              <p><strong>말하지 않는 것:</strong> 계속 바뀌는 main 브랜치, 모든 Engine 클라이언트와의 호환성, 보안 감사 완료, 고정된 처리량은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
          <div id="paper-octane-readme" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={2} source="Octane README · work-in-progress status" href={README}>
              <p><strong>문제:</strong> 프로젝트가 내건 목표와 지금 구현을 마친 범위를 구분해야 한다.</p>
              <p><strong>기여:</strong> README는 ABCI 2.0·Engine API 프레임워크라는 목표와 Halo 예제, 아직 작업 중(work-in-progress)인 상태를 밝힌다.</p>
              <p><strong>전제:</strong> 같은 commit의 코드와 테스트를 함께 읽는다.</p>
              <p><strong>근거 범위:</strong> 프로젝트가 스스로 선언한 구조 목표와 공개 상태까지다.</p>
              <p><strong>말하지 않는 것:</strong> README의 목표 문장은 클라이언트 간 동일 동작이나 운영 준비 완료, 성능 결과를 뜻하지 않는다.</p>
            </CitationBlock>
          </div>
          <CosmosEvmLocator
            currentSlug="omni-octane"
            region="ABCI의 제안·확정 호출과 Engine API payload의 상태 연결"
            question="실행 클라이언트가 P101을 VALID라고 판정하면 CometBFT 높이 101과 EVM의 canonical head(기준 체인의 끝)도 곧바로 확정될까?"
          />
        </section>

        <section id="proposal-build" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">payload ID는 블록 영수증일까?</h2>
          <PrepareBuildViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              높이 101의 제안자는 keeper의 실행 head H100과 지금 블록 header의 AppHash A100을 읽는다. 자기가 다음 제안자라고 미리
              보고 시작해 둔 optimistic payload의 높이가 101이면 그 ID를 다시 쓰고, 다르면 <code>forkchoiceUpdatedV3</code>에 H100과
              payload 속성을 보내 새 build를 시작한다.
            </p>
            <p>
              build를 시작한 때부터 설정한 build delay가 지나면 <code>getPayloadV3(id101)</code>로 P101을 받는다. P101은 blob commitment, 이전 높이의 vote
              메시지와 함께 서명 없는 Cosmos 거래 하나로 인코딩돼 C101에 담긴다. 이 ID는 실행 클라이언트의 로컬 캐시에 속하므로,
              재시작이나 만료, unknown payload를 넘겨 쓸 수 있는 영구 식별자가 아니다. 블록 영수증은 더더욱 아니다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="PrepareProposal 원문" onClick={() => sidebar.open("prepare-payload", codeRefs["prepare-payload"])} />
            <CodeViewButton label="Engine status 원문" onClick={() => sidebar.open("engine-status", codeRefs["engine-status"])} />
          </div>

          <ExplainedFormula
            question="예시 build는 PrepareProposal의 10초 한도 안에 끝날까?"
            idea={<>한 번의 시도에서 FCU, 설정한 대기, payload 수신, 거래 인코딩에 걸린 시간을 더한다. 아래 네 수치는 설명용 가정이며 실제 배포에서 잰 값이 아니다.</>}
            formula={String.raw`T_{prepare}=0.15+0.40+0.20+0.05=0.80\ \mathrm{s}<10\ \mathrm{s}`}
            annotatedFormula={String.raw`\begin{gathered}
              \underbrace{T_{prepare}}_{\text{제안 준비}}=\underbrace{0.15}_{\text{FCU}}+\underbrace{0.40}_{\text{build delay}}+\underbrace{0.20}_{\text{getPayload}}+\underbrace{0.05}_{\text{encode}}\\[10pt]
              =\underbrace{0.80\ \mathrm{s}}_{\text{가정한 한 번의 시도}}<\underbrace{10\ \mathrm{s}}_{\text{고정 코드의 context 한도}}
            \end{gathered}`}
            mobileFormula={String.raw`\begin{gathered}
              \underbrace{T_{prepare}}_{\text{제안 준비}}=\underbrace{0.15}_{\text{FCU}}\\[8pt]
              {}+\underbrace{0.40}_{\text{build delay}}+\underbrace{0.20}_{\text{getPayload}}\\[8pt]
              {}+\underbrace{0.05}_{\text{encode}}\\[10pt]
              =\underbrace{0.80\ \mathrm{s}}_{\text{가정한 한 번의 시도}}\\[8pt]
              <\underbrace{10\ \mathrm{s}}_{\text{고정 코드의 context 한도}}
            \end{gathered}`}
            operations={[
              { expression: String.raw`0.15+0.40`, annotation: ["FCU 응답과 설정한 대기", "0.55초까지 사용"] },
              { expression: String.raw`+0.20+0.05`, annotation: ["payload 수신과 거래 인코딩", "합계 0.80초"] },
              { expression: String.raw`0.80<10`, annotation: ["이 가정에서는 한도 안", "길게 끄는 재시도는 따로 측정"] },
            ]}
            terms={[
              { symbol: "T_{prepare}", name: "제안 준비 시간", description: "PrepareProposal 한 번의 시도에서 build를 시작해 인코딩한 거래를 돌려줄 때까지의 시간이다." },
              { symbol: "0.15", name: "FCU 가정", description: "forkchoiceUpdatedV3 요청과 응답에 쓴 설명용 시간이다." },
              { symbol: "0.40", name: "build delay 가정", description: "payload를 가져오기 전에 기다리는 설명용 설정값이다." },
              { symbol: "0.20", name: "getPayload 가정", description: "id101로 P101 envelope를 받는 설명용 시간이다." },
              { symbol: "0.05", name: "인코딩 가정", description: "vote 메시지와 payload를 거래로 만드는 설명용 시간이다." },
            ]}
            assumptions={[
              "네 수치는 동작을 설명하려는 가정이며 실제로 잰 값이 아니다.",
              "10초는 고정한 abci.go의 context 제한 시간일 뿐, CometBFT의 일반적인 SLA가 아니다.",
              "네트워크 재시도, unknown payload, optimistic 캐시가 빗나간 경우는 별도 경로로 재야 한다.",
            ]}
            interpretation="평균 0.80초만 보고 충분하다고 판단할 수는 없다. 재시도가 context를 다 써 버리면 소스 주석대로 빈 제안 경로로 갈 수 있으므로, cold build와 optimistic hit, unknown payload, timeout을 각각 나눠 봐야 한다."
          />

          <div id="paper-octane-abci" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={3} source="Octane ABCI proposal bridge · 9864f25" href={ABCI}>
              <p><strong>문제:</strong> 제안에 주어진 시간 안에 실행 payload를 만들어 결정적인 메시지로 제출해야 한다.</p>
              <p><strong>기여:</strong> PrepareProposal 제한 시간, 미리 시작해 두는 optimistic build, V3 build·get, blob commitment, 거래 하나로 묶는 포장을 구현한다.</p>
              <p><strong>전제:</strong> 고정한 의존성과 자기 노드의 실행 head, fee recipient·withdrawal·vote 제공자, build 설정을 사용한다.</p>
              <p><strong>근거 범위:</strong> 고정한 <code>octane/evmengine/keeper/abci.go</code>의 제안 생성 경로다.</p>
              <p><strong>말하지 않는 것:</strong> payload ID가 오래 보존된다는 것, 합의 commit, 모든 배포에서 10초 안에 끝난다는 것은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="validate-finalize" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">후보 검사와 head 전진은 다른 일이다</h2>
          <EngineStatusPathViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              ProcessProposal 경로는 먼저 모듈 권한, withdrawals 순서, witness가 없어야 한다는 규칙, fee recipient, 부모 H100, 블록
              번호, timestamp 범위, Random 값을 검사한다. 이어서 <code>newPayloadV3</code>가 INVALID를 돌려주면 제안을 거절한다.
            </p>
            <p>
              SYNCING과 ACCEPTED는 VALID와 같은 판정이 아니다. 그래도 처음 동기화 중인 노드가 목표 head를 받을 수 있도록, 이 고정
              구현은 후보 경로를 계속 진행한다.
            </p>
            <p>
              CometBFT가 C101을 B101로 commit하면 Finalize 모드가 같은 payload를 <code>newPayloadV3</code>에 다시 넣고,
              <code>forkchoiceUpdatedV3</code>(FCU)가 VALID를 돌려줄 때까지 SYNCING과 전송 오류를 재시도한다. 성공하면 자기 노드의
              head·safe·finalized가 모두 EP101로 나아간다. ProcessProposal의 VALID만으로는 이 포인터가 움직이지 않는다.
            </p>
          </div>
          <OctaneEvidenceBoundaryViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>위 표처럼 신호마다 알려 주는 범위가 다르다. 그 가운데 head를 실제로 옮기는 조건은 아래 식으로 적을 수 있다.</p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Envelope 검사 원문" onClick={() => sidebar.open("verify-payload-envelope", codeRefs["verify-payload-envelope"])} />
            <CodeViewButton label="ProcessProposal 원문" onClick={() => sidebar.open("process-candidate", codeRefs["process-candidate"])} />
            <CodeViewButton label="Finalize 원문" onClick={() => sidebar.open("finalize-payload", codeRefs["finalize-payload"])} />
          </div>

          <ExplainedFormula
            question="무엇이 갖춰져야 P101이 이 노드의 canonical 실행 head가 될까?"
            idea={<>후보 판정과 합의 commit을 따로 기록하고, commit된 P101에 대한 Finalize의 FCU가 VALID일 때 자기 노드의 canonical 포인터를 바꾼다.</>}
            formula={String.raw`Commit(B_{101})\land FCU_3(EP_{101})=VALID\Rightarrow(head,safe,finalized)=(EP_{101},EP_{101},EP_{101})`}
            annotatedFormula={String.raw`\begin{gathered}
              \underbrace{Commit(B_{101})}_{\text{합의 순서 확정}}\land\underbrace{FCU_3(EP_{101})=VALID}_{\text{로컬 canonical 갱신 성공}}\\[10pt]
              \Rightarrow\underbrace{(head,safe,finalized)}_{\text{세 로컬 포인터}}=\underbrace{(EP_{101},EP_{101},EP_{101})}_{\text{같은 payload 해시}}
            \end{gathered}`}
            mobileFormula={String.raw`\begin{gathered}
              \underbrace{Commit(B_{101})}_{\text{합의 순서 확정}}\\[9pt]
              {}\land\underbrace{FCU_3(EP_{101})=VALID}_{\text{로컬 canonical 갱신 성공}}\\[10pt]
              \Rightarrow\underbrace{(head,safe,finalized)}_{\text{세 로컬 포인터}}\\[9pt]
              =\underbrace{(EP_{101},EP_{101},EP_{101})}_{\text{같은 payload 해시}}
            \end{gathered}`}
            operations={[
              { expression: String.raw`Commit(B_{101})`, annotation: ["validator 정족수의 합의 확인", "EVM 실행 판정을 대신하지 않음"] },
              { expression: String.raw`FCU_3(EP_{101})=VALID`, annotation: ["Finalize 경로에서 받은 로컬 Engine 확인", "SYNCING이면 재시도"] },
              { expression: String.raw`(head,safe,finalized)`, annotation: ["고정 구현의 즉시 확정 정책", "세 포인터를 EP101로 전진"] },
            ]}
            terms={[
              { symbol: "B_{101}", name: "commit된 CometBFT 블록", description: "C101이 validator 정족수의 합의 순서에 들어갔음을 나타내는 블록이다." },
              { symbol: "EP_{101}", name: "실행 payload 해시", description: "P101의 실행 블록 해시이며 로컬 Engine 포인터가 가리킬 값이다." },
              { symbol: "FCU_3", name: "ForkchoiceUpdated V3", description: "실행 클라이언트의 canonical 포인터를 바꾸는, 판본이 붙은 Engine API 호출이다." },
            ]}
            assumptions={[
              "같은 P101 바이트, 높이 101, 부모 H100, fork 설정을 사용한다.",
              "VALID·INVALID·SYNCING·ACCEPTED와 전송 오류는 서로 다른 결과로 기록한다.",
              "세 포인터를 같은 해시에 두는 것은 이 고정 Octane 구현의 정책이며, 일반적인 Ethereum finality 규칙이 아니다.",
            ]}
            interpretation="newPayloadV3가 VALID라고 해서 합의가 생기지는 않고, B101이 commit됐다고 해서 로컬 EVM head가 바뀌지도 않는다. 두 상태가 각각 어디까지 나아갔는지 봐야 노드가 멈춘 원인이 합의인지 Engine 동기화인지 나눌 수 있다."
          />

          <div id="paper-octane-finalize" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={4} source="Octane finalized payload handler · 9864f25" href={MSG}>
              <p><strong>문제:</strong> commit된 payload를 자기 노드의 canonical 실행 head와 앱 상태에 순서대로 반영해야 한다.</p>
              <p><strong>기여:</strong> Finalize 모드에서만 여는 검사, payload 재검사, newPayload, FCU, 이벤트 전달, 실행 head 갱신 순서를 구현한다.</p>
              <p><strong>전제:</strong> 같은 payload와 commit 문맥, 접속할 수 있고 맞는 Engine 클라이언트, 로컬 저장소를 사용한다.</p>
              <p><strong>근거 범위:</strong> 고정한 msg server의 확정 실행 경로다.</p>
              <p><strong>말하지 않는 것:</strong> 재시도가 언제 끝나는지, 노드 사이의 내구성, 외부에서 일어나야 할 일의 완료는 보장하지 않는다.</p>
            </CitationBlock>
          </div>
          <div id="paper-engine-api-contract" className="scroll-mt-24">
            <CitationBlock type="paper" citeKey={5} source="Ethereum execution-apis snapshot · 5aebdfdd" href={ENGINE_SPEC}>
              <p><strong>문제:</strong> 합의 클라이언트와 실행 클라이언트가 payload 생성·검증·fork choice를 타입이 정해진 JSON-RPC로 주고받아야 한다.</p>
              <p><strong>기여:</strong> 판본이 붙은 Engine 메서드와 payload status, schema를 정한 규약이 근거가 된다.</p>
              <p><strong>전제:</strong> 적용 중인 fork와 capability, 정확한 메서드·구조체 판본을 고정한다.</p>
              <p><strong>근거 범위:</strong> 표시한 execution-apis snapshot에 정의된 규약 범위다.</p>
              <p><strong>말하지 않는 것:</strong> Octane의 ABCI 포장·재시도·이벤트 처리나 모든 클라이언트의 호환성은 표준이 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="event-release" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">확정된 로그는 이벤트마다 따로 반영한다</h2>
          <EventBranchViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              FCU가 성공하면 Octane은 등록한 processor의 address와 topics로 EP101의 로그를 가져와 log index 순으로 정렬하고,
              이벤트마다 <code>CacheMultiStore</code> 분기(branch)를 하나씩 열어 실행한다. processor가 성공하면 그 분기를 부모 상태에
              쓰고, error나 panic이 나면 분기를 버린 채 다음 이벤트로 넘어간다.
            </p>
            <p>
              따라서 실행 head가 EP101이라고 해서 모든 EVM 로그의 효과가 앱 상태에 들어갔다고 볼 수는 없다. 실패한 이벤트가
              무엇인지와 성공한 분기가 몇 개인지를 따로 남기지 않으면 일부만 반영된 것을 찾지 못한다. 이 경로가 외부 체인에 메시지가
              도착했다는 증거가 되는 것도 아니다.
            </p>
          </div>
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Event branch 원문" onClick={() => sidebar.open("deliver-events", codeRefs["deliver-events"])} />
            <CodeViewButton label="Engine adapter 원문" onClick={() => sidebar.open("engine-status", codeRefs["engine-status"])} />
          </div>

          <ExplainedFormula
            question="관찰한 이벤트 5개 중 분기 4개만 상태에 쓰였다면 무엇을 남겨야 할까?"
            idea={<>같은 블록 해시와 같은 processor 구성에서 관찰한 이벤트 수, 실제로 부모 상태에 합친 분기 수, 실패한 이벤트의 식별 정보를 함께 남긴다.</>}
            formula={String.raw`C_{event}={4\over5}=0.8,\qquad N_{failed}=5-4=1`}
            annotatedFormula={String.raw`\begin{gathered}
              \underbrace{C_{event}}_{\text{이벤트 적용 비율}}={\underbrace{4}_{\text{Write된 branch}}\over\underbrace{5}_{\text{관찰한 event}}}=\underbrace{0.8}_{\text{부분 적용}},\\[11pt]
              \underbrace{N_{failed}}_{\text{다시 맞춰 볼 대상}}=5-4=\underbrace{1}_{\text{실패한 event}}
            \end{gathered}`}
            mobileFormula={String.raw`\begin{gathered}
              \underbrace{C_{event}}_{\text{이벤트 적용 비율}}\\[8pt]
              ={\underbrace{4}_{\text{Write된 branch}}\over\underbrace{5}_{\text{관찰한 event}}}=\underbrace{0.8}_{\text{부분 적용}},\\[11pt]
              \underbrace{N_{failed}}_{\text{다시 맞춰 볼 대상}}\\[8pt]
              =5-4=\underbrace{1}_{\text{실패한 event}}
            \end{gathered}`}
            operations={[
              { expression: String.raw`4/5`, annotation: ["같은 블록에서 관찰한 이벤트", "성공한 분기의 비율 0.8"] },
              { expression: String.raw`5-4`, annotation: ["Write되지 않은 이벤트 1개", "블록·log index·processor로 식별"] },
            ]}
            terms={[
              { symbol: "C_{event}", name: "이벤트 적용 비율", description: "관찰한 이벤트 가운데 분기를 부모 상태에 합친 비율이다." },
              { symbol: "N_{failed}", name: "실패한 이벤트 수", description: "error나 panic 때문에 분기를 쓰지 않은 이벤트 수다." },
            ]}
            assumptions={[
              "5와 4는 일부만 실패할 때의 동작을 설명하는 가정이며 측정 결과가 아니다.",
              "같은 실행 블록 해시, processor 등록 목록, log index 순서를 사용한다.",
              "적용 비율은 의미가 맞다는 것, 체인 사이 전달, 정확히 한 번 실행을 뜻하지 않는다.",
            ]}
            interpretation="0.8을 블록 성공률이라고 바꿔 부르면 안 된다. B101과 EP101은 확정됐지만 이벤트 하나가 Cosmos 상태에 낼 효과는 빠졌다는, 별개의 결과다."
          />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>어디에서 실패했느냐에 따라 결과가 다르다</h3>
            <ul>
              <li>payload ID를 찾지 못하면 새 build를 시작해야 한다. 옛 ID를 commit 영수증처럼 되살릴 수는 없다.</li>
              <li>envelope의 부모·높이·withdrawals·timestamp가 다르면 Engine에서 실행하기 전에 제안 검증이 멈춘다.</li>
              <li><code>newPayloadV3 INVALID</code>는 후보 거절이고, SYNCING과 네트워크 오류는 진행성(liveness)을 다루는 경로다.</li>
              <li>Finalize의 FCU가 계속 SYNCING이면 B101이 commit됐어도 그 노드의 실행 head는 아직 따라오지 못한 것이다.</li>
              <li>이벤트 processor 하나가 실패하면 그 분기만 빠지고 다른 이벤트는 반영될 수 있다.</li>
            </ul>
            <h3>읽고 나서 답해 볼 질문</h3>
            <ol>
              <li>payload ID, P101의 블록 해시, B101의 Commit은 무엇이 다를까?</li>
              <li>ProcessProposal에서 VALID가 나온 뒤에도 Finalize의 FCU가 필요한 까닭은 무엇일까?</li>
              <li>CometBFT Commit과 로컬 실행 head는 각각 어느 구성 요소가 책임지는 상태일까?</li>
              <li>이벤트 하나가 panic을 내도 나머지 이벤트가 반영될 수 있는 까닭은 무엇일까?</li>
              <li>Engine head 갱신의 성공만 보고 앱에서의 효과까지 모두 성공했다고 하면 어떤 실패를 놓칠까?</li>
            </ol>
            <p>
              이 설명은 commit <code>{SHA.slice(0, 8)}</code>와 그 의존성, V3 메서드 조합에 한정된다. 다른 Octane commit이나 실행
              클라이언트를 판단하려면 같은 실패 경로와 status 변환을 새로 확인해야 한다.
            </p>
          </div>

          <div id="paper-octane-events" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={6} source="Octane EVM event bridge · 9864f25" href={EVENTS}>
              <p><strong>문제:</strong> 확정된 EVM 로그를 결정적인 순서로 앱의 processor에 전달해야 한다.</p>
              <p><strong>기여:</strong> processor 필터, log index 정렬, 이벤트 검증, 이벤트별 캐시 분기를 구현한다.</p>
              <p><strong>전제:</strong> processor 등록 목록, 같은 블록 해시, 접속할 수 있는 실행 RPC, Cosmos 저장소의 동작 방식을 고정한다.</p>
              <p><strong>근거 범위:</strong> 고정한 events.go와 msg_server.go의 가져오기·전달 동작이다.</p>
              <p><strong>말하지 않는 것:</strong> 모든 이벤트의 원자성, 다른 체인으로의 전달, 외부 효과가 정확히 한 번 일어난다는 것은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
          <div id="paper-octane-engine-client" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={7} source="Omni Engine client V3 adapter · 9864f25" href={ENGINE}>
              <p><strong>문제:</strong> 인증된 JSON-RPC 전송의 성패와 타입이 정해진 payload status를 구분해야 한다.</p>
              <p><strong>기여:</strong> V3 메서드 이름, JWT 전송, HTTP 제한 시간, 응답과 RPC 오류의 변환을 구현한다.</p>
              <p><strong>전제:</strong> geth와 정확히 호환되는 schema, endpoint, JWT secret, 고정한 클라이언트 구성을 사용한다.</p>
              <p><strong>근거 범위:</strong> 고정한 <code>lib/ethclient/engineclient.go</code>의 동작이다.</p>
              <p><strong>말하지 않는 것:</strong> capability 협상, 모든 판본·클라이언트, 네트워크 가용성, 오류 분류의 완전함은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <CosmosEvmMapReturn
          currentSlug="omni-octane"
          closure="Octane은 payloadId, 후보 실행 판정, CometBFT Commit, 확정 단계의 FCU, 이벤트 분기 적용을 서로 다른 확인으로 이어 간다. 합의가 정한 B101, 로컬 Engine의 EP101, Cosmos 앱에 남는 효과는 같은 순간에 같은 구성 요소가 책임지는 상태가 아니다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ omni: omniTree }}
        projectMetas={{ omni: { id: "omni", label: "Omni Octane · Go · 9864f25", badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700" } }}
      />
    </>
  );
}
