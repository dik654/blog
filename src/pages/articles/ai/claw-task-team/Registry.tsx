import { CitationBlock } from "@/components/ui/citation";
import VersionGuardViz from "./viz/VersionGuardViz";
import IdempotentCreateViz from "./viz/IdempotentCreateViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TASK_REGISTRY_SHORT } from "./viz/flows.shorts";

const registryRecords = [
  {
    title: "Task spec",
    body: "goal, scope, constraints, dependency, acceptance criteria를 보존한다.",
  },
  {
    title: "Execution",
    body: "owner, attempt, lease, 현재 terminal state를 추적한다.",
  },
  {
    title: "Evidence",
    body: "artifact reference, verifier result, 전이 이유를 남긴다.",
  },
] as const;

export default function Registry() {
  return (
    <section id="registry" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Task registry는 상태보다 전이의 근거를 소유한다
      </h2>
      <ShortExplainer spec={TASK_REGISTRY_SHORT} />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          scheduler와 worker가 같은 task를 동시에 갱신할 때 어떤 전이가 유효한지는 task registry가 판정한다. owner와 attempt, dependency와 result도 한곳에서 함께 추적하니 작업을 담는 HashMap 정도로 보기에는 몫이 크다. 상태 값만 저장해 두면 재시작이나 늦은 event 뒤에 왜 그 상태가 됐는지 복구하기 어렵다.
        </p>

        <div id="paper-claw-task-registry-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code task_registry.rs @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/task_registry.rs"
            citeKey={2}
            type="code"
          >
            <p>
              <strong>문제:</strong> task·lane·heartbeat 상태를 machine-readable projection으로 조회한다. <strong>기여:</strong> pinned source에서 볼 수 있는 것은 registry records, lane board, freshness/status JSON surface다.
            </p>
            <p>
              <strong>전제:</strong> 한 process의 canonical state와 clock 입력을 고정한다. <strong>근거 범위:</strong> source와 same-commit test가 보이는 상태 projection이다. <strong>일반화 금지:</strong> multi-instance transaction, durable lease·linearizable transition·crash-safe event log를 보장하지 않는다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 md:grid-cols-3">
        {registryRecords.map((item) => (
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
          create는 schema와 dependency graph를 함께 본다
        </h3>
        <p className="leading-7">
          task를 만들 때는 필수 field와 scope를 검증하고, 참조한 dependency가 실제로 있는지와 cycle이 생기지 않는지를 확인한다. task 하나의 self-reference 검사로는 여러 task를 거치는 cycle이 잡히지 않으니 graph 전체를 기준으로 봐야 한다.
        </p>
</div>

        <div className="not-prose my-8 min-w-0">
          <IdempotentCreateViz />
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          client는 같은 create 요청을 다시 보낼 수 있으므로 idempotency key도 함께 받는다. 순차 번호만 발급하면 timeout 뒤의 재시도에서 같은 작업이 두 개 생긴다. 생성 성공과 event 발행도 같은 transaction 경계로 묶거나 outbox를 써서 누락을 줄인다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          assign의 조회와 갱신은 왜 한 operation이어야 할까
        </h3>
</div>

        <div className="not-prose my-8 min-w-0">
          <VersionGuardViz />
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          “다음 pending task를 찾고 나중에 worker를 기록”하는 방식이면 두 scheduler가 같은 task를 가져간다. expected status와 version을 조건으로 compare-and-set을 하거나, storage transaction 안에서 owner와 lease를 함께 갱신하는 편이 안전하다.
        </p>
        <p className="leading-7">
          worker에게 영구 ownership을 주기보다 만료되는 lease를 주는 편이 복구하기 쉽다. 다만 heartbeat가 끊겼다고 곧바로 다른 worker에게 재할당하지는 않는다. 이전 attempt의 side effect와 cancellation 여부를 확인한 다음에 새 attempt를 발급한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          상태 전이마다 남기는 generation과 evidence
        </h3>
        <p className="leading-7">
          <code>Pending → Assigned → Running</code> 같은 happy path 말고도 blocked, cancelled, failed, partial 같은 상태를 구분한다. completed로 넘어가려면 verifier ID와 artifact reference가 있어야 하고, 이전 attempt에서 늦게 도착한 event는 task version이 다르면 거부한다.
        </p>
        <p className="leading-7">
          history에는 timestamp뿐 아니라 actor, previous version, reason, correlation ID까지 함께 남긴다. 그래야 audit과 recovery가 같은 정보를 보고 재현할 수 있는 결정을 내린다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          in-memory와 durable storage의 경계
        </h3>
        <p className="leading-7">
          단일 process의 짧은 session이라면 in-memory registry가 단순하고 빠르다. 그러나 JSON snapshot을 가끔 저장하는 방식은 마지막 저장 뒤의 전이와 부분 write를 잃을 수 있고, 여러 instance가 같은 truth를 공유하지도 못한다. 이 한계는 기능 설명에 분명히 남긴다.
        </p>
        <p className="leading-7">
          background scheduler와 cron, process restart까지 지원하려면 SQLite 같은 durable store와 append-only event log를 고려한다. storage backend가 바뀌어도 유효 전이와 lease, idempotency contract는 registry interface 안에 그대로 둔다.
        </p>

        <div id="paper-aws-transactional-outbox" className="scroll-mt-24">
          <CitationBlock
            source="AWS Prescriptive Guidance — Transactional outbox"
            href="https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
            citeKey={3}
            type="paper"
          >
            <p>
              <strong>문제:</strong> database state는 commit됐는데 event publish가 실패하거나, 반대 순서로 유령 event가 생기는 dual-write 문제를 다룬다. <strong>기여:</strong> business state와 outbox record를 한 transaction에 쓰고 별도 relay가 publish하는 패턴을 설명한다.
            </p>
            <p>
              <strong>전제:</strong> local transaction과 idempotent consumer가 필요하다. <strong>근거 범위:</strong> task transition과 event 발행을 함께 복구하는 일반 설계다. <strong>일반화 금지:</strong> exactly-once delivery, Claw registry의 현재 구현, 외부 effect rollback을 증명하지 않는다.
            </p>
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
