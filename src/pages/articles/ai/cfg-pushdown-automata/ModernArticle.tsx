import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  StructuredGenerationLocator,
  StructuredGenerationMapReturn,
} from "../shared/StructuredGenerationLocator";
import { PushdownStackViz } from "../grammar-constrained-generation/viz/ModernGrammarViz";
import CfgToPdaTraceViz from "./viz/CfgToPdaTraceViz";
import GlrForkViz from "./viz/GlrForkViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CFG_REGULAR, CFG_RECURSION, CFG_IMPL } from "./viz/section-flows.shorts";

export default function CfgPushdownAutomataArticle() {
  return (
    <div className="space-y-16">
      <StructuredGenerationLocator current="stack" />
      <section id="overview" className="scroll-mt-20">
        <span id="finite-memory" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          유한 상태로는 패턴은 기억해도 끝없는 깊이는 세지 못한다
        </h2>
        <PushdownStackViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Finite automaton</strong>은 현재 상태를 정해진 후보 가운데 하나로 들고 있다. 숫자 형식이나 고정 keyword에는 잘 맞지만, 열린 괄호가 몇 겹인지 상한이 없는 입력을 정확히 가려내려면 memory가 따로 필요하다.
          </p>
        </div>
        <div className="not-prose mt-8" id="paper-chomsky-hierarchy">
          <CitationBlock
            citeKey={1}
            source="Three Models for the Description of Language · Chomsky (1956)"
            href="https://doi.org/10.1109/TIT.1956.1056813"
          >
            <p>
              이 글은 finite-state model과 phrase-structure grammar의 표현 범위를 나눈 원 논문의 계층에서 출발한다. 자연어 전체가 곧 CFG 하나라는 주장으로 넓히지는 않는다.
            </p>
          </CitationBlock>
        </div>
        <TermBreakdown
          title="중첩을 이해하는 데 필요한 세 물체"
          items={[
            {
              term: "Control state",
              description:
                "지금 어느 규칙 위치에 있는지를 나타내는 번호이며, 개수가 유한하다.",
              example: "숫자를 읽는 중, comma를 기다리는 중 같은 상태다.",
            },
            {
              term: "Recursive production",
              description:
                "Rule이 자기 자신을 다시 품어 깊이가 정해지지 않은 구조를 표현한다.",
              example: "value → array이고 array 안에 다시 value가 온다.",
              boundary:
                "Recursion은 문법의 표현 방식일 뿐, 실제 runtime 자료구조와 같은 말은 아니다.",
            },
            {
              term: "Stack",
              description:
                "나중에 거꾸로 꺼낼 항목을 LIFO로 쌓는 memory다.",
              example: "여는 [를 push하고, 짝이 되는 ]에서 pop한다.",
              boundary:
                "실제 LR·Earley parser가 글자 그대로 이 단순한 stack 하나만 쓴다는 뜻은 아니다.",
            },
          ]}
        />
        <ContentBoundary article="cfg-pushdown-automata" />
      </section>

      <section id="regular-cfg-hierarchy" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          유한 오토마타가 인식하는 정규 언어는 문맥 자유 언어보다 범위가 좁다
        </h2>
        <ShortExplainer spec={CFG_REGULAR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>정규언어(regular language)</strong>는 finite automaton이 정확히 인식할 수 있는 언어 class이고, 그 언어를 적는 표준 표기가 <strong>regular expression</strong>이다. 앞에서 본 finite state의 한계, 곧 깊이가 정해지지 않은 중첩을 세지 못한다는 점이 그대로 정규언어가 표현할 수 있는 끝이다.
          </p>
          <p>
            Chomsky hierarchy에서 정규언어는 CFG가 만드는 언어의 진부분집합이며 한 단계 아래에 있다. <code>a*b*</code> 같은 regular expression은
            유한 상태만으로 판정되지만, 짝을 맞춰야 하는 <code>(())</code>
            같은 언어는 상한 없는 깊이를 세야 해 정규표현식으로 쓸 수 없고
            <code>S → ( S ) | ε</code> 같은 언어에는 CFG의 재귀가 필요하다.
          </p>
        </div>
      </section>

      <section id="cfg-recursion" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          문맥 자유 문법은 앞뒤 문맥과 상관없이 비단말 기호 하나를 펼친다
        </h2>
        <ShortExplainer spec={CFG_RECURSION} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Context-free grammar</strong>에서는 production의 왼쪽에 nonterminal이 하나만 온다. <code>value → array</code>,
            <code>array → [ values ]</code>,{" "}
            <code>values → value , values</code>처럼 rule이 서로를 되부르면, 깊이를 미리 정하지 않고도 nested array를 표현할 수 있다.
          </p>
        </div>
      </section>

      <section id="pda-stack" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          푸시다운 오토마타는 스택에 아직 닫히지 않은 구조를 기억한다
        </h2>
        <CfgToPdaTraceViz />
        <ExplainedFormula
          question="괄호 하나를 읽을 때 아직 닫아야 할 깊이를 왜 더하거나 뺄까?"
          idea={
            <p>
              여는 괄호는 나중에 닫아야 할 의무를 하나 만들고, 닫는 괄호는 가장 최근의 의무를 하나 푼다.
            </p>
          }
          formula={String.raw`d_t=d_{t-1}+1\;(x_t=\texttt{(}),\quad d_t=d_{t-1}-1\;(x_t=\texttt{)})`}
          annotatedFormula={String.raw`\begin{aligned}x_t=\texttt{(}:\quad d_t&=\underbrace{d_{t-1}}_{\text{기존 열린 수}}+\underbrace{1}_{\text{닫을 의무 추가}}\\x_t=\texttt{)}:\quad d_t&=\underbrace{d_{t-1}}_{\text{기존 열린 수}}-\underbrace{1}_{\text{최근 의무 해소}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}x_t=\texttt{(}:\\[8pt]d_t=\underbrace{d_{t-1}}_{\text{기존 열린 수}}+\underbrace{1}_{\text{닫을 의무 추가}}\\[9pt]x_t=\texttt{)}:\\[8pt]d_t=\underbrace{d_{t-1}}_{\text{기존 열린 수}}-\underbrace{1}_{\text{최근 의무 해소}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`d_{t-1}+1`,
              annotation: ["여는 항목을 만나", "미해결 nesting 하나 추가"],
            },
            {
              expression: String.raw`d_{t-1}-1`,
              annotation: ["닫는 항목을 만나", "가장 최근 nesting 하나 해소"],
            },
          ]}
          terms={[
            {
              symbol: "d_t",
              name: "Open depth",
              description:
                "t번째 symbol까지 읽은 뒤 아직 닫히지 않은 괄호 수다.",
            },
            {
              symbol: "x_t",
              name: "Current symbol",
              description:
                "이번 step에서 parser가 읽는 여는 괄호나 닫는 괄호다.",
            },
          ]}
          assumptions={[
            "괄호 한 종류만 세는 가장 작은 예다.",
            "닫기 전에 d_{t-1}>0이어야 한다.",
            "입력이 끝났을 때 d_T=0이어야 accept한다.",
          ]}
          interpretation="입력 (()())에서는 깊이가 0→1→2→1→2→1→0으로 움직인다. 중간에 음수가 되거나 끝에 양수로 남으면 잘못된 string이다."
        />
        <p className="text-sm leading-7 text-muted-foreground">
          위 예는 괄호 깊이 하나만 셌다. 임의의 CFG를 PDA로 옮기는 construction에도 표준 절차가 있는데, stack에 정수 대신 grammar symbol 자체를 쌓는다.
        </p>
        <AlgorithmBlock
          title="CFG → PDA construction (표준 절차)"
          input={[
            "CFG G (nonterminal마다 하나 이상의 production A → α)",
            "입력 문자열 w (terminal symbol의 나열)",
          ]}
          steps={[
            {
              code: "stack = [S]",
              note: "먼저 start symbol S 하나만 stack에 올린다.",
            },
            {
              code: "while stack:",
              note: "Stack이 빌 때까지 top을 보고 아래 두 규칙 중 하나를 되풀이해 적용한다.",
            },
            {
              code: "  if top(stack) is nonterminal A: choose A → α, pop A, push reverse(α)",
              note: "A를 만들 수 있는 production 하나를 골라 A를 지우고, α의 왼쪽 symbol이 stack 맨 위에 오도록 뒤집어 올린다(예: array → [ values ]면 ], values, [ 순서로 push).",
            },
            {
              code: "  if top(stack) is terminal a: if next(w) == a: pop a, consume a from w; else reject",
              note: "top이 terminal이면 input의 다음 글자와 정확히 같을 때만 소비한다. 다르면 production을 잘못 고른 것이어서 실패한다.",
            },
          ]}
          output="stack과 w가 동시에 비면 accept, 아니면 reject"
          repeatUntil="Stack이 비거나 더 적용할 규칙이 없을 때까지 되풀이한다."
        />
        <p className="text-sm leading-7 text-muted-foreground">
          어떤 production을 고를지(nonterminal 선택)가 여럿일 수 있어 이 construction은 본래 비결정적(nondeterministic)이다. 실제 top-down parser는 다음 토큰 몇 개를 미리 보는 lookahead로 선택을 하나로 좁히거나 여러 선택지를 함께 따라간다. 다음 section의 grammar-constrained decoding이 이 확장에 해당한다.
        </p>
        <div className="not-prose mt-8" id="paper-cfg-pda">
          <CitationBlock
            citeKey={2}
            source="On Context-Free Languages and Push-Down Automata · Schützenberger (1963)"
            href="https://doi.org/10.1016/S0019-9958(63)90306-1"
          >
            <p>
              Push-down store를 가진 automaton과 context-free language의 관계를 다룬 원 논문이다. 본문의 괄호 depth 예시는 이 관계를 읽으려고 줄인 사례이며, 일반 CFG 변환의 전부는 아니다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="lr-glr-parsing" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          LR 파서는 스택 하나로, GLR 파서는 여러 스택으로 문법 구조를 추적한다
        </h2>
        <GlrForkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PDA는 다음 production을 어떻게 고를지까지는 정하지 않는 이론 모델이다. <strong>LR parsing</strong>은 토큰 몇 개의 lookahead와 parsing table로 다음 action(shift 또는 reduce)을 하나로 골라 stack을 하나만 유지한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            문법이 모호해서 같은 lookahead에 다음 action이 둘 이상이면 LR table은 충돌한다. <strong>GLR parsing</strong>은 이 지점에서 바로 reject하지 않고 stack을 여러 개로 fork해 가능한 해석을 모두 나란히 진행하다가, 뒤의 입력과 어긋나는 branch만 버린다.
          </p>
          <p>
            이를테면 충돌 지점에서 가능한 action이 2개면, GLR은 stack을 2개로 늘려 shift와 reduce를 각각 이어 가고, 몇 토큰 뒤 하나만 유효하게 남으면 그 stack을 택한다. 여러 stack을 함께 들고 있는 만큼 LR보다 메모리와 시간이 더 들어, 충돌이 드문 대부분의 프로그래밍 언어 문법에는 LR 계열이 더 흔히 쓰인다.
          </p>
        </div>
      </section>

      <section id="implementation-boundary" className="scroll-mt-20">
        <span id="parser-bridge" className="scroll-mt-20" />
        <h2 className="mb-5 text-2xl font-bold">
          실제 파서는 푸시다운 오토마타 외에 어떤 상태를 더 관리할까?
        </h2>
        <ShortExplainer spec={CFG_IMPL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            JSON parser는 괄호 깊이뿐 아니라 string escape, number 형식, comma 위치, object key도 추적한다. LR·Earley·specialized automata와 cache를 조합할 수 있으므로 “CFG를 쓰면 구현은 단순한 PDA 하나”라고 결론 내리지 않는다.
          </p>
          <p>
            LR·GLR 엔진이 현재 state·stack·전이 table을 들고 있는 부분을
            <strong>parser state machine</strong>이라 부른다. 다음 글의 tree-sitter incremental parsing은 편집할 때마다 이 상태 기계를 처음부터 다시 돌리지 않고, 바뀐 범위만 다시 parsing해
            <strong>incremental syntax tree</strong>를 갱신한다.
          </p>
          <p>
            <a href="/cs/ai/incremental-parsing-tree-sitter">
              Tree-sitter incremental parsing으로 이동 →
            </a>
          </p>
        </div>
      </section>
      <StructuredGenerationMapReturn current="stack" />
    </div>
  );
}
