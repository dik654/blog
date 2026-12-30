import ContentBoundary from "@/components/articles/content-boundary";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { CodeModeRuntimeViz } from "../code-mode-viz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EvidenceGrid, TermLesson } from "../kimi-k3-shared";
import ReleaseGateViz from "./viz/ReleaseGateViz";
import RetrySetViz from "./viz/RetrySetViz";
import TimeoutTimelineViz from "./viz/TimeoutTimelineViz";
import { CM_CAPABILITY, CM_REPAIR } from "./viz/section-flows.shorts";

function SectionHead({ number, eyebrow, title }: { number: string; eyebrow: string; title: string }) {
  return (
    <header className="space-y-3">
      <p className="text-xs font-black tracking-[0.18em] text-primary">
        {number} · {eyebrow}
      </p>
      <h2 className="text-2xl font-black leading-tight sm:text-3xl">{title}</h2>
    </header>
  );
}

export default function CodeModeRuntimeContractsArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" className="scroll-mt-20 space-y-6">
        <SectionHead number="00" eyebrow="먼저 runtime의 일" title="Model이 만든 program의 loop는 runtime이 실행하지만 외부 세계까지 결정적으로 만들지는 못한다" />
        <CodeModeRuntimeViz />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          control flow가 되풀이해 돌 수 있다는 것과, tool response·network·time·external state가 비결정적이라는 것은 따로 보아야 한다.
        </p>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Issue <code>#101</code>부터 <code>#105</code>까지 읽고 조건에 맞는 label을 붙이는 program을 떠올려 보자. Runtime에는 <code>repo.read</code>와 <code>issue.write</code>만 연결하고 shell과 임의 network는 열지 않는다. #101·#102 쓰기는 성공했는데 #103은 timeout됐고, #104·#105는 아직 시작하지 않았다.
          </p>
          <h3>먼저 결과를 짐작해 보자</h3>
          <ol>
            <li>Loop가 deterministic하면 외부 issue API의 응답과 결과도 매번 같을까?</li>
            <li>Program이 typecheck를 통과하면 shell이나 임의 network를 불러도 안전할까?</li>
            <li>#103이 timeout됐을 때 다섯 issue를 처음부터 다시 처리해도 될까?</li>
          </ol>
          <p>
            셋 다 <strong>아니다</strong>. 외부 상태와 effect에는 따로 증거가 필요하고, type은 권한을 만들어 주지 않는다. 다시 시도하기 전에는 #101부터 #103까지의 receipt부터 맞춰 봐야 한다.
          </p>
        </div>
        <ContentBoundary article="code-mode-runtime-contracts" />
        <TermLesson
          name="Deterministic runtime control flow"
          oneLine="Loop·branch·sort·aggregation·bounded concurrency처럼 뜻이 명시된 동작을, 매 단계 model이 추론하는 대신 일반 runtime이 수행하는 특성이다."
          shape="program counter → branch → loop → bounded fan-out"
          example="같은 array의 filter·sort·reduce는 같은 runtime rule로 되풀이되지만 API 응답은 달라질 수 있다."
          boundary="Control flow가 deterministic해도 tool response·clock·network·concurrent effect까지 똑같아지지는 않는다."
        />
      </section>

      <section id="capability" className="scroll-mt-20 space-y-6">
        <SectionHead number="01" eyebrow="열쇠를 요청 단위로" title="Type은 argument shape를 제한하고 capability는 program이 실제로 할 수 있는 일을 제한한다" />
        <ShortExplainer spec={CM_CAPABILITY} />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          Typed SDK가 컴파일됐다고 해서 어떤 account·resource·operation이 runtime에 연결됐는지까지 정해지는 것은 아니다.
        </p>
        <TermLesson
          name="Code Mode capability binding"
          oneLine="범용 network·credential을 주는 대신, 이번 요청에 필요한 typed tool·resource·account scope만 program API로 연결하는 authorization 경계다."
          shape="program → capability proxy → repo.read·issue.write"
          example="Issue 분석에는 target org의 read-only binding만 주고 shell·ambient network·host filesystem은 연결하지 않는다."
          boundary="Typecheck는 side effect·credential scope·exfiltration을 막지 않으므로 proxy 쪽의 server-side authorization이 필요하다."
        />
      </section>

      <section id="result-contract" className="scroll-mt-20 space-y-6">
        <SectionHead number="02" eyebrow="밖으로 나갈 결과" title="Local 처리가 끝나도 반환 schema·크기·redaction·provenance를 다시 제한한다" />
        <ReleaseGateViz />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          원본을 sandbox에 두는 일과, 안전한 결과만 model로 내보내는 일은 서로 다른 경계다.
        </p>
        <TermLesson
          name="Code Mode result · disclosure contract"
          oneLine="Final result의 schema·row count·byte budget·redaction·error detail·source provenance를 제한하는 출력 계약이다."
          shape="local dataset → allowed fields → redact → size gate → result receipt"
          example="team,count,topIssueUrl만 최대 50 rows·32 KiB로 내보내고 source call IDs와 truncation flag를 붙인다."
          boundary="Schema-valid result라고 factual·complete·authorized한 것은 아니며, truncation이 있으면 빠진 데이터가 있다고 알려야 한다."
        />
        <ExplainedFormula
          question="결과를 model 경계 밖으로 내보낼 때 무엇을 함께 제한해야 할까?"
          idea="허용 field를 고르고 민감값을 지운 뒤, 행과 byte 두 budget을 모두 통과한 결과만 receipt와 함께 돌려준다."
          formula={String.raw`\mathrm{release}=\mathrm{schema}\land N\le N_{\max}\land B\le B_{\max}\land\mathrm{redacted}`}
          annotatedFormula={String.raw`\begin{aligned}Y_{\mathcal S}&=\underbrace{\operatorname{project}_{\mathcal S}(Y)}_{\text{허용 fields만 선택}}\\Y_{\mathrm{safe}}&=\underbrace{\operatorname{redact}(Y_{\mathcal S})}_{\text{민감값 제거}}\\r_N&=\underbrace{[N(Y_{\mathrm{safe}})\le N_{\max}]}_{\text{행 수 gate}}\\r_B&=\underbrace{[B(Y_{\mathrm{safe}})\le B_{\max}]}_{\text{byte gate}}\\\mathrm{release}&=\underbrace{r_N\land r_B\land\mathrm{receipt}(Y_{\mathrm{safe}})}_{\text{두 budget과 provenance를 함께 통과}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}Y_{\mathcal S}=\underbrace{\operatorname{project}_{\mathcal S}(Y)}_{\text{허용 fields만 선택}}\\[10pt]Y_{\mathrm{safe}}=\underbrace{\operatorname{redact}(Y_{\mathcal S})}_{\text{민감값 제거}}\\[10pt]r_N=\underbrace{[N(Y_{\mathrm{safe}})\le N_{\max}]}_{\text{행 수 gate}}\\[10pt]r_B=\underbrace{[B(Y_{\mathrm{safe}})\le B_{\max}]}_{\text{byte gate}}\\[10pt]\mathrm{release}=\underbrace{\begin{gathered}r_N\land r_B\\[3pt]\land\mathrm{receipt}(Y_{\mathrm{safe}})\end{gathered}}_{\substack{\text{두 budget과 provenance를}\\[2pt]\text{함께 통과}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{project}_{\mathcal S}(Y)`,
              annotation: [
                "허용 schema의 fields만 선택해",
                "원본 disclosure surface 축소",
              ],
            },
            {
              expression: String.raw`N\le N_{\max}\land B\le B_{\max}`,
              annotation: [
                "행 수와 byte 제한을 모두 확인해",
                "context 폭증 방지",
              ],
            },
            {
              expression: String.raw`\mathrm{receipt}(Y_{\mathrm{safe}})`,
              annotation: [
                "source와 truncation을 함께 남겨",
                "누락·재현 경계 설명",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\mathcal S`,
              name: "Allowed schema",
              description: "반환을 허용한 field의 집합이다.",
            },
            {
              symbol: "N",
              name: "Row count",
              description: "반환 결과의 row 수다.",
            },
            {
              symbol: "B",
              name: "Byte size",
              description: "직렬화한 반환 결과의 byte 크기다.",
            },
          ]}
          assumptions={[
            "Redaction rule과 source ID에 version이 매겨져 있다.",
            "Error·truncation·omission의 뜻을 consumer가 구분할 수 있다.",
          ]}
          interpretation="50-row limit만 지키면서 한 row에 거대한 blob을 넣는 우회를 막으려면 row와 byte budget을 함께 검사해야 한다."
        />
      </section>

      <section id="effects" className="scroll-mt-20 space-y-6">
        <SectionHead number="03" eyebrow="Program 실행과 transaction 분리" title="다섯 write를 한 program에 적어도 세 번째 timeout 뒤 앞선 두 effect는 이미 남을 수 있다" />
        <RetrySetViz />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          그래서 다시 시도하기 전에 receipt로 committed·failed·unknown effect를 가르고, idempotency·transaction·compensation을 누가 맡는지 정해 둔다.
        </p>
        <TermLesson
          name="Code Mode effect · atomicity boundary"
          oneLine="Program process의 성공·실패와 여러 외부 write의 commit을 따로 보고, 부분 성공·retry·idempotency·compensation·approval을 관리하는 경계다."
          shape="attempt → effect receipts {committed, unknown, not-started} → reconcile"
          example="Write 1·2가 성공한 뒤 write 3이 timeout이면 1·2는 되풀이하지 않고, 3의 receipt를 조회한 다음 resume한다."
          boundary="Try/catch와 program 재실행만으로는 exactly-once effect도 cross-service transaction도 생기지 않는다."
        />
        <ExplainedFormula
          question="Program을 다시 시도하기 전에, 어떤 external effect를 다시 실행해도 되는지 어떻게 고를까?"
          idea="전체 plan에서 committed receipt가 있는 effect를 빼고, unknown outcome은 조회·조정을 마친 뒤에야 retry set에 넣는다."
          formula={String.raw`E_{\mathrm{retry}}=E_{\mathrm{plan}}\setminus E_{\mathrm{committed}}`}
          annotatedFormula={String.raw`\begin{aligned}K&=\underbrace{\{e:\mathrm{receipt}(e)=\mathrm{committed}\}}_{\text{완료 receipt가 있는 effects}}\\U&=\underbrace{\{e:\mathrm{receipt}(e)=?\}}_{\text{먼저 조회할 unknown effects}}\\B&=\underbrace{K\cup U}_{\text{blind retry에서 막을 집합}}\\E_{\mathrm{retry}}&=\underbrace{E_{\mathrm{plan}}\setminus B}_{\text{미시작 effect만 선택}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}K=\underbrace{\begin{gathered}\{e:\mathrm{receipt}(e)\\[1pt]=\mathrm{committed}\}\end{gathered}}_{\text{완료 receipt가 있는 effects}}\\[14pt]U=\underbrace{\{e:\mathrm{receipt}(e)=?\}}_{\substack{\text{먼저 조회할}\\[2pt]\text{unknown effects}}}\\[14pt]B=\underbrace{K\cup U}_{\text{blind retry에서 막을 집합}}\\[14pt]E_{\mathrm{retry}}=\underbrace{E_{\mathrm{plan}}\setminus B}_{\substack{\text{미시작 effect만}\\[2pt]\text{선택}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\begin{gathered}\{e:\mathrm{receipt}(e)\\[1pt]=\mathrm{committed}\}\end{gathered}`,
              annotation: [
                "receipt가 완료를 증명한 effect를 모아",
                "중복 실행 금지 집합 생성",
              ],
            },
            {
              expression: String.raw`K\cup U`,
              annotation: [
                "완료와 미확정 outcome을 합쳐",
                "blind retry에서 제외",
              ],
            },
            {
              expression: String.raw`E_{\mathrm{plan}}\setminus(\cdots)`,
              annotation: [
                "전체 plan에서 제외 집합을 빼",
                "미시작 effect만 retry 후보로 선택",
              ],
            },
          ]}
          terms={[
            {
              symbol: "e",
              name: "External effect",
              description:
                "결제·write·삭제처럼 외부 service에 남는 동작 하나다.",
            },
            {
              symbol: "U",
              name: "Unknown outcomes",
              description:
                "Timeout 때문에 성공 여부를 아직 확정하지 못한 effect들이다.",
            },
            {
              symbol: String.raw`E_{\mathrm{retry}}`,
              name: "Safe retry candidates",
              description: "완료·미확정 항을 뺀 재시도 후보다.",
            },
          ]}
          assumptions={[
            "각 effect에 stable idempotency key와 조회할 수 있는 receipt가 있다.",
            "Unknown outcome을 자동으로 실패로 치지 않는다.",
          ]}
          interpretation="Write 1·2가 committed이고 3이 unknown이면 즉시 retry 후보는 4·5뿐이다. 3은 provider receipt를 먼저 조회하고, 필요하면 compensation이나 human approval로 보낸다."
        />
        <div id="paper-tanstack-code-mode" className="scroll-mt-24">
          <CitationBlock
            source="TanStack AI — Code Mode"
            citeKey={1}
            href="https://tanstack.com/ai/latest/docs/code-mode/code-mode"
          >
            <EvidenceGrid
              problem="Typed tools를 반복·분기·병렬 program으로 조합하는 interface"
              contribution="TypeScript generation과 typed tool execution integration"
              assumptions="해당 library version·adapter·sandbox와 tool configuration"
              scope="TanStack 구현의 API와 type-oriented developer surface"
              notClaim="Type이 authorization·effect atomicity·privacy를 보장한다는 뜻은 아님"
            />
          </CitationBlock>
        </div>
        <div id="paper-cloudflare-runtime" className="scroll-mt-24">
          <CitationBlock
            source="Cloudflare — Code Mode for MCP"
            citeKey={2}
            href="https://blog.cloudflare.com/code-mode-mcp/"
          >
            <EvidenceGrid
              problem="Model-generated code에 MCP capability를 runtime binding으로 연결하는 문제"
              contribution="Typed binding과 sandbox execution surface의 구현 사례"
              assumptions="Cloudflare runtime·binding·sandbox와 문서 example"
              scope="해당 구현에서 program과 capability를 연결하는 경로"
              notClaim="외부 API의 multi-write atomicity나 exactly-once를 runtime이 제공한다는 뜻은 아님"
            />
          </CitationBlock>
        </div>
      </section>

      <section id="execution-loop" className="scroll-mt-20 space-y-6">
        <SectionHead number="04" eyebrow="부를 수 있는 것, 기다리는 시간, 되돌아오는 에러" title="Sandbox는 부를 수 있는 API·실행 시간을 제한하고 에러로 program을 스스로 고치게 한다" />
        <ShortExplainer spec={CM_REPAIR} />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          capability binding은 어느 계정·자원 scope를 연결할지 정한다. 그 안에서 무엇을 부를 수 있고 얼마나 기다릴지는 allowlisted API와 execution timeout이 따로 제한하고, 실행이 실패하면 그 결과를 model에 돌려줘야 program을 고칠 수 있다.
        </p>
        <TermLesson
          name="Sandbox allowlisted API surface"
          oneLine="Program이 부를 수 있는 함수·모듈·endpoint를 미리 정한 목록으로만 열어, 목록 밖의 이름은 program 이름공간에 아예 없는 것처럼 만드는 노출 방법이다."
          shape="전체 host API 수백 개 → allowlist 통과 → program 이름공간에 노출된 API만"
          example="listIssues·getIssue 등 12개 함수만 노출하면 fs.unlink·net.connect를 비롯한 나머지 수백 개 API는 이름부터 program에 보이지 않는다."
          boundary="Blocklist는 위험한 API가 새로 생길 때마다 고쳐야 한다. allowlist라고 해서 capability binding의 계정·자원 scope 검사를 대신하지는 않는다."
        />
        <TimeoutTimelineViz />
        <TermLesson
          name="Sandbox execution timeout budget"
          oneLine="Program 실행에 최대 시간을 두고, 넘기면 sandbox process를 강제로 끝낸 뒤 model에는 timeout error만 돌려주는 실행 한도다."
          shape="program 실행 시작 → deadline 도달 → process 강제 종료 → timeout error 반환"
          example="Timeout을 5초로 두면 무한 loop나 느린 외부 호출이 그 이상 CPU를 붙잡지 못한다. 다만 이미 실행된 write가 committed인지는 timeout 응답만으로 알 수 없다."
          boundary="Timeout 응답은 process tree가 끝났다거나 외부 effect가 없었다는 증거가 아니며, cgroup의 CPU·memory 총량 제한과는 다른 축이다."
        />
        <TermLesson
          name="Code execution feedback loop"
          oneLine="Program 실행이 남긴 stdout·stderr·exception message를 다음 model 호출의 input에 그대로 붙여, model이 실패 원인을 보고 program을 다시 짜게 하는 되먹임 경로다."
          shape="program 실행 → stderr·exception 수집 → 다음 model 호출 input에 첨부"
          example="`TypeError: cannot read property 'id' of undefined`라는 stderr 한 줄을 다음 prompt에 그대로 붙이면, model은 어느 변수가 비었는지 짐작할 근거를 얻는다."
          boundary="Feedback을 붙인다고 model이 원인을 정확히 찾는다는 보장은 없으며, 민감한 stack trace는 result contract의 redaction을 거쳐야 한다."
        />
        <TermLesson
          name="LLM program repair"
          oneLine="Code execution feedback으로 받은 error message를 근거 삼아, model이 사람 손을 빌리지 않고 program을 고쳐 다시 실행하는 방식이다."
          shape="에러 program → feedback → model이 수정한 program → 재실행"
          example="재시도 예산을 3회로 두었다면, 세 번째 수정 뒤에도 같은 error가 나올 때 loop를 멈추고 human escalation으로 넘겨야 한다."
          boundary="고치기를 되풀이한다고 늘 수렴하지는 않으며, 예산 없이 반복하면 시도마다 tool round-trip과 token 비용이 다시 붙는다."
        />
        <AlgorithmBlock
          title="Code execution feedback → program repair loop"
          input={["초기 program", "allowlisted API·capability binding·timeout이 걸린 sandbox", "재시도 예산 N"]}
          steps={[
            { code: "result = sandbox.run(program)", note: "Allowlisted API와 execution timeout 안에서 program을 한 번 실행한다." },
            { code: "if result.error: feedback = result.stderr", note: "실패하면 stdout 대신 stderr·exception message를 다음 입력으로 준비한다." },
            { code: "program = model.repair(program, feedback)", note: "Model이 feedback을 보고 program을 스스로 고친다." },
            { code: "attempt += 1", note: "재시도 횟수를 예산 N과 비교할 수 있게 적어 둔다." },
          ]}
          output="성공한 실행 결과 또는 재시도 예산 소진 뒤 human escalation"
          repeatUntil="result.error가 없거나 attempt가 예산 N에 도달할 때까지"
        />
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="Code Mode runtime 계약"
          description="Control flow, authority, disclosure, effect, execution loop를 각각 다른 gate로 통과시킨다."
          steps={[
            { label: "Runtime", detail: "명시적 loop·branch를 실행한다." },
            { label: "Capability", detail: "허용한 tool·resource만 연결한다." },
            { label: "Result", detail: "Schema·크기·redaction을 제한한다." },
            {
              label: "Effect",
              detail: "Receipt로 partial commit을 조정한다.",
            },
            {
              label: "Execution loop",
              detail: "API·시간을 제한하고 error로 program을 고친다.",
            },
          ]}
        />
      </section>
    </article>
  );
}
