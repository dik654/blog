import ContinuousMergeViz from "./viz/ContinuousMergeViz";
import FlattenMergeViz from "./viz/FlattenMergeViz";
import MergeSummaryViz from "./viz/MergeSummaryViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMPACT_MERGE_SHORT } from "./viz/merge.shorts";

const ACTUAL_MERGE = [
  [
    "기존 summary 인식",
    "첫 message가 system role이고 고정 continuation preamble로 시작할 때만 기존 compacted summary로 본다.",
  ],
  [
    "이전 highlight 추출",
    "Summary heading과 Key timeline 아래를 뺀 나머지 줄을 previous highlight로 가져온다.",
  ],
  [
    "새 구간 요약",
    "이번에 제거되는 raw message만 heuristic으로 요약해 새 highlight와 새 timeline으로 나눈다.",
  ],
  [
    "평평하게 결합",
    "이전 highlight를 ‘이전 summary’ 안에 다시 중첩하지 않고 top level에 놓은 뒤 Newly compacted context와 새 timeline을 붙인다.",
  ],
] as const;

const MERGE_POLICIES = [
  ["goal", "same identity", "처음 요청을 안정적인 goal ID와 함께 유지하고, 표현만 바뀐 것을 새 goal로 만들지 않는다."],
  ["auth evidence", "set by artifact digest", "같은 URI라도 digest가 다르면 새 evidence이며, 관찰 시각과 401 조건을 함께 보존한다."],
  ["permission", "append-only decision", "operation·scope·decision·policy version을 event로 남기며, 최신 allow가 과거 deny 사실을 지우지 않는다."],
  ["test receipt", "latest plus history", "최신 exit code를 현재 상태로 삼되 이전 성공·실패 receipt도 operation ID로 추적한다."],
  ["hypothesis", "status transition", "open→rejected 또는 confirmed처럼 상태를 바꾸며, 같은 문장이라고 단순 dedupe하지 않는다."],
] as const;

const CRASH_RECONCILIATION = [
  ["1 · 조회", "edit operation ID·idempotency key와 workspace content digest를 읽어 effect가 실제 반영됐는지 확인한다."],
  ["2 · 분기", "after digest가 맞으면 edit를 반복하지 않고 빠진 ToolResult receipt만 복구한다."],
  ["3 · 재검증", "permission policy version과 현재 scope를 다시 확인한 뒤 deterministic login test를 실행하고 새 receipt를 commit한다."],
  ["4 · 중단", "before/after 어느 digest와도 맞지 않거나 외부 API 결과가 불명확하면 자동 재시도 없이 사람에게 넘긴다."],
] as const;

export default function SummaryMerge() {
  return (
    <section id="summary-merge" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        두 번째 compaction에서는 이전 summary를 다시 중첩하지 않는다
      </h2>

      <div className="not-prose my-6">
        <ShortExplainer spec={COMPACT_MERGE_SHORT} />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          로그인 오류를 조사하다 보면 대화를 한 번 압축한 뒤에도 검색과 수정, 테스트 기록이 쌓인다. 오래된 부분을 다시 줄일 때 지난 요약을
          통째로 새 요약의 항목 하나에 넣으면 어떻게 될까? 압축할 때마다 요약이 한 겹씩 더 쌓이고, 정작 최근에 확인한 401 오류는 뒤로
          밀린다.
        </p>
        <p>
          Pinned 구현은 <strong>flattening</strong>, 곧 이전 highlight를 같은
          level로 끌어올리는 방식으로 이 문제를 줄인다. 다만 문자열 줄을 합치는
          일과 typed state merge는 같지 않다. 실제 동작을 먼저 보고, permission과
          test receipt에 필요한 보강 규칙은 따로 가려 보자.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>이전 요약을 알아보는 기준</h3>
        <p>
          첫 메시지의 역할이 시스템이고 다음 문장으로 시작해야 이전에 압축한 결과로 인식한다. <q>This session is being continued from a previous
          conversation that ran out of context. The summary below covers the earlier
          portion of the conversation.</q>
        </p>
        <p>
          그 뒤에 붙은 “recent messages preserved” 안내와 곧바로 대화를 이어 가라는 지시를 잘라 낸 텍스트를 새 요약과 합친다.
        </p>
        <p>
          이 parser는 XML schema나 versioned JSON을 읽지 않고, heading과 줄 prefix로 highlight와 timeline을 구분할
          뿐이다. 기존 timeline은 버리고 이번에 제거한 구간의 timeline만 넣는다. 그래서 recursive nesting은 막지만, 이전 timeline에만 있던 중요한
          permission denial을 구조적으로 찾아 보존하지는 못한다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {ACTUAL_MERGE.map(([operation, behavior]) => (
          <div
            key={operation}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-sm font-bold text-primary">{operation}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{behavior}</p>
          </div>
        ))}
      </div>

      <FlattenMergeViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>두 번째 압축에서 요약을 합치는 예</h3>
        <pre className="overflow-x-auto text-xs">
          {`previous highlights
- Scope: 8 earlier messages compacted.
- Current work: inspect auth middleware.
previous timeline
  - tool: read auth.ts

new highlights
- Current work: patch missing bearer prefix.
new timeline
  - tool: test exit=1; 401 remains.

merged
- Scope: 8 earlier messages compacted.
- Current work: inspect auth middleware.
- Newly compacted context:
  - Current work: patch missing bearer prefix.
- Key timeline:
  - tool: test exit=1; 401 remains.`}
        </pre>
        <p>
          주요 내용을 추릴 때는 이전 진행 순서를 제외한다. 따라서 합친 요약에는 이번에 진행한 순서만 들어간다. 앞서 추린 주요 내용은 새 항목과
          같은 층에 두므로 요약 안에 이전 요약이 계속 중첩되지 않는다.
        </p>
        <p>
          다만 두 요약의 Current work가 서로 다를 때 어느 쪽이 맞는지는 문자열만 합쳐서 정할 수 없다. 작업 상태를 항목별로 저장한다면
          별도 규칙으로 최신 버전을 골라야 한다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>요약을 읽지 못했을 때 기존 세션을 남기는 방법</h3>
        <p>
          첫 문장이나 제목이 바뀌어도 현재 코드는 형식을 읽을 수 없다는 오류를 명시적으로 돌려주지 않는다. 이전 요약을 알아보지 못하면 일반
          메시지와 섞여 다시 압축될 수 있다.
        </p>
        <p>
          따라서 운영 환경에서는 요약에 <code>summary_version</code>과 검사합을 함께 저장하는 편이 좋다. 지원하지 않는 버전이거나 검사합이 맞지 않으면 기존 세션을 유지한다.
        </p>
        <p>
          저장 형식을 바꿀 때는 같은 시험 자료를 두 방식으로 읽어 본다. 예전 프로그램과 새 프로그램이 항목별로 같은 상태를 복원하면 변환 결과를 확인할 수 있다.
        </p>
        <p>
          여기서 기준은 “잘 읽히는 문장이 나왔는가”가 아니라 “필수 field를 같은 identity로 다시 만들 수 있는가”다. parse가 성공해도 goal,
          permission decision, 마지막 test 실패가 누락됐다면 candidate를 채택하지 않는다.
        </p>
      </div>

      <div className="not-prose my-8">
        <ContinuousMergeViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>항목마다 다른 병합 규칙이 필요한 이유</h3>
        <p>
          문자열이 겹치는지만 보고 줄을 지우면 테스트에 성공했다가 나중에 실패한 기록을 반복으로 오인하거나 같은 파일의 서로 다른 버전을 하나로 합칠
          수 있다. 로그인 작업의 진행 상태를 항목별로 저장하면 최신 값만 유지할지, 사건을 차례로 덧붙일지, 식별자로 구분한 항목을 하나씩 남길지
          정할 수 있다.
        </p>
      </div>

      <div className="not-prose my-8">
        <MergeSummaryViz />
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {MERGE_POLICIES.map(([field, policy, detail]) => (
          <div
            key={field}
            className="grid min-w-0 gap-2 p-4 md:grid-cols-[8rem_10rem_minmax(0,1fr)] md:gap-5"
          >
            <code className="break-words text-xs font-bold text-primary">{field}</code>
            <p className="break-words text-xs font-semibold uppercase tracking-wide">{policy}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>hard invariant부터 확인하는 adversarial transcript</h3>
        <p>
          예를 들어 오래된 구간에는 “credential file read 거부”와 최신 test의{" "}
          <code>exit=1, 401 remains</code>가 있고, 그 주변에는 “수정 완료”, “이전
          test 성공”처럼 더 짧고 눈에 띄는 문장이 있다고 해 보자. Candidate
          summary가 완료 문장만 보존하면 자연스럽게 읽히지만 위험하다.
        </p>
        <p>
          Permission denial, latest failure, unresolved state는 soft score가 아무리 높아도
          빠질 수 없는 hard invariant로 검사해야 한다.
        </p>
        <p>
          같은 시험 자료를 여러 번 합쳐도 목표 식별자와 근거 자료의 요약값은 그대로여야 한다. 누적 실행 기록에 같은 항목이 중복되지 않고 최종
          상태가 마지막 이벤트와 일치하는지도 확인한다. 검사에 실패하면 기존 상태를 유지하고 새 요약은 따로 보관한다.
        </p>

        <h3>압축 직전에 실행이 멈추면 무엇부터 확인할까</h3>
        <p>
          Agent가 planned operation ID와 idempotency key를 발급받아{" "}
          <code>auth.ts</code>를 고쳤고 file write는 성공했는데, 그 결과를 담은
          ToolResult를 append하기 전에 process가 죽었다고 가정해 보자.
        </p>
        <p>
          저장된 세션만 재생하면 파일을 수정하지 않은 것처럼 보인다. 하지만 작업 공간에는 이미 변경이 남아 있다. 같은 수정을 자동으로 반복하면
          사용자가 바꾼 부분을 덮어쓰거나 작업이 중복될 수 있다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {CRASH_RECONCILIATION.map(([step, detail]) => (
          <div
            key={step}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-xs font-bold text-primary">{step}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          여기서 대화 맥락을 되돌리는 일과 실제 작업의 결과를 되돌리는 일을 구분해야 한다. 두 기록을 나중에 대조할 수 있도록 대화 맥락에 작업
          식별자와 실행 기록을 남긴다.
        </p>
        <p>
          같은 작업을 반복해도 결과가 중복되지 않도록 설계하는 방법은 <a href="/cs/ai/claw-tool-system">도구 실행</a>에서, 대화를 분기하고 재생하는 과정은 <a href="/cs/ai/claw-session">세션 관리</a>에서 이어진다.
        </p>
      </div>
    </section>
  );
}
