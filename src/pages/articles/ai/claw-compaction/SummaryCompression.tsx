import { CitationBlock } from "@/components/ui/citation";
import HeuristicFilterViz from "./viz/HeuristicFilterViz";
import SummaryCompressorViz from "./viz/SummaryCompressorViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COMPACT_HELPER_SHORT } from "./viz/helper.shorts";

const PRIORITIES = [
  ["0 · core", "Summary heading 또는 - Scope:, - Current work:, - Pending work:, - Key files referenced: 같은 고정 prefix"],
  ["1 · section", "colon으로 끝나는 section heading"],
  ["2 · bullets", "- 또는 들여쓴 - 로 시작하는 항목"],
  ["3 · other", "위 조건에 들지 않는 나머지 line"],
] as const;

const ACTUAL_HELPER = [
  ["Normalize", "각 line의 연속 whitespace를 한 칸으로 합치고 빈 line을 버린다."],
  ["Truncate", "각 line을 max_line_chars 안으로 자르며 default snapshot은 160자다."],
  ["Dedupe", "잘린 line을 ASCII lowercase key로 비교해 같은 line은 한 번만 남긴다."],
  ["Select", "priority 0→3 순서로 훑으며 max_lines와 max_chars를 넘지 않는 line index를 고른다."],
  ["Notice", "예산에 공간이 남으면 ‘N additional lines omitted’ notice를 마지막에 넣는다."],
] as const;

const FIDELITY_CHECKS = [
  ["Goal", "요청 identity와 ‘최소 수정 후 동일 test’라는 종료 조건이 그대로인가?"],
  ["Evidence", "auth log URI·digest·401 관찰이 모두 복원되는가?"],
  ["Policy", "permission denial과 policy version이 짧은 성공 문장에 덮이지 않았는가?"],
  ["Effect", "edit operation·before/after digest와 test command·exit code가 이어지는가?"],
  ["Unresolved", "최신 401 실패와 다음 검증 행동을 candidate만 보고 말할 수 있는가?"],
  ["Boundary", "ToolUse/ToolResult가 orphan 없이 남고 외부 effect를 다시 실행하지 않는가?"],
] as const;

const EVAL_PLAN = [
  ["고정 입력", "Base/candidate build의 full SHA를 receipt에 남기고 동일 transcript, workspace snapshot, permission policy, model/token estimator와 seed·config를 함께 쓴다."],
  ["반복 깊이", "1·3·5회 compaction 뒤 상태를 각각 비교해 한 번으로는 보이지 않는 누적 손실을 찾는다."],
  ["Hard gate", "goal·permission·latest test failure·effect receipt·tool pair 중 하나라도 빠지면 token 절감과 상관없이 실패다."],
  ["Soft metrics", "context token, model latency, task completion, 사람 개입, 반복 tool/effect 수를 함께 본다."],
  ["배포", "Shadow canary에서 candidate를 만들되 base를 정본으로 유지하고, 사전 등록한 invariant 위반 threshold를 넘으면 candidate summary·state diff·metric artifact를 남기고 즉시 rollback한다."],
] as const;

export default function SummaryCompression() {
  return (
    <section id="summary-compression" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        summary_compression.rs는 의미 요약기가 아니라 line budget helper다
      </h2>

      <div className="not-prose my-6">
        <ShortExplainer spec={COMPACT_HELPER_SHORT} />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이름만 보면 <code>compact_session</code>이 요약의 의미를 다시 압축할 때 이 모듈을 호출할 듯하다. 그러나 이 버전의 <code>summary_compression.rs</code>에는 독립적으로 쓰는 보조 함수가 있다. 줄마다 표기를 통일하고 중복을 없앤 뒤 줄 앞의 문구와 남은 글자 수에 따라 일부를 고른다.
        </p>
        <p>
          실행 중에 <code>compact_session</code>이 이 함수를 부르는 경로는 없다. <code>SummaryCompressor</code>라는 클래스도 없다.
        </p>
        <p>
          이 함수는 같은 입력을 주면 매번 같은 방식으로 글을 줄인다. 하지만 최근의 로그인 테스트 실패가 더 중요한 정보인지까지 판단하지는 못한다.
          실제 코드가 남기는 정보와 요약에 꼭 필요한 정보가 같은지 별도로 확인해야 한다.
        </p>
      </div>

      <div className="not-prose my-8">
        <SummaryCompressorViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>줄을 고르는 함수의 기본 설정과 처리 순서</h3>
        <p>
          기본 설정은 전체 1,200자, 최대 24줄, 한 줄에 160자다. 여기서 제한하는 것은 <strong>글자 수</strong>다. 유니코드 문자와 토크나이저, 대화 양식에 따라 같은 1,200자라도 토큰 수가 달라진다. 따라서 글자 수를 지켰다고 해서 모델의 입력 한도에 꼭 들어맞는 것은 아니다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {ACTUAL_HELPER.map(([step, behavior]) => (
          <div
            key={step}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-xs font-bold text-primary">{step}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{behavior}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>공백을 정리하고 중복된 줄을 지우는 예</h3>
        <p>
          입력에 <code>- Current work: fix login 401.</code>과 공백의 개수만 다른 <code>- Current   work: fix login 401.</code>이 함께 있다고 하자. 연속한 공백을 한 칸으로 줄이고 소문자로 바꿔 비교하면 두 줄이 같으므로 두 번째 줄은 빠진다.
        </p>
        <p>
          긴 테스트 출력은 중복을 찾기 전에 160자에서 자른다. <code>- CURRENT WORK:</code>처럼 ASCII 대소문자만 다르면 같은 줄로 취급한다.
        </p>
        <p>
          반면 <code>exit=0</code>과 <code>exit=1, 401 remains</code>은 서로 다른 줄이라 둘 다 후보가 된다. 남길 공간이 부족하면 시간 순서보다 아래에 나오는 줄 앞부분의 우선순위가 먼저 작용한다. 따라서 최신 실패 기록을 반드시 남겨야 한다면 해당 항목이 보존됐는지 따로 확인해야 한다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {PRIORITIES.map(([priority, rule]) => (
          <div
            key={priority}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
          >
            <code className="break-words text-xs font-bold text-primary">{priority}</code>
            <p className="break-words text-sm leading-6 text-muted-foreground">{rule}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          먼저 우선순위별로 원문을 훑어 줄을 고른다. 출력할 때는 골라 둔 줄을 원래 순서로 되돌린다.
        </p>
        <p>
          글자 수 제한 때문에 빠진 줄이 있어도 안내 문구를 넣을 자리마저 부족하면 빠졌다는 사실이 출력되지 않을 수 있다. 함수가 누락 통계를
          돌려줘도 빠진 내용의 의미까지 되살릴 수는 없다.
        </p>
        <pre className="overflow-x-auto text-xs">
          {`입력
Conversation summary:                 # priority 0
- Current   work: fix login 401.      # normalize 후 priority 0
- current work: FIX LOGIN 401.        # lowercase key 중복 → 제거
- Key timeline:                       # priority 1
  - tool: test exit=1; 401 remains.   # priority 2
<아주 긴 stdout 한 줄>                # 160자로 잘린 priority 3

예: max_lines=5, char budget은 core/header/bullet+notice까지만 허용
출력
Conversation summary:
- Current work: fix login 401.
- Key timeline:
  - tool: test exit=1; 401 remains.
- … 1 additional line(s) omitted.`}
        </pre>
        <p>
          이 예에서는 먼저 공백을 정리한 뒤 대소문자 차이를 무시하고 중복을 없앤다. 긴 표준 출력은 한 줄의 길이를 줄여도 전체 글자 수 제한을
          넘어 빠진다. 남은 공간에 누락 안내는 들어가지만 어떤 정보가 빠졌는지까지 설명하지는 않는다.
        </p>
      </div>

      <div className="not-prose my-8">
        <HeuristicFilterViz />
      </div>

      <div
        id="paper-claw-summary-compression-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · 줄 수와 글자 수를 맞추는 함수
        </p>
        <CitationBlock
          source="ultraworkers/claw-code — summary_compression.rs at b71afdd…"
          citeKey={4}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/summary_compression.rs"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> 어떤 요약문을 받더라도 같은 규칙으로 글자 수와 줄 수를 제한할 수 있어야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> 같은 입력에 같은 결과를 내는 함수가 공백 정리, 긴 줄 자르기, 대소문자를 무시한 중복 제거, 앞 문구에 따른 줄 선택을 맡는다. 빠진 줄의 통계도 돌려준다.</p>
            <p><strong>전제·조건:</strong> 링크한 커밋에서 줄 앞의 ASCII 문구와 문자 수를 기준으로 삼는 방식, 기본값 1,200/24/160을 확인했다.</p>
            <p><strong>근거 범위:</strong> 우선순위 0–3과 줄을 고르는 순서, 중복되거나 빠지거나 잘린 줄의 통계, 함수의 입력과 반환값을 확인할 수 있다.</p>
            <p><strong>비주장:</strong> 이 파일이 <code>compact_session</code>의 semantic compressor이거나, typed fact를 이해하거나, 최신 failure·permission·effect receipt 보존을 보장한다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>glob으로 작동 여부를 확인해도 요약의 의미는 알 수 없다</h3>
        <p>
          Conversation runtime은 compaction record가 있는 session을 시작할 때
          <code>glob_search</code>에 결과가 없을 pattern을 보내 tool executor가
          응답하는지 확인한다. 이것은 runtime과 tool plumbing의
          <strong> liveness probe</strong>다. 새 context가 login goal을 기억하는지,
          permission denial과 마지막 401을 보존했는지는 검사하지 않는다.
        </p>
        <p>
          semantic fidelity를 확인하려면 candidate compacted state가 아래 질문에 exact field로 답하게 한 뒤 원 session의 typed
          record와 비교한다. model judge의 자연어 평가는 보조 지표로 둘 수 있다. permission과 effect receipt 같은 safety field는
          deterministic equality와 schema validation을 통과해야 한다.
        </p>
        <p>
          artifact lookup은 secret을 redaction한 URI와 source digest를 쓰고, tool call/result identity는 ID까지 정확히
          비교한다. candidate가 근거 없이 “로그인 수정 완료”를 만들어 내면 schema가 유효해도 실패다. 이때는 old context를 유지한 채 next-action
          replay가 실제 unresolved 401에서 test로 이어지는지 확인한다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {FIDELITY_CHECKS.map(([field, question]) => (
          <div
            key={field}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-xs font-bold text-primary">{field}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{question}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>배포 전 기존 버전과 새 버전을 1·3·5회씩 실행해 비교한다</h3>
        <p>
          압축률만 높이는 변경은 좋은 결과처럼 보이기 쉽다. 평가에서는 현재
          운영 정책을 <strong className="whitespace-nowrap">기준안(base)</strong>으로,
          새 selection·schema를{" "}
          <strong className="whitespace-nowrap">후보안(candidate)</strong>으로 두고
          모든 외부 조건을 고정한다.
        </p>
        <p>
          특히 압축 직후 에이전트가 같은 수정을 반복한 횟수도 세어야 한다. 그래야 토큰은 줄었지만 중복 작업의 비용이 늘어난 경우를 발견할 수 있다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border rounded-lg border border-border">
        {EVAL_PLAN.map(([stage, detail]) => (
          <div
            key={stage}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-xs font-bold text-primary">{stage}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이 평가까지 통과해야 맥락을 줄인 뒤 작업을 제대로 이어 갈 수 있다고 판단할 수 있다. 실제 서비스에서는 기존 추출 규칙에 더해 요약이
          어느 기록에서 왔는지 구조화해 남긴다. 실행 기록을 원본과 대조하고 작은 범위에 먼저 배포해 문제가 생기면 되돌릴 수 있게 한다.
        </p>
      </div>
    </section>
  );
}
