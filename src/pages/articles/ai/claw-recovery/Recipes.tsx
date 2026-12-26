import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECOV_RECIPE } from "./viz/section-flows.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import PartialRecoveryLedgerViz from "./viz/PartialRecoveryLedgerViz";
import { CitationBlock } from "@/components/ui/citation";

const recipeParts = [
  {
    title: "Precondition",
    body: "이 실패가 recipe 대상인지, 현재 상태가 안전한지 확인한다.",
  },
  {
    title: "Checkpoint",
    body: "diff, branch, logs와 외부 job ID를 복구 가능한 형태로 보존한다.",
  },
  {
    title: "Action",
    body: "side effect가 가장 작은 한 단계만 실행하고 결과를 구조화한다.",
  },
  {
    title: "Verifier",
    body: "원래 실패가 해결됐고 새 회귀가 없는지 별도 기준으로 확인한다.",
  },
] as const;

export default function Recipes() {
  return (
    <section id="recipes" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Recovery recipe는 전제·checkpoint·검증을 함께 가진다
      </h2>
      <ShortExplainer spec={RECOV_RECIPE} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          recovery recipe는 실패 이름에 명령 목록을 이어 붙인 macro가 아니다. 같은 build failure라도 dependency outage, compile error, disk full은 대응이 다르다. 그러니 evidence로 원인을 분류한 뒤, 현재 state가 recipe의 precondition을 만족할 때만 실행해야 한다.
        </p>
        <p className="leading-7">
          분석 snapshot의 <code>RecoveryRecipe</code>와 step enum은 내부 구현이다. 눈여겨볼 것은 step 개수가 아니라, 변경 전 상태를 보존하고 실행 후 성공을 독립적으로 확인하며 실패했을 때 어디까지 적용됐는지 알 수 있는 contract다.
        </p>

        <div id="paper-claw-recovery-recipes-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code recovery_recipes.rs @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/recovery_recipes.rs"
            citeKey={1}
            type="code"
          >
            <p>
              <strong>문제:</strong> 알려진 failure scenario를 typed recipe와 attempt 상태로 표현한다. <strong>기여:</strong> pinned source는 scenario·step·max_attempts·escalation policy와 in-memory ledger를 제공한다.</p>
            <p>
              <strong>전제:</strong> commit과 simulated step outcome을 고정한다. <strong>근거 범위:</strong> enum·state transition·unit test가 관찰한 동작까지다.</p>
            <p>
              <strong>일반화 금지:</strong> 각 step이 실제 Git·MCP·plugin effect를 원자적으로 실행·rollback한다거나 process restart 뒤 ledger를 복구한다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {recipeParts.map((item) => (
          <article
            key={item.title}
            className="min-w-0 rounded-lg border border-border/70 bg-card p-4"
          >
            <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {item.body}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          transient failure만 단순 retry한다
        </h3>
        <p className="leading-7">
          rate limit이나 짧은 network timeout은 상태를 바꾸지 않아도 시간이 지나면 나아질 수 있는 오류다. 이런 부류는 bounded backoff로 재시도할 수 있다. 반면 compile error와 merge conflict는 입력이 같으면 결과도 같다. state를 먼저 고치거나 다른 주체에게 넘겨야 한다.
        </p>
        <p className="leading-7">
          retry budget은 recipe와 task, 외부 dependency별로 따로 추적한다. 같은 실패 fingerprint가 반복되면 일찍 멈춘다. command가 실패할 때마다 무조건 LLM에게 다시 보내는 것은 recovery가 아니라 비용 큰 반복일 뿐이다.
        </p>

        <ExplainedFormula
          question="현재 attempt 뒤 자동 recovery를 몇 번 더 허용할 수 있을까?"
          idea={<>전체 한도에서 이미 시작한 attempt 수를 빼되, 음수가 되지 않게 한다. Scenario A가 한도를 다 썼다고 해서 다른 dependency의 budget까지 쓴 것으로 계산하지는 않는다.</>}
          formula={String.raw`R=\max(0,\,L-A)`}
          annotatedFormula={String.raw`R=\underbrace{\max(0,\,\underbrace{L-A}_{\text{남은 시도 수}})}_{\text{음수면 0에서 멈춤}}`}
          operations={[
            { expression: String.raw`L-A`, annotation: ["scenario 한도 L에서 이미 시작한","attempt A를 빼 남은 횟수를 셈","L=2, A=1이면 1"] },
            { expression: String.raw`\max(0,\,L-A)`, annotation: ["한도를 넘긴 attempt가 있어도","R이 음수로 내려가지 않게 0에서 멈춤"] },
          ]}
          terms={[
            { symbol: "R", name: "attempts remaining", description: "현재 scenario에서 새로 시작할 수 있는 자동 recovery 횟수다." },
            { symbol: "L", name: "retry limit", description: "정책과 recipe version이 허용한 전체 attempt 상한이다." },
            { symbol: "A", name: "attempt count", description: "성공 여부와 관계없이 이미 시작해 ledger에 기록한 attempt 수다." },
          ]}
          assumptions={[
            "같은 scenario·recipe version·task generation 안의 attempt만 합산한다.",
            "Timeout처럼 결과가 불명확한 attempt도 effect reconciliation 전에는 사용한 횟수로 센다.",
          ]}
          interpretation="L=2, A=1이면 R=1이다. 이 값은 재시도할 수 있는 횟수일 뿐 다음 시도가 안전하거나 성공할 확률을 말해 주지 않으며, 동일 fingerprint 반복이나 destructive step은 R이 남아도 일찍 멈출 수 있다."
        />

        <h3 className="text-xl font-semibold mt-8 mb-3">
          destructive step 앞에는 recoverable checkpoint를 둔다
        </h3>
        <p className="leading-7">
          <code>ResetToHead</code>, file delete, rebase는 사용자 작업을 잃게 하거나 history를 바꿀 수 있다. clean worktree, 정확한 target과 owner approval을 확인하고, 필요하면 temporary branch·stash·commit으로 현재 state를 보존해 둔다. checkpoint가 없으면 자동 recipe 대상에서 뺀다.
        </p>
        <p className="leading-7">
          shell step이라고 recovery engine의 특별 권한으로 실행하지는 않는다. 일반 Bash와 똑같이 validation과 permission, sandbox를 거친다.
          외부 CI 재실행은 idempotency key와 job ID를 기록해, timeout retry가 duplicate job을 만들지 않게 한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          merge conflict는 자동 rebase 성공만으로 끝나지 않는다
        </h3>
        <p className="leading-7">
          conflict marker를 지우고 <code>rebase --continue</code>가 성공해도 양쪽 변경의 의미가 보존됐다는 보장은 없다. conflicted file의 owner와 relevant test를 contract에 넣고, generated file이나 lockfile처럼 다시 생성할 수 있는 경우는 business logic과 구분한다.
        </p>
        <p className="leading-7">
          verifier는 원래 실패한 test만 먼저 실행해 빠르게 feedback을 준다. 그것이 통과하면 affected suite와 release gate를 돌릴 차례가 된다. local pass와 remote CI pass는 서로 다른 evidence로 남긴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          partial recovery는 성공이 아니라 새 state다
        </h3>
        <div className="not-prose my-8 min-w-0">
          <PartialRecoveryLedgerViz />
        </div>
        <p className="leading-7">
          여러 step 중 일부만 적용됐다면 <code>PartiallyRecovered</code>에 적용된 action, 남은 side effect와 rollback 방법을 기록한다. 다음 evaluation이 이를 실패 전 상태로 착각해 같은 step을 반복하지 않도록 recovery attempt ID와 state version도 갱신한다.
        </p>
        <p className="leading-7">
          recovered terminal state로 넘어가는 것은 verifier가 성공 조건을 확인한 뒤다. 그 전까지는 제한된 추가 recipe를 고르거나 evidence bundle과 함께 escalation한다.
        </p>
      </div>
    </section>
  );
}
