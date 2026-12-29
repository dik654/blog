import ShortExplainer from "@/components/viz/ShortExplainer";
import { PAGES, WRITE, ERROR, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import MdbxGenerationViz from "./viz/MdbxGenerationViz";
import ReaderHorizonViz from "./viz/ReaderHorizonViz";
import ByteOrderViz from "./viz/ByteOrderViz";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">A를 바꾸는 동안 먼저 읽던 쪽은 무엇을 볼까?</h2>
        <MdbxGenerationViz />
        <p className="text-lg leading-8">키 A의 값이 old였다가 new로 바뀌었다. 그 사이에 두 번 조회한 R1은 어떤 값을 읽을까? MDBX에서는 R1이 같은 읽기 트랜잭션 안에서 A를 다시 찾으면 여전히 old를 읽는다. 처음 읽기 시작한 시점의 상태를 그대로 볼 수 있다. 이 상태를 스냅숏이라고 한다.</p>
        <p className="text-lg leading-8">A가 든 잎을 그 자리에서 덮으면 이 약속을 지킬 수 없다. 쓰는 쪽은 기존 페이지를 남기고 바뀐 잎부터 뿌리까지 새 경로를 만든다. 그런 뒤 다음 읽기 작업이 새 뿌리에서 출발하도록 새 세대를 공개한다.</p>
        <p>여기서는 세 가지를 구분한다. <code>mmap</code>은 프로그램이 파일의 페이지에 접근하는 방법이다. 쓰기 시 복사(Copy-on-Write, CoW)는 바뀐 경로만 새로 만들고 나머지는 공유하는 방법이다.</p>
        <p className="leading-7">새 뿌리의 위치를 담은 메타데이터를 공개하면 그 뒤 시작한 읽기가 보는 값이 달라진다. 어느 단계에서 기록이 정전 뒤에도 남는지는 동기화 조건까지 살펴봐야 한다.</p>
        <StorageEngineLocator current="mdbx-internals" />
      </section>

      <section id="page-map" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">파일을 메모리에 연결하면 읽기가 끝날까?</h2>
        <ShortExplainer spec={PAGES} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["파일", "페이지 번호와 파일 안의 위치", "메타데이터와 뿌리, 가지, 잎의 바이트"],
            ["운영체제", "가상 주소와 페이지 캐시", "페이지 폴트와 메모리 점유, 장치에 쓰기"],
            ["MDBX", "B+ 트리의 페이지 연결", "경곗값과 커서, 트랜잭션 세대"],
          ].map(([title, role, detail]) => (
            <div key={title} className="bg-background p-4">
              <strong className="text-sm">{title}</strong>
              <p className="mt-2 text-xs font-semibold leading-5">{role}</p>
              <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <p>뿌리 1에서 가지 8을 거쳐 잎 42에 있는 키 A를 찾는다. 논리적으로 읽는 페이지는 세 장이다. 여기서 페이지 번호는 예를 들어 붙인 이름이다. 실제 파일에서는 앞쪽에 메타데이터를 위한 자리가 따로 있다.</p>
        <p>MDBX는 파일을 프로그램의 가상 주소에 연결한다. 그래서 라이브러리가 관리하는 별도 버퍼에 파일 내용을 한 번 더 복사할 필요가 없다. 하지만 42가 메모리(RAM)에 없다면 처음 접근할 때 페이지 폴트가 나고 운영체제가 저장 장치에서 읽어 와야 할 수 있다.</p>
        <p>100GB 파일을 연결해도 실제로 차지하는 메모리(RSS)가 바로 100GB가 되지는 않는다. 저장 장치를 읽는 횟수도 0이라고 단정할 수 없다.</p>
        <p>연결한 주소 범위와 실제로 메모리에 있는 양, 저장 장치를 읽어야 했던 주요 페이지 폴트(major fault)를 각각 기록한다. 페이지 크기와 가까운 주소를 얼마나 자주 읽는지, 운영체제의 캐시 상태까지 알아야 트리의 높이가 조회 시간에 미치는 영향을 가늠할 수 있다.</p>
      </section>

      <section id="transaction" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기록을 확정하면 새 뿌리에서 읽기 시작한다</h2>
        <ShortExplainer spec={WRITE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="bg-background p-4">
            <span className="text-[9px] font-bold text-muted-foreground">R1 · txid 100</span>
            <p className="mt-2 font-mono text-sm font-black">뿌리 1 → 가지 8 → 잎 42</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">R1이 읽는 기존 값 A=old</p>
          </div>
          <div className="hidden bg-background px-3 text-center font-black text-primary sm:block">CoW</div>
          <div className="bg-background p-4">
            <span className="text-[9px] font-bold text-muted-foreground">쓰기 · txid 101</span>
            <p className="mt-2 font-mono text-sm font-black text-primary">뿌리 2 → 가지 18 → 잎 52</p>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">새로 기록한 값 A=new</p>
          </div>
        </div>
        <p>쓰기 트랜잭션 101은 새 잎 52에 A의 바뀐 값을 쓴다. 그 잎을 가리킬 가지 18을 만들고 가지를 가리킬 뿌리 2도 만든다. 새 경로가 완성되면 트랜잭션 번호(txid) 101과 뿌리 2를 함께 알린다.</p>
        <p>공개하기 전에는 뿌리 1에서 출발하는 경로가 온전해야 한다. 공개한 뒤에는 새로 시작한 읽기가 뿌리 2에서 출발해 52까지 갈 수 있어야 한다.</p>
        <p>R1은 읽기를 시작할 때 고른 메타데이터와 번호 100을 계속 쓴다. 101이 공개돼도 R1은 뿌리 1을 따라간다. 그 뒤에 시작한 R2는 뿌리 2를 고른다.</p>
        <p>여러 시점의 상태를 함께 유지하는 이런 방식을 다중 버전 동시성 제어(MVCC)라고 한다. 쓰기 작업은 한 번에 하나씩 진행한다. 이미 읽고 있는 쪽은 쓰기 작업이 끝날 때까지 기다리거나 새 뿌리로 옮겨 갈 필요가 없다.</p>
      </section>

      <section id="reclaim" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">예전 페이지를 언제 다시 쓸 수 있을까?</h2>
        <ReaderHorizonViz />
        <ExplainedFormula
          question="새 경로에서 빠진 페이지를 언제 다시 쓸 수 있을까?"
          idea="아직 읽고 있는 작업 중 가장 오래된 시점과 페이지가 빠진 시점을 비교한다."
          formula={String.raw`\operatorname{reuse}(p)\ \text{only after}\ \operatorname{retiredTx}(p)\le\min_{r\in R_{\mathrm{active}}}\operatorname{readerTx}(r)`}
          annotatedFormula={String.raw`\operatorname{reuse}(p)\ \text{only after}\ \underbrace{\operatorname{retiredTx}(p)}_{\text{경로에서 빠진 세대}}\le\underbrace{\min_{r\in R_{\mathrm{active}}}\operatorname{readerTx}(r)}_{\text{열린 읽기 중 가장 이른 세대}}`}
          mobileFormula={"\\begin{gathered} a = \\min_{r\\in R_{\\mathrm{active}}}\\operatorname{readerTx}(r) \\\\ \\operatorname{retiredTx}(p)\\le a \\end{gathered}"}
          operations={[
            { expression: String.raw`R_{\mathrm{active}}=\{R_1,R_2\}`, annotation: ["R1은 100번, R2는 103번을 읽는다.", "가장 오래된 시점은 100이다.", "100번에서 읽을 수 있는 페이지는 보존한다."] },
            { expression: String.raw`\min(100,103)=100`, annotation: ["회수 기준 a는 100이다.", "새로 105번까지 써도 기준은 같다.", "R1이 끝나면 기준은 103으로 바뀐다."] },
          ]}
          terms={[
            { symbol: "p", name: "빠진 페이지", description: "지금 경로에서 빠졌지만 먼저 시작한 쪽은 여전히 읽을 수 있는 페이지다." },
            { symbol: "retiredTx", name: "빠진 세대", description: "해당 페이지가 경로에서 빠진 트랜잭션의 번호다." },
            { symbol: "R_active", name: "읽기 작업의 집합", description: "스냅숏을 아직 닫지 않은 읽기 트랜잭션을 모은 것이다." },
            { symbol: "readerTx", name: "읽는 세대", description: "각 읽기 작업이 시작할 때 선택한 트랜잭션 번호다." },
          ]}
          assumptions={["열린 읽기 작업이 있을 때 페이지 수명을 설명하는 모형이다. 작은 화면에서 a는 읽는 세대 중 가장 작은 번호다.", "libmdbx v0.14.3은 회수 기록(GC)의 번호가 가장 오래된 읽기 시점 이하여야 그 기록의 페이지를 다시 쓸 수 있다. 실제 회수 기준은 동기화 상태에 따라서도 달라진다. 읽기 등록 칸과 프로세스의 생존 여부도 해당 판본의 방식으로 확인한다.", "페이지를 다시 쓸 수 있다는 사실만으로 정전 뒤에 어느 세대가 남을지 알 수는 없다."]}
          interpretation="앞과 달리 R2가 103번을 읽는 예다. 100과 103 중 작은 값은 100이다. 105번까지 기록해도 R1이 끝날 때까지 100번에서 읽을 수 있는 페이지를 남긴다. R1이 끝나면 101번부터 103번까지 빠진 페이지가 재사용 후보가 된다. 104번과 105번에서 빠진 페이지는 더 보존한다."
        />
        <p>같은 시점의 상태를 계속 읽을 수 있게 하려면 공간이 든다. 읽는 쪽이 오래 남아 있으면 경로에서 빠진 페이지를 회수하지 못해 새 페이지가 더 필요할 수 있다. 파일을 연결한 범위와 자주 쓰는 메모리의 양도 커질 수 있다. 읽기와 쓰기가 동시에 진행돼도 공간 비용은 서로 영향을 받는다.</p>
      </section>

      <section id="dupsort" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 키에 여러 값이 있으면 읽는 순서가 중요하다</h2>
        <ByteOrderViz />
        <figure className="not-prose border-y border-border py-4" aria-labelledby="mdbx-dupsort-caption">
          <figcaption id="mdbx-dupsort-caption" className="mb-3 text-sm font-bold">같은 키에서 다음 값으로 가는 경우와 다음 키로 가는 경우</figcaption>
          <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.7fr)] sm:items-center">
            <div className="border border-primary p-3">
              <span className="text-xs font-bold">키 A에 속한 값의 순서</span>
              <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px text-center font-mono text-sm font-black">
                {[2, 5, 9].map((value) => <span key={value} className="bg-background py-2">{value}</span>)}
              </div>
              <p className="mt-2 text-[10px] text-muted-foreground">같은 키의 다음 값으로 이동하면 2 → 5 → 9</p>
            </div>
            <span className="text-xs font-bold text-primary">다음 키 →</span>
            <div className="border border-border p-3 text-center">
              <span className="text-xs font-bold">키 B</span>
              <strong className="block text-lg font-bold">값 4</strong>
            </div>
          </div>
        </figure>
        <p><code>MDBX_DUPSORT</code>를 켜면 같은 키 아래 여러 값을 둘 수 있다. 값을 읽는 순서는 중복 값 비교 규칙이 정한다. 프로그램이 넣은 차례대로 담는 배열과 다르다.</p>
        <p>커서는 지금 읽는 위치를 가리킨다. 키 A의 값 2에서 <code>MDBX_NEXT_DUP</code>로 옮기면 5, 그다음에는 9가 나온다. <code>MDBX_NEXT_NODUP</code>으로 다음 키로 옮기면 B의 첫 값 4를 읽는다.</p>
        <p>위 그림에서 숫자 256과 2를 낮은 자리부터 쓰는 리틀 엔디언 방식으로 저장했다. 바이트는 각각 <code>00 01</code>과 <code>02 00</code>이다. 첫 바이트부터 사전순으로 비교하면 00이 02보다 앞서므로 256이 먼저 온다.</p>
        <p>키와 값의 자료형, 바이트로 바꾸는 방식과 비교 규칙, 표의 설정을 함께 정해 저장 형식으로 관리한다. 같은 바이트라도 읽을 때 규칙이 바뀌면 한 건을 찾는 결과와 차례로 읽는 결과가 모두 달라질 수 있다.</p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어떤 약속을 어기면 조회 결과가 달라질까?</h2>
        <ShortExplainer spec={ERROR} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          {[
            ["기존 잎에 덮어쓰기", "R1이 읽는 100번의 내용이 읽기 도중 바뀐다."],
            ["완성하기 전에 뿌리 공개", "새로 읽는 쪽이 아직 서로 맞지 않는 가지와 잎을 따라갈 수 있다."],
            ["회수하기 전에 페이지 재사용", "같은 주소가 다른 항목을 가리켜 기존 스냅숏이 깨진다."],
            ["너무 오래 열린 읽기", "페이지를 회수하지 못해 연결할 주소 범위와 자주 쓰는 메모리, 쓰기 비용이 커질 수 있다."],
            ["저장 방식과 비교 규칙의 불일치", "DUPSORT에서 값을 순서대로 읽거나 한 건을 찾을 때 저장 당시의 순서를 따르지 못한다."],
            ["기록 확정과 내구성 혼동", "새 뿌리를 읽을 수 있다는 이유로 정전 뒤에도 같은 세대가 남는다고 잘못 판단한다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="break-keep text-sm">{title}</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>다음 실무 글에서는 파일 연결과 경로 복사, 읽는 시점과 회수, 중복 값의 순서라는 네 주제를 다시 점검한다. 장비와 동기화 설정에 따라 어느 기록까지 남아야 하는지 정하고, 어느 지점에서 시험 프로그램을 종료했다가 다시 열어 봐야 배포할 수 있는지 따진다.</p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">설계 논문과 libmdbx v0.14.3에서 확인할 사항</h2>
        <ShortExplainer spec={SOURCE} />
        <div id="paper-lmdb-2011"><CitationBlock source="Chu · MDB: A Memory-Mapped Database and Backend for OpenLDAP" citeKey={1} href="https://www.openldap.org/pub/hyc/mdb-paper.pdf"><p>메모리 연결과 쓰기 시 복사, MVCC와 한 번에 한 작업만 쓰는 구조의 설계 배경을 짚는다.</p><p>현재 libmdbx의 메타데이터 형식과 API, 동기화 설정은 해당 판본에서 확인한다.</p></CitationBlock></div>
        <div id="paper-libmdbx-source"><CitationBlock source="Mithril-mine/libmdbx v0.14.3 · f7a3a93" citeKey={2} href="https://github.com/Mithril-mine/libmdbx/tree/f7a3a9323cacacfa9dc6137ae7a7252a67744ff0"><p>2026년 8월 9일 공개된 v0.14.3에서 트랜잭션 API와 동기화 설정, 읽기 작업의 정보와 DUPSORT 구현을 확인할 수 있다.</p><p>모든 운영체제와 파일 시스템, 저장 장치에서 정전 결과가 같거나 특정 작업의 성능이 앞선다고 단정할 수 없다.</p></CitationBlock></div>
        <div id="paper-libmdbx-header"><CitationBlock source="libmdbx v0.14.3 · mdbx.h" citeKey={3} href="https://github.com/Mithril-mine/libmdbx/blob/f7a3a9323cacacfa9dc6137ae7a7252a67744ff0/mdbx.h"><p>읽기 전용과 읽고 쓰는 트랜잭션, 동기화 방식, 읽는 시점의 지연과 공간 부족 오류, DUPSORT 커서의 공개 기능을 확인할 수 있다.</p><p>헤더를 읽는 것만으로는 중간 종료 시험의 결과나 파일 시스템의 기록 순서, 복구 시간을 알 수 없다.</p></CitationBlock></div>
      </section>

      <section id="review" aria-labelledby="mdbx-review-title" className="space-y-5">
        <h2 id="mdbx-review-title" className="mt-2 text-xl font-bold">다시 짚어 보는 읽기와 쓰기, 페이지 회수</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="bg-background p-4"><strong className="block text-xs text-primary">01 · 읽기</strong><span className="mt-2 block">mmap으로 페이지를 찾을 수 있어도 RAM에 없을 수 있는 이유는 무엇일까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">02 · 공개</strong><span className="mt-2 block">R1이 100번을 읽는 동안 101번은 어떤 페이지를 만들고 마지막에 어느 시작점을 알릴까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">03 · 회수</strong><span className="mt-2 block">R1이 아직 읽을 수 있는 페이지를 다시 쓰면 왜 스냅숏이 깨질까?</span></li>
        </ol>
      </section>

      <StorageEngineMapReturn current="mdbx-internals" />
    </article>
  );
}
