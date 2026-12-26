import ContentBoundary from "@/components/articles/content-boundary";
import RecipesViz from "./viz/RecipesViz";

const recoveryFlow = [
  ["실패 분류", "빌드, 테스트, 충돌, timeout, 외부 의존성 문제를 구분한다."],
  ["상태 확인", "현재 브랜치와 작업 결과, 이전 복구 시도 이력을 모은다."],
  [
    "레시피 선택",
    "해당 실패에 적용할 수 있고 부작용이 제한된 절차를 고른다.",
  ],
  ["제한된 실행", "재시도 횟수와 timeout 안에서 복구를 수행한다."],
  [
    "검증 또는 에스컬레이션",
    "문제가 해결됐는지 확인하고, 아니면 사람에게 넘긴다.",
  ],
];

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        Recovery는 같은 명령을 다시 실행하는 기능이 아니다
      </h2>
      <div className="not-prose my-8 min-w-0">
        <RecipesViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          로그인 401 patch를 만든 <code>lane-17</code>에서 deterministic auth test가 끝나기 전에 runner 연결이 끊겼다고 해 보자. Timeout만 보고 같은 command를 다시 시작하면, 첫 process가 file·cache·외부 job을 이미 바꿔 놓았는지 놓칠 수 있다.</p>
        <p className="text-lg leading-8">
          먼저 failure fingerprint와 현재 diff, process·job identity를 확인하고, 그다음에 남은 budget 안에서 한 단계만 복구해야 한다.
        </p>
        <p>
          빌드 실패와 merge conflict는 둘 다 “작업 실패”로 보인다. 하지만 필요한 대응은 전혀 다르다. network timeout은 재시도로 풀릴 수 있어도, 잘못된 코드나 오래된 branch는 상태를 바꾸지 않은 채 재시도해 봐야 같은 실패만 되풀이한다. Recovery engine은 실패를 분류한 뒤 현재 상태에 맞는 복구 절차를 제한된 횟수만큼 실행한다.
        </p>
        <p>
          여기서 <strong>PINNED</strong>로 설명하는 것은 Claw Code commit <code>b71afdd…</code>의 recipe·ledger·branch 판정까지다.
          Checkpoint, durable lease, 외부 effect reconciliation과 사람의 acknowledgement는 source에 이미 완성된 기능이 아니라, 안전하게 운영하려면 더 검증해야 할 <strong>HARDENING</strong> 계약이다.
        </p>
        <p>그림을 보기 전에 세 가지를 예측해 보자.</p>
        <ol>
          <li>Test command가 timeout됐다면 첫 attempt가 아무 effect도 만들지 않았다고 결론 내려도 될까?</li>
          <li>Retry budget이 한 번 남아 있다면 compile error나 merge conflict에도 같은 command를 바로 되풀이해야 할까?</li>
          <li>두 번째 test가 통과했을 때, 첫 외부 job의 상태를 확인하지 않고 recovery를 완료해도 될까?</li>
        </ol>
      </div>


      <ContentBoundary article="claw-recovery" />

      <div className="not-prose my-6 grid gap-3 lg:grid-cols-5">
        {recoveryFlow.map(([title, description], index) => (
          <div key={title} className="rounded-xl border bg-card p-4">
            <span className="text-xs font-bold text-primary">{index + 1}</span>
            <strong className="mt-2 block text-sm">{title}</strong>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          복구 레시피에는 전제와 성공 조건이 필요하다
        </h3>
        <p>
          recipe에 담기는 것은 실행할 명령 목록만이 아니다. 어떤 실패에 적용할지, 실행 전에 보존할 상태가 무엇인지, 성공을 어떻게 확인할지까지 담아야 한다. 파일이나 branch를 바꾸는 절차는 재실행해도 결과가 같은지 확인하고, 되돌릴 수 없다면 자동 복구 대상에서 뺀다. 실행 결과가 “부분적으로 나아졌다”는 자연어 판단으로만 남지 않으려면 test나 상태 비교 같은 완료 조건도 필요하다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Retry budget이 끝나면 다른 주체가 판단한다
        </h3>
        <p>
          같은 recipe를 끝없이 반복하면 비용만 늘고 작업 상태는 더 복잡해질 수 있다. 그래서 실패 종류와 작업별로 retry budget을 두고, 한계를 넘으면 로그와 변경 사항, 시도한 recipe, 남은 선택지를 묶어 escalation해야 한다. stale branch도 단지 오래됐다는 이유로 삭제하지 않는다. 기준 branch와의 차이, 미커밋 변경, 소유자를 확인한 다음에 처리한다.
        </p>
        <p>
          이어지는 <strong>recipes</strong>에서는 전제·동작·검증 구조를, <strong>stale branch</strong>에서는 신선도와 충돌 판정을 확인한다.
          마지막 <strong>escalation</strong>에서는 자동화가 멈춰야 할 조건과 사람에게 전달할 증거를 다룬다.
        </p>
      </div>
    </section>
  );
}
