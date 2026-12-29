import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERLAY, CODE, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import RethProviderReadViz from "./viz/RethProviderReadViz";
import ParentStateViz from "./viz/ParentStateViz";
import SnapshotOrderViz from "./viz/SnapshotOrderViz";
import LookupPathViz from "./viz/LookupPathViz";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">블록 1,000에서 잔액은 10일까, 7일까?</h2>
        <RethProviderReadViz />
        <p className="text-lg leading-8">블록 1,000을 실행한 뒤 계정 A의 잔액과 저장 칸 K의 값을 묻는다. 디스크에서 A의 잔액을 찾으면 10인데, 1,000까지 실행한 결과에는 7이라고 나온다. 어느 쪽을 써야 할까?</p>
        <p className="text-lg leading-8">블록 1,000의 해시는 <code>H1000</code>이라고 하자. 디스크에는 995까지 썼고 996부터 1,000까지는 메모리에 남아 있다. 이 글의 높이와 값은 모두 설명을 위한 예다.</p>
        <p><code>StateProvider</code>는 먼저 어느 블록을 실행한 뒤의 상태를 읽을지 정한다. 그 시점까지 실행하며 바뀐 값들을 모은 결과를 오버레이라고 한다. 여기에 한 시점의 디스크 자료를 보여 주는 읽기 전용 스냅숏을 함께 쓴다.</p>
        <p className="leading-7">계정과 저장 칸, 실행할 코드와 상태 증명을 모두 같은 블록을 기준으로 조회한다. 이 예에서는 H1000까지 바뀐 잔액 7이 답이다.</p>
        <StorageEngineLocator current="reth-provider" />
      </section>

      <section id="selector" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어느 블록을 실행한 뒤의 상태인지 먼저 정한다</h2>
        <ParentStateViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["latest", "기준 체인의 최신 상태", "메모리에 체인의 끝이 있으면 그 상태를 고른다. 없으면 데이터베이스에서 최신 상태를 찾는다."],
            ["historical", "지정한 블록의 과거 상태", "블록 번호로 요청하면 기준 체인에서 해당 해시를 찾는다. 디스크에 남은 과거 자료는 그 해시를 기준으로 읽는다."],
            ["pending", "기준 체인에서 한 블록 더 실행한 상태", "대기 중인 상태가 없으면 pending()은 latest로 돌아간다."],
          ].map(([title, role, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm text-primary">{title}</strong><p className="mt-2 text-xs font-bold">{role}</p><p className="mt-2 break-keep text-[11px] leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>상태는 선택한 블록을 실행한 뒤의 값이다. 블록 1,000 자체를 다시 실행하려면 그 부모인 999를 실행한 뒤의 상태로 시작한다. 1,000의 상태를 입력으로 주면 이미 같은 블록의 결과가 들어 있어 한 블록 늦게 출발한다.</p>
        <p>블록 번호와 해시도 구분한다. 기준 체인이 바뀌면 같은 번호 1,000이 다른 해시를 가리킬 수 있다. H1000을 명시한 요청은 그 해시의 상태를 찾아야 한다. 없는 경우에는 오류를 돌려준다.</p>
      </section>

      <section id="snapshot" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">메모리를 먼저 읽어야 빈 구간을 피할 수 있다</h2>
        <SnapshotOrderViz />
        <div className="not-prose grid gap-3 border-y border-border py-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="border border-primary p-4"><span className="text-[9px] font-bold text-muted-foreground">01 · 메모리</span><strong className="mt-2 block text-sm">head_state 고정</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">디스크로 옮기기 전 메모리에 남은 기준 체인 구간을 고정한다.</p></div>
          <span className="hidden font-black text-primary sm:block">→</span>
          <div className="border border-primary p-4"><span className="text-[9px] font-bold text-muted-foreground">02 · 디스크</span><strong className="mt-2 block text-sm">database_provider_ro()</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">그 뒤 읽기 전용 트랜잭션을 열어 디스크를 읽는다.</p></div>
        </div>
        <p>디스크를 먼저 읽어 995까지 고정한 직후에 996부터 998까지가 디스크로 옮겨졌다고 하자. 이제 메모리에는 999와 1,000만 남는다. 양쪽을 합쳐도 996부터 998까지 읽을 수 없다.</p>
        <p>Reth v2.8.1의 <code>ConsistentProvider::new</code>는 메모리의 끝을 먼저 고정한다. 그 뒤에 같은 이동이 일어나면 996부터 998까지 양쪽에 모두 있다. 겹친 부분은 메모리에서 읽으면 된다.</p>
        <p>이 순서로 읽어도 조회 도중에 안전하다고 판단한 블록(safe), 확정한 블록(finalized), 대기 중인 블록(pending)을 가리키는 표시는 바뀔 수 있다.</p>
      </section>

      <section id="overlay" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">계정 A와 저장 칸 K의 변경분부터 확인한다</h2>
        <ShortExplainer spec={OVERLAY} />
        <div className="not-prose border-y border-border py-4">
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="border border-primary p-3"><span className="text-[9px] text-muted-foreground">계정 A</span><strong className="mt-2 block text-sm">바뀐 잔액 7</strong><p className="mt-1 text-[10px] leading-4 text-muted-foreground">디스크의 10보다 우선</p></div>
            <div className="border border-border p-3"><span className="text-[9px] text-muted-foreground">저장 칸 K</span><strong className="mt-2 block text-sm">변경 내역 없음</strong><p className="mt-1 text-[10px] leading-4 text-muted-foreground">이력이나 상태 표에서 확인</p></div>
            <div className="border border-border p-3"><span className="text-[9px] text-muted-foreground">결과</span><strong className="mt-2 block text-sm">A = 7 · K = 5</strong><p className="mt-1 text-[10px] leading-4 text-muted-foreground">같은 H1000에서 찾은 값</p></div>
          </div>
        </div>
        <p><code>basic_account</code>는 먼저 오버레이에서 해당 계정의 기록을 본다. 삭제됐다는 기록이 있으면 계정이 없다는 뜻인 <code>None</code>이 최종 답이다. 디스크에 남은 예전 계정을 돌려주면 지운 계정을 되살리는 셈이다.</p>
        <p><code>storage</code>도 저장 칸의 값을 먼저 오버레이에서 찾는다. 값이 0이라고 해서 계정이 삭제됐다고 판단할 수 없다. 이더리움 가상 머신에서 저장 칸의 값이 0인 경우가 있기 때문이다.</p>
      </section>

      <section id="history" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기록이 없을 때 어디에서 찾아야 할까?</h2>
        <LookupPathViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["NotYetWritten", "그 시점에는 아직 기록이 없었다. 값이 없다고 답한다."],
            ["InChangeset", "조회 시점 뒤에 처음 바뀐 블록에서 변경 전 값을 찾는다."],
            ["InPlainState", "현재 상태 표를 읽는다. 설정에 따라 일반 키나 해시를 키로 쓴다. MaybeInPlainState인 경우에도 표를 확인한다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>오버레이에 해당 키의 기록이 없으면 필요한 이력을 확인하거나 현재 상태 표에서 읽는다. 이 예에서 K의 값은 5다. 이력에서 읽었는지 상태 표에서 읽었는지는 가정하지 않았다.</p>
        <p>실행 결과를 준비할 때 과거 자료로 거슬러 가야 하는 경우가 있다. 이때 필요한 블록 번호를 계정 이력과 저장 이력의 보관 시작점에 각각 대조한다. 둘 중 한 쪽이라도 그 시점의 이력을 이미 정리했다면 <code>StateAtBlockPruned</code> 오류가 난다.</p>
        <p>이력이 가리킨 변경 내역의 행이 없을 때는 별도의 오류가 난다. 두 경우 모두 값을 알 수 없으므로 <code>None</code>이나 0으로 답해서는 안 된다.</p>
      </section>

      <section id="code" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록을 찾는 코드와 계정 값을 읽는 코드를 구분한다</h2>
        <ShortExplainer spec={CODE} />
        <pre className="not-prose overflow-x-auto border-y border-border bg-muted/20 p-4 text-[11px] leading-5"><code>{`fn state_by_block_hash(hash) {
    // 메모리에 남은 기준 체인에서 해시를 먼저 찾는다.
    if let Some(state) = canonical_in_memory_state.state_by_hash(hash) {
        return state_provider_for_state(state);
    }

    // 찾지 못하면 과거 자료와 대기 중인 블록을 차례로 본다.
    history_by_block_hash(hash)
        .or_else(|| pending_state_by_hash(hash))
}

fn basic_account(address) {
    // 같은 블록을 실행하며 바뀐 값을 먼저 본다.
    if let Some(account) = execution_overlay.accounts().get(address) {
        return account;
    }

    // 변경 기록이 없을 때만 이력이나 디스크를 본다.
    historical_fallback_or_database(address)
}`}</code></pre>
        <p>위 코드는 분기만 남긴 예다. <code>state_by_block_hash</code>는 H1000이 메모리에 남아 있으면 거기서 찾는다. H900처럼 이미 디스크에 옮긴 블록은 보관한 자료에서 찾을 수 있다. 대기 중인 블록에도 해당 해시가 없다면 <code>StateForHashNotFound</code>가 돌아온다.</p>
        <p>블록을 정한 뒤에는 계정이나 저장 칸을 하나씩 찾는다. 실제 반환 자료형과 오류를 전달하는 방식은 v2.8.1의 소스를 따른다.</p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth v2.8.1의 조회 코드에서 확인할 사항</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · StateProvider API" citeKey={1} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/storage-api/src/state.rs"><p>StateProvider가 지원하는 조회와 최신 상태, 과거 상태, 대기 중인 상태의 구분을 확인했다. 선택한 블록을 실행한 뒤의 값을 가리킨다.</p><p>인터페이스만으로는 모든 이력이 남아 있는지나 각 조회가 같은 시점을 보는지 보장할 수 없다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · BlockchainProvider" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/provider/src/providers/blockchain_provider.rs"><p>해시로 메모리와 과거 자료, 대기 중인 블록을 찾는 순서와 실행 결과를 해당 해시에 맞추는 방법을 확인했다.</p><p>대상 서비스의 원격 호출(RPC) 시간과 이력 정리 정책은 아직 측정하지 않았다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · OverlayStateProvider" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/storage-overlay/src/provider.rs"><p>오버레이를 먼저 보고 필요한 이력에서 찾는 순서, 계정과 저장 칸을 읽는 방법, 이력을 지웠을 때의 오류를 확인했다.</p><p>캐시에서 값을 찾거나 필요할 때 값을 구하는 방식만으로는 어느 장비에서 더 빠른지 알 수 없다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · ConsistentProvider" citeKey={4} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/provider/src/providers/consistent.rs"><p>메모리를 먼저 고정하고 디스크의 스냅숏을 여는 순서와 두 구간을 합치는 기준을 확인했다.</p><p>조회 도중에도 safe와 finalized, pending 표시가 달라질 수 있다는 소스 주석을 함께 확인했다.</p></CitationBlock>
      </section>

      <section id="review" className="not-prose border-y border-border py-5" aria-labelledby="reth-provider-review">
        <h2 id="reth-provider-review" className="mt-2 text-xl font-bold">H1000의 두 값을 어디에서 찾았는지 다시 짚어 본다</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="bg-background p-4"><strong className="block text-xs text-primary">01 · 선택</strong><span className="mt-2 block">해시와 상태의 종류를 먼저 정해야 하는 이유는 무엇일까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">02 · 조합</strong><span className="mt-2 block">메모리의 변경분을 먼저 확인하고 같은 블록에 맞춘 디스크를 읽는 이유는 무엇일까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">03 · 오류</strong><span className="mt-2 block">값이 원래 없던 경우와 이력을 지웠거나 있어야 할 행이 없는 경우는 어떻게 다를까?</span></li>
        </ol>
      </section>

      <StorageEngineMapReturn current="reth-provider" />
    </article>
  );
}
