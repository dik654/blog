import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmEngineAPILocator, { PrysmEngineAPIMapReturn } from "./PrysmEngineAPILocator";
import PrysmEngineAPIFlowViz from "./viz/PrysmEngineAPIFlowViz";
import FcuOrderViz from "./viz/FcuOrderViz";
import NewPayloadMethodViz from "./viz/NewPayloadMethodViz";
import InvalidPruneViz from "./viz/InvalidPruneViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  EA_CANON, EA_CASE, EA_CHECK, EA_FAIL, EA_GET, EA_JWT, EA_OWNERS, EA_SRC, EA_STATUS, EA_VERSION,
} from "./viz/sectionHeads.shorts";

const fixture = [
  ["PARENT", "E₀", "Execution client가 이미 아는 parent payload"],
  ["BUILD HANDLE", "P₁ · 8 bytes", "E₀ 위에서 시작한 build를 찾는 임시 ID"],
  ["PAYLOAD", "E₁", "Transaction 실행 결과와 block hash를 담은 payload"],
  ["BEACON BLOCK", "B₁", "Body에 E₁을 넣은 consensus block"],
] as const;

const statuses = [
  ["VALID", "실행 검증 완료", "Optimistic 표시를 해제할 수 있음"],
  ["SYNCING · ACCEPTED", "아직 확정하지 못함", "Optimistic 상태로 두고 후속 판정을 기다림"],
  ["INVALID", "실행 규칙 위반 또는 invalid ancestor", "latestValidHash 이후의 branch를 제거"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <PrysmEngineAPILocator />

      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">만든 payload와 선택한 head를 어떻게 같은 실행 기록으로 맞추는가</h2>
        </div>
        <PrysmEngineAPIFlowViz />
        <p>
          Prysm은 어느 beacon block을 따를지 정하지만 transaction을 직접 실행하지는 않는다. Execution client는 거꾸로 payload(블록에 담길 실행 내용)를 실행할 수 있어도 validator vote로 canonical head(지금 따라가는 chain의 끝)를 정하지 않는다. 그렇다면 두 프로그램은 무엇을 주고받아 payload 하나를 만들고, 검증하고, head에 반영할까?
        </p>
        <p className="text-lg leading-8">
          결론부터 보면 Engine API(두 프로그램 사이의 호출 규약)는 두 판단을 하나로 합치지 않는다. Prysm은 <strong>build 시작, build 결과 회수, payload 검증, execution head 반영</strong>을 서로 다른 호출과 상태로 이어 간다. 그러니 HTTP 응답을 받았는지, payload가 VALID인지, 그 payload가 canonical head인지는 하나씩 따로 확인해야 한다.
        </p>
        <p>
          <Link to="/cs/blockchain/prysm-beacon-api#overview">Beacon API</Link>가 외부 client에게 Prysm이 보는 합의 상태를 읽게 해 주는 입구였다면, 여기서 볼 곳은 반대편에 있는 Prysm과 execution client 사이의 내부 경계뿐이다. Validator의 서명과 broadcast는 <Link to="/cs/blockchain/prysm-block-proposal#overview">block proposal</Link>에서, consensus state transition은 <Link to="/cs/blockchain/prysm-block-processing#overview">block processing</Link>에서 다룬다.
        </p>
        <ContentBoundary article="prysm-engine-api" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">추적할 payload</h2>
        <ShortExplainer spec={EA_CASE} />
        <p>
          끝까지 따라갈 것은 실행 기록 하나다. Execution client가 이미 아는 부모 payload E₀ 위에서 build를 시작하면 P₁이라는 임시 ID가 생기고, 그 ID로 E₁을 받아 beacon block B₁에 담는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Engine API 설명용 payload 식별자">
          {fixture.map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          <code>E₀</code>·<code>P₁</code>·<code>E₁</code>·<code>B₁</code>은 설명용 이름이다. 실제 <code>payloadId</code>는 8-byte opaque 값(안을 해석하지 않는 값)이고 execution payload의 block hash는 32 bytes다. 두 값은 길이만 다른 것이 아니라 살아 있는 기간과 뜻도 다르다.
        </p>
      </section>

      <section id="owners" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 프로그램은 같은 상태를 쓰지 않는다</h2>
        <ShortExplainer spec={EA_OWNERS} />
        <p>
          두 프로그램은 서로 다른 것을 판단하고 서로 다른 상태를 쥔다. Engine API는 이 상태를 대신 갖는 세 번째 controller가 아니어서, Prysm이 JSON-RPC를 거는 caller가 되고 execution client가 받는 server가 된다.
        </p>
        <p>
          호출은 한쪽의 판단에 필요한 입력과 다른 쪽의 결과를 실어 나를 뿐, consensus head를 고를 권한과 transaction을 실행할 권한을 합치지는 않는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2" aria-label="Consensus client와 execution client의 상태 소유권">
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary">
            <span className="text-[9px] font-bold text-primary">PRYSM · CONSENSUS CLIENT</span>
            <strong className="mt-2 block text-sm">Beacon head·safe·finalized와 optimistic 표시</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">Validator vote와 consensus rule로 B₁의 위치를 판단한다.</p>
          </div>
          <div className="min-w-0 bg-background p-4">
            <span className="text-[9px] font-bold text-muted-foreground">EXECUTION CLIENT</span>
            <strong className="mt-2 block text-sm">Transaction 실행 결과·payload validity·execution chain view</strong>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">EVM 규칙으로 E₁을 계산하고 검증한다.</p>
          </div>
        </div>
      </section>

      <section id="forkchoice-updated" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Build를 시작한다</h2>
        <FcuOrderViz />
        <p>
          Proposal(블록 제안)을 준비하는 경로에서 Prysm은 <code>E₀</code>를 head로 둔 pointer 세 개와 다음 block의 조건을 함께 보낸다. 지금의 끝은 <code>headBlockHash</code>, 더 안정된 조상은 <code>safeBlockHash</code>, 되돌릴 수 없는 조상은 <code>finalizedBlockHash</code>가 가리킨다.
        </p>
        <p>
          다음 block의 조건을 적은 payload attributes에는 timestamp, randomness, fee recipient와 fork별로 추가된 field가 들어간다.
        </p>
        <div className="not-prose grid grid-cols-[1fr_auto_1fr] gap-px bg-border p-px" aria-label="forkchoiceUpdated build 요청과 응답">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">REQUEST</span><strong className="mt-2 block text-sm">FCU(E₀, safe, finalized, attrs)</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Canonical pointer 후보와 build 조건</p></div>
          <div className="flex items-center justify-center bg-background px-2 text-primary" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">RESPONSE</span><strong className="mt-2 block text-sm">VALID + P₁</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">E₀를 받아들이고 build 시작</p></div>
        </div>
        <p>
          Execution APIs v1.0.0-beta.7에 따르면 fork-choice state를 먼저 적용하고, head가 VALID일 때에만 attributes를 처리한다. Attributes가 잘못되어 build가 시작되지 않더라도, 앞에서 성공한 pointer update를 없던 일로 되돌린다고 규정하지는 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Proposal build 경로" onClick={() => sidebar.open("proposal-build", codeRefs["proposal-build"])} />
          <CodeViewButton label="FCU method·status" onClick={() => sidebar.open("engine-forkchoice", codeRefs["engine-forkchoice"])} />
        </div>
      </section>

      <section id="payload-retrieval" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Build 결과를 회수한다</h2>
        <ShortExplainer spec={EA_GET} />
        <p>
          <code>P₁</code>은 <code>E₀</code>와 attributes로 시작한 build를 execution client 안에서 다시 찾는 handle(찾아가는 표)이다. Prysm은 같은 ID를 <code>engine_getPayloadVn</code>에 보내 그 시점까지 준비된 최신 payload <code>E₁</code>을 받는다.
        </p>
        <p>
          ID를 모르거나 만료되었을 때, 또는 execution client가 재시작한 뒤에는 <code>-38001 Unknown payload</code>가 올 수 있다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="payloadId와 payload와 beacon block의 관계">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">P₁</span><strong className="mt-2 block text-sm">Build handle</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">8 bytes · process 내부 생애</p></div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">E₁</span><strong className="mt-2 block text-sm">Execution payload</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Transactions·roots·block hash</p></div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">B₁</span><strong className="mt-2 block text-sm">Beacon block</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Body가 E₁을 포함</p></div>
        </div>
        <p>
          Prysm v7.3.1은 slot의 epoch을 보고 getPayload V1부터 V6까지의 method와 response protobuf type을 함께 고른다. Method suffix는 API 전체의 버전이 아니므로 <code>newPayloadV4</code>와 <code>getPayloadV4</code>가 같은 parameter를 쓰리라고 짐작해서는 안 된다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="GetPayload version 선택" onClick={() => sidebar.open("engine-get-payload", codeRefs["engine-get-payload"])} />
        </div>
      </section>

      <section id="new-payload" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">받은 payload를 실행 검증한다</h2>
        <NewPayloadMethodViz />
        <p>
          <code>B₁</code>을 처리하는 Prysm은 body에서 <code>E₁</code>을 꺼내 <code>engine_newPayloadVn</code>에 보낸다. Deneb 이후에는 blob versioned hashes와 parent beacon block root가, Electra 이후에는 execution requests가 함께 간다. Execution client는 transaction을 실행할 뿐 아니라 이 fork 문맥과 payload block hash까지 확인한다.
        </p>
        <p>
          Prysm v7.3.1이 method를 고르는 일은 숫자 하나를 비교하는 것으로 끝나지 않는다. V1, V2, V3은 payload의 concrete type이 가르고, Deneb payload에 execution requests가 있으면 V4, Gloas payload면 V5가 된다. 지원하지 않는 data type은 낮은 version으로 슬쩍 보내지 않고 error로 끝낸다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="NewPayload method·status" onClick={() => sidebar.open("engine-new-payload", codeRefs["engine-new-payload"])} />
        </div>
      </section>

      <section id="status" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">세 결과가 서로 다른 다음 동작을 만든다</h2>
        <ShortExplainer spec={EA_STATUS} />
        <p>
          실행 검증의 답은 <code>PayloadStatus</code> 값으로 돌아오는데, 값에 따라 Prysm이 다음에 하는 일이 갈린다.
        </p>
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">PayloadStatus</th><th className="p-3">지금 확인한 사실</th><th className="p-3">Prysm의 다음 상태</th></tr></thead>
            <tbody>{statuses.map(([status, meaning, next]) => <tr key={status} className="border-b border-border/70"><td className="p-3 font-mono text-xs font-bold text-primary">{status}</td><td className="p-3">{meaning}</td><td className="p-3 text-muted-foreground">{next}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          Prysm의 JSON-RPC client는 <code>VALID</code>이면 latest valid hash와 nil error를 돌려준다. <code>SYNCING</code>과 <code>ACCEPTED</code>는 같은 미완료 error로 바꾸며, block을 처리하는 쪽은 이때 <code>false, nil</code>을 반환해 optimistic 후보(확정하지 않은 채 남긴 block)로 둔다. <code>INVALID</code>는 latest valid hash를 담은 <code>invalidBlock</code>이 된다.
        </p>
        <InvalidPruneViz />
        <p>
          <code>E₀ → E₁ → E₂</code> branch에서 <code>E₂</code>가 INVALID이고 latestValidHash가 <code>E₀</code>라면, <code>E₁</code>과 <code>E₂</code>를 더는 valid로 취급할 수 없다. Prysm은 fork-choice store에서 invalid root와 descendant를 찾아 연결된 block과 state를 제거한다.
        </p>
        <p>
          Null이나 zero hash가 fork별로 갖는 뜻을 임의의 parent로 바꿔 읽지도 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Optimistic·invalid 처리" onClick={() => sidebar.open("execution-status", codeRefs["execution-status"])} />
        </div>
      </section>

      <section id="canonical" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">VALID과 canonical head는 같은 말이 아니다</h2>
        <ShortExplainer spec={EA_CANON} />
        <p>
          <code>newPayload(E₁)=VALID</code>은 E₁이 execution 규칙을 통과했다는 뜻이다. 어느 valid branch를 따를지는 Prysm의 fork choice가 정하며, B₁이 선택된 뒤 Prysm이 <code>forkchoiceUpdated(head=E₁, safe, finalized)</code>를 다시 보내야 execution client의 canonical chain view가 바뀐다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Payload validity와 canonicality와 finality 구분">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">VALIDITY</span><strong className="mt-2 block text-sm">E₁ 실행이 올바른가</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">newPayload의 PayloadStatus</p></div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">CANONICALITY</span><strong className="mt-2 block text-sm">E₁ branch를 head로 따르는가</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Fork choice 뒤 FCU head pointer</p></div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">FINALITY</span><strong className="mt-2 block text-sm">어디까지 되돌릴 수 없는가</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Finalized execution ancestor</p></div>
        </div>
        <p>
          Engine API 명세는 consensus client가 만든 fork-choice update의 순서를 지키라고 요구한다. Consensus client 여러 개가 execution client 하나의 head를 동시에 쓰면 순서와 authority(정할 권한)가 충돌한다.
        </p>
        <p>
          명세가 허용하는 many-to-one 형태, 곧 여러 consensus client가 execution client 하나를 쓰는 구성에서는 writer 하나만 <code>forkchoiceUpdated</code>와 build를 수행한다. 나머지는 payload 삽입과 조회만 한다.
        </p>
      </section>

      <section id="versioning" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Version은 호출마다 따로 오른다</h2>
        <ShortExplainer spec={EA_VERSION} />
        <p>
          Execution APIs v1.0.0-beta.7에서는 parameter, response, behavior나 structure field가 바뀌면 해당 method 또는 structure의 suffix를 올린다. 그래서 <code>newPayloadV5</code>, <code>forkchoiceUpdatedV4</code>, <code>getPayloadV6</code>처럼 숫자가 서로 다를 수 있다.
        </p>
        <p>
          <code>engine_exchangeCapabilities</code>는 두 client가 지금 지원하는 method 이름을 서로 알려 주는 호출이다. Prysm v7.3.1은 활성 fork에 필요한 목록을 보내고, execution client의 응답에 빠진 method가 있으면 warning으로 남긴다.
        </p>
        <p>
          실제로 부를 method는 각 함수가 payload, attributes, slot의 version을 보고 고른다. Capability 교환이 runtime dispatch(실행 중에 method를 고르는 일)를 대신하는 구조는 아니다.
        </p>
      </section>

      <section id="transport" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">JWT는 caller만 확인한다</h2>
        <ShortExplainer spec={EA_JWT} />
        <p>
          Engine endpoint는 일반 JSON-RPC와 분리된 포트를 써야 하며 기본값은 8551이다. HTTP 요청마다 256-bit shared secret(두 client가 함께 가진 비밀 값)으로 만든 HS256 JWT를 보내고, execution client에는 필수 <code>iat</code>(발급 시각)가 현재 시각에서 ±60초 안인지 확인하도록 권고한다.
        </p>
        <p>
          이 인증은 임의의 browser나 인터넷 caller가 head를 바꾸는 요청을 보내지 못하게 하는 장치다. Network traffic을 암호화하거나 sniffing 뒤의 replay를 막도록 설계되지 않았고, payload가 VALID라는 증명도 아니다.
        </p>
        <p>
          그래서 관리 network를 격리하고, secret file의 권한을 정하고, 시계를 맞추는 일은 별도의 조건으로 남는다.
        </p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어디에서 멈췄는지 구분한다</h2>
        <ShortExplainer spec={EA_FAIL} />
        <p>
          호출이 뜻대로 끝나지 않았다면 어느 경계에서 멈췄는지부터 가른다. 같은 실패처럼 보여도 그 관찰 하나로는 말할 수 없는 것이 따로 있다.
        </p>
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">관찰</th><th className="p-3">실패한 경계</th><th className="p-3">말할 수 없는 것</th></tr></thead>
            <tbody>
              {[
                ["401 또는 JWT 거절", "Caller authentication", "Payload validity"],
                ["JSON-RPC timeout", "Transport·deadline", "VALID·INVALID·SYNCING"],
                ["-38001 Unknown payload", "Build handle lifecycle", "E₁ 자체가 invalid인지"],
                ["SYNCING·ACCEPTED", "Execution validation 미완료", "Canonical head 확정"],
                ["INVALID + latestValidHash", "Execution branch", "Consensus finality 전체"],
                ["VALID", "Execution validity 통과", "Fork-choice 선택·finality"],
              ].map(([observation, boundary, notClaim]) => <tr key={observation} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{observation}</td><td className="p-3">{boundary}</td><td className="p-3 text-muted-foreground">{notClaim}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>
          배포 조합을 고르는 실무 글이라면 같은 CL·EL·fork·payload tree에서 method 지원, status, latestValidHash, pointer, payloadId, JWT와 restart 결과를 먼저 비교해야 한다.
        </p>
        <p>
          여기서는 그 실험을 하지도, 제품을 고르지도 않는다. 각 관찰값이 어느 상태의 근거가 되는지까지만 다룬다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거</h2>
        <ShortExplainer spec={EA_SRC} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <a id="paper-prysm-engine-source" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · IMPLEMENTATION</span>
            <strong className="mt-2 block break-keep text-sm leading-6">OffchainLabs Prysm v7.3.1 · 96d418cd</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">Proposal의 payloadId cache와 FCU·GetPayload, Engine JSON-RPC method 선택, NewPayload status와 invalid pruning을 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 이 release의 source 동작이다. 다른 consensus client나 계속 바뀌는 develop에는 일반화하지 않는다.</p>
          </a>
          <a id="paper-engine-api-spec" href="https://github.com/ethereum/execution-apis/tree/5aebdfdd45cadeb723be4bd45b4611b71c8b1c85/src/engine" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · STANDARD</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Ethereum Execution APIs v1.0.0-beta.7 · 5aebdfdd</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">Method별 독립 versioning, FCU 순서, PayloadStatus, payloadId, error code와 JWT 인증 규정을 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 주고받는 wire 동작의 기준이다. Prysm의 package 구조·cache와 특정 execution client의 storage는 규정하지 않는다.</p>
          </a>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={EA_CHECK} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li><code>P₁</code>과 <code>E₁</code>은 왜 같은 ID가 아닐까? <strong>(답: P₁은 execution client 내부 build를 찾는 8-byte handle이고, E₁은 block hash와 실행 결과를 담은 payload다.)</strong></li>
          <li><code>newPayload(E₁)=VALID</code>인데도 E₁이 canonical head가 아닐 수 있는 이유는 무엇일까? <strong>(답: VALID은 실행 규칙 판정이고, canonical branch는 Prysm의 fork choice와 이후 forkchoiceUpdated head pointer가 정한다.)</strong></li>
          <li>HTTP 성공과 <code>SYNCING</code>을 왜 분리해 기록해야 할까? <strong>(답: HTTP 성공은 응답을 받았다는 뜻이고 SYNCING은 필요한 실행 data가 없어 validity를 아직 확정하지 못했다는 protocol 상태다.)</strong></li>
        </ol>
      </section>

      <PrysmEngineAPIMapReturn />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ prysm: prysmTree }}
        projectMetas={{
          prysm: {
            id: "prysm",
            label: "Prysm v7.3.1 · Go",
            badgeClass: "bg-violet-500/10 border-violet-500 text-violet-700",
          },
        }}
      />
    </article>
  );
}
