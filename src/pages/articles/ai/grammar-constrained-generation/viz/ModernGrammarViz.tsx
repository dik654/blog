import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

// 공통 무대를 좁은 화면에서도 글자 크기를 유지하는 세로 흐름으로 그린다.
function Strip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <div className={`min-w-0 rounded-md border px-2 py-2 text-center text-sm leading-5 [overflow-wrap:anywhere] ${active ? "border-primary bg-primary/5 font-bold text-primary" : "border-border"}`}>
      {children}
    </div>
  );
}

function Down() {
  return <div className="text-center text-base leading-5 text-primary" aria-hidden>↓</div>;
}

function Symbols({ symbols, count, errorAt }: { symbols: string; count: number; errorAt?: number }) {
  return (
    <div className="flex justify-center gap-1.5 font-mono text-base">
      {Array.from(symbols, (symbol, index) => (
        <span
          key={index}
          className={`inline-grid h-9 w-8 place-items-center rounded border ${index === errorAt
            ? "border-red-700 font-bold text-red-700 line-through"
            : index < count ? "border-primary bg-primary/5 font-bold text-primary" : "border-dashed border-border text-muted-foreground"}`}
        >
          {symbol === " " ? "␣" : symbol}
        </span>
      ))}
    </div>
  );
}

const FORMAL = [
  { label: "쓸 기호 고르기", summary: "Σ = { [, ], 0, 1, 쉼표 }", note: "여는 괄호와 닫는 괄호는 서로 다른 기호다. 두 괄호에 숫자 0과 1, 쉼표를 더한 다섯 기호가 이 예에서 쓸 수 있는 전부다." },
  { label: "순서대로 잇기", summary: "[0]의 길이 3", note: "여는 괄호, 0, 닫는 괄호를 차례로 붙이면 길이가 3인 문자열 [0]이 된다. 아무 기호도 쓰지 않은 빈 문자열 ε의 길이는 0이다." },
  { label: "순서 검사", summary: "[0] ∈ L", note: "숫자 하나를 괄호로 감싸면 규칙에 맞는다. [0]은 허용한 문자열의 집합 L에 속하지만 닫는 괄호로 시작한 ][는 들어가지 못한다." },
  { label: "규칙으로 만들기", summary: "S ⇒ array ⇒ [ value ] ⇒ [ 0 ]", note: "시작 기호 S에 규칙을 차례로 적용해 같은 [0]을 만들 수 있다. array와 value는 도중에 다른 기호로 바뀌고 두 괄호와 0은 끝까지 남는다." },
] as const;

export function FormalLanguageViz() {
  return (
    <SceneShell
      playbackId="formal-language-viz"
      eyebrow="배열 한 줄"
      title="다섯 기호로 [0] 만들기"
      description="위에서 기호를 골라 아래에 붙인다. 순서를 바꾸면 어느 자리에서 규칙이 어긋날까?"
      ariaLabel="기호 다섯 개에서 길이 3인 문자열을 만들고 배열 규칙에 맞는지 확인하는 과정"
      scenes={FORMAL}
      render={(active) => (
        <div className="mx-auto max-w-sm text-center text-sm">
          <Symbols symbols="[]01," count={5} />
          <Down />
          <Symbols symbols="[0]" count={active >= 1 ? 3 : 0} />
          <div className={active >= 2 ? "" : "invisible"}>
            <Down />
            <div className="grid grid-cols-2 gap-3">
              <Strip active>[0] 통과</Strip>
              <Strip>][ 거부</Strip>
            </div>
          </div>
          <div className={active === 3 ? "mt-4" : "invisible mt-4"}>
            <Strip active>S ⇒ array ⇒ [ value ] ⇒ [ 0 ]</Strip>
          </div>
        </div>
      )}
    />
  );
}

const PARENS = "(()())";
const STACK_SCENES = [
  { label: "읽기 전", summary: "열린 괄호 0개", note: "처음에는 스택이 비어 있다. 유한한 상태 번호만으로는 몇 겹까지 열릴지 모르는 괄호의 깊이를 전부 구별할 수 없다." },
  ...Array.from(PARENS, (char, index) => {
    const depth = Array.from(PARENS.slice(0, index + 1)).reduce((n, c) => n + (c === "(" ? 1 : -1), 0);
    return {
      label: `${index + 1}번째 · ${char === "(" ? "넣기" : "꺼내기"}`,
      summary: `열린 괄호 ${depth}개`,
      note: char === "("
        ? "여는 괄호를 읽을 때마다 스택 맨 위에 하나씩 쌓는다. 나중에 닫아야 할 괄호가 한 개 더 생겼다는 뜻이다."
        : index === PARENS.length - 1
          ? "입력을 다 읽었고 스택도 비었다. 열린 괄호를 모두 닫았으므로 통과한다. 스택이 비었을 때 닫는 괄호가 또 나오면 즉시 거부한다."
          : "닫는 괄호를 읽으면 가장 최근에 연 괄호부터 꺼낸다. 나중에 넣은 항목을 먼저 꺼내는 순서를 후입선출(LIFO)이라 한다.",
    };
  }),
];

export function PushdownStackViz() {
  return (
    <SceneShell
      playbackId="pushdown-stack-viz"
      eyebrow="괄호 짝과 스택"
      title="(()())를 왼쪽부터 한 글자씩 읽으면 어떻게 될까?"
      description="실선은 읽은 기호다. 아래 칸에는 아직 닫지 않은 괄호만 쌓인다."
      ariaLabel="푸시다운 오토마타가 괄호 여섯 개를 차례로 읽으며 스택을 바꾸는 과정"
      scenes={STACK_SCENES}
      render={(active) => {
        const stack: number[] = [];
        for (let i = 0; i < active; i++) {
          if (PARENS[i] === "(") stack.push(i + 1);
          else stack.pop();
        }
        return (
          <div className="mx-auto max-w-sm text-center text-sm">
            <Symbols symbols={PARENS} count={active} />
            <Down />
            <div className="mx-auto flex h-28 max-w-44 flex-col-reverse gap-1 border-x border-b border-border p-2">
              {stack.map((position, index) => (
                <Strip key={position} active={index === stack.length - 1}>{position}번째 (</Strip>
              ))}
              {stack.length === 0 && <span className="pb-2">빈 스택</span>}
            </div>
            <p className="mt-3">{active === PARENS.length ? "입력 끝 · 빈 스택 → 통과" : "다음 기호를 기다리는 중"}</p>
          </div>
        );
      }}
    />
  );
}

const PARSER = [
  { label: "원본 읽기", summary: "const x = {a: 1}", note: "Tree-sitter는 이미 작성한 소스를 읽는다. 이전 구문 트리가 있으면 그 트리도 함께 받는다. 언어 모델이 낸 다음 토큰 점수는 입력으로 쓰지 않는다." },
  { label: "구문 트리", summary: "객체 → 키와 값", note: "구체 구문 트리에는 키와 값뿐 아니라 중괄호와 콜론 같은 구두점, 원본에서 각 기호가 차지한 범위도 남는다." },
  { label: "숫자 수정", summary: "1 → 10", note: "한 바이트가 늘어났다는 편집 정보를 반영하고 바뀌지 않은 하위 트리를 재사용한다. 편집기가 전체를 다시 분석하는 부담이 줄어든다." },
  { label: "생성과 비교", summary: "트리와 마스크", note: "구문 분석기는 오류가 있는 소스에서도 쓸 만한 트리를 복구한다. 생성 중에는 지금까지 쓴 접두사로 다음에 허용할 토큰을 골라 마스크를 만든다." },
] as const;

export function IncrementalParserViz() {
  return (
    <SceneShell
      playbackId="incremental-parser-viz"
      eyebrow="Tree-sitter"
      title="1을 10으로 고친 뒤에도 남는 구조"
      description="객체 하나를 확대해 키와 값이 걸린 위치를 본다. 마지막에는 생성 중에 쓰는 마스크와 비교한다."
      ariaLabel="소스에 있는 객체의 구문 트리에서 숫자를 수정하고 토큰 마스크와 비교하는 과정"
      scenes={PARSER}
      render={(active) => (
        <div className="mx-auto max-w-sm text-center text-sm">
          <Strip active={active === 0}><code>{`const x = {a: ${active >= 2 ? 10 : 1}}`}</code></Strip>
          <div className={active > 0 ? "" : "invisible"}>
            <Down />
            <div className="font-semibold">{"객체 { … }"}</div>
            <div className="mx-auto my-1 h-4 w-px bg-border" />
            <div>키와 값의 쌍</div>
            <div className="mx-auto mt-2 grid w-2/3 grid-cols-2 border-t border-border">
              <span className="h-3 border-l border-r border-border" />
              <span className="h-3 border-r border-border" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              <Strip>키 a</Strip><Strip>:</Strip><Strip active={active === 2}>값 {active >= 2 ? 10 : 1}</Strip>
            </div>
          </div>
          <div className={active === 3 ? "mt-4" : "invisible mt-4"}>
            <Strip active>생성 중의 접두사 → 토큰 마스크</Strip>
          </div>
        </div>
      )}
    />
  );
}

const MASK = [1, 0, 1, 0] as const;
const CANDIDATES = ["␣42}", '␣"', "␣4", "true"] as const;
const TOKEN_STEPS = [
  { label: "접두사와 후보", summary: '{"age": + ␣42}', note: "age 뒤에 정수를 쓸 차례다. 토크나이저의 어휘에 공백과 42, 닫는 중괄호를 한데 묶은 토큰이 있다고 하자(가정)." },
  { label: "끝까지 읽기", summary: "공백 → 4 → 2 → }", note: "문법과 어휘를 함께 컴파일하면 토큰 안의 바이트를 차례로 읽을 때마다 상태가 어떻게 바뀌는지 안다. 이 토큰은 객체를 닫는 마지막 기호까지 규칙에 맞는다." },
  { label: "후보 표시", summary: "[1,0,1,0]", note: "도중에 한 바이트라도 규칙을 어기면 토큰 전체를 막는다. 이 예에서는 0번과 2번만 끝까지 통과해 마스크에 1이 남는다." },
  { label: "선택과 갱신", summary: '{"age": 42}', note: "금지한 토큰의 점수는 −∞로 바꿔 확률을 0으로 만든다. 남은 분포에서 0번을 뽑았다면(가정) 이 요청의 검사기는 토큰을 받아 객체를 닫은 상태로 옮겨 간다." },
];

export function TokenMaskViz() {
  return (
    <SceneShell
      playbackId="token-mask-viz"
      eyebrow="문자에서 토큰으로"
      title="공백부터 닫는 괄호까지 한 토큰이라면?"
      description="후보 네 개 가운데 0번 토큰을 펼쳐 본다(가정). ␣는 공백 한 칸이다."
      ariaLabel="age 값으로 쓸 토큰의 전체 바이트를 읽고 마스크에서 허용한 0번 토큰을 고르는 과정"
      scenes={TOKEN_STEPS}
      render={(active) => (
        <div className="mx-auto max-w-sm text-center text-sm">
          <Strip active={active === 0}><code>{'{"age":'}</code> 다음에 올 0번 후보</Strip>
          <Down />
          <Symbols symbols=" 42}" count={active > 0 ? 4 : 0} />
          <div className="mt-3">
            <div className="grid grid-cols-4 gap-1.5">
              {MASK.map((bit, index) => (
                <div key={index}>
                  <span className="mb-1 block text-sm">{index}번<br /><code>{CANDIDATES[index]}</code></span>
                  <Strip active={active >= 2 && bit === 1}>{active < 2 ? "?" : active === 3 ? bit === 1 ? "ℓ" : "−∞" : bit}</Strip>
                </div>
              ))}
            </div>
          </div>
          <div className={active === 3 ? "" : "invisible"}>
            <Down />
            <Strip active>0번 선택 → <code>{'{"age": 42}'}</code></Strip>
          </div>
        </div>
      )}
    />
  );
}

const SERVING = [
  { label: "요청별 규칙", summary: "A와 B의 도구", note: "한 배치에 묶인 두 요청도 쓸 수 있는 도구와 인자 형식이 다를 수 있다. A에는 날씨와 검색, B에는 결제와 환불 도구를 허용한다(가정)." },
  { label: "재사용 조건", summary: "세 항목 모두 일치", note: "각 요청의 스키마와 토크나이저 버전, 엔진 버전이 저장한 값과 모두 일치해야 컴파일한 문법을 다시 쓸 수 있다." },
  { label: "각자 만든 접두사", summary: "마스크도 따로", note: "A는 도구 이름을 쓰고 B는 금액을 쓸 차례다. 시퀀스마다 지금까지 만든 접두사가 다르므로 검사 상태를 따로 갱신해 각자 쓸 마스크를 만든다." },
  { label: "실행 전 검사", summary: "형식 통과 후", note: "형식에 맞아도 실제 사용자 ID가 있는지, 실행 권한과 잔액이 충분한지 따로 확인한다. 금액 한도와 명령의 안전성도 정책에 맞아야 실행할 수 있다." },
];

export function StructuredServingViz() {
  return (
    <SceneShell
      playbackId="structured-serving-viz"
      eyebrow="두 요청을 한 배치에서 처리할 때"
      title="문법은 다시 써도 생성 위치는 따로 기억한다"
      description="왼쪽은 요청 A, 오른쪽은 요청 B다. 한 열 안에서 다음에 검사할 항목을 따라 내려간다."
      ariaLabel="두 요청의 도구와 캐시 키, 개별 상태와 마스크, 형식 통과 후 별도 승인 검사"
      scenes={SERVING}
      render={(active) => (
        <div className="mx-auto grid max-w-md grid-cols-2 gap-x-3 text-center text-sm">
          {["A", "B"].map((id, index) => (
            <div key={id} className="min-w-0">
              <Strip active={active === 0}>
                요청 {id}<br />
                <code>{index ? "payment" : "weather"}</code><br />
                <code>{index ? "refund" : "search"}</code>
              </Strip>
              <Down />
              <Strip active={active === 1}>스키마<br />토크나이저 버전<br />엔진 버전</Strip>
              <Down />
              <Strip active={active === 2}>{index ? "금액" : "도구 이름"}<br />마스크 {id}</Strip>
              <Down />
              <div>형식 통과</div>
              <Down />
              <Strip active={active === 3}>권한과 정책{index === 1 && <><br />잔액과 한도</>}</Strip>
            </div>
          ))}
        </div>
      )}
    />
  );
}

const CHECKS = [
  { label: "올바른 순서", summary: "[0] 통과", word: "[0]", bad: undefined, note: "여는 괄호 다음에 0이 오고, 그다음에 닫는 괄호가 왔다. [0]은 이 배열 규칙으로 만들 수 있으므로 L에 속한다." },
  { label: "첫 기호에서 거부", summary: "][ 거부", word: "][", bad: 0, note: "배열은 여는 괄호로 시작해야 한다. ][는 첫 기호부터 닫는 괄호여서 뒤에 무엇을 붙여도 허용할 수 없다." },
  { label: "숫자에서 거부", summary: "[01 거부", word: "[01", bad: 2, note: "이 규칙에서 원소는 한 자리 숫자다. 0 뒤에 쉼표 없이 1이 붙었으므로 맨 끝에 닫는 괄호만 더해도 규칙을 통과하지 못한다." },
] as const;

export function MembershipViz() {
  return (
    <SceneShell
      eyebrow="문자열 세 개를 같은 규칙으로 검사하기"
      title="처음 어긋나는 기호는 어디일까?"
      description="실선은 규칙에 맞게 읽은 기호, 취소선은 처음 어긋난 기호다. 점선은 읽지 않아도 되는 자리다."
      ariaLabel="배열 안에 0이나 1을 쉼표로 구분해 쓰는 규칙으로 세 문자열의 소속을 판정하는 과정"
      scenes={CHECKS}
      render={(active) => {
        const { word, bad } = CHECKS[active];
        return (
          <div className="mx-auto max-w-sm text-center text-sm">
            <Symbols symbols={word} count={bad ?? word.length} errorAt={bad} />
            <Down />
            <div className="grid grid-cols-3 items-center gap-1">
              {["[", "0 또는 1", "] 또는 ,"].map((rule, i) => (
                <div key={rule} className={bad !== undefined && i > bad ? "opacity-50" : ""}>
                  <span className="mb-1 block">{i + 1}번째</span>
                  <Strip active={i === (bad ?? word.length - 1)}>{rule}</Strip>
                </div>
              ))}
            </div>
            <Down />
            <Strip active={bad === undefined}>{word} {bad === undefined ? "∈ L · 통과" : "∉ L · 거부"}</Strip>
          </div>
        );
      }}
    />
  );
}

const RULES = [
  { label: "정규표현식", summary: "유한한 상태", pattern: "[ → 0 또는 1 → ]", note: "이 예처럼 정해진 자리에 한 자리 숫자만 넣으면 유한한 상태로 검사할 수 있다. 전화번호나 날짜의 고정된 형식도 마찬가지다." },
  { label: "문맥 자유 문법", summary: "재귀", pattern: "array → [ value ]", note: "값 자리에 다시 배열을 허용하려면 value를 array로 바꾸는 규칙을 더한다. 이 전개를 거듭하면 중첩 깊이에 상한을 둘 필요가 없다." },
  { label: "JSON 스키마", summary: "타입과 허용 값", pattern: "type = array", note: "배열의 원소를 0 또는 1로 제한하면 [0]은 통과한다. 스키마에서 지원하는 조건을 문법으로 옮겨도 값이 사실인지, 누가 실행할 수 있는지는 별도로 확인해야 한다." },
] as const;

export function StructureRulesViz() {
  return (
    <SceneShell
      eyebrow="어떤 구조까지 허용할까?"
      title="같은 [0]에 세 가지 규칙 적용하기"
      description="한 자리 숫자만 허용할 때와 그 자리에 다시 배열을 넣어도 될 때를 비교한다."
      ariaLabel="정규표현식, 문맥 자유 문법, JSON 스키마로 배열의 구조를 검사하는 예"
      scenes={RULES}
      render={(active) => (
        <div className="mx-auto max-w-sm text-center text-sm">
          <Symbols symbols="[0]" count={3} />
          <Down />
          <Strip>{RULES[active].pattern}</Strip>
          <Down />
          {active === 1 ? (
            <div className="grid grid-cols-2 gap-3">
              <Strip>value → 0<br />[0]</Strip>
              <Strip active>value → array<br />[[0]]</Strip>
            </div>
          ) : active === 2 ? (
            <Strip active>items → enum [0, 1]<br />0은 허용한 값</Strip>
          ) : (
            <Strip active>0을 읽은 뒤 ]로 닫으면 통과</Strip>
          )}
        </div>
      )}
    />
  );
}

const NEXT = [
  { label: "접두사", summary: "[0", note: "지금까지 만든 [0을 접두사로 넘긴다. 0까지 읽었지만 아직 대괄호 한 쌍을 다 닫지 않았다." },
  { label: "허용 문자", summary: "] 또는 쉼표", note: "배열을 여기서 끝낼 때는 닫는 괄호를 쓰고, 원소를 더 쓸 때는 쉼표를 넣는다. 쉼표를 고르면 다시 값이 올 차례다." },
  { label: "기억할 내용", summary: "열린 괄호와 현재 위치", note: "중첩까지 허용하면 괄호를 하나 닫은 뒤 어느 배열로 돌아갈지 기억해야 한다. 토큰에 여러 기호가 들어 있다면 마지막 기호까지 이어서 읽어야 한다." },
] as const;

export function PrefixHandoffViz() {
  return (
    <SceneShell
      eyebrow="다음 문자를 고를 때 필요한 정보"
      title="[0 뒤에서 배열을 닫을까, 값을 하나 더 쓸까?"
      description="닫는 괄호와 쉼표를 번갈아 붙여 보면 다음에 할 일이 달라진다."
      ariaLabel="접두사에서 이어지는 두 경로와 각각에서 필요한 다음 검사"
      scenes={NEXT}
      render={(active) => (
        <div className="mx-auto max-w-sm text-center text-sm">
          <Symbols symbols="[0" count={2} />
          <div className="mt-2">열린 괄호 한 개</div>
          <div className="mx-auto mt-2 h-3 w-px bg-border" />
          <div className="mx-auto h-3 w-1/2 border-x border-t border-border" />
          <div className="grid grid-cols-2 gap-3">
            {["]", ","].map((char, i) => (
              <div key={char}>
                <Strip active={active === 1}>{active ? <span className="font-mono text-base">[0<strong>{char}</strong></span> : "다음 문자 ?"}</Strip>
                <div className={active === 2 ? "" : "invisible"}>
                  <Down />
                  <Strip active>{i ? "다음 값 필요" : "배열 완성"}<br />{i ? "열린 괄호 1개" : "열린 괄호 0개"}</Strip>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    />
  );
}
