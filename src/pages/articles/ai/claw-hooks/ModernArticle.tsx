import ShortExplainer from "@/components/viz/ShortExplainer";
import { CH_GATE, CH_PROTOCOL } from "./viz/hookSections.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { HookLifecycleViz, HookProtocolViz } from "./viz/ModernHooksViz";
import ResultCompositionViz from "./viz/ResultCompositionViz";
import CancellationTreeViz from "./viz/CancellationTreeViz";

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="text-lg leading-8 text-foreground/90">{children}</p>;
}

export default function ModernHooksArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Claw Code를 실행 경계부터</p>
          <h2 className="text-3xl font-bold tracking-tight">Hook은 알림 callback이 아니라 tool 실행에 끼어드는 subprocess다</h2>
        </header>
        <HookLifecycleViz />
        <Lead>
          Hook은 정해진 event가 생겼을 때 외부 command를 실행하는 확장 지점이다. Claw의 pinned 구현에서는 <strong>PreToolUse</strong>, <strong>PostToolUse</strong>, <strong>PostToolUseFailure</strong> 세 event만 확인된다. 특히 pre-hook은 이유를 덧붙이는 데 그치지 않고 tool 입력을 바꾸거나 allow·ask·deny 결정을 반환할 수 있다. 그래서 단순한 로깅 기능으로 보면 권한 경계를 놓친다.
        </Lead>
        <p>
          예시는 로그인 401을 고치는 작업 하나다. Agent가 <code>Bash</code> tool로 <code>git push origin main</code>을 요청했고 기본 permission 결과는 Ask라고 하자. 첫 hook은 변경 티켓이 있는지 확인해 Ask와 이유를 돌려주고, 두 번째 hook은 main branch 직접 push를 막아 Deny를 돌려준다. 이때 subprocess에는 무엇이 전달되고 어느 결과가 최종 판정이 되며, 취소한 뒤에는 무엇을 더 검증해야 할까?
        </p>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>답을 읽기 전에 세 가지를 맞혀 보자.</p>
          <ol>
            <li>첫 hook이 Ask를 반환하면 바로 사용자에게 물을까, 아니면 두 번째 matching hook도 실행할까?</li>
            <li>두 번째 hook이 Deny를 반환하면 Bash executor와 뒤의 hook, PostToolUse event까지 실행될까?</li>
            <li>Hook이 <code>updatedInput</code>으로 command를 바꾸면 원래 command에 내린 permission 결정을 그대로 다시 써도 될까?</li>
          </ol>
        </div>
        <ContentBoundary article="claw-hooks" />
      </section>

      <section id="event-protocol" className="space-y-6">
        <header><span id="pre-post" className="absolute scroll-mt-20" aria-hidden="true" /><span id="shell-execution" className="absolute scroll-mt-20" aria-hidden="true" /><p className="text-sm font-semibold text-primary">01 · Event와 protocol</p><h2 className="mt-2 text-2xl font-bold">Matcher를 통과한 command가 JSON을 받아 차례로 돈다</h2></header>
        <ShortExplainer spec={CH_PROTOCOL} />
        <p>
          각 hook command에는 선택적인 matcher가 있고, 현재 tool name과 맞는 command만 실행된다. Matching command는 병렬이 아니라 등록 순서대로 돌기 때문에 앞 hook의 지연이 뒤 hook과 tool 실행을 그대로 늦춘다. 
        </p>
        <p>
          Unix 계열에서 pinned runner가 command 문자열을 넘기는 곳은 <code>sh -lc</code>인데, executable과 argv를 나눈 호출이 아니어서 quote, expansion, redirection 같은 shell 의미가 끼어든다.
        </p>
        <p>
          표준 입력에는 event·tool name·input·오류 여부를 담은 JSON payload가 들어간다. 부모 environment를 그대로 물려받고 <code>HOOK_EVENT</code>, <code>HOOK_TOOL_NAME</code>, <code>HOOK_TOOL_INPUT</code> 같은 변수를 더한다. 
        </p>
        <p>
          최소 secret allowlist나 격리된 sandbox가 확인됐다는 뜻은 아니다. Hook command를 신뢰 경계 밖에서 가져온다면 inherited credential과 작업 디렉터리부터 따로 제한해야 한다.
        </p>
        <HookProtocolViz />
        <ExplainedFormula
          question="Matching hook 세 개를 순차 실행하면 tool이 시작되기 전 최소 지연은 얼마일까?"
          idea={<>순차 실행에서는 각 hook의 시간이 겹치지 않으므로 더한다. 40 ms, 70 ms, 25 ms가 걸렸다면 hook 자체 지연만 135 ms이고, process spawn과 scheduler 지연은 여기에 더해진다.</>}
          formula={String.raw`\begin{aligned}T_{pre}&=\sum_{i=1}^{m}t_i\\&=40+70+25=135\ \mathrm{ms}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{T_{pre}}_{\text{tool 시작 전 지연}}&=\underbrace{\sum_{i=1}^{m}t_i}_{\text{matching hook 시간 합}}\\&=\underbrace{40}_{\text{hook 1}}+\underbrace{70}_{\text{hook 2}}+\underbrace{25}_{\text{hook 3}}=\underbrace{135\ \mathrm{ms}}_{\text{spawn 제외 최소}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{T_{pre}}_{\text{tool 시작 전 지연}}\\[8pt]=\underbrace{\sum_{i=1}^{m}t_i}_{\text{matching hook 시간 합}}\\[9pt]=\underbrace{40}_{\text{hook 1}}+\underbrace{70}_{\text{hook 2}}+\underbrace{25}_{\text{hook 3}}\\[8pt]=\underbrace{135\ \mathrm{ms}}_{\text{spawn 제외 최소}}\end{gathered}`}
          operations={[
            { expression: String.raw`\sum_{i=1}^{m}t_i`, annotation: ["matching hook m개가 등록 순서대로", "하나씩 돌아 시간이 겹치지 않으므로", "각 hook 시간을 그대로 더한다"] },
            { expression: String.raw`40+70+25=135\ \mathrm{ms}`, annotation: ["세 hook이 40·70·25 ms면 hook 자체만", "135 ms이고, process spawn과", "scheduler 지연은 그 위에 더해진다"] },
          ]}
          terms={[
            { symbol: "m", name: "Matching hook 수", description: "현재 event와 tool matcher를 통과해 실제로 실행되는 command 개수다." },
            { symbol: "t_i", name: "개별 hook 시간", description: "i번째 subprocess가 시작해 결과를 반환할 때까지 걸린 시간이다." },
            { symbol: "T_{pre}", name: "Pre-hook 지연", description: "Tool executor에 도달하기 전에 hook 순서 때문에 추가되는 시간이다." },
          ]}
          assumptions={["Hook이 실제 pinned 경로처럼 순차 실행된다.", "첫 Deny·Failed·Cancelled가 나오지 않아 m개가 모두 실행된다.", "Process spawn·queueing·후속 permission 평가 시간은 합계 밖에 둔다."]}
          interpretation="Hook을 하나 더 붙일 때마다 worst-case latency budget도 늘어난다. 안전 검사를 빼라는 말이 아니라 각 hook에 관찰 가능한 deadline과 실패 정책을 정해야 한다는 뜻이다."
        />
        <div id="paper-claw-hooks-source">
          <CitationBlock type="code" source="Claw Code · pinned runtime hooks.rs" citeKey={1} href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/hooks.rs">
            <p><strong>문제:</strong> Tool 전후의 외부 command를 어떤 event·입출력·종료 규칙으로 실행하는지 확인해야 한다.</p>
            <p><strong>기여:</strong> 세 HookEvent, matcher, 순차 runner, shell 호출, JSON stdin·environment, stdout parser와 exit status를 고정한 구현을 제공한다.</p>
            <p><strong>전제와 근거 범위:</strong> commit b71afdd…의 독립 공개 재구현 artifact에 한정한다. Production isolation·timeout·descendant cleanup·모든 caller의 revalidation을 증명하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="result-composition" className="space-y-6">
        <header><span id="permission-override" className="absolute scroll-mt-20" aria-hidden="true" /><p className="text-sm font-semibold text-primary">02 · 결과 합성</p><h2 className="mt-2 text-2xl font-bold">“가장 엄격한 판정이 이긴다”가 아니라 덮어쓰기와 조기 중단</h2></header>
        <ResultCompositionViz />
        <p>
          Exit 0의 stdout이 비어 있으면 기본 결과로 계속 진행한다. JSON object라면 <code>decision: "block"</code>, <code>continue: false</code>, <code>permissionDecision</code>, <code>permissionDecisionReason</code>, <code>updatedInput</code> 등을 읽는다. 
        </p>
        <p>
          일반 text는 message로 보존하고, JSON처럼 보이지만 parsing에 실패한 출력은 diagnostic으로 다룬다. “형식이 틀리면 자동 deny”라는 fail-closed 규칙은 이 source에서 확인되지 않는다.
        </p>
        <p>
          여러 결과를 합칠 때 message와 diagnostic은 모으지만 permission override·이유·updated input은 뒤의 값이 앞의 값을 덮는다. 다만 어느 hook이 Deny·Failed·Cancelled를 반환하면 즉시 멈추므로 그 뒤 hook은 돌지 않는다. 그래서 <strong>Deny &gt; Ask &gt; Allow</strong>라는 격자 병합도 아니고, 모든 hook을 실행한 뒤 가장 제한적인 값을 고르는 방식도 아니다.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border"><table className="min-w-[720px] w-full text-sm"><thead className="bg-muted/50 text-left"><tr><th className="p-3">순서</th><th className="p-3">반환</th><th className="p-3">실제 합성</th><th className="p-3">로그인 예시 결과</th></tr></thead><tbody className="divide-y divide-border text-muted-foreground"><tr><td className="p-3">1</td><td className="p-3">Ask + 티켓 필요</td><td className="p-3">override·reason 저장</td><td className="p-3">아직 다음 hook 실행</td></tr><tr><td className="p-3">2</td><td className="p-3">Deny + main push 금지</td><td className="p-3">값을 갱신하고 즉시 중단</td><td className="p-3">Bash executor 호출 안 함</td></tr><tr><td className="p-3">3</td><td className="p-3">Allow 예정</td><td className="p-3">도달하지 않음</td><td className="p-3">판정에 영향 없음</td></tr></tbody></table></div>
        <p>
          
        </p>
        <p>
          <code>updatedInput</code>은 tool argument를 바꿀 수 있으니 원래 입력에 내린 permission 결정을 그대로 다시 써서는 안 된다. 새 command·path·URL을 canonicalize하고 tool schema와 permission policy를 다시 적용한 뒤 executor로 넘기는 hardening이 필요하다. Pinned hook parser가 값을 만들었다는 사실만으로 모든 caller가 이 재검사를 한다고 넓혀 읽으면 안 된다.
        </p>
      </section>

      <section id="cancellation" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">03 · 취소와 격리</p><h2 className="mt-2 text-2xl font-bold">Child를 kill하고 wait해도 process tree와 외부 effect가 사라졌다고 할 수 없다</h2></header>
        <CancellationTreeViz />
        <p>
          Runner는 abort signal을 주기적으로 확인하고 취소되면 direct child에 kill을 요청한 뒤 wait한다. zombie child를 줄이는 중요한 절차지만, shell이 이미 만든 descendant가 같은 process group으로 묶였는지, file·network effect가 완료됐는지, stdout 일부가 남았는지는 별개의 문제다. 
        </p>
        <p>
          특히 <code>sh -lc</code> 안에서 background process를 시작하면 direct child 종료가 곧 전체 job 종료는 아닐 수 있다.
        </p>
        <ul className="space-y-3 text-sm leading-6">
          <li><strong>Deadline:</strong> Hook마다 최대 실행 시간과 timeout outcome을 정하고, 끝없이 쌓일 수 있는 stdout·stderr도 함께 제한한다.</li>
          <li><strong>Process identity:</strong> Unix process group 또는 platform별 job object로 descendant 범위를 묶고 TERM→KILL→wait 결과를 receipt로 남긴다.</li>
          <li><strong>Environment:</strong> 필요한 변수만 허용하고 credential·socket·workspace mount를 최소화한다.</li>
          <li><strong>Effect reconciliation:</strong> 취소 시점에 외부 변경이 있었는지 조회하고 retry가 같은 effect를 반복하지 않도록 operation identity를 쓴다.</li>
        </ul>
        <div id="paper-openai-guardrails">
          <CitationBlock source="OpenAI Agents · Guardrails and approvals" citeKey={2} href="https://developers.openai.com/api/docs/guides/agents/guardrails-approvals">
            <p><strong>문제:</strong> Model이 제안한 tool call의 입력·출력과 side effect를 runtime에서 통제해야 한다.</p>
            <p><strong>기여:</strong> Tool guardrail과 실행 전 human approval을 model 응답과 분리된 host control로 설명한다.</p>
            <p><strong>전제와 근거 범위:</strong> 일반적인 control boundary의 근거다. Claw hook이 OpenAI Agents SDK와 같다거나 pinned 구현의 isolation을 인증한다는 주장은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release-gate" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">04 · 역검사와 배포</p><h2 className="mt-2 text-2xl font-bold">정상 출력보다 충돌·형식 오류·취소를 먼저 고정한다</h2></header>
        <ShortExplainer spec={CH_GATE} />
        <p>
          이 글만으로 기초 여섯 문제를 풀 수 있어야 한다. 세 event와 실행 순서, matcher, JSON stdin과 environment, exit 0·2·기타 결과, 순차
          지연 135 ms, Ask→Deny→미실행 예시를 각각 설명할 수 있으면 된다. 설계 쪽의 심화 네 문제는 updatedInput 재승인, malformed JSON 정책,
          descendant cancellation, base/candidate release gate다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">Release gate:</strong> 같은 hook 목록·tool input·environment와 full commit SHA에서 base/candidate를 실행한다. No match, plain text, valid JSON, malformed JSON, exit 2, later override, updatedInput, timeout·cancel, descendant linger를 주입하고 executor 호출 수 0/1, 최종 decision·reason·input, process cleanup, stdout/stderr digest를 비교한다. Unauthorized executor call이 하나라도 있거나 terminal receipt가 모호하면 배포하지 않는다.
        </aside>
      </section>
    </article>
  );
}
