import ShortExplainer from "@/components/viz/ShortExplainer";
import { TURN_LOOP } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import TurnLoopViz from "./viz/TurnLoopViz";
import CrashCutViz from "./viz/CrashCutViz";
import ReconcileViz from "./viz/ReconcileViz";

const PINNED_LOOP = [
  [
    "User record",
    "입력을 typed user message로 session에 먼저 추가",
    "로그인 401 요청의 시작점",
  ],
  [
    "Provider stream",
    "현재 messages를 보내고 stream event를 assistant message로 조립",
    "model attempt 자체의 durable ID는 별도 확인되지 않음",
  ],
  [
    "Assistant record",
    "Text·ToolUse block을 session에 추가",
    "call id·name·input이 남음",
  ],
  [
    "Permission·effect",
    "hook과 permission을 거쳐 허용된 tool만 실행",
    "permission actor·결정 record는 message schema 밖",
  ],
  [
    "ToolResult record",
    "output·is_error와 tool_use_id를 session에 추가",
    "다음 provider request가 결과를 읽음",
  ],
  [
    "Repeat or finish",
    "ToolUse가 더 있으면 반복하고 없으면 TurnSummary 반환",
    "max iteration과 오류가 loop를 끝낼 수 있음",
  ],
] as const;

const CRASH_CUTS = [
  [
    "User append 전",
    "Session에는 요청이 없다.",
    "Client request ID가 없다면 사용자가 재전송했는지 구분하기 어렵다.",
  ],
  [
    "User append 후 · Assistant append 전",
    "요청은 있지만 provider attempt의 완료 여부가 불명확하다.",
    "새 attempt로 처리하되 이전 stream을 섞지 않고 duplicate response를 막는다.",
  ],
  [
    "Assistant ToolUse append 후 · effect 전",
    "Call 제안은 남았지만 실행은 시작되지 않았다.",
    "현재 policy로 다시 승인하고 precondition이 맞을 때만 실행한다.",
  ],
  [
    "Effect 후 · ToolResult append 전",
    "파일은 바뀌었을 수 있지만 성공 record가 없다.",
    "가장 위험한 ambiguous completion이므로 digest/status 조회 없이 재실행하지 않는다.",
  ],
  [
    "ToolResult append 후",
    "Call과 결과의 대응은 복원할 수 있다.",
    "다음 model attempt부터 이어가되 result가 충분한 receipt인지 다시 확인한다.",
  ],
] as const;

const HARDENING_SNAPSHOT = [
  [
    "base revision",
    "동시에 열린 두 client가 같은 session view를 덮어쓰지 않도록 CAS 또는 single writer로 검증",
  ],
  [
    "workspace identity",
    "repository revision·target file digest·canonical cwd를 turn 시작 시 고정",
  ],
  [
    "runtime generation",
    "model·tool schema·plugin·policy version이 turn 중 조용히 바뀌지 않게 pin",
  ],
  [
    "attempt identity",
    "provider retry와 tool retry를 각각 새 attempt로 남기고 관측된 output을 섞지 않음",
  ],
] as const;

export default function ConversationRuntime() {
  return (
    <section id="conversation-runtime" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        한 turn은 model 호출이 아니라 record와 effect가 번갈아 생기는 loop다
      </h2>

      <ShortExplainer spec={TURN_LOOP} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          401 원인을 찾는 동안 runtime은 <code>read_file</code>과 search 결과를
          model에 돌려주고, model이 제안한 edit를 승인받아 적용한 뒤 login
          test를 실행한다.
        </p>
        <p>
          model은 다음 action을 제안할 뿐이고, 실제
          permission 판정과 tool 실행, session 저장 순서는 host runtime이
          소유한다. Provider adapter의 자세한 stream parsing은
          <a href="/cs/ai/claw-api-client"> API client 글</a>, tool schema와
          dispatch는
          <a href="/cs/ai/claw-tool-system"> tool system 글</a>에서 이어진다.
        </p>
        <p>
          아래 그림은 crash-safe runtime에 필요한 intent, effect, verification
          commit을 한눈에 보여 주는 <strong>hardening target</strong>이다.
          Pinned source에서 실제로 확인되는 것은 그림의 모든 ledger field가
          아니라, 이어지는 절에 정리한 user, assistant, tool-result append와
          permission·execution 순서다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <TurnLoopViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>코드에서 확인한 대화 처리 순서</h3>
        <p>
          <code>ConversationRuntime::run_turn</code>은 user message를 먼저
          session에 추가한다. 그다음 provider stream을 typed assistant
          message로 조립해 저장하고, 그 안에 ToolUse가 있으면 hook과
          permission을 거쳐 tool을 실행한다.
        </p>
        <p>
          도구 실행 결과는 ToolResult 메시지로 저장된다. 다음 반복에서 모델 제공자에게 보내는 요청에는 이 결과까지 포함된다. 한 차례의
          대화가 끝날 때 모든 것을 한 번에 저장하지 않는다. 기록을 덧붙이는 일과 외부에서 변화가 일어나는 일이 순서대로 이어진다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {PINNED_LOOP.map(([phase, action, evidence]) => (
          <div
            key={phase}
            className="grid min-w-0 gap-2 p-4 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-5"
          >
            <p className="break-words text-sm font-semibold">{phase}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {action}
            </p>
            <p className="break-words text-xs leading-5 text-muted-foreground">
              {evidence}
            </p>
          </div>
        ))}
      </div>

      <div
        id="paper-claw-conversation-runtime-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · Claw Code ConversationRuntime
        </p>
        <CitationBlock
          source="Claw Code pinned conversation.rs"
          citeKey={3}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/conversation.rs"
        >
          <div className="space-y-2 font-sans">
            <p>
          <strong>문제:</strong> 한 user turn에서 provider stream, assistant
              block, permission, tool execution과 result가 어떤 순서로 session에
              반영되는지 확인해야 한다.
        </p>
            <p>
          <strong>핵심 아이디어·기여:</strong> Pinned source는{" "}
              <code>run_turn</code> loop, provider event 조립, typed
              ToolUse·ToolResult, hook·permission과 iteration 종료 조건을
              구현한다.
        </p>
            <p>
          <strong>전제·조건:</strong> 같은 commit의 session·permission·tool
              source와 함께 읽어야 하며 CLI나 adapter가 더하는 동작을 이
              파일만으로 추론하지 않는다.
        </p>
            <p>
          <strong>근거 범위:</strong> User→assistant→permission/effect→tool
              result의 실제 append 순서와 그 사이에 생기는 crash cut을
              뒷받침한다.
        </p>
            <p>
              <strong>비주장:</strong> 이 버전에서는 작업 시작 시점의 버전을 비교해 교체하는 연산(CAS), 실행 환경의 버전별 상태 보관, 영속적인 발송 대기함과 작업 결과 기록, 의존 관계에 따른 병렬 실행기까지 확인할 수는 없다.
            </p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>실행이 어디까지 끝난 뒤 멈췄는지 찾는다</h3>
        <p>
          같은 crash라도 edit 전과 edit 후의 재개 규칙은 정반대다. Effect 전이라면 precondition과 permission을 다시 확인한 뒤 재시도할 수 있지만, effect 뒤에는 이미 적용됐을 수 있어 blind retry가 위험하다. 아래 cut을 failure-injection test로 각각 재현해야 partial final state를 숨기지 않을 수 있다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <CrashCutViz />
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 lg:grid-cols-2">
        {CRASH_CUTS.map(([cut, known, resume]) => (
          <article
            key={cut}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <h3 className="break-words text-sm font-semibold">{cut}</h3>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">
              <strong className="text-foreground/80">남은 사실:</strong> {known}
            </p>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">
              <strong className="text-foreground/80">재개 규칙:</strong>{" "}
              {resume}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>실행 뒤 결과 기록이 빠졌다면 실제 변경과 대조한다</h3>
        <p>
          <code>edit_file</code>이 <code>auth.ts</code>를 바꾼 직후 process가
          종료됐다고 하자. 견고한 runtime은 실행 전에 stable
          <code>operation_id</code>, tool call ID, target path, expected before
          digest, patch 또는 expected after digest와 승인된 policy binding을
          durable planned record로 남긴다.
        </p>
        <p>
          실행기는 같은 작업 식별자를 사용해 작업을 시도한다. 가능하면 상태 조회 결과나 변경 전후를 비교할 수 있는 요약값을 담은 실행 기록을 돌려준다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <ReconcileViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Resume 시 after digest가 일치하면 <strong>completed</strong>로 판정해
          기존 effect에 result를 연결하고 다시 수정하지 않는다. Before
          digest가 그대로이고 executor가 실패를 확정했다면{" "}
          <strong>failed</strong>로 기록한 뒤 같은 precondition에서 새 attempt를
          허용할 수 있다.
        </p>
        <p>
          어느 쪽인지 확인하지 못한 <strong>상태 미상(unknown)</strong>이라면 자동 재실행을 멈춘다. 상태를 조회하거나 이미 발생한 변화를 상쇄하는 조치를 검토하고, 필요하면 사람이 확인한다. 이 절차로 중복을 줄일 수는 있어도 모든 파일 시스템과 프로세스, 원격 API에서 작업이 정확히 한 번만 실행된다고 보장할 수는 없다.
        </p>
      </div>

      <div
        id="paper-aws-transactional-outbox"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · 트랜잭션 발송 대기함으로 두 기록 사이의 공백을 줄이는 방법
        </p>
        <CitationBlock
          source="AWS Prescriptive Guidance — Transactional outbox pattern"
          citeKey={4}
          href="https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> 로컬에 상태를 저장하는 일과 외부에 메시지를 보내거나 작업을 실행하는 일을 따로 처리하면 한쪽만 성공할 수 있다.
            </p>
            <p>
              <strong>핵심 아이디어·기여:</strong> 업무 변경 내용과 발송 대기함 기록을 같은 로컬 트랜잭션에 저장한다. 전달을 맡은 프로그램은 고정된 식별자와 순서, 중복 제거 규칙을 바탕으로 외부 전달을 재개한다.
            </p>
            <p>
              <strong>전제·조건:</strong> 트랜잭션을 지원하는 로컬 저장소와 고정된 작업 식별자가 필요하다. 전달 과정을 관찰할 수 있어야 하고 수신 측은 같은 작업을 반복해도 결과가 같도록 처리하거나 중복을 걸러야 한다.
            </p>
            <p>
              <strong>근거 범위:</strong> 작업 계획을 기록한 시점과 밖에서 실제 변화가 일어난 시점 사이에 프로그램이 멈춘 경우를 구분하고 두 기록을 대조하는 일반 원리를 설명한다.
            </p>
            <p>
              <strong>비주장:</strong> 파일 수정이나 자식 프로세스가 자동으로 데이터베이스 트랜잭션에 포함되지는 않는다. 이 버전의 Claw가 발송 대기함을 쓰거나 정확히 한 번의 실행을 보장한다는 뜻도 아니다.
            </p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>
          대화를 시작한 시점의 상태를 확인하는 설계 제안
        </h3>
        <p>
          긴 작업을 시작할 때 읽은 세션이나 작업 공간이 도중에 바뀌면 마지막 결과를 어디에 적용해야 할지 모호해진다. 아래 항목의 시작 상태를 함께
          저장하고 작업을 마칠 때 기준 버전을 확인하는 방법이 있다.
        </p>
        <p>
          실행 환경의 버전을 고정하고 저장 시점에 충돌을 검사하는 방식은 설계와 평가를 위한 제안이다. 확인한 버전에서 이 두 기능을 찾지는 못했다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {HARDENING_SNAPSHOT.map(([field, meaning]) => (
          <article
            key={field}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <code className="break-words text-xs font-bold text-primary">
              {field}
            </code>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
              {meaning}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>파일 읽기와 검색, 수정, 테스트가 서로 의존하는 순서</h3>
        <p>
          서로 다른 파일을 읽고 검색하는 작업은 서로 의존하지 않는다고 확인되면 병렬로 실행할 수 있다. 반면 수정은 읽고 검색한 결과를 기다려야
          하고, 로그인 테스트는 수정이 끝났다는 실행 기록을 확인한 뒤 진행해야 한다.
        </p>
        <p>
          이 버전은 대기 중인 도구 호출을 하나씩 실행한다. 의존 관계에 따라 병렬로 실행하려면 하나가 실패했을 때 어디까지 취소할지 정해야 한다.
          늦게 도착한 결과에서 실행 시도를 구별할 식별자와 모델에 결과를 돌려주는 순서도 필요하다.
        </p>
        <p>
          마감 시각과 반복 횟수, 토큰과 비용 한도, 같은 행동의 반복 여부와 사용자의 취소 요청을 각각 추적한다. 한도에 이르거나 테스트가 실패하면
          부분 결과만 보고한다. 적용된 변경과 아직 확인하지 못한 영향, 실패한 테스트의 기록, 다음에 취할 수 있는 조치를 남긴다.
        </p>
      </div>
    </section>
  );
}
