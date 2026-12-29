import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmForkchoiceLocator, { PrysmForkchoiceMapReturn } from "./PrysmForkchoiceLocator";
import PrysmForkchoiceFlowViz from "./viz/PrysmForkchoiceFlowViz";
import SubtreeWeightViz from "./viz/SubtreeWeightViz";
import VoteRotationViz from "./viz/VoteRotationViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOOST, CASE, FAILURE, HEAD, STATE, QUIZ_HEAD, SOURCE_HEAD } from "./viz/sectionHeads.shorts";

const inputs = [
  ["Anchor", "J320", "현재 justified checkpoint root"],
  ["Branch A", "A353 · 96", "latest-message subtree weight"],
  ["Branch B", "B353 · 80", "현재 slot의 timely block"],
  ["Active", "3,200 units", "32 slots로 나눌 설명용 balance"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">
            같은 checkpoint 아래 유효한 가지가 둘일 때, Prysm은 왜 B353을 잠시 head로 골랐다가 다음 slot에 A353으로 바꿀까?
          </h2>
        </div>
        <PrysmForkchoiceFlowViz />
        <p className="text-lg leading-8">
          Block이 state transition과 execution 검증을 통과했다고 해서 그 block이 곧 현재 head가 되는 것은 아니다.
        </p>
        <p>
          Prysm의 fork choice가 맡는 일은 <strong>유효한 후보들 사이의 현재 선택</strong>이다. Block tree와 validator별 latest vote, justified·finalized checkpoint, 현재 slot, proposer boost를 받아 root 하나를 돌려주는데, 새 vote가 들어오거나 시간이 흐르면 이 선택은 바뀔 수 있다.
        </p>
        <p>
          직전 <Link to="/cs/blockchain/prysm-block-proposal#overview">블록 제안 글</Link>에서는 proposer가 parent를 받아 새 block을 만드는 길을 따라갔다. 여기서는 candidate 여러 개가 이미 store에 들어온 뒤에 head 하나를 고르는 길만 본다. Block 검증은 <Link to="/cs/blockchain/prysm-block-processing#overview">블록 처리 글</Link>에서, 되돌리기 어려운 checkpoint는 <Link to="/cs/blockchain/prysm-finality#overview">최종성 글</Link>에서 따로 다룬다.
        </p>
        <ContentBoundary article="prysm-forkchoice" />
        <PrysmForkchoiceLocator />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">설명용 입력</h2>
        <ShortExplainer spec={CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="설명용 Fulu fork-choice 입력">
          {inputs.map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          Root 이름과 weight unit은 계산 순서를 보려고 정한 설명용 값이며, 실제 mainnet block이나 validator 집합을 측정한 값이 아니다. Fulu slot 353에서 J320 아래의 A353과 B353이 모두 검증을 통과했고, latest vote만 반영하면 A subtree가 96, B subtree가 80이라고 두자.
        </p>
        <p>
          Total active balance 3,200 역시 proposer boost 산식이 정수로 떨어지도록 맞춘 정규화 값이어서, 모든 값을 같은 비율로 키워 Gwei로 적어도 비교 결과는 달라지지 않는다.
        </p>
      </section>

      <section id="state" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">상태 소유권</h2>
        <ShortExplainer spec={STATE} />
        <p>
          Prysm v7.3.1의 자료구조는 예전의 단순한 <code>nodeByRoot + children</code> 예제보다 넓다. Validator별 <code>Vote</code>와 balance snapshot은 <code>ForkChoice</code>가 갖고, checkpoint와 proposer boost, block node, cached head는 그 안의 <code>Store</code>가 갖는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Prysm fork-choice 상태 소유권">
          {[
            ["Vote", "current · next", "validator별 latest message"],
            ["Node", "balance · weight", "직접 지지와 subtree 합계"],
            ["Store", "checkpoint · boost", "head 계산의 시간·안전 경계"],
            ["Cache", "bestDescendant", "viable heaviest leaf shortcut"],
          ].map(([owner, state, role]) => (
            <div key={owner} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{owner}</span>
              <strong className="mt-2 block break-keep text-xs">{state}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{role}</p>
            </div>
          ))}
        </div>
        <p>
          여기서 두 층을 헷갈리지 않아야 한다. <code>Node.balance</code>는 그 node를 직접 지지하는 값인 반면 <code>Node.weight</code>는 자식 subtree까지 합한 값이다. Vote 쪽에서는 <code>Vote.currentRoot</code>가 이미 balance에 반영된 root이고, <code>nextRoot</code>는 다음 <code>Head()</code>에서 반영할 후보다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="ForkChoice·Store" onClick={() => sidebar.open("forkchoice-owners", codeRefs["forkchoice-owners"])} />
          <CodeViewButton label="Node·Vote" onClick={() => sidebar.open("forkchoice-node-vote", codeRefs["forkchoice-node-vote"])} />
          <span className="text-xs text-muted-foreground">고정한 v7.3.1 소스의 실제 field</span>
        </div>
      </section>

      <section id="vote" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Latest vote</h2>
        <VoteRotationViz />
        <p>
          Network에서 attestation bytes를 받자마자 이 배열이 바뀌지는 않는다. Target state와 signature를 검증해 attesting indices를 얻은 다음에야 <code>ProcessAttestation</code>으로 들어온다. 이 함수가 <code>nextRoot</code>와 <code>nextSlot</code>을 바꾸는 것은 validator의 첫 vote이거나 target epoch가 기존 <code>nextSlot</code>의 것보다 새로울 때뿐이다.
        </p>
        <pre className="not-prose overflow-x-auto border border-border bg-muted/20 p-4 text-[12px] font-normal leading-6"><code>{`// 검증이 끝난 latest message를 다음 반영 대상으로 기록합니다.
if firstVote || targetEpoch > nextEpoch {
  vote.nextRoot = attestedBlockRoot
  vote.nextSlot = attestationSlot
}

// Head 계산이 시작될 때 old/new 직접 balance를 이동합니다.
oldNode.balance -= oldJustifiedBalance
newNode.balance += newJustifiedBalance

// 반영이 끝난 next를 current 기준으로 회전합니다.
vote.currentRoot = vote.nextRoot`}</code></pre>
        <ExplainedFormula
          question="Validator 하나의 latest vote가 A353에서 B353으로 바뀌면 직접 balance는 어떻게 옮겨질까?"
          idea="이미 반영된 current root에서는 이전 justified balance를 빼고 next root에는 새 justified balance를 더한다. Subtree weight는 뒤에서 자식 합계로 다시 계산한다."
          formula={String.raw`b_{A}^{\prime}=b_A-q_{old},\qquad b_{B}^{\prime}=b_B+q_{new}`}
          annotatedFormula={String.raw`\underbrace{b_{A}^{\prime}}_{\text{A353 직접 지지}}=\underbrace{b_A}_{\text{기존 직접 지지}}-\underbrace{q_{old}}_{\text{이전 justified balance}},\qquad \underbrace{b_{B}^{\prime}}_{\text{B353 직접 지지}}=\underbrace{b_B}_{\text{기존 직접 지지}}+\underbrace{q_{new}}_{\text{새 justified balance}}`}
          operations={[
            { expression: String.raw`b_A-q_{old}`, annotation: ["currentRoot=A353이면 이전 balance 제거", "underflow는 실제 구현이 막는다"] },
            { expression: String.raw`b_B+q_{new}`, annotation: ["nextRoot=B353이면 새 balance 추가", "root가 store에 있을 때만 반영한다"] },
            { expression: String.raw`current\leftarrow next`, annotation: ["같은 vote를 다음 Head에서 중복 반영하지 않는다"] },
          ]}
          terms={[
            { symbol: "b_A,b_B", name: "직접 node balance", description: "각 root를 직접 지지하도록 현재 store에 반영된 값이다." },
            { symbol: "q_{old},q_{new}", name: "Justified balance", description: "이전·현재 justified state에서 읽은 validator effective balance다." },
          ]}
          assumptions={["Attestation의 target state·signature·index 검증이 끝났다.", "설명용 A353과 B353 root가 store에서 resolve된다.", "Slashed validator는 updateBalances에서 제외된다."]}
          interpretation="Prysm은 과거 attestation을 모두 쌓아 두지 않는다. Validator마다 current와 next 한 쌍으로 직접 balance를 옮긴 뒤 subtree weight를 다시 계산한다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="latest vote 기록" onClick={() => sidebar.open("forkchoice-attestation", codeRefs["forkchoice-attestation"])} />
          <CodeViewButton label="balance 이동" onClick={() => sidebar.open("forkchoice-balance", codeRefs["forkchoice-balance"])} />
          <span className="text-xs text-muted-foreground">기록과 반영은 서로 다른 함수가 한다.</span>
        </div>
      </section>

      <section id="boost" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Proposer boost</h2>
        <ShortExplainer spec={BOOST} />
        <p>
          Proposer boost는 proposer가 계속 갖는 stake가 아니다. Current slot의 block이 attestation due 전에 도착했고, 그 slot에서 처음 boost 대상이 되었으며, 이전 epoch의 dependent root가 현재 head와 같을 때에만 <code>proposerBoostRoot</code>에 기록된다.
        </p>
        <ExplainedFormula
          question="설명용 B353에 잠시 더할 proposer score는 얼마일까?"
          idea="Unslashed active balance를 slots per epoch로 나눠 committee weight를 구하고 PROPOSER_SCORE_BOOST 40%를 곱한다."
          formula={String.raw`P=\left\lfloor\frac{3{,}200}{32}\right\rfloor\times\frac{40}{100}=40`}
          annotatedFormula={String.raw`\underbrace{P}_{\text{B353 임시 score}}=\underbrace{\left\lfloor\frac{3{,}200}{32}\right\rfloor}_{\text{committee weight}=100}\times\underbrace{\frac{40}{100}}_{\text{proposer boost}}=40`}
          operations={[
            { expression: String.raw`3{,}200\div32=100`, annotation: ["설명용 active balance", "mainnet preset의 slots per epoch"] },
            { expression: String.raw`100\times40\div100=40`, annotation: ["고정한 spec의 PROPOSER_SCORE_BOOST=40", "정수 연산"] },
          ]}
          terms={[
            { symbol: "P", name: "Proposer score", description: "현재 slot의 timely block subtree에만 잠시 더하는 가중치다." },
            { symbol: "3,200", name: "정규화 balance", description: "산식을 설명하려고 같은 단위로 합한 값이며 실제 chain 측정값이 아니다." },
          ]}
          assumptions={["B353이 현재 slot의 첫 timely block이다.", "B353과 기존 head의 dependent root가 같다.", "모든 balance 값은 같은 정규화 단위를 쓴다."]}
          interpretation="Latest vote만 보면 B=80이지만 boost 40을 더한 지금의 score는 120이다. A=96을 넘어서므로 이 slot의 head 선택이 바뀔 수 있다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="timely gate" onClick={() => sidebar.open("forkchoice-boost-gate", codeRefs["forkchoice-boost-gate"])} />
          <CodeViewButton label="score 적용" onClick={() => sidebar.open("forkchoice-boost-score", codeRefs["forkchoice-boost-score"])} />
          <CodeViewButton label="slot reset" onClick={() => sidebar.open("forkchoice-new-slot", codeRefs["forkchoice-new-slot"])} />
        </div>
      </section>

      <section id="weight" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Subtree weight</h2>
        <SubtreeWeightViz />
        <p>
          Direct balance를 옮기고 boost까지 더하고 나면 Prysm은 leaf부터 위로 올라가며 weight를 다시 계산한다. 지금 구현에는 Gloas를 받아들이기 위한 empty/full payload node도 함께 있지만, 이 Fulu 사례에서는 같은 consensus block의 full path가 이어진다.
        </p>
        <ExplainedFormula
          question="A와 B subtree를 비교할 값은 어떻게 만들어질까?"
          idea="각 node의 직접 balance에 모든 자식의 weight를 더한다. Boost는 B353의 직접 balance에 들어와 있으므로 B ancestor의 subtree weight에도 전해진다."
          formula={String.raw`W(n)=b(n)+\sum_{c\in children(n)}W(c)`}
          annotatedFormula={String.raw`\underbrace{W(n)}_{\text{subtree weight}}=\underbrace{b(n)}_{\text{직접 latest vote + 임시 boost}}+\underbrace{\sum_{c\in children(n)}W(c)}_{\text{자식 subtree 합}}`}
          operations={[
            { expression: String.raw`W(A)=96`, annotation: ["A branch의 latest-message 지지 합", "boost는 없다"] },
            { expression: String.raw`W(B)=80+40=120`, annotation: ["B branch의 latest-message 지지 80", "B353의 proposer score 40"] },
          ]}
          terms={[
            { symbol: "b(n)", name: "Direct balance", description: "Node 자체를 직접 지지하도록 반영된 latest balance에 적용 중인 임시 score를 더한 값이다." },
            { symbol: "W(n)", name: "Subtree weight", description: "Node와 모든 descendant가 받는 합계다." },
          ]}
          assumptions={["A와 B는 justified·finalized checkpoint와 양립하는 viable branch다.", "같은 Head 호출 안에서 vote·boost·weight snapshot을 쓴다."]}
          interpretation="Fork choice는 block 개수를 세지 않는다. 최신 validator 지지가 descendant 어디에 놓였든 그 balance는 ancestor의 subtree weight로 올라온다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("forkchoice-weight", codeRefs["forkchoice-weight"])} />
          <CodeViewButton label="best descendant" onClick={() => sidebar.open("forkchoice-best", codeRefs["forkchoice-best"])} />
          <span className="text-xs text-muted-foreground">합산과 viable child 선택을 나눠 확인한다.</span>
        </div>
      </section>

      <section id="head" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Head 선택</h2>
        <ShortExplainer spec={HEAD} />
        <p>
          Spec은 justified root에서 출발해 viable child의 weight를 비교하며 내려가는 LMD-GHOST로 이 선택을 적는다. Prysm v7.3.1은 같은 결과를 얻으려고 매번 단순 loop를 새로 돌지는 않는데, recursive update가 각 node의 <code>bestDescendant</code>를 먼저 채워 두면 <code>store.head</code>가 justified root에 적힌 descendant를 읽기만 하면 되기 때문이다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Prysm Head 호출 순서">
          {[
            ["1", "updateBalances", "current·next balance 이동"],
            ["2", "apply boost", "이전 score 제거·현재 score 추가"],
            ["3", "weight + best", "subtree 합산·viable descendant"],
            ["4", "store.head", "J320의 best root 반환"],
          ].map(([step, call, result]) => (
            <div key={step} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{step}</span>
              <strong className="mt-2 block break-keep text-xs">{call}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{result}</p>
            </div>
          ))}
        </div>
        <p>
          Slot 353에서는 B=120이 A=96보다 크니 <code>head=B353</code>이다. 두 weight가 같다면 root byte ordering에서 더 큰 root를 고른다. 이 tie-break는 안전성을 새로 따지는 규칙이 아니고, 같은 store snapshot을 가진 node들이 같은 답을 내도록 정해 둔 약속이다.
        </p>
        <p>
          Slot 354가 되면 <code>NewSlot</code>이 <code>proposerBoostRoot</code>를 비운다. 다음 <code>Head</code>는 앞서 더한 40부터 빼기 때문에 B가 80으로 돌아가고, A=96이 더 무거워져 <code>head=A353</code>이 된다. 남아 있는 tree 안에서 일어난 짧은 reorg일 뿐, finalized checkpoint가 옮겨 갔거나 branch가 prune됐다는 뜻은 아니다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Head 호출 순서" onClick={() => sidebar.open("forkchoice-head-order", codeRefs["forkchoice-head-order"])} />
          <CodeViewButton label="root 반환" onClick={() => sidebar.open("forkchoice-store-head", codeRefs["forkchoice-store-head"])} />
          <span className="text-xs text-muted-foreground">계산 순서와 마지막 반환을 나눠 열어 볼 수 있다.</span>
        </div>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실패 경계</h2>
        <ShortExplainer spec={FAILURE} />
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">위치</th><th className="p-3">동작</th><th className="p-3">확정되지 않는 것</th></tr></thead>
            <tbody>
              {[
                ["Attestation 검증 전", "target·signature·indices 검증에 실패하면 ProcessAttestation에 넣지 않는다", "latest message"],
                ["Vote root 미확인", "resolve할 node가 없으면 해당 direct balance를 더하지 않는다", "subtree weight"],
                ["Justified root 미확인", "store.head가 오류를 돌려준다", "새 head root"],
                ["Viable tip 없음", "allTipsAreInvalid를 표시하고 오류를 돌려준다", "checkpoint-compatible head"],
                ["NewSlot", "boost root를 reset하고, epoch 시작이면 checkpoint update와 prune을 한다", "이전 head의 finality"],
              ].map(([where, behavior, absent]) => (
                <tr key={where} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{where}</td><td className="p-3">{behavior}</td><td className="p-3 text-muted-foreground">{absent}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          여기서 다루는 범위는 한 process 안에서 validated event로 head를 계산하는 데까지다. Fork-choice snapshot을 DB에 어떻게 저장하고 crash 뒤에 되살릴지, 다른 release로 바꿀 때 oracle parity를 어떻게 검증할지는 운영 글에서 다룰 몫이다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거</h2>
        <ShortExplainer spec={SOURCE_HEAD} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <a
            id="paper-ethereum-forkchoice-spec"
            href="https://github.com/ethereum/consensus-specs/tree/aa16bb4c156184e9548a997d53efaf2a228a6304"
            target="_blank"
            rel="noreferrer"
            className="min-w-0 bg-background p-4 hover:bg-muted/30"
          >
            <span className="font-mono text-[10px] font-black text-primary">O · Protocol</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Ethereum consensus-specs v1.7.0-beta.4 · aa16bb4c</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">Latest message, proposer score 40%, viable tree, get_head, on_tick·on_block·on_attestation의 protocol 규칙을 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> Head 선택의 정본이며 Prysm의 current·next 배열과 best-descendant cache 구현은 규정하지 않는다.</p>
          </a>
          <a
            id="paper-prysm-forkchoice-source"
            href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/forkchoice/doubly-linked-tree"
            target="_blank"
            rel="noreferrer"
            className="min-w-0 bg-background p-4 hover:bg-muted/30"
          >
            <span className="font-mono text-[10px] font-black text-primary">O · Implementation</span>
            <strong className="mt-2 block break-keep text-sm leading-6">OffchainLabs Prysm v7.3.1 · 96d418cd</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">Vote rotation, justified balances, proposer boost, recursive weight, viable best descendant, head와 NewSlot 구현을 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 이 release의 snapshot이다. Gloas payload-content 선택이나 다른 client의 자료구조로 일반화하지 않는다.</p>
          </a>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={QUIZ_HEAD} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li><code>Vote.currentRoot</code>와 <code>nextRoot</code>를 나누는 이유는 무엇일까? <strong>(답: 이미 direct balance에 반영된 vote와 다음 Head에서 반영할 최신 vote를 구분해, old balance 제거와 new balance 추가를 한 번만 하기 위해서다.)</strong></li>
          <li>B353의 latest vote가 80인데 지금 score가 120이 되는 이유는 무엇일까? <strong>(답: 설명용 committee weight 100의 40%인 proposer score 40이 timely current-slot block에 임시로 더해졌기 때문이다.)</strong></li>
          <li>Prysm v7.3.1의 <code>store.head</code>가 자식을 직접 순회하지 않아도 되는 이유는 무엇일까? <strong>(답: 앞에서 recursive update가 viable heaviest leaf를 각 node의 bestDescendant에 캐시해 두기 때문이다.)</strong></li>
          <li>Slot 354에서 A353으로 head가 바뀌어도 finality가 아닌 이유는 무엇일까? <strong>(답: 임시 boost가 사라져 남아 있는 candidate tree 안의 현재 선택만 바뀐 것이고, finalized checkpoint 이동과 prune은 별도 상태이기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmForkchoiceMapReturn />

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
