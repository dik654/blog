import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import CompactPipelineViz from "./viz/CompactPipelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMPACT_OVERVIEW_SHORT } from "./viz/overview.shorts";

const FLOW = [
  ["1 · RAW HISTORY", "요청과 실행 기록", "로그인 401 요청, 검색, 권한 판정, edit와 test 결과가 message history에 쌓인다."],
  ["2 · SELECT", "보존 경계", "최근 turn과 끊으면 안 되는 ToolUse/ToolResult는 원문으로 남기고 그 앞부분을 줄일 후보로 고른다."],
  ["3 · PROJECT", "Compacted context", "오래된 기록을 작은 summary로 바꾸되 외부 artifact는 URI와 digest로 다시 찾게 한다."],
  ["4 · VERIFY", "다음 행동 복원", "새 context만 보고 goal·근거·권한·수정·test·미해결 상태를 복원할 수 있을 때만 채택한다."],
] as const;

const TERMS = [
  ["Raw history", "아직 줄이지 않은 system·user·assistant·tool message 배열"],
  ["Recent tail", "현재 작업의 세부 맥락을 위해 원문으로 유지하는 최근 message 구간"],
  ["Summary", "오래된 message에서 선택한 정보를 더 작은 text state로 투영한 결과"],
  ["Receipt", "어떤 edit나 test가 실제로 수행됐는지 식별하는 command·exit code·digest 같은 영수증"],
  ["Invariant", "Compaction 전후에 반드시 참이어야 하는 상태 보존 조건"],
] as const;

const LOGIN_STATE = [
  ["반드시 보존", "Goal", "로그인 401의 원인을 찾아 최소 수정하고 deterministic test로 확인한다."],
  ["반드시 보존", "Auth evidence", "secret을 redaction한 파일·로그 artifact의 URI, content digest와 어떤 401 조건을 뒷받침하는지"],
  ["반드시 보존", "Permission", "허용·거부된 operation, scope와 아직 승인을 기다리는 action"],
  ["반드시 보존", "Edit · test receipt", "수정 전후 digest, test command·cwd·exit code와 결과 artifact"],
  ["반드시 보존", "Unresolved state", "아직 재현되는 401, 기각되지 않은 가설과 다음 검증 행동"],
  ["원문 보존", "Recent turn", "현재 가설과 다음 action이 오가는 최근 message와 완전한 ToolUse/ToolResult pair"],
  ["줄일 수 있음", "Stale trace", "중복 search와 이미 요약된 설명; 긴 stdout은 redacted artifact URI·digest로 바꾸고 본문에서는 줄임"],
] as const;

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Compaction은 기록 삭제가 아니라 다음 행동을 위한 context 재구성이다
      </h2>

      <div className="not-prose my-6">
        <ShortExplainer spec={COMPACT_OVERVIEW_SHORT} />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          사용자가 “로그인 버튼이 401을 반환하니 원인을 찾아 최소 수정하고 test로 확인해 달라”고 요청했다고 해 보자. agent가 파일을 읽고 검색하고 권한을 확인한 뒤
          수정과 test를 반복하는 동안 message history는 빠르게 커진다. 이때 앞부분을 그냥 지우면 token은 줄지만, 어떤 파일을 왜 바꿨는지와 무엇이 아직
          실패하는지도 함께 사라질 수 있다.
        </p>
        <p>
          <strong>대화 압축(compaction)</strong>은 다음 요청에 넣을 <strong>맥락(context)</strong>을 줄이기 위해 실행 중에 대화 기록을 정리하는 과정이다. 모델의 가중치를 바꾸거나 장기 기억을 만들지는 않는다. 요약만으로 이전 대화를 빠짐없이 되살릴 수도 없다.
        </p>
        <p>
          어떤 정보를 고르고 기억과 토큰 예산을 어떻게 관리하는지는 <a href="/cs/ai/context-engineering">컨텍스트 엔지니어링</a>에서 다룬다. 여기서는 Claw Code가 실제로 줄이는 기록을 살펴보고, 요약 뒤에 무엇을 더 확인해야 할지 따져 본다.
        </p>
        <p>그림을 보기 전에 세 가지를 예측해 보자.</p>
        <ol>
          <li>오래된 <code>ToolUse</code>는 버리고 대응하는 <code>ToolResult</code>만 최근 원문에 남겨도 provider가 작업 흐름을 복원할 수 있을까?</li>
          <li>Compaction 전에 이미 실행한 <code>auth.ts</code> 수정은 예전 context를 다시 채택하면 함께 되돌아갈까?</li>
          <li>다음 agent가 거부된 권한과 실패한 test를 복원하지 못한다면, token 수가 충분히 줄었어도 새 state를 채택해도 될까?</li>
        </ol>
      </div>

      <div className="not-prose my-8">
        <CompactPipelineViz />
      </div>

      <ContentBoundary article="claw-compaction" />

      <div className="not-prose my-8 grid min-w-0 gap-x-7 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {FLOW.map(([label, title, detail]) => (
          <article key={label} className="min-w-0 border-l border-border pl-4">
            <p className="break-words font-mono text-[0.65rem] font-bold tracking-wide text-primary">
              {label}
            </p>
            <h3 className="mt-3 break-words text-sm font-bold">{title}</h3>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
              {detail}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>먼저 다섯 용어만 구분하면 된다</h3>
        <p>
          작업을 이어 가려면 무엇이 어디에 남는지부터 알아야 한다. 세션에 저장한 기록과 지금 모델에 보낼 내용, 실제 실행 결과를 구분해 보자.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {TERMS.map(([term, meaning]) => (
          <div
            key={term}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4"
          >
            <code className="break-words text-xs font-bold text-primary">{term}</code>
            <p className="break-words text-sm leading-6 text-muted-foreground">{meaning}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>실제로 남기는 정보와 작업을 이어 가는 데 필요한 정보</h3>
        <p>
          살펴볼 대상은 공개 저장소에서 독립적으로 개발한 Claw Code의 커밋 <code>b71afdd…</code>이다. 이 버전은 대화 요약을 언어 모델에 맡기지 않는다. 오래된 메시지를 역할별로 세고 도구 이름과 최근 사용자 요청을 뽑는다.
        </p>
        <p>
          정해진 단어가 들어간 문장은 남은 일로, 경로처럼 보이는 문자열은 파일 후보로 추린다. 여기에 현재 작업과 간단한 진행 순서를 덧붙인다.
        </p>
        <p>
          빠르고 재현 가능하지만, permission denial이나 edit/test receipt를 별도
          typed field로 보존하는 구현은 아니다.
        </p>
        <p>
          따라서 아래 표에서 ‘반드시 보존’이라고 표시한 항목은 로그인 작업을 이어 가기 위해 <strong>추가로 남겨야 할 정보</strong>다. 지금의 추출 규칙이 모두 보장하지는 않는다. 반면 예전 실행 기록은 원본을 다시 찾을 수 있다면 다음 요청에서 줄여도 된다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {LOGIN_STATE.map(([policy, field, detail]) => (
          <div
            key={field}
            className="grid min-w-0 gap-2 p-4 sm:grid-cols-[7rem_9rem_minmax(0,1fr)] sm:gap-4"
          >
            <p className={`break-words text-xs font-bold ${policy === "반드시 보존" ? "text-primary" : "text-amber-700 dark:text-amber-300"}`}>
              {policy}
            </p>
            <p className="break-words text-sm font-semibold">{field}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>대화를 되돌려도 이미 실행한 작업은 남는다</h3>
        <p>
          Compaction이 바꾸는 것은 session의 message representation이다. 이미
          실행한 <code>auth.ts</code> edit, process 실행이나 network request는
          workspace와 외부 시스템에 그대로 남는다. 옛 context를 유지한다고 file이
          원래대로 돌아가지 않으며, summary에 “승인됨”이라고 적는다고 새 권한이
          생기지도 않는다.
        </p>
        <p>
          Permission과 tool effect의 정본은 각각
          <a href="/cs/ai/claw-permissions"> permission runtime</a>과
          <a href="/cs/ai/claw-tool-system"> tool receipt</a>에 있어야 한다.
        </p>
        <p>
          예를 들어 파일 수정은 끝났지만 세션에 ToolResult를 저장하기 전에 프로세스가 종료됐다고 하자. 다음 에이전트는 결과 메시지가 없다는
          이유만으로 같은 파일을 다시 고쳐서는 안 된다.
        </p>
        <p>
          작업마다 바뀌지 않는 식별자와 수정 전후의 요약값을 기록해 두면 작업 공간에서 무엇이 바뀌었는지 대조할 수 있다. 완료 여부가 여전히
          불분명하면 사람이 확인한 다음 테스트를 이어 간다. 대화 압축만으로 이 확인을 대신할 수 없다.
        </p>
      </div>

      <div
        id="paper-claw-compaction-runtime"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · 대화 실행 중 자동 압축이 시작되는 시점
        </p>
        <CitationBlock
          source="ultraworkers/claw-code — conversation.rs at b71afdd…"
          citeKey={1}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/conversation.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> 대화를 처리하는 동안 언제 누적 사용량을 확인하고 언제 압축한 세션으로 바꾸는지 알아야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> 이 버전은 누적 입력 토큰 수를 기준값과 비교한다. <code>maybe_auto_compact</code>을 호출하고 세션을 교체한 뒤 압축 이벤트를 남긴다. 다음 차례가 오기 전에 glob 호출로 작동 여부도 확인한다.</p>
            <p><strong>전제·조건:</strong> 링크한 커밋의 실행 코드와 세션, 도구 실행기, 환경변수를 읽는 방식을 함께 살폈다.</p>
            <p><strong>근거 범위:</strong> 언제 자동 압축을 시작하고 최근 메시지를 얼마나 남기는지, 압축한 세션을 어떻게 적용하고 작동 여부를 어떻게 확인하는지 알 수 있다.</p>
            <p><strong>비주장:</strong> Glob probe가 goal·permission·receipt의 semantic fidelity를 검사하거나 candidate 실패 시 외부 effect까지 rollback한다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>어떤 메시지를 줄이고 어떤 메시지를 남길까</h3>
        <p>
          다음 절에서는 직접 압축할 때와 자동으로 압축할 때, 오류를 복구할 때를 구분한다. 이어서 <code>compact_session</code>이 최근 메시지 중 어디까지 남겨야 도구 호출과 결과가 함께 보존되는지 정하고, 요약을 새 시스템 메시지로 만드는 과정을 살핀다.
        </p>
        <p>
          그 뒤에는 여러 번 만든 요약을 합치고 줄 단위로 다듬은 다음 원래 뜻이 얼마나 남았는지 확인한다.
        </p>
      </div>
    </section>
  );
}
