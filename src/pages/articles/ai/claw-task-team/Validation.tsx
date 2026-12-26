import ValidationViz from "./viz/ValidationViz";
import EffectiveScopeViz from "./viz/EffectiveScopeViz";

const validationMoments = [
  {
    title: "Registration",
    body: "schema, dependency, constraint가 서로 모순되지 않는지 확인한다.",
  },
  {
    title: "Dispatch",
    body: "실제 worker capability와 resolved scope가 contract를 충족하는지 본다.",
  },
  {
    title: "Completion",
    body: "sandboxed verifier와 artifact evidence로 acceptance criteria를 판정한다.",
  },
] as const;

export default function Validation() {
  return (
    <section id="validation" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        등록·실행·완료에서 task validation이 던지는 다른 질문
      </h2>
        <div className="not-prose my-8">
          <ValidationViz />
        </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          task contract를 한 번 validate했다고 실행과 완료까지 보장되지는 않는다. 등록할 때는 명세가 well-formed인지를 보고, dispatch할 때는 고른 worker가 실제 scope를 수행할 권한이 있는지를 본다. 완료할 때는 결과가 acceptance criteria를 만족하는지 확인한다.
        </p>

      </div>

      <div className="not-prose my-6 grid gap-3 md:grid-cols-3">
        {validationMoments.map((item) => (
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
          등록 때 찾는 구조 문제와 모순
        </h3>
        <p className="leading-7">
          goal과 acceptance criteria가 비어 있지 않은지, dependency가 존재하고 cycle이 없는지, read-only constraint와 write deliverable이 충돌하지 않는지를 확인한다. title 길이 같은 값 검증도 필요하지만, task가 정말 좋은 계획인지까지 보장하지는 않는다.
        </p>
        <p className="leading-7">
          completion command를 task packet 안에 임의의 shell 문자열로 저장하면 code execution surface가 하나 더 생긴다. 가능한 검증은 test ID와 repository script, structured assertion으로 가리키고, 새 command가 필요하면 Bash와 같은 permission·sandbox 경계를 거치게 한다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          path pattern을 실제 capability로 resolve하기
        </h3>
</div>

        <div className="not-prose my-8 min-w-0">
          <EffectiveScopeViz />
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          task의 include·exclude pattern에 team policy와 worker capability를 합쳐 effective scope를 계산하며, exclude는 include보다 우선한다. symlink와 canonical path까지 반영한 다음에 executor가 같은 scope를 강제한다.
        </p>
        <p className="leading-7">
          permission이 부족하다고 validator가 몰래 scope를 넓히지는 않는다. 작업을 더 작은 deliverable로 나누거나, 필요한 추가 권한과 그 이유를 사용자에게 보여 주고 새 decision을 받는다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          완료 검증을 isolated verifier에서 돌리는 이유
        </h3>
        <p className="leading-7">
          test와 lint, schema check는 worker가 작업한 environment와 분리한 clean checkout에서 돌려야 결과 조작과 숨은 상태 의존이 줄어든다. verifier에게는 필요한 read·execute capability만 주고 network와 secret은 기본으로 뺀다.
        </p>
        <p className="leading-7">
          criterion이 여럿이면 passed·failed·not-run을 따로 기록한다. <code>PartiallyComplete</code>는 terminal success가 아니라 남은 항목을 보여 주는 진행 상태이고, 자동으로 검증할 수 없는 조건은 owner와 review checklist가 있는 <code>ManualReview</code>로 보낸다.
        </p>
      </div>
    </section>
  );
}
