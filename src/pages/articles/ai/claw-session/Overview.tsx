import ShortExplainer from "@/components/viz/ShortExplainer";
import { SESSION_RECORD } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import SessionStructViz from "./viz/SessionStructViz";

const SCENARIO_TRACE = [
  [
    "PINNED RECORD",
    "1 · Session",
    "session_id와 workspace_root가 작업의 바깥 identity를 이룬다.",
  ],
  [
    "PINNED RECORD",
    "2 · User",
    "401 수정 요청을 typed user message로 저장한다.",
  ],
  [
    "PINNED RECORD",
    "3 · Assistant",
    "read/search·edit·test 제안을 ToolUse block과 call id로 저장한다.",
  ],
  [
    "PINNED LOOP",
    "4 · Permission·effect",
    "Host가 권한을 판정하고 허용된 tool을 실행한다. 결정 actor는 message schema에 없다.",
  ],
  [
    "PINNED RECORD",
    "5 · ToolResult",
    "tool_use_id로 결과와 원래 call을 연결한다.",
  ],
  [
    "HARDENING",
    "6 · Test receipt",
    "Command·cwd·exit code·artifact digest를 검증 evidence로 남겨야 한다.",
  ],
  [
    "PINNED RECORD",
    "7 · Final response",
    "더는 ToolUse가 없는 assistant message로 결과를 설명한다.",
  ],
] as const;

const RECORD_TERMS = [
  [
    "Session",
    "여러 turn을 같은 작업으로 이어 주는 durable identity와 저장 record",
  ],
  [
    "Turn",
    "사용자 입력 하나에서 최종 assistant 응답까지 이어지는 한 번의 처리",
  ],
  ["Attempt", "한 turn 안의 개별 model request 또는 tool 실행 시도"],
  ["Effect", "파일 수정·process 실행처럼 workspace나 외부 세계를 바꾸는 결과"],
] as const;

const MESSAGE_BLOCKS = [
  ["System · User · Assistant · Tool", "누가 만든 message인지 구분하는 role"],
  ["Text", "사용자 입력과 최종 설명처럼 일반 text를 담는 block"],
  ["ToolUse", "call id·tool name·input을 묶어 실행 제안을 식별하는 block"],
  [
    "ToolResult",
    "tool_use_id로 원래 call과 연결하고 output·오류 여부를 담는 block",
  ],
  [
    "Thinking",
    "provider가 제공하고 runtime이 저장하기로 한 경우의 typed block",
  ],
] as const;

const SCHEMA_BOUNDARY = [
  [
    "저장됨 · session_meta",
    "version · session_id · timestamps · fork · workspace_root · model",
  ],
  [
    "저장됨 · message",
    "role · typed blocks · optional usage · tool call/result correlation",
  ],
  ["저장됨 · compaction", "count · removed_message_count · summary"],
  ["저장됨 · history", "timestamp가 있는 prompt history record"],
  [
    "확인되지 않음",
    "attempt revision · policy actor/decision · effect receipt · artifact bytes",
  ],
] as const;

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        세션은 모델의 기억이 아니라 작업을 다시 찾는 durable record다
      </h2>

      <ShortExplainer spec={SESSION_RECORD} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          사용자가 로그인 401 오류를 고쳐 달라고 했다고 하자. 모델이 원인을 설명하는 것만으로는 작업이 끝나지 않는다. Runtime은 어떤 요청에서 시작했는지, 어느 workspace를 읽었는지, 어떤 tool call이 허용됐고 실제로 무엇을 바꿨는지, 마지막 test가 통과했는지를 서로 이어 두어야 한다. process가 종료된 뒤에도 이 연결을 찾게 해 주는 단위가 session이다.
        </p>
        <p>
          모델에 보낼 입력은 요청할 때마다 다시 구성한다. 이때 참고하는 대화와 실행 기록을 세션(session)에 저장한다. 다음 요청의 입력을
          맥락(context)이라고 한다. 세션에 이전 기록이 남아 있어도 모델이 그 내용을 장기 기억으로 간직하는 것은 아니다.
        </p>
        <p>
          다음 입력에 어떤 내용을 고르고 무엇을 압축할지는 <a href="/cs/ai/context-engineering">컨텍스트 엔지니어링</a>에서 다룬다. 여기서는 저장한 대화와 실행 기록을 보고 어디까지 같은 작업으로 볼 수 있는지 살핀다.
        </p>
        <p>
          그림을 보기 전에 세 가지를 예측해 보자.
        </p>
        <ol>
          <li>Streaming 중인 불완전한 tool JSON을 durable session message로 바로 commit해야 할까?</li>
          <li>Edit attempt가 timeout되고 ToolResult가 없으면 workspace effect도 없었다고 볼 수 있을까?</li>
          <li>Session을 resume하면 이전 effect가 자동 rollback되거나 안전하게 한 번만 재실행될까?</li>
        </ol>
        <p>
          아래 그림은 pinned 구조체를 그대로 옮긴 class diagram이 아니라, 실제
          typed record와 운영에 필요한 effect·authority·attempt 경계를 함께 놓은
          <strong> 목표 architecture</strong>다. Pinned source에서 확인된
          범위는 이어지는 source block과 schema ledger에서 따로 표시한다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <SessionStructViz />
      </div>

      <ContentBoundary article="claw-session" />

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SCENARIO_TRACE.map(([status, step, detail]) => (
          <article
            key={step}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <p className="break-words text-[0.65rem] font-bold tracking-wide text-muted-foreground">
              {status}
            </p>
            <p className="mt-1 break-words text-xs font-bold text-primary">
              {step}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
              {detail}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>세션 안에서 요청과 실행 결과를 구분한다</h3>
        <p>
          프로그램이 갑자기 종료됐을 때 무엇을 다시 실행해도 되는지 알려면 이 네 가지를 구분해야 한다. 한 세션에 여러 차례의 대화가 들어가고, 한
          차례의 대화에서도 모델에 요청을 다시 보내거나 도구를 여러 번 호출할 수 있다.
        </p>
        <p>
          도구를 실행한 시도와 그 결과로 실제 일어난 변화도 따로 봐야 한다. 예를 들어 파일 수정을 요청하고 응답을 기다리다 시간이 초과됐더라도
          파일은 이미 바뀌었을 수 있다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {RECORD_TERMS.map(([term, meaning]) => (
          <div
            key={term}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4"
          >
            <code className="break-words text-xs font-bold text-primary">
              {term}
            </code>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {meaning}
            </p>
          </div>
        ))}
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {SCHEMA_BOUNDARY.map(([scope, fields]) => (
          <div
            key={scope}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4"
          >
            <p className="break-words text-sm font-semibold">{scope}</p>
            <code className="break-words text-xs leading-6 text-primary">
              {fields}
            </code>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>이 버전에 실제로 저장되는 정보</h3>
        <p>
          이 커밋의 <code>Session</code>에는 세션 식별자와 생성·수정 시각, 유형을 구분한 메시지, 대화 압축과 분기 정보가 들어 있다. 작업 공간의 최상위 경로와 프롬프트 기록, 사용한 모델도 남는다.
        </p>
        <p>
          메시지마다 역할이 있고 내용은 여러 블록으로 나뉜다. 덕분에 어시스턴트가 글과 도구 호출을 함께 보내도 둘을 구분할 수 있다. 나중에는 <code>ToolResult.tool_use_id</code>로 어느 호출에 대한 결과인지 찾는다.
        </p>
        <p>
          <code>Thinking</code> block이 type으로 존재한다고 해서 제품이 숨겨진
          chain-of-thought를 사용자에게 공개해야 한다는 뜻은 아니다.
          Provider가 반환하고 저장 정책이 허용한 block을 구분할 수 있다는 schema
          사실일 뿐이며, 민감한 reasoning·secret·대용량 output을 보존할지는
          별도 정책이 결정해야 한다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MESSAGE_BLOCKS.map(([type, meaning]) => (
          <article
            key={type}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <code className="break-words text-xs font-bold text-primary">
              {type}
            </code>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
              {meaning}
            </p>
          </article>
        ))}
      </div>

      <div
        id="paper-claw-session-record-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · Claw Code가 세션에 남기는 기록
        </p>
        <CitationBlock
          source="Claw Code pinned session.rs"
          citeKey={1}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/session.rs"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> 프로그램이 끝난 뒤에도 대화와 도구 호출을 같은 세션으로 복원하려면 기록의 유형과 저장 형식이 일정해야 한다.
            </p>
            <p>
              <strong>핵심 아이디어·기여:</strong> 확인한 버전은 역할과 내용 블록, 압축 정보와 분기 출처를 각각 정해진 자료형에 담는다. 이를 JSONL 기록과 특정 시점의 세션 상태로 저장한다.
            </p>
            <p>
              <strong>전제·조건:</strong> 링크한 커밋 식별자(SHA)에 해당하는 Rust 코드를 확인했다. 이후 버전에서는 저장 구조와 항목, 저장 방식이 달라질 수 있다.
            </p>
            <p>
              <strong>근거 범위:</strong> 이 절에서 설명한 <code>Session</code>, <code>ConversationMessage</code>, <code>ContentBlock</code>, 분기 정보와 JSONL 형식을 확인할 수 있다.
            </p>
            <p>
              <strong>비주장:</strong> 이 자료로 Claude Code나 Codex의 내부 구조를 알 수 없다. 외부에서 일어난 모든 변화의 실행 기록, 버전별 이벤트 저장소, 여러 작성자의 동시 쓰기를 조정하는 트랜잭션까지 구현했다는 뜻도 아니다.
            </p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>JSONL 파일에 적는 일과 변경 이력을 남기는 일</h3>
        <p>
          Pinned 구현은 metadata와 message를 JSONL record로 저장하고 일부 write는 뒤에 append한다. 그렇다고 모든 model attempt와 permission decision, 외부 effect, lifecycle transition을 immutable event로 보존해 임의의 revision view를 재구성할 수 있는 것은 아니다.
        </p>
        <p>
          JSONL은 기록을 한 줄씩 저장하는 파일 형식이다. 한편 이벤트 소싱은 상태가 바뀔 때마다 사건을 기록해 두고 그 기록에서 현재 상태를
          구성하는 설계 방식이다.
        </p>
        <p>
          변경 내역을 더 정확히 추적하려면 원본 이벤트와 현재 상태를 구분한다. 특정 시점의 상태를 따로 저장할 때는 어디까지의 이벤트를 반영했는지
          버전 번호도 기록한다.
        </p>
        <p>
          복원할 때는 그 뒤의 이벤트만 다시 적용하면 된다. 같은 버전에서 출발한 두 작업이 동시에 상태를 바꾸려 하면, 저장 직전에 버전 번호를
          비교하는 낙관적 동시성 제어로 충돌을 찾을 수 있다.
        </p>
        <p>
          감사에는 유리하지만 event schema version과 migration, ordering, secret redaction, storage 비용도 함께 설계해야 한다. 아래 문서는 이 일반 pattern의 근거일 뿐 Claw snapshot의 구현 사실을 늘려 주지는 않는다.
        </p>
      </div>

      <div
        id="paper-azure-event-sourcing"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · 이벤트 소싱
        </p>
        <CitationBlock
          source="Microsoft Azure Architecture Center — Event Sourcing pattern"
          citeKey={2}
          href="https://learn.microsoft.com/en-us/azure/architecture/patterns/event-sourcing"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> 현재 상태만 덮어쓰면 어떤 순서로 왜 바뀌었는지 복원하거나 사후에 확인하기 어렵다.
            </p>
            <p>
              <strong>핵심 아이디어·기여:</strong> 상태가 바뀌면 이전 기록을 고치지 않고 이벤트를 덧붙인다. 현재 상태는 이벤트를 처음부터 재생하거나 저장해 둔 시점부터 이어서 계산한다.
            </p>
            <p>
          <strong>전제·조건:</strong> Event order·versioning·projection
              consistency·snapshot과 개인정보 삭제 전략을 함께 운영해야 한다.
        </p>
            <p>
              <strong>근거 범위:</strong> 변경의 원본인 이벤트, 여기서 계산한 현재 상태, 특정 시점에 저장한 상태의 역할을 구분하는 근거다.
            </p>
            <p>
              <strong>비주장:</strong> JSONL을 쓴다는 사실만으로 이벤트 소싱을 적용했다고 볼 수 없다. 이 버전의 Claw가 변경 이력을 버전별로 재생해 필요한 형태의 상태를 만드는 기능을 완성했다는 뜻도 아니다.
            </p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>요청 하나가 처리되는 순서</h3>
        <p>
          다음 절에서는 401 사례의 user message가 저장된 뒤 provider stream과 assistant tool call, permission, edit, test result가 어떤 순서로 session에 붙는지 살펴본다. 이 순서를 알아야 저장됐다는 사실과 외부 effect가 완료됐다는 사실 사이의 빈틈을 찾을 수 있다.
        </p>
      </div>
    </section>
  );
}
