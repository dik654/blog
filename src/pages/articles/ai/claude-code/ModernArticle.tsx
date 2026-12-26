import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { WorkspaceHarnessViz } from "./viz/ModernClaudeCodeViz";
import { ProposalBranchViz } from "./viz/ProposalBranchViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CC_EFFECT } from "./viz/section-flows.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { claudeCodeTree } from "./fileTree";

export default function ClaudeCodeArticle() {
  const sidebar = useCodeSidebar();
  return (
    <>
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Claude Code, model을 workspace에 잇는 harness
        </h2>
        <WorkspaceHarnessViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Claude model은 다음 행동을 <strong>제안</strong>할 뿐이고, project context를 모아 permission을 적용하고 tool을 실행한 뒤 observation을 model에 돌려주는 일은 Claude Code라는 제품 runtime이 맡는다. 둘을 같은 주체로 보면 prompt와 실제 file effect의 경계가 사라진다.
          </p>
          <p>
            “로그인 실패를 재현하고 최소 수정한 뒤 test하라”는 요청을 따라가 보자. Model이 <code>auth.ts</code> 검색을 제안하면 harness가 검색을 실행해 exit status와 결과를 돌려주고, Model이 Edit를 제안해도 permission gate가 거부하면 file은 그대로다.
          </p>
          <p>그림을 넘기기 전에 세 결과를 예측해 보자.</p>
          <ol>
            <li>Model이 올바른 patch를 제안하면 그것만으로 workspace effect가 생길까?</li>
            <li>검색 command가 exit 1이어도 다음 state에는 성공한 검색 결과와 같은 값이 들어갈까?</li>
            <li>Model의 “수정 완료” 문장만 보고 regression test를 통과했다고 판정해도 될까?</li>
          </ol>
        </div>
        <TermBreakdown
          title="한 workspace 작업에 등장하는 네 주체"
          items={[
            {
              term: "Prompt",
              description: "원하는 결과와 제약을 시작 state에 넣는다.",
              example: "로그인 실패를 재현하고 최소 수정한 뒤 test한다.",
              boundary: "막연한 요청만으로는 완료 조건이 생기지 않는다.",
            },
            {
              term: "Model",
              description: "현재 state에서 다음 context와 action을 고른다.",
              example: "오류 문구를 검색하고 auth file을 읽자고 제안한다.",
              boundary: "제안은 file write 권한도 성공 receipt도 아니다.",
            },
            {
              term: "Harness",
              description: "Context·tool·permission·session을 연결한다.",
              example: "검색을 실행해 결과와 exit status를 돌려준다.",
              boundary: "Model reasoning의 정확성까지 자동 보장하지는 않는다.",
            },
            {
              term: "Verifier",
              description:
                "Artifact와 실제 state가 완료 조건을 만족하는지 본다.",
              example: "재현 test와 regression test를 다시 실행한다.",
              boundary: "Model의 완료 문장과 독립된 증거가 필요하다.",
            },
          ]}
        />
        <ContentBoundary article="claude-code" />
      </section>

      <section id="agent-loop" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          observation마다 도는 Gather context → act → verify
        </h2>
        <ProposalBranchViz />
        <ExplainedFormula
          question="Model의 제안은 어떻게 다음 workspace state가 될까?"
          idea={
            <p>
              Proposal, runtime gate·execution, observation 반영을 서로 다른 연산으로 둔다.
            </p>
          }
          formula={String.raw`a_t=P(s_t),\quad o_t=E(G(a_t)),\quad s_{t+1}=U(s_t,o_t)`}
          annotatedFormula={String.raw`\begin{aligned}a_t&=\underbrace{P(s_t)}_{\text{현재 state에서 action 제안}}\\o_t&=\underbrace{E(G(a_t))}_{\text{gate 통과 뒤 실행·관측}}\\s_{t+1}&=\underbrace{U(s_t,o_t)}_{\text{관측을 다음 state에 반영}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`P(s_t)`,
              annotation: ["현재 evidence에서", "다음 action만 제안"],
            },
            {
              expression: String.raw`E(G(a_t))`,
              annotation: ["Runtime gate 뒤 실행해", "typed observation 생성"],
            },
            {
              expression: String.raw`U(s_t,o_t)`,
              annotation: ["기존 state와 관측을 합쳐", "다음 판단 근거 생성"],
            },
          ]}
          terms={[
            {
              symbol: "s_t",
              name: "Run state",
              description: "시점 t의 요청·context·artifact·receipt.",
            },
            {
              symbol: "a_t",
              name: "Action proposal",
              description: "Model이 제안한 tool name과 input.",
            },
            {
              symbol: "G",
              name: "Runtime gate",
              description: "Identity·scope·approval을 판정한다.",
            },
            {
              symbol: "E",
              name: "Executor",
              description: "허용된 tool call을 실제 환경에 적용한다.",
            },
            {
              symbol: "o_t",
              name: "Observation",
              description: "Status·payload·effect receipt·error.",
            },
            {
              symbol: "U",
              name: "State update",
              description: "Observation을 다음 run state에 반영한다.",
            },
          ]}
          assumptions={[
            "Action proposal과 executor는 서로 다른 runtime 책임이다.",
            "Tool result는 source·status·identity를 갖춘 observation으로 돌아온다.",
            "완료는 별도 verifier가 판정한다.",
          ]}
          interpretation="Model이 Edit를 제안해도 G가 거부하면 E는 실행되지 않고, 거부 observation만 다음 state에 들어간다."
        />
        <div className="not-prose mt-4">
          <CodeViewButton
            label="PreToolUse hook — bash_command_validator_example.py"
            onClick={() =>
              sidebar.open("bash-validator-hook", codeRefs["bash-validator-hook"])
            }
          />
        </div>
      </section>

      <section id="tool-effect" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Tool 목록보다 observation과 effect receipt가 먼저다
        </h2>
        <ShortExplainer spec={CC_EFFECT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            File operation, search, shell execution, web, code intelligence는 저마다 다른 effect를 낸다. 그래서 이름을 외우기보다 read-only observation, workspace mutation, process·network effect, delegation으로 나눠 permission과 rollback 요구를 정해 보자. Context가 어디서 오는지는
            <a href="/cs/ai/claude-code-instructions-memory">
              {" "}
              instruction·memory 글
            </a>
            , effect를 허용하는 순서는
            <a href="/cs/ai/claude-code-permissions"> permission 글</a>에서 이어진다.
          </p>
        </div>
        <div className="not-prose mt-4">
          <CodeViewButton
            label="hookify PreToolUse — bash/file event 분류"
            onClick={() =>
              sidebar.open("hookify-pretooluse", codeRefs["hookify-pretooluse"])
            }
          />
        </div>
      </section>

      <section id="paper-how-claude-code-works" className="scroll-mt-20">
        <div className="not-prose">
          <CitationBlock
            source="Anthropic — How Claude Code works"
            citeKey={1}
            href="https://code.claude.com/docs/en/how-claude-code-works"
          >
            문제: language model을 repository의 context·tool·session·verification에 연결하는 제품 경계를 설명해야 한다. 기여: 공식 문서는 gather context·take action·verify의 agentic loop와 model·tool 역할을 공개한다. 전제: 현재 Claude Code client와 선택한 execution environment다. 근거 범위: 공개된 제품 interface와 동작이다. 하지 않는 주장: model 판단이나 생성 코드가 항상 정확하고 모든 외부 effect가 자동 복구된다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
    </div>
    <CodeSidebar
      codeRefKey={sidebar.codeRefKey}
      codeRef={sidebar.codeRef}
      onClose={sidebar.close}
      onNavigate={sidebar.navigate}
      codeRefs={codeRefs}
      fileTrees={{ "claude-code": claudeCodeTree }}
      projectMetas={{
        "claude-code": {
          id: "claude-code",
          label: "claude-code · Python",
          badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
        },
      }}
    />
    </>
  );
}
