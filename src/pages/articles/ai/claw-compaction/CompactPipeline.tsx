import { CitationBlock } from "@/components/ui/citation";
import PhaseTransitionViz from "./viz/PhaseTransitionViz";
import PreserveBoundaryViz from "./viz/PreserveBoundaryViz";
import RecoveryRetryViz from "./viz/RecoveryRetryViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMPACT_PIPELINE_SHORT } from "./viz/pipeline.shorts";

const ACTUAL_STEPS = [
  [
    "1 · 조건 확인",
    "should_compact",
    "첫 system message가 기존 compact summary라면 계산에서 빼고, 줄일 수 있는 message 수와 거친 token 추정치가 config를 넘는지 확인한다.",
  ],
  [
    "2 · 최근 구간 계산",
    "preserve_recent_messages",
    "기본 snapshot은 최근 4개 message를 남기지만, ToolResult부터 시작하게 되면 대응하는 ToolUse가 함께 남도록 경계를 앞당긴다.",
  ],
  [
    "3 · 규칙 기반 추출",
    "summarize_messages",
    "role별 개수, tool 이름, 최근 user request 3개, pending keyword 문장, file candidate, current work와 message별 160자 timeline을 만든다.",
  ],
  [
    "4 · 이어 붙이기",
    "merge + continuation",
    "기존 summary의 highlight와 새 highlight를 평평하게 합치고, 새 timeline만 넣은 synthetic system message 뒤에 recent tail을 붙인다.",
  ],
  [
    "5 · 기록",
    "record_compaction",
    "새 Session clone의 compaction count를 1씩 늘리고 removed count·summary를 기록한다. Caller가 이 결과를 채택해야 실제 runtime state가 바뀐다.",
  ],
] as const;

const TRIGGERS = [
  [
    "Manual · /compact",
    "사용자가 명시적으로 실행",
    "CompactionConfig 기본값(최근 4개, 거친 추정 10,000 token)을 쓴다. 줄일 message가 최근 보존 개수보다 많아야 실행된다.",
  ],
  [
    "Auto · conversation loop",
    "누적 provider input usage가 threshold 이상",
    "환경변수로 읽은 threshold를 쓰며 snapshot 기본값은 100,000이다. max_estimated_tokens=0으로 compact_session을 호출하고 최근 4개를 보존한다.",
  ],
  [
    "Recovery · CLI retry",
    "오류 문자열을 context overflow 계열로 분류",
    "4→2→1→0개를 남기는 최대 4 round를 시도한다. 오류가 알려 준 window가 있으면 70%를 이후 threshold로 쓰지만, 이는 provider별 output reserve를 계산한 보편 공식이 아니다.",
  ],
] as const;

const LOGIN_PROJECTION = [
  ["Goal", "로그인 401 재현 → 최소 수정 → 같은 test로 검증"],
  ["Evidence", "401 log와 auth config의 artifact URI·content digest·관찰 시각"],
  ["Permission", "auth.ts edit 허용, credential read 거부, 대기 중 action"],
  ["Receipt", "edit operation ID·before/after digest, test command·cwd·exit code"],
  ["Unresolved", "수정 뒤에도 남은 401, 기각되지 않은 가설, 다음 action"],
] as const;

export default function CompactPipeline() {
  return (
    <section id="compact-pipeline" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        실제 compact_session을 message 경계부터 따라가기
      </h2>

      <div className="not-prose my-6">
        <ShortExplainer spec={COMPACT_PIPELINE_SHORT} />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이 버전의 <code>compact_session</code>은 오래된 메시지를 정해진 순서와 규칙에 따라 훑고, 대화를 이어 갈 때 쓸 짧은 메시지를 만든다. 별도의 모델이 의미를 해석해 다시 쓰지 않는다. 그래서 같은 입력에서 같은 결과를 얻기는 쉽지만 규칙에 없는 정보까지 남으리라고 기대하기는 어렵다.
        </p>
      </div>

      <div className="not-prose my-8 divide-y divide-border rounded-lg border border-border">
        {ACTUAL_STEPS.map(([step, operation, detail]) => (
          <div
            key={step}
            className="grid min-w-0 gap-2 p-4 sm:grid-cols-[8.5rem_10rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-xs font-bold text-primary">{step}</p>
            <code className="break-words text-xs font-semibold">{operation}</code>
            <p className="break-words text-sm leading-6 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>토큰 수를 추정하고 요약에 넣을 내용을 고르는 규칙</h3>
        <p>
          프로그램은 텍스트의 바이트 수를 대략 4로 나눠 토큰 수를 추정한다. 실제 토크나이저가 세는 값과 다를 수 있다. 요약도 메시지를 역할별로
          세고 도구 이름을 집계한 뒤 사용자의 마지막 요청 몇 개를 잘라 넣는 방식으로 만든다.
        </p>
        <p>
          남은 일은 <code>todo</code>, <code>next</code>, <code>pending</code>, <code>follow up</code>, <code>remaining</code> 같은 영어 표현을 포함한 문장에서 찾는다. 파일 후보로는 빗금과 특정 확장자가 있는 문자열을 최대 8개 고른다.
        </p>
        <p>
          진행 순서를 보여 주는 각 항목은 160자에서 자른다. 현재 작업에는 내용이 비어 있지 않은 마지막 텍스트를 최대 200자까지 넣는다.
        </p>
        <p>
          그러므로 한국어로 “아직 인증 scope 확인이 남음”이라고 적힌 permission
          denial이나 긴 test output 끝의 실패 원인은 이 규칙에서 빠질 수 있다.
          이 구현을 “typed fact compressor”라고 부르면 실제 보장보다 강한 인상을
          준다. 정확한 표현은 <strong>형식이 있는 문자열 heuristic</strong>이고,
          typed login state는 그 위에 더할 hardening이다.
        </p>
      </div>

      <div
        id="paper-claw-compaction-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · compact_session이 메시지를 줄이는 과정
        </p>
        <CitationBlock
          source="ultraworkers/claw-code — compact.rs at b71afdd…"
          citeKey={2}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/compact.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> 세션이 커졌을 때 어떤 메시지를 줄이고 최근 메시지 중 어디까지 원문을 남길지 매번 같은 기준으로 정해야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> 함수는 압축 조건을 검사하고 이전 요약을 제외한 뒤 도구 호출과 결과가 갈라지지 않도록 경계를 조정한다. 이어서 규칙에 따라 요약을 만들고 새 시스템 메시지와 압축 기록을 함께 반환한다.</p>
            <p><strong>전제·조건:</strong> 링크한 커밋에서 메시지 역할과 ContentBlock의 구조, 바이트 수를 기준으로 토큰을 추정하는 방식과 기본 설정을 확인했다.</p>
            <p><strong>근거 범위:</strong> 역할과 도구, 요청, 남은 일, 파일, 현재 작업, 진행 순서를 실제로 어떻게 추리고 최근 메시지를 어디까지 남기는지 알 수 있다.</p>
            <p><strong>비주장:</strong> LLM semantic summary, typed permission·effect receipt 보존, 실제 tokenizer와의 일치, summary fidelity 검증을 구현했다는 근거는 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>ToolUse와 ToolResult는 한 쌍으로 남긴다</h3>
      </div>

      <PreserveBoundaryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          메시지를 뒤에서부터 N개만 남기면 첫 메시지가 <code>ToolResult</code>일 수 있다. 그러면 앞서 어시스턴트가 보낸 <code>ToolUse</code>은 사라지고 결과만 남아 모델 제공자가 요청을 거부한다.
        </p>
        <p>
          이 함수는 남길 첫 메시지가 ToolResult인지 확인한다. 바로 앞에 ToolUse가 있으면 경계를 한 칸 앞당겨 둘을 함께 남긴다.
          이미 호출과 결과가 떨어져 있다면 더 앞까지 거슬러 올라가 결과만 남지 않는 지점을 찾는다.
        </p>
        <p>
          다만 두 메시지가 이웃해 있다는 사실만 확인한다. 도구 호출 식별자가 일치하는지, 수정 결과에 작업을 대조할 요약값이 있는지, 여러 호출 중
          결과가 빠진 것은 없는지는 따로 살펴야 한다.
        </p>
        <p>
          이 검사는 모델 제공자가 400 오류를 돌려줄 상황을 줄이는 데 그친다. 실제로 어떤 변경이 일어났는지까지 대조하지는 않는다.
        </p>
        <pre className="overflow-x-auto text-xs">
          {`[assistant] ToolUse(id="edit-7", name="write_file")
----------- raw keep boundary -----------
[tool]      ToolResult(id="edit-7", output="written")
[assistant] "이제 login test를 실행하겠습니다"

guard 결과: boundary를 한 칸 앞당겨 ToolUse부터 보존`}
        </pre>
        <p>
          검사가 닿는 곳은 남길 첫 메시지의 첫 블록과 바로 앞 메시지뿐이다. 위 예에서는 호출 없이 결과만 전달되는 오류를 막는다. 세션 전체에서 <code>edit-7</code>이 한 번만 쓰였는지, 각 호출과 결과의 식별자가 정확히 짝을 이루는지는 세션 전체를 훑어 확인해야 한다.
        </p>
      </div>

      <div className="not-prose my-8">
        <PhaseTransitionViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>수동 압축과 자동 압축, 오류 복구가 시작되는 조건</h3>
        <p>
          아래 수치는 이 커밋의 기본값이다. 모든 모델에 맞는 권장값으로 볼 수는 없다. 수동 압축은 프로그램이 추정한 토큰 수를 보고, 자동 압축은
          모델 제공자가 보고한 누적 입력 사용량을 본다.
        </p>
        <p>
          오류 복구는 요청이 실패한 뒤 오류 문구를 보고 시작한다. 이때는 무엇을 기준으로 재시도할지도 달라진다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {TRIGGERS.map(([trigger, signal, behavior]) => (
          <div
            key={trigger}
            className="grid min-w-0 gap-2 p-4 md:grid-cols-[11rem_13rem_minmax(0,1fr)] md:gap-5"
          >
            <p className="break-words text-sm font-bold">{trigger}</p>
            <p className="break-words text-sm text-primary">{signal}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{behavior}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>재시도할 때도 어떤 요청인지 구분할 수 있어야 한다</h3>
      </div>

      <RecoveryRetryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          명령줄 프로그램(CLI)은 <code>context_window</code>, “no parseable body”, 디코딩 실패 같은 문구도 입력 한도를 넘었을 가능성이 있는 오류로 분류한다. 그 뒤 남겨 둘 최근 메시지 수를 4, 2, 1, 0 순으로 줄이며 최대 네 번 다시 시도한다.
        </p>
        <p>
          현재 코드는 두 번째 시도부터 제거한 메시지가 0개면 멈춘다. 첫 시도부터 이 기준을 적용하는 방법도 있다. 줄어든 메시지가 0개이고 다시
          압축해도 보낼 내용이 그대로라면 즉시 중단하는 편이 낫다.
        </p>
        <p>
          문자열 분류는 provider가 같은 문장을 다른 장애에 쓰면 잘못 retry할 수 있다. structured error code가 있으면 그쪽을 우선하고, context
          문제가 아닌 인증·rate limit·permission 실패는 반복하지 않는다. 분류 규칙과 provider adapter version을 receipt에 남겨야 오분류를
          재현할 수 있다.
        </p>
        <p>
          retry할 때는 원 user request와 session branch를 그대로 유지한다. write effect의 operation
          ID·idempotency key를 먼저 조회하고 permission 범위를 넓히지 않은 채 다시 평가한다. 전체 recovery에는 token·latency budget을
          두며, 네 번 모두 실패하면 마지막 오류와 시도한 preserve schedule을 숨기지 않고 사용자에게 돌려준다.
        </p>
      </div>

      <div
        id="paper-claw-compaction-recovery"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · 명령줄 프로그램의 오류 복구와 재시도
        </p>
        <CitationBlock
          source="ultraworkers/claw-code — rusty-claude-cli main.rs at b71afdd…"
          citeKey={3}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/rusty-claude-cli/src/main.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> 모델 제공자의 입력 한도를 넘겨 요청이 실패했다면 한 번 압축해도 여전히 한도를 넘을 수 있다.</p>
            <p><strong>핵심 아이디어·기여:</strong> CLI는 오류 문구를 분류하고 서버의 입력 한도를 읽을 수 있으면 그 값의 70%를 기준으로 삼는다. 재시도하면서 남길 최근 메시지 수를 4→2→1→0으로 줄인다.</p>
            <p><strong>전제·조건:</strong> 이 커밋의 CLI와 지원하는 서버가 돌려주는 알려진 오류 문구, Trident와 요약을 함께 쓰는 압축 경로에서 최대 4회 시도하는 경우를 다룬다.</p>
            <p><strong>근거 범위:</strong> 오류 복구가 시작되는 조건과 남길 메시지 수, 일부만 압축한 상태를 실행에 반영하고 최종 오류를 반환하는 과정을 확인할 수 있다.</p>
            <p><strong>비주장:</strong> 디코딩 실패에는 입력 한도 초과 외의 원인도 있다. 토크나이저와 출력 예산에 따라 70%가 적절하지 않을 수 있다. 요청을 다시 보내도 도구가 이미 일으킨 변화는 되돌아가지 않는다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>로그인 401에서 최소 안전선이 될 projection</h3>
        <p>
          actual heuristic을 보고 나면 무엇을 더해야 하는지가 분명해진다. 로그인 사례에서는 아래 다섯 field를 versioned schema로 저장하고,
          summary text는 사람이 읽는 projection으로 만드는 편이 안전하다. parse나 invariant check가 실패하면 기존 context를 유지하는 fail-
          closed 정책을 적용한다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {LOGIN_PROJECTION.map(([field, value]) => (
          <div
            key={field}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4"
          >
            <code className="break-words text-xs font-bold text-primary">{field}</code>
            <p className="break-words text-sm leading-6 text-muted-foreground">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
