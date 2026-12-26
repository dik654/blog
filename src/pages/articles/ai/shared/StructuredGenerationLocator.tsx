import { Link } from "react-router-dom";

const STRUCTURED_GENERATION_PATH = [
  {
    id: "formal",
    label: "언어",
    title: "기호로 허용 문자열 만들기",
    href: "/cs/ai/grammar-constrained-generation",
    parentHref: "/cs/ai/llm-sampling-strategies#problem",
    parentLabel: "점수에서 다음 토큰을 고르는 과정",
    question: "어떤 문자열을 출력해도 될까?",
    closure: "쓸 수 있는 기호로 문자열을 만들고, 그 문자열이 언어에 속하는지 살핀다. 생성 규칙을 따라가면 지금까지 쓴 글자 뒤에 무엇이 올 수 있는지 알 수 있다.",
  },
  {
    id: "stack",
    label: "기억",
    title: "열린 괄호를 스택에 쌓기",
    href: "/cs/ai/cfg-pushdown-automata",
    parentHref: "/cs/ai/grammar-constrained-generation#derivation",
    parentLabel: "생성 규칙으로 문자열을 만드는 법",
    question: "괄호를 몇 겹이든 열 수 있다면 닫을 순서를 어떻게 기억할까?",
    closure: "문맥 자유 문법(CFG)은 같은 규칙을 다시 불러 중첩을 표현한다. 푸시다운 오토마톤(PDA)은 열린 구조를 스택에 넣고 나중에 연 것부터 꺼낸다.",
  },
  {
    id: "token-mask",
    label: "제약",
    title: "토큰 마스크 만들기",
    href: "/cs/ai/grammar-tokenizer-decoding",
    parentHref: "/cs/ai/cfg-pushdown-automata#pda-stack",
    parentLabel: "지금까지 읽은 글자를 기억하는 분석 상태와 스택",
    question: "여러 바이트가 묶인 토큰도 문자 단위 규칙으로 거를 수 있을까?",
    closure: "문법을 토크나이저와 함께 컴파일한다. 각 출력이 어디까지 진행됐는지 추적해 토큰별 허용 여부를 비트로 표시하고 그 마스크를 로짓에 적용한다.",
  },
  {
    id: "parser",
    label: "분석",
    title: "수정한 코드의 구문 트리 갱신하기",
    href: "/cs/ai/incremental-parsing-tree-sitter",
    parentHref: "/cs/ai/cfg-pushdown-automata#implementation-boundary",
    parentLabel: "문법을 따라 상태를 바꾸는 구문 분석기",
    question: "코드 한 곳을 고쳤을 때 구문 트리의 어느 부분을 다시 만들까?",
    closure: "Tree-sitter는 원래 트리에 수정 범위를 반영한 뒤 바뀌지 않은 하위 트리를 다시 써서 새 구체 구문 트리를 만든다.",
  },
  {
    id: "serving",
    label: "서빙",
    title: "형식 검사 뒤에 실행 권한 확인하기",
    href: "/cs/ai/structured-generation-serving",
    parentHref: "/cs/ai/grammar-tokenizer-decoding#matcher-boundary",
    parentLabel: "출력마다 따로 관리하는 문법 상태와 토큰 마스크",
    question: "요청마다 스키마와 작성 중인 문자열이 다르면 어떤 계산을 함께 쓸 수 있을까?",
    closure: "컴파일에 쓰인 조건이 일치할 때만 결과를 공유한다. 문법 검사 상태와 마스크는 출력마다 따로 둔다. 형식 검사 뒤에 내용이 사실인지, 요청자에게 실행 권한이 있는지 확인한다.",
  },
] as const;

export type StructuredGenerationNodeId =
  (typeof STRUCTURED_GENERATION_PATH)[number]["id"];

// 생성 경로와 기존 코드를 분석하는 경로는 스택을 배운 뒤에 갈라진다.
function relatedStages(id: StructuredGenerationNodeId) {
  const [formal, stack, mask, , serving] = STRUCTURED_GENERATION_PATH;
  return {
    formal: { previous: null, next: stack },
    stack: { previous: formal, next: mask },
    "token-mask": { previous: stack, next: serving },
    parser: { previous: stack, next: null },
    serving: { previous: mask, next: null },
  }[id];
}

function StageLink({
  id,
  current,
  label,
  title,
  href,
}: {
  id: StructuredGenerationNodeId;
  current: StructuredGenerationNodeId;
  label: string;
  title: string;
  href: string;
}) {
  return (
    <Link
      to={href}
      aria-current={id === current ? "step" : undefined}
      className={`flex min-h-9 flex-wrap items-baseline gap-x-2 border-l-2 py-1.5 pl-3 pr-2 ${
        id === current
          ? "border-primary text-foreground"
          : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
      }`}
    >
      <span className="text-[9px] font-bold text-primary">{label}</span>
      <strong className="break-keep text-[11px] leading-4">{title}</strong>
    </Link>
  );
}

export function StructuredGenerationLocator({
  current,
}: {
  current: StructuredGenerationNodeId;
}) {
  const node = STRUCTURED_GENERATION_PATH.find((candidate) => candidate.id === current)!;
  const { previous, next } = relatedStages(current);

  return (
    <aside
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="구조화 생성 학습 지도에서 현재 글의 위치"
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/ai/transformer-architecture" className="hover:text-primary">
          Transformer
        </Link>
        <span aria-hidden>›</span>
        <Link to="/cs/ai/llm-sampling-strategies" className="hover:text-primary">
          다음 토큰 선택
        </Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">
          {node.label}
        </strong>
      </nav>

      <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start">
        <div className="min-w-0">
          <span className="border border-primary/40 px-2 py-1 text-[10px] font-bold text-primary">
            개념
          </span>
          <p className="mt-2 max-w-3xl break-keep text-sm font-bold leading-6 sm:text-base sm:leading-7">
            {node.question}
          </p>
          <p className="mt-1 max-w-3xl text-[11px] leading-5 text-muted-foreground sm:text-xs sm:leading-6">
            {node.closure}
          </p>
        </div>
        <div className="border-l-2 border-primary/45 pl-3">
          <p className="text-[10px] font-bold text-muted-foreground">이해에 필요한 앞 개념</p>
          <Link
            to={node.parentHref}
            className="mt-0.5 block break-keep text-xs font-bold leading-5 hover:text-primary sm:text-sm sm:leading-6"
          >
            {node.parentLabel} ↗
          </Link>
        </div>
      </div>

      <div className="mt-3 border-t border-border pt-3" aria-label="구조화 생성의 두 구현 경로">
        <StageLink {...STRUCTURED_GENERATION_PATH[0]} current={current} />
        <div className="ml-3 border-l border-border pl-3">
          <StageLink {...STRUCTURED_GENERATION_PATH[1]} current={current} />
          <div className="mt-1 grid grid-cols-2 gap-2 sm:gap-4">
            <div>
              <p className="mb-1 pl-3 text-[9px] font-bold leading-4 text-muted-foreground">생성 후보 제한</p>
              <StageLink {...STRUCTURED_GENERATION_PATH[2]} current={current} />
              <StageLink {...STRUCTURED_GENERATION_PATH[4]} current={current} />
            </div>
            <div>
              <p className="mb-1 pl-3 text-[9px] font-bold leading-4 text-muted-foreground">작성 결과 분석</p>
              <StageLink {...STRUCTURED_GENERATION_PATH[3]} current={current} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-1 text-[11px] leading-4 sm:text-xs sm:leading-5">
        {previous ? (
          <Link to={previous.href} className="border-b border-border py-2 hover:border-primary hover:text-primary">
            <span className="block text-[10px] text-muted-foreground">← 이전</span>
            <strong className="break-keep">{previous.title}</strong>
          </Link>
        ) : <span aria-hidden />}
        {next ? (
          <Link to={next.href} className="border-b border-border py-2 text-right hover:border-primary hover:text-primary">
            <span className="block text-[10px] text-muted-foreground">이어서 읽기 →</span>
            <strong className="break-keep">{next.title}</strong>
          </Link>
        ) : <span aria-hidden />}
      </div>
    </aside>
  );
}

export function StructuredGenerationMapReturn({
  current,
}: {
  current: StructuredGenerationNodeId;
}) {
  const node = STRUCTURED_GENERATION_PATH.find((candidate) => candidate.id === current)!;
  const { next } = relatedStages(current);

  return (
    <aside className="not-prose my-8 border-y border-border py-5" aria-label="구조화 생성에서 이 글이 설명한 내용">
      <p className="text-[10px] font-bold text-primary">이 글에서 확인한 내용</p>
      <p className="mt-2 max-w-3xl break-keep text-base font-bold leading-7">
        {node.closure}
      </p>
      <Link
        to={next?.href ?? node.parentHref}
        className="mt-3 inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary"
      >
        {next ? next.title : node.parentLabel} →
      </Link>
    </aside>
  );
}
