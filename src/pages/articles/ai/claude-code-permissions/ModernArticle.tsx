import ShortExplainer from "@/components/viz/ShortExplainer";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { PermissionDecisionViz } from "../claude-code/viz/ModernClaudeCodeViz";
import PrecedenceLadderViz from "./viz/PrecedenceLadderViz";
import HookLayerViz from "./viz/HookLayerViz";
import { CCP_OVERVIEW } from "./viz/section-flows.shorts";

export default function ClaudeCodePermissionsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <span id="decision-order" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          보이는 도구와 허용된 호출은 다르다
        </h2>
        <div className="not-prose my-8">
          <ShortExplainer spec={CCP_OVERVIEW} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Model이 tool 이름과 schema를 볼 수 있다고 해서 그 concrete call까지
            허용된 것은 아니다. Current identity·resource·operation에 맞는
            deny·ask·allow rule과 hook decision은 runtime이 따로 적용한다.
          </p>
          <p>
            한 설정에 <code>deny: Bash(rm *)</code>, <code>ask: Bash(git push *)</code>, <code>allow: Bash(npm test *)</code>가 있다고 하자.
            Model이 <code>rm -rf build &amp;&amp; npm test</code>를 한 Bash call로 제안했다. Claude Code는 compound command를 subcommand로 나눈 뒤
            rule을 하나씩 대조한다.
          </p>
          <p>아래 그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li><code>npm test</code>가 allow와 맞아도 앞의 <code>rm -rf build</code> 때문에 전체 call이 막힐까?</li>
            <li><code>git push origin main</code>은 allow가 없어도 바로 deny될까, 아니면 사용자에게 물을까?</li>
            <li>PreToolUse hook이 <code>allow</code>를 돌려주면 matching deny·ask를 건너뛸 수 있을까?</li>
          </ol>
        </div>
        <PermissionDecisionViz />
        <TermBreakdown
          title="한 call을 판단하는 네 대상"
          items={[
            {
              term: "Registry",
              description:
                "Model이 제안할 수 있는 tool name과 input shape이다.",
              example: "Bash command schema를 보여 준다.",
              boundary: "실행 permission은 아니다.",
            },
            {
              term: "Deny",
              description: "Matching call을 가장 먼저 차단하는 rule category이다.",
              example: "Production credential read를 거부한다.",
              boundary:
                "더 구체적인 allow가 있어도 넓은 deny는 자동으로 뒤집히지 않는다.",
            },
            {
              term: "Ask",
              description: "사용자의 fresh decision을 기다리는 경계이다.",
              example: "Source edit 전에 target diff 승인을 요청한다.",
              boundary: "과거 승인을 다른 target에 재사용해서는 안 된다.",
            },
            {
              term: "Allow",
              description: "Rule상 자동으로 실행할 수 있는 concrete call이다.",
              example: "정해진 test command를 허용한다.",
              boundary: "명령의 정확성·안전성까지 보장하지는 않는다.",
            },
          ]}
        />
        <ContentBoundary article="claude-code-permissions" />
      </section>
      <section id="precedence" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Deny → ask → allow 순서로 판정한다
        </h2>
        <PrecedenceLadderViz />
        <ExplainedFormula
          question="한 tool call c의 permission 결과는 어떤 순서로 정해질까?"
          idea={
            <p>
              Deny match를 먼저 보고, 없을 때 ask, 그마저 없을 때 allow를
              적용하며 어느 것도 맞지 않으면 기본 decision으로 보낸다. 기본
              decision은 rule 없이 tool 종류와 permission mode가 정하는 동작이라,
              Manual mode에서는 읽기 전용 명령이 아닌 Bash를 실행하기 전에 사용자에게 묻는다.
            </p>
          }
          formula={String.raw`D(c)=\begin{cases}\mathrm{deny}&m_d(c)\\\mathrm{ask}&\neg m_d(c)\land m_q(c)\\\mathrm{allow}&\neg m_d(c)\land\neg m_q(c)\land m_a(c)\end{cases}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{m_d(c)}_{\text{먼저 검사}}&\Rightarrow\mathrm{deny}\\\underbrace{\neg m_d(c)}_{\text{deny 없음}}\land m_q(c)&\Rightarrow\mathrm{ask}\\\neg m_d(c)\land\neg m_q(c)&\Rightarrow\text{allow 검사}\\\underbrace{m_a(c)}_{\text{allow match}}&\Rightarrow\mathrm{allow}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{m_d(c)}_{\text{먼저 검사}}\Rightarrow\mathrm{deny}\\[14pt]\underbrace{\neg m_d(c)}_{\text{deny 없음}}\land m_q(c)\Rightarrow\mathrm{ask}\\[14pt]\neg m_d(c)\land\neg m_q(c)\\[1pt]\Rightarrow\text{allow 검사}\\[4pt]\underbrace{m_a(c)}_{\text{allow match}}\Rightarrow\mathrm{allow}\end{gathered}`}
          operations={[
            {
              expression: String.raw`m_d(c)`,
              annotation: [
                "Concrete call이 deny와 맞으면",
                "후속 allow를 보지 않고 차단",
              ],
            },
            {
              expression: String.raw`\neg m_d(c)\land m_q(c)`,
              annotation: [
                "Deny가 없고 ask가 맞을 때",
                "fresh user decision 대기",
              ],
            },
            {
              expression: String.raw`\neg m_d(c)\land\neg m_q(c)\land m_a(c)`,
              annotation: ["상위 category가 없을 때만", "allow rule 적용"],
            },
          ]}
          terms={[
            {
              symbol: "c",
              name: "Concrete call",
              description:
                "Tool name·argument·target을 포함한 현재 요청이다.",
            },
            {
              symbol: "D(c)",
              name: "Permission decision",
              description: "현재 call의 deny·ask·allow 결과이다.",
            },
            {
              symbol: "m_d",
              name: "Deny match",
              description: "Deny category에 맞으면 1이다.",
            },
            {
              symbol: "m_q",
              name: "Ask match",
              description: "Approval이 필요한 ask category에 맞으면 1이다.",
            },
            {
              symbol: "m_a",
              name: "Allow match",
              description: "Allow category에 맞으면 1이다.",
            },
          ]}
          assumptions={[
            "Rule category precedence는 현재 공식 문서를 기준으로 한다.",
            "Current identity와 managed policy는 이미 선택돼 있다고 본다.",
            "Rule 결과가 allow여도 call은 멈출 수 있다. Blocking hook은 rule 평가 전에 실행되고, executor failure 가능성은 실행 중에도 남는다.",
          ]}
          interpretation="Bash(*) deny와 Bash(npm test *) allow가 동시에 맞으면 첫 행이 선택되어 test도 deny된다."
        />
      </section>
      <section id="sandbox-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Permission만으로는 격리가 완성되지 않는다
        </h2>
        <HookLayerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            File tool rule을 걸었다고 해서 Bash subprocess의 모든 file 접근까지 막았다고 볼 수는 없다. 그래서 credential scope·filesystem sandbox·network
            policy·external service authorization을 별도 층으로 둔다.
          </p>
          <p>
            PreToolUse hook은 permission rule보다 먼저 실행되지만, hook이 allow를 반환해도 matching deny·ask를 우회하지는 못한다. 반대 방향은 다르다. Exit 2 같은
            blocking hook은 rule을 평가하기 전에 call을 멈추므로, allow rule이 맞는 call도 실행되지 않는다.
          </p>
          <p>
            다만 제품 version과 조직 설정에 따라서는 mod가 뒤에서 일부 결정을 바꿀 수 있다. 그래서 managed policy와 실제
            runtime 구성을 함께 고정해 둔다.
          </p>
        </div>
      </section>
      <section id="paper-claude-permissions" className="scroll-mt-20">
        <div className="not-prose">
          <CitationBlock
            source="Anthropic — Configure permissions"
            citeKey={1}
            href="https://code.claude.com/docs/en/permissions"
          >
            문제: model이 제안한 action을 조직·project policy에 따라
            차단·승인·허용해야 한다. 기여: 공식 문서는 rule matching·category
            precedence·permission mode·hook 관계를 설명한다. 전제: 현재
            client와 settings·managed policy이다. 근거 범위: Claude Code
            host가 적용하는 permission decision이다. 하지 않는 주장: allow가
            command의 안전성을 보증하거나 permission만으로 OS·network 격리가
            완성된다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
