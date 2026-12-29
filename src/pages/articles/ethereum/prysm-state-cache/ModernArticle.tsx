import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmStateCacheLocator, { PrysmStateCacheMapReturn } from "./PrysmStateCacheLocator";
import PrysmStateCacheFlowViz from "./viz/PrysmStateCacheFlowViz";
import ReplaySlotTimelineViz from "./viz/ReplaySlotTimelineViz";
import StateOwnershipViz from "./viz/StateOwnershipViz";
import {
  PSC_ANCESTOR,
  PSC_CASE,
  PSC_CHECK,
  PSC_FAIL,
  PSC_LOOKUP,
  PSC_ORDER,
  PSC_PROOF,
  PSC_SAVE,
  PSC_SUMMARY,
  PSC_TRUST,
} from "./viz/sectionHeads.shorts";

const fixture = [
  ["요청", "block root 0x105…", "slot 105 block의 post-state"],
  ["중간 block", "slot 102 · root 0x102…", "parent는 0x100…"],
  ["시작 state", "slot 100 · root 0x100…", "DB에 full state가 있음"],
  ["비어 있는 slot", "101 · 103 · 104", "block 없이 slot transition만 실행"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">없는 state를 어디서부터 다시 만드는가</h2>
        </div>
        <PrysmStateCacheFlowViz />
        <p className="max-w-3xl break-keep text-base leading-7 text-muted-foreground">
            요청한 block root(block을 가리키는 해시)의 post-state(그 block까지 적용한 상태)가 cache와 DB에 없다. Prysm은 어느 state에서 출발해 어떤 block을 어떤 순서로 replay(다시 적용)할까? 돌려받은 state는 caller(요청한 쪽)가 바꿔도 될까?
          </p>
        <p className="text-lg leading-8">
          Prysm v7.3.1은 <strong>block root로 cache와 DB를 먼저 뒤지고, 없으면 같은 branch(부모가 이어지는 block 갈래)의 가장 가까운 저장 state에서 빈 slot과 저장 block을 다시 적용</strong>한다. 일반 cache hit는 <code>Copy()</code>한 사본을 주지만 NoCopy 경로는 공유 object를 읽기 전용으로 빌려준다.
        </p>
        <p>
          앞 글에서는 <Link to="/cs/blockchain/prysm-beacon-db#separate-transactions">full state와 block이 서로 다른 transaction(DB에 한 번에 쓰는 묶음)에 저장될 수 있다</Link>는 점을 확인했다. 여기서는 full state가 없는 root를 다시 계산하는 경로만 다룬다.
        </p>
        <p>
          어떤 branch를 canonical head(node가 현재 기준으로 삼는 끝 block)로 고를지는 <Link to="/cs/blockchain/prysm-forkchoice#overview">fork-choice</Link>의 일이고, 저장 기간과 운영 정책은 별도 실무 글에서 정한다.
        </p>
        <ContentBoundary article="prysm-state-cache" />
        <PrysmStateCacheLocator />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">입력</h2>
        <ShortExplainer spec={PSC_CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Slot 100 state에서 slot 105 state를 재구성하는 설명용 입력">
          {fixture.map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          Slot 번호와 줄여 쓴 root는 요청 하나를 끝까지 따라가려고 정한 설명용 값이다. <code>StateByRoot</code>에 넣는 값은 state root가 아니라 <strong>block root</strong>이고, 돌아오는 것은 그 block까지 적용한 BeaconState다. 같은 slot이라도 다른 branch의 block은 block root가 다르므로 따로 조회한다.
        </p>
      </section>

      <section id="lookup" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조회 순서</h2>
        <ShortExplainer spec={PSC_LOOKUP} />
        <p>
          <code>loadStateByRoot</code>가 가장 먼저 보는 곳은 항목을 최대 32개 담는 hot LRU(오래 안 쓴 것부터 버리는 cache)다. 그다음이 epoch(slot 묶음) 시작 state를 최대 8개 보관하는 FIFO(먼저 넣은 것부터 내보내는 cache)다.
        </p>
        <p>
          두 cache에서 모두 miss(찾지 못함)면 DB의 full state를 확인하고, 거기에도 없을 때만 summary를 거쳐 replay로 넘어간다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="StateByRoot lookup ladder">
          {[
            ["1", "Hot LRU", "root 0x105… · miss"],
            ["2", "Epoch FIFO", "root 0x105… · miss"],
            ["3", "BeaconDB state", "root 0x105… · miss"],
            ["4", "Replay", "summary + ancestor + blocks"],
          ].map(([order, name, result]) => (
            <div key={order} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{order}</span>
              <strong className="mt-2 block text-sm">{name}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{result}</p>
            </div>
          ))}
        </div>
        <p>
          Cache miss가 그 state가 잘못됐다는 판정은 아니다. 더 비싼 저장소나 재구성 경로를 써야 한다는 뜻일 뿐이며, cache는 finality(확정)나 canonical branch를 정하지도 않는다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Lookup ladder" onClick={() => sidebar.open("lookup-ladder", codeRefs["lookup-ladder"])} />
          <CodeViewButton label="DB or replay" onClick={() => sidebar.open("db-or-replay", codeRefs["db-or-replay"])} />
        </div>
      </section>

      <section id="copy-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">누가 state를 소유하는가</h2>
        <StateOwnershipViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="State 반환 경로별 소유권">
          {[
            ["StateByRoot", "Cache hit는 Copy", "caller가 받는 바꿀 수 있는 state를 cache와 분리"],
            ["StateByRootNoCopy", "ReadOnly shared object", "복사 비용은 피하지만 바꾸면 안 됨"],
            ["DB · replay", "Caller-owned result", "cache에서 꺼낸 공유 object가 아님"],
          ].map(([api, value, detail]) => (
            <div key={api} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{api}</span>
              <strong className="mt-2 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          Hot cache의 일반 <code>get</code>과 epoch-boundary cache의 일반 조회는 둘 다 <code>Copy()</code>를 호출한다. NoCopy API는 cache에 있는 바로 그 object를 <code>ReadOnlyBeaconState</code>로 돌려준다.
        </p>
        <p>
          Lock은 찾는 동안 map을 지킬 뿐이라서, 돌려받은 뒤에 원본 state를 함부로 바꾸는 행위까지 안전하게 만들어 주지는 않는다.
        </p>
        <p>
          초기 동기화용 <code>StateByRootInitialSync</code>는 별도의 예외다. 선형 block batch(갈라짐 없이 한 줄로 이어진 묶음)를 전제로, cache에 있던 pre-state(block 적용 전 상태)를 복사 없이 바꿀 수 있다.
        </p>
        <p>
          함수는 parent root(부모 block의 root) 항목을 나중에 hot cache에서 지운다. Source에는 block tree(갈래가 생길 수 있는 구조)를 다루는 일반 경로에서는 쓰지 말라는 경고도 적혀 있다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Hot cache" onClick={() => sidebar.open("hot-copy-boundary", codeRefs["hot-copy-boundary"])} />
          <CodeViewButton label="Epoch cache" onClick={() => sidebar.open("epoch-cache", codeRefs["epoch-cache"])} />
        </div>
      </section>

      <section id="summary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Summary는 경로가 아니다</h2>
        <ShortExplainer spec={PSC_SUMMARY} />
        <p>
          StateSummary가 anchor(출발점으로 삼을 state)와 replay 경로까지 저장한다고 여기면 실제 구현을 잘못 읽게 된다. v7.3.1의 summary가 이 경로에 주는 값은 목표 block의 <code>Slot</code>과 <code>Root</code>다. Summary가 없으면 저장된 block을 읽어 두 field를 다시 만든 뒤 DB에 저장한다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr] sm:items-stretch" aria-label="StateSummary와 latestAncestor 역할 분리">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">SUMMARY</span><strong className="mt-2 block text-sm">목표 slot 105</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">목표 block root 0x105…</p></div>
          <div className="hidden items-center bg-background px-3 text-primary sm:flex" aria-hidden>≠</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">ANCESTOR SEARCH</span><strong className="mt-2 block text-sm">시작 state 100</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Parent root를 따라 cache·DB를 뒤져 따로 찾음</p></div>
        </div>
        <p>
          그러므로 “summary가 slot 100 anchor를 가리킨다”거나 “summary에 block 102·105 경로가 들어 있다”는 설명은 이 release의 구현과 맞지 않는다. 목표 정보를 읽는 일, ancestor(조상 block 쪽의 state) 탐색, ancestry query(조상 block을 모으는 조회)는 서로 다른 일이다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Summary와 ancestor" onClick={() => sidebar.open("summary-and-ancestor", codeRefs["summary-and-ancestor"])} />
        </div>
      </section>

      <section id="ancestor" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">같은 branch의 시작 state</h2>
        <ShortExplainer spec={PSC_ANCESTOR} />
        <p>
          <code>latestAncestor</code>는 목표 block 105를 읽고 parent root 0x102…부터 확인한다. Hot cache, finalized-state cache, epoch-boundary cache, DB 어디에도 state 102가 없으면 block 102를 읽어 그 parent root 0x100…으로 옮겨 간다. DB가 state 100을 돌려주면 탐색이 끝난다.
        </p>
        <div className="not-prose grid grid-cols-5 gap-px bg-border p-px" aria-label="Parent root를 따라가는 ancestor 탐색">
          <div className="min-w-0 bg-background p-3 text-center"><span className="text-[8px] text-muted-foreground">TARGET</span><strong className="mt-1 block text-xs">block 105</strong></div>
          <div className="flex items-center justify-center bg-background text-primary" aria-hidden>←</div>
          <div className="min-w-0 bg-background p-3 text-center"><span className="text-[8px] text-muted-foreground">PARENT</span><strong className="mt-1 block text-xs">block 102</strong></div>
          <div className="flex items-center justify-center bg-background text-primary" aria-hidden>←</div>
          <div className="min-w-0 bg-background p-3 text-center ring-2 ring-inset ring-primary"><span className="text-[8px] text-primary">STATE HIT</span><strong className="mt-1 block text-xs">state 100</strong></div>
        </div>
        <p>
          Checkpoint sync(신뢰하는 중간 지점에서 시작하는 동기화)를 하면 과거 block이 비어 있는 구간이 생길 수 있다. 필요한 parent slot이 제공 범위를 벗어나면 <code>ErrNoDataForSlot</code>로 멈추며, 상관없는 branch의 같은 slot block을 대신 쓰는 fallback은 없다.
        </p>
      </section>

      <section id="ancestry-order" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Block 순서</h2>
        <ShortExplainer spec={PSC_ORDER} />
        <p>
          <code>loadBlocks</code>는 시작 slot 101, 목표 slot 105, descendant(자손 쪽 끝 block) root 0x105…로 <code>AncestryQuery</code>를 만든다. BeaconDB는 descendant에서 parent 쪽으로 block 105와 102를 모은 다음 두 배열을 <code>slices.Reverse</code>한다. 그래서 replay가 받는 순서는 <strong>block 102 → block 105</strong>다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2" aria-label="Ancestry 수집 순서와 replay 반환 순서">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">DB에서 수집</span><strong className="mt-2 block text-sm">105 → 102</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Descendant에서 parent로 거슬러 간다.</p></div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">Replay에 반환</span><strong className="mt-2 block text-sm">102 → 105</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">배열을 뒤집으면 프로토콜의 시간 순서가 된다.</p></div>
        </div>
        <p>
          그런데 source끼리 어긋나는 곳이 하나 있다. <code>replay.go</code>의 <code>loadBlocks</code> 주석은 “slot-descending order”(slot 내림차순)라고 적었지만, 실제 <code>blocksAncestryQuery</code>는 반환 직전에 배열을 뒤집는다. 이 글의 설명은 주석이 아니라 호출되는 구현을 따른다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Ancestry ordering" onClick={() => sidebar.open("ancestry-order", codeRefs["ancestry-order"])} />
        </div>
      </section>

      <section id="replay" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Replay</h2>
        <ReplaySlotTimelineViz />
        <p>
          Replay가 하는 일은 block을 잇달아 적용하는 것만이 아니다. 먼저 <code>ReplayProcessSlots</code>가 state 100을 block 102의 slot까지 올린 뒤 block 102를 적용한다. 이어 state 102를 slot 105까지 올리고 block 105를 적용하는데, 빈 slot 101·103·104도 per-slot transition(slot 한 칸 처리)에 들어간다.
        </p>
        <ExplainedFormula
          question="이 설명용 경로에서 slot transition과 block transition은 각각 몇 번일까?"
          idea="저장 state의 slot 100에서 첫 block 102까지 slot을 두 번 올리고, 목표 block 105까지 세 번 더 올린다. 실제로 적용하는 block은 102와 105 두 개다."
          formula={String.raw`N_{slot}=(102-100)+(105-102)=5,\qquad N_{block}=2`}
          annotatedFormula={String.raw`N_{slot}=\underbrace{2}_{100\rightarrow102}+\underbrace{3}_{102\rightarrow105}=5,\quad N_{block}=\underbrace{1}_{B_{102}}+\underbrace{1}_{B_{105}}=2`}
          operations={[
            { expression: String.raw`102-100=2`, annotation: ["State 100에서 block 102 직전까지", "slot 처리 두 번"] },
            { expression: String.raw`105-102=3`, annotation: ["Block 102 post-state에서 block 105 직전까지", "slot 처리 세 번"] },
            { expression: String.raw`1+1=2`, annotation: ["저장 block 102 적용", "저장 block 105 적용"] },
          ]}
          terms={[
            { symbol: "N_{slot}", name: "Per-slot transition 수", description: "빈 slot과 block이 있는 slot을 모두 쳐서 state.slot을 목표까지 올리는 반복 횟수" },
            { symbol: "N_{block}", name: "Block transition 수", description: "같은 ancestry(조상 관계)에 실제로 저장된 block을 적용한 횟수" },
          ]}
          assumptions={[
            "State 100은 block 100까지 적용한 post-state다.",
            "같은 branch에는 slot 102와 105에만 block이 있다.",
            "이 식은 작업 횟수이며 실제 지연 시간이나 I/O 성능 측정값이 아니다.",
          ]}
          interpretation="Anchor가 더 과거에 있으면 per-slot과 block transition 수가 늘 수 있다. 다만 실제 비용은 state 크기, epoch transition, DB I/O, copy 비용까지 함께 재야 알 수 있다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Replay loop" onClick={() => sidebar.open("replay", codeRefs["replay"])} />
        </div>
      </section>

      <section id="save" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">다음 조회를 위한 저장</h2>
        <ShortExplainer spec={PSC_SAVE} />
        <p>
          새 post-state를 <code>SaveState</code>에 넘길 때 epoch 시작 slot이면 복사한 state를 epoch-boundary FIFO에 먼저 넣는다. 그다음 DB에 <code>{`{Slot, Root}`}</code> summary를 저장하고, 성공해야 hot LRU에 state를 넣는다. 이때 hot cache의 <code>put</code>에는 <code>Copy()</code> 호출이 없다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="SaveState의 기본 cache와 summary 갱신 순서">
          <div className="min-w-0 bg-background p-4"><span className="font-mono text-[9px] font-black text-primary">1 · 조건부</span><strong className="mt-2 block text-sm">Epoch FIFO put</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Epoch 시작 state만 Copy해 저장한다.</p></div>
          <div className="min-w-0 bg-background p-4"><span className="font-mono text-[9px] font-black text-primary">2 · 지속</span><strong className="mt-2 block text-sm">StateSummary save</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Slot과 block root를 DB에 쓴다.</p></div>
          <div className="min-w-0 bg-background p-4"><span className="font-mono text-[9px] font-black text-primary">3 · 메모리</span><strong className="mt-2 block text-sm">Hot LRU put</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">받은 state object를 그대로 넣는다.</p></div>
        </div>
        <p>
          Source 주석에는 hot cache에 “copied state”를 넣는다고 되어 있지만 실제 <code>put</code>에는 Copy가 없다. 일반 조회가 사본을 주는 것과 저장할 때 object를 누가 가지는지는 별개의 문제다.
        </p>
        <p>
          이 호출 순서로 보면 epoch 시작 slot에서 summary 저장이 실패할 때, 앞서 채운 epoch cache(process 메모리에만 있는 것)는 남을 수 있다. 실제로 값이 오염되거나 장애가 얼마나 자주 나는지는 측정하지 않았다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Save order" onClick={() => sidebar.open("save-boundary", codeRefs["save-boundary"])} />
        </div>
      </section>

      <section id="trust" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">검증을 반복하지 않는 이유</h2>
        <ShortExplainer spec={PSC_TRUST} />
        <p>
          <code>executeStateTransitionStateGen</code>은 block을 새로 받을 때 거치는 validator(검사 경로)와 같은 것이 아니다. Source에 따르면 이 함수는 DB에 이미 저장된 block과 state만 다루기 때문에 signature(서명) 검증과 SSZ(합의 data의 직렬화·해시 규칙) hashing 계산을 생략할 수 있다.
        </p>
        <p>
          실제로 <code>ProcessBlockForStateRoot</code>는 proposer(제안자), RANDAO(난수에 섞는 값), attestation(투표)의 signature를 검증하지 않는다. 계산한 post-state root를 block의 <code>state_root</code>와 비교하지도 않는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2" aria-label="새 block 검증과 저장 block replay의 책임 비교">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">새로 받은 block</span><strong className="mt-2 block text-sm">검증 뒤 저장</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Signature·state root·execution·availability 검사를 통과해야 한다.</p></div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">State generation replay</span><strong className="mt-2 block text-sm">검증된 저장물 재사용</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">Slot과 block transition을 다시 실행하되 일부 검증은 되풀이하지 않는다.</p></div>
        </div>
        <p>
          그래서 DB에 있는 block의 <code>state_root</code> field만 잘못 바뀌었다면, 이 replay 함수 하나로 그 불일치를 찾아낸다고 말할 수 없다. 검증하지 않은 network input을 이 경로에 넣으면 저장물을 믿는다는 전제가 깨진다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Replay trust boundary" onClick={() => sidebar.open("replay-trust", codeRefs["replay-trust"])} />
        </div>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">실패하면 어디서 멈추는가</h2>
        <ShortExplainer spec={PSC_FAIL} />
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">상황</th><th className="p-3">확인되는 동작</th><th className="p-3">확정할 수 없는 것</th></tr></thead>
            <tbody>
              {[
                ["Target summary 없음", "저장 block에서 Slot·Root를 복구해 저장을 시도", "Block도 없는데 임의의 경로를 만듦"],
                ["Parent block 없음", "Ancestor 탐색이 오류로 중단", "같은 slot의 다른 branch를 사용"],
                ["Checkpoint-sync coverage 밖", "ErrNoDataForSlot 반환", "빠진 구간을 자동으로 내려받음"],
                ["Slot 또는 block transition 실패", "replayBlocks가 nil·error 반환", "완성되지 않은 state를 반환"],
                ["Context 취소", "Ancestor/replay 경로가 취소 오류로 종료", "뒤 과정까지 계속 실행"],
                ["Stored block state_root 불일치", "ProcessBlockForStateRoot는 비교하지 않음", "Replay 자체가 손상을 판정해 준다는 주장"],
                ["Summary save 실패", "Hot LRU put 전에 반환", "Epoch 시작 cache까지 반드시 되돌려짐"],
              ].map(([situation, behavior, unknown]) => <tr key={situation} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{situation}</td><td className="p-3">{behavior}</td><td className="p-3 text-muted-foreground">{unknown}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거</h2>
        <ShortExplainer spec={PSC_PROOF} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <a id="paper-prysm-stategen-source" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/state/stategen" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · Implementation</span>
            <strong className="mt-2 block break-keep text-sm leading-6">OffchainLabs Prysm v7.3.1 · 96d418cd</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">Cache 크기와 copy 방식, 조회 순서, StateSummary, latestAncestor, ancestry query, replay와 SaveState 순서를 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 이 release의 source가 보이는 동작이다. 계속 바뀌는 develop branch나 다른 consensus client까지 넓혀 말하지 않는다.</p>
          </a>
          <a id="paper-consensus-state-transition" href="https://github.com/ethereum/consensus-specs/tree/aa16bb4c156184e9548a997d53efaf2a228a6304/specs" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · Protocol</span>
            <strong className="mt-2 block break-keep text-sm leading-6">Ethereum consensus-specs · aa16bb4c</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">Per-slot, epoch-boundary, block transition의 프로토콜 순서와 일반 검증 범위를 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 프로토콜 상태 전환의 정본이다. Prysm의 cache 크기, DB schema, copy 정책은 정하지 않는다.</p>
          </a>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={PSC_CHECK} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li><code>StateByRoot</code>의 root는 무엇을 가리킬까? <strong>(답: 목표 post-state에 대응하는 block root다. State root도, slot 하나도 아니다.)</strong></li>
          <li>StateSummary만으로는 replay를 시작할 state를 알 수 없는 이유는 무엇일까? <strong>(답: Summary에는 목표의 Slot과 Root만 있고, 시작 state는 parent root를 따라 cache·DB를 검사해 따로 찾기 때문이다.)</strong></li>
          <li>DB가 descendant에서 parent 쪽으로 block을 모으는데도 replay가 시간 순서로 실행되는 까닭은? <strong>(답: blocksAncestryQuery가 반환 직전에 block·root 배열을 뒤집기 때문이다.)</strong></li>
          <li>일반 cache hit와 NoCopy hit는 무엇이 다를까? <strong>(답: 일반 get은 Copy한 사본을 주지만, NoCopy는 cache에 있는 같은 object를 read-only interface로 나눠 쓴다.)</strong></li>
          <li>State generation replay를 새 block의 validator로 쓸 수 없는 이유는 무엇일까? <strong>(답: 이미 검증·저장된 block을 전제로 signature 검증과 최종 state root 비교를 건너뛰기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmStateCacheMapReturn />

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
