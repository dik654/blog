import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import EmbeddingPathLocator, { EmbeddingMapReturn } from "../sentence-embeddings/EmbeddingPathLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EC_SERIAL } from "./viz/sections.shorts";
import { EmbeddingArtifactViz } from "../sentence-embeddings/viz/ModernSentenceEmbeddingViz";
import TokenBudgetViz from "./viz/TokenBudgetViz";
import IndexSizeViz from "./viz/IndexSizeViz";
import QdrantOperations from "./QdrantOperations";

export default function EmbeddingServingContractArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Embedding model은 checkpoint 하나가 아니다</h2>
      <EmbeddingArtifactViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">
            같은 checkpoint를 불러도 query prefix를 빼거나 tokenizer revision을 바꾸거나 normalization을 끄면 다른 vector 공간이 된다.
            더 위험한 쪽은 document index는 예전 설정으로 두고 query server만 새 설정으로 바꾸는 경우다. 요청은 성공하는데 서로 다른 좌표계를 비교하는
            셈이라 검색 품질이 조용히 무너진다.
          </p></div>
      <TermBreakdown title="한 generation에 함께 묶을 artifact" items={[
        { term: "Checkpoint revision", description: "Encoder weight와 config의 정확한 version이다." },
        { term: "Serialization contract", description: "Query·passage prefix, instruction 위치, language, special-token 규칙이다.", boundary: "보기 좋게 꾸민 prompt가 아니라 training input의 일부다." },
        { term: "Pooling contract", description: "CLS·mean·last token, mask, normalization을 결정하는 vector 생성 규칙이다." },
        { term: "Index generation", description: "Corpus snapshot을 특정 encoder·serialization·pooling·dimension·dtype로 변환한 검색 artifact 세대다.", example: "g42 receipt가 corpus c17과 encoder e9를 함께 가리킨다." },
      ]} />
      <ContentBoundary article="embedding-serving-contract" />
      <EmbeddingPathLocator current="serving-contract" />
    </section>

    <section id="serialization" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">같은 text도 query냐 passage냐에 따라 다르게 직렬화할 수 있다</h2>
      <ShortExplainer spec={EC_SERIAL} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>E5 계열처럼 training에서 <code>query:</code>와 <code>passage:</code> prefix를 쓴 checkpoint는 배포에서도 두 역할을 지켜야 한다. 질문 “연차 규정?”은 <code>query: 연차 규정?</code>으로, 문서 “연차는 15일”은 <code>passage: 연차는 15일</code>로 들어간다.</p><p>
            반대로 prefix를 학습하지 않은 model에 이 문자열을 복사한다고 같은 효과가 생기지는 않는다. Model card가 요구한 문구·위치·language·document-
            side 적용 여부까지 정확한 artifact로 관리한다.
          </p></div>
      <div id="paper-e5" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="Wang et al. — E5" href="https://arxiv.org/abs/2212.03533">Heterogeneous weak pairs의 contrastive pretraining과 supervised fine-tuning, query·passage role prefix를 결합한 연구다. E5의 prefix를 다른 family에 붙인다고 결과까지 옮겨 오는 것은 아니다.</CitationBlock></div>
    </section>

    <section id="truncation" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Maximum length는 원문 길이가 아니라 직렬화가 끝난 token 예산이다</h2>
      <TokenBudgetViz />
      <ExplainedFormula question="Instruction과 special token이 먼저 자리를 쓰면 본문 자리는 얼마나 남을까?" idea={<p>
            전체 encoder limit에서 special token과 instruction token을 먼저 뺀다. 그러고 나서 남은 content budget과, 원문 token 수 가운데
            실제로 남긴 수의 비율을 따로 계산한다.
          </p>} formula={String.raw`L_{\rm content}^{\max}=L_{\max}-L_{\rm special}-L_{\rm instruction},\quad \kappa_i=L_{{\rm kept},i}/L_{{\rm content},i}`} annotatedFormula={String.raw`\begin{aligned}L_0&=\underbrace{L_{\max}-L_{\rm special}}_{\substack{\text{자동 token 자리}\\\text{먼저 예약}}}\\L_{\rm content}^{\max}&=\underbrace{L_0-L_{\rm instruction}}_{\substack{\text{instruction 자리도 빼고}\\\text{본문 예산만 남김}}}\\L_{{\rm kept},i}&=\underbrace{\min(L_{{\rm content},i},L_{\rm content}^{\max})}_{\text{예산 안의 token만 유지}}\\\kappa_i&=\underbrace{L_{{\rm kept},i}/L_{{\rm content},i}}_{\text{원문 대비 보존 비율}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}L_0=\underbrace{L_{\max}-L_{\rm special}}_{\substack{\text{자동 token 자리}\\[2pt]\text{먼저 예약}}}\\[9pt]L_{\rm content}^{\max}=\underbrace{L_0-L_{\rm instruction}}_{\substack{\text{instruction 자리도 빼고}\\[2pt]\text{본문 예산만 남김}}}\\[9pt]L_{{\rm kept},i}\\[8pt]=\underbrace{\min(L_{{\rm content},i},L_{\rm content}^{\max})}_{\text{예산 안의 token만 유지}}\\[9pt]\kappa_i=\underbrace{L_{{\rm kept},i}/L_{{\rm content},i}}_{\text{원문 대비 보존 비율}}\end{gathered}`} operations={[
        { expression: String.raw`L_{\max}-L_{\rm special}`, annotation: ["전체 좌석에서 자동 token 자리를 빼고", "사용 가능한 입력 예산을 계산"] },
        { expression: String.raw`-L_{\rm instruction}`, annotation: ["role instruction이 소비한 자리도 빼서", "본문용 예산만 남김"] },
        { expression: String.raw`\min(L_{\rm content},L_{\rm content}^{\max})`, annotation: ["원문 길이와 남은 예산 중 작은 값을 골라", "실제로 유지할 token 수를 제한"] },
        { expression: String.raw`L_{\rm kept}/L_{\rm content}`, annotation: ["보존 token을 원문 token으로 나눠", "문서 규모가 다른 retention을 비교"] },
      ]} terms={[
        { symbol: String.raw`L_{\max}`, name: "Encoder limit", description: "Runtime가 허용하는 전체 input token 수다." },
        { symbol: String.raw`L_{\rm instruction}`, name: "Instruction length", description: "Role·task prompt가 차지하는 token 수다." },
        { symbol: String.raw`\kappa_i`, name: "Content retention", description: "문서 i 원문 중 encoder가 실제로 본 token 비율이다." },
      ]} assumptions={["Checkpoint와 같은 tokenizer·normalizer·special-token insertion을 쓴다.", "Truncation side와 chunking rule을 고정한다.", "Token 보존 비율이 answer evidence 보존 확률과 같다고 가정하지 않는다."]} interpretation="Limit 512, special 2, instruction 30이면 content budget은 480이다. 800-token 문서의 retention은 .6인데, 정답이 뒤쪽에 있으면 앞부분 480 token만 남기고 뒤를 잘라 내는 head truncation으로 핵심 evidence를 전부 잃을 수 있다." />
    </section>

    <section id="index-artifact" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">Index 크기와 배포 세대를 함께 기록한다</h2>
      <IndexSizeViz />
      <ExplainedFormula question="문서 vector의 원자료와 실제 ANN index는 각각 얼마나 차지할까?" idea={<p>
            문서 수마다 dimension 개수만큼 scalar를 저장하니, scalar 하나가 차지하는 byte를 곱하면 raw
            payload가 된다. 실제 index에는 ANN graph와 운영 metadata가 더해진다.
          </p>} formula={String.raw`S_{\rm raw}=Mdb,\quad S_{\rm index}=S_{\rm raw}+S_{\rm ANN}+S_{\rm meta}`} annotatedFormula={String.raw`\begin{aligned}N&=\underbrace{M\times d}_{\substack{\text{vector 행·열을 곱해}\\\text{scalar 수 계산}}}\\S_{\rm raw}&=\underbrace{N\times b}_{\substack{\text{scalar 수에 byte를 곱해}\\\text{원자료 크기 계산}}}\\S_{\rm search}&=\underbrace{S_{\rm ANN}+S_{\rm meta}}_{\substack{\text{검색 구조와}\\\text{운영 metadata 추가}}}\\S_{\rm index}&=\underbrace{S_{\rm raw}+S_{\rm search}}_{\text{실제 index 예산}}\end{aligned}`} operations={[
        { expression: String.raw`M\times d`, annotation: ["vector 행 수와 dimension 열 수를 곱해", "저장할 scalar 총개수를 계산"] },
        { expression: String.raw`(Md)\times b`, annotation: ["scalar 수에 dtype byte를 곱해", "raw payload를 byte로 변환"] },
        { expression: String.raw`S_{\rm raw}+S_{\rm ANN}+S_{\rm meta}`, annotation: ["원자료와 검색 구조·운영 metadata를 더해", "실제 배포 index 예산을 구성"] },
      ]} terms={[
        { symbol: "M", name: "Indexed vectors", description: "Document 또는 chunk vector 수다." },
        { symbol: "d", name: "Embedding dimension", description: "Vector 하나의 scalar 성분 수다." },
        { symbol: "b", name: "Bytes per component", description: "FP32=4, FP16=2, int8 payload≈1 byte다." },
        { symbol: String.raw`S_{\rm ANN},S_{\rm meta}`, name: "Index overhead", description: "검색 구조와 ID·revision·replica의 추가 저장량이다." },
      ]} assumptions={["Dense raw payload 계산이며 allocator와 filesystem overhead는 따로 잰다.", "Quantization·dimension 변경 뒤 같은 retrieval validation을 다시 수행한다.", "Query server와 index가 같은 generation receipt를 확인한 뒤에 traffic을 받는다."]} interpretation="1천만×1,024×2 bytes는 raw 20.48GB다. 실제 index RSS와 disk는 이보다 클 수도, compression으로 작을 수도 있으니 build 결과를 receipt에 실측값으로 남긴다." />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            Release 시점에는 입력에서 index까지의 호환성을 generation ID 하나로 기록한다. 앞쪽에는 checkpoint
            revision, tokenizer, prefix, pooling, normalization, max length, dimension과 dtype이 들어가고, 뒤쪽에는
            corpus snapshot, ANN parameters와 실제 index 크기가 들어간다.
          </p><p>
            Query encoder와 index가 같은 ID를 확인하지 못하면 요청을 받지 않는다. 검색 품질이 조용히 무너지게 두기보다
            불일치를 바로 드러내는 편이 안전하다.
          </p></div>
    </section>
    <QdrantOperations />
    <EmbeddingMapReturn current="serving-contract" />
  </div>;
}
