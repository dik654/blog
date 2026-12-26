import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import {
  StructuredGenerationLocator,
  StructuredGenerationMapReturn,
} from "../shared/StructuredGenerationLocator";
import { IncrementalParserViz } from "../grammar-constrained-generation/viz/ModernGrammarViz";
import LexerAutomatonViz from "./viz/LexerAutomatonViz";
import CstAstViz from "./viz/CstAstViz";
import SubtreeReuseViz from "./viz/SubtreeReuseViz";
import ErrorRecoveryViz from "./viz/ErrorRecoveryViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { INC_DECODER } from "./viz/section-flows.shorts";

export default function IncrementalParsingTreeSitterArticle() {
  return (
    <div className="space-y-16">
      <StructuredGenerationLocator current="parser" />
      <section id="overview" className="scroll-mt-20">
        <span id="source-tree" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          Tree-sitter는 이미 있는 source를 tree로 바꾼다
        </h2>
        <IncrementalParserViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Incremental parser</strong>의 입력은 language-model logits가 아니라 source text와, 있을 수도 없을 수도 있는 옛 syntax tree다. 출력도 다음 token mask가 아니라 source의 구조를 담은 새 tree다.
          </p>
        </div>
        <TermBreakdown
          title="Edit 한 번을 처리하는 세 물체"
          items={[
            {
              term: "Source text",
              description: "사용자가 편집한 실제 문자·byte sequence다.",
              example: "const x = {a: 1}이라는 파일이다.",
            },
            {
              term: "Concrete syntax tree",
              description:
                "Identifier만이 아니라 punctuation과 source range까지 남긴 구조다.",
              example: "object node 아래에 pair·key·number node가 이어진다.",
              boundary:
                "Compiler의 semantic AST나 symbol table과 같은 것은 아니다.",
            },
            {
              term: "Edit range",
              description:
                "어느 byte 구간이 어떻게 옮겨지거나 바뀌었는지 나타낸다.",
              example: "1을 10으로 바꾸면 end byte가 하나 늘어난다.",
              boundary:
                "Range를 잘못 넘기면 바뀌지 않은 subtree를 재사용할 때 틀릴 수 있다.",
            },
          ]}
        />
        <ContentBoundary article="incremental-parsing-tree-sitter" />
      </section>

      <section id="lexer-fsm-foundation" className="scroll-mt-20">
        <span id="fsm-dfa-nfa" className="scroll-mt-20" />
        <h2 className="mb-5 text-2xl font-bold">
          Lexer는 DFA·NFA로 컴파일한 패턴으로 문자열을 token으로 바꾼다
        </h2>
        <LexerAutomatonViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Finite-state machine(FSM)</strong>은 유한한 state와 그 사이의 transition만으로 입력을 알아보는 일반 모델이다. state마다 입력 symbol에 따른 다음 state가 정확히 하나로 정해지면{" "}
            <strong>deterministic finite automaton(DFA)</strong>이고, symbol 하나로 여러 state에 동시에 갈 수 있거나 입력 없이 옮겨 가는 transition을 허용하면 <strong>nondeterministic finite
            automaton(NFA)</strong>이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <span id="lexer-tokenization" className="scroll-mt-20" />
          <p>
            <strong>Lexer</strong>는 원본 문자열을 한 글자씩 훑어 keyword·identifier·숫자·기호 같은 token 단위로 묶는 첫 단계다. token 패턴마다 DFA로 미리 컴파일해 두면, 지금까지 읽은 문자들이 어느 token류에 속하는지를 state 전이만으로 빠르게 판정할 수 있다. Parser가 받는 입력은 문자가 아니라 이 lexer가 만든 token sequence다.
          </p>
        </div>
      </section>

      <section id="parse-tree-cst-ast" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          CST는 문법 규칙 그대로, AST는 의미 단위로 남긴다
        </h2>
        <CstAstViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Parse tree</strong>는 문법 규칙에 따라 입력이 어떻게 유도됐는지 보여 주는 구조를 두루 부르는 이름이다. 그 가운데 모든 규칙과 punctuation·괄호까지 source 그대로 남긴 것이{" "}
            <strong>concrete syntax tree(CST)</strong>이고, 규칙 자체보다 의미 단위만 남기고 괄호 같은 구분자를 지운 것이{" "}
            <strong>abstract syntax tree(AST)</strong>이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>1 + 2 * 3</code>을 CST는 <code>expr → term</code>,{" "}
            <code>term → factor</code> 같은 규칙과 괄호 자리까지 그대로 담지만, AST는 <code>+(1, *(2, 3))</code>처럼 연산자와 피연산자만 남긴다. Tree-sitter가 유지하는 것은 편집기가 원본 위치를 다시 가리켜야 하는 CST 쪽이다.
          </p>
        </div>
      </section>

      <section id="incremental-update" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          바뀌지 않은 subtree를 다시 써서 feedback을 빠르게 갱신한다
        </h2>
        <SubtreeReuseViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            keystroke마다 file 전체를 처음부터 해석하지 않는다. 옛 tree에 edit 위치를 반영한 뒤 다시 parse하면, parser는 영향을 받지 않은 subtree를 재사용할 수 있어서 highlighting·folding·navigation 같은 editor feedback을 짧은 주기로 갱신한다.
          </p>
        </div>
      </section>

      <section id="error-recovery" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          편집하다 깨진 source에서도 쓸 수 있는 tree가 필요하다
        </h2>
        <ErrorRecoveryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            사용자가 <code>{`{"a":`}</code>까지만 입력한 순간의 source는 아직 완성되지 않았다. Incremental editor parser는 바로 전부 reject하기보다 error node와 부분 tree를 내놓아야 한다. 거꾸로 constrained decoder의 목적은 이런 prefix에서 다음에 올 수 없는 token을 금지하는 것이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Error recovery</strong>는 문법을 어긴 구간이 있어도 parser 전체를 멈추지 않는다. 그 구간만 error node로 표시한 뒤 다음으로 맞는 지점부터 parsing을 다시 시작해, 나머지 멀쩡한 부분의 tree를 계속 만든다. Tree-sitter는 이런 부분 tree에
            <code>ERROR</code> node를 끼워 돌려주므로, 편집기는 파일 나머지의 highlighting과 navigation을 끊지 않고 이어 갈 수 있다.
          </p>
        </div>
      </section>

      <section id="decoder-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Parser와 decoder matcher는 문법을 함께 써도 입출력이 다르다
        </h2>
        <ShortExplainer spec={INC_DECODER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <ul>
            <li>
              <strong>Tree-sitter:</strong> source + old tree → updated concrete
              syntax tree
            </li>
            <li>
              <strong>Decoder matcher:</strong> generated prefix + vocabulary →
              allowed-token bitmask
            </li>
          </ul>
          <p>
            Code Mode에서는 decoder가 output의 겉모양을 제한하고, 완성된 program은 Tree-sitter나 compiler가 다시 분석하는 식으로 함께 쓸 수 있다.
          </p>
        </div>
        <div id="paper-tree-sitter" className="not-prose mt-8 scroll-mt-24">
          <CitationBlock
            source="Tree-sitter official documentation"
            citeKey={1}
            href="https://tree-sitter.github.io/tree-sitter/"
          >
            Incremental parsing과 concrete syntax tree를 설명하는 공식 문서다. Source 분석 기능이 language-model sampling mask나 semantic authorization을 대신한다는 근거는 아니다.
          </CitationBlock>
        </div>
      </section>
      <StructuredGenerationMapReturn current="parser" />
    </div>
  );
}
