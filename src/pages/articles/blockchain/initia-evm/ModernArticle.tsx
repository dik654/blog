import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CosmosEvmLocator, { CosmosEvmMapReturn } from "../CosmosEvmLocator";
import { codeRefs } from "./codeRefs";
import { minievm } from "./fileTrees";
import {
  MiniEvmFailureViz,
  MiniEvmReceiptBoundaryViz,
  MiniEvmTransactionViz,
} from "./viz/ModernInitiaEvmViz";
import BranchNestingViz from "./viz/BranchNestingViz";
import { INITIA_ENVELOPE, INITIA_QUEUE } from "./viz/sectionHeads.shorts";

const SHA = "27e60c548f3e2868f6e6b3cf6456fc9289ce7950";
const REPO = `https://github.com/initia-labs/minievm/tree/${SHA}`;
const RPC_TX = `https://github.com/initia-labs/minievm/blob/${SHA}/jsonrpc/backend/tx.go`;
const TXUTILS = `https://github.com/initia-labs/minievm/blob/${SHA}/x/evm/types/txutils.go`;
const ANTE_SEQUENCE = `https://github.com/initia-labs/minievm/blob/${SHA}/app/ante/sequence.go`;
const MSG_SERVER = `https://github.com/initia-labs/minievm/blob/${SHA}/x/evm/keeper/msg_server.go`;
const CONTEXT = `https://github.com/initia-labs/minievm/blob/${SHA}/x/evm/keeper/context.go`;
const SNAPSHOT = `https://github.com/initia-labs/minievm/blob/${SHA}/x/evm/state/snapshot.go`;
const PRECOMPILE = `https://github.com/initia-labs/minievm/blob/${SHA}/x/evm/precompiles/cosmos/contract.go`;
const COSMOS_SDK_SHA = "f62d8dfbcd45c64cbe36b77970e6ed90b9f42617";
const BASEAPP = `https://github.com/initia-labs/cosmos-sdk/blob/${COSMOS_SDK_SHA}/baseapp/baseapp.go`;
const COMPATIBILITY = "https://docs.initia.xyz/home/core-concepts/initia-and-rollups/rollups/vms/minievm/evm-compatibility-and-changes";

export default function ModernInitiaEvmArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">지갑의 거래는 어떻게 Cosmos 앱에 들어갈까</h2>
          <MiniEvmTransactionViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              설명용 요청 <code>T7</code> 하나를 따라가 보자. Alice의 계정 순번(sequence)은 7이고 <code>ufoo</code> 잔액은 100,
              Bob의 잔액은 0이다. Alice는 Ethereum 형식 거래(transaction)의 목적지를 MiniEVM의 Cosmos precompile(EVM이 주소로
              부를 수 있게 앱에 미리 넣어 둔 기능)로 정하고 <code>MsgSend 10ufoo</code>를 요청한다.
            </p>
          </div>
          <CosmosEvmLocator
            currentSlug="initia-evm"
            region="Ethereum JSON-RPC와 Cosmos 앱 상태를 잇는 거래 경로"
            question="eth_sendRawTransaction이 거래 해시를 돌려주면 Alice의 sequence와 Cosmos bank 잔액도 이미 확정된 것일까?"
          />
          <ContentBoundary article="initia-evm" />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>Ethereum 노드를 옆에 하나 더 두는 구조가 아니다</h3>
            <p>
              MiniEVM은 Octane처럼 CometBFT 앱과 별도의 실행 프로그램(execution client)이 Engine API로 실행할 내용(payload)을
              주고받는 방식을 쓰지 않는다. 서명된 Ethereum 거래를 Cosmos SDK 거래로 바꾸고, 같은 앱 프로세스 안의
              <code>x/evm</code> keeper가 Geth EVM과 Cosmos 저장소를 바탕으로 한 StateDB를 실행한다.
            </p>
            <p>
              그래서 요청은 하나인데 기준이 되는 기록을 맡는 곳은 네 군데다. JSON-RPC는 원본 바이트와 Ethereum 해시를 다루고,
              Cosmos 거래 처리 과정은 서명과 sequence, 블록 확정 저장(commit)을 관리한다. EVM은 호출 단계(call frame)와 되돌릴
              지점(snapshot), 로그를 관리하며, 실제 <code>MsgSend</code>가 바꾸는 상태는 bank 같은 Cosmos 모듈의 몫이다.
            </p>
            <p>
              앞 글에서 본 Engine API 경계와 견주려면 <Link to="/cs/blockchain/omni-octane#overview">Octane payload 한 건 추적</Link>을
              먼저 읽으면 된다. Cosmos의 블록 commit 자체가 낯설다면
              <Link to="/cs/blockchain/cometbft-execution#overview">CometBFT BlockExecutor 저장 순서</Link>를 읽고 오면 두 구조의
              차이가 선명해진다.
            </p>
          </div>

          <div id="paper-minievm-snapshot" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={1} source="Initia MiniEVM repository snapshot · v1.2.19" href={REPO}>
              <p><strong>문제:</strong> Ethereum 요청이 Cosmos 앱 안에서 실제로 어느 함수를 거치고 어느 상태 경계를 지나는지 확인해야 한다.</p>
              <p><strong>기여:</strong> 버전을 고정한 저장소(repository) 하나에서 JSON-RPC 처리부, 거래 변환, Ante, x/evm keeper, StateDB와 Cosmos precompile을 함께 볼 수 있다.</p>
              <p><strong>전제:</strong> Tag v1.2.19, commit {SHA.slice(0, 8)}, Initia가 갈라 만든(fork) Cosmos SDK·CometBFT 의존성과 체인 설정을 함께 고정한다.</p>
              <p><strong>근거 범위:</strong> 해당 commit의 공개 소스와 테스트에 한정한다.</p>
              <p><strong>말하지 않는 것:</strong> 모든 Ethereum RPC·fork·도구가 똑같이 동작한다는 것, 실제 서비스에 바로 쓸 수 있다는 것, 정해진 성능이 난다는 것은 보장하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="tx-envelope" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">거래의 겉봉투를 바꿔도 요청의 뜻은 그대로여야 한다</h2>
          <ShortExplainer spec={INITIA_ENVELOPE} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>SendRawTransaction</code>은 원본 바이트를 Ethereum 거래로 해석(decode)하고, 다른 체인에서 같은 거래가 다시
              쓰이지 않게 하는 EIP-155 보호가 있는지 검사한다. 이어 <code>SendTx</code>가 이를 Cosmos SDK 거래로 바꿔
              <code>BroadcastTxSync</code>에 넘긴다. 돌려주는 값은 원래의 Ethereum 거래 해시인데, 이 값은 요청을 알아보는 이름일 뿐
              블록이 commit됐다는 확인서가 아니다.
            </p>
            <p>
              변환 함수는 chain ID에 맞는 서명 확인기(signer)로 보낸 사람을 되찾고, Ethereum nonce를 SDK 서명의 sequence에
              넣는다. 목적지가 있으면 <code>MsgCall</code>을, 없으면 <code>MsgCreate</code>를 만들면서 gas, 수수료, 보내는
              값(value), 호출 데이터(calldata), 접근 목록(access list)도 함께 옮긴다. T7은 <code>MsgCall</code>의 목적지가 Cosmos
              precompile이고, 입력(input) 안에 <code>MsgSend 10ufoo</code>가 들어 있다.
            </p>
            <p>
              그런데 실패했을 때 되돌리는 범위는 sequence와 메시지 상태가 서로 다르다. 고정한 Initia Cosmos SDK의
              <code>BaseApp.runTx</code>는 사전 검사(Ante)가 성공하면 그 임시 사본(cache)을 메시지를 실행하기 전에 블록의 작업
              상태에 먼저 쓴다.
            </p>
            <p>
              따라서 Ante를 통과한 T7은 뒤의 EVM 호출이나 MsgSend에서 실패해도 sequence 8이 남을 수 있고, 잔액 후보만 버려진다.
              이 블록이 commit되어야 그 차이가 영구 저장된다.
            </p>
          </div>
          <MiniEvmReceiptBoundaryViz />
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="RPC 접수 원문" onClick={() => sidebar.open("rpc-ingress", codeRefs["rpc-ingress"])} />
            <CodeViewButton label="Ethereum→Cosmos 변환 원문" onClick={() => sidebar.open("ethereum-envelope", codeRefs["ethereum-envelope"])} />
            <CodeViewButton label="Ante sequence 원문" onClick={() => sidebar.open("ante-sequence", codeRefs["ante-sequence"])} />
            <CodeViewButton label="Ante·message cache 경계 원문" onClick={() => sidebar.open("baseapp-ante-commit", codeRefs["baseapp-ante-commit"])} />
            <CodeViewButton label="Sequence 보정 원문" onClick={() => sidebar.open("sequence-reconcile", codeRefs["sequence-reconcile"])} />
          </div>

          <ExplainedFormula
            question="T7이 성공해 블록에 commit되면 sequence와 ufoo 잔액은 어떻게 바뀔까?"
            idea={<>아래 수치는 실제 체인에서 잰 값이 아니라 요청 한 건이 상태를 어떻게 바꾸는지 설명하려고 정한 예(가정)다. 수수료(fee)는 다른 화폐 단위(denomination)로 낸다고 가정하고 ufoo 송금만 계산한다.</>}
            formula={String.raw`seq_A=7+1=8,\qquad bal_A=100-10=90,\qquad bal_B=0+10=10`}
            annotatedFormula={String.raw`\underbrace{seq_A}_{\text{Alice sequence}}=\underbrace{7}_{\text{요청 전}}+\underbrace{1}_{\text{T7 한 번}}=\underbrace{8}_{\text{commit 뒤}},\qquad\underbrace{bal_A}_{\text{Alice ufoo}}=100-10=\underbrace{90}_{\text{commit 뒤}},\qquad\underbrace{bal_B}_{\text{Bob ufoo}}=0+10=\underbrace{10}_{\text{commit 뒤}}`}
            operations={[
              { expression: String.raw`7+1=8`, annotation: ["Ante와 EVM 경로를 합쳐", "sequence는 한 번만 증가"] },
              { expression: String.raw`100-10=90`, annotation: ["Alice의 ufoo 후보 잔액", "수수료 화폐 단위는 별도"] },
              { expression: String.raw`0+10=10`, annotation: ["Bob의 ufoo 후보 잔액", "같은 MsgSend의 반대편"] },
            ]}
            terms={[
              { symbol: "seq_A", name: "Alice sequence", description: "Ethereum nonce와 Cosmos 계정 sequence를 잇는 번호로, 같은 거래가 다시 실행되지 않게 한다." },
              { symbol: "bal_A", name: "Alice ufoo balance", description: "설명용 Cosmos bank 화폐 단위 ufoo로 센 Alice의 잔액이다." },
              { symbol: "bal_B", name: "Bob ufoo balance", description: "같은 MsgSend가 늘리는 Bob의 잔액이다." },
            ]}
            assumptions={[
              "7·100·0·10은 상태 변화를 설명하려고 둔 가정이며 실제 배포의 계정이나 측정값이 아니다.",
              "T7은 서명·chain ID·gas·호출자(caller) 검사를 통과하고 MsgSend 10ufoo가 성공한다고 가정한다.",
              "거래 수수료는 ufoo가 아닌 다른 화폐 단위로 내므로 ufoo 잔액 식에 넣지 않는다.",
              "세 값은 EVM이 결과를 돌려주는 시점이 아니라 같은 Cosmos 블록이 commit된 뒤에 영구 저장된 상태다.",
            ]}
            interpretation="요청 하나가 성공해 영구 저장되는 결과는 sequence 8, Alice 90, Bob 10이다. 다만 sequence 8만 보고 성공했다고 판단하면 안 된다. Ante를 통과한 뒤 메시지가 실패해도 블록 commit 뒤 sequence는 8이 될 수 있는데, 이때 잔액은 100/0으로 남는다."
          />

          <div id="paper-minievm-tx" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={2} source="MiniEVM transaction ingress and conversion · v1.2.19" href={TXUTILS}>
              <p><strong>문제:</strong> Ethereum 거래의 뜻을 Cosmos SDK의 처리 과정 안으로 옮기면서 보낸 사람·nonce·gas·value·data를 잃지 않아야 한다.</p>
              <p><strong>기여:</strong> <a href={RPC_TX}>RPC 처리부</a>와 거래 변환 함수가 원본 바이트 해석, 재사용 방지 검사, 보낸 사람 복원, MsgCall·MsgCreate 변환, 응답을 기다리는 전송(synchronous broadcast)을 구현한다.</p>
              <p><strong>전제:</strong> Chain ID, 수수료 화폐 단위의 소수 자릿수, gas 강제 설정값, Ethereum 거래 유형과 서명 방식(sign mode)을 함께 고정한다.</p>
              <p><strong>근거 범위:</strong> 고정한 <code>jsonrpc/backend/tx.go</code>와 <code>x/evm/types/txutils.go</code>의 변환·전송 경로다.</p>
              <p><strong>말하지 않는 것:</strong> 해시를 돌려받았거나 <code>BroadcastTxSync</code>가 code 0이라고 해서 EVM 성공, 블록 포함, 최종 확정(finality)이 보장되는 것은 아니다.</p>
            </CitationBlock>
          </div>
          <div id="paper-minievm-sequence" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={3} source="MiniEVM sequence reconciliation · v1.2.19" href={ANTE_SEQUENCE}>
              <p><strong>문제:</strong> Cosmos Ante와 EVM의 CALL·CREATE는 서로 다른 자리에서 sequence를 올리므로 요청 하나에 두 번 증가할 수 있다.</p>
              <p><strong>기여:</strong> Ante는 올렸는지를 실행 문맥(context)의 표시(flag)로 남기고, <a href={MSG_SERVER}>message server</a>는 CALL·CREATE 경로에 맞춰 겹친 증가를 바로잡는다. <a href={BASEAPP}>Initia Cosmos SDK BaseApp</a>은 Ante cache와 message cache를 쓰는 시점을 나눈다.</p>
              <p><strong>전제:</strong> 같은 거래 context, account keeper와 버전을 고정한 메시지 전달 경로(message routing)를 사용한다.</p>
              <p><strong>근거 범위:</strong> 고정한 sequence decorator, <code>handleSequenceIncremented</code>와 Cosmos SDK fork commit <code>{COSMOS_SDK_SHA.slice(0, 8)}</code>의 <code>runTx</code> 구현이다.</p>
              <p><strong>말하지 않는 것:</strong> Sequence 8만으로는 서명, EVM 상태, Cosmos 하위 메시지(submessage), 블록 commit까지 성공했다고 볼 수 없다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="state-bridge" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Precompile은 Cosmos 메시지를 곧바로 실행하지 않고 줄에 세운다</h2>
          <ShortExplainer spec={INITIA_QUEUE} />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              <code>execute_cosmos</code>는 보통의 함수 호출처럼 보이지만, 먼저 읽기 전용(read-only)인지, 메시지 실행(dispatch)을
              막는 표시가 있는지부터 본다. 이어 ABI 해석, 호출자(caller)와 Cosmos 메시지 서명자, gas 한도를 검사한다. 모두
              통과해도 bank keeper를 바로 부르지 않고, 지금 StateDB snapshot에 딸린 <code>ExecuteRequest</code> 대기 목록(queue)에
              MsgSend를 넣는다.
            </p>
            <p>
              이렇게 두는 까닭은 EVM의 되돌리기(REVERT) 때문이다. 안쪽 호출(child call)이 실패하면 snapshot을 그 안의 queue와 함께
              버릴 수 있다. EVM 호출 단계가 성공하면 <code>StateDB.Commit</code>이 snapshot의 상태와 요청을 바깥(parent) 거래
              context에 합치고, 그 뒤에 <code>dispatchMessages</code>가 각 sdk.Msg를 별도의 <code>CacheContext</code>(성공했을
              때만 반영하는 임시 사본)에서 실행한다.
            </p>
            <p>
              하위 메시지(submessage)가 성공해야 그 사본을 parent에 쓴다. 실패했는데 <code>allowFailure=false</code>이면 오류가
              바깥으로 전달되고, <code>allowFailure=true</code>이면 그 하위 메시지의 상태만 버린 채 바깥의 EVM 거래는 이어질 수
              있다. Callback ID가 있으면 성공 여부를 EVM 컨트랙트에 다시 알려 준다.
            </p>
          </div>
          <MiniEvmFailureViz />
          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Precompile queue 원문" onClick={() => sidebar.open("precompile-queue", codeRefs["precompile-queue"])} />
            <CodeViewButton label="Snapshot 원문" onClick={() => sidebar.open("state-snapshot", codeRefs["state-snapshot"])} />
            <CodeViewButton label="EVMCall 원문" onClick={() => sidebar.open("evm-call", codeRefs["evm-call"])} />
            <CodeViewButton label="Cosmos dispatch 원문" onClick={() => sidebar.open("dispatch-message", codeRefs["dispatch-message"])} />
          </div>

          <ExplainedFormula
            question="T7의 상태 변경이 영구 저장됐다고는 언제 말할 수 있을까?"
            idea={<>성격이 다른 네 가지 확인을 하나로 뭉치지 않는다. 전송(broadcast), EVM 호출 단계, Cosmos 하위 메시지, 블록 commit이 모두 성공해야 예시의 결과가 영구 저장됐다고 말한다.</>}
            formula={String.raw`D_{T7}=I_{broadcast}\land I_{evm}\land I_{submsg}\land I_{commit}`}
            annotatedFormula={String.raw`\underbrace{D_{T7}}_{\text{영구 완료}}=\underbrace{I_{broadcast}}_{\text{접수}}\land\underbrace{I_{evm}}_{\text{EVM frame}}\land\underbrace{I_{submsg}}_{\text{MsgSend branch}}\land\underbrace{I_{commit}}_{\text{block state commit}}`}
            operations={[
              { expression: String.raw`I_{broadcast}=1`, annotation: ["RPC·CheckTx 경로 수용", "아직 실행 전"] },
              { expression: String.raw`I_{evm}=1`, annotation: ["EVM frame과 snapshot 성공", "하위 메시지는 별도"] },
              { expression: String.raw`I_{submsg}=1`, annotation: ["MsgSend 임시 사본 합치기", "바깥 commit은 별도"] },
              { expression: String.raw`I_{commit}=1`, annotation: ["같은 블록 상태에 반영", "이때 D_T7=1"] },
            ]}
            terms={[
              { symbol: "D_{T7}", name: "T7 영구 완료", description: "Sequence와 ufoo 잔액을 commit된 앱 상태라고 말할 수 있는 조건이다." },
              { symbol: "I_{broadcast}", name: "전송 확인", description: "응답을 기다리는 전송 경로가 오류 없이 답했는지 나타낸다." },
              { symbol: "I_{evm}", name: "EVM 확인", description: "호출 단계가 REVERT 없이 끝나고 StateDB의 후보 변경이 합쳐졌는지 나타낸다." },
              { symbol: "I_{submsg}", name: "Cosmos 하위 메시지 확인", description: "대기 목록의 MsgSend가 CacheContext에서 성공해 parent 거래에 합쳐졌는지 나타낸다." },
              { symbol: "I_{commit}", name: "블록 commit 확인", description: "바깥 거래의 상태가 commit된 블록에 반영됐는지 나타낸다." },
            ]}
            assumptions={[
              "각 표시값(I)은 같은 T7과 같은 블록 처리 시도를 가리킨다.",
              "allowFailure=false인 성공 경로를 기준으로 하며, allowFailure=true에서 일부만 성공한 경우는 별도 상태로 기록한다.",
              "D_T7은 이 Cosmos 체인에 commit된 앱 상태를 뜻할 뿐, 외부 bridge나 다른 체인의 완료를 뜻하지 않는다.",
            ]}
            interpretation="전송과 EVM만 성공한 1∧1∧0∧0은 영구 완료가 아니다. 네 값이 모두 1일 때만 sequence 8과 잔액 90/10을 commit된 결과로 이을 수 있다."
          />

          <div id="paper-minievm-state" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={4} source="MiniEVM StateDB snapshot and Cosmos dispatch · v1.2.19" href={SNAPSHOT}>
              <p><strong>문제:</strong> EVM의 중첩 호출이 되돌리는 범위와 Cosmos 모듈의 메시지 실행을 같은 거래 안에서 이어야 한다.</p>
              <p><strong>기여:</strong> Snapshot은 CacheContext와 안쪽 호출용 요청 queue를 만들고, <a href={PRECOMPILE}>Cosmos precompile</a>은 검증을 통과한 sdk.Msg를 queue에 넣으며, <a href={CONTEXT}>EVMCall·dispatchMessage</a>는 성공한 상태만 단계별로 parent에 합친다.</p>
              <p><strong>전제:</strong> 버전을 고정한 StateDB, Cosmos SDK CacheContext, 메시지 라우터, gas meter와 allowFailure 옵션을 함께 고정한다.</p>
              <p><strong>근거 범위:</strong> 고정한 snapshot, EVMCall, execute_cosmos와 dispatch 구현이다.</p>
              <p><strong>말하지 않는 것:</strong> Precompile의 반환, EVM 성공, 하위 메시지 commit 가운데 어느 하나가 블록 commit, 외부에 미치는 효과, 정확히 한 번 처리(exactly-once)를 보장하는 것은 아니다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="release" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">어디서 실패했느냐에 따라 버려지는 후보 상태가 다르다</h2>
          <BranchNestingViz />
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              ABI 해석이나 서명자 검사가 실패하면 precompile의 snapshot이 되돌아가 queue가 생기지 않는다. EVM이 REVERT해도 안쪽
              queue는 parent로 올라오지 않는다. 반대로 EVM 호출 단계가 끝난 뒤 MsgSend 처리기(handler)가 실패하면 하위 메시지의
              사본을 쓰지 않고, 옵션에 따라 오류를 바깥으로 전달하거나 실패를 허용한다.
            </p>
            <p>
              그러나 이 되돌리기는 Ante cache까지 거슬러 올라가지 않는다. FinalizeBlock 경로에서 Ante가 성공했다면 sequence
              7→8은 메시지 쪽 사본보다 먼저 지금의 블록 상태에 반영된다.
            </p>
            <p>
              이후 거래가 실패하고 블록이 commit되면 sequence 8과 잔액 100/0이 남을 수 있다. 그래서 sequence가 늘었는지, EVM 실행
              결과(status)가 무엇인지, MsgSend로 잔액이 옮겨졌는지는 따로따로 확인해야 한다.
            </p>
            <p>
              장애를 재현할 때도 해시가 있는지만 보아서는 안 된다. 같은 T7의 sequence, EVM status와 로그, 대기 목록의 요청 수,
              MsgSend event, Alice·Bob 잔액, commit된 블록 높이를 함께 봐야 한다. 여기서는 어떤 제품을 배포할지 정하지 않으며,
              이후 운영 글에서 쓸 수 있게 어느 상태를 누가 맡는지와 실패가 어디까지 미치는지를 정리한다.
            </p>
            <h3>이 글의 질문에 답하기</h3>
            <ol>
              <li>Ethereum 거래 해시와 commit된 Cosmos receipt는 무엇이 다를까?</li>
              <li>Sequence 7이 9가 아니라 8이 되어야 하는 까닭은 무엇일까?</li>
              <li><code>execute_cosmos</code>는 왜 keeper를 곧바로 부르지 않을까?</li>
              <li>EVM REVERT와 <code>allowFailure=true</code>인 Cosmos 하위 메시지의 실패는 결과가 어떻게 다를까?</li>
              <li>어떤 네 가지 확인이 있어야 Alice 90·Bob 10을 영구 저장된 상태라고 말할 수 있을까?</li>
            </ol>
            <p>
              이 설명은 tag <code>v1.2.19</code>, commit <code>{SHA.slice(0, 8)}</code>와 그에 맞는 의존성 조합에만 해당한다. 다른
              버전을 판단하려면 거래 변환, sequence 표시, snapshot queue, dispatch의 오류 경로와 호환성 목록을 다시 확인해야 한다.
            </p>
          </div>

          <div id="paper-minievm-compat" className="scroll-mt-24">
            <CitationBlock citeKey={5} source="Initia Docs · MiniEVM EVM compatibility and changes" href={COMPATIBILITY}>
              <p><strong>문제:</strong> Ethereum 도구를 쓰는 사람은 MiniEVM이 어디까지 지원하고 표준 Ethereum 실행과 무엇이 다른지 알아야 한다.</p>
              <p><strong>기여:</strong> 공식 문서는 현재 호환 범위와 거래·RPC의 차이를 정리한다.</p>
              <p><strong>전제:</strong> 문서를 확인한 시점과 실제 배포의 정확한 release, 체인 설정을 함께 기록한다.</p>
              <p><strong>근거 범위:</strong> 문서가 밝힌 현재 호환 범위와 알려진 차이(known differences)다.</p>
              <p><strong>말하지 않는 것:</strong> 지금 목록이 이후 release에서도 그대로라거나 모든 지갑과 도구가 완전히 동작한다는 뜻은 아니다.</p>
            </CitationBlock>
          </div>
        </section>

        <CosmosEvmMapReturn
          currentSlug="initia-evm"
          closure="MiniEVM은 Ethereum 거래를 Cosmos SDK 거래로 바꿔 같은 앱 안에서 실행한다. 해시 반환, Ante sequence, EVM snapshot, 대기 목록의 Cosmos 하위 메시지, 블록 commit은 서로 다른 확인이므로, 영구 저장된 상태라고 말하려면 마지막 commit까지 확인해야 한다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ minievm }}
        projectMetas={{ minievm: { id: "minievm", label: "Initia MiniEVM · Go · v1.2.19", badgeClass: "border-sky-500 bg-sky-500/10 text-sky-700" } }}
      />
    </>
  );
}
