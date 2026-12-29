import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CosmosEvmLocator, { CosmosEvmMapReturn } from "../CosmosEvmLocator";
import { codeRefs } from "./codeRefs";
import { evmosSources } from "./fileTrees";
import {
  EvmosFailureViz,
  EvmosIbcBoundaryViz,
  EvmosTransactionViz,
} from "./viz/ModernEvmosViz";
import IbcCallbackBranchViz from "./viz/IbcCallbackBranchViz";
import NestedCommitViz from "./viz/NestedCommitViz";
import { EVMOS_ANTE, EVMOS_FAILURE } from "./viz/sectionHeads.shorts";

const EVMOS_SHA = "eca13ef2521a9ef13c32e80b1b147230bdb155b5";
const RPC_SOURCE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/rpc/backend/call_tx.go`;
const ANTE_ROUTE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/app/ante/ante.go`;
const MONO_ANTE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/app/ante/evm/mono.go`;
const NONCE_SOURCE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/app/ante/evm/10_increment_sequence.go`;
const TRANSITION_SOURCE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/x/evm/keeper/state_transition.go`;
const STATEDB_SOURCE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/x/evm/statedb/statedb.go`;
const IBC_SOURCE = `https://github.com/evmos/evmos/blob/${EVMOS_SHA}/x/erc20/ibc_middleware.go`;

export default function ModernEvmosArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article>
        <section id="overview" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">해시를 받으면 거래는 끝난 것일까</h2>
          <EvmosTransactionViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="text-lg leading-8">
              아니다. 해시가 돌아온 순간에는 확정된 상태(committed state)가 아직 하나도 바뀌지 않았다. Evmos v20의 RPC(지갑의 요청을
              받는 노드 창구)는 서명된 Ethereum 거래 원문(raw transaction)을 <code>MsgEthereumTx</code>가 든 Cosmos 거래로 바꾸고,
              동기 전파(sync broadcast)를 한 뒤 원래의 Ethereum 해시를 돌려준다.
            </p>
            <p className="text-lg leading-8">
              그다음에야 검증자(validator)가 거래를 블록에 넣는다. Ethereum 전용 사전 검사(ante)와 EVM을 실행하고, 성공한 임시
              갈래(branch)가 앱의 확정 저장(Commit)까지 닿아야 잔액과 계정 순번(sequence)이 오래 남는 상태로 바뀐다.
            </p>
          </div>

          <CosmosEvmLocator
            currentSlug="evmos"
            region="Ethereum 거래를 Cosmos의 ante·StateDB·블록 Commit으로 잇는 경로"
            question="eth_sendRawTransaction이 해시를 돌려준 순간, Alice의 fee·nonce·balance는 어디까지 확정됐을까?"
          />
          <ContentBoundary article="evmos" />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              위의 단계 그림은 거래 T7 하나만 따라간다. Alice는 1,000,000 base unit(가장 작은 화폐 단위)과 순번 7에서 출발해
              Bob에게 10을 보낸다. 연산량 상한(gas limit)은 30,000이고 기본 수수료(base fee)는 20, 우선 수수료 상한(priority fee
              cap)은 3, gas당 최대 수수료(max fee)는 30이다. 모두 코드의 경계를 설명하려고 잡은 가정이며, 실제 계정이나 가격,
              처리량을 잰 값이 아니다.
            </p>
            <p>
              코드는 지난 판인 Evmos <code>v20.0.0</code>, commit <code>{EVMOS_SHA.slice(0, 8)}</code>에 고정한다. 최신
              <code>cosmos/evm</code>이나 다른 Ethermint 계열 체인도 똑같이 구현했다고 넓혀 말할 수는 없다. 부모 글에서 본
              <Link to="/cs/blockchain/cosmos-sdk#runtx-pipeline"> Cosmos의 ante·메시지 분리</Link>를 Ethereum 거래 한 건에
              대 보는 셈이다.
            </p>
          </div>

          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="RPC 변환·broadcast 원문" onClick={() => sidebar.open("rpc-broadcast", codeRefs["rpc-broadcast"])} />
          </div>

          <div id="paper-evmos-rpc-v20" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={1} source="Evmos v20.0.0 · RPC transaction ingress" href={RPC_SOURCE}>
              <p><strong>문제:</strong> Ethereum JSON-RPC 요청을 Cosmos 앱의 거래 경로에 넣어야 한다.</p>
              <p><strong>기여:</strong> 거래 원문을 풀어(decode) <code>MsgEthereumTx</code>와 SDK 거래로 만들고, 동기 전파를 한 뒤 Ethereum 해시를 돌려준다.</p>
              <p><strong>전제:</strong> Tag v20.0.0, commit {EVMOS_SHA.slice(0, 8)}의 EVM denom(화폐 단위 이름)과 TxConfig를 쓴다.</p>
              <p><strong>근거 범위:</strong> RPC 접수와 표현 변환, 전파 방식까지만 보여 준다.</p>
              <p><strong>말하지 않는 것:</strong> 해시를 돌려받았다고 해서 대기 목록(mempool)에 남아 있다거나, 블록에 포함됐다거나, EVM이 성공했다거나, 앱 Commit까지 갔다고 보장할 수는 없다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="ante-state" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">EVM보다 먼저 적히는 최대 비용과 순번</h2>
          <ShortExplainer spec={EVMOS_ANTE} />

          <ExplainedFormula
            question="T7이 먼저 내는 돈과 실행 뒤 실제로 부담하는 gas 비용은 얼마일까?"
            idea={<>실제로 적용되는 gas당 가격(effective gas price)은 서명에 적은 max fee와 base fee+tip 가운데 작은 값이다. Ante는 gas limit 전체의 비용을 먼저 걷고, EVM을 실행한 뒤 쓰지 않은 gas를 같은 단가로 돌려준다.</>}
            formula={String.raw`p=\min(30,20+3)=23,\quad F_{upfront}=30000\times23=690000,\quad F_{net}=21000\times23=483000`}
            annotatedFormula={String.raw`\underbrace{p}_{\text{gas당 유효 가격}}=\min(\underbrace{30}_{\text{max fee}},\underbrace{20+3}_{\text{base+tip}})=23,\quad\underbrace{F_{upfront}}_{\text{Ante 선차감}}=30000\times23=690000,\quad\underbrace{F_{net}}_{\text{최종 비용}}=21000\times23=483000`}
            operations={[
              { expression: String.raw`\min(30,20+3)=23`, annotation: ["Alice가 서명한 gas당 상한 30", "지금의 base fee 20과 tip cap 3", "둘 가운데 작은 값 23을 고른다"] },
              { expression: String.raw`30000\times23=690000`, annotation: ["Ante에서 gas limit 전체를 확보한다", "fee collector 계정으로 먼저 옮긴다", "실행이 실패해도 gas 예산은 확보돼 있다"] },
              { expression: String.raw`(30000-21000)\times23=207000`, annotation: ["단순 송금의 gasUsed는 21,000", "남은 9,000 gas의 비용을 돌려준다", "690,000−207,000=483,000"] },
            ]}
            terms={[
              { symbol: "p", name: "effective gas price", description: "T7의 max fee와 지금 블록의 base fee·tip cap으로 계산한 gas당 가격이다." },
              { symbol: "F_{upfront}", name: "ante 선차감", description: "gas limit 전체를 감당할 수 있게 실행 전에 먼저 확보한 금액이다." },
              { symbol: "F_{net}", name: "최종 gas 비용", description: "Evmos의 최소 gas 규칙과 EVM 사용량을 반영한 gasUsed에 유효 가격을 곱한 값이다." },
            ]}
            assumptions={[
              "EIP-1559 동적 수수료 거래이고 base fee 20, tip cap 3, max fee 30이다.",
              "data와 access list가 없는 단순 송금이라 기본 gas(intrinsic gas)와 실제 gasUsed를 21,000으로 둔다.",
              "Evmos v20 mainnet의 MinGasMultiplier 0.5가 만드는 최소 gasUsed 15,000보다 실제 값 21,000이 크다.",
              "모든 수치는 설명용 정수 base unit이며 실제 네트워크 수수료나 성능 측정값이 아니다.",
            ]}
            interpretation="Alice는 ante에서 690,000을 먼저 내고 순번이 7에서 8로 오른다. 단순 송금이 성공하면 207,000을 돌려받아 gas 비용 483,000과 보낸 금액 10을 부담하므로 마지막 잔액은 516,990이다."
          />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              거래에 붙은 첫 확장 항목(extension option)이 <code>ExtensionOptionsEthereumTx</code>이면 Evmos는 일반 Cosmos ante
              대신 EVM 전용으로 하나로 묶은 검사(mono EVM ante)를 고른다.
            </p>
            <p>
              이 경로는 블록 높이에 맞는 fork 규칙으로 보낸 사람(sender)을 서명에서 되찾는다. 이어서 다시 보내기 방지(replay
              protection), 잔액, 송금 가능 여부, 기본 gas를 검사하는데, Alice가 비용을 낼 수 있는지는
              <code>value + gasLimit × gasFeeCap</code>(서명에 적은 max fee)으로 판단한다. T7이라면 10 + 30,000 × 30 = 900,010이 필요하다.
            </p>
            <p>
              그다음 gas limit 전체에 유효 가격을 곱한 비용을 수수료를 모으는 계정(fee collector)으로 옮기고, <code>IncrementNonce</code>가 거래의 nonce
              7과 계정 순번 7이 같은지 확인한다. 같으면 순번을 8로 올린다. 그러니 “EVM이 성공해야 nonce를 쓴다”는 말은 틀렸고,
              유효한 거래가 ante를 통과해 실행을 시도하면 nonce가 소비된다고 해야 정확하다.
            </p>
          </div>

          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="Ante 경로 선택 원문" onClick={() => sidebar.open("ante-route", codeRefs["ante-route"])} />
            <CodeViewButton label="Fee·nonce 원문" onClick={() => sidebar.open("ante-fee-nonce", codeRefs["ante-fee-nonce"])} />
          </div>

          <div id="paper-evmos-ante-v20" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={2} source="Evmos v20.0.0 · Ethereum mono ante" href={MONO_ANTE}>
              <p><strong>문제:</strong> Ethereum의 서명·nonce·수수료 규칙을 Cosmos 계정과 블록 실행에 이어야 한다.</p>
              <p><strong>기여:</strong> <a href={ANTE_ROUTE}>Ante 분기 함수</a>가 거래 종류를 나누고, mono decorator(검사 단계를 묶은 처리기)가 보낸 사람 복원과 잔액·수수료·송금·gas를 검사하며, <a href={NONCE_SOURCE}>IncrementNonce</a>가 순번을 갱신한다.</p>
              <p><strong>전제:</strong> Evmos v20의 fork 설정, 수수료 시장(fee market) 상태, 계정 keeper(저장소 담당 코드)가 같은 블록 context를 쓴다.</p>
              <p><strong>근거 범위:</strong> Ethereum 거래가 메시지 처리기에 들어가기 전, 접수 단계의 상태까지다.</p>
              <p><strong>말하지 않는 것:</strong> Ante가 성공했다고 EVM 성공, 블록 포함, 확정 저장이 따라오는 것은 아니다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="evm-cache" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">StateDB Commit은 블록 Commit일까</h2>
          <NestedCommitViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              아니다. <code>ApplyTransaction</code>은 먼저 <code>ctx.CacheContext()</code>로 임시 사본 <code>tmpCtx</code>를
              만든다. EVM의 StateDB도 계정, 코드, 저장 값(storage), 로그, 환급액(refund)의 변경을 되돌리기용 기록(journal)에
              쌓고, 안쪽 호출이 실패하면 그 시점의 표시(snapshot)까지 되감는다.
            </p>
            <p>
              <code>StateDB.Commit()</code>은 살아남은 변경
              값(dirty state)을 <code>tmpCtx</code>의 keeper에 쓸 뿐, 데이터베이스의 최상위 판(root version)을 확정하지 않는다.
            </p>
            <p>
              EVM 응답이 성공이면 바깥의 <code>commit()</code>이 <code>tmpCtx</code>를 윗단계 거래 context에 합친다.
              <code>REVERT</code>이면 <code>res.Failed()</code>가 true라서 송금액·storage·로그가 담긴 갈래를 합치지 않는다.
            </p>
            <p>
              다만 VM 오류는 Go error로 바뀌지 않고 응답의 <code>VmError</code>에 담긴다. 덕분에 ante에서 올린 순번과 사용한
              gas 비용은 남기고 EVM 상태만 되돌리는, Ethereum 영수증(receipt)과 같은 의미를 만들 수 있다.
            </p>
          </div>

          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="ApplyTransaction 원문" onClick={() => sidebar.open("apply-transaction", codeRefs["apply-transaction"])} />
            <CodeViewButton label="StateDB journal 원문" onClick={() => sidebar.open("statedb-commit", codeRefs["statedb-commit"])} />
          </div>

          <div id="paper-evmos-statedb-v20" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={3} source="Evmos v20.0.0 · x/evm Keeper and StateDB" href={TRANSITION_SOURCE}>
              <p><strong>문제:</strong> EVM의 snapshot·REVERT·gas와 Cosmos의 cache 상태가 같은 거래 결과를 만들어야 한다.</p>
              <p><strong>기여:</strong> <a href={TRANSITION_SOURCE}>ApplyTransaction</a>은 EVM 전용 CacheContext를 성공했을 때만 합치고, <a href={STATEDB_SOURCE}>StateDB</a>는 journal snapshot과 keeper 쓰기를 구현한다.</p>
              <p><strong>전제:</strong> Tag v20.0.0의 Evmos Cosmos SDK fork v0.50.9, go-ethereum EVM, 체인 설정을 함께 고정한다.</p>
              <p><strong>근거 범위:</strong> <code>MsgEthereumTx</code> 한 건의 EVM 상태·gas·응답 처리다.</p>
              <p><strong>말하지 않는 것:</strong> <code>StateDB.Commit()</code>이나 <code>tmpCtx commit()</code>이 CometBFT의 블록 확정(finality)이나 root store Commit을 뜻하지는 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="failure-boundaries" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">REVERT와 ante 거절은 같은 실패일까</h2>
          <ShortExplainer spec={EVMOS_FAILURE} />
          <EvmosFailureViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              서명이나 nonce가 틀리면 ante에서 거절되므로 수수료도, 순번도, EVM 상태도 바뀌지 않는다. 계약(contract)이
              <code>REVERT</code>하는 것은 사정이 다른데, 이미 유효한 거래를 실행해 본 뒤이기 때문이다. EVM의 송금액·storage·로그는
              버리지만 순번은 8이 되고 실제로 사용한 gas 비용은 Alice가 부담한다.
            </p>
            <p>
              그래서 클라이언트는 HTTP 요청이 성공했는지를 볼 것이 아니라, 확정된 영수증의 <code>status</code>와
              <code>gasUsed</code>를 읽어야 한다.
            </p>
            <p>
              내부의 StateDB commit이나 hook(실행 뒤에 끼워 부르는 함수)에서 Go error가 나면 메시지 오류로 전파되므로 갈래를
              버리는 규칙이 또 다르게 적용된다. 마지막으로, 해시는 받았지만 블록에 들어가지 못한 거래는 확정된 상태를 조회해도
              순번과 잔액이 그대로다. 네 경우를 구분해야 중복 재시도, nonce가 비는 일(nonce gap), 잘못된 환불 표시를 피할 수
              있다.
            </p>

            <h3>끝났는지 판정하려면 같은 블록 높이에서 볼 값</h3>
            <ol>
              <li>Ethereum 거래 해시가 가리키는 확정 블록 높이(height)와 영수증 status</li>
              <li>영수증의 gasUsed, 그리고 Evmos EVM event에 적힌 Ethereum·Cosmos 거래 해시</li>
              <li>Alice 계정의 순번 8과 수수료를 반영한 확정 잔액</li>
              <li>성공했다면 Bob의 잔액 10, REVERT했다면 Bob과 계약 storage가 원래 그대로인지</li>
            </ol>
          </div>
        </section>

        <section id="ibc-boundary" className="mb-16 scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">IBC 전송은 같은 거래의 뒷부분일까</h2>
          <IbcCallbackBranchViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              아니다. 체인 사이 전송(IBC)은 따로 살고 끝나는 packet이다. Evmos는 bank 모듈의 coin과 ERC-20 쪽 표현
              (representation)을 연결하고, 토큰 전송 규격 ICS-20의 callback(결과가 오면 불리는 함수)에서 둘을 바꿀 수 있다.
            </p>
            <p>
              그래도 T7의 이쪽 블록 영수증과 상대 체인의 입금은 같은 영수증이 아니다. 보내는 체인의 send, 중계자(relayer)가
              전하는 증명, 받는 체인의 <code>OnRecvPacket</code>, 수신 확인(acknowledgement) 또는 시간 초과(timeout)를 각각
              확인해야 한다.
            </p>
          </div>

          <EvmosIbcBoundaryViz />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              v20의 middleware(원래 처리 앞뒤에 끼는 층)는 밑에 있는 ICS-20 <code>OnRecvPacket</code>을 먼저 실행한다. 결과가
              오류 확인(error acknowledgement)이면 그대로 돌려주고, 성공 확인일 때만 ERC-20 keeper의 변환을 이어 간다.
            </p>
            <p>
              보낸 쪽에 오류 확인이 오거나 timeout이 나면 ICS-20 환불(refund)이 끝난 뒤에 ERC-20 표현을 되살린다. 그래서 기호와
              금액이 같아 보여도 bank 잔액, EVM 계약 storage, packet 영수증 가운데 어느 상태가 기준인지 구분해야 한다.
            </p>
          </div>

          <div className="not-prose my-6 flex flex-wrap gap-3">
            <CodeViewButton label="IBC callback 원문" onClick={() => sidebar.open("ibc-callback", codeRefs["ibc-callback"])} />
          </div>

          <div id="paper-evmos-erc20-ibc-v20" className="scroll-mt-24">
            <CitationBlock type="code" citeKey={4} source="Evmos v20.0.0 · ERC-20 IBC middleware" href={IBC_SOURCE}>
              <p><strong>문제:</strong> ICS-20 packet의 성공·환불과 Cosmos coin/ERC-20 표현 변환이 같은 callback 결과를 따라야 한다.</p>
              <p><strong>기여:</strong> 수신, 확인, timeout에서 밑의 IBC 앱을 먼저 부르고, 성공 조건에 따라 ERC-20 keeper를 잇는다.</p>
              <p><strong>전제:</strong> Evmos v20의 token pair(coin과 ERC-20의 짝), 호환되는 IBC-Go v8 구성, channel의 증명·timeout 규칙을 쓴다.</p>
              <p><strong>근거 범위:</strong> ERC-20 middleware의 callback 순서와 실패 경계다.</p>
              <p><strong>말하지 않는 것:</strong> 이쪽의 send 영수증이 상대 체인의 입금 확정이라거나, 기호가 같은 토큰이 같은 자산이라는 뜻은 아니다.</p>
            </CitationBlock>
          </div>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <h3>다 읽고 답해 볼 질문</h3>
            <ol>
              <li>RPC가 T7의 해시를 돌려줬는데도 Alice의 확정된 순번이 아직 7일 수 있는 까닭은 무엇일까?</li>
              <li>계약이 REVERT한 뒤 Bob에게 간 금액은 되돌아가는데 Alice의 nonce와 gas 비용이 남는 까닭은 무엇일까?</li>
              <li><code>StateDB.Commit</code>, <code>tmpCtx commit()</code>, 앱 Commit은 각각 어느 윗단계 상태에 쓰는 동작일까?</li>
              <li>IBC send 거래가 성공한 것만 보고 상대 체인의 ERC-20 잔액을 완료로 표시하면 안 되는 까닭은 무엇일까?</li>
            </ol>
          </div>
        </section>

        <CosmosEvmMapReturn
          currentSlug="evmos"
          closure="Evmos v20은 Ethereum 거래를 Cosmos 거래로 감싼 뒤 전용 ante에서 수수료와 순번을 먼저 반영하고, EVM 상태는 겹겹의 cache에서 성공한 갈래만 합친다. 마지막 기준은 블록 Commit이며, IBC 전송은 그 뒤에 저절로 이어지는 단계가 아니라 packet과 수신 확인이 따로 진행되는 과정이다."
        />
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ evmos: evmosSources }}
        projectMetas={{
          evmos: {
            id: "evmos",
            label: "Evmos v20.0.0 · eca13ef2 · Cosmos SDK fork v0.50.9",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </>
  );
}
