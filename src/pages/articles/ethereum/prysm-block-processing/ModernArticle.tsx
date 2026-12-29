import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmBlockProcessingLocator, { PrysmBlockProcessingMapReturn } from "./PrysmBlockProcessingLocator";
import PrysmBlockProcessingFlowViz from "./viz/PrysmBlockProcessingFlowViz";
import OperationOrderViz from "./viz/OperationOrderViz";
import InvalidSuffixPruneViz from "./viz/InvalidSuffixPruneViz";
import {
  BP_ADMISSION,
  BP_CASE,
  BP_CONSENSUS,
  BP_ENGINE,
  BP_EVIDENCE,
  BP_PARALLEL,
  BP_PROOF,
  BP_REVIEW,
} from "./viz/section-flows.shorts";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

const operationRows = [
  ["Proposer / attester slashing", "서로 모순되는 서명 증거", "validator의 slashed 상태·exit epoch"],
  ["Attestations", "committee가 낸 source·target·head 투표", "participation flags"],
  ["Legacy deposits / voluntary exits", "기존 deposit queue, validator가 나가겠다는 의사", "validator의 잔액·생애주기"],
  ["BLS-to-execution changes", "출금 자격(withdrawal credential) 변경", "validator의 withdrawal credential"],
  ["Execution requests", "EL에서 들어온 deposit·withdrawal·consolidation", "대기 queue와 validator의 생애주기"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">
            Slot 352의 Fulu 블록은 어떻게 검증되어 optimistic 후보가 될까?
          </h2>
        </div>
        <PrysmBlockProcessingFlowViz />
        <PrysmBlockProcessingLocator />
        <p className="text-lg leading-8">
          <Label>A</Label>서명된 블록 하나를 받아 “유효” 여부를 참·거짓으로 돌려주면 끝날 것 같지만, 블록 처리는 그런 함수가 아니다. Prysm은 <strong>consensus state transition</strong>(합의 상태 전이), <strong>execution payload 판정</strong>, <strong>data availability</strong>(데이터 확보 확인)를 서로 다른 담당에게 맡긴 뒤 결과를 합친다. Execution client가 아직 동기화 중이어도 나머지 검사를 통과한 블록은 execution-optimistic 후보, 곧 실행 판정을 미룬 후보가 될 수 있다.
        </p>
        <p>
          앞 글에서 slot 351의 state는 epoch transition과 <code>SetSlot(352)</code>를 거쳐 block 352 직전의 state가 되었다. 여기서는 그 state에 Fulu block 352를 적용해 post-state(처리 후 상태)를 만들고 fork-choice에 후보로 넘기는 데까지만 다룬다. 어떤 후보를 head로 고르는지는 <Link to="/cs/blockchain/prysm-forkchoice#overview">fork-choice 글</Link>에서, Engine API method의 전체 약속은 <Link to="/cs/blockchain/prysm-engine-api#overview">Engine API 글</Link>에서 이어진다.
        </p>
        <ContentBoundary article="prysm-block-processing" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">처리에 넣는 값</h2>
        <ShortExplainer spec={BP_CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="설명용 Fulu block 352와 pre-state">
          {[
            ["Pre-state", "state.slot = 352", "latest header는 slot 351"],
            ["Block", "block.slot = 352", "parent root가 header 351을 가리킴"],
            ["Identity", "proposer = 17", "state에서 다시 계산한 proposer와 같다고 가정"],
            ["Execution", "Engine = SYNCING", "payload를 아직 확정하지 못했다는 응답"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          Slot 번호와 proposer 번호는 블록 하나를 끝까지 따라가려고 붙인 설명용 식별자일 뿐, 실제 chain에서 가져온 값도 성능 측정값도 아니다. <Link to="/cs/blockchain/prysm-slot-processing#overview">slot processing</Link>이 pre-state(처리 전 상태)를 이미 352까지 옮겨 두었다고 가정하므로, 블록 처리 안에서 시간을 351에서 352로 다시 전진시키지 않는다.
        </p>
      </section>

      <section id="parallel-validation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">병렬 검증</h2>
        <ShortExplainer spec={BP_PARALLEL} />
        <p>
          Prysm v7.3.1의 <code>validateExecutionAndConsensus</code>는 Fulu처럼 Gloas보다 앞선 블록을 받으면 goroutine 두 개를 만든다. 첫째는 parent가 finalized chain의 후손인지 확인하고 consensus transition 전체를 실행하는 쪽이다.
        </p>
        <p>
          둘째는 pre-state의 execution header와 같은 block body로 EL(execution layer)에 <code>engine_newPayloadV4</code>를 보낸다. 두 경로는 따로 진행되지만, post-state와 payload 상태는 <code>errgroup.Wait()</code>가 끝난 뒤에야 반환된다.
        </p>
        <pre className="not-prose overflow-x-auto border border-border bg-muted/20 p-4 text-[12px] font-normal leading-6"><code>{`// Consensus 경로를 시작합니다.
go validateStateTransition(preState, block)

// 같은 block의 execution payload를 EL에 알립니다.
go validateExecutionOnBlock(preStateHeader, block)

// 두 경로가 모두 끝나야 다음 단계로 갑니다.
waitForBoth()

// Consensus post-state와 EL 판정 상태를 함께 반환합니다.
return postState, isValidPayload`}</code></pre>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("parallel-validation", codeRefs["parallel-validation"])} />
          <span className="text-xs text-muted-foreground">Prysm v7.3.1에서 errgroup이 두 경로를 묶는 코드</span>
        </div>
        <p>
          나란히 도는 것은 <em>판정 경로</em>이지 consensus handler 안에서 state를 바꾸는 순서가 아니다. 두 경로는 같은 블록을 보면서도 한쪽은 consensus state를, 다른 쪽은 execution database를 따로 맡는다.
        </p>
      </section>

      <section id="consensus-transition" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">합의 상태는 어떤 순서로 바뀔까?</h2>
        <ShortExplainer spec={BP_CONSENSUS} />
        <p>
          Consensus 경로는 state와 block의 fork version이 같은지부터 본다. Fulu 블록의 handler는 <strong>header → withdrawals·payload 문맥 → RANDAO → Eth1 data → operations → sync aggregate</strong> 순서로 돈다. 앞 단계가 바꾼 작업 중인 state를 뒤 단계가 읽기 때문에, 순서를 마음대로 바꾸면 post-state root가 달라질 수 있다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Consensus handler가 읽고 바꾸는 상태">
          {[
            ["Header", "slot·proposer·parent·body root", "latest_block_header"],
            ["Execution context", "withdrawals·parent hash·timestamp·prevRandao", "balance·payload header"],
            ["Consensus body", "RANDAO·Eth1·operations·sync aggregate", "mix·votes·validator state"],
          ].map(([stage, reads, writes]) => (
            <div key={stage} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{stage}</span>
              <p className="mt-2 break-keep text-xs"><strong>읽음</strong> · {reads}</p>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground"><strong>바꿈</strong> · {writes}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("ordered-handlers", codeRefs["ordered-handlers"])} />
          <span className="text-xs text-muted-foreground">Fulu가 쓰는 pre-Gloas ProcessBlockForStateRoot의 순서</span>
        </div>
        <p>
          <code>ProcessPayload</code>와 EL의 <code>newPayload</code> 판정은 하는 일이 다르다. 앞의 것은 CL(consensus layer) state에서 parent hash·timestamp·prevRandao·blob commitment 수를 확인하고 latest execution payload header를 갱신한다. 거래와 EVM 실행이 유효한지는 병렬로 도는 Engine 경로가 판정하므로, 이 로컬 검사를 통과했다고 EL이 VALID라고 답한 것은 아니다.
        </p>
      </section>

      <section id="operations" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록에 담긴 operation</h2>
        <OperationOrderViz />
        <p>
          Fulu state에는 Prysm의 Electra operation 경로를 그대로 쓴다. Operation은 모양이 같은 명령 묶음이 아니어서, 종류마다 권한과 검증 조건이 다른 state 변경이다. Fork별 목록 길이를 먼저 확인한 다음 종류(family)별로 규격 순서에 따라 적용한다.
        </p>
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">종류(family)</th><th className="p-3">입력이 주장하는 것</th><th className="p-3">바꾸는 state</th></tr></thead>
            <tbody>{operationRows.map(([family, claim, writes]) => <tr key={family} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{family}</td><td className="p-3">{claim}</td><td className="p-3 text-muted-foreground">{writes}</td></tr>)}</tbody>
          </table>
        </div>
        <p>
          가령 같은 블록에 validator 7의 slashing과 voluntary exit가 함께 있으면, slashing handler가 먼저 validator 상태와 exit 정보를 바꾸고 뒤의 exit handler는 그렇게 바뀐 state를 읽는다. Slashing이 이미 <code>exit_epoch</code>를 정해 두었으므로 exit 검사는 실패하고, 이 블록은 거절된다.
        </p>
        <p>
          서명 계산은 묶어서 빠르게 할 수 있어도 state에 변경을 반영하는 순서는 바꿀 수 없다. Execution requests 안에서도 deposit, withdrawal, consolidation 순서가 유지된다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("electra-operations", codeRefs["electra-operations"])} />
          <span className="text-xs text-muted-foreground">Fulu가 다시 쓰는 Electra operation 구현</span>
        </div>
      </section>

      <section id="proof" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">계산한 상태를 블록과 대조하기</h2>
        <ShortExplainer spec={BP_PROOF} />
        <p>
          Handler가 모두 끝났다고 블록을 받아들이는 것은 아니다. Prysm은 post-state 전체의 SSZ hash-tree-root를 다시 계산해 proposer가 블록에 적어 둔 <code>state_root</code>와 비교하고, 이어서 proposer·RANDAO·attestation·BLS-to-execution-change 서명을 모은 batch를 검증한다.
        </p>
        <ExplainedFormula
          question="정상 client 둘이 같은 block transition을 실행했는지는 무엇을 맞춰 보면 될까?"
          idea="같은 pre-state와 fork 규칙에 같은 블록을 적용해 얻은 post-state 전체를 SSZ Merkle root 하나로 줄인 뒤, 블록이 약속한 32-byte root와 맞춰 본다."
          formula={String.raw`\operatorname{HTR}(T_{Fulu}(S_{352},B_{352}))=B_{352}.\mathrm{state\_root}`}
          annotatedFormula={String.raw`\underbrace{\operatorname{HTR}(T_{Fulu}(S_{352},B_{352}))}_{\text{계산한 post-state root}}=\underbrace{B_{352}.\mathrm{state\_root}}_{\text{block의 commitment}}`}
          operations={[
            { expression: String.raw`T_{Fulu}(S_{352},B_{352})`, annotation: ["slot 352 pre-state에", "Fulu handler 순서로 블록을 적용", "후보 post-state를 만든다"] },
            { expression: String.raw`\operatorname{HTR}(\cdot)`, annotation: ["post-state 전체를 SSZ Merkle화", "32-byte root를 계산"] },
            { expression: String.raw`=B_{352}.\mathrm{state\_root}`, annotation: ["한 bit라도 다르면 블록은 invalid", "같아도 서명·DA·EL 판정은 별도"] },
          ]}
          terms={[
            { symbol: "S_{352}", name: "Pre-state", description: "Slot processing을 마친 Fulu BeaconState다." },
            { symbol: "B_{352}", name: "Signed block message", description: "Slot·parent·proposer·body와 state-root commitment가 담긴 블록이다." },
            { symbol: "T_{Fulu}", name: "Fork-specific transition", description: "Prysm이 구현한 Fulu consensus handler의 실행 순서다." },
            { symbol: "HTR", name: "Hash-tree-root", description: "SSZ 값 전체를 대표하는 32-byte Merkle root다." },
          ]}
          assumptions={["같은 consensus-spec release, fork preset, 정수 연산 규칙을 쓴다.", "이 등식은 consensus post-state가 똑같이 정해지는지를 확인할 뿐, execution payload의 VALID 판정이나 head 선택을 대신하지 않는다."]}
          interpretation="Root가 같아야 consensus transition을 통과한다. 그 뒤 signature batch와 blob/data-column availability까지 통과해야 fork-choice 후보로 넘길 수 있다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("transition-root", codeRefs["transition-root"])} />
          <span className="text-xs text-muted-foreground">Prysm이 slot을 전진시키고 블록을 적용해 full root를 비교하는 코드</span>
        </div>
        <p>
          Deneb 이후의 블록은 blob commitment와 sidecar에 대한 data availability 검사도 따로 통과해야 한다. Root가 일치하면 “block body가 이 post-state를 만들었다”는 약속은 확인되지만, 필요한 blob data를 실제로 손에 넣었다는 것까지 증명되지는 않는다.
        </p>
      </section>

      <section id="engine-status" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실행 엔진이 내놓는 답</h2>
        <ShortExplainer spec={BP_ENGINE} />
        <p>
          Fulu에서는 Deneb payload 형식에 Electra execution requests를 함께 보내기 때문에 Prysm v7.3.1은 <code>engine_newPayloadV4</code>를 고른다. 입력으로 payload, versioned hashes, parent beacon block root, 평평하게 편 execution requests(flattened)가 들어간다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Engine API status에 따른 블록 처리">
          {[
            ["VALID", "Execution 판정 완료", "fork-choice node의 optimistic 표시를 해제"],
            ["SYNCING / ACCEPTED", "아직 판정하지 못함", "후보를 optimistic 상태로 유지"],
            ["INVALID", "Execution 규칙 위반", "latestValidHash를 기준으로 블록과 후손 제거"],
          ].map(([status, meaning, action]) => (
            <div key={status} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{status}</span>
              <strong className="mt-2 block break-keep text-xs">{meaning}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{action}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("engine-method-status", codeRefs["engine-method-status"])} />
          <CodeViewButton onClick={() => sidebar.open("engine-status", codeRefs["engine-status"])} />
          <span className="text-xs text-muted-foreground">Method를 고르고 optimistic·invalid로 갈라지는 코드</span>
        </div>
        <p>
          예시의 응답은 SYNCING이다. Consensus transition으로 post-state는 만들 수 있어도 실행이 유효한지는 아직 정해지지 않았으므로, Prysm은 <code>isValidPayload=false</code>를 돌려주어 뒤 단계가 이 후보에 optimistic 표시를 달 수 있게 한다. SYNCING을 VALID처럼 적거나 네트워크 오류를 SYNCING으로 바꿔 버리면 무엇이 실패했는지가 사라진다.
        </p>
      </section>

      <section id="admission" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">후보 등록</h2>
        <ShortExplainer spec={BP_ADMISSION} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="검증 결과가 fork-choice 후보 상태로 이어지는 과정">
          {[
            ["Consensus", "통과", "post-state root와 서명 확인"],
            ["Execution", "SYNCING", "optimistic 표시 필요"],
            ["Availability", "통과", "필요한 sidecar 확보"],
            ["Fork choice", "InsertNode", "후보 등록 · 아직 head 아님"],
          ].map(([owner, result, detail]) => (
            <div key={owner} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{owner}</span>
              <strong className="mt-2 block break-keep text-xs">{result}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          세 검사를 지나면 post-state를 저장하고 fork-choice store에 node를 넣는다. Engine이 이미 VALID라고 했다면 <code>SetOptimisticToValid</code>로 표시를 지우고, SYNCING이면 optimistic 상태 그대로 vote weight와 조상 관계를 따지는 후보가 된다. 곧바로 head가 되었다거나 finalized되었다는 뜻은 아니다.
        </p>
        <InvalidSuffixPruneViz />
        <p>
          나중에 EL이 INVALID라고 답할 수도 있다. 이때 Prysm은 함께 돌아온 <code>latestValidHash</code>(EL이 아직 유효하다고 보는 가장 최근 조상의 payload hash)를 기준으로 invalid suffix, 곧 그 뒤의 잘못된 구간을 찾아 해당 블록과 영향을 받은 후손의 state·fork-choice entry를 제거한다.
        </p>
        <p>
          반대로 consensus root, 서명, data availability 가운데 하나라도 실패하면 애초에 후보 등록까지 가지 않는다. 작업 중인 state에 남은 중간 변경을 완성된 post-state로 저장하지 않을 책임은 함수를 호출하는 쪽에 있다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("candidate-admission", codeRefs["candidate-admission"])} />
          <span className="text-xs text-muted-foreground">InsertNode, optimistic 해제, head 재계산, INVALID 후손 제거 코드</span>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거</h2>
        <ShortExplainer spec={BP_EVIDENCE} />
        <CitationBlock citeKey={1} source="Ethereum consensus-specs v1.7.0-beta.4 @ aa16bb4c" href="https://github.com/ethereum/consensus-specs/tree/aa16bb4c156184e9548a997d53efaf2a228a6304/specs">
          <p><Label>O</Label>Fork별 block transition, operation 순서, SSZ state-root commitment, execution payload 문맥을 확인했다.</p>
          <p><strong>범위:</strong> 프로토콜 state transition의 기준 문서다. Prysm의 goroutine 배치·cache·저장 순서는 규정하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={2} type="code" source="OffchainLabs Prysm v7.3.1 @ 96d418cd" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain">
          <p><Label>O</Label><code>ReceiveBlock</code>, consensus와 Engine의 병렬 처리, 순서가 있는 handler, signature batch, optimistic 삽입과 invalid 제거 구현을 확인했다.</p>
          <p><strong>범위:</strong> 이 release 시점의 구현이다. 계속 바뀌는 main 브랜치나 다른 client의 package 구조로 넓혀 말하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={3} source="Ethereum Execution APIs v1.0.0-beta.7 @ 5aebdfdd" href="https://github.com/ethereum/execution-apis/tree/5aebdfdd45cadeb723be4bd45b4611b71c8b1c85/src/engine">
          <p><Label>O</Label><code>engine_newPayloadV4</code>의 입력과 VALID·SYNCING·ACCEPTED·INVALID status의 약속을 확인했다.</p>
          <p><strong>범위:</strong> CL과 EL 사이의 통신 규약이다. Consensus state root, data availability, fork-choice head 선택은 규정하지 않는다.</p>
        </CitationBlock>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={BP_REVIEW} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>Consensus transition과 Engine API를 동시에 실행하는데도 operation이 state를 바꾸는 순서는 왜 그대로여야 할까? <strong>(답: 두 goroutine은 서로 다른 판정 담당을 나란히 돌릴 뿐이고, consensus 안에서는 뒤 handler가 앞 handler가 바꾼 state를 읽기 때문이다.)</strong></li>
          <li>CL의 로컬 payload 검사를 통과해도 EL의 VALID가 필요한 까닭은 무엇일까? <strong>(답: CL이 확인하는 것은 parent·timestamp·prevRandao 같은 consensus 문맥이고, 거래와 EVM 실행이 유효한지는 EL이 맡기 때문이다.)</strong></li>
          <li>Post-state root가 같다면 더 확인할 것은 없을까? <strong>(답: 있다. Proposer·RANDAO·attestation 등의 BLS 서명, data availability, execution payload status는 별도 검사다.)</strong></li>
          <li>SYNCING 블록을 optimistic 후보로 등록하면 head로 확정된 것일까? <strong>(답: 아니다. 등록은 fork-choice가 비교할 후보를 하나 더할 뿐이고, weight·조상 관계·뒤이은 Engine 판정과 finality가 따로 남는다.)</strong></li>
        </ol>
      </section>

      <PrysmBlockProcessingMapReturn />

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
