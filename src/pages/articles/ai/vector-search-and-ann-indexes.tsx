import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import EmbeddingPathLocator, {
  EmbeddingMapReturn,
} from "./sentence-embeddings/EmbeddingPathLocator";
import VectorSearchAndAnnIndexesViz, {
  VectorMetricEquivalenceViz,
} from "./vector-search-and-ann-indexes/viz/VectorSearchAndAnnIndexesViz";
import PqLookupTableViz from "./vector-search-and-ann-indexes/viz/PqLookupTableViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROBLEM_SHORT } from "./vector-search-and-ann-indexes/viz/problem.shorts";
import { SPACE_SHORT } from "./vector-search-and-ann-indexes/viz/space.shorts";
import { EXACT_SHORT } from "./vector-search-and-ann-indexes/viz/exact.shorts";
import { DATABASE_SHORT } from "./vector-search-and-ann-indexes/viz/database.shorts";
import { EVIDENCE_SHORT } from "./vector-search-and-ann-indexes/viz/evidence.shorts";
import { FAILURE_SHORT } from "./vector-search-and-ann-indexes/viz/failure.shorts";

/**
 * 개념 글입니다. q-17 한 건을 같은 좌표 → exact → IVF → PQ → top-k까지 추적합니다.
 * 제품 선택과 운영 SLO는 다루지 않고, 색인이 소유하는 메커니즘과 실패 경계까지만 닫습니다.
 */
export default function VectorSearchAndAnnIndexesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">100만 개를 다 보지 않고 가까운 문서 찾기</h2>
        <VectorSearchAndAnnIndexesViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            검색어 <code>q-17</code>은 “배터리 충전 오류”이고, 문서 100만 개 가운데 가장 가까운 문서는 <code>doc-104</code>라고 가정한다. 두 식별자는 끝까지 그대로 쓰는데, 실제 서비스에서 잰 값이 아니라 색인 속에서 벌어지는 일을 셈해 보려고 둔 예다.
          </p>
          <p>
            정확 검색은 100만 개를 빠짐없이 비교한다. IVF는 가까워 보이는 구역만 열고 PQ는 긴 벡터를 짧은 번호 묶음으로 바꾸므로 비교와 저장이 줄지만, 어느 단계에서든 진짜 정답이 후보 밖으로 밀려날 수 있다. 이 맞바꿈에서 무엇을 얻고 무엇을 잃는지가 여기서 풀 질문이다.
          </p>
        </div>
        <EmbeddingPathLocator current="vector-index" />
      </section>

      <section id="problem" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">검색 한 건의 입력과 출력부터</h2>
      <ShortExplainer spec={PROBLEM_SHORT} />
        <div className="grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["입력", "q-17", "배터리 충전 오류"],
            ["검색 대상", "1,000,000개", "미리 만든 문서 벡터"],
            ["기대 출력", "doc-104", "가까운 문서 top-k 안에 포함"],
          ].map(([label, value, note]) => (
            <div key={label} className="bg-background p-4">
              <p className="text-[10px] font-bold text-muted-foreground">{label}</p>
              <p className="mt-2 font-mono text-lg font-black text-primary">{value}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            차원은 768, 각 성분은 4바이트 <code>float32</code>라고 둔다. IVF는 구역 1,000개 가운데 가까운 10개를 열고, PQ는 벡터를 8조각으로 나눠 조각마다 256개 중심 가운데 하나를 고르는 구성이다. 계산을 눈으로 따라가려는 가정값이지 특정 서비스에 권하는 설정은 아니다.
          </p>
        </div>
      </section>

      <section id="dense-retrieval-embedding-space" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">검색어와 문서는 같은 좌표계에</h2>
      <ShortExplainer spec={SPACE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            임베딩 모델은 원문을 고정 길이 벡터로 바꾼다. <code>q-17</code>과 <code>doc-104</code>를 같은 모델, 같은 전처리, 같은 모델 버전으로 변환해야 둘 다 같은 768차원 좌표계에 놓인다. 그래야 두 점 사이의 거리나 방향을 관련성의 근삿값으로 쓸 수 있다.
          </p>
          <p>
            질의 벡터는 따로 정한 형식이 아니라 검색어에 같은 변환을 적용한 결과다. 문서 벡터는 요청이 오기 전에 계산해 색인에 넣어 두고 질의 벡터만 요청 때 계산하는데, 이렇게 온라인과 오프라인을 가르는 구조는 <Link to="/cs/ai/bi-encoder-retrieval#offline-index">바이인코더 검색 글</Link>에서 먼저 설명한다.
          </p>
          <p>
            모델이 다르면 두 벡터의 숫자 개수가 같아도 좌표축의 뜻이 다르다. 모델을 바꿀 때 기존 문서를 다시 임베딩해야 하는 까닭이다. 거리가 가깝다는 사실도 학습한 관계 안에서만 뜻이 있을 뿐, 사실성이나 최신성을 보증하지 않는다.
          </p>
        </div>
        <TermBreakdown
          title="좌표가 준비된 뒤 붙이는 이름"
          description="같은 공간이라는 조건부터 확인한 뒤에 검색 용어를 붙인다."
          items={[
            { term: "임베딩 모델", description: "원문을 고정 길이 좌표로 바꾸는 함수다.", example: "q-17 → 실수 768개", boundary: "모델·전처리·버전 가운데 하나라도 달라지면 같은 좌표계라는 계약이 깨진다." },
            { term: "임베딩 공간", description: "질의 벡터와 문서 벡터가 함께 놓이는 d차원 좌표계다.", example: "d=768이면 좌표 하나가 실수 768개다.", boundary: "가까움은 모델이 배운 유사성일 뿐 정답 자체가 아니다." },
            { term: "밀집 검색", description: "단어가 일치하는지가 아니라 벡터 거리로 후보를 찾는다.", example: "표현이 달라도 뜻이 가까우면 후보에 들 수 있다.", boundary: "정확한 식별자나 고유 명칭은 단어 검색이 더 강할 때가 있다." },
          ]}
        />
      </section>

      <section id="exact-vs-approximate-nn" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">정확 검색은 100만 개 전부</h2>
      <ShortExplainer spec={EXACT_SHORT} />
        <ExplainedFormula
          question="정확 검색은 q-17 한 건에 거리를 몇 번 계산할까?"
          idea="가장 가까운 문서를 놓치지 않으려면 색인 안의 모든 문서 벡터와 질의 벡터 사이의 거리를 계산해야 한다."
          formula={String.raw`C_{exact}=N`}
          annotatedFormula={String.raw`C_{exact}=\underbrace{N}_{\text{색인 안의 모든 문서}}=1{,}000{,}000`} mobileFormula={String.raw`\begin{gathered}C_{exact}=\underbrace{N}_{\text{색인 안의 모든 문서}}\\[8pt]=1{,}000{,}000\end{gathered}`}
          operations={[
            { expression: String.raw`distance(q,d_i)`, annotation: ["q-17과 i번째 문서 사이의 거리를 계산한다.", "거리 기준은 L2·내적·코사인 가운데 색인 계약과 같은 것을 써야 한다."] },
            { expression: String.raw`\operatorname{topk}_{i\in[1,N]}`, annotation: ["거리 100만 개에서 가장 작은 값들을 고른다.", "고른 거리 기준 안에서는 진짜 최근접을 놓치지 않는다."] },
          ]}
          terms={[
            { symbol: "N", name: "문서 벡터 수", description: "이 사례에서는 1,000,000개다." },
            { symbol: String.raw`C_{exact}`, name: "거리 비교 횟수", description: "질의 한 건에 벡터 단위 비교를 몇 번 하는지를 센다." },
          ]}
          assumptions={[
            "문서 벡터는 이미 만들어 색인에 넣었다고 가정한다.",
            "거리 계산 한 번 안에서 일어나는 성분 연산 768개는 비교 횟수와 따로 센다.",
          ]}
          interpretation="q-17 한 건마다 벡터 100만 개를 비교한다. 이 값은 연산량을 말해 줄 뿐이고, 실제 지연 시간은 하드웨어·메모리 배치·병렬화에 따라 달라진다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            근사 최근접 이웃 검색(ANN)은 이 전수 비교를 내려놓는다. 후보부터 줄이고 그 안에서만 거리를 재니 색인이 빠르고 작아지지만, 진짜 최근접이 후보에 없으면 놓치고 만다. 이 손실은 실제 정답 가운데 몇 개를 찾았는지 보는 재현율로 확인한다.
          </p>
        </div>
      </section>

      <section id="vector-database-and-index" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">저장 시스템과 비교 방법, 맡는 일이 다르다</h2>
      <ShortExplainer spec={DATABASE_SHORT} />
        <div className="grid gap-px bg-border p-px md:grid-cols-2">
          <div className="bg-background p-5">
            <p className="text-xs font-bold text-primary">벡터 데이터베이스</p>
            <p className="mt-2 text-base font-bold">벡터·메타데이터·갱신·필터·영속성 관리</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">문서가 추가되고 삭제될 때 어떤 데이터를 남길지, 필터 조건과 검색 API를 어떻게 내줄지를 맡는다.</p>
          </div>
          <div className="bg-background p-5">
            <p className="text-xs font-bold text-primary">벡터 색인</p>
            <p className="mt-2 text-base font-bold">실제 비교 대상을 정하는 자료구조</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">전수 비교, IVF 구역 선택, PQ 압축처럼 후보와 거리 계산을 어떻게 줄일지를 맡는다.</p>
          </div>
        </div>
        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            데이터베이스 하나가 색인 방식 여러 개를 제공하기도 하므로, 제품을 골랐다고 검색 비용과 재현율이 정해지는 것은 아니다. 거꾸로 FAISS 같은 색인 라이브러리가 벡터를 비교해 준다고 해서 사용자 권한, 영속성, 메타데이터 필터까지 딸려 오는 것도 아니다.
          </p>
        </div>

        <h3 id="ivf" className="mt-12 scroll-mt-20 text-xl font-bold">IVF, 가까운 구역만 열어 비교를 줄이기</h3>
        <CalculationWalkthrough
          title="IVF 비교 장부"
          question="1,000개 구역 중 10개만 열면 비교가 얼마나 줄까?"
          scope="N=1,000,000, nlist=1,000, nprobe=10이고 구역 크기가 모두 같다고 가정한다."
          steps={[
            { label: "전체 문서 세기", expression: "N = 1,000,000", result: "문서 1,000,000개", reason: "정확 검색이 비교하는 기준 수다." },
            { label: "구역 평균 크기 구하기", expression: "1,000,000 ÷ 1,000", result: "구역당 평균 1,000개", reason: "설명하기 쉽게 문서가 고르게 나뉜다고 둔다." },
            { label: "모든 구역 중심과 비교", expression: "nlist = 1,000", result: "중심 비교 1,000회", reason: "q-17에 가까운 구역을 고르려는 첫 비교다." },
            { label: "가까운 구역 10개 열기", expression: "10 × 1,000", result: "후보 비교 10,000회", reason: "고른 구역 안의 문서만 다시 비교한다." },
            { label: "두 비교 더하기", expression: "1,000 + 10,000", result: "총 11,000회", reason: "정확 검색 100만 회의 약 90.9분의 1이다." },
          ]}
          conclusion="설명용 평균으로 보면 1,000,000회가 11,000회로 준다. 다만 열어 본 구역 10개에 doc-104가 없으면 찾지 못한다."
          caveats={[
            "실제 구역 크기는 고르지 않아서 후보 수가 달라질 수 있다.",
            "비교 횟수만으로는 실제 지연 시간이나 처리량을 내다볼 수 없다.",
            "재현율은 데이터 분포와 nlist·nprobe를 함께 바꿔 가며 직접 재야 한다.",
          ]}
        />
        <ExplainedFormula
          question="IVF의 비교 수는 어떤 두 항으로 나뉠까?"
          idea="모든 구역 중심을 보는 비용에, 고른 구역 안의 문서를 보는 비용을 더한다."
          formula={String.raw`C_{ivf}=n_{list}+n_{probe}\cdot\frac{N}{n_{list}}`}
          annotatedFormula={String.raw`C_{ivf}=\underbrace{n_{list}}_{\text{구역 중심}}+\underbrace{n_{probe}\cdot\frac{N}{n_{list}}}_{\text{선택한 구역 안 문서}}`} mobileFormula={String.raw`C_{ivf}=\underbrace{n_{list}}_{\text{구역 중심}}+\underbrace{n_{probe}\cdot\frac{N}{n_{list}}}_{\substack{\text{선택한 구역}\\[2pt]\text{안 문서}}}`}
          operations={[
            { expression: String.raw`n_{list}`, annotation: ["q-17과 모든 중심의 거리를 잰다.", "이 결과로 구역 열 개를 고른다."] },
            { expression: String.raw`n_{probe}\cdot\frac{N}{n_{list}}`, annotation: ["가까운 구역 nprobe개를 연다.", "구역 안의 후보와 정확한 거리를 다시 계산한다."] },
          ]}
          terms={[
            { symbol: "N", name: "전체 문서 수", description: "색인에 들어 있는 벡터 수다." },
            { symbol: String.raw`n_{list}`, name: "구역 수", description: "학습할 때 벡터를 나눠 둔 중심의 개수다." },
            { symbol: String.raw`n_{probe}`, name: "열 구역 수", description: "질의할 때 실제로 뒤지는 구역의 개수다." },
          ]}
          assumptions={["구역마다 문서가 N/nlist개로 같다고 단순화했다.", "중심 비교 한 번과 문서 비교 한 번의 비용이 같다고 근사했다."]}
          interpretation="nprobe를 늘리면 진짜 최근접이 들어올 가능성이 커지지만 비교량도 함께 는다."
        />
        <AlgorithmBlock
          title="q-17을 IVF 색인에서 찾는 절차"
          input={["q: q-17의 768차원 벡터", "centroids: 구역 중심 1,000개", "lists: 구역별 문서 식별자", "nprobe: 10"]}
          steps={[
            { code: "centroid_distances = distance(q, centroids)", note: "q-17을 중심 1,000개와 비교한다." },
            { code: "selected = argsort(centroid_distances)[:10]", note: "가장 가까운 구역 10개만 고른다." },
            { code: "candidates = concat(lists[cell] for cell in selected)", note: "열린 구역 안의 문서 식별자를 후보로 모은다." },
            { code: "scored = distance(q, vectors[candidates])", note: "문서 거리는 후보 안에서만 계산한다." },
            { code: "return top_k(scored)", note: "doc-104가 후보에 있었다면 가까운 순서대로 돌려준다." },
          ]}
          output="선택된 구역 안에서 가장 가까운 문서 top-k"
        />

        <h3 id="pq" className="mt-12 scroll-mt-20 text-xl font-bold">PQ, 긴 벡터를 중심 번호 8개로</h3>
        <CalculationWalkthrough
          title="PQ 저장 장부"
          question="768차원 벡터 하나를 번호 8개로 바꾸면 얼마나 작아질까?"
          scope="성분은 float32 4바이트이고, m=8, 조각마다 중심은 k=256개를 쓴다."
          steps={[
            { label: "원본 크기 세기", expression: "768 × 4B", result: "3,072B", reason: "float32 성분 768개를 그대로 저장한 크기다." },
            { label: "벡터를 여덟 조각으로", expression: "768 ÷ 8", result: "조각당 96차원", reason: "조각마다 따로 둔 중심표로 근사한다." },
            { label: "중심 번호 크기 구하기", expression: "log₂(256) = 8bit", result: "번호 하나 1B", reason: "0부터 255까지는 8비트에 들어간다." },
            { label: "번호 여덟 개 저장", expression: "8 × 1B", result: "8B", reason: "원본 좌표를 버리고 조각별 중심 번호만 남긴다." },
            { label: "크기 비 구하기", expression: "3,072B ÷ 8B", result: "384배 축소", reason: "벡터 코드끼리만 견준 비율이다." },
          ]}
          conclusion="doc-104의 원본 벡터 3,072바이트가 8바이트 코드로 줄어든다. 그 대신 원본 거리가 아니라 중심을 거친 근사 거리를 계산하게 된다."
          caveats={[
            "문서 식별자, IVF 목록, 중심표, 데이터베이스 메타데이터의 저장량은 뺐다.",
            "384배는 이 매개변수에서 벡터 코드만 견준 값이지 시스템 전체의 압축률이 아니다.",
          ]}
        />
        <ExplainedFormula
          question="PQ 코드 크기는 무엇으로 정해질까?"
          idea="조각 수에 조각 하나의 중심 번호를 적는 비트 수를 곱한다."
          formula={String.raw`S_{pq}=\left\lceil\frac{m\cdot n_{bits}}{8}\right\rceil\text{B}`}
          annotatedFormula={String.raw`S_{pq}=\left\lceil\frac{\underbrace{m}_{\text{조각 수}}\cdot\underbrace{n_{bits}}_{\text{중심 번호 비트}}}{8}\right\rceil\text{B}`} mobileFormula={String.raw`S_{pq}=\left\lceil\frac{\underbrace{m}_{\text{조각 수}}\cdot\underbrace{n_{bits}}_{\substack{\text{중심 번호}\\[2pt]\text{비트}}}}{8}\right\rceil\text{B}`}
          operations={[
            { expression: String.raw`m\cdot n_{bits}`, annotation: ["모든 조각의 중심 번호에 드는 비트를 더한 값이다.", "k=256이면 nbits=8이다."] },
            { expression: String.raw`\lceil bits/8\rceil`, annotation: ["비트 수를 바이트 수로 바꾼다.", "나머지 비트가 있으면 한 바이트를 더 쓴다."] },
          ]}
          terms={[
            { symbol: "m", name: "조각 수", description: "768차원을 나눠 얻는 부분 벡터의 개수다." },
            { symbol: String.raw`n_{bits}`, name: "번호당 비트 수", description: "조각별 중심을 가리키는 코드의 폭이다." },
            { symbol: String.raw`S_{pq}`, name: "벡터 코드 크기", description: "원본 벡터 대신 저장하는 바이트 수다." },
          ]}
          assumptions={["d는 m으로 나누어떨어진다.", "중심표와 문서 식별자의 저장량은 식에서 뺐다."]}
          interpretation="m=8, nbits=8이면 벡터 하나의 PQ 코드는 8바이트다."
        />
        <PqLookupTableViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            검색할 때는 q-17의 조각마다 중심표와의 거리를 먼저 계산해 작은 조회표를 만든다. 후보 문서의 코드 여덟 개로 이 표를 찾아 더하면 원본 벡터를 되살리지 않고도 근사 거리가 나오는데, 이를 비대칭 거리 계산이라고 부른다.
          </p>
        </div>
      </section>

      <section id="embedding-normalization-and-metric" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">거리 기준에 앞서 벡터 길이부터</h2>
        <VectorMetricEquivalenceViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            코사인 유사도는 두 벡터의 내적을 길이의 곱으로 나눈 값이다. 모든 벡터의 길이를 미리 1로 맞춰 두면 분모가 1이라 내적과 코사인 유사도가 같아진다. 이때 제곱 L2 거리는 <code>2 − 2·cosine</code>이어서 L2의 오름차순과 코사인의 내림차순도 같은 순서가 된다.
          </p>
          <p>
            반면 정규화하지 않은 내적은 방향에 더해 길이의 영향까지 받는다. 임베딩이 어떤 거리 기준으로 학습됐는지 확인하지 않고 색인 기준만 바꾸면 순위 계약이 달라진다. 일반적인 증명은 <Link to="/cs/ai/triplet-metric-learning#geometry">정규화된 임베딩의 기하</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="evidence" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">공식 구현과 원 논문이 말하는 계산의 경계</h2>
      <ShortExplainer spec={EVIDENCE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            FAISS의 현재 공식 색인 문서는 Flat의 벡터당 크기를 <code>4 × d</code>바이트로 설명하고, IVF가 <code>nprobe</code>개 목록을 고른다고 명시한다. 코사인 검색은 미리 정규화한 벡터에 내적 색인을 쓰는 방식으로 잇는다.
          </p>
          <p>
            설치 기준을 고정해 확인한 FAISS v1.15.1 소스에서는 <code>d % M == 0</code>을 검사하고, PQ 코드 크기를 <code>(nbits × M + 7) / 8</code>로 계산한다. 그러니 지금 구현이 조각당 8·12·16비트만 받는다고 단정해서는 안 된다. 실제 지원 범위는 쓰려는 릴리스 소스와 GPU·CPU 경로를 따로 확인해야 한다.
          </p>
        </div>
        <div id="paper-pq" className="not-prose my-8 scroll-mt-24">
          <CitationBlock source="Jégou, Douze, Schmid · Product Quantization for Nearest Neighbor Search (TPAMI 2011)" citeKey={1} href="https://doi.org/10.1109/TPAMI.2010.57">
            벡터를 부분 벡터로 나눠 따로따로 양자화하는 PQ, 비대칭 거리 계산, IVF와 결합한 IVFADC를 제안한다. 논문의 재현율과 검색 시간은 저자가 SIFT·GIST 자료에서 보고한 범위다.
          </CitationBlock>
        </div>
        <div id="source-faiss-indexes" className="not-prose my-8 scroll-mt-24">
          <CitationBlock source="FAISS v1.15.1 · IndexIVF.h / ProductQuantizer.cpp" citeKey={2} href="https://github.com/facebookresearch/faiss/tree/v1.15.1" type="code">
            릴리스 v1.15.1에서 IVF의 nlist·nprobe 필드, PQ의 차원 분할 검사, code_size 계산을 확인했다. 공식 위키는 개념 설명에 쓰고, 릴리스를 고정한 근거는 이 소스 태그를 따른다.
          </CitationBlock>
        </div>
      </section>

      <section id="failure-boundary" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">후보 줄이기와 거리 압축, 실패는 따로 생긴다</h2>
      <ShortExplainer spec={FAILURE_SHORT} />
        <div className="grid gap-px bg-border p-px md:grid-cols-3">
          {[
            ["정확 검색", "고른 거리 기준에서 최근접을 놓치지 않는다.", "그 대신 N개를 모두 비교하는 비용은 그대로다."],
            ["IVF", "열 구역 바깥의 문서는 비교하지 않는다.", "doc-104의 구역을 고르지 못하면 뒤 단계에서는 되살릴 수 없다."],
            ["PQ", "원본 대신 중심 번호로 거리를 근사한다.", "후보 안에서도 가까운 두 문서의 순서가 뒤바뀔 수 있다."],
          ].map(([label, role, boundary]) => (
            <div key={label} className="bg-background p-5">
              <p className="text-xs font-bold text-primary">{label}</p>
              <p className="mt-2 text-sm font-semibold leading-6">{role}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{boundary}</p>
            </div>
          ))}
        </div>
        <div className="prose prose-neutral mt-6 max-w-none dark:prose-invert">
          <p>
            비교 횟수가 90.9분의 1이고 코드가 384분의 1이라는 계산만으로 검색이 그만큼 빨라진다고 말할 수는 없다. 실제 지연 시간, 처리량, 재현율, 메모리 사용량은 같은 데이터와 하드웨어에서 재야 한다. 제품 선택, 운영 SLO, 장애 복구는 이 개념 글의 범위 밖이고 실무 글에서 따로 다룬다.
          </p>
        </div>
        <ContentBoundary article="vector-search-and-ann-indexes" />
        <EmbeddingMapReturn current="vector-index" />
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">검색 경로를 다시 예측해 보자</h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>q-17과 문서를 서로 다른 모델로 임베딩했는데 둘 다 768차원이다. 거리를 비교해도 될까? (답: 3절)</p>
          <p>nprobe를 10에서 30으로 늘리면 비교량과, doc-104가 들어올 가능성은 각각 어느 쪽으로 움직일까? (답: 5절 IVF)</p>
          <p>IVF가 doc-104의 구역을 열었더라도 PQ 때문에 1위가 바뀔 수 있을까? (답: 8절)</p>
          <p>3,072바이트가 8바이트가 됐다면 데이터베이스 저장 공간 전체도 정확히 384분의 1이 될까? (답: 5절 PQ)</p>
        </div>
      </section>
    </div>
  );
}
