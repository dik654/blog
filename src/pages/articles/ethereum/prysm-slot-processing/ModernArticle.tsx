import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmSlotProcessingLocator, { PrysmSlotProcessingMapReturn } from "./PrysmSlotProcessingLocator";
import PrysmSlotProcessingFlowViz from "./viz/PrysmSlotProcessingFlowViz";
import HeaderBackfillViz from "./viz/HeaderBackfillViz";
import StepCountViz from "./viz/StepCountViz";
import SkipSlotCacheViz from "./viz/SkipSlotCacheViz";
import { PSL_CASE, PSL_CHECK, PSL_EDGE, PSL_LOOP, PSL_PROOF, PSL_STOP } from "./viz/sectionHeads.shorts";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">
            Slot 30의 상태는 block이 없는 slot 31·32를 지나 어떻게 block 33 직전 상태가 될까?
          </h2>
        </div>
        <PrysmSlotProcessingFlowViz />
        <p className="text-lg leading-8">
          <Label>A</Label>Slot은 block 번호가 아니라 합의 상태(state)가 따라가는 프로토콜 시계의 한 칸이다. Block이 오지 않은 slot에서도 최근 root(값 전체를 요약한 해시)와 epoch(slot 묶음) 경계에 들어갈 값이 바뀐다. 그래서 Prysm은 숫자만 목표 slot으로 건너뛰지 않고, 한 칸마다 <code>ProcessSlot → ProcessEpoch 조건 확인 → SetSlot → UpgradeState</code>를 되풀이한다.
        </p>
        <p>
          Slot 30에서 만들어진 상태가 block 33을 받았다고 가정해 보자. Slot 31과 32에는 block이 없지만 slot 30·31·32의 per-slot transition(slot 한 칸 처리)은 세 번 모두 실행된다. 중간에 slot 31에서 다음 칸 32가 epoch 시작인지 확인해 epoch transition을 한 번 거치고 나서야 state.slot이 33이 된다.
        </p>
        <p>
          <Link to="/cs/blockchain/prysm-beacon-state#state-root">BeaconState 글</Link>은 값에서 state root를 만드는 과정을 맡고, 여기서는 그 상태를 시간 순서대로 전진시키는 일만 다룬다. 목표에 닿은 뒤 block 33의 작업(operations)을 적용하는 과정은 <Link to="/cs/blockchain/prysm-block-processing#overview">block processing 글</Link>에서 이어진다.
        </p>
        <ContentBoundary article="prysm-slot-processing" />
        <PrysmSlotProcessingLocator />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">입력</h2>
        <ShortExplainer spec={PSL_CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="Slot 30에서 33까지 전진하는 사례의 입력">
          {[
            ["현재 state", "state.slot = 30", "block 30을 적용한 뒤의 상태"],
            ["Target", "block.slot = 33", "block 작업을 적용하기 전에 닿을 slot"],
            ["빈 slot", "31 · 32", "block은 없지만 처리는 실행"],
            ["Preset", "E = 32 · H = 8,192", "epoch 길이와 최근 root 보관 칸 수"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          30·33과 root 기호는 순서를 따라가려고 고른 설명용 입력이다. 끝까지 지켜야 할 조건은 <strong>현재 slot의 root 기록이 먼저이고, 다음 slot이 epoch 시작이면 slot을 올리기 전에 epoch를 처리하며, fork upgrade는 올라간 slot을 기준으로 실행한다</strong>는 것이다.
        </p>
      </section>

      <section id="ordered-replay" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">ProcessSlots</h2>
        <ShortExplainer spec={PSL_LOOP} />
        <p>
          Prysm v7.3.1의 <code>ProcessSlotsCore</code>는 목표에 닿을 때까지 아래 순서를 반복한다. <code>ProcessEpoch</code>는 매번 호출되지만, 경계가 아닌 slot에서는 내부의 <code>CanProcessEpoch</code> 검사에 걸려 아무 일도 하지 않는다.
        </p>
        <pre className="not-prose overflow-x-auto border border-border bg-muted/20 p-4 text-[12px] font-normal leading-6"><code>{`for state.slot < target {
  // 현재 slot의 state root와 latest block root를 history에 기록합니다.
  state = ProcessSlot(state)

  // 다음 slot이 epoch 시작이면 지난 epoch의 fork별 처리를 실행합니다.
  state = ProcessEpoch(state)

  // Protocol clock을 한 칸 전진시킵니다.
  state.slot = state.slot + 1

  // 새 slot에서 활성화되는 fork schema가 있으면 state를 변환합니다.
  state = UpgradeState(state)
}`}</code></pre>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("process-slots-core", codeRefs["process-slots-core"])} />
          <span className="text-xs text-muted-foreground">Prysm v7.3.1의 실제 반복문과 fork upgrade 순서</span>
        </div>
        <p>
          첫 반복에서는 slot 30의 root를 기록하고 31로 올라간다. 두 번째 반복에서는 slot 31의 root를 기록한 다음, slot 32가 epoch 1의 시작이라서 epoch transition까지 실행하고 32가 된다. 마지막 반복이 slot 32의 root를 적고 33으로 올리면 비로소 block 33을 적용할 pre-state(적용 직전 상태)가 갖춰진다.
        </p>
        <p>
          엄격한(strict) <code>ProcessSlots</code>는 현재와 같거나 더 작은 목표를 오류로 거부한다. 반면 <code>ProcessSlotsIfPossible</code>과 <code>ProcessSlotsIfNeeded</code> 같은 감싸는 함수(wrapper)는 호출 목적에 따라 바뀌지 않은 상태를 돌려줄 수 있다. 따라서 “Prysm이 과거 slot을 처리한다”로 읽지 말고 <strong>어느 API를 호출했는지</strong>까지 함께 봐야 한다.
        </p>
      </section>

      <section id="process-slot" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">ProcessSlot</h2>
        <HeaderBackfillViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr]" aria-label="현재 state root에서 historical roots까지의 순서">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">STATE</span><strong className="mt-1 block text-xs">HashTreeRoot</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">현재 slot 상태의 root 계산</p></div>
          <div className="flex items-center justify-center bg-background px-2 text-muted-foreground" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">HEADER</span><strong className="mt-1 block text-xs">Zero일 때만 backfill(뒤늦게 채우기)</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">서로를 담는 순환을 다음 slot에서 마무리</p></div>
          <div className="flex items-center justify-center bg-background px-2 text-muted-foreground" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">HISTORY</span><strong className="mt-1 block text-xs">State root · Block root</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">같은 번호 칸(ring index)에 기록</p></div>
        </div>
        <p>
          처음 할 일은 현재 상태의 root를 계산해 <code>state_roots[index]</code>에 쓰는 것이다. 가장 최근 block header(latest block header)의 <code>state_root</code>가 zero이면 방금 구한 root로 채우고 header root를 계산해 <code>block_roots[index]</code>에 적는다. 채우기와 해시의 순서를 바꾸면 다른 block root가 나온다.
        </p>
        <ExplainedFormula
          question="현재 slot의 state root와 block root는 과거 기록 배열의 어느 칸에 적을까?"
          idea="최근 H개 slot의 root를 길이가 고정된 배열에 보관하므로, 현재 slot s를 H로 나눈 나머지가 칸 번호가 된다."
          formula={String.raw`i=s\bmod H`}
          annotatedFormula={String.raw`\underbrace{i}_{\text{기록할 칸}}=\underbrace{s}_{\text{현재 slot}}\bmod\underbrace{H}_{\text{history 길이}}`}
          operations={[
            { expression: String.raw`30\bmod8192=30`, annotation: ["slot 30의 state·block root를 index 30에 기록", "slot 8,222가 오면 같은 index를 덮음"] },
          ]}
          terms={[
            { symbol: "s", name: "Current slot", description: "지금 ProcessSlot이 처리하는 state.slot이다." },
            { symbol: "H", name: "Historical-root window", description: "Preset의 SLOTS_PER_HISTORICAL_ROOT 값이다." },
            { symbol: "i", name: "Ring index", description: "state_roots와 block_roots에 함께 쓰는 위치다." },
          ]}
          assumptions={["Mainnet preset의 H=8,192를 예로 쓴다.", "Index는 0부터 시작한다.", "같은 index라고 같은 slot 세대(generation)를 뜻하지는 않는다."]}
          interpretation="Slot 30은 index 30에 적힌다. H slot이 지나면 같은 칸을 덮어쓰므로, 돌아가며 쓰는 이 배열(ring vector)은 최근 값을 조회하는 창일 뿐 영구 보관소가 아니다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("process-slot", codeRefs["process-slot"])} />
          <span className="text-xs text-muted-foreground">State root, 빈 header 채우기, block root의 실제 순서</span>
        </div>
        <p>
          Gloas(포크 이름)가 켜진 상태에서는 같은 함수가 다음 slot의 execution-payload availability(실행 내용이 도착했는지 나타내는 표시)도 false로 초기화한다. v7.3.1이 포크별로 더한 동작이며, 모든 네트워크가 지금 이 분기를 실행한다고 일반화하면 안 된다.
        </p>
      </section>

      <section id="boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">에폭과 포크 경계</h2>
        <ShortExplainer spec={PSL_EDGE} />
        <p>
          Slot 31에서는 <code>(31 + 1) mod 32 = 0</code>이라서 slot 32로 올리기 전에 epoch 처리가 실행된다. 새 epoch의 첫 상태를 만들기 전에 직전 epoch에 쌓인 정보를 정산한다는 뜻이다. 잔액(balances)·참여 기록(participation)·checkpoint 가운데 무엇이 바뀌는지는 <Link to="/cs/blockchain/prysm-epoch-processing#overview">epoch processing 글</Link>이 맡는다.
        </p>
        <p>
          정산이 끝나면 <code>SetSlot(32)</code>을 실행하고, 이어서 <code>UpgradeState</code>가 slot 32에서 켜지는 fork가 있는지 확인한다. 있을 때는 옛 형식(schema)에 필드를 덧붙이지 않고 fork별 upgrade 함수가 새 BeaconState 형식을 만든다. 형식의 차이는 <Link to="/cs/blockchain/prysm-beacon-state#state-fork">BeaconState의 fork schema</Link>에서 볼 수 있다.
        </p>
      </section>

      <section id="cost" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">몇 번 반복할까?</h2>
        <StepCountViz />
        <ExplainedFormula
          question="현재 slot c에서 목표 t까지 slot 처리와 epoch 처리는 몇 번씩 실행할까?"
          idea="현재 slot을 하나씩 처리하므로 slot 처리 횟수는 두 값의 차이와 같다. Epoch 처리 횟수는 c는 빼고 t는 넣은 구간 (c, t] 안의 epoch 시작점 개수다."
          formula={String.raw`N_s=t-c,\qquad N_e=\left\lfloor\frac{t}{E}\right\rfloor-\left\lfloor\frac{c}{E}\right\rfloor`}
          annotatedFormula={String.raw`\underbrace{N_s}_{\text{per-slot 횟수}}=\underbrace{t-c}_{\text{건너가는 clock 칸}},\qquad \underbrace{N_e}_{\text{epoch 처리 횟수}}=\underbrace{\left\lfloor\frac{t}{E}\right\rfloor-\left\lfloor\frac{c}{E}\right\rfloor}_{(c,t]\text{ 안 epoch 시작점}}`}
          operations={[
            { expression: String.raw`33-30=3`, annotation: ["slot 30·31·32에서 ProcessSlot 실행", "slot 33은 block 적용 전의 목표"] },
            { expression: String.raw`\lfloor33/32\rfloor-\lfloor30/32\rfloor=1`, annotation: ["구간 (30,33]의 epoch 시작점은 32 하나", "slot 31 처리 뒤 epoch transition 실행"] },
          ]}
          terms={[
            { symbol: "c", name: "Current slot", description: "입력 상태의 시작 slot이다." },
            { symbol: "t", name: "Target slot", description: "Block 처리 전에 닿을 slot이다." },
            { symbol: "E", name: "Slots per epoch", description: "네트워크 preset이 정한 epoch 길이다." },
            { symbol: "N_s,N_e", name: "Step counts", description: "Slot 처리와 epoch 경계 처리의 횟수다." },
          ]}
          assumptions={["t>c이다.", "Slot을 순서대로 빠짐없이 적용한다.", "Fork별 함수 비용과 cache 효과는 횟수 식에 넣지 않는다."]}
          interpretation="c=30, t=33, E=32이면 slot 처리는 3번, epoch 처리는 1번이다. 이 횟수만으로는 실행 시간을 알 수 없다."
        />
      </section>

      <section id="skip-slot-cache" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">SkipSlotCache</h2>
        <SkipSlotCacheViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="SkipSlotCache의 입력, 동작, 경계">
          {[
            ["Key", "hash(start slot || latest header root)", "같은 slot의 다른 fork를 구분"],
            ["Value", "BeaconState copy · LRU 8", "호출자가 cache 원본을 직접 바꾸지 않음"],
            ["Lifetime", "프로세스 메모리", "재시작 뒤 남는 protocol 장부가 아님"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{label}</span>
              <strong className="mt-1 block break-keep text-xs">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>
          빈 slot이 길게 이어진 구간을 같은 시작점에서 여러 번 계산할 때 Prysm은 중간 상태를 다시 쓴다. Cache key(저장 항목을 찾는 열쇠)는 시작 상태의 slot과 latest block header root를 섞어 만든다. 같은 slot이라도 fork(갈라진 체인)가 다르면 header root가 달라지므로 cache 항목이 섞이지 않아야 한다.
        </p>
        <p>
          같은 key를 이미 계산하고 있으면 다른 호출자(caller)는 끝나기를 기다린다. 실행 문맥(context)이 취소되면 목표 성공을 기록하지 않고, 그때까지 가장 멀리 간 상태를 메모리 cache에 복사해 둘 수 있다. 프로세스가 끝나면 사라지니 “재시작 가능한 receipt”나 영구히 남는 진행 기록으로 부르면 안 된다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("skip-slot-cache", codeRefs["skip-slot-cache"])} />
          <CodeViewButton onClick={() => sidebar.open("skip-slot-cache-test", codeRefs["skip-slot-cache-test"])} />
          <span className="text-xs text-muted-foreground">Cache 항목의 구분 기준과 서로 다른 fork를 섞지 않는지 보는 테스트</span>
        </div>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어디서 멈추는가</h2>
        <ShortExplainer spec={PSL_STOP} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["Target", "current ≥ target", "Strict ProcessSlots는 오류"],
            ["Root", "HashTreeRoot 실패", "해당 반복에서 중단"],
            ["Epoch·Fork", "transition 오류", "slot 33 도달로 치지 않음"],
            ["Cache", "miss·취소·재시작", "원래 순서를 다시 계산할 수 있어야 함"],
          ].map(([guard, state, result]) => (
            <div key={guard} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{guard}</span>
              <strong className="mt-1 block break-keep text-xs">{state}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{result}</p>
            </div>
          ))}
        </div>
        <p>
          Cache에서 찾았다는(hit) 사실은 프로토콜상 옳다는 근거가 아니다. Prysm의 테스트는 cache를 쓴 처리와 원래 처리의 상태가 같은지, 같은 slot에서 갈라진 두 fork를 동시에 처리해도 각자의 기대 root가 유지되는지 검사한다. 실패한 cache 항목을 성공한 목표 상태처럼 돌려줘서는 안 된다.
        </p>
        <p>
          어느 release를 배포할지, 빈 slot 구간이 얼마나 길 때 cache를 켤지, 결과 일치(parity)와 지연을 어떤 작업 부하에서 측정할지는 운영 환경에서 정할 일이다. 이 글은 그 결정에 필요한 프로토콜 순서와 cache의 한계까지만 확정한다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거</h2>
        <ShortExplainer spec={PSL_PROOF} />
        <CitationBlock citeKey={1} source="Ethereum consensus-specs v1.7.0-beta.4 @ aa16bb4c" href="https://github.com/ethereum/consensus-specs/tree/aa16bb4c156184e9548a997d53efaf2a228a6304">
          <p><Label>O</Label><code>process_slots</code>, <code>process_slot</code>, epoch 경계의 순서와 Gloas의 next payload availability 초기화를 확인했다.</p>
          <p><strong>범위:</strong> 프로토콜 순서의 기준 문서다. Prysm의 SkipSlotCache 자료구조와 성능은 규정하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={2} type="code" source="OffchainLabs Prysm v7.3.1 @ 96d418cd" href="https://github.com/OffchainLabs/prysm/blob/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/core/transition/transition.go">
          <p><Label>O</Label><code>ProcessSlot</code>, <code>ProcessSlots</code>, <code>ProcessSlotsCore</code>, fork별 <code>ProcessEpoch</code>와 <code>UpgradeState</code>가 실제로 호출되는 지점을 확인했다.</p>
          <p><strong>범위:</strong> 이 release 시점의 구현이다. 다른 Prysm release의 함수 배치와 동작까지 증명하지는 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={3} type="code" source="Prysm v7.3.1 SkipSlotCache source·tests @ 96d418cd" href="https://github.com/OffchainLabs/prysm/blob/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/core/transition/skip_slot_cache_test.go">
          <p><Label>O</Label>Cache가 프로세스 안의 LRU(가장 오래 안 쓴 항목부터 버리는 저장소)라는 점과 상태 복사본을 돌려주는 점을 확인했다. Cache를 쓴 결과가 같은지, 같은 slot의 서로 다른 fork가 섞이지 않는지 보는 테스트도 확인했다.</p>
          <p><strong>범위:</strong> 저장소 테스트가 명시한 조건이다. 실제 운영의 hit rate·지연·장애율은 측정하지 않았다.</p>
        </CitationBlock>
        <p><Label>A</Label>Slot 30→33 사례는 위 순서를 한 화면에서 세어 보려고 만든 설명용 입력이다. 실제 mainnet의 상태 바이트나 root를 재현한 측정 결과가 아니다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={PSL_CHECK} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>Slot 31과 32에 block이 없어도 ProcessSlot을 실행하는 이유는 무엇일까? <strong>(답: 최근 state·block root와 epoch·fork 경계는 block이 있든 없든 프로토콜 시계에 따라 바뀌기 때문이다.)</strong></li>
          <li>Slot 31의 epoch transition은 왜 SetSlot(32)보다 먼저 실행할까? <strong>(답: 다음 slot 32가 새 epoch의 시작이라서, 직전 epoch의 상태를 slot 31에서 정산한 뒤 시계를 32로 올리기 때문이다.)</strong></li>
          <li>Latest header의 state root를 채운(backfill) 뒤에 header root를 계산해야 하는 이유는 무엇일까? <strong>(답: 비워 둔 zero 자리를 직전 state root로 채운 완성 header가 block root의 입력이기 때문이다.)</strong></li>
          <li>SkipSlotCache를 재시작 가능한 장부라고 부를 수 없는 이유는 무엇일까? <strong>(답: 프로세스 메모리의 작은 LRU라서 종료하면 남지 않고, 프로토콜 상태의 원본도 아니기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmSlotProcessingMapReturn />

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
