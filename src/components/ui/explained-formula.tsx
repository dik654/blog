import type { ReactNode } from "react";
import Math from "@/components/ui/math";
import FormulaGuide, { type FormulaTerm } from "@/components/ui/formula-guide";

export interface FormulaOperationAnnotation {
  /** The smallest meaningful fragment to show under an underbrace. */
  expression: string;
  /** Why this operation exists, not merely how its symbols are named. */
  annotation: string | readonly string[];
  /** 방금 읽은 식에 그림의 값을 대입한 한 줄. 별도의 수식이나 자동 변환은 하지 않는다. */
  calculation?: string;
}

interface ExplainedFormulaProps {
  question: string;
  idea: ReactNode;
  formula: string;
  /** A line-broken equivalent for a formula area narrower than 640px. */
  mobileFormula?: string;
  /** A domain-specific KaTeX formula with underbrace/overbrace annotations. */
  annotatedFormula?: string;
  /** Domain-specific operation fragments. Generic fallbacks are inferred when omitted. */
  operations?: readonly FormulaOperationAnnotation[];
  /** 식을 계산한 직후 같은 숫자를 그림으로 대조하는 예시. */
  operationExample?: ReactNode;
  terms: readonly FormulaTerm[];
  interpretation: string;
  assumptions?: readonly string[];
  title?: string;
}

function annotationLines(annotation: FormulaOperationAnnotation["annotation"]) {
  return typeof annotation === "string" ? [annotation] : [...annotation];
}

/**
 * 주석 문구는 KaTeX 밖에서 렌더한다. `\substack{\text{...}}` 안의 한글은 줄바꿈이
 * 되지 않아 카드 폭을 넘기면 그대로 잘려 나갔다(긴 한글 주석이 흔하다).
 * 식은 underbrace로 묶어 그대로 두고, 문구만 아래에 wrap 가능한 텍스트로 뺀다.
 */
function bracedExpression(expression: string) {
  return String.raw`\underbrace{${expression}}`;
}

function inferOperations(formula: string): FormulaOperationAnnotation[] {
  const operations: FormulaOperationAnnotation[] = [];
  const add = (operation: FormulaOperationAnnotation) => {
    if (operations.length < 8) operations.push(operation);
  };

  if (/\\sum\b/.test(formula)) {
    add({
      expression: String.raw`\sum_{\text{index 범위}} \text{각 항}`,
      annotation: ["각 index에서 만든 기여를", "지정한 범위 전체에 누적"],
    });
  }
  if (/\\prod\b/.test(formula)) {
    add({
      expression: String.raw`\prod_{\text{index 범위}} \text{각 항}`,
      annotation: ["각 단계의 요인을", "순서대로 누적 곱"],
    });
  }
  if (/\\land|\\wedge/.test(formula)) {
    add({
      expression: String.raw`A_1\land A_2\land\cdots\land A_n`,
      annotation: ["모든 gate가 참일 때만", "전체 조건을 통과"],
    });
  }
  if (/\\lor|\\vee/.test(formula)) {
    add({
      expression: String.raw`A_1\lor A_2\lor\cdots\lor A_n`,
      annotation: ["후보 중 하나라도 참이면", "대안 조건을 통과"],
    });
  }
  if (/\\frac\s*\{/.test(formula)) {
    add({
      expression: String.raw`\frac{\text{관심량}}{\text{기준량}}`,
      annotation: ["서로 다른 규모를 비교하도록", "기준량당 비율로 정규화"],
    });
  }
  if (/\\arg\s*(?:min|max)|\\min|\\max/.test(formula)) {
    add({
      expression: String.raw`\underset{x\in\mathcal C}{\operatorname{min/max}}\ f(x)`,
      annotation: ["허용 후보 집합 안에서", "목적에 맞는 경계값을 선택"],
    });
  }
  if (/\\le|\\ge|[<>]/.test(formula)) {
    add({
      expression: String.raw`\text{요구량}\ \le\ \text{허용 예산}`,
      annotation: ["계산 결과를 예산과 비교해", "채택 가능성을 판정"],
    });
  }
  const hasImplicitProduct = /(?:[A-Za-z0-9})])\\,\s*(?:[A-Za-z0-9{(])/.test(
    formula,
  );
  if (/\\cdot|\\times|\\odot/.test(formula) || hasImplicitProduct) {
    add({
      expression: String.raw`\text{요인}_1\times\text{요인}_2`,
      annotation: ["두 요인을 함께 반영해", "한 항의 기여를 계산"],
    });
  }
  if (/\\log|\\ln/.test(formula)) {
    add({
      expression: String.raw`\log(\text{곱 또는 확률})`,
      annotation: ["곱셈 규모를 덧셈 규모로 바꿔", "작은 값도 안정적으로 비교"],
    });
  }
  if (/\\sigma\b/.test(formula)) {
    add({
      expression: String.raw`\sigma(\text{결합한 근거})`,
      annotation: ["결합한 근거를", "0과 1 사이 gate로 변환"],
    });
  }
  if (/\\tanh\b/.test(formula)) {
    add({
      expression: String.raw`\tanh(\text{결합한 내용})`,
      annotation: ["새로 쓸 내용을", "-1과 1 사이 값으로 제한"],
    });
  }
  if (/\\operatorname\{softmax\}|\\mathrm\{softmax\}|softmax/i.test(formula)) {
    add({
      expression: String.raw`\operatorname{softmax}(\text{scores})`,
      annotation: ["상대 score를 exponentiate·정규화해", "합이 1인 선택 비율 생성"],
    });
  }
  if (/\\mathbb\{E\}|\\operatorname\{E\}|\\mathbb E/.test(formula)) {
    add({
      expression: String.raw`\mathbb E[\text{관측량}]`,
      annotation: ["가능한 결과를 확률로 가중해", "장기 평균량을 계산"],
    });
  }
  if (/\\lVert|\\Vert|\\norm/.test(formula)) {
    add({
      expression: String.raw`\lVert\text{벡터 또는 오차}\rVert`,
      annotation: ["방향을 제거하고", "크기 하나로 비교"],
    });
  }
  if (/\\to|\\rightarrow|\\mapsto/.test(formula)) {
    add({
      expression: String.raw`\text{입력}\longrightarrow\text{출력}`,
      annotation: ["왼쪽 상태를 처리해", "오른쪽 상태로 전이"],
    });
  }
  if (/\\in\b/.test(formula)) {
    add({
      expression: String.raw`x\in\mathcal D`,
      annotation: ["계산에 들어올 수 있는", "허용 domain을 제한"],
    });
  }
  if (/=|\\iff|\\equiv/.test(formula)) {
    add({
      expression: String.raw`\text{결과}\ =\ \text{입력으로 만든 계산}`,
      annotation: ["왼쪽 결과가 어떻게 만들어지는지", "오른쪽 계산 규칙으로 정의"],
    });
  }
  if (operations.length === 0) {
    add({
      expression: String.raw`\mathcal F(\text{입력})\longrightarrow\text{결과}`,
      annotation: ["입력에서 결과까지", "이 식이 소유하는 변환"],
    });
  }

  return operations;
}

/**
 * 설명 없이 KaTeX부터 나타나는 일을 막는 수식 블록이다.
 * 질문과 설계 아이디어를 먼저 읽고, 식과 기호 해설을 순서대로 따라간다.
 */
export default function ExplainedFormula({
  question,
  idea,
  formula,
  mobileFormula,
  annotatedFormula,
  operations,
  operationExample,
  terms,
  interpretation,
  assumptions = [],
  title,
}: ExplainedFormulaProps) {
  const operationAnnotations = operations?.length
    ? operations
    : inferOperations(formula);

  return (
    <div data-formula-explained className="not-prose my-9 min-w-0">
      <div className="mb-3 border-l border-primary/60 pl-4">
        <p className="text-xs font-bold text-primary">이 식이 답하는 질문</p>
        <p className="mt-1 text-sm font-semibold leading-6 text-foreground">
          {question}
        </p>
        <div className="mt-2 text-sm leading-6 text-muted-foreground">{idea}</div>
      </div>
      <div
        data-formula-annotation-mode={
          annotatedFormula && operations?.length ? "explicit" : "inferred"
        }
        className="@container/formula mx-0 min-w-0 max-w-full overflow-x-auto rounded-lg border border-border/70 bg-background px-0 py-5 sm:px-6"
      >
        {mobileFormula ? (
          <>
            <div className="@min-[640px]/formula:hidden">
              <Math display>{mobileFormula}</Math>
            </div>
            <div className="hidden @min-[640px]/formula:block">
              <Math display>{annotatedFormula ?? formula}</Math>
            </div>
          </>
        ) : (
          <Math display>{annotatedFormula ?? formula}</Math>
        )}
        <div
          data-formula-operations
          className="mt-4 border-t border-border/60 px-3 pt-4 sm:px-0"
        >
          <p className="text-xs font-bold text-primary">이 식 안에서 연산이 하는 일</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            식을 계산 순서대로 펼치고, 각 단계가 무엇을 뜻하는지 확인한다.
          </p>
          <div
            className={operationAnnotations.length === 3 && operationAnnotations.every(op => op.calculation)
              ? "mt-3 grid min-w-0 gap-2 @min-[756px]/formula:grid-cols-3"
              : "mt-3 grid min-w-0 gap-2 lg:grid-cols-2"}
          >
            {operationAnnotations.map((operation, index) => (
              <div
                key={`${operation.expression}-${index}`}
                data-formula-operation
                className="flex min-w-0 flex-col rounded-md border border-border/50 bg-muted/10 px-3 sm:px-4"
              >
                <div className="min-w-0 overflow-x-auto">
                  <Math display className="my-0 text-sm">
                    {bracedExpression(operation.expression)}
                  </Math>
                </div>
                <div className="mt-1 flex-1 space-y-1 text-center">
                  {annotationLines(operation.annotation).map((line, lineIndex) => (
                    <p
                      key={`${line}-${lineIndex}`}
                      className="break-keep text-xs leading-5 text-muted-foreground"
                    >
                      {line}
                    </p>
                  ))}
                </div>
                {operation.calculation && (
                  <p
                    data-formula-calculation
                    className="mt-2 break-keep text-center text-sm font-semibold leading-6 tabular-nums text-foreground"
                  >
                    {operation.calculation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      {operationExample}
      <FormulaGuide
        title={title}
        terms={terms}
        assumptions={assumptions}
        interpretation={interpretation}
      />
    </div>
  );
}
