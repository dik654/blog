import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import { articleHref } from "@/lib/routes";
import {
  StructuredGenerationLocator,
  StructuredGenerationMapReturn,
} from "../shared/StructuredGenerationLocator";
import DecodingMaskStepViz from "./viz/DecodingMaskStepViz";
import DerivationStepsViz from "./viz/DerivationStepsViz";
import {
  FormalLanguageViz,
  MembershipViz,
  PrefixHandoffViz,
  StructureRulesViz,
} from "./viz/ModernGrammarViz";
import XGrammarCheckSplitViz from "./viz/XGrammarCheckSplitViz";

export default function GrammarConstrainedGenerationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <span id="alphabet" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">1. 다섯 기호로 배열 한 줄 만들기</h2>
        <FormalLanguageViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모델이 <code>[0</code>까지 쓰고 다음에 <code>1</code>을 쓸 확률을 가장 높게 매겼다고 하자(가정).
            배열에 0이나 1을 한 자리씩 쓰고 원소 사이에 쉼표를 넣기로 했다면 그대로 <code>1</code>을 붙일 수 있을까?
            지금은 배열을 닫거나 쉼표를 넣어야 한다. 다음 기호를 뽑기 전에 이 둘만 남기면 처음부터 형식을 지킬 수 있다.
          </p>
          <p>
            무엇을 남길지 알려면 먼저 어떤 문자열을 허용할지 정해야 한다. 쓸 수 있는 기호는
            두 대괄호와 숫자 0, 숫자 1, 쉼표로 한정하고 공백은 쓰지 않기로 하자.
            이 기호들을 순서대로 이어 만든 문자열 중에서 규칙에 맞는 것만 모은 집합이 <strong>형식 언어(formal language)</strong>다.
          </p>
        </div>
        <TermBreakdown
          title="기호 하나에서 허용한 문자열의 집합까지"
          items={[
            {
              term: "기호(symbol)",
              description: "주어진 규칙에서 더 쪼개지 않고 하나로 세는 표시다.",
              example: "여는 괄호 [, 숫자 0, 닫는 괄호 ]를 각각 기호 하나로 센다.",
              boundary: "문법의 기호 하나가 모델의 토큰 하나나 UTF-8의 한 바이트와 꼭 일치하지는 않는다.",
            },
            {
              term: "알파벳(alphabet) Σ",
              description: "이번 언어에서 쓸 수 있는 기호를 모은 유한 집합이다.",
              example: "여기서는 Σ = { [, ], 0, 1, 쉼표(,) }로 정했다.",
              boundary: "집합에서는 기호를 적은 순서가 중요하지 않다. 어느 기호를 쓸 수 있는지만 정한다.",
            },
            {
              term: "문자열(string)",
              description: "알파벳에서 고른 기호를 순서대로 유한 번 이어 만든다.",
              example: "[0]의 길이는 3이다. 아무 기호도 쓰지 않은 빈 문자열 ε의 길이는 0이다.",
              boundary: "같은 기호들을 써도 순서가 바뀌면 다른 문자열이 된다.",
            },
            {
              term: "언어(language) L",
              description: "정해 둔 규칙을 통과한 문자열만 모은 집합이다.",
              example: "이 배열 언어에는 [0]이 들어가고 ][는 들어가지 않는다.",
              boundary: "Σ*는 만들 수 있는 문자열을 전부 모은 집합이다. 그중 어디까지 L에 넣을지는 규칙에 달렸다.",
            },
          ]}
        />
        <StructuredGenerationLocator current="formal" />
        <ContentBoundary article="grammar-constrained-generation" />
      </section>

      <section id="string-language" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">2. 어느 문자열이 배열 규칙에 맞을까?</h2>
        <MembershipViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            정해 둔 기호만 써도 순서가 틀릴 수 있다. <code>[0]</code>은 기호 세 개를 순서대로 이은 길이 3의 문자열이고, <code>][</code>도 길이 2의 문자열이다. 길이 0인 빈 문자열 ε까지 이들 모두가 Σ*에 속한다.
            이 중에서 배열 규칙에 맞는 것만 남긴 L은 Σ*의 부분집합이다.
          </p>
          <p>
            규칙에 따라 입력을 읽는 구문 분석기(parser)는 <strong>주어진 문자열이 L에 속하는지</strong> 판정한다.
            이런 소속 여부를 영어로 membership이라 한다. 모델이 얼마나 그럴듯하게 여겼는지는 판정에 영향을 주지 않는다.
          </p>
          <ul>
            <li><code>[0]</code>은 배열을 열고 값 하나를 쓴 뒤 닫았으므로 받아들인다(accept).</li>
            <li><code>][</code>는 열기도 전에 닫으려 해서 첫 기호에서 거부한다(reject).</li>
            <li><code>[01</code>은 괄호도 닫히지 않았지만 그 전에 이미 <code>1</code>에서 어긋난다. <code>0</code> 뒤에 올 수 있는 기호는 <code>]</code>와 <code>,</code>뿐이다.</li>
          </ul>
          <p>
            같은 Σ를 두고도 규칙을 바꾸면 다른 언어를 만들 수 있다. 원래 규칙에는 빈 문자열이 들어갈 수 없다.
            여기에 ε도 허용하는 규칙을 더하면 새 언어는 ε와 <code>[0]</code>을 모두 받아들이지만 <code>][</code>는 여전히 거부한다.
            그렇다면 원래 규칙으로 <code>[0]</code>을 직접 만들어 보일 수도 있을까?
          </p>
        </div>
      </section>

      <section id="derivation" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">3. 시작 기호 S에서 [0]까지</h2>
        <DerivationStepsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            시작 기호 S를 <code>array</code>로 바꾸고 그 자리에 두 괄호와 값 하나를 넣는다.
            마지막으로 값 자리를 <code>0</code>으로 채우면 <code>S ⇒ array ⇒ [ value ] ⇒ [ 0 ]</code>이 된다.
            중간에 넣은 공백은 기호를 구별하기 위한 표시다. 실제 출력은 <code>[0]</code>이다.
          </p>
          <p>
            시작 기호에 규칙을 거듭 적용해 문자열을 만드는 과정을 <strong>유도(derivation)</strong>라고 한다.
            이 한 경로만 보여도 <code>[0]</code>이 허용한 언어에 속한다는 것을 알 수 있다.
            한편 <code>array → [ value ]</code>는 원소가 하나일 때 쓴 규칙이다. 여러 원소를 쓰려면 쉼표 뒤에 값을 더 놓을 수 있는 규칙도 있어야 한다.
          </p>
        </div>
        <TermBreakdown
          title="출력에 남는 기호와 더 바꿔야 할 자리"
          items={[
            {
              term: "단말 기호(terminal)",
              description: "전개가 끝났을 때 출력에 그대로 남는 기호다.",
              example: "이 문법에서는 [, ], 0, 1, 쉼표(,)가 단말 기호다.",
            },
            {
              term: "비단말 기호(nonterminal)",
              description: "다른 기호로 더 바꿔야 할 자리에 붙인 이름이다.",
              example: "array와 value는 전개 중에만 나타나고 완성된 배열에는 남지 않는다.",
            },
            {
              term: "생성 규칙(production)",
              description: "여기서는 비단말 기호 하나를 어떤 기호들의 열로 바꿀지 정한다.",
              example: "array → [ value ]를 적용한 뒤 value → 0으로 가운데 칸을 채운다.",
              boundary: "문법에 맞게 썼어도 입력의 뜻이 맞는지, 업무 규칙에 어긋나지는 않는지 따로 확인해야 한다.",
            },
          ]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 문법에서 한 문자열을 서로 다른 구문 트리로 유도할 수 있으면 그 문법은 모호하다.
            이때 문자열이 규칙에 맞는다는 사실만으로는 어느 해석을 택할지, 어떤 순서로 계산할지 정해지지 않는다.
            구문 분석기가 검사하는 것은 문자열을 이 문법으로 유도할 수 있느냐다. 다음 토큰을 거를 때도 그 가능성을 남겨 둬야 한다.
          </p>
        </div>
      </section>

      <section id="grammar-constrained-decoding" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">4. [0 뒤에 올 기호를 미리 거른다</h2>
        <DecodingMaskStepViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            완성된 문자열을 검사할 때는 시작 기호에서 그 문자열까지 유도할 수 있는지 묻는다.
            생성 도중이라면 질문이 조금 달라진다. 지금까지 만든 앞부분인 <strong>접두사(prefix)</strong>에 후보 하나를 붙이고도 규칙에 맞는 문자열로 끝낼 수 있을까?
          </p>
          <p>
            <code>[0</code>에 <code>]</code>를 붙이면 <code>[0]</code>이 완성된다. 쉼표를 붙인 <code>[0,</code>는 아직 덜 썼지만 뒤에 값과 닫는 괄호를 쓰면 된다.
            반면 <code>[01</code>은 그 뒤에 무엇을 더 써도 고칠 수 없다. 확률이 가장 높았던 <code>1</code>도 여기서 빠지는 이유다.
          </p>
          <p>
            기호를 고를 때마다 문법에 맞게 이어 갈 후보만 남기는 방식을 <strong>문법 제약 디코딩(grammar-constrained decoding)</strong>이라 한다.
            남은 둘 중에서 하나를 뽑는 쪽에 초점을 맞춰 같은 절차를 <strong>제약 샘플링(constrained sampling)</strong>이라고도 부른다.
          </p>
        </div>
        <TermBreakdown
          title="후보를 거를 때와 그중 하나를 뽑을 때"
          items={[
            {
              term: "문법 제약 디코딩",
              description: "다음 기호를 고르기 전에 지금까지 쓴 접두사에서 문법이 허용하는 후보를 찾는다.",
              example: "[0 뒤에는 ]와 쉼표(,)만 남긴다. 나머지 세 기호는 모두 제외한다.",
              boundary: "각 상태에서 허용한 기호를 구해 모델의 토큰과 연결하는 방법은 다음 글에서 이어진다.",
            },
            {
              term: "제약 샘플링",
              description: "같은 절차를 후보 중 하나를 뽑는 쪽에서 부르는 이름이다.",
              boundary: "금지한 후보만 제외하고 남은 확률을 같은 비율로 조정하면 허용한 후보끼리의 확률 순서는 바뀌지 않는다.",
            },
          ]}
        />
      </section>

      <section id="structured-decoding-taxonomy" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">5. 배열 안에 다시 배열을 넣어도 될까?</h2>
        <StructureRulesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금까지는 배열의 원소로 한 자리 숫자만 허용했다. 배열 안에 같은 모양의 배열을 몇 겹이든 넣을 수 있게 하면 어떨까?
            다음 기호를 거르는 원리는 같지만, 어떤 형식으로 규칙을 적는지에 따라 표현할 수 있는 구조가 달라진다.
            이렇게 생성 중에 출력 구조를 지키도록 후보를 제한하는 방법을 통틀어 <strong>구조화 디코딩(structured decoding)</strong>이라 한다.
          </p>
          <p>
            전화번호나 날짜처럼 자릿수가 정해진 형식은 정규표현식으로 적으면 유한한 상태만으로 빠르게 검사할 수 있다.
            반대로 괄호를 몇 겹까지 열지 미리 정하지 않으면 마지막에 몇 번 닫아야 하는지 유한한 상태만으로 기억할 수 없다.
            문맥 자유 문법(CFG)에서는 값 자리에 다시 배열을 놓도록 생성 규칙을 재귀적으로 적용해 이 중첩을 표현한다.
          </p>
          <p>
            출력이 JSON이라면 필드에 필요한 조건을 JSON 스키마로 적는 방법도 있다. 자료형은 <code>type</code>으로,
            객체에 꼭 있어야 할 필드는 <code>required</code>로 지정한다. 값이 0이나 1 중 하나여야 한다면 <code>enum</code>으로 두 값만 허용한다.
            디코더는 지원하는 조건을 문법 규칙으로 바꿔 후보를 거른다.
          </p>
        </div>
        <TermBreakdown
          title="규칙을 적는 형식과 검사 범위"
          items={[
            {
              term: "구조화 디코딩(Structured Decoding)",
              description: "규칙을 어떤 형식으로 적든 디코더가 직접 다음 후보를 제한한다.",
              boundary: "프롬프트에 원하는 형식을 써 두기만 하면 규칙을 어기는 후보도 뽑힐 수 있다.",
            },
            {
              term: "정규표현식 제약(Regex-Constrained Decoding)",
              description: "허용할 문자열을 정규표현식으로 적고 유한 오토마타로 검사한다.",
              example: "전화번호나 날짜처럼 길이가 정해진 패턴에 잘 맞는다.",
              boundary: "여기서 말하는 정규표현식은 유한 상태로 검사할 수 있는 범위다. 깊이에 상한이 없는 괄호 짝은 표현하지 못한다.",
            },
            {
              term: "문맥 자유 문법 제약(CFG-Constrained Decoding)",
              description: "생성 규칙을 재귀적으로 적용하면 깊이를 미리 정하지 않고도 중첩 구조를 검사할 수 있다.",
              boundary: "정규표현식보다 더 많은 구조를 표현하는 만큼 열린 구조를 기억하고 상태를 계산하는 비용이 늘 수 있다.",
            },
            {
              term: "JSON 스키마 제약(JSON Schema Decoding)",
              description: "지원하는 type, required, enum 등의 조건을 CFG 규칙으로 컴파일해 출력을 제한하는 방식이 있다.",
              boundary: "스키마 검사를 통과해도 값이 사실인지, 실행 권한이 있는지는 별도로 확인해야 한다.",
            },
          ]}
        />
      </section>

      <section id="xgrammar" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">6. XGrammar는 어떤 검사를 미리 해 둘까?</h2>
        <XGrammarCheckSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>[0</code> 뒤에 올 기호는 다섯 개만 검사하면 됐다. 모델이 한 번에 고르는 조각을 토큰이라 한다.
            어휘에 든 토큰이 수만 개라면 매번 모든 후보를 문법에 넣어 보느라 생성이 느려진다.
            문법 제약 디코딩 엔진인 XGrammar는 이 반복을 줄인다.
          </p>
          <p>
            배열 안에서 다른 배열을 열 때마다 나중에 돌아갈 위치를 쌓아 두는 곳이 스택이다.
            맨 위를 보면 현재 규칙에서 어디까지 왔는지 알 수 있다. <strong>그 위치만 알아도</strong> 허용 여부를 판정할 수 있는 토큰을
            논문에서는 문맥 독립 토큰(context-independent token)이라 부른다. XGrammar는 위치별로 허용과 거부를 미리 계산해 둔다.
          </p>
          <p>
            어떤 토큰은 지금 읽는 배열을 닫고도 뒤에 기호가 남는다. 남은 기호를 검사하려면 바깥 규칙으로 돌아가야 하므로 스택 아래까지 봐야 할 수 있다.
            이렇게 추가 정보가 필요한 소수의 문맥 의존 토큰(context-dependent token)만 생성 중에 다시 검사한다.
            여러 경로가 스택의 공통 부분을 함께 쓰면 푸시다운 오토마타가 재귀 규칙을 따라갈 때 스택을 통째로 복사하는 비용도 줄어든다.
          </p>
          <p>
            <a href="https://arxiv.org/pdf/2411.15100v3#page=4">XGrammar 논문 3.1절</a>에는 Llama-3.1과 JSON 문법을 쓴 실험이 나온다.
            저자들은 어휘 128k개 중 문맥 의존 토큰이 1,134개로 1% 미만이었다고 보고했다.
            위 그림의 40칸 중 4칸은 원리를 보이기 위한 값이다(가정). 모델과 토크나이저, 엔진과 벤치마크 조건이 바뀌어도 같은 배율로 빨라진다는 보장은 없다.
          </p>
        </div>
        <div id="paper-xgrammar" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            source="XGrammar: Flexible and Efficient Structured Generation Engine for Large Language Models"
            citeKey={1}
            href="https://arxiv.org/abs/2411.15100"
          >
            <p>
              저자들은 <a href="https://arxiv.org/pdf/2411.15100v3#page=4">그림 4</a>에서 미리 허용한 토큰과 미리 거부한 토큰,
              실행할 때 검사할 토큰을 구분한다. 이 중 마지막 부류만 스택 아래까지 확인해야 한다.
            </p>
            <p>
              <a href="https://arxiv.org/pdf/2411.15100v3#page=7">그림 7</a>에서는 여러 검사 경로가 스택을 공유하는 모습을 볼 수 있다.
              현재 시점의 경로끼리 공유할 뿐 아니라 이전 시점의 경로도 남겨 두므로 앞선 상태로 돌아갈 수 있다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="next" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">7. 다음 문자에서 다음 토큰으로</h2>
        <PrefixHandoffViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            접두사 <code>[0</code>과 그다음에 허용한 문자 <code>]</code>와 <code>,</code>를 얻었다.
            그런데 모델의 토큰 하나에는 문자가 여러 개 들어갈 수 있고, 유니코드 문자 하나를 UTF-8로 쓰는 데 여러 바이트가 들기도 한다.
            공백을 포함해 한 기호를 어떤 단위로 읽을지 정해야 한다. 토큰의 첫 문자만 검사하면 뒤에 붙은 금지 문자를 놓친다.
          </p>
          <p>
            <Link to={articleHref("ai", "grammar-tokenizer-decoding")}>문법과 토크나이저를 함께 컴파일하는 과정</Link>에서는
            현재 접두사에서 토큰을 마지막 바이트까지 읽어도 되는지 검사해 다음 토큰 후보를 정한다.
            그렇다면 몇 겹이나 열릴지 모르는 괄호는 어떻게 기억할까?
            <Link to={articleHref("ai", "cfg-pushdown-automata")}>문맥 자유 문법과 푸시다운 오토마타</Link>에서는
            유한 오토마타의 한계와 스택이 재귀 규칙을 따라가는 과정을 괄호 하나씩 짚어 본다.
          </p>
        </div>
      </section>
      <section id="prediction-questions" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">결과를 미리 짚어 보기</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li><code>[01</code> 뒤에 닫는 괄호를 붙이면 배열 규칙을 통과할까? (답: 2절)</li>
          <li>모델이 <code>1</code>에 가장 높은 확률을 줘도 <code>[0</code> 뒤에 남는 후보는 무엇일까? (답: 4절)</li>
          <li>스택 맨 위만 보고 결정할 수 없는 토큰은 언제 검사할까? (답: 6절)</li>
        </ol>
      </section>
      <StructuredGenerationMapReturn current="formal" />
    </div>
  );
}
