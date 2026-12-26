import TeamCronViz from "./viz/TeamCronViz";
import { CitationBlock } from "@/components/ui/citation";
import CronOverlapViz from "./viz/CronOverlapViz";

const schedulerRules = [
  {
    title: "Routing",
    body: "team scope와 capability가 task contract를 만족해야 후보가 된다.",
  },
  {
    title: "Concurrency",
    body: "worker 수에 더해 file ownership과 verifier capacity도 함께 제한한다.",
  },
  {
    title: "Overlap",
    body: "이전 cron run이 남았을 때 skip·queue·replace 중 무엇을 쓸지 명시한다.",
  },
  {
    title: "Idempotency",
    body: "schedule ID와 logical run time으로 task가 중복 생성되지 않게 한다.",
  },
] as const;

export default function TeamCron() {
  return (
    <section id="team-cron" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Team은 실행 범위를 묶고 cron은 task를 생성한다
      </h2>
        <div className="not-prose my-8">
          <TeamCronViz />
        </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          team은 worker pool과 capability, writable scope, concurrency policy를 묶은 실행 단위다. backend나 docs 같은 이름표로 읽기 쉽지만 그보다 많은 것을 정한다. cron도 시각이 되면 team을 직접 실행하는 것이 아니라, 검증할 수 있는 task contract를 만들어 같은 registry와 dispatch 경로에 넣는 producer다.
        </p>
        <p className="leading-7">
          둘을 나눠 두면 손으로 만든 task와 scheduled task가 똑같은 validation과 permission을 통과한다. cron template이 오래됐거나 team scope가 바뀌어도 우회 경로로 실행되지 않는다.
        </p>


        <div id="paper-claw-team-cron-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code team_cron_registry.rs @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/team_cron_registry.rs"
            citeKey={4}
            type="code"
          >
            <p>
              <strong>문제:</strong> team과 scheduled entry를 typed registry로 표현하고 조회한다. <strong>기여:</strong> pinned source의 실제 records·validation·serialization 범위를 확인할 수 있다.
            </p>
            <p>
              <strong>전제:</strong> commit·clock·registry input을 고정한다. <strong>근거 범위:</strong> in-memory registry와 test가 관찰한 동작이다. <strong>일반화 금지:</strong> timezone misfire, distributed claim, overlap cancellation, exactly-once task creation을 모두 구현했다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {schedulerRules.map((item) => (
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
          team matching에서 tag보다 먼저 보는 capability
        </h3>
        <p className="leading-7">
          task tag와 file pattern은 후보 team을 찾는 데 쓸 만하지만, 실제 배정에서는 required tool과 path, model class, isolation profile을 모두 만족해야 한다. 가능한 team이 여럿이면 queue depth에 더해 같은 file을 이미 고치는 중인지, dependency가 걸린 task가 있는지도 확인한다.
        </p>
        <p className="leading-7">
          team instruction은 worker의 context를 돕는 문서일 뿐 enforcement가 아니다. excluded path와 network 제한은 registry와 executor가 실제 capability로 강제한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          cron parser보다 중요한 timezone과 misfire 정책
        </h3>
        <p className="leading-7">
          cron expression만 저장해 두면 daylight saving time, scheduler downtime, clock change 앞에서 실행의 뜻이 모호해진다. 그래서 schedule에 timezone과 start·end boundary를 함께 저장하고, misfire가 나면 건너뛸지 따라잡을지와 최대 지연이 얼마인지도 적어 둔다.
        </p>
        <p className="leading-7">
          scheduler loop는 polling 간격에 기대지 않고 durable{" "} <code>next_run</code>을 기준으로, 실행 시각이 된 job을 원자적으로 선점(claim)한다. scheduler instance가 여럿이어도 logical run 하나가 task를 한 번만 만들도록 schedule ID와 예정 시각을 idempotency key로 쓴다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          이전 run이 안 끝났다면 무엇을 할까
        </h3>
</div>

        <div className="not-prose my-8 min-w-0">
          <CronOverlapViz />
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          maintenance나 dependency update는 실행 시간이 schedule 간격보다 길어질 수 있다. job마다 <code>skip</code>, <code>queue</code>, <code>replace</code>, 제한된 병렬 실행 중 하나를 고르되, replace는 이전 task의 cancellation과 cleanup을 확인한 뒤에만 시작한다.
        </p>
        <p className="leading-7">
          cron이 만든 task에도 그때의 template version과 source revision을 기록한다. 그래야 어느 정책과 코드로 실행한 결과인지 추적하고, template이 바뀐 뒤 queue에 남은 옛 task를 다시 검토할 수 있다.
        </p>
      </div>
    </section>
  );
}
