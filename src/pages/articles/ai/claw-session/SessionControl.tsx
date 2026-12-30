import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONTROL } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import SessionStateViz from "./viz/SessionStateViz";
import AliasResolveViz from "./viz/AliasResolveViz";

const PERSISTENCE_PATHS = [
  [
    "Message·prompt append",
    "기존 JSONL 끝에 한 record를 추가",
    "한 줄 append이며 full snapshot의 atomic replacement와 다른 경로",
  ],
  [
    "Full session save",
    "현재 record를 temporary file에 모두 쓴 뒤 rename",
    "한 file의 torn replacement를 줄이지만 fsync·multi-writer transaction은 별도",
  ],
  [
    "Rotation",
    "크기 정책을 넘은 기존 file을 옮기고 새 snapshot 저장",
    "고정 threshold와 보존 개수는 pinned snapshot의 값일 뿐 제품 불변식이 아님",
  ],
  [
    "Redaction·truncation",
    "민감하거나 지나치게 긴 JSONL field를 저장 단계에서 제한",
    "원 artifact bytes와 digest가 필요하면 별도 owner가 보존",
  ],
] as const;

const RESUME_CHECKS = [
  [
    "Workspace",
    "origin workspace, 현재 canonical root와 target path가 같은 작업을 가리키는가",
  ],
  [
    "Repository",
    "base commit·tree와 수정 전 file digest가 저장 당시 precondition과 같은가",
  ],
  [
    "Authority",
    "현재 policy·plugin/tool generation에서 같은 action이 여전히 허용되는가",
  ],
  [
    "Credential",
    "secret 값을 session에서 복원하지 않고 현재 credential store에서 다시 bind했는가",
  ],
  ["Artifact", "diff·test fixture·receipt의 digest와 접근 권한이 유효한가"],
] as const;

const SESSION_STATES = [
  ["Restoring", "JSONL과 snapshot을 읽고 schema·workspace·artifact를 검증"],
  ["Idle", "Durable state는 열렸지만 active turn은 없음"],
  ["Active", "한 writer가 turn을 진행하며 turn substate를 별도로 관리"],
  [
    "Pausing",
    "새 turn을 막고 cancellation·effect reconciliation·checkpoint 수행",
  ],
  ["Paused", "진행 중 effect가 없고 재개 가능한 durable point가 확인됨"],
  [
    "Draining",
    "Shutdown deadline까지 진행 중 작업을 마치고 이후 작업은 cancel",
  ],
  ["Closed · Failed", "자원을 회수했거나 transition 실패를 숨기지 않고 노출"],
] as const;

const FAILURE_MATRIX = [
  [
    "Persistence",
    "torn append · corrupt snapshot",
    "마지막 검증 가능한 record까지만 복원하고 silent success 금지",
  ],
  [
    "Workspace",
    "wrong-workspace alias resume",
    "write 차단 후 origin·current root와 artifact 재선택",
  ],
  [
    "Effect",
    "edit 뒤 result 전 crash · duplicate resume",
    "digest/status로 reconcile하고 blind replay 금지",
  ],
  [
    "Branch",
    "두 candidate의 같은 줄 충돌",
    "common base three-way merge와 post-merge test",
  ],
  [
    "Lifecycle",
    "pause·drain deadline 초과",
    "Failed 또는 bounded cancel을 보이고 checkpoint 성공을 꾸미지 않음",
  ],
] as const;

export default function SessionControl() {
  return (
    <section id="session-control" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        저장된 session과 실행 중 runtime의 lifecycle을 분리한다
      </h2>

      <ShortExplainer spec={CONTROL} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          JSONL 파일이 남아 있어도 로그인 테스트는 이미 끝났을 수 있다. 반대로 프로그램을 종료해도 세션 기록은 남는다.
        </p>
        <p>
          작업을 이어 갈 때는 저장된 기록을 읽어 새 실행 환경을 만든다. 일시 정지와 종료는 지금 쓰는 자원을 정리하는 일이다. 이 차이를 알아야
          다시 시작할 때 이미 끝난 수정을 반복하지 않는다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>SessionStore는 작업 공간별로 기록을 나눠 저장한다</h3>
        <p>
          확인한 코드에서 <code>SessionStore</code>는 작업 공간의 경로를 표준 형식으로 정리하고 이 경로에서 식별값을 만든다. 세션은 <code>.claw/sessions/&lt;workspace_hash&gt;</code> 아래에 저장한다.
        </p>
        <p>
          명시적인 session ID나 path를 load할 때 저장된
          <code>workspace_root</code>가 현재 workspace와 다르면 mismatch로
          거부한다. 이 분리는 같은 이름의 session file이 여러 project에서
          충돌하는 문제를 줄이지만 tenant authorization은 아니다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <AliasResolveViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <code>latest</code>, <code>last</code>, <code>recent</code> 같은 별칭을 쓸 때 현재 저장 위치에 유효한 세션이 없으면 다른 작업 공간까지 찾는다. 다른 곳에서 찾은 세션은 작업 공간이 다르다는 안내를 표시한 뒤 불러올 수 있다.
        </p>
        <p>
          편리한 검색
          규칙일 뿐 Project B에서 Project A의 file을 수정해도 된다는 승인은
          아니다. Cross-workspace alias resume에서는 실행 전에 target을 다시
          고르거나 unsafe write를 fail-closed해야 한다.
        </p>
      </div>

      <div
        id="paper-claw-session-store-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · Claw Code SessionStore
        </p>
        <CitationBlock
          source="Claw Code pinned session_control.rs"
          citeKey={6}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/session_control.rs"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> 여러 작업 공간의 세션을 서로 뒤섞지 않고 저장하고 찾아서 불러오거나 분기할 수 있어야 한다. 세션을 직접 지정한 경우와 최신 세션을 뜻하는 별칭을 쓴 경우도 구분한다.
            </p>
            <p>
              <strong>핵심 아이디어·기여:</strong> 이 버전은 작업 공간 식별값에 따라 저장 위치를 나눈다. SessionStore와 핸들로 세션을 관리하고 직접 지정한 값과 별칭을 해석한다. 작업 공간을 확인하고 분기한 세션도 저장한다.
            </p>
            <p>
          <strong>전제·조건:</strong> 링크된 commit의 current·legacy path와
              caller를 함께 읽으며 alias convenience를 authorization으로
              해석하지 않는다.
        </p>
            <p>
              <strong>근거 범위:</strong> 세션의 저장 경로와 현재 작업 공간을 우선하는 검색 순서를 확인할 수 있다. 다른 작업 공간까지 최신 세션을 찾는 조건과 직접 지정한 대상을 검사하는 과정도 나온다.
            </p>
            <p>
              <strong>비주장:</strong> Restoring, Paused, Draining, Closed로 이어지는 상태 관리나 분산 환경에서 자원을 일정 시간 빌려 쓰는 방식, 분기 병합, 다른 작업 공간에 쓸 때의 안전성까지 구현했다는 뜻은 아니다.
            </p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>한 줄을 덧붙이는 일과 전체 기록을 한 번에 교체하는 일</h3>
        <p>
          Pinned <code>session.rs</code>는 message와 prompt history record를
          기존 JSONL에 append한다. 전체 session save는 temporary file을 만든
          뒤 rename하고, 크기 정책에 따라 기존 file을 rotation한다. 저장
          field에는 redaction과 truncation도 적용된다. 따라서 “모든 write가
          atomic snapshot”이라고 설명해서는 안 된다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {PERSISTENCE_PATHS.map(([path, action, boundary]) => (
          <div
            key={path}
            className="grid min-w-0 gap-2 p-4 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-5"
          >
            <p className="break-words text-sm font-semibold">{path}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {action}
            </p>
            <p className="break-words text-xs leading-5 text-muted-foreground">
              {boundary}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Temporary file과 rename은 한 file을 교체하다 찢어지는 위험을 줄여 준다. 그러나 directory fsync와 disk loss, 두 process의 동시 save, schema migration, JSONL append와 filesystem edit의 원자성까지 보장하지는 않는다.
        </p>
        <p>
          복구 시험에서는 마지막 줄을 쓰다 멈췄을 때, 한 시점에 저장한 전체 기록이 손상됐을 때, 기록 파일을 교체하다 프로그램이 종료됐을 때를 따로 재현한다.
        </p>

        <h3>세션을 다시 열면 다섯 가지를 확인한다</h3>
        <p>
          명시적인 session ID를 Project B에서 열면 workspace mismatch 검사가
          걸리지만, <code>latest</code> alias는 Project A의 최근 session을 찾을
          수 있다. 어느 경로든 session key는 authorization이 아니므로,
          model이나 tool을 다시 호출하기 전에 아래 정보를 현재 환경에 맞춰야
          한다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {RESUME_CHECKS.map(([target, check]) => (
          <article
            key={target}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <h3 className="break-words text-sm font-semibold">{target}</h3>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
              {check}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          세션 파일로는 프로세스 메모리에 남아 있던 모델 제공자와의 연결이나 자식 프로세스, 받다 만 응답을 복원할 수 없다. ToolUse만
          저장됐고 ToolResult가 없다면 먼저 실제로 무엇이 바뀌었는지 조회한다.
        </p>
        <p>
          저장소 버전과 대상 파일의 요약값이 실행 결과 기록과 맞지 않으면 자동으로 파일을 쓰지 않아야 한다.
        </p>

        <h3>세션 상태를 관리하기 위한 설계 제안</h3>
        <p>
          Pinned source에서 create, load, save, fork, delete, resume command와
          conversation loop는 확인할 수 있지만, 아래{" "}
          <code>Restoring → Idle → Active → Paused → Closed</code> 상태 머신
          전체는 확인되지 않는다. 그림은 운영 환경에서 추가하고 failure
          injection으로 검증할 목표다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <SessionStateViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>세션 전체와 진행 중인 요청의 상태를 따로 관리한다</h3>
        <p>
          <code>CallingModel</code>, <code>AwaitingPermission</code>,{" "}
          <code>RunningTool</code>, <code>Verifying</code>은 Active session 안의
          turn 상태다. 반면 Restoring, Idle, Pausing, Paused, Draining,
          Closed는 새 turn을 받을 수 있는지와 runtime 자원이 살아 있는지를 가리키는 수명 상태인 셈이다.
        </p>
        <p>
          두 층의 상태를 하나의 열거형으로 표현하면 세션은 일시 정지됐는데 도구는 계속 실행되는 것 같은 모순을 찾기 어렵다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {SESSION_STATES.map(([state, meaning]) => (
          <div
            key={state}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4"
          >
            <code className="break-words text-xs font-bold text-primary">
              {state}
            </code>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {meaning}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>취소와 일시 정지, 재개와 종료의 차이</h3>
        <p>
          <strong>취소(Cancel)</strong>는 현재 요청을 처리하는 모델 제공자나 도구 프로세스에 신호를 보낸다. 저장된 세션은 계속 열려 있다.
        </p>
        <p>
          <strong>일시 정지(Pause)</strong>는 먼저 새 요청을 막고 진행 중인 로그인 테스트에 취소 신호를 보낸다. 파일 수정과 테스트 결과를 대조하고 현재 상태를 저장해야 정지가 끝난다. 그전까지는 Pausing을, 실패했다면 Failed를 표시한다.
        </p>
        <p>
          <strong>Resume</strong>은 checksum, schema, workspace와 artifact를
          확인하고 현재 credential, policy와 plugin을 다시 bind한 뒤 Idle로
          전환한다.
          <strong> Shutdown</strong>은 새 입력 차단, bounded drain, deadline 뒤
          cancel, persist, plugin process와 temporary file, lease 회수 순서로
          진행한다.
        </p>
        <p>
          저장하거나 자원을 반납하는 데 실패하면 Closed로 표시하지 말고 원인을 남겨야 한다. Closed는 실행에 쓰던 자원을 정리했다는
          뜻이다. 저장된 세션 기록은 남아 있을 수 있다.
        </p>

        <h3>Release는 paired failure-injection으로 검증한다</h3>
        <p>
          Session hardening은 happy path 하나로 평가할 수 없다. Base와 candidate의 full commit SHA를 고정하고, 같은 workspace snapshot과 login 요청, model, deterministic provider fixture, tool registry, permission policy를 그대로 쓴다.
        </p>
        <p>
          실행이 멈출 수 있는 각 지점에서 아래 상황을 재현한다. 저장된 기록과 화면에 보이는 상태, 실제 결과물과 복구 결과가 서로 맞는지 비교한다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {FAILURE_MATRIX.map(([area, fault, expected]) => (
          <div
            key={area}
            className="grid min-w-0 gap-2 p-4 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-5"
          >
            <p className="break-words text-sm font-semibold">{area}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {fault}
            </p>
            <p className="break-words text-xs leading-5 text-muted-foreground">
              {expected}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          새 버전을 평가할 때는 결과물과 테스트 기록이 일치하는지, 얼마나 자주 복구에 성공했는지 확인한다. 응답 시간과 저장 공간 사용량이 얼마나
          늘었는지도 보고한다.
        </p>
        <p>
          소규모 시험 배포에서는 기록 손상, 작업 중복, 잘못된 작업 공간에 쓰기, 일시 정지 시간 초과 각각에 허용치를 정해 둔다. 이를 넘으면
          즉시 이전 버전으로 돌아간다. 실패한 세션의 파일과 형식을 맞춘 실행 기록, 작업 공간의 변경 내역, 시험 자료의 버전을 보존한다.
        </p>
        <p>
          두 버전을 같은 조건에서 시험해 통과해도 모든 운영체제와 파일 시스템, 모델 제공자 조합에서 기록이 그대로 보존된다고 보장할 수는 없다.
        </p>
      </div>
    </section>
  );
}
