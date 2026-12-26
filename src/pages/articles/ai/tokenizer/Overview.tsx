import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TokenPipelineViz from "./viz/TokenPipelineViz";
import EmbeddingTableViz from "./viz/EmbeddingTableViz";
import { COMPAT_SHORT } from "./viz/compat.shorts";
import { UNITS_SHORT } from "./viz/units.shorts";

const PROSE = "prose prose-neutral dark:prose-invert max-w-none";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Tokenizer는 raw text와 model checkpoint 사이의 interface다</h2>
      <TokenPipelineViz />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          Language model은 화면에 보이는 문자열을 직접 읽지 않는다. tokenizer가 문자열을 정규화하고 경계를 나눈 뒤 vocabulary에서 token을 골라 정수 ID로 바꾸면, model은 그 ID가 가리키는 embedding row부터 계산한다. tokenizer 파일과 model weight는 따로 바꿔 끼울 수 있는 부품처럼 보이지만 실제로는 버전까지 함께 맞아야 하는 하나의 계약이다.
        </p>
        <p>먼저 text를 세는 단위부터 구분해야 한다. 사람이 한 글자로 보는 grapheme, Unicode code point, UTF-8 byte는 개수가 서로 다를 수 있고, 같은 글자도 NFC와 NFD에서는 code point 열이 다르게 표현된다.</p>
      </div>
      <ShortExplainer spec={UNITS_SHORT} />
      <div className={PROSE}>
        <p>
          이 차이가 낯설다면 <Link to="/cs/ai/text-unicode-encoding">문자·Unicode·UTF-8 정본 글</Link>에서 bit와 byte부터 확인할 수 있다. NFKC는 폭이나 위첨자 같은 compatibility 차이를 합쳐 주므로 검색에는 유용하지만, code나 식별자처럼 원문을 그대로 복원해야 하는 작업에서는 의미 있는 차이까지 지울 수 있다.
        </p>
        <p>
          <a href="https://www.unicode.org/reports/tr15/" target="_blank" rel="noreferrer">Unicode normalization 규격</a>은 canonical equivalence와 compatibility equivalence를 구분한다. normalizer를 바꾸면 token 수만이 아니라 원문 offset, span label, exact round-trip도 달라질 수 있으므로 목적에 맞는 보존 계약을 먼저 정한다.
        </p>
        <h3 id="token-id-embedding-matrix" className="scroll-mt-20">Token ID는 vocabulary 색인이고 embedding matrix는 그 표다</h3>
        <p className="leading-7">
          tokenizer는 고정한 vocabulary 안에서 token마다 정수 색인을 매긴다. 이것이 token ID다. vocabulary가 128,000개 항목이면 ID는 0부터 127,999까지이고, 같은 문자열이라도 tokenizer 버전이 바뀌면 다른 ID를 받을 수 있다.
        </p>
      </div>
      <EmbeddingTableViz />
      <div className={PROSE}>
        <p className="leading-7">
          model은 이 ID를 lookup으로 바꾼다. V×d 크기의 학습 가능한 표인 embedding matrix에서 행(row) 하나를 꺼내는 일이다.
        </p>
        <p className="leading-7">
          vocabulary 128,000, d_model 4096, FP16(원소당 2 byte)이면 embedding matrix 하나는 128,000×4,096×2byte=10억 4,857만 6천 byte, 약 0.98 GiB다. input embedding과 output head weight를 공유하지 않으면(untied) 같은 크기가 한 번 더 필요하다.
        </p>
        <p className="leading-7">
          그래서 같은 ID 42107이 tokenizer A에서는 &quot;▁안녕하세요&quot;를, tokenizer B에서는 다른 token을 가리킬 수 있다. ID는 특정 embedding matrix의 특정 row를 가리키는 주소이고 숫자 자체에는 의미가 실려 있지 않다. tokenizer와 model checkpoint는 버전까지 정확히 맞아야 같은 의미로 계산된다.
        </p>
      </div>
      <ShortExplainer spec={COMPAT_SHORT} />
      <ExplainedFormula
        question="Tokenizer 효율을 길이가 다른 corpus와 언어 사이에서 어떻게 비교할까?"
        idea={<>생성된 token 수를 원문 byte 수로 나누면 별도 word segmenter 없이 여러 script·code·URL을 같은 분모에서 비교할 수 있다. 반대로 bytes per token은 값이 클수록 더 압축됐다는 뜻이다.</>}
        formula={String.raw`\begin{aligned}\operatorname{TPB}&=N_{\mathrm{tok}}/N_{\mathrm{byte}}\\\operatorname{BPT}&=N_{\mathrm{byte}}/N_{\mathrm{tok}}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\operatorname{TPB}&=\underbrace{N_{\mathrm{tok}}/N_{\mathrm{byte}}}_{\text{byte당 token, 작을수록 압축}}\\\operatorname{BPT}&=\underbrace{N_{\mathrm{byte}}/N_{\mathrm{tok}}}_{\text{token당 byte, 클수록 압축}}\end{aligned}`}
        operations={[
          { expression: String.raw`N_{\mathrm{tok}}/N_{\mathrm{byte}}`, annotation: ["encode한 token 수를 원문 byte 수로 나눈다", "word segmenter 없이 script·code·URL을", "같은 byte 분모로 비교한다"] },
          { expression: String.raw`N_{\mathrm{byte}}/N_{\mathrm{tok}}`, annotation: ["같은 비율의 역수로, token 하나가", "평균 몇 byte를 덮는지 센다", "token이 적다고 의미 단위가 더 좋은 것은 아니다"] },
        ]}
        terms={[
          { symbol: "N_{\\mathrm{tok}}", name: "encoded length", description: "special token을 포함할지 제외할지 미리 고정한 token 수다." },
          { symbol: "N_{\\mathrm{byte}}", name: "raw byte length", description: "normalizer를 적용하기 전과 후 중 어느 text를 분모로 썼는지 밝혀 둔다." },
        ]}
        assumptions={["같은 production corpus slice와 truncation·special-token 규칙으로 비교한다.", "평균만 보지 않고 언어·domain별 p50/p95와 최악 사례를 함께 본다."]}
        interpretation="token 수가 적으면 context와 attention 비용에는 유리할 수 있지만 의미 단위가 더 좋다는 보장은 없다. downstream 품질, fallback, vocabulary parameter 비용은 따로 평가해야 한다."
      />
    </section>
  );
}
