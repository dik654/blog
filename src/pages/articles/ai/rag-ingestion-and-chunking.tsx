import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  RagIngestionLocator,
  RagIngestionReturn,
} from "./rag-ingestion-and-chunking/RagIngestionLocator";
import RagIngestionAndChunkingViz from "./rag-ingestion-and-chunking/viz/RagIngestionAndChunkingViz";
import OverlapBoundaryViz from "./rag-ingestion-and-chunking/viz/OverlapBoundaryViz";
import SemanticThresholdViz from "./rag-ingestion-and-chunking/viz/SemanticThresholdViz";
import RevisionSwapViz from "./rag-ingestion-and-chunking/viz/RevisionSwapViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PARSING_SHORT } from "./rag-ingestion-and-chunking/viz/parsing.shorts";
import { CONTEXTUAL_SHORT } from "./rag-ingestion-and-chunking/viz/contextual.shorts";
import { BASIS_SHORT } from "./rag-ingestion-and-chunking/viz/basis.shorts";

export default function RagIngestionAndChunkingArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문서 한 건이 검색 단위가 되기까지
        </h2>
        <RagIngestionAndChunkingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            환불 규정이 v16에서 v17로 바뀌었다고 해 보자. 파일을 다시 올리는 것으로는 모자란다. 질문은 v17을 검색해야 하고, 답의 인용은 v17 원문의 정확한 위치를 가리켜야 하며, v16에서 파생된 chunk는 더는 검색되지 않아야 한다.
          </p>
          <p>
            RAG 파이프라인 글에서 본 전체 경로 가운데 질문이 오기 전에 돌아가는 부분만 열어 본다. 원문을 구조 있는 element로 바꾸고, 검색 단위로 나누고, 필요한 문맥을 보태 색인 작업에 넘기기까지다.
          </p>
          <p>
            계속 추적할 사례는 <strong>policy-v17 → element e-037 → chunk
            c-8f31 → index-v42</strong>이다. ID와 개수는 동작을 설명하려고 둔 가정이며 실제 측정값이 아니다. Embedding 모델 선택과 후보 검색은 여기서 정하지 않는다.
          </p>
        </div>
        <ContentBoundary article="rag-ingestion-and-chunking" />
        <RagIngestionLocator />
      </section>

      <section id="parsing" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">구조 보존</h2>
      <ShortExplainer spec={PARSING_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            PDF에서 글자를 읽었다고 파싱이 끝난 것은 아니다. 제목 계층, 문단 순서, 표의 머리글과 행의 관계, 페이지와 원문 offset을 함께 보존해야 뒤 단계가 “이 문장은 어디에서 왔는가”에 답할 수 있다.
          </p>
          <p>
            예를 들어 e-037이 <code>환불 &gt; 예외</code> 아래의 1180~1540 문자 구간이라고 적어 두면, 나중에 생긴 c-8f31을 원문 §4.2로 되돌릴 수 있다. 문자열만 남기면 그 문장이 어느 revision의 어느 표·문단에서 나왔는지 잃어버린다.
          </p>
          <p>
            표 셀을 어떤 순서로 복원하고 스캔 PDF의 layout을 어떻게 읽는지는
            <Link to="/cs/ai/document-parsing-and-table-extraction">
              문서 구조 파싱 글
            </Link>
            에서 더 깊이 다루고, 여기서는 파서의 출력 계약만 쓴다.
          </p>
        </div>
        <TermBreakdown
          title="파서가 다음 단계에 넘기는 최소 기록"
          description="본문 내용과, 원문으로 돌아갈 좌표를 따로 보존한다."
          items={[
            {
              term: "Element",
              description: "제목·문단·표처럼 구조와 종류를 가진 파싱 결과다.",
              example: "e-037 · paragraph · heading_path=환불/예외.",
              boundary: "텍스트가 같아도 revision이나 위치가 다르면 다른 element다.",
            },
            {
              term: "Provenance",
              description: "파생 데이터가 어느 원문에서 나왔는지 되짚는 기록이다.",
              example: "source=policy, revision=v17, page=7, offset=1180:1540.",
              boundary: "파일 이름만으로는 내용 변경과 같은 이름의 재업로드를 가려내지 못한다.",
            },
          ]}
        />
      </section>

      <section id="chunking" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">고정 경계</h2>
        <OverlapBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            고정 길이 분할은 chunk 하나의 최대 길이와, 다음 chunk가 다시 담을 길이를 정한다. 1,000 token 문서를 size 500, overlap 50으로 자르면 시작점이 450 token씩 앞으로 간다.
          </p>
        </div>
        <ExplainedFormula
          question="1,000-token 문서에서는 chunk가 몇 개 나올까?"
          idea="첫 chunk를 만든 뒤, 아직 덮지 못한 길이를 stride로 몇 번 더 가야 하는지 셈한다."
          formula={String.raw`N=\begin{cases}1,&L\le s\\1+\left\lceil\dfrac{L-s}{s-o}\right\rceil,&L>s\end{cases}`}
          annotatedFormula={String.raw`N=\begin{cases}1,&\underbrace{L\le s}_{\text{한 chunk 안에 들어감}}\\1+\left\lceil\underbrace{\dfrac{L-s}{s-o}}_{\text{남은 길이 ÷ stride}}\right\rceil,&L>s\end{cases}`} mobileFormula={String.raw`\begin{gathered}N=\\[8pt]\begin{cases}1,&\underbrace{L\le s}_{\substack{\text{한 chunk}\\[2pt]\text{안에 들어감}}}\\1+\left\lceil\underbrace{\dfrac{L-s}{s-o}}_{\substack{\text{남은 길이}\\[2pt]\text{÷ stride}}}\right\rceil,&L>s\end{cases}\end{gathered}`}
          operations={[
            {
              expression: String.raw`s-o`,
              annotation: ["500−50=450", "다음 시작점이 전진하는 stride"],
            },
            {
              expression: String.raw`L-s`,
              annotation: ["1,000−500=500", "첫 chunk가 덮고 남은 길이"],
            },
            {
              expression: String.raw`1+\left\lceil 500/450\right\rceil`,
              annotation: ["첫 chunk 1개에 두 번의 전진을 더해", "총 3개"],
            },
          ]}
          terms={[
            { symbol: "L", name: "문서 길이", description: "같은 tokenizer로 센 전체 token 수다." },
            { symbol: "s", name: "chunk size", description: "chunk 하나의 최대 token 수다." },
            { symbol: "o", name: "overlap", description: "이웃한 chunk가 함께 담는 token 수다." },
            { symbol: "N", name: "chunk 수", description: "끝의 짧은 조각까지 넣은 결과 개수다." },
          ]}
          assumptions={[
            "0 ≤ overlap < chunk size이고, 길이는 같은 tokenizer의 token 단위다.",
            "문장·표·제목 경계는 보지 않고 길이만으로 자르는 설명용 계산이다.",
            "마지막에 짧게 남은 구간도 chunk 하나로 센다.",
          ]}
          interpretation="시작점은 0, 450, 900이고 구간은 [0,500), [450,950), [900,1,000)이다. 480~530 문장은 두 번째 chunk에 온전히 들어가는데, overlap이 없으면 chunk 둘에 쪼개진다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            overlap은 경계에서 잃는 것을 줄일 뿐 없애지는 못한다. 경계를 가로지르는 span이 overlap보다 길거나, 표의 머리글과 행이 더 멀리 떨어져 있으면 어느 chunk에도 온전한 뜻이 남지 않을 수 있다.
          </p>
          <p>
            size를 키우면 더 많은 문맥이 한 덩어리에 남지만 서로 다른 주제가 섞일 수 있다. size를 줄이면 후보가 촘촘해지는 대신 조건과 예외가 갈라지고, 저장하고 검색할 chunk 수도 늘어난다. 그러니 “500과 50이 정답”이 아니라 평가 질문과 문서 구조에 맞춰 견줘야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="size를 키우면 정답 근거도 늘 더 잘 남을까?"
          preview="그렇지 않다. 경계 손실은 줄어도, 관계없는 문장이 섞인 큰 chunk가 검색 후보에서 밀리면 최종 문맥에는 끝내 들어가지 못한다."
        >
          <p>
            분할 단계에서는 원문 span이 chunk에 들어갔는지 확인할 수 있다. 검색과 문맥 조립을 거쳐 실제 답변 입력에 남았는지는 RAG 파이프라인 글의
            <Link to="/cs/ai/rag-pipeline#evaluation">단계별 평가</Link>에서 따로 잰다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="semantic-chunking" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">의미 경계</h2>
        <SemanticThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            의미 기반 분할은 일정한 token 위치 대신, 이웃한 문장 묶음의 embedding 거리가 크게 벌어지는 곳을 경계 후보로 삼는다. chunk 길이는 제각각이지만 화제가 바뀌는 곳에서 나눌 수 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            LlamaIndex의 <code>SemanticSplitterNodeParser</code>는
            <code>buffer_size</code>만큼 문장을 묶어 견주고, 이웃 묶음 사이의 cosine dissimilarity가 정한 percentile을 넘으면 node를 나눈다. 지금 공식 API 문서의 기본값은 buffer 1, percentile 95다. 구현의 기본값일 뿐 모든 한국어 문서에 맞는 최적값은 아니다.
          </p>
          <p>
            이 방식은 문장 분리와 추가 embedding 계산이 필요하다. 표나 코드처럼 문장 유사도만으로는 구조를 설명하기 어려운 자료라면, 제목과 표 경계부터 보존하는 구조 기반 분할이 더 중요할 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="두 경계가 보는 신호"
          items={[
            {
              term: "Fixed-size",
              description: "같은 길이와 overlap 규칙으로 시작 위치를 계산한다.",
              example: "0·450·900 token에서 시작한다.",
              boundary: "내용이 바뀌는 곳과 상관없이 잘릴 수 있다.",
            },
            {
              term: "Semantic",
              description: "이웃 문장 묶음의 의미 거리가 큰 곳을 찾는다.",
              example: "거리 분포의 95 percentile을 넘는 경계를 고른다.",
              boundary: "추가 모델 계산과, 언어마다의 문장 분리 품질에 기댄다.",
            },
          ]}
        />
      </section>

      <section id="contextual-retrieval" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">문맥 보충</h2>
      <ShortExplainer spec={CONTEXTUAL_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            “요청 뒤 7일 안에 가능합니다”라는 chunk만 보면 무엇을 요청했다는 것인지 알기 어렵다. Contextual Retrieval은 문서 전체를 참고해 만든 짧은 설명을 chunk 앞에 붙이고, 그 텍스트를 embedding과 BM25 색인의 입력으로 쓴다.
          </p>
          <p>
            Anthropic의 예에서 contextual text는 보통 50~100 token이다. 공식 자기보고 실험에서 top-20 검색 실패율은 5.7%에서 contextual embedding으로 3.7%, contextual BM25까지 더하면 2.9%, reranking까지 더하면 1.9%로 낮아졌다. 그 데이터셋·모델·검색 설정에서 나온 결과여서, 우리 문서에서도 같은 폭으로 줄어든다는 뜻은 아니다.
          </p>
          <p>
            검색용 prefix와 인용할 원문은 따로 보존해야 한다. prefix가 잘못 만들어지거나 나중에 생성 모델을 바꾸더라도 raw chunk와 원문 위치는 그대로 확인할 수 있어야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="의미 기반 분할과 문맥 prefix는 같은 기능일까?"
          preview="아니다. 앞의 것은 어디서 자를지를 정하고, 뒤의 것은 잘린 조각만으로는 알 수 없는 배경을 검색 입력에 보탠다."
        >
          <p>
            fixed-size든 semantic chunking이든 잘린 조각은 문서 전체의 맥락을 잃을 수 있다. contextual prefix는 그 뒤에 필요하면 붙이는 별도 파생물이다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="pipeline" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">증분 반영</h2>
        <RevisionSwapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            원문 revision을 키로 삼으면 바뀐 문서만 다시 처리할 수 있다. 그런데 새 chunk가 준비되기 전에 이전 chunk를 지우면 검색 공백이 생기고, 새것만 더하면 v16과 v17이 함께 검색된다. 그래서 staging manifest를 검증한 뒤에 active alias를 바꾸고 이전 revision을 검색에서 뺀다.
          </p>
        </div>
        <AlgorithmBlock
          title="policy-v17 수집에서 active index 반영까지"
          input={[
            "source=policy/refund, revision=v17, content_hash=7a2…, ACL=employee",
            "parser·splitter·contextualizer·embedding 설정 버전",
            "현재 active manifest=index-v41",
          ]}
          steps={[
            {
              code: "if manifest.has(source, revision, config_hash): return existing_receipt",
              note: "같은 원문과 같은 설정이 다시 들어오면 중복 파생물을 만들지 않는다.",
            },
            {
              code: "elements = parse(source_blob, keep=[heading, table, page, offset])",
              note: "텍스트와 함께, 원문으로 돌아갈 구조와 위치를 보존한다.",
            },
            {
              code: "chunks = split(elements, size=500, overlap=50)",
              note: "chunk마다 source revision, element ID, offset, 분할 설정을 붙인다.",
            },
            {
              code: "search_text = contextualize(chunk); keep(raw_text, search_text)",
              note: "문맥 보충을 쓴다면 검색용 텍스트와 인용할 원문을 나눠 둔다.",
            },
            {
              code: "upsert(staging_index, embed(search_text), metadata)",
              note: "Embedding 작업은 source·revision·ACL·설정 checksum이 담긴 payload를 받는다.",
            },
            {
              code: "validate(staging_manifest); swap_alias(); tombstone(v16_chunks)",
              note: "새 revision이 완전한지 확인한 뒤 공개하고, 이전 파생물은 검색에서 뺀다.",
            },
          ]}
          output="index-v42 manifest와 source→element→chunk→vector lineage, 이전 revision tombstone"
        />
      </section>

      <section id="official-basis" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">근거</h2>
      <ShortExplainer spec={BASIS_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            수치와 API 기본값은 아래 공식 자료의 범위에서만 썼다. 실제 chunk 크기와 경계 방식은 우리 문서와 질문 집합에서 따로 평가해야 한다.
          </p>
        </div>
        <div id="paper-anthropic" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Anthropic · Contextual Retrieval"
            citeKey={1}
            href="https://www.anthropic.com/research/contextual-retrieval"
            type="code"
          >
            chunk마다 짧은 설명을 원문 앞에 붙여 contextual embedding과 BM25 색인을 만드는 방법, prompt caching 비용 가정, top-20 실패율 5.7→3.7→2.9→1.9%라는 자기보고 실험의 범위를 확인했다.
          </CitationBlock>
        </div>
        <div id="paper-langchain" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="LangChain TextSplitter · Python reference v1.1.2"
            citeKey={2}
            href="https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter"
            type="code"
          >
            chunk_size·chunk_overlap·length_function·add_start_index가 분할 결과를 결정한다는 지금의 공식 API 계약을 확인했다. 기본값을 여기서 권장값으로 쓰지는 않았다.
          </CitationBlock>
        </div>
        <div id="paper-llamaindex" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="LlamaIndex · SemanticSplitterNodeParser API"
            citeKey={3}
            href="https://docs.llamaindex.ai/en/stable/api_reference/node_parsers/semantic_splitter/"
            type="code"
          >
            buffer_size와 breakpoint_percentile_threshold가 이웃 문장 묶음의 cosine dissimilarity로 node 경계를 정하며, 지금 문서의 기본값이 각각 1과 95임을 확인했다.
          </CitationBlock>
        </div>
      </section>

      <RagIngestionReturn />
    </div>
  );
}
