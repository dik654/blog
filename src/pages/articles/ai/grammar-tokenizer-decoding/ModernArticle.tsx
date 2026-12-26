import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import {
  StructuredGenerationLocator,
  StructuredGenerationMapReturn,
} from "../shared/StructuredGenerationLocator";
import { TokenMaskViz } from "../grammar-constrained-generation/viz/ModernGrammarViz";
import { MaskedSoftmaxViz, VocabTrieWalkViz } from "./viz/TokenMaskStepsViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MATCHER_ACCEPT, TOKEN_BYTES } from "./viz/TokenBytes.shorts";

export default function GrammarTokenizerDecodingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <span id="token-boundary" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          문자 하나를 허용하면 토큰도 통과할까?
        </h2>
        <TokenMaskViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞에서 배열을 <code>[0</code>까지 썼을 때는 다음 문자로 <code>]</code>와 쉼표만 남았다.
            그런데 모델은 한 번에 토큰 하나를 뽑는다. 토큰 하나에 여러 문자가 들어 있다면 첫 문자만 보고 허용해도 될까?
          </p>
          <p>
            이번에는 나이만 담는 JSON 객체를 <code>{'{"age":'}</code>까지 썼고 나이는 정수로 적기로 했다.
            이런 상태에서 <code>{"␣42}"}</code>와 <code>{'␣"'}</code>라는 두 토큰이 후보로 올랐다고 하자.
            ␣는 실제 토큰 <code>{" 42}"}</code> 맨 앞의 공백 한 칸을 눈에 보이게 표시한 기호다.
          </p>
          <p>
            공백까지는 두 토큰 모두 통과한다. 첫 번째는 숫자 4와 2가 이어지고 중괄호까지 닫혀 객체가 완성된다.
            두 번째는 큰따옴표가 문자열의 시작을 알린다. 정수가 올 자리이므로 이 토큰은 통째로 제외한다.
          </p>
        </div>
        <TermBreakdown
          title="지금까지 쓴 내용과 다음에 뽑을 후보"
          items={[
            {
              term: "문법 상태 s",
              description:
                "지금까지 생성한 앞부분을 접두사라고 한다. 문법 검사기(매처)는 접두사를 읽고 어떤 규칙이 아직 끝나지 않았는지 요청별로 기억한다.",
              example: '{"age": 까지 읽은 상태라면 정수가 올 차례다.',
            },
            {
              term: "토큰 vᵢ",
              description:
                "토크나이저가 토큰을 번호순으로 모아 둔 어휘 목록에서 i번에 해당하는 바이트열이다.",
              example: "0번 토큰 ␣42} 안에는 공백과 숫자 두 개, 닫는 중괄호가 함께 들어 있다.",
              boundary:
                "문법은 기호로 문자열을 만드는 규칙을 적는다. 모델이 한 번에 뽑는 토큰은 여러 기호에 걸칠 수 있다.",
            },
            {
              term: "토큰 비트마스크",
              description:
                "현재 상태에서 뽑아도 되는 토큰은 1, 금지한 토큰은 0으로 표시한 배열이다. 각 칸의 번호가 토큰 번호와 같다.",
              example: "[1,0,1,0]이면 0번과 2번만 뽑을 수 있다.",
            },
          ]}
        />
        <ContentBoundary article="grammar-tokenizer-decoding" />
      </section>
      <StructuredGenerationLocator current="token-mask" />

      <section id="tokenizer-compilation" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          토큰에 든 네 바이트를 차례로 검사한다
        </h2>
        <ShortExplainer spec={TOKEN_BYTES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>{"␣42}"}</code>를 읽는 동안 검사기의 상태는 어떻게 달라질까?
            이 네 문자는 UTF-8에서 각각 한 바이트다. 공백 뒤에도 정수를 기다리다가 <code>4</code>를 읽으면 정수가 시작되고,
            <code>2</code>를 더 읽으면 값이 42가 된다. 마지막 <code>{"}"}</code>가 객체를 닫는다.
          </p>
          <p>
            중간에 <code>{"␣4"}</code>에서 토큰이 끝나도 괜찮다. 거기서 중괄호를 닫거나 숫자를 더 붙여 올바른 객체를 만들 수 있기 때문이다.
            바이트를 읽을 때마다 이어 쓸 수 있는지 확인하고 토큰 끝에서 도달한 상태를 기록한다.
          </p>
          <p>
            토큰마다 어떤 상태로 이동할지 미리 계산하려면 문법과 토큰 번호별 바이트열이 모두 필요하다.
            규칙은 스키마, 문법 표기법인 EBNF, 정규 표현식 등으로 적을 수 있다.
            컴파일러는 이 규칙을 검사기가 실행할 수 있게 바꿔 토크나이저 정보와 연결한다. 이 과정이 컴파일이다.
          </p>
          <p>
            토크나이저를 바꾸자 0번이 <code>{"␣42}"}</code>에서 <code>{'␣"'}</code>로 바뀌었다고 하자.
            스키마가 같아도 예전 표를 쓰면 따옴표를 잘못 허용한다. 그래서 저장한 표를 찾을 때 토크나이저 버전도 키에 넣는다.
          </p>
          <p>
            토큰을 추가하거나 문자 정규화 규칙을 바꿔도 이전 표는 더 쓸 수 없다.
            모르는 문자를 바이트로 쪼개는 방식이 달라질 때도 마찬가지다. 이때는 이전 결과를 폐기하고 다시 컴파일한다.
          </p>
        </div>
      </section>

      <section id="token-mask" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          금지한 토큰의 확률이 0이 되는 이유
        </h2>
        <MaskedSoftmaxViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            네 토큰의 번호를 0번 <code>{"␣42}"}</code>, 1번 <code>{'␣"'}</code>, 2번 <code>␣4</code>,
            3번 <code>true</code>로 정했다(가정). 나이를 정수로 쓰는 자리에서는 1번과 3번이 탈락한다.
            탈락한 두 후보의 점수만 바꾸면 0번과 2번을 뽑을 확률의 비율은 그대로다.
          </p>
        </div>
        <ExplainedFormula
          question="모델이 가장 높은 점수를 준 3번을 어떻게 확률 0으로 만들까?"
          idea={
            <p>
              소프트맥스는 각 점수를 지수로 삼아 e의 거듭제곱을 구하고 그 합으로 나눈다.
              3번의 점수를 −∞로 바꾸면 분자가 0이다. 분모에는 허용한 후보의 값만 남는다.
            </p>
          }
          formula={String.raw`\begin{aligned}A(s)&=\{i:\operatorname{valid}(s,v_i)\}\\\ell'_i&=\begin{cases}\ell_i&i\in A(s)\\-\infty&i\notin A(s)\end{cases}\\p_i&=\frac{e^{\ell'_i}}{\sum_j e^{\ell'_j}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}A(s)=\{i:\operatorname{valid}(s,v_i)\}\\[3pt]\ell'_i=\begin{cases}\ell_i&i\in A(s)\\-\infty&i\notin A(s)\end{cases}\\[3pt]p_i=\frac{e^{\ell'_i}}{\sum_j e^{\ell'_j}}\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}A(s)&=\underbrace{\{i:\operatorname{valid}(s,v_i)\}}_{\text{끝까지 허용한 토큰 번호}}\\\ell'_i&=\begin{cases}\underbrace{\ell_i}_{\text{점수 유지}}&i\in A(s)\\\underbrace{-\infty}_{\text{후보 제외}}&i\notin A(s)\end{cases}\\p_i&=\frac{\underbrace{e^{\ell'_i}}_{\text{각 후보의 값}}}{\underbrace{\sum_j e^{\ell'_j}}_{\text{남은 값의 합}}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\{i:\operatorname{valid}(s,v_i)\}`,
              annotation: "토큰 전체를 읽어도 문법에 맞는 번호만 모은다.",
            },
            {
              expression: String.raw`\ell_i`,
              annotation: "허용한 0번과 2번은 원래 점수 2와 0을 그대로 쓴다.",
            },
            {
              expression: String.raw`-\infty`,
              annotation: "금지한 1번과 3번의 점수를 −∞로 바꿔 분자를 0으로 만든다.",
            },
            {
              expression: String.raw`e^{\ell'_i}`,
              annotation: "바꾼 점수로 e의 거듭제곱을 구하면 0번은 약 7.389, 2번은 1이다.",
            },
            {
              expression: String.raw`\sum_j e^{\ell'_j}`,
              annotation: "남은 값의 합인 약 8.389로 각각 나누면 확률의 합이 1이 된다.",
            },
          ]}
          terms={[
            {
              symbol: "s",
              name: "문법 검사기의 상태",
              description: "요청마다 생성한 접두사와 아직 닫히지 않은 문법 규칙을 추적한다.",
            },
            {
              symbol: "v_i",
              name: "토큰",
              description: "토크나이저의 어휘 목록에서 i번 토큰에 든 바이트 전체다.",
            },
            {
              symbol: "A(s)",
              name: "허용 집합",
              description: "상태 s에서 끝까지 읽어도 문법에 어긋나지 않는 토큰 번호의 집합이다.",
            },
            {
              symbol: "\\ell_i",
              name: "로짓",
              description: "마스크를 적용하기 전에 모델이 i번 토큰에 준 점수다. 아직 확률로 바꾸기 전이다.",
            },
            {
              symbol: "\\ell'_i",
              name: "마스크를 적용한 로짓",
              description: "금지한 토큰의 점수만 −∞로 바꾼 결과다.",
            },
            {
              symbol: "p_i",
              name: "선택 확률",
              description: "허용한 후보끼리 다시 정규화한 뒤 i번을 뽑을 확률이다.",
            },
          ]}
          assumptions={[
            "컴파일할 때와 생성할 때 같은 버전의 문법과 토크나이저로 바이트를 해석한다.",
            "상위 후보를 추리는 top-k나 top-p보다 문법 마스크를 먼저 적용한다.",
            "검사기는 종료 토큰(EOS), UTF-8 문자와 문자열의 이스케이프 표기를 처리한다. 허용 집합이 비면 계산을 멈춘다.",
            "허용한 후보 중 적어도 하나의 점수가 유한해야 분모가 0보다 크다.",
          ]}
          interpretation="금지한 토큰은 e^(−∞)=0이므로 뽑힐 확률도 0이다. 0번을 뽑을 확률은 마스크를 씌우기 전과 마찬가지로 2번의 약 7.39배다. 그렇다고 42가 실제 나이인지, 해당 사용자에게 실행 권한이 있는지까지 알 수는 없다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            토큰이 수만~수십만 개라면 매번 하나씩 넣어 보며 A(s)를 구하는 데 시간이 많이 든다.
            XGrammar와 llguidance 같은 도구는 이 검사 비용을 줄인다. 예를 들어 <code>␣4</code>와 <code>␣42</code>,
            <code>{"␣42}"}</code>를 검사할 때 처음 두 바이트의 결과를 함께 쓸 수 있다.
          </p>
          <p>
            앞부분이 같은 토큰을 한 경로로 묶은 나무 구조를 트라이(trie)라고 한다.
            이번에는 토큰을 일곱 개로 늘려 보자. <code>t</code>에서 막히면 <code>true</code>의 나머지 세 글자를 읽을 필요가 없다.
            토큰별로 검사하면 15번이던 바이트 검사가 6번으로 줄어든다.
          </p>
        </div>
        <VocabTrieWalkViz />
        <AlgorithmBlock
          title="트라이를 따라가며 허용 집합 A(s) 구하기"
          input={[
            "지금까지의 접두사를 읽은 검사기의 상태 s",
            "앞부분이 같은 바이트열을 한 경로로 묶은 토큰 트라이 T",
          ]}
          steps={[
            {
              code: "stack = [(T.root, s)], A = {}",
              note: "트라이의 시작점과 현재 문법 상태를 한 쌍으로 스택에 넣고 깊이 우선 탐색을 시작한다.",
            },
            {
              code: "while stack: node, cur_s = stack.pop()",
              note: "마지막에 넣은 위치와 상태부터 꺼낸다. 여러 토큰의 앞부분이 같아도 그 경로는 한 번만 방문한다.",
            },
            {
              code: "  if node.is_token_end: A.add(node.token_id)",
              note: "지금까지 읽은 바이트열이 토큰 하나와 정확히 일치하면 그 번호를 허용 집합에 넣는다.",
            },
            {
              code: "  for byte, child in node.children:",
              note: "현재 위치에서 바로 이어지는 바이트를 하나씩 확인한다.",
            },
            {
              code: "    if grammar.can_advance(cur_s, byte): stack.push((child, grammar.advance(cur_s, byte)))",
              note: "바이트가 문법에 맞으면 다음 위치와 새 상태를 스택에 넣는다. 허용하지 않으면 그 경로의 모든 토큰을 한꺼번에 제외한다.",
            },
          ]}
          output="상태 s에서 뽑을 수 있는 토큰 번호의 집합 A(s)"
          repeatUntil="스택이 빌 때까지 반복하면 이번에 토큰 하나를 뽑을 때 쓸 집합을 얻는다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            같은 요청이나 다른 요청에서 상태 s가 반복되면 캐시에 저장해 둔 A(s)를 다시 쓸 수 있다.
            가령 JSON에서 큰따옴표 <code>{'"'}</code>를 읽은 직후의 상태가 자주 반복된다.
            마지막 글자가 같아도 열린 규칙이 다르면 문법 상태도 달라질 수 있다.
            문법과 토크나이저, 상태가 모두 일치할 때만 결과를 꺼내 쓴다.
          </p>
          <p>
            이때 캐시에 저장한 것은 토큰을 고르는 데 쓸 후보 목록이다.
            나이 42가 사실과 달라도 정수라는 조건은 만족한다. 사용자 ID가 형식에 맞아도 그 사용자로 작업할 권한이 있는지는 별도 검사기가 확인해야 한다.
          </p>
        </div>
      </section>

      <section id="matcher-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          고른 토큰에 따라 다음 마스크가 달라진다
        </h2>
        <ShortExplainer spec={MATCHER_ACCEPT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>{"␣42}"}</code>를 끝까지 검사했다고 해서 벌써 객체를 닫아 버리면 어떻게 될까?
            모델이 실제로 <code>␣4</code>를 뽑았을 때 숫자를 더 이어 쓸 수 없게 된다.
            검사기는 후보를 시험하는 동안 원래 상태를 보관한다. 토큰을 뽑고 나서야 그 토큰만 읽고 상태를 갱신한다. 이 동작이 <code>accept</code>다.
          </p>
          <p>
            같은 묶음에서 처리해도 요청 A가 <code>␣4</code>를 고르고 요청 B가 <code>{"␣42}"}</code>를 고르면 접두사가 달라진다.
            완성된 출력에서만 종료 토큰(EOS)을 허용하므로 B는 끝낼 수 있고 A는 중괄호를 더 써야 한다.
            다음 마스크는 각 요청의 새 상태에서 구한다.
          </p>
          <p>
            뽑을 후보가 사라지는 경우도 있다. 앞의 점수에서 <code>top-k</code>로 상위 한 개를 추리면 3번 <code>true</code>만 남는다.
            정수 자리에서는 이 토큰도 탈락한다.
            반대로 문법 마스크부터 적용하면 0번과 2번 중 점수가 높은 0번을 고를 수 있다.
          </p>
          <p>
            허용 집합이 비면 소프트맥스의 분모도 0이라 확률을 구할 수 없다.
            이때는 실패한 이유를 기록하고 다시 시도하거나 같은 제약을 지키는 다른 처리 방법을 쓴다.
            둘 다 불가능하면 요청을 거절한다. 형식 검사를 끄거나 미완성 출력을 정상 종료로 처리하지 않는지 시험해 볼 필요가 있다.
          </p>
        </div>
        <div
          id="paper-xgrammar-decoding"
          className="not-prose mt-8 scroll-mt-24"
        >
          <CitationBlock
            source="XGrammar — Constrained Decoding"
            citeKey={1}
            href="https://github.com/mlc-ai/xgrammar/blob/main/docs/start/constrained_decoding.md"
          >
            XGrammar 공식 문서에는 문법을 컴파일한 뒤 검사기를 쓰는 예가 나온다.
            검사기는 현재 상태에서 토큰 비트마스크를 만들고 선택한 토큰을 받아들인다. 스키마 밖의 사실성이나 실행 권한, 안전성까지 검증한다고 볼 근거는 없다.
          </CitationBlock>
        </div>
        <p className="text-sm leading-7 text-muted-foreground">
          여러 요청을 함께 처리할 때는 컴파일한 결과를 어디까지 공유할 수 있을까?
          다음 글에서는 같은 스키마를 쓰는 요청도 각자 상태를 관리해야 하는 이유를 살펴본다.
          출력 형식을 확인한 뒤에는 실행 권한을 어떻게 검사하는지도 알아본다.
        </p>
      </section>
      <StructuredGenerationMapReturn current="token-mask" />
    </div>
  );
}
