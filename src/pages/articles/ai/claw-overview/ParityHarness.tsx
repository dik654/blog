import { CitationBlock } from "@/components/ui/citation";
import ParityHarnessViz from "./viz/ParityHarnessViz";
import SseFlowViz from "./viz/SseFlowViz";
import ParityPipelineViz from "./viz/ParityPipelineViz";

const LOGIN_FIXTURE = [
  ["Arrange", "고정 workspace에 failing login test, source file, before hash를 준비한다."],
  ["Script", "mock provider가 read→edit→test tool call과 마지막 설명을 정해 둔 SSE frame으로 보낸다."],
  ["Enforce", "registry와 permission decision을 기록하고, denied case에서는 executor가 호출되지 않았는지 확인한다."],
  ["Assert effect", "허용 case의 diff가 예상 범위인지, test exit code와 receipt가 완료 조건을 채우는지 검사한다."],
  ["Assert state", "tool result·test evidence·final response가 올바른 순서로 session에 commit됐는지 확인한다."],
] as const;

const TEST_LAYERS = [
  {
    layer: "Parser / unit",
    proves: "frame 조립, JSON parse, permission function 같은 작은 invariant",
    misses: "실제 CLI composition과 file/process side effect",
    cadence: "모든 commit에서 빠르게 실행",
  },
  {
    layer: "Deterministic parity",
    proves: "고정 fixture에서 request·trace·decision·effect의 재현 가능한 equivalence",
    misses: "새로운 login variant와 실제 provider·OS 차이",
    cadence: "모든 pull request에서 paired run",
  },
  {
    layer: "Provider contract",
    proves: "실제 provider의 인증, request schema, SSE·error·rate-limit protocol, proxy와 cancellation 경로",
    misses: "workspace permission과 patch의 의미적 정답",
    cadence: "격리한 credential로 scheduled test·release canary",
  },
  {
    layer: "Sandbox / OS integration",
    proves: "실제 filesystem permission, symlink, process signal과 sandbox enforcement",
    misses: "live provider drift와 여러 사용자 요청에 대한 일반화",
    cadence: "지원 OS별 integration run·release candidate",
  },
  {
    layer: "Semantic / E2E evaluation",
    proves: "실제 request부터 verified response까지와 unseen login case에서 patch의 의미·부작용",
    misses: "host permission invariant와 모든 장기 code quality를 단독 보장",
    cadence: "사전 등록한 slice로 release 전·canary 후 비교",
  },
] as const;

const FAILURE_INJECTIONS = [
  {
    fault: "SSE가 block 종료 전에 끊김",
    result: "incomplete_stream",
    invariant: "미완성 assistant/tool message를 commit하지 않고 executor를 호출하지 않음",
    exit: "retryable 또는 failed",
  },
  {
    fault: "완성된 tool input이 malformed JSON",
    result: "invalid_tool_input",
    invariant: "executor·workspace mutation이 0이고 invalid input을 session tool call로 확정하지 않음",
    exit: "failed",
  },
  {
    fault: "edit 또는 test permission 거부",
    result: "permission_denied",
    invariant: "process·file handle을 열지 않고 before hash를 유지함",
    exit: "denied 또는 approval-required",
  },
  {
    fault: "file write가 중간에 실패",
    result: "partial_write",
    invariant: "원본 보존·rollback 여부와 남은 diff를 기록하고 완료로 표시하지 않음",
    exit: "failed 또는 needs-review",
  },
  {
    fault: "수정 뒤 login regression test 실패",
    result: "verification_failed",
    invariant: "diff·test log를 보존하되 완료 response와 success state를 만들지 않음",
    exit: "needs-review",
  },
] as const;
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PARITY_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function ParityHarness() {
  return (
    <section id="parity-harness" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Deterministic parity는 실행 계약을 고정할 뿐 답의 품질 전체를 증명하지 않는다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={PARITY_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <ParityHarnessViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Deterministic harness는 같은 input에 같은 provider frame, 같은 tool result, 같은 clock·ID를 넣어 주는, 실행할 때마다 같은 관찰이 나오는 test 환경이다. Network와 live model의 변동을 걷어 내므로 provider stream parser, tool roundtrip, permission, session transition의 회귀를 정확히 재현할 수 있다.
        </p>
        <p>
          그런데 “두 실행 trace가 같다”와 “login bug를 올바르게 고쳤다”는 다른 질문이다. 앞의 것은 정해 둔 contract의 deterministic equivalence이고, 뒤의 것은 unseen login condition, 보안, 유지보수성, user intent까지 보는 semantic quality다.
        </p>
        <p>
          시험 프로그램이 미리 정한 수정 결과 하나만 기대하면 그 답을 코드에 그대로 넣은 프로그램도 비교 시험에 통과할 수 있다.
        </p>
      </div>


      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>로그인 버그 한 건을 재현할 시험 자료</h3>
        <p>
          아래는 공개된 모의 시험 프로그램으로 앞의 사례를 검증할 때 추가할 설계다. 저장소에서 같은 이름의 시나리오를 확인한 것은 아니다. 시험
          자료에는 모델이 보낼 법한 답변뿐 아니라 실행 프로그램이 갖춰야 할 조건과 남겨야 할 결과물도 담는다.
        </p>
      </div>

      <ol className="not-prose my-7 min-w-0 space-y-3">
        {LOGIN_FIXTURE.map(([title, body], index) => (
          <li key={title} className="grid min-w-0 gap-3 rounded-lg border border-border/70 bg-background p-4 sm:grid-cols-[2rem_7rem_minmax(0,1fr)]">
            <span className="text-xs font-semibold tabular-nums text-primary">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="break-words text-sm font-semibold">{title}</h3>
            <p className="min-w-0 break-words text-xs leading-5 text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          성공 case만 두면 permission과 rollback 경계를 검증할 수 없다. 같은 fixture를 <code>workspace-write</code> 허용과 read-only 거부로 나누고, 거부 case에서는 file hash, process start count, session exit state가 변하지 않았는지 검사한다.
        </p>
        <p>
          파일을 수정했어도 테스트가 실패했다면 마지막 응답의 상태는 failed 또는 needs-review여야 한다. 파일을 쓰다가 일부 바이트만
          반영된 경우도 확인한다. 원본이 보존됐는지, 아니면 되돌린 상태가 명시됐는지 살펴본다.
        </p>

        <h3>SSE 응답을 순서대로 조립하는 방법</h3>
        <p>
          서버 전송 이벤트(Server-Sent Events, SSE)는 서버가 하나의 HTTP 연결을 통해 여러 이벤트를 순서대로 보내는 형식이다.
        </p>
        <p>
          글로 된 응답을 받을 때는 메시지와 내용 블록의 시작, 추가로 받은 조각, 종료를 차례로 조립한다. 도구 호출이라면 여러 <code>input_json_delta</code> 조각을 모아 블록이 완성된 뒤 한 번만 JSON으로 읽는다. 중간에 받은 조각을 바로 실행하면 입력이 완성되기 전에 실제 변경이 일어날 수 있다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <SseFlowViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          블록이 끝나기 전에 연결이 끊기거나 JSON 형식이 잘못된 경우, 블록 번호가 뒤섞인 경우도 시험한다. 모델 제공자가 오류를 보내거나 도구를
          호출한 뒤 글만 보내며 종료하는 상황도 포함한다.
        </p>
        <p>
          입력을 읽는 프로그램은 오류 유형과 미완료 상태를 돌려줘야 한다. 실제 도구 실행기를 호출한 횟수가 0인지도 확인한다. 덜 받은 입력을
          정상적인 도구 호출 메시지로 세션에 저장해서는 안 된다.
        </p>
      </div>

      <div className="not-prose my-7 min-w-0 space-y-3">
        {FAILURE_INJECTIONS.map((item) => (
          <article
            key={item.fault}
            className="grid min-w-0 gap-4 rounded-lg border border-border/70 bg-background p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,.7fr)_minmax(0,1.35fr)_minmax(0,.65fr)]"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">시험에서 재현한 실패</p>
              <h3 className="mt-1 break-words text-sm font-semibold">{item.fault}</h3>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">유형별 결과</p>
              <p className="mt-1 break-words font-mono text-xs text-primary">{item.result}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">유지해야 할 상태와 실행 결과</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.invariant}</p>
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">종료 상태</p>
              <p className="mt-1 break-words text-xs leading-5 text-muted-foreground">{item.exit}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          오류 유형이 같아도 다음에 할 일은 달라질 수 있다. 잠시 연결이 끊겼다면 횟수를 정해 다시 시도할 수 있지만 형식이 잘못된 입력을 그대로
          반복해서는 안 된다.
        </p>
        <p>
          <code>approval-required</code>는 사용자가 결정할 때까지 side effect를 멈추는 상태, <code>fatal</code>은 자동 retry 없이 실패 evidence를 돌려주는 상태다. Retry 가능 여부·최대 횟수·backoff는 error type과는 별도의 host policy로 고정한다.
        </p>

        <h3>바이트가 같은지와 실행 내용이 같은지 나눠 본다</h3>
        <p>
          전송 규약 자체를 검사할 때는 프레임의 바이트가 중요하다. 하지만 UUID와 시각, 임시 경로, 맵을 순회하는 순서, 자연어 문장까지 바이트
          단위로 비교하면 실제 동작이 같은데도 실패로 판정할 수 있다.
        </p>
        <p>
          로그인 사례에서 실행 내용을 비교하려면 도구 이름과 표기를 통일한 인수, 실행 허가 여부(permission result)를 기록한다. 수정
          대상과 변경 내역의 요약값, 테스트 종료 코드와 대화가 끝난 상태도 남긴다. 실행할 때마다 달라지는 값은 미리 정해 둔 규칙으로 표기를
          맞춘다.
        </p>
        <p>
          최종 응답에 필요한 근거가 들어 있는지, 성공과 실패를 정확히 알려 주는지 확인할 수 있다. 단어 순서가 같다고 수정의 품질까지 좋아지지는
          않는다. 표현이 달라도 같은 변경 내역과 테스트 결과를 정확히 보고했다면 실행 프로그램에 요구한 규칙은 지킨 셈이다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {TEST_LAYERS.map((item) => (
          <article key={item.layer} className="min-w-0 rounded-lg border border-border/70 bg-background p-4">
            <h3 className="break-words text-sm font-semibold">{item.layer}</h3>
            <p className="mt-1 break-words text-[11px] leading-5 text-primary">{item.cadence}</p>
            <dl className="mt-3 grid min-w-0 gap-3 text-xs leading-5 sm:grid-cols-2">
              <div className="min-w-0">
                <dt className="font-semibold text-emerald-700 dark:text-emerald-300">말할 수 있는 것</dt>
                <dd className="mt-1 break-words text-muted-foreground">{item.proves}</dd>
              </div>
              <div className="min-w-0">
                <dt className="font-semibold text-rose-700 dark:text-rose-300">남는 사각지대</dt>
                <dd className="mt-1 break-words text-muted-foreground">{item.misses}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="not-prose my-8 min-w-0">
        <ParityPipelineViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>정해 둔 사례 밖에서도 제대로 동작할까</h3>
        <p>
          Login patch가 정말 유효한지 보려면 expired token, malformed response, concurrent refresh, network timeout처럼 scripted happy path에 없던 case를 더하고 기존 인증 test 전체를 돌려야 한다.
        </p>
        <p>
          Patch가 authentication check를 통째로 우회했다면 fixture 하나의 401은 사라져도 보안 품질은 나빠진 것이다. 그래서 deterministic parity receipt와 semantic evaluation report는 별도 artifact로 남긴다.
        </p>
        <p>
          배포 여부를 결정할 때는 두 결과를 함께 본다. 실행 프로그램이 약속한 동작과 다르게 작동하면 먼저 그 문제를 고친다. 특정 유형의 작업에서
          답변 품질이 나빠졌다면 원인과 영향 범위를 조사한다.
        </p>
        <p>
          Live provider canary에서는 protocol drift와 latency를 관찰하되 secret을 fixture에 복사하지 않는다. 실패하면 pinned binary와 permission·runtime config, fixture·normalizer를 한 묶음으로 rollback할 수 있어야 한다.
        </p>
        <p>
          코드를 다른 환경으로 옮기거나 구조를 크게 바꿀 때는 변경 전후에 같은 요청과 권한 설정(permission config)을 써서 실행한
          결과를 한 쌍으로 남긴다. 기존 버전과 새 버전의 Rust 및 Python 커밋 SHA 전체, 시험 자료와 표기 변환 프로그램의 버전, 작업
          공간의 요약값도 함께 기록한다.
        </p>
        <p>
          의도한 차이라면 기대 결과를 갱신하기 전에 설계 결정 기록(ADR)이나 호환성 문서에 이유를 적는다. 양쪽 시험 자료의 기대 결과를 함께 검토한 뒤 바꾼다.
        </p>
        <p>
          Canary가 실제 provider contract, deny path 또는 사전 등록한 semantic slice의 acceptance threshold를 벗어나면 이전 binary·config·fixture·normalizer 조합으로 rollback한다.
        </p>
        <p>
          두 번의 실행에서 보낸 요청과 실행 과정, 변경 내역, 테스트 결과와 결과물의 요약값을 보존한다. 나중에 어떤 근거로 배포했는지 확인할 수 있다.
        </p>
      </div>

      <div
        id="paper-claw-parity-harness"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · 두 구현의 모의 실행 결과를 비교하는 프로그램</p>
        <CitationBlock
          source="ultraworkers/claw-code — pinned mock_parity_harness.rs"
          citeKey={5}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/rusty-claude-cli/tests/mock_parity_harness.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> Live provider와 real network만으로는 streaming·tool·permission 실패를 같은 조건에서 되풀이하기 어려워 port regression의 원인을 떼어 내기 힘들다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Clean environment의 CLI를 scripted provider service에 연결하고 tool roundtrip, allow·deny, captured request를 scenario별 assertion으로 검사한다.</p>
            <p><strong>전제·조건:</strong> 지정한 커밋의 시험 자료와 확인 조건으로 표현한 동작만 검증한다. 모의 서비스, 작업 공간, 권한 모드(permission mode), 표기를 맞추는 규칙은 고정한다.</p>
            <p><strong>근거 범위:</strong> 이 절의 deterministic provider, clean workspace, permission branch, structured report 패턴을 실제 test code로 뒷받침한다.</p>
            <p><strong>비주장:</strong> 이 글의 login fixture가 현재 file에 이미 있다거나, scenario 통과가 Claude Code·Codex 전체 parity, 실제 provider compatibility, patch의 semantic correctness와 보안을 증명한다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>
    </section>
  );
}
