import ShortExplainer from "@/components/viz/ShortExplainer";
import { GRID_SPEC, LINEAR_SPEC, SOURCE_SPEC } from "./document-parsing-and-table-extraction/viz/sections.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import DocumentParsingAndTableExtractionViz from "./document-parsing-and-table-extraction/viz/DocumentParsingAndTableExtractionViz";
import OcrPathsViz from "./document-parsing-and-table-extraction/viz/OcrPathsViz";
import ReadingOrderViz from "./document-parsing-and-table-extraction/viz/ReadingOrderViz";
import TableChunkBoundaryViz from "./document-parsing-and-table-extraction/viz/TableChunkBoundaryViz";
import TableLinesViz from "./document-parsing-and-table-extraction/viz/TableLinesViz";

/**
 * 문서 구조 파싱: layout·reading order·OCR·표 추출과 linearization
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function DocumentParsingAndTableExtractionArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표와 다단 문서에서 뜻을 지키는 것: layout·읽는 순서·표 구조
        </h2>
        <DocumentParsingAndTableExtractionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            3열 표 하나를 읽어 보자. 첫 헤더 행에는 <code>지표</code>와 <code>colspan=2</code>인 <code>2024</code>가 있고, 둘째 행은 <code>Q1·Q2</code>, 데이터 행은 <code>매출·120·150</code>이다. 병합 정보를 버리면 2024가 어느 두 숫자를 덮는 상위 헤더인지 사라진다.
          </p>
          <h3>표를 글자로만 옮기면 어떤 정보가 사라질까</h3>
          <ol>
            <li><code>2024 Q1 Q2 매출 120 150</code>이라는 pure text만 남아도 셀 관계를 항상 복원할 수 있을까?</li>
            <li><code>colspan=2</code>인 2024를 한 칸으로 두어도 모든 행의 열 개수가 같을까?</li>
            <li>512-token 경계에서 헤더와 데이터 행이 갈라져도 뒤 chunk의 숫자는 뜻을 지킬까?</li>
          </ol>
          <p>
            세 답은 모두 <strong>아니다</strong>. 병합 셀을 실제 grid로 펼치고 다단 헤더를 열별로 합친 다음, 행마다 헤더를 반복하거나 표를 통째로 지켜야 숫자 120과 150의 의미가 남는다.
          </p>
        </div>
        <ContentBoundary article="document-parsing-and-table-extraction" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PDF·HTML 문서를 그냥 pure text로 뽑으면 다단 레이아웃은 읽는 순서가 뒤섞이고 표는 셀 경계를 잃는다. 구조가 있는 문서라면 layout을 분석하고 읽는 순서를 복원해야 뜻이 살아 있는 텍스트가 나온다.
          </p>
          <p>
            따라갈 길은 하나의 파이프라인이다. PDF·HTML에서 layout을 나눠 reading order를 복원하고, 이미지 문서는 OCR로 읽는다. 그다음 표 영역을 찾아 구조를 인식한 뒤, 정규화와 linearization을 거쳐 LLM이 읽을 수 있는 형태로 바꾼다.
          </p>
          <p>
            표 셀 복원과 스캔 문서의 layout 분석은 <Link to="/cs/ai/rag-ingestion-and-chunking#parsing">RAG ingestion</Link> 글의 parsing 단계에서 미뤄 둔 세부다. 그 글은 결과로 나온 텍스트를 고정 길이나 문장 경계로 나누는 chunking을 다루고, 여기서는 chunking에 앞서 문서를 구조화하는 일만 본다.
          </p>
        </div>
      </section>

      <section id="layout-and-order" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          영역을 나누는 layout parsing, 순서를 정하는 reading order
        </h2>
        <ReadingOrderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Layout parsing은 문서를 title·paragraph·table 같은 영역으로 나누고, reading order detection은 그 영역을 사람이 실제로 읽는 순서대로 세운다. 둘을 합쳐 문서의 전체 구조를 뽑아내는 과정이 document structure extraction이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PDF에 저장된 텍스트 순서는 화면에 보이는 순서와 다를 수 있다. 2단 컬럼 페이지에서 왼쪽 문단이 끝나기도 전에 오른쪽 컬럼으로 건너뛰면, 왼쪽 문장과 오른쪽 문장이 그대로 이어 붙어 전혀 다른 문장이 된다.
          </p>
          <p>
            PyMuPDF에서는 get_text(sort=True) 옵션으로 텍스트를 좌상단에서 우하단 순서로 다시 정렬하거나, blocks·dict 형식으로 블록 좌표를 받아 reading order를 직접 계산할 수 있다. 다만 이미지·표 영역이 섞인 페이지는 좌표만으로 복원하면 여전히 어긋나기도 한다.
          </p>
          <p>
            PDF parsing이 읽는 것은 페이지 안 문자·선·이미지의 좌표다. HTML parsing은 태그 구조를 요소의 부모·자식 관계를 담은 트리, 곧 DOM tree로 바꾼다. 태그에 계층이 있어 PDF보다 순서를 복원하기 쉽지만 rowspan·colspan 같은 표 셀 구조는 HTML에서도 따로 해석해야 한다.
          </p>
        </div>
        <TableLinesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PDF 안의 표는 pdfplumber가 그래픽 선이나 단어 정렬이 암시하는 선을 찾아, 그 교차점을 셀 경계로 잡는 방식으로 감지한다. 이 감지 결과가 다음 절에서 다룰 table extraction의 입력이다.
          </p>
        </div>
        <TermBreakdown
          title="문서 구조를 이루는 여섯 개념"
          description="영역 나누기, 순서 정하기, 포맷별 원소 읽기는 서로 다른 단계다."
          items={[
            { term: "Document Structure Extraction", description: "Layout parsing과 reading order를 합쳐 문서 전체 구조를 뽑는 과정.", example: "제목·문단·표 영역을 나눈 뒤 읽는 순서로 정렬.", boundary: "영역 분류가 틀리면 순서를 아무리 잘 정해도 구조는 잘못된다." },
            { term: "Layout Parsing", description: "문서를 title·paragraph·table 같은 영역으로 나눈다.", example: "페이지 하나를 제목 1개·본문 3개·표 1개 영역으로 분류.", boundary: "사이드바처럼 영역 경계가 애매한 디자인에서는 오분류가 늘어난다." },
            { term: "Reading Order Detection", description: "나뉜 영역을 사람이 읽는 순서로 세운다.", example: "2단 컬럼에서 왼쪽 컬럼 전체 다음 오른쪽 컬럼 순서로 정렬.", boundary: "표·그림이 섞인 복잡한 레이아웃은 좌표만으로 순서를 잡으면 어긋날 수 있다." },
            { term: "PDF Parsing", description: "페이지 안 문자·선·이미지의 좌표를 읽어 낸다.", example: "pdfplumber로 선의 교차점을 찾아 표 셀 경계로 사용.", boundary: "스캔 이미지 PDF에는 문자 좌표 자체가 없어 OCR이 먼저 필요하다." },
            { term: "HTML Parsing", description: "태그 구조를 DOM tree로 바꾼다.", example: "&lt;table&gt;&lt;tr&gt;&lt;td&gt; 태그를 부모·자식 노드로 변환.", boundary: "태그 계층이 있어도 rowspan·colspan 속성은 따로 해석해야 한다." },
            { term: "DOM Tree", description: "HTML 요소를 부모·자식 관계로 나타낸 트리 구조.", example: "document 노드 아래 html→body→table→tr→td 순서의 계층.", boundary: "CSS로 재배치할 수 있어서 트리 순서가 눈에 보이는 순서와 늘 같지는 않다." },
          ]}
        />
      </section>

      <section id="ocr" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문자를 읽는 OCR, 위치까지 구조에 묶는 layout-aware OCR
        </h2>
        <OcrPathsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            OCR(광학 문자 인식)은 스캔 이미지나 사진 속 문자를 인식해 텍스트로 바꾸는 기술이다. 일반 OCR은 문자열만 뽑아낼 뿐, 그 문자가 원래 어느 영역, 이를테면 제목이었는지 표였는지는 버린다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            스캔한 표 이미지를 일반 OCR로 읽으면 셀마다 있던 숫자가 "2024 Q1 120 Q2 150"처럼 한 줄로 이어지고, 문자열만으로는 어느 숫자가 어느 열에 속했는지 알 수 없다.
          </p>
          <p>
            Layout-aware OCR은 layout parsing으로 영역부터 나누고, 그 bounding box 좌표를 쥔 채 문자를 인식해 원래 영역·셀에 이어 붙인다. Unstructured 라이브러리의 hi_res 전략이 이 순서로 동작하며, ocr_only 전략은 layout 분석 없이 이미지 전체를 텍스트로만 읽는다.
          </p>
          <p>
            그렇다고 문자 인식 자체가 더 정확해지는 것은 아니다. 글자가 틀리는 문제와 글자가 어느 구조에 속하는지 모르는 문제는 원인이 달라서 따로 풀어야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="OCR 전략 auto·hi_res·ocr_only는 언제 무엇을 고를까?"
          preview="레이아웃 정보가 필요하면 hi_res, 스캔 이미지 전체를 빠르게 텍스트로만 뽑으면 ocr_only, 문서 종류를 모르면 auto가 알맞다."
        >
          <p>
            auto 전략은 PDF에 이미 텍스트 layer가 있으면 OCR을 건너뛰고, 스캔 이미지처럼 텍스트 layer가 없을 때만 OCR 경로로 자동 전환한다. 문서 대부분이 born-digital PDF라면 불필요한 OCR 호출이 줄어든다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="table-structure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표 영역을 찾는 일과 셀 구조를 되살리는 일
        </h2>
        <ShortExplainer spec={GRID_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Table extraction은 문서에서 표가 있는 영역을 찾고, table structure recognition은 그 안의 행·열, 병합 셀(rowspan·colspan), 헤더 위치까지 복원한다. 영역만 찾고 구조를 복원하지 않으면 표는 그냥 줄글 덩어리가 된다.
          </p>
          <p>
            Microsoft의 Table Transformer는 표 100만 개로 만든 PubTables-1M 데이터셋에서 셀 위치를 보는 GriTS_Top 0.9849, 셀 내용까지 정확히 맞아야 하는 AccCon 0.8243을 냈다. 전체 기준이라 병합 셀 표만 따로 잰 값은 아니지만, 위치보다 내용까지 맞히기가 더 어렵다는 점은 드러난다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            rowspan은 한 셀이 아래로 여러 행에 걸치는 병합, colspan은 옆으로 여러 열에 걸치는 병합이다. 헤더 1행에는 "지표"와 colspan=2인 "2024" 두 셀뿐이고, "지표"가 rowspan=2로 2행까지 걸쳐 2행은 "Q1"·"Q2" 두 셀, 데이터 행은 "매출·120·150" 세 칸인 표를 생각해 보자.
          </p>
          <p>
            병합을 무시하면 1행과 2행은 2칸, 데이터 행은 3칸이라 열 개수부터 어긋난다. "2024"를 colspan만큼 두 칸으로, "지표"를 rowspan만큼 2행까지 펼쳐야 두 헤더 행도 3칸이 된다. 그제야 "2024"가 "Q1"·"Q2" 두 칸과 짝지어지고 "매출" 행의 120·150이 제 열에 놓인다.
          </p>
          <p>
            이렇게 표 위쪽에 여러 행으로 쌓인 헤더가 multi-level header다. 하나의 flat header로 합치려면 각 헤더 셀을 colspan만큼 실제 열 개수로 펼친 뒤, 같은 열에 속한 여러 행의 텍스트를 위에서 아래로 이어 붙여 "2024 Q1" 같은 열 이름 하나를 만든다.
          </p>
        </div>
        <TermBreakdown
          title="표 구조 인식을 이루는 여섯 개념"
          description="영역 찾기와 그 안의 셀·병합·헤더 구조 복원은 난이도가 다른 작업이다."
          items={[
            { term: "Table Extraction", description: "문서에서 표가 있는 영역을 찾는다.", example: "페이지에서 표 bounding box 1개를 검출.", boundary: "영역만 찾을 뿐 셀 구조까지 복원하지는 않는다." },
            { term: "Table Structure Recognition", description: "표 영역 안 행·열·헤더 위치를 복원한다.", example: "GriTS_Top 0.9849, AccCon 0.8243(PubTables-1M 기준).", boundary: "위치 정확도가 높아도 셀 내용까지 맞히는 정확도는 더 낮다." },
            { term: "rowspan", description: "한 셀이 아래로 여러 행에 걸치는 병합.", example: "'지표' 헤더 셀이 2개 행에 걸쳐 표시.", boundary: "펼치지 않으면 아래 행의 열 개수가 줄어든 것처럼 보인다." },
            { term: "colspan", description: "한 셀이 옆으로 여러 열에 걸치는 병합.", example: "'2024' 헤더 셀이 'Q1'·'Q2' 두 열에 걸쳐 표시.", boundary: "펼치지 않으면 데이터 행과 헤더 행의 열 개수가 어긋난다." },
            { term: "Multi-Level Header", description: "여러 행에 걸쳐 쌓인 헤더 구조.", example: "1행 '2024', 2행 'Q1'·'Q2'로 이뤄진 2단 헤더.", boundary: "행을 그대로 이어 붙이면 헤더가 데이터처럼 취급될 수 있다." },
            { term: "Merged Cell Expansion", description: "병합 셀을 실제 열 개수만큼 펼쳐 되돌리는 작업.", example: "colspan=2 셀 하나를 같은 값의 두 셀로 복제.", boundary: "펼치는 규칙을 잘못 적용하면 없던 열이 생기거나 값이 중복될 수 있다." },
          ]}
        />
      </section>

      <section id="table-normalization" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          규격을 맞추는 normalization, 글로 옮기는 linearization
        </h2>
        <ShortExplainer spec={LINEAR_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Table normalization은 인식된 표의 병합 셀을 모두 펼치고 헤더를 한 행으로 합쳐, 모든 행의 열 개수가 같은 사각형 테이블을 만든다. 이 규격화가 끝나야 표를 markdown이나 문장으로 옮기는 linearization을 적용할 수 있다.
          </p>
          <p>
            Row-level representation은 각 행을 "열 이름=값" 나열로 바꿔, 행 하나가 독립된 문장처럼 읽히게 만든다. 앞의 매출 행이라면 "매출: 2024 Q1=120, 2024 Q2=150"처럼 열 이름을 값에 직접 붙인다.
          </p>
          <p>
            LLM이 읽을 linearization은 크게 두 갈래다. Markdown 표는 "| 지표 | 2024 Q1 | 2024 Q2 |"처럼 표 모양을 그대로 두어 열 사이 관계가 한눈에 보이고, row-level 문장은 행마다 열 이름을 반복해 행 하나만 떼어도 뜻이 통한다.
          </p>
          <p>
            Markdown 표는 헤더가 맨 위 한 줄뿐이라 chunk 경계에서 잘리면 뒤쪽 행에 숫자만 남는다. Row-level 문장은 어느 chunk에 들어가도 뜻을 지키지만, 같은 이름이 행마다 반복돼 전체 크기가 markdown보다 커진다.
          </p>
        </div>
        <AlgorithmBlock
          title="PDF에서 linearized 표까지 이어지는 구조 파싱 파이프라인"
          input={[
            "원본 PDF 또는 HTML 문서",
            "layout 모델 또는 태그 구조(DOM tree)",
            "표 구조 인식 모델(예: Table Transformer)",
            "linearization 방식 선택(markdown | row-level)",
          ]}
          steps={[
            { code: "regions = detect_layout(page)", note: "Layout parsing이 페이지를 title·paragraph·table 같은 영역으로 나눈다." },
            { code: "order = sort_reading_order(regions)", note: "Reading order detection이 영역 좌표를 사람이 읽는 순서로 정렬한다." },
            { code: "text = ocr_if_scanned(order)", note: "스캔 문서라면 layout-aware OCR이 영역 좌표를 유지한 채 문자를 인식한다." },
            { code: "table_boxes = detect_tables(order)", note: "Table extraction이 표로 분류된 영역만 따로 찾는다." },
            { code: "cells = recognize_structure(table_boxes)", note: "Table structure recognition이 rowspan·colspan·헤더 위치를 복원한다." },
            { code: "grid = normalize(expand_merged_cells(cells))", note: "병합 셀·multi-level header를 펼쳐 열 개수가 같은 사각형 grid를 만든다." },
            { code: "text_out = linearize(grid, mode)", note: "고른 방식(markdown | row-level)으로 표를 LLM이 읽을 텍스트로 바꾼다." },
          ]}
          output="위치·순서·구조가 보존된 문서 텍스트와 표별 linearized 텍스트"
        />
      </section>

      <section id="metadata-and-chunking" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          출처 정보가 남아야 안전한 chunking
        </h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Table metadata는 표 하나에 붙는 페이지 번호·좌표·원본 파일·컬럼 이름 같은 부가 정보다. 이것이 없으면 linearize한 텍스트만 남아, 어느 문서 몇 페이지의 표인지 되짚을 수 없다.
          </p>
          <p>
            Document provenance는 추출한 표 값을 원본의 정확한 위치에 잇는 계약이며, 페이지·bounding box·파일 버전까지 이어져야 답을 검증할 수 있다. Unstructured는 표를 chunk로 나눌 때 원본 요소를 metadata.orig_elements 필드에 남겨 두어 페이지 번호와 좌표를 나중에 다시 조회하게 한다.
          </p>
          <p>
            Structure-preserving chunking은 구조가 있는 블록을 따로 다뤄, 표나 다단 레이아웃을 고정 길이·문장 경계 규칙으로 자르지 않고 표 전체나 적어도 행 단위로 나눈다. Unstructured의 chunking은 표 요소를 다른 요소와 절대 합치지 않으며, 최대 크기를 넘으면 표 전용 TableChunk로만 나눈다.
          </p>
        </div>
        <TableChunkBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            고정 길이 512 token 규칙을 표에 그대로 대면 헤더 행은 앞 chunk에 남고 데이터 행 절반은 다음 chunk로 넘어가, 뒤 chunk만 읽는 검색은 숫자의 열을 알 수 없다. 표를 한 chunk에 통째로 두거나, 쪼개더라도 row-level representation처럼 행마다 헤더를 반복하면 조각마다 뜻이 남는다.
          </p>
          <p>
            표가 아닌 일반 본문의 chunk size·overlap·semantic chunking은{" "} <Link to="/cs/ai/rag-ingestion-and-chunking#chunking">RAG ingestion</Link> 글에서 다룬다. 여기서는 표·다단 레이아웃이 그 규칙 앞에서 예외가 되어야 하는 이유만 본다.
          </p>
        </div>
        <TermBreakdown
          title="Metadata·provenance·chunking의 역할 구분"
          items={[
            { term: "Table Metadata", description: "표에 붙는 페이지·좌표·파일·컬럼 이름 같은 부가 정보.", example: "page_number=12, coordinates, source_file='manual.pdf'.", boundary: "metadata가 최신 문서 버전을 가리키는지는 따로 확인해야 한다." },
            { term: "Document Provenance", description: "추출 값을 원본 위치까지 이어 검증할 수 있게 하는 계약.", example: "orig_elements로 chunk 하나에서도 원본 페이지·좌표 재조회.", boundary: "provenance가 있어도 원본 자체의 정확성까지 보장하지는 않는다." },
            { term: "Structure-Preserving Chunking", description: "구조가 있는 블록을 표·행 단위로만 나눈다.", example: "512 token 규칙 대신 표를 통째로 하나의 chunk로 유지.", boundary: "표를 통째로 두면 chunk 크기 상한을 넘는 큰 표는 별도의 TableChunk 분할이 필요하다." },
          ]}
        />
      </section>

      <section id="sources" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          근거의 두 갈래: 공식 도구 문서와 표 구조 인식 논문
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Layout parsing과 reading order, OCR 전략의 근거는 Unstructured·pdfplumber·PyMuPDF의 공식 문서다.
          </p>
          <p>
            표 구조 인식의 정확도 수치는 PubTables-1M(Table Transformer)과 TableFormer 논문에서 가져왔다.
          </p>
          <p>
            Table metadata·provenance와 structure-preserving chunking은 Unstructured의 chunking 문서를 근거로 삼았다.
          </p>
        </div>
        <div id="paper-unstructured-partition" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Unstructured.io · Partitioning (core-functionality docs)"
            citeKey={1}
            href="https://docs.unstructured.io/open-source/core-functionality/partitioning"
            type="code"
          >
            PDF·HTML·이미지를 Title·NarrativeText·Table 같은 element로 나누는 partition 함수를 정의한다. 표는 text_as_html metadata로 HTML 구조를 보존하고, OCR은 auto·hi_res·ocr_only 세 전략 중에서 고른다.
          </CitationBlock>
        </div>
        <div id="paper-pdfplumber" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="jsvine · pdfplumber (공식 저장소)"
            citeKey={2}
            href="https://github.com/jsvine/pdfplumber"
            type="code"
          >
            그래픽 선이나 단어 정렬이 암시하는 선의 교차점을 셀 경계로 잡는 lines·text·explicit 세 표 감지 전략과, layout·sort 옵션으로 페이지 읽기 순서를 보존하는 텍스트 추출 방법을 정의한다.
          </CitationBlock>
        </div>
        <div id="paper-pymupdf" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="PyMuPDF · Text Extraction Recipes (공식 문서)"
            citeKey={3}
            href="https://pymupdf.readthedocs.io/en/latest/recipes-text.html"
            type="code"
          >
            다단 PDF에서 텍스트 저장 순서와 시각 순서가 달라지는 문제를 get_text(sort=True)와 blocks·dict 좌표 기반 재정렬로 푸는 방법을 설명한다.
          </CitationBlock>
        </div>
        <div id="paper-pubtables1m" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Smock, Pesala, Abraham · PubTables-1M: Towards Comprehensive Table Extraction From Unstructured Documents (CVPR 2022)"
            citeKey={4}
            href="https://arxiv.org/abs/2110.00061"
          >
            표 100만 개 규모의 데이터셋을 정규화 절차로 만들고, transformer 기반 객체 탐지 모델 하나로 표 탐지·구조 인식·기능 분석을 커스터마이징 없이 수행한다. 구조 인식 모델의 보고값은 위치 기준 GriTS_Top 0.9849, 내용까지 맞아야 하는 AccCon 0.8243이다.
          </CitationBlock>
        </div>
        <div id="paper-tableformer" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Nassar, Livathinos, Lysak, Staar · TableFormer: Table Structure Understanding With Transformers (CVPR 2022)"
            citeKey={5}
            href="https://arxiv.org/abs/2203.01017"
          >
            Transformer 기반 디코더로 표 구조를 HTML(rowspan·colspan 포함)로 예측하고 PDF에서 셀 내용을 직접 추출한다. TEDS 점수는 단순 표에서 91%→98.5%, 병합 셀·다단 헤더가 있는 복잡한 표에서 88.7%→95%로 보고된다.
          </CitationBlock>
        </div>
        <div id="paper-unstructured-chunking" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Unstructured.io · Chunking (core-functionality docs)"
            citeKey={6}
            href="https://docs.unstructured.io/open-source/core-functionality/chunking"
            type="code"
          >
            Table element는 다른 element와 절대 결합하지 않고, 최대 크기를 넘으면 TableChunk로만 분할한다. metadata.orig_elements 필드에 원본 요소(페이지 번호·좌표)를 보존해 chunk 뒤에도 조회할 수 있게 한다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          표를 만든 다음의 chunk size·overlap·contextual retrieval은{" "} <Link to="/cs/ai/rag-ingestion-and-chunking#chunking">RAG ingestion</Link> 글에서, 그 chunk가 retrieval·generation에 쓰이는 모습은{" "} <Link to="/cs/ai/rag-pipeline#chunking">RAG 파이프라인</Link> 글에서 이어 볼 수 있다.
        </p>
      </section>
    </div>
  );
}
