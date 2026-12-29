import ShortExplainer from "@/components/viz/ShortExplainer";
import { OWNERS_FLOW, TRACE, PATH } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import SeriesReadingMap from "@/components/articles/series-reading-map";
import { SERIES_READING_PATHS } from "@/content/series-reading-paths";
import RethArchitectureLocator from "./RethArchitectureLocator";
import RethArchitectureViz, { RethReorgViz, RethTwoPathViz } from "./viz/RethArchitectureViz";
import RethViewPinViz from "./viz/RethViewPinViz";

const OWNERS = [
  ["합의 클라이언트", "지금 따를 체인의 끝을 고르고 안전하다고 보는 지점과 확정한 지점을 관리한다."],
  ["Reth", "블록 규칙을 확인하고 거래를 실행해 새 상태와 실행 영수증, 상태 루트와 조회 자료를 만든다."],
  ["Engine API", "두 클라이언트가 페이로드의 유효성과 체인의 세 지점을 주고받는 통로다."],
] as const;

const STATUS = [
  ["수신", "실행 데이터와 부모 블록 해시를 받음", "유효성 확인 전"],
  ["검증", "블록 머리글·본문·거래 규칙을 통과", "실행 전"],
  ["실행", "새 상태·영수증·루트를 계산", "아직 분기가 바뀔 수 있음"],
  ["정본", "채택한 분기에 맞춰 조회 시점을 변경", "디스크 저장은 따로 확인"],
  ["저장", "상태·과거 기록·색인에 반영", "조회 시점은 따로 고정"],
  ["조회", "블록 해시와 상태 루트를 고정해 응답", "다른 시점의 값은 알 수 없음"],
] as const;

export default function Overview() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">블록 0x6a…의 잔액은 언제 읽을 수 있을까</h2>
        <RethArchitectureViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">블록 <code>0x6a…</code>의 거래가 끝났을 때 계정에 얼마가 남았는지 알고 싶다고 하자. 이더리움의 실행 클라이언트인 Reth는 블록 후보가 규칙에 맞는지 확인하고, 부모 블록이 남긴 상태 S₀에서 거래를 차례로 실행한다.</p>
          <p>새 상태 S₁과 실행 영수증 R₁이 나왔다. <strong>이 블록을 따라가기로 정하고 저장했다면 잔액 조회도 바로 그 상태 S₁을 읽어야 한다.</strong> 실행할 거래 등을 담은 묶음인 페이로드(payload)가 JSON-RPC의 응답으로 이어지는 길을 살펴본다.</p>
        </div>
        <RethArchitectureLocator />
        <ContentBoundary article="reth" />
      </section>

      <section id="responsibility" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">실행 결과와 체인 선택은 누가 결정할까</h2>
        <ShortExplainer spec={OWNERS_FLOW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>합의 클라이언트는 검증자(validator)의 메시지와 분기 선택 규칙(fork choice)에 따라 어느 체인을 따를지 정한다. 지금 따르는 체인을 정본이라고 하고 그 끝을 head라고 한다. Reth는 이더리움 가상 머신(EVM)의 규칙에 따라 한 블록을 실행할 수 있는지 판단한다.</p>
          <p>둘은 Engine API로 대화한다. 합의 클라이언트가 <code>engine_newPayload</code>로 블록을 실행해도 되는지 묻는다. Reth가 유효하다고 답해도 그 분기를 채택할지는 합의 쪽에서 정한다. <code>engine_forkchoiceUpdated</code>로 head와 함께 안전하다고 보는 지점(safe), 확정한 지점(finalized)을 알린다.</p>
        </div>
        <div className="not-prose my-8 grid gap-px bg-border p-px md:grid-cols-3" aria-label="Reth와 합의 클라이언트의 책임">
          {OWNERS.map(([title, body], index) => (
            <article key={title} className="min-w-0 bg-background p-4 sm:p-5">
              <p className="font-mono text-[10px] font-black text-primary">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 break-keep text-sm font-bold">{title}</h3>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="two-paths" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">같은 블록이 서로 다른 경로로 들어온다면</h2>
        <RethTwoPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>노드가 과거 구간을 따라잡을 때는 이웃 노드에서 블록 머리글과 본문을 내려받는다. 이런 노드 간 통신을 P2P라고 한다. 단계마다 어디까지 처리했는지 체크포인트에 기록한다.</p>
          <p>체인의 끝에 가까워지면 합의 클라이언트가 Engine API를 통해 페이로드와 분기 선택 결과를 보낸다. 두 경로는 중단 뒤 이어 가는 방식도 다르다. 그래도 블록의 바이트, 부모 상태와 적용 규칙이 같다면 같은 상태 루트와 영수증을 얻어야 한다. 상태 루트는 그 블록까지 계산한 상태를 나타내는 요약값이다.</p>
        </div>
      </section>

      <section id="trace" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">블록을 받은 뒤 단계별로 남길 기록</h2>
        <ShortExplainer spec={TRACE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>블록을 받은 직후 노드가 멈추면 아직 규칙을 검사하지 않았을 수 있다. 반대로 거래를 모두 실행했더라도 그 분기를 채택하거나 디스크에 기록하기 전일 수 있다.</p>
          <p>블록을 식별하는 해시 하나에 단계별 결과를 연결한다. 이 기록을 보면 검증부터 다시 할지, 실행 결과를 쓸지, 이전 분기의 변경을 되돌릴지 판단할 수 있다.</p>
        </div>
        <div className="not-prose my-8 overflow-hidden border-y border-border" aria-label="한 블록의 처리 상태 구분">
          <div className="hidden grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] gap-px bg-border text-[10px] font-bold text-muted-foreground sm:grid">
            <div className="bg-muted/30 px-3 py-2">상태</div><div className="bg-muted/30 px-3 py-2">확인한 사실</div><div className="bg-muted/30 px-3 py-2">아직 확인하지 않은 사실</div>
          </div>
          {STATUS.map(([state, yes, notYet]) => (
            <div key={state} className="grid gap-2 border-b border-border px-3 py-3 last:border-b-0 sm:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-0 sm:px-0 sm:py-0">
              <strong className="break-keep text-xs sm:px-3 sm:py-3">{state}</strong>
              <span className="break-keep text-xs leading-5 text-foreground sm:border-l sm:border-border sm:px-3 sm:py-3">{yes}</span>
              <span className="break-keep text-xs leading-5 text-muted-foreground sm:border-l sm:border-border sm:px-3 sm:py-3">{notYet}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="view" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">잔액을 읽는 도중에 체인이 바뀐다면</h2>
        <RethViewPinViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>최신 상태와 보관을 끝낸 과거 기록, 영수증과 색인은 서로 다른 저장소에 있을 수 있다. 조회 계층(Provider)은 블록 해시와 상태 루트를 기준으로 이 자료들을 한 시점에 맞춘다. RPC를 처리하는 쪽은 자료가 어디에 있는지 일일이 알 필요가 없다.</p>
          <p>머리글을 읽은 뒤 체인의 끝이 다른 분기로 옮겨 갔다고 하자. 이를 분기 재편(reorg)이라고 한다. 처음 정한 시점에서 끝까지 읽거나, 처음 읽은 결과를 버리고 새 시점에서 다시 읽는다. 이전 머리글에 새 분기의 잔액을 붙이면 어느 블록에도 맞지 않는 응답이 된다.</p>
        </div>
      </section>

      <section id="reorg" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">두 분기가 갈라진 곳까지 돌아가는 이유</h2>
        <RethReorgViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>A-B-C를 따르던 노드가 A-B-D-E를 따르기로 했다. 두 분기에 공통으로 남는 마지막 블록은 B다. Reth는 C에서 바뀐 값을 되돌리고 D와 E를 차례로 실행한다.</p>
          <p>정본을 가리키는 해시만 바꾸면 C의 영수증이나 색인이 남아 조회 결과에 섞일 수 있다. 상태를 담는 트라이도 함께 맞춘다. 변경을 되돌리고 다시 실행한 뒤 저장하고 조회 시점을 바꿀 때까지 같은 블록을 기준으로 삼는다.</p>
        </div>
      </section>

      <section id="routes" className="mb-16 scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">한 블록을 따라 노드 구성 살펴보기</h2>
        <ShortExplainer spec={PATH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>아래 지도는 노드가 하는 일의 순서에 맞춰 읽는다. 러스트의 코드 묶음인 크레이트(crate)의 이름은 미리 알 필요가 없다. 먼저 노드를 어떻게 조립하고 체인 규칙을 고르는지 본다. 이어서 P2P로 받은 블록을 동기화하고 거래와 페이로드를 처리하는 과정을 살핀다. 마지막으로 저장한 자료가 조회와 실행 확장에 어떻게 쓰이는지 확인한다.</p>
        </div>
        <SeriesReadingMap categorySlug="blockchain" path={SERIES_READING_PATHS.reth} />

        <aside id="return-map" className="not-prose my-8 scroll-mt-20 border-y border-border py-5" aria-label="이더리움 전체 구조로 돌아가기">
          <p className="text-[10px] font-bold text-primary">전체 구조에서 Reth가 맡는 일</p>
          <p className="mt-2 max-w-3xl break-keep text-base font-bold leading-7">
            이더리움 노드에서는 합의와 실행을 별도의 클라이언트가 맡는다. 합의 쪽에서 따를 분기를 정하고 Reth가 거래를 실행해 상태와 조회 결과를 만든다.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/cs/blockchain/ethereum-architecture" className="inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary">이더리움 전체 구조 ↗</Link>
            <Link to="/cs/blockchain/reth-net" className="inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary">이웃 노드에서 받는 자료 ↗</Link>
          </div>
        </aside>

        <div id="paper-reth-repository" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">[O] 공식 코드 · 릴리스를 고정해 읽기</p>
          <p className="mt-2 text-sm font-semibold">paradigmxyz/reth</p>
          <p className="mt-2 max-w-3xl break-keep text-sm leading-6 text-muted-foreground">
            공식 저장소에 네트워크와 동기화, 실행, 저장, RPC를 담당하는 소스와 릴리스 기록이 있다. 이 글은 공식 문서를 기준으로 역할을 나눴다. 구조체와 호출 순서는 세부 글에서 분석할 릴리스 태그와 커밋을 먼저 정해 두고 확인한다.
          </p>
          <a href="https://github.com/paradigmxyz/reth" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">공식 저장소</a>
        </div>

        <div id="paper-reth-docs" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">[O] 공식 문서 · 2026-10-27 확인 · v2.8.1 표시 기준</p>
          <p className="mt-2 text-sm font-semibold">Reth Overview · Node Components</p>
          <p className="mt-2 max-w-3xl break-keep text-sm leading-6 text-muted-foreground">
            공식 문서는 Reth를 Engine API와 호환되는 실행 클라이언트로 설명한다. 네트워크와 거래 대기열, 합의 규칙 검증, EVM과 RPC를 교체 가능한 구성 요소로 나눈다. main 브랜치의 내용은 계속 바뀌므로 소스를 읽을 때는 릴리스 태그와 커밋을 고정한다.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-primary">
            <a href="https://reth.rs/overview/" target="_blank" rel="noreferrer" className="hover:underline">Reth 개요</a>
            <a href="https://reth.rs/sdk/node-components/" target="_blank" rel="noreferrer" className="hover:underline">Node Components</a>
            <a href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1" target="_blank" rel="noreferrer" className="hover:underline">v2.8.1 릴리스</a>
          </div>
        </div>
      </section>
    </>
  );
}
