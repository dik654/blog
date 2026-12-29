import ShortExplainer from "@/components/viz/ShortExplainer";
import { MISS, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import StorageEngineLocator, { StorageEngineMapReturn } from "../lsm-tree/StorageEngineLocator";
import BplusLifecycleViz from "./viz/BplusLifecycleViz";
import BplusHeightFoldViz from "./viz/BplusHeightFoldViz";
import BplusComparatorMismatchViz from "./viz/BplusComparatorMismatchViz";
import BplusSplitCascadeViz from "./viz/BplusSplitCascadeViz";
import BplusDeleteRebalanceViz from "./viz/BplusDeleteRebalanceViz";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">B+ 트리에서 35를 찾고 25를 넣는 과정</h2>
        <BplusLifecycleViz />
        <p className="text-lg leading-8">100만 개의 숫자 키 가운데 35를 찾는다고 하자. B+ 트리는 저장 공간을 같은 크기의 페이지로 나눈다. 맨 위의 뿌리에서 여러 갈래 중 하나를 고르고 아래로 내려간다. 갈림길을 안내하는 내부 페이지에는 키 범위를 나누는 경곗값과 자식 페이지의 위치가 함께 들어 있다.</p>
        <p className="leading-7">맨 아래에 있는 잎 페이지는 모두 같은 깊이에 놓인다. 잎에는 정렬한 키와 그 값 또는 실제 기록의 위치가 있다. 35를 찾은 뒤 62까지 계속 읽고 싶다면 잎에서 오른쪽 이웃으로 이동한다.</p>
        <p>항목을 넣거나 지우면서 페이지를 나누거나 합쳐야 할 때도 있다. 이때 부모와 이웃의 연결을 함께 고쳐야 길을 잃지 않고 키를 순서대로 읽을 수 있다.</p>
        <StorageEngineLocator current="bplus-tree" />
      </section>

      <section id="page-layout" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">100만 항목을 찾을 때 페이지 세 장을 거치는 이유</h2>
        <BplusHeightFoldViz />
        <p>키가 16바이트면 4KiB 한 장에 256개가 들어갈까? 내부 페이지에는 머리 정보와 항목 위치를 찾는 표, 경곗값과 자식 페이지 번호가 들어간다. 잎에도 정렬된 키와 값 또는 실제 기록의 위치, 이웃으로 가는 연결이 들어간다. 비워 둘 공간도 고려해야 한다.</p>
        <ExplainedFormula
          question="키 하나를 찾으려면 몇 장을 읽을까?"
          idea="한 장에서 관리용 공간을 뺀 뒤 한 갈래를 적는 크기로 나눈다. 한 장이 가리키는 자식 수를 분기 수(fanout)라고 한다. 잎의 수를 분기 수로 거듭 나누고 매번 올림하면 뿌리까지 몇 층인지 알 수 있다."
          formula={String.raw`\begin{gathered}F=\left\lfloor\frac{P-H}{K+C}\right\rfloor\\[6pt]L=\left\lceil\frac{N}{E}\right\rceil\\[6pt]\text{읽는 쪽 수}\approx 1+\left\lceil\log_F L\right\rceil\end{gathered}`}
          mobileFormula={"\\begin{gathered}F=\\left\\lfloor\\frac{P-H}{K+C}\\right\\rfloor\\\\L=\\lceil N/E\\rceil\\\\\\text{읽는 쪽 수}\\approx 1+\\lceil\\log_F L\\rceil\\end{gathered}"}
          annotatedFormula={String.raw`\begin{gathered}F=\biggl\lfloor\frac{\underbrace{P-H}_{\text{갈래를 적을 공간}}}{\underbrace{K+C}_{\text{경곗값과 자식 위치}}}\biggr\rfloor\\[6pt]L=\underbrace{\left\lceil\frac{N}{E}\right\rceil}_{\text{잎의 수}}\\[6pt]\text{읽는 쪽 수}\approx \underbrace{1}_{\text{잎}}+\underbrace{\left\lceil\log_F L\right\rceil}_{\text{내부 층 수}}\end{gathered}`}
          operations={[
            { expression: String.raw`\left\lfloor\frac{4096-96}{24}\right\rfloor=166`, annotation: ["4,096바이트에서 관리용 96바이트를 뺀다.", "한 갈래에 24바이트가 든다고 본다.", "최대 166개가 들어간다."] },
            { expression: String.raw`\left\lceil\frac{1{,}000{,}000}{200}\right\rceil=5{,}000`, annotation: ["잎 한 장에 평균 200개", "100만 항목에 잎 5,000장"] },
            { expression: String.raw`5{,}000\rightarrow 32\rightarrow 1`, annotation: ["여유를 둔 분기 수 160", "부모 32장이 잎 5,000장을 가리킨다.", "캐시에 없다면 뿌리 1장까지 모두 3장을 읽는다."] },
          ]}
          terms={[
            { symbol: "P", name: "페이지 크기", description: "색인 페이지 한 장의 고정 크기를 바이트로 잰 값이다." },
            { symbol: "H", name: "관리용 공간", description: "머리 정보와 항목 위치 표, 연결 정보에 쓰는 바이트 수다." },
            { symbol: "K+C", name: "한 갈래의 크기", description: "경곗값과 자식 페이지 위치 한 쌍을 적는 데 쓰는 바이트 수다." },
            { symbol: "E", name: "잎의 항목 수", description: "잎 하나에 들어가는 평균 항목 수다." },
            { symbol: "N", name: "전체 항목 수", description: "색인할 항목의 총수다." },
          ]}
          assumptions={["키 길이와 페이지 형식, 공통 접두부의 압축 방식과 채우는 비율을 고정한다.", "뿌리도 캐시에 없다고 가정한다. 캐시에서 바로 찾는 경우는 따로 센다.", "페이지 수를 추정하는 모형이다. 실제로 걸리는 시간은 따로 측정해야 한다."]}
          interpretation="한 장에 최대 166갈래가 들어가지만 여유를 두고 계산할 때는 F에 160을 넣는다. 잎마다 평균 200개를 담으면 100만 항목에 잎 5,000장이 필요하다. 부모 32장과 뿌리 1장이 그 위에 온다. 모두 캐시에 없다면 한 키를 찾는 경로에서 세 장을 읽는다."
        />
        <p>뿌리를 제외한 내부 페이지가 각각 최소 <code>m</code>개의 자식을 둔다면 한 층을 더 내려갈 때마다 그 아래에 필요한 페이지 수는 최소 <code>m</code>배가 된다. 그래서 높이의 상한은 항목 수의 로그에 비례한다. 길이가 제각각인 키를 쓰거나 페이지를 덜 채우면 실제 분기 수는 줄어들 수 있다.</p>
      </section>

      <section id="search-range" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">35를 찾은 뒤 62까지 순서대로 읽는 법</h2>
        <BplusComparatorMismatchViz />
        <p>뿌리의 경곗값이 <code>[20, 40]</code>이라고 하자. 여기서는 20 이하면 왼쪽, 20을 넘고 40 이하면 가운데, 40을 넘으면 오른쪽으로 간다. 35는 가운데로 간다. 잎에서 35 이상인 첫 위치를 찾고 키가 맞는지, 중복된 키는 어떻게 다루는지 확인한다. 경곗값만 보고 실제 기록까지 있다고 판단할 수는 없다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="bg-background p-4"><strong className="text-sm">단건 조회 35</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">뿌리 [20│40] → 가운데 자식 → 잎 [21,35,39] → 35 확인</p></div>
          <div className="bg-background p-4"><strong className="text-sm">범위 조회 [35,62]</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">35가 있는 잎에서 이웃으로 이동해 62까지 읽는다.</p></div>
        </div>
        <p>범위를 읽을 때는 첫 잎까지 내려가는 비용에 추가로 방문한 잎의 수를 더한다. 잎마다 뿌리로 돌아갈 필요가 없다. 색인을 만들 때와 조회할 때 키와 문자열을 비교하는 순서, 널(null)과 중복 키의 순서도 같아야 한다.</p>
        <p>범위의 양 끝을 포함하는지도 정해야 한다. 여기서는 35와 62를 모두 포함한다. 이 규칙이 달라지면 있는 키를 놓치거나 뒤섞인 결과를 돌려줄 수 있다.</p>
      </section>

      <section id="updates" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">페이지를 나누거나 합칠 때 고칠 연결</h2>
        <BplusSplitCascadeViz />
        <p>이번에는 최대 네 항목을 담는 잎 <code>[10,20,30,40]</code>에 25를 넣는다. 정렬하면 <code>[10,20,25,30,40]</code>이다. 한 칸이 모자라므로 <code>[10,20]</code>과 <code>[25,30,40]</code>으로 나눈다. 이 예에서는 오른쪽 첫 키인 25를 경계로 써서 25부터 오른쪽으로 보낸다.</p>
        <p>부모에 25와 오른쪽 잎의 위치를 추가하고 이웃 연결도 고친다. 부모도 가득 찼다면 같은 방식으로 위로 올라가며 나눈다. 뿌리까지 나누면 그 위에 새 뿌리가 생기므로 모든 잎까지의 거리가 함께 한 단계 늘어난다.</p>
        <BplusDeleteRebalanceViz />
        <p>교과서 모형에서는 삭제 뒤에 항목이 최소 개수보다 적어지면 이웃에서 빌려 오고 부모의 경계를 고친다. 빌릴 여유가 없다면 이웃과 합치고 부모의 연결을 하나 줄인다. 뿌리의 자식이 하나만 남았다면 그 자식을 새 뿌리로 삼을 수도 있다. 키 순서와 최소 점유 조건, 모든 잎의 깊이가 같다는 조건을 지켜야 한다.</p>
        <p>PostgreSQL의 nbtree 구현은 리먼과 야오(Lehman–Yao)의 방식을 따른다. 조회 도중 페이지가 나뉘면 상한 키(high key)를 비교하고 필요할 때 오른쪽 연결을 따라간다. VACUUM은 조금씩 비어 있는 두 쪽을 교과서처럼 합치지 않는다. 잎이 완전히 비었을 때 삭제를 검토하며 각 층의 맨 오른쪽 페이지는 지우지 않는다.</p>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">새 페이지에 넣은 키를 찾을 수 없다면</h2>
        <ShortExplainer spec={MISS} />
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-2">
          {[
            ["부모의 연결 누락", "부모를 따라 내려가는 모형에서는 새 잎을 저장했어도 그 위치를 가리키지 않으면 키를 찾을 수 없다."],
            ["이전 경곗값을 유지", "조회할 때 옛 경계를 따라 잘못된 자식으로 내려간다."],
            ["비교 규칙 불일치", "같은 바이트의 순서를 다르게 읽으면 단건 조회와 범위 조회의 결과가 달라진다."],
            ["이웃 연결 손상", "첫 잎을 찾아도 다음 잎을 건너뛰거나 같은 곳을 돌 수 있다."],
            ["깊이 불일치", "일부 경로만 짧아지면 몇 층에서 잎을 만날지 일관되게 판단할 수 없다."],
            ["모형과 실제 구현의 혼동", "제품도 교과서처럼 합칠 것으로 예상하면 장애 원인을 찾을 곳과 시험 지점을 잘못 고를 수 있다."],
          ].map(([title, body]) => <div key={title} className="bg-background p-4"><strong className="break-keep text-sm">{title}</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p></div>)}
        </div>
        <p>다음 글에서는 페이지 구성과 조회, 갱신의 세 부분을 기준으로 시험을 설계한다. 소스와 페이지 형식을 고정한 뒤 경곗값을 넣어 보고 시험 도중에 종료했다가 다시 열어 비교한다.</p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">교과서의 병합과 PostgreSQL의 페이지 삭제</h2>
        <ShortExplainer spec={SOURCE} />
        <div id="paper-bayer-mccreight"><CitationBlock source="Bayer & McCreight · Organization and Maintenance of Large Ordered Indices" citeKey={1} href="https://doi.org/10.1007/BF00288683">
          <p>고정 크기 페이지에 여러 갈래를 둔 균형 탐색 트리의 분기 수와 높이, 삽입과 삭제를 분석한 논문이다.</p>
          <p>현재 B+ 트리의 잎 연결과 여러 버전의 동시성 제어(MVCC), 복구 기록(WAL), 제품별 삭제 규칙은 따로 확인한다.</p>
        </CitationBlock></div>
        <div id="paper-comer-btree"><CitationBlock source="Comer · The Ubiquitous B-Tree" citeKey={2} href="https://doi.org/10.1145/356770.356776">
          <p>B 트리 계열의 변형과 용도를 설명한다. B+ 트리에서 키가 잎에 있고 잎끼리 이어지는 이유를 볼 수 있다.</p>
          <p>현재 제품의 페이지 형식이나 장애 전후에 변경이 한꺼번에 적용되는지는 구현에서 확인해야 한다.</p>
        </CitationBlock></div>
        <div id="paper-postgres-btree"><CitationBlock source="PostgreSQL 18 · B-Tree Indexes" citeKey={3} href="https://www.postgresql.org/docs/18/btree.html">
          <p>PostgreSQL 18의 여러 층으로 된 페이지 구조와 잎의 항목, 자식으로 가는 연결, 같은 층의 연결과 페이지 분할, 뿌리가 자라는 과정을 설명한다.</p>
          <p>다른 B+ 트리의 형식은 다를 수 있다.</p>
        </CitationBlock></div>
        <div id="paper-postgres-nbtree"><CitationBlock source="PostgreSQL 18.6 · nbtree README @ 724edf9" citeKey={4} href="https://github.com/postgres/postgres/blob/724edf9bde9d356724ad384a2e196edc3c9f80f7/src/backend/access/nbtree/README">
          <p>PostgreSQL 18.6의 상한 키와 오른쪽 연결, 동시에 발생하는 분할과 페이지 삭제 규칙을 확인했다.</p>
          <p>다른 엔진의 저장 형식과 성능, 내구성은 따로 확인해야 한다.</p>
        </CitationBlock></div>
      </section>

      <section id="review" className="not-prose scroll-mt-20 border-y border-border py-5" aria-labelledby="bplus-review-title">
        <p className="text-[10px] font-bold text-primary">복습</p>
        <h2 id="bplus-review-title" className="mt-2 text-xl font-bold">숫자 세 개로 다시 보는 페이지 구조</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="bg-background p-4"><strong className="block text-xs text-primary">01 · 페이지</strong><span className="mt-2 block">4KiB 페이지에서 한 갈래에 쓸 수 있는 바이트 수가 분기 수와 높이를 어떻게 바꿀까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">02 · 조회</strong><span className="mt-2 block">35 하나를 찾을 때와 [35,62] 범위를 읽을 때는 어디까지 같은 길로 갈까?</span></li>
          <li className="bg-background p-4"><strong className="block text-xs text-primary">03 · 갱신</strong><span className="mt-2 block">25를 넣어 잎을 나눴다. 새 페이지 외에 부모와 이웃에서 무엇을 고쳐야 할까?</span></li>
        </ol>
      </section>

      <StorageEngineMapReturn current="bplus-tree" />
    </article>
  );
}
