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
        <SectionHead number="00" eyebrow="실행 환경의 역할" title="같은 코드를 돌려도 결과는 달라질 수 있다" />
        <CodeModeRuntimeViz />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          모델이 작성한 반복문은 실행 환경이 돌린다. 매번 같은 순서로 요청해도 응답이 돌아오는 시각과 외부 서비스에 기록된 내용은 달라질 수 있다.
        </p>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            프로그램이 이슈 <code>#101</code>부터 <code>#105</code>까지 읽고 조건에 맞는 라벨을 붙인다. 실행 환경에는 <code>repo.read</code>와 <code>issue.write</code>만 허용한다. 셸을 실행하거나 임의의 주소에 접속할 수 없다. #101과 #102는 라벨을 붙였다는 응답을 받았다. #103은 응답을 기다리다 시간이 지났고 #104와 #105는 아직 시작하지 않았다.
          </p>
          <h3>먼저 결과를 짐작해 보자</h3>
          <ol>
            <li>반복문이 같은 순서로 실행되면 이슈 API의 응답도 늘 같을까?</li>
            <li>타입 검사를 통과하면 셸 실행이나 외부 접속 권한도 생길까?</li>
            <li>#103의 응답이 늦으면 다섯 이슈를 처음부터 다시 처리해도 될까?</li>
          </ol>
          <p>
            셋 다 <strong>아니다</strong>. 타입 검사는 호출에 필요한 권한을 부여하지 않는다. #103에는 이미 라벨이 붙고 응답만 늦었을 수도 있다. 재시도하기 전에 #101부터 #103까지의 처리 기록을 실제 상태와 대조한다.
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
        <SectionHead number="01" eyebrow="입력 형식과 권한" title="타입이 맞아도 권한은 따로 확인한다" />
        <ShortExplainer spec={CM_CAPABILITY} />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          타입 검사는 함수에 넘기는 인자의 형식을 확인한다. 타입을 명시한 SDK로 코드를 컴파일해도 권한이 생기지는 않는다. 어느 계정에 어떤 자원을 쓰게 할지, 무슨 작업을 허용할지는 따로 정한다.
        </p>
        <TermLesson
          name="코드 모드의 요청별 권한 설정"
          oneLine="실행 환경은 이번 요청에 필요한 도구만 프로그램의 API에 연결한다. 도구마다 인자의 타입과 사용할 계정, 자원의 범위를 정한다. 프로그램에 임의의 주소로 접속할 권한이나 범용 인증 정보를 주지 않는다."
          shape="프로그램 → 권한을 확인하는 프록시 → repo.read·issue.write"
          example="이슈 분석만 맡길 때는 해당 조직의 자료를 읽을 권한만 준다. 프로그램은 셸이나 호스트의 파일 시스템을 쓸 수 없고 임의의 주소에도 접속할 수 없다."
          boundary="타입 검사만으로는 외부에 어떤 변경이 남는지, 인증 정보를 어디에 쓰는지, 어떤 자료를 내보내는지 통제할 수 없다. 그래서 서버의 프록시가 호출 권한을 확인한다."
        />
      </section>

      <section id="result-contract" className="scroll-mt-20 space-y-6">
        <SectionHead number="02" eyebrow="결과 공개 기준" title="모델에 보낼 항목과 크기를 제한한다" />
        <ReleaseGateViz />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          원본은 격리된 실행 환경인 샌드박스에 둔다. 처리가 끝나면 결과 중 어떤 내용을 모델에 보내도 될지 따로 확인한다.
        </p>
        <TermLesson
          name="코드 모드의 결과 반환 규칙"
          oneLine="결과에 담을 항목과 형식을 정하고 행 수와 바이트 수에 상한을 둔다. 어떤 값을 가리고 오류를 얼마나 자세히 알릴지, 출처를 어떻게 표시할지도 정한다."
          shape="원본 → 허용한 항목 선택 → 민감한 값 제거 → 크기 확인 → 반환 기록 첨부"
          example="표에는 team, count, topIssueUrl만 담는다. 표는 최대 50행이고 크기는 32 KiB 이하다. 반환 기록에는 원본을 가져온 호출의 ID를 적고, 결과의 일부를 잘라 냈는지 표시한다."
          boundary="형식이 맞아도 내용이 정확한지, 빠진 자료가 없는지, 공개할 권한이 있는지는 따로 확인해야 한다. 결과를 잘라 냈다면 자료 일부가 빠졌다고 알린다."
        />
        <ExplainedFormula
          question="모델에 보낼 결과는 어떤 조건을 모두 충족해야 할까?"
          idea="허용한 항목만 남기고 민감한 값을 지운다. 행 수와 바이트 수가 모두 한도 안에 들면 결과에 반환 기록을 붙여 보낸다."
          formula={String.raw`\mathrm{release}=\mathrm{schema}\land N\le N_{\max}\land B\le B_{\max}\land\mathrm{redacted}`}
          annotatedFormula={String.raw`\begin{aligned}Y_{\mathcal S}&=\underbrace{\operatorname{project}_{\mathcal S}(Y)}_{\text{허용 fields만 선택}}\\Y_{\mathrm{safe}}&=\underbrace{\operatorname{redact}(Y_{\mathcal S})}_{\text{민감값 제거}}\\r_N&=\underbrace{[N(Y_{\mathrm{safe}})\le N_{\max}]}_{\text{행 수 gate}}\\r_B&=\underbrace{[B(Y_{\mathrm{safe}})\le B_{\max}]}_{\text{byte gate}}\\\mathrm{release}&=\underbrace{r_N\land r_B\land\mathrm{receipt}(Y_{\mathrm{safe}})}_{\text{두 budget과 provenance를 함께 통과}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}Y_{\mathcal S}=\underbrace{\operatorname{project}_{\mathcal S}(Y)}_{\text{허용 fields만 선택}}\\[10pt]Y_{\mathrm{safe}}=\underbrace{\operatorname{redact}(Y_{\mathcal S})}_{\text{민감값 제거}}\\[10pt]r_N=\underbrace{[N(Y_{\mathrm{safe}})\le N_{\max}]}_{\text{행 수 gate}}\\[10pt]r_B=\underbrace{[B(Y_{\mathrm{safe}})\le B_{\max}]}_{\text{byte gate}}\\[10pt]\mathrm{release}=\underbrace{\begin{gathered}r_N\land r_B\\[3pt]\land\mathrm{receipt}(Y_{\mathrm{safe}})\end{gathered}}_{\substack{\text{두 budget과 provenance를}\\[2pt]\text{함께 통과}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\operatorname{project}_{\mathcal S}(Y)`,
              annotation: [
                "허용한 항목만 골라",
                "원본의 공개 범위를 좁힌다.",
              ],
            },
            {
              expression: String.raw`N\le N_{\max}\land B\le B_{\max}`,
              annotation: [
                "행 수와 바이트 수를 확인해",
                "모델이 받을 입력의 크기를 제한한다.",
              ],
            },
            {
              expression: String.raw`\mathrm{receipt}(Y_{\mathrm{safe}})`,
              annotation: [
                "자료의 출처와 생략 여부를 남겨",
                "결과를 재현할 때의 한계를 알린다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\mathcal S`,
              name: "허용 항목",
              description: "결과에 담아도 되는 항목의 집합이다.",
            },
            {
              symbol: "N",
              name: "행 수",
              description: "모델에 보내는 표의 행 수다.",
            },
            {
              symbol: "B",
              name: "바이트 수",
              description: "결과를 직렬화한 뒤 바이트 단위로 잰 크기다.",
            },
          ]}
          assumptions={[
            "민감한 값을 가리는 규칙과 출처 ID마다 버전이 있다.",
            "결과를 받는 쪽에서 오류가 났는지, 한도에 맞춰 자료를 잘라 냈는지, 자료가 누락됐는지 구별할 수 있다.",
          ]}
          interpretation="표가 50행 이하여도 한 행의 값이 크면 전체 크기가 한도를 넘을 수 있다. 그래서 행 수와 바이트 수를 함께 확인한다."
        />
      </section>

      <section id="effects" className="scroll-mt-20 space-y-6">
        <SectionHead number="03" eyebrow="외부 서비스에 남은 변경" title="세 번째 응답이 늦으면 처리 기록부터 본다" />
        <RetrySetViz />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          한 프로그램으로 이슈 다섯 건에 라벨을 붙인다. 세 번째 응답이 늦어도 앞선 두 건에는 이미 라벨이 붙었을 수 있다. 다시 시도하기 전에 처리 기록을 보고 완료, 실패, 미확정을 구분한다. 일부만 성공했다면 무엇을 다시 시도하고 언제 승인을 받을지 정한다.
        </p>
        <TermLesson
          name="외부 작업의 원자성"
          oneLine="작업을 전부 반영하거나 하나도 반영하지 않는 성질을 원자성이라 한다. 프로그램의 실행 결과와 외부 서비스의 처리 결과는 따로 확인한다. 여러 작업을 한 단위로 묶는 일(트랜잭션)과 이미 반영한 변경을 되돌리는 일(보상)은 누가 맡을지 정해 둔다. 재시도해도 한 번 처리했을 때와 결과가 같도록 보장하는 일(멱등성)도 마찬가지다."
          shape="요청 → 처리 기록 {committed, unknown, not-started} → 실제 상태와 대조"
          example="1번과 2번 요청은 성공했지만 3번은 응답이 늦었다. 1번과 2번은 반복하지 않는다. 3번의 처리 기록을 확인한 다음 작업을 이어 간다."
          boundary="try/catch로 예외를 처리하고 프로그램을 다시 실행해도 각 작업이 정확히 한 번만 반영된다고 보장할 수 없다. 여러 서비스의 작업이 한 트랜잭션으로 묶이지도 않는다."
        />
        <ExplainedFormula
          question="처음 계획한 작업 중 무엇을 바로 재시도해도 될까?"
          idea="전체 계획에서 완료 기록이 있는 작업을 뺀다. 결과를 모르는 작업도 일단 뺀다. 결과가 불분명한 건은 처리 기록과 실제 상태를 대조한 뒤에만 재시도 여부를 판단한다."
          formula={String.raw`E_{\mathrm{retry}}=E_{\mathrm{plan}}\setminus E_{\mathrm{committed}}`}
          annotatedFormula={String.raw`\begin{aligned}K&=\underbrace{\{e:\mathrm{receipt}(e)=\mathrm{committed}\}}_{\text{완료 receipt가 있는 effects}}\\U&=\underbrace{\{e:\mathrm{receipt}(e)=?\}}_{\text{먼저 조회할 unknown effects}}\\B&=\underbrace{K\cup U}_{\text{blind retry에서 막을 집합}}\\E_{\mathrm{retry}}&=\underbrace{E_{\mathrm{plan}}\setminus B}_{\text{미시작 effect만 선택}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}K=\underbrace{\begin{gathered}\{e:\mathrm{receipt}(e)\\[1pt]=\mathrm{committed}\}\end{gathered}}_{\text{완료 receipt가 있는 effects}}\\[14pt]U=\underbrace{\{e:\mathrm{receipt}(e)=?\}}_{\substack{\text{먼저 조회할}\\[2pt]\text{unknown effects}}}\\[14pt]B=\underbrace{K\cup U}_{\text{blind retry에서 막을 집합}}\\[14pt]E_{\mathrm{retry}}=\underbrace{E_{\mathrm{plan}}\setminus B}_{\substack{\text{미시작 effect만}\\[2pt]\text{선택}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\begin{gathered}\{e:\mathrm{receipt}(e)\\[1pt]=\mathrm{committed}\}\end{gathered}`,
              annotation: [
                "기록으로 완료를 확인한 작업을 모아",
                "중복 실행을 막는다.",
              ],
            },
            {
              expression: String.raw`K\cup U`,
              annotation: [
                "완료한 작업과 결과를 모르는 작업을",
                "모아 바로 재시도할 대상에서 뺀다.",
              ],
            },
            {
              expression: String.raw`E_{\mathrm{plan}}\setminus(\cdots)`,
              annotation: [
                "계획한 작업에서 두 집합을 빼면",
                "시작하지 않은 작업만 남는다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: "e",
              name: "외부 작업",
              description:
                "결제나 쓰기, 삭제처럼 외부 서비스에 변경을 남기는 작업 하나다.",
            },
            {
              symbol: "U",
              name: "결과를 모르는 작업",
              description:
                "제때 응답이 오지 않아 성공 여부를 아직 모르는 작업의 집합이다.",
            },
            {
              symbol: String.raw`E_{\mathrm{retry}}`,
              name: "바로 재시도할 후보",
              description: "완료한 작업과 결과를 모르는 작업을 뺀 집합이다.",
            },
          ]}
          assumptions={[
            "같은 작업을 다시 요청할 때도 멱등성 키는 바뀌지 않는다. 각 작업의 처리 기록을 조회할 수 있다.",
            "결과를 모르는 작업을 곧바로 실패로 간주하지 않는다.",
          ]}
          interpretation="1번과 2번은 완료했고 3번의 결과는 모른다. 바로 재시도할 후보는 4번과 5번뿐이다. 3번은 서비스 제공자의 처리 기록부터 확인한다. 필요하면 이미 반영한 변경을 되돌리거나 사람에게 승인을 요청한다."
        />
        <div id="paper-tanstack-code-mode" className="scroll-mt-24">
          <CitationBlock
            source="TanStack AI — Code Mode"
            citeKey={1}
            href="https://tanstack.com/ai/latest/docs/code-mode/code-mode"
          >
            <EvidenceGrid
              problem="타입을 명시한 도구를 프로그램에서 어떻게 조합할까? 반복 호출과 조건 분기, 병렬 실행을 다룬다."
              contribution="TypeScript 코드를 생성해 타입을 명시한 도구를 실행하는 방법을 보여 준다."
              assumptions="문서에서 다룬 라이브러리 버전과 어댑터, 샌드박스, 도구 설정을 전제로 한다."
              scope="TanStack이 개발자에게 제공하는 API와 그 안에서 타입을 쓰는 방식을 설명한다."
              notClaim="타입만으로 호출 권한 검사, 외부 작업의 원자성, 개인정보 보호를 보장할 수는 없다."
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
              problem="모델이 작성한 코드를 실행할 때 MCP 기능을 어떻게 연결할까?"
              contribution="타입을 지정해 기능을 연결하고 샌드박스에서 코드를 실행하는 구현 사례를 보여 준다."
              assumptions="문서의 예시에서 쓰는 Cloudflare 실행 환경과 기능 연결 방식, 샌드박스를 전제로 한다."
              scope="이 구현에서 프로그램이 허용된 기능을 호출하는 경로를 설명한다."
              notClaim="이 사례만으로는 외부 API의 여러 쓰기가 한 단위로 처리되거나 각 쓰기가 정확히 한 번만 반영된다고 볼 수 없다."
            />
          </CitationBlock>
        </div>
      </section>

      <section id="execution-loop" className="scroll-mt-20 space-y-6">
        <SectionHead number="04" eyebrow="실행 시간과 재시도 횟수" title="오류를 보고 코드를 고칠 때도 한도를 둔다" />
        <ShortExplainer spec={CM_REPAIR} />
        <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          이번 요청에 쓸 계정과 자원을 정해도 두 가지가 남는다. 샌드박스는 목록에 있는 API만 허용하고 프로그램의 실행 시간도 제한한다. 실행에 실패하면 모델이 코드를 고치도록 오류 내용을 돌려준다.
        </p>
        <TermLesson
          name="샌드박스에서 허용한 API 목록"
          oneLine="프로그램에 허용할 함수와 모듈, 접속 지점을 미리 정한다. 목록에 없는 이름은 프로그램에서 보이지 않는다."
          shape="호스트의 API 수백 개 → 허용 목록과 대조 → 목록에 있는 API만 공개"
          example="프로그램에 listIssues와 getIssue 등 함수 12개만 보여 준다. 그러면 fs.unlink와 net.connect를 비롯한 나머지 수백 개 API는 이름도 보이지 않는다."
          boundary="차단 목록은 위험한 API가 새로 생길 때마다 갱신해야 한다. 허용 목록을 쓰더라도 이번 요청에서 사용할 계정과 자원은 따로 확인해야 한다."
        />
        <TimeoutTimelineViz />
        <TermLesson
          name="샌드박스의 실행 시간 제한"
          oneLine="실행 시간이 한도에 이르면 샌드박스가 해당 프로세스를 강제로 종료한다. 모델에는 시간 초과 오류만 돌려준다."
          shape="프로그램 시작 → 제한 시간 도달 → 프로세스 강제 종료 → 시간 초과 오류 반환"
          example="실행 시간을 5초로 제한한다고 하자. 무한 반복이나 느린 외부 호출이 그보다 오래 CPU를 점유하지 못하도록 프로세스를 종료한다. 다만 시간 초과 응답만으로는 외부 서비스가 쓰기 요청을 반영했는지 알 수 없다."
          boundary="시간 초과 응답이 와도 하위 프로세스까지 모두 끝났는지, 외부에 변경이 남았는지는 알 수 없다. 실행 시간과 cgroup으로 제한하는 CPU·메모리 총사용량은 별개다."
        />
        <TermLesson
          name="실행 결과를 모델에 돌려주는 과정"
          oneLine="프로그램은 표준 출력(stdout), 표준 오류(stderr), 예외 메시지를 남긴다. 다음에 모델을 호출할 때 이 내용을 입력에 붙인다. 모델은 이를 보고 실패 원인을 짐작해 코드를 다시 짠다."
          shape="프로그램 실행 → 표준 오류와 예외 메시지 수집 → 다음 모델 입력에 첨부"
          example="표준 오류에 `TypeError: cannot read property 'id' of undefined`라는 한 줄이 남았다. 다음 프롬프트에 이 줄을 그대로 붙이면 모델이 어느 변수에 값이 없는지 짐작할 단서를 얻는다."
          boundary="실행 결과를 받아도 모델이 원인을 정확히 찾는다는 보장은 없다. 오류가 난 지점까지의 호출 기록에 민감한 값이 있으면 결과 반환 규칙에 따라 가려야 한다."
        />
        <TermLesson
          name="언어 모델의 프로그램 수정"
          oneLine="모델이 오류 메시지를 보고 사람의 도움 없이 프로그램을 고쳐 다시 실행한다."
          shape="프로그램 오류 → 오류 메시지 전달 → 모델이 코드 수정 → 재실행"
          example="재시도를 3회로 제한했다고 하자. 세 번째 수정 뒤에도 같은 오류가 나면 반복을 멈춘다. 그다음에는 사람이 검토한다."
          boundary="여러 번 고쳐도 오류가 사라진다는 보장은 없다. 횟수를 제한하지 않으면 시도할 때마다 도구를 호출해 응답을 기다리고 토큰 비용도 다시 든다."
        />
        <AlgorithmBlock
          title="오류 메시지를 보고 프로그램을 고쳐 다시 실행하는 과정"
          input={["처음 작성한 프로그램", "허용한 API와 권한 범위, 실행 시간 제한을 설정한 샌드박스", "재시도 한도 N"]}
          steps={[
            { code: "result = sandbox.run(program)", note: "허용한 API만 써서 제한 시간 안에 프로그램을 한 번 실행한다." },
            { code: "if result.error: feedback = result.stderr", note: "실패하면 표준 출력 대신 표준 오류와 예외 메시지를 다음 입력으로 준비한다." },
            { code: "program = model.repair(program, feedback)", note: "모델이 오류 내용을 보고 프로그램을 고친다." },
            { code: "attempt += 1", note: "한도 N과 비교하려고 재시도 횟수를 기록한다." },
          ]}
          output="성공하면 실행 결과를 돌려준다. 정해 둔 횟수만큼 다시 시도해도 실패하면 사람이 검토한다."
          repeatUntil="오류(result.error)가 없거나 재시도 횟수(attempt)가 한도 N에 이를 때까지"
        />
        <ConceptLadderViz note="한 상자의 내용을 이해한 뒤 다음 상자로 넘어간다."
          title="코드 모드에서 실행 환경이 맡는 일"
          description="실행 순서, 호출 권한, 공개할 결과, 외부에 남은 변경, 재시도 조건을 따로 확인한다."
          steps={[
            { label: "실행 환경", detail: "코드에 적힌 대로 반복하고 분기한다." },
            { label: "호출 권한", detail: "허용한 도구와 자원만 연결한다." },
            { label: "반환 결과", detail: "결과의 형식과 크기를 확인하고 민감한 값을 가린다." },
            {
              label: "외부 작업",
              detail: "일부만 성공하면 처리 기록을 실제 상태와 대조한다.",
            },
            {
              label: "오류와 재시도",
              detail: "호출할 API와 실행 시간을 제한한다. 오류가 나면 모델이 코드를 고친다.",
            },
          ]}
        />
      </section>
    </article>
  );
}
