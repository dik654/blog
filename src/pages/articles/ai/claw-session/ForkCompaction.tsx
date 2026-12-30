import ShortExplainer from "@/components/viz/ShortExplainer";
import { FORK } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import ForkRewindFlowViz from "./viz/ForkRewindFlowViz";
import MessageCopyForkViz from "./viz/MessageCopyForkViz";

const ACTUAL_FORK_FIELDS = [
  ["새로 생성", "session_id · created_at_ms · updated_at_ms"],
  ["provenance 추가", "parent_session_id · optional branch_name"],
  ["복제", "messages · compaction · prompt history · model · health metadata"],
  ["상속", "workspace_root"],
  ["초기화", "persistence path — 새 managed path를 받은 뒤 별도로 저장"],
] as const;

const DESIRED_BRANCH_FIELDS = [
  [
    "common base",
    "부모 session만이 아니라 정확한 base revision·workspace tree hash",
  ],
  [
    "isolated workspace",
    "candidate별 worktree·snapshot·artifact namespace와 capability",
  ],
  [
    "evidence",
    "diff digest·test command·exit code·bounded log·artifact provenance",
  ],
  [
    "merge record",
    "선택 authority·conflict·approval·post-merge test·새 merged revision",
  ],
] as const;

const CANDIDATE_PROTOCOL = [
  [
    "Prepare",
    "같은 base hash와 deterministic login fixture를 A·B에 고정한다.",
  ],
  [
    "Run",
    "A는 null guard, B는 token refresh를 별도 session·workspace에서 실행한다.",
  ],
  [
    "Compare",
    "Diff·test receipt·비용·오류와 요구사항 적합성을 같은 rubric으로 비교한다.",
  ],
  [
    "Select",
    "사람 또는 명시된 policy가 채택할 artifact와 버릴 artifact를 결정한다.",
  ],
  [
    "Integrate",
    "Common base를 기준으로 three-way merge하고 충돌을 해결한 뒤 다시 승인·test한다.",
  ],
  [
    "Record",
    "새 merge event, 최종 diff/test receipt와 양쪽 lineage·retention 상태를 남긴다.",
  ],
] as const;

export default function ForkCompaction() {
  return (
    <section id="fork-compaction" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Session fork와 workspace branch는 같은 기능이 아니다
      </h2>

      <ShortExplainer spec={FORK} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          로그인 401을 고치는 방법으로 “null token이면 즉시 거부하는 작은
          guard”와 “만료 token을 refresh하는 수정”을 비교하고 싶다고 하자.
          대화 session만 둘로 나누면 assistant가 서로 다른 제안을
          만들 수는 있지만, 두 후보가 같은 <code>auth.ts</code>를 수정하는 순간
          결과가 섞일 수 있다. 그래서 conversation provenance와 workspace
          isolation은 따로 설계해야 한다.
        </p>
        <p>
          아래 그림은 대화를 나누고 변경을 합칠 때 <strong>추가로 필요한 기능</strong>을 보여 준다. 확인한 버전이 공통 기준 버전, 별도 작업 트리, 과거 상태로 돌아가기와 세 방향 병합을 이미 제공한다는 뜻은 아니다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <ForkRewindFlowViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>세션을 분기하면 어떤 메시지가 복사될까</h3>
        <p>
          <code>Session::fork</code>는 새 세션 식별자와 시각을 만든다. 원래 세션의 메시지와 압축 정보, 프롬프트 기록, 모델과 작업 공간의 최상위 경로를 복사한다.
        </p>
        <p>
          어느 세션에서 갈라졌는지 알 수 있도록 <code>parent_session_id</code>를 붙이고, 분기 이름은 선택해서 기록한다. 원래 세션은 그대로 두고 새 세션을 다른 경로에 저장한다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <MessageCopyForkViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          부모 세션을 알더라도 어느 시점의 버전을 공통 출발점으로 삼았는지까지는 알 수 없다. 복사 뒤 양쪽에 변경이 생겨도 이벤트 기록을 공유하거나
          바뀐 부분만 따로 복사해 저장하지 않는다. 작업 공간의 경로를 물려받아도 별도 작업 트리가 생기지는 않는다.
        </p>
      </div>

      <div className="not-prose my-8 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">
          근거 읽기 · SessionFork가 복사하는 내용
        </p>
        <CitationBlock
          source="Claw Code pinned Session::fork implementation"
          citeKey={7}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/session.rs#L339-L360"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> 원래 세션을 바꾸지 않고 같은 대화 상태에서 다른 방법을 조사할 때도 어디서 분기했는지 알 수 있어야 한다.
            </p>
            <p>
              <strong>핵심 아이디어·기여:</strong> 이 버전의 <code>fork</code>는 새 세션 식별자를 만들고 메시지와 압축 정보, 프롬프트 기록, 작업 공간의 최상위 경로를 복사한다. 부모 식별자와 분기 이름도 기록한다.
            </p>
            <p>
              <strong>전제·조건:</strong> 링크한 커밋에서 메모리에 복사하는 과정과 세션 저장소에 쓰는 과정을 함께 확인했다. 항목을 복사해도 작업 공간 자체가 복제되지는 않는다.
            </p>
            <p>
              <strong>근거 범위:</strong> 실제로 복사하는 항목과 새 식별자, 분기 출처를 확인할 수 있다.
            </p>
            <p>
              <strong>비주장:</strong> 고정된 기준 버전과 이벤트 공유, 과거 상태로 돌아가기, 별도 작업 트리, 결과물 병합과 충돌 해결이 구현됐다는 뜻은 아니다.
            </p>
          </div>
        </CitationBlock>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {ACTUAL_FORK_FIELDS.map(([kind, fields]) => (
          <div
            key={kind}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4"
          >
            <p className="break-words text-sm font-semibold">{kind}</p>
            <code className="break-words text-xs leading-6 text-primary">
              {fields}
            </code>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>과거 시점에서 다시 시작하려면 필요한 정보</h3>
        <p>
          보통 과거로 돌아간다는 말은 저장해 둔 지점에서 다른 경로로 진행한다는 뜻이다. 과거의 저장 지점을 지우지는 않는다. 다만 이 버전의 분기
          정보만으로는 임의의 버전을 골라 돌아가거나, 이미 일어난 변화를 되돌리거나, 새로운 시작점을 지정할 수 있는지 알 수 없다.
        </p>
        <p>
          이런 기능을 더하려면 먼저 바뀌지 않는 기준 버전과 이벤트 순서, 작업 공간의 상태를 남겨야 한다. 외부에서 이미 일어난 변화를 어떻게
          처리할지도 정해야 한다.
        </p>
        <p>
          특히 대화를 과거로 돌려도 파일은 그대로 남는다. 후보별로 작업 공간을 분리하지 않으면 다른 세션의 대화가 가리키는 코드와 실제 파일 내용이
          어긋날 수 있다. 이런 차이를 확인하려면 아래 정보도 필요하다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {DESIRED_BRANCH_FIELDS.map(([field, meaning]) => (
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
        <h3>두 갈래에서 고친 파일을 합치는 기준</h3>
        <p>
          후보 A의 답변 뒤에 B의 답변을 붙여도 두 파일의 수정 사항은 합쳐지지 않는다. 공통 출발점의 파일과 각 후보를 비교해 어디가 달라졌는지 찾아야 한다.
        </p>
        <p>
          두 후보가 같은 줄을 고쳤다면 conflict를 해결해야 하고 permission과 deterministic login test도 merged workspace에서 다시 수행해야 한다. 이전 branch에서 통과한 test receipt가 새로운 조합의 정답을 보장하지는 않는다.
        </p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {CANDIDATE_PROTOCOL.map(([stage, action]) => (
          <div
            key={stage}
            className="grid min-w-0 gap-1 p-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4"
          >
            <p className="break-words text-sm font-semibold">{stage}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {action}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>
          다른 시스템의 기록과 재생 방식에서 배울 점
        </h3>
        <p>
          오래 실행되는 작업을 다루는 프레임워크는 대화 흐름별로 어디에 상태를 저장하고 어떻게 재생하거나 분기할지 정해 둔다. 이를 참고하면
          Claw에서 분기할 때 무엇을 더 정해야 할지 알 수 있다.
        </p>
        <p>
          다만 저장 기능만으로는 같은 파일을 반복해서 고쳐도 결과가 같다고 보장할 수 없다. 두 결과물을 합치는 방법도 따로 정해야 한다.
        </p>
      </div>

      <div
        id="paper-langgraph-persistence"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          근거 읽기 · LangGraph가 실행 상태를 저장하는 방식
        </p>
        <CitationBlock
          source="LangGraph — Persistence"
          citeKey={5}
          href="https://docs.langchain.com/oss/python/langgraph/persistence"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> 오래 실행되는 그래프의 상태를 대화 흐름별로 저장해 두면 중단이나 실패 뒤 특정 지점에서 다시 실행하거나 갈래를 나눌 수 있다.
            </p>
            <p>
              <strong>핵심 아이디어·기여:</strong> 대화 흐름, 저장 지점, 한 묶음의 실행 단계, 아직 반영하지 못한 쓰기와 상태 이력을 구분한다. 저장 지점에서 재생하거나 상태 변경을 시작하는 방법을 정의한다.
            </p>
            <p>
              <strong>전제·조건:</strong> 이 프레임워크가 제공하는 상태 저장과 직렬화 기능, 대화 흐름 식별자를 사용한다. 각 단계가 외부에서 실행하는 작업은 응용 프로그램이 반복 실행에도 같은 결과를 내도록 설계해야 한다.
            </p>
            <p>
              <strong>근거 범위:</strong> 저장과 재생, 분기의 차이를 비교하고 과거로 돌아갈 때 확인해야 할 점을 찾는 참고 자료다.
            </p>
            <p>
          <strong>비주장:</strong> Claw SessionStore가 LangGraph
              checkpointer와 같거나 framework persistence가 permission·effect
              reconciliation·workspace merge를 보장한다는 뜻은 아니다.
        </p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>대화 분기와 압축은 언제 쓸까</h3>
        <p>
          같은 과거에서 여러 대안을 시도할 때는 대화를 분기한다. 한 세션에서 다음 입력이 길어질 때는 대화를 압축한다. 이 버전은 압축 횟수와
          제거한 메시지 수, 요약을 저장하고 분기할 때 함께 복사한다.
        </p>
        <p>
          요약만으로는 근거가 된 원본이나 분기의 기준 버전, 결과물이 만들어진 이력을 대신할 수 없다. 요약 품질과 반복 압축은 <a href="/cs/ai/claw-compaction">대화 압축</a>에서 이어서 다룬다.
        </p>
        <p>
          Branch를 정리할 때도 transcript만 지워서는 안 된다. 최종 결과가 candidate의 diff와 test receipt를 참조하고 있다면 retention 기간 동안 lineage를 유지하고, 민감 데이터를 삭제할 때는 원본 record·summary·artifact의 파생 관계를 함께 추적해야 한다.
        </p>
        <p>
          이런 기록을 얼마나 오래 남기고 불필요한 자료를 언제 정리할지는 운영할 때 정할 사항이다. 확인한 분기 코드에 구현된 기능은 아니다.
        </p>
      </div>
    </section>
  );
}
