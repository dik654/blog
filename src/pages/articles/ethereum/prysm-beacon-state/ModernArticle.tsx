import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmBeaconStateLocator, { PrysmBeaconStateMapReturn } from "./PrysmBeaconStateLocator";
import PrysmBeaconStateFlowViz from "./viz/PrysmBeaconStateFlowViz";
import BalanceMerklePathViz from "./viz/BalanceMerklePathViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BS_CASE, BS_CHECK, BS_CHUNK, BS_COPY, BS_FAIL, BS_FORK, BS_SET, BS_SRC } from "./viz/sectionHeads.shorts";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <PrysmBeaconStateLocator />

      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">
            사본의 balance 하나를 바꿨는데 왜 원본은 그대로이고 새 state root만 바뀔까?
          </h2>
        </div>
        <PrysmBeaconStateFlowViz />
        <p className="text-lg leading-8">
          <Label>A</Label>BeaconState는 다음 합의 전이가 읽는 프로토콜 상태 한 벌이다. Prysm은 같은 부모 상태에서 후보 여러 개를 계산할 때 이 큰 값을 매번 통째로 복제하지 않는다.
        </p>
        <p>
          대신 상태마다 ID를 붙이고 큰 목록과 Merkle cache(계산해 둔 hash)를 함께 쓸 수 있게 둔다. 어느 한쪽이 값을 바꾸면 그쪽의 값과 hash 경로만 갈라진다.
        </p>
        <p>
          따라갈 경로는 하나다. 부모 상태 A를 B로 복사한 뒤 B에서 validator index 5의 balance를 32 ETH에서 31 ETH로 바꾼다. <strong>Copy → state ID별 값 분리 → dirty field·element 기록 → SSZ chunk 좌표 변환 → Balances field root → BeaconState root</strong>가 하나의 기록으로 이어져야 한다.
        </p>
        <p>
          값에서 root를 만드는 규칙은 <Link to="/cs/blockchain/prysm-ssz#merkleize">SSZ 글</Link>이 맡는다. 여기서는 크고 자주 바뀌는 상태에서 그 규칙을 Prysm이 어떻게 안전하게 다시 쓰는지를 본다. Slot·epoch·block이 실제로 어떤 field를 바꾸는지는 다음 글부터 이어진다.
        </p>
        <ContentBoundary article="prysm-beacon-state" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">출발점: A와 B가 같은 balance를 읽는다</h2>
        <ShortExplainer spec={BS_CASE} />
        <p>
          A와 B의 root 기호는 특정 mainnet 상태의 실제 hash를 뜻하지 않는다. 이 사례에서 확인할 조건은 숫자 자체가 아니다. <strong>Copy 직후에는 값과 root가 같고, B를 고친 뒤에도 A의 값과 root는 남으며, B의 값과 root만 바뀐다</strong>는 것이다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="BeaconState balance 변경 사례의 입력">
          {[
            ["부모 상태", "State A · root R₀", "validator 5 balance = 32 ETH"],
            ["복사한 사본", "State B · root R₀", "Copy 직후에는 같은 프로토콜 값"],
            ["값 바꾸기", "B[5] = 31 ETH", "A[5]는 32 ETH로 남아야 함"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="state-copy" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Copy는 목록을 베끼지 않고 새 State ID를 등록한다</h2>
        <ShortExplainer spec={BS_COPY} />
        <p>
          Prysm v7.3.1의 balances는 공유 slice를 두었다가 field 전체를 복사하는 단순한 구조가 아니다. <code>MultiValueBalances</code>가 원본 값과 state ID별 변경값을 구분한다. 그러므로 “balance 하나를 쓰면 balances 전체를 복사한다”는 이전 설명은 지금 구현을 지나치게 단순화한 것이었다.
        </p>
        <p>
          <code>Copy()</code>는 새 ID를 만든 뒤 multi-value field에 A와 B가 각각 어떤 값을 읽는지 등록한다. dirty map(바뀐 곳 표시)과 FieldTrie view는 B가 따로 갱신할 수 있게 준비한다.
        </p>
        <p>
          함께 쓰는 것은 메모리를 아끼는 방법일 뿐이다. 프로토콜에서 보면 A와 B는 여전히 각각 완전한 BeaconState 값이다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Prysm BeaconState Copy가 나누는 것과 공유하는 것">
          {[
            ["단일 값", "slot 등", "값을 바로 복사"],
            ["큰 목록", "balances·validators", "multi-value container 공유"],
            ["변경 기록", "dirty field·index", "view마다 따로 두는 map"],
            ["Merkle cache", "FieldTrie view", "CopyTrie로 갈라질 준비"],
          ].map(([kind, example, action]) => (
            <div key={kind} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{kind}</span>
              <strong className="mt-1 block break-keep text-xs">{example}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{action}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("state-copy", codeRefs["state-copy"])} />
          <span className="text-xs text-muted-foreground">Prysm v7.3.1의 state ID·multi-value field·FieldTrie를 복사하는 코드</span>
        </div>
      </section>

      <section id="balance-update" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Setter는 B의 값과 dirty 기록을 함께 바꾼다</h2>
        <ShortExplainer spec={BS_SET} />
        <p>
          <code>UpdateBalancesAtIndex</code>는 먼저 multi-value container에서 B가 읽을 index 5를 갱신한다. 이어서 Balances field와 element index 5를 B의 dirty 기록에 남긴다. 범위를 벗어난 index는 값을 바꾸는 단계에서 거부된다.
        </p>
        <p>
          Getter가 바꿀 수 있는 내부 slice를 그대로 내주거나 호출하는 쪽이 setter를 건너뛰면, 값과 root cache가 서로 다른 상태를 설명할 수 있다. 정해진 setter는 편의 API를 넘어, 값을 바꾸는 일과 예전 hash를 무효로 만드는 일을 한곳에 묶는 장치다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Balance setter의 세 가지 결과">
          {[
            ["값", "B 전용 index 5 = 31 ETH", "A는 원본 32 ETH를 계속 읽음"],
            ["Field", "dirtyFields[Balances]", "맨 위의 어느 leaf가 바뀌었는지 표시"],
            ["Element", "dirtyIndices[Balances] += 5", "field 안의 어느 값을 다시 hash할지 표시"],
          ].map(([kind, value, meaning]) => (
            <div key={kind} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{kind}</span>
              <strong className="mt-1 block break-keep text-xs">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{meaning}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("balance-update", codeRefs["balance-update"])} />
          <span className="text-xs text-muted-foreground">State ID별 값 분리와 dirty field·index 기록</span>
        </div>
      </section>

      <section id="dirty-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Element index 5는 SSZ chunk index 1이 된다</h2>
        <ShortExplainer spec={BS_CHUNK} />
        <ExplainedFormula
          question="Balance index 5를 바꾸면 어느 32-byte leaf chunk가 바뀔까?"
          idea="Balance 하나는 uint64라서 8 bytes다. SSZ basic list는 32-byte chunk 하나에 uint64 네 개를 순서대로 담는다."
          formula={String.raw`e=\frac{32}{8}=4,\qquad c=\lfloor\frac{i}{e}\rfloor=\lfloor\frac{5}{4}\rfloor=1`}
          annotatedFormula={String.raw`\underbrace{e}_{\text{chunk당 balance 수}}=\frac{\underbrace{32}_{\text{chunk bytes}}}{\underbrace{8}_{\text{uint64 bytes}}}=4,\qquad \underbrace{c}_{\text{dirty chunk}}=\lfloor\frac{\underbrace{i}_{5}}{e}\rfloor=1`}
          operations={[
            { expression: String.raw`32/8=4`, annotation: ["SSZ chunk는 32 bytes", "balance는 uint64 8 bytes", "chunk 하나에 balance 네 개"] },
            { expression: String.raw`\lfloor5/4\rfloor=1`, annotation: ["index는 0부터 시작", "0~3은 chunk 0", "4~7은 chunk 1"] },
          ]}
          terms={[
            { symbol: "i", name: "Element index", description: "Setter가 기록한 validator balance의 위치다." },
            { symbol: "e", name: "Elements per chunk", description: "32-byte SSZ chunk 하나에 담기는 uint64 개수다." },
            { symbol: "c", name: "Chunk index", description: "FieldTrie가 실제로 다시 만드는 leaf chunk의 위치다." },
          ]}
          assumptions={["Balances field는 SSZ List[uint64, limit]이다.", "Index는 0부터 센다.", "같은 chunk에 든 dirty element 여러 개는 chunk index 하나로 합친다."]}
          interpretation="Validator index 5는 두 번째 32-byte chunk에 들어간다. Index 4·5·6·7 가운데 여러 값이 함께 바뀌어도 다시 만드는 leaf chunk는 하나다."
        />
        <p>
          Prysm은 setter 단계에서는 element index 5를 그대로 보관하고, <code>FieldTrie</code>가 field의 data type을 보고 chunk index로 바꾼다. Element 좌표와 chunk 좌표를 일찍 섞으면 엉뚱한 leaf를 갱신할 수 있어서 변환은 한곳에서만 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("field-trie-recompute", codeRefs["field-trie-recompute"])} />
          <span className="text-xs text-muted-foreground">공유 trie 분기와 CompressedArray의 element→chunk 변환</span>
        </div>
      </section>

      <section id="state-root" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Merkle path 두 개를 차례로 올리면 B의 root만 바뀐다</h2>
        <BalanceMerklePathViz />
        <p>
          Balances FieldTrie를 함께 쓰는 중이면 B용 trie view를 먼저 갈라낸다. 새 chunk와 그 조상으로 Balances field root를 만든 다음, BeaconState container의 Balances leaf를 바꿔 끼우고 맨 위 조상을 다시 계산한다.
        </p>
        <p>
          바뀌지 않은 형제 subtree는 같은 schema와 generation 안에서 다시 쓴다.
        </p>
        <p>
          Prysm의 source test <code>TestBeaconState_AppendBalanceWithTrie</code>는 balance를 여러 번 고치고 덧붙인 뒤, cache로 얻은 Balances root를 <code>Uint64ListRoot</code>로 전부 계산한 결과와 비교한다.
        </p>
        <p>
          Progressive state test는 사본의 slot만 바꾼 뒤 사본 root는 달라지고 원본 root는 남는지도 확인한다. 두 결과가 같아야 한다는 이 조건은 성능보다 먼저 지켜야 하는 정확성 기준이다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-label="Dirty balance에서 BeaconState root까지의 두 Merkle path">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">CHUNK</span><strong className="mt-1 block text-xs">Balances chunk 1</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">31 ETH가 담긴 새 leaf</p></div>
          <div className="flex items-center justify-center bg-background px-2 text-muted-foreground" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">FIELD PATH</span><strong className="mt-1 block text-xs">새 Balances root</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">바뀐 leaf의 조상 갱신</p></div>
          <div className="flex items-center justify-center bg-background px-2 text-muted-foreground" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">STATE PATH</span><strong className="mt-1 block text-xs">새 state root R₁</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">Balances field leaf의 조상 갱신</p></div>
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("state-root", codeRefs["state-root"])} />
          <span className="text-xs text-muted-foreground">Dirty field root와 맨 위 BeaconState root를 갱신하는 코드</span>
        </div>
      </section>

      <section id="state-fork" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Fork가 바뀌면 field만 덧붙이는 것으로 끝나지 않는다</h2>
        <ShortExplainer spec={BS_FORK} />
        <p>
          Prysm의 Altair upgrade는 이전 상태의 공통 field를 새 schema로 옮기고, participation 배열과 inactivity score를 validator 수에 맞춰 준비한다. 그다음 과거 attestation을 participation bit로 번역하고, helper로 계산한 sync committee를 현재와 다음 field에 넣는다.
        </p>
        <p>
          그래서 root는 byte만으로 정해지는 식별자가 아니다. 어느 network·fork schema·preset으로 그 byte를 읽었는지도 함께 고정해야 한다.
        </p>
        <p>
          모르는 미래 fork를 지금 아는 최신 schema로 억지로 decode하면 다른 object가 정상 상태처럼 만들어질 수 있으므로 거부해야 한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="Phase0에서 Altair로 BeaconState schema를 바꾸는 과정">
          {[
            ["1 · 보존", "기존 공통 field", "slot·roots·validators·balances·checkpoints"],
            ["2 · 변환", "기존 기록에서 만들기", "pending attestation → participation bits"],
            ["3 · 계산", "새 프로토콜 field", "current·next sync committee"],
          ].map(([step, value, detail]) => (
            <div key={step} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{step}</span>
              <strong className="mt-1 block break-keep text-xs">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("altair-upgrade", codeRefs["altair-upgrade"])} />
          <span className="text-xs text-muted-foreground">공통 field를 옮기고 Altair의 새 값을 계산하는 코드</span>
        </div>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">값, dirty 기록, cache 중 하나라도 어긋나면 실패해야 한다</h2>
        <ShortExplainer spec={BS_FAIL} />
        <p>
          가장 위험한 실패는 프로세스가 바로 멈추는 경우가 아니다. B의 내부 값은 바뀌었는데 dirty index가 빠져, 예전 root를 정상 값처럼 돌려주는 경우다.
        </p>
        <p>
          증분 계산 경로에서 오류가 나도 새 trie view를 써야 한다는 source의 약속을 지켜야 한다. 오류를 무시하고 이전 cache를 돌려줘서는 안 된다.
        </p>
        <p>
          어느 release를 배포할지, root가 같은지를 어떤 작업량으로 잴지, 어긋난 뒤 어떻게 되돌릴지는 개념이 아니라 운영 환경에서 내릴 판단이다. 여기서는 그 판단의 입력이 되는 불변 조건까지만 확정한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["값 분리", "A와 B의 값", "B에 써도 A는 그대로"],
            ["변경 기록", "field·element 좌표", "모든 setter가 dirty 기록"],
            ["Merkle cache", "field·state path", "같은 schema·generation만 재사용"],
            ["상태의 정체", "fork·network·root", "schema를 모르면 거부"],
          ].map(([guard, state, invariant]) => (
            <div key={guard} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{guard}</span>
              <strong className="mt-1 block break-keep text-xs">{state}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{invariant}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인한 spec과 release의 범위</h2>
        <ShortExplainer spec={BS_SRC} />
        <CitationBlock citeKey={1} source="Ethereum consensus-specs v1.6.1 @ 5fa6edcc" href="https://github.com/ethereum/consensus-specs/tree/5fa6edcca8ab4cf548653e6680b17b9d3e04d225">
          <p><Label>O</Label>Fork별 BeaconState container, SSZ hash-tree-root, state transition·upgrade 규칙을 확인했다.</p>
          <p><strong>범위:</strong> 프로토콜 값과 root의 기준 문서다. Prysm의 multi-value slice·FieldTrie 자료구조와 성능은 규정하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={2} type="code" source="OffchainLabs Prysm v7.3.1 @ 96d418cd" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/state">
          <p><Label>O</Label><code>Copy</code>, <code>UpdateBalancesAtIndex</code>, dirty field·index, FieldTrie와 <code>HashTreeRoot</code>가 실제로 불리는 자리를 확인했다.</p>
          <p><strong>범위:</strong> 이 release의 native state 구현이다. 과거 Prysm 버전의 field 전체 COW 설명이나 미래의 progressive SSZ 경로를 지금의 모든 fork로 넓혀 말하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={3} type="code" source="Prysm v7.3.1 state tests @ 96d418cd" href="https://github.com/OffchainLabs/prysm/blob/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/state/state-native/state_test.go">
          <p><Label>O</Label>Balance를 고치고 덧붙인 뒤 증분 계산한 Balances root와 list 전체 root가 같아야 한다는 test, 그리고 사본을 고쳐도 원본 root가 남는 progressive-state test를 확인했다.</p>
          <p><strong>범위:</strong> 저장소의 test가 명시한 불변 조건이다. 이 test 묶음의 처리 시간·메모리와 운영 환경의 장애율은 이 글에서 재지 않았다.</p>
        </CitationBlock>
        <p><Label>A</Label>32 ETH→31 ETH 사례는 실제 호출 순서를 한 번에 보려고 만든 설명용 입력이다. Mainnet의 state byte와 root를 재현했다고 주장하지 않는다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={BS_CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>Copy 직후 A와 B가 같은 balances container를 가리켜도 서로 독립한 state 값인 이유는 무엇일까? <strong>(답: state ID가 다르면 index마다 읽을 값이 구분되고, 변경 기록과 trie view도 state별로 관리하기 때문이다.)</strong></li>
          <li>Validator index 5는 왜 chunk index 1이 될까? <strong>(답: uint64 네 개가 32-byte chunk 하나에 들어가므로 floor(5/4)=1이다.)</strong></li>
          <li>Dirty field와 dirty index를 둘 다 적는 이유는 무엇일까? <strong>(답: 맨 위에서 어느 field leaf를 바꿀지와, 그 field 안에서 어느 element·chunk path를 바꿀지를 각각 알아야 하기 때문이다.)</strong></li>
          <li>Cache에 둔 root가 빨리 나왔다는 사실만으로 맞다고 할 수 없는 이유는 무엇일까? <strong>(답: 값 분리·dirty 기록·schema generation이 맞아야 하고, SSZ 전체를 계산한 root와 같은지가 정확성 기준이기 때문이다.)</strong></li>
          <li>Altair upgrade를 새 field에 0을 넣는 일로만 설명할 수 없는 이유는 무엇일까? <strong>(답: 과거 attestation을 participation으로 번역하고 sync committee를 계산하는 규칙이 따로 있기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmBeaconStateMapReturn />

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
