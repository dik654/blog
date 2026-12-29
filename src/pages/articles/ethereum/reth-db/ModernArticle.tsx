import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROUTE, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import RethStorageV2Viz from "./viz/RethStorageV2Viz";
import KeyByteOrderViz from "./viz/KeyByteOrderViz";
import CommitUnwindOrderViz from "./viz/CommitUnwindOrderViz";
import ReconcileDirectionViz from "./viz/ReconcileDirectionViz";
import ReadSnapshotOrderViz from "./viz/ReadSnapshotOrderViz";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">블록 1,000을 썼는데 왜 999까지만 보일까?</h2>
        <RethStorageV2Viz />
        <p className="text-lg leading-8">블록 1,000을 실행하고 영수증까지 썼다. 그런데 프로그램을 다시 열어 보니 디스크에서 읽을 수 있는 마지막 블록은 여전히 999다. 영수증을 찾았는데도 1,000의 실행 결과를 바로 보여 줄 수 없는 이유는 무엇일까?</p>
        <p className="text-lg leading-8">Reth의 저장 방식인 Storage V2는 한 블록에서 나온 자료를 세 곳에 나눠 쓴다. 순서대로 읽을 영수증과 변경 내역은 정적 파일에 쓴다. 과거 값을 찾는 색인은 RocksDB에 두고 지금 상태와 마지막 처리 지점은 MDBX에 기록한다.</p>
        <p>세 저장소가 각자 기록을 확정하므로 순서가 중요하다. 정적 파일을 먼저 확정한 뒤 RocksDB에 색인을 반영한다. 마지막으로 MDBX의 트랜잭션까지 확정하면 1,000을 공개할 수 있다. 그 전에 멈췄다면 디스크에서 공개하는 지점은 여전히 999다.</p>
        <StorageEngineLocator current="reth-db" />
      </section>

      <section id="routing" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기록과 색인, 현재 상태를 어디에 둘까?</h2>
        <ShortExplainer spec={ROUTE} />
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3">
          {[
            ["정적 파일", "오래 두고 순서대로 읽는 기록", "영수증과 보낸 사람, 계정과 저장 공간의 변경 내역"],
            ["RocksDB", "예전 값을 찾는 색인", "거래 해시와 번호의 대응, 계정과 저장 공간의 이력 색인"],
            ["MDBX", "현재 상태와 진행 기록", "기준 체인의 상태와 헤더 관련 정보, 단계별 처리 지점"],
          ].map(([title, role, examples]) => (
            <div key={title} className="bg-background p-4">
              <strong className="text-sm">{title}</strong>
              <p className="mt-2 text-xs font-semibold leading-5">{role}</p>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{examples}</p>
            </div>
          ))}
        </div>
        <p>Reth v2.8.1에서 <code>StorageSettings::base()</code>를 호출하면 V2 설정을 얻는다. V1에서 MDBX가 맡던 자료 중 영수증과 보낸 사람, 계정 변경과 저장 공간 변경 내역은 V2에서 정적 파일로 간다. 여기서는 영수증 로그를 골라 지우는 필터가 없는 경우를 다룬다. 이 필터를 쓰면 V2로 옮길 때도 영수증은 MDBX에 남는다.</p>
        <p>거래 해시로 번호를 찾는 색인과 과거 상태를 찾는 이력 색인은 RocksDB로 간다. 현재 상태를 나타낼 때는 해시를 키로 쓰는 표를 기준으로 삼는다. 이 여섯 묶음의 위치를 정할 때는 크기보다 쓰는 방식과 순서대로 읽을 구간, 과거 조회와 복구 절차를 살핀다.</p>
      </section>

      <section id="schema" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">숫자 순서대로 찾으려면 바이트도 그 순서를 따라야 한다</h2>
        <KeyByteOrderViz />
        <div className="not-prose border-y border-border py-4">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.2fr)] sm:items-center">
            <div className="border border-border p-3"><span className="text-[9px] font-bold text-muted-foreground">프로그램의 자료형</span><strong className="mt-2 block text-sm">BlockNumber(1000) → Header</strong></div>
            <span className="hidden font-black text-primary sm:block">변환 →</span>
            <div className="border border-primary p-3"><span className="text-[9px] font-bold text-muted-foreground">디스크에 저장한 순서</span><strong className="mt-2 block font-mono text-sm">키와 값의 바이트</strong><p className="mt-1 text-[10px] text-muted-foreground">이름과 중복 설정, 자료형과 변환 규칙</p></div>
          </div>
        </div>
        <p>블록 번호 1,000으로 헤더를 찾는 표를 생각해 보자. Rust 코드의 <code>Table</code>은 표 이름과 중복 값의 정렬 여부, 키와 값의 자료형을 정한다. 키를 쓸 때는 <code>Encode</code>로 바이트로 바꾸고 읽을 때는 <code>Decode</code>로 되돌린다. 값에도 저장 형식에 맞는 변환이 필요하다.</p>
        <p className="leading-7">조회 위치를 가리키는 커서는 찾는 키 이상인 첫 항목에서 출발한다. 바이트를 앞에서부터 비교하는 순서가 키의 순서와 같아야 원하는 범위를 읽을 수 있다. 가령 2·4·7·9에서 4 이상 9 미만인 [4,9)를 읽으면 4와 7만 나온다.</p>
        <p>한 범위는 같은 시점의 트랜잭션에서 읽는다. 그 안에서 빌려 온 바이트는 트랜잭션이 끝나면 더 쓰지 않는다. 프로그램을 컴파일할 때 자료형이 맞아도 예전에 저장한 바이트의 순서까지 맞는다는 보장은 없다. 변환이나 정렬 규칙을 바꿀 때는 기존 자료를 옮길 순서를 정하고 결과를 대조한다.</p>
      </section>

      <section id="commit" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">저장할 때는 MDBX를 맨 나중에 확정한다</h2>
        <CommitUnwindOrderViz />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="bg-background p-4"><strong className="text-primary">01 · 정적 파일</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">기록을 모아 둔 구간을 확정한다. 아직 동기화하지 않았다면 파일을 동기화한다.</p></li>
          <li className="bg-background p-4"><strong className="text-primary">02 · RocksDB</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">과거 이력과 조회 색인에 쓸 작업을 모아 둔 묶음별로 확정한다.</p></li>
          <li className="bg-background p-4"><strong className="text-primary">03 · MDBX</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">기준 체인의 상태와 단계별 처리 지점이 든 트랜잭션을 마지막에 확정한다.</p></li>
        </ol>
        <p>이 순서라면 다른 두 저장소가 잠시 앞서 갈 수 있다. 반대로 MDBX만 먼저 나가는 일은 정상적인 저장 경로에서 생기지 않는다.</p>
        <p>저장을 되돌릴 때(unwind)는 반대 순서다. 먼저 MDBX의 공개 지점을 999로 내린다. 이어서 RocksDB와 정적 파일을 되돌린다. 그동안 1,000의 이력이 남아 있어도 999까지만 공개한다.</p>
        <p>여기서 블록 1,000을 저장했다고 말할 수 있는 시점은 마지막 MDBX 트랜잭션을 확정해 그 블록을 읽을 수 있게 된 때다. 정전 뒤에도 기록이 남는지는 각 저장소의 동기화 설정과 장치가 보장하는 조건을 따로 확인한다.</p>
      </section>

      <section id="recovery" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">재시작하면 앞선 자료와 모자란 자료를 구분한다</h2>
        <ReconcileDirectionViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["정적 파일이 앞선 경우", "헤더 파일이라면 빠진 곳 없이 이어진 마지막 블록까지 남기고 넘친 부분을 잘라 낸다."],
            ["RocksDB가 앞선 경우", "MDBX에 기록한 단계별 처리 지점을 기준으로 그 뒤의 이력 색인과 조회 색인을 지운다."],
            ["정적 파일이 뒤진 경우", "필요한 헤더가 없으면 오류를 반환하고 해당 확인 절차를 멈춘다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="text-sm">{title}</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>정적 파일과 RocksDB에 1,000까지 반영했지만 MDBX에서 확정하기 전에 프로그램이 종료됐다고 하자. 다시 시작하면 공개 지점은 999다. 앞선 곳의 1,000 자료는 공개하지 않고 잘라 내거나 다시 만든다.</p>
        <p>반대로 MDBX가 1,000까지 갔는데 RocksDB에 999까지만 있다면 지우는 것만으로는 빠진 1,000을 채울 수 없다. 블록을 처리하던 단계를 되돌리고 색인을 다시 만들어야 한다.</p>
      </section>

      <section id="read" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">메모리에 남은 구간부터 정하고 디스크를 읽는다</h2>
        <ReadSnapshotOrderViz />
        <p>Reth의 <code>ConsistentProvider</code>는 메모리에서 기준 체인의 끝을 먼저 고정하고 그다음에 데이터베이스의 스냅숏을 연다. 스냅숏은 연 시점의 자료를 계속 보여 준다.</p>
        <p>순서를 바꿔 보자. 디스크를 999까지 읽도록 정한 직후 1,000과 1,001이 메모리에서 디스크로 넘어가고 1,002만 남으면 두 곳 어디에서도 1,000과 1,001을 읽을 수 없다.</p>
        <p>메모리를 먼저 고정하면 옮긴 블록이 두 곳에 겹쳐도 메모리의 값을 쓰면 된다. 디스크에서는 MDBX가 공개한 범위 안에서 정적 파일과 RocksDB를 함께 읽는다. 이렇게 해야 한 번의 조회에서 999부터 1,002까지 빈칸 없이 같은 체인의 값을 읽을 수 있다.</p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth v2.8.1 소스에서 확인할 세 가지</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 · StorageSettings" citeKey={1} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/db-api/src/models/metadata.rs"><p>V1과 V2에서 자료를 나눠 두는 방식과 기본 설정, 해시를 키로 쓰는 상태 표의 역할을 확인했다.</p><p>이후 판본이나 별도로 수정해 빌드한 프로그램의 설정은 달라질 수 있다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · DatabaseProvider commit" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/provider/src/providers/database/provider.rs"><p>정상 저장과 되돌리기의 순서, 정적 파일의 확정과 RocksDB의 묶음 쓰기, MDBX의 확정과 중단 뒤 헤더 파일을 맞추는 절차를 확인했다.</p><p>세 곳이 하나의 트랜잭션으로 한꺼번에 확정된다고 볼 수 없다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · RocksDB invariants" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/storage/provider/src/providers/rocksdb/invariants.rs"><p>MDBX에 기록한 처리 지점과 RocksDB의 진행 상황을 비교해 앞선 부분은 지우고 뒤진 부분은 다시 만들도록 판정하는 규칙을 확인했다.</p><p>대상 장비에서 복구에 걸리는 시간과 성능은 아직 측정하지 않았다.</p></CitationBlock>
      </section>

      <section id="review" className="not-prose border-y border-border py-5" aria-labelledby="reth-storage-review">
        <h2 id="reth-storage-review" className="mt-2 text-xl font-bold">블록 1,000이 보이기까지의 과정을 다시 짚어 본다</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="bg-background p-4"><strong className="block text-xs text-primary">01 · 분류</strong><span className="mt-2 block">정적 파일과 RocksDB, MDBX에는 어떤 자료를 왜 나눠 쓸까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">02 · 공개</strong><span className="mt-2 block">MDBX를 맨 나중에 확정하고 그 지점까지 공개하는 이유는 무엇일까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">03 · 복구</strong><span className="mt-2 block">RocksDB에는 1,000까지 있고 MDBX는 999라면 어디까지 공개하고 어떻게 맞출까?</span></li>
        </ol>
      </section>

      <StorageEngineMapReturn current="reth-db" />
    </article>
  );
}
