import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { SubagentHandoffViz } from "../claude-code/viz/ModernClaudeCodeViz";
import ParallelMergeViz from "./viz/ParallelMergeViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SUBAGENT_HANDOFF_SHORT } from "./viz/handoff.shorts";

export default function ClaudeCodeSubagentsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <span id="handoff" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          Subagent는 별도 context에서 일하는 위임 대상
        </h2>
        <SubagentHandoffViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            일반 subagent에게는 objective·input snapshot·tool scope를 넘겨 별도 context에서 일하게 한다. <code>fork</code>는
            예외여서 지금까지의 conversation history와 system prompt·tools·model을 그대로 이어받는다. 어느 쪽에 맡기든
            돌아온 artifact는 main이 다시 검증해야 한다.
          </p>
          <p>
            Main에서 결제 login 실패를 조사하다가 terminal log와 <code>src/auth/session.ts</code>를 이미 읽었다고 하자. 이제
            read-only <code>auth-reviewer</code>에게 <code>INC-81의 원인 후보와 file:line receipt를 반환하라</code>고 맡긴다.
            일반 subagent에게 가는 것은 이 task message와 자기 prompt·tools이고, fork에게는 main의 대화 전체가 함께 간다.
          </p>
          <p>아래 설명을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
          <ol>
            <li>일반 subagent는 main에서만 본 terminal log를 저절로 기억할까?</li>
            <li>custom subagent도 main이 load한 CLAUDE.md hierarchy를 받을까?</li>
            <li>fork를 고르면 설명을 덜 넘겨도 되는 대신 input isolation을 잃게 될까?</li>
          </ol>
        </div>
        <TermBreakdown
          title="Handoff에서 먼저 정해 둘 네 가지 책임"
          items={[
            {
              term: "Input",
              description: "무엇을 묻고 어느 source snapshot을 읽을지 못 박는다.",
              example: "실패 log·auth directory·test ID를 넘긴다.",
              boundary: "Main의 대화 전부가 저절로 공유되지는 않는다.",
            },
            {
              term: "Capability",
              description: "허용하는 tool과 mutation 범위를 좁게 잡는다.",
              example: "Read·Grep만 열어 주고 source edit는 금지한다.",
              boundary: "Prompt에 금지 문구를 쓰는 것만으로는 권한이 막히지 않는다.",
            },
            {
              term: "Artifact",
              description:
                "돌려받을 source·line·command·uncertainty의 schema를 정해 둔다.",
              example: "원인 후보와 재현 command가 JSON receipt로 돌아온다.",
              boundary: "자유롭게 쓴 완료 문장은 검증 receipt가 아니다.",
            },
            {
              term: "Verifier",
              description: "Main이 원자료와 결과를 따로 확인한다.",
              example: "인용한 file을 다시 읽고 재현 test를 돌린다.",
              boundary: "Agent가 많다고 사실성이 저절로 더해지지는 않는다.",
            },
          ]}
        />
        <ContentBoundary article="claude-code-subagents" />
      </section>
      <section id="handoff-contract" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          다섯 항목 중 하나라도 빠지면 위임하지 않는다
        </h2>
        <ShortExplainer spec={SUBAGENT_HANDOFF_SHORT} />
        <ExplainedFormula
          question="subagent handoff가 검증할 수 있을 만큼 갖춰졌는지 어떻게 판정할까?"
          idea={
            <p>
              Objective·input·capability·artifact·verifier는 점수를 평균 내는
              항목이 아니다. 다섯이 모두 있어야 통과하는 admission gate로 둔다.
            </p>
          }
          formula={String.raw`H=I_O\land I_X\land I_C\land I_A\land I_V`}
          annotatedFormula={String.raw`\begin{aligned}H&=\underbrace{I_O\land I_X}_{\text{질문·input snapshot}}\\&\quad\land\underbrace{I_C\land I_A}_{\text{권한·반환 artifact}}\\&\quad\land\underbrace{I_V}_{\text{main verifier}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`I_O\land I_X`,
              annotation: ["목표와 읽을 snapshot을", "같은 handoff에 묶는다"],
            },
            {
              expression: String.raw`I_C\land I_A`,
              annotation: ["실행 범위와 반환 schema는", "따로따로 요구한다"],
            },
            {
              expression: String.raw`\land I_V`,
              annotation: ["Main이 따로 검증하지 못하면", "위임 완료로 보지 않는다"],
            },
          ]}
          terms={[
            {
              symbol: "H",
              name: "Handoff admission",
              description: "필수 contract가 모두 갖춰지면 1이다.",
            },
            {
              symbol: "I_O",
              name: "Objective check",
              description: "조사 질문이 구체적으로 있으면 1이다.",
            },
            {
              symbol: "I_X",
              name: "Input check",
              description: "version이 붙은 input snapshot이 있으면 1이다.",
            },
            {
              symbol: "I_C",
              name: "Capability check",
              description: "Tool·resource·mutation scope가 정해져 있으면 1이다.",
            },
            {
              symbol: "I_A",
              name: "Artifact check",
              description: "반환 schema와 owner가 있으면 1이다.",
            },
            {
              symbol: "I_V",
              name: "Verifier check",
              description: "Main이 다시 검증할 방법이 있으면 1이다.",
            },
          ]}
          assumptions={[
            "일반 subagent는 fresh context에서, fork는 main의 conversation 전체에서 시작한다.",
            "함께 쓰는 source의 writer와 merge owner는 각각 하나로 정해 둔다.",
            "반환 artifact에는 source identity가 붙는다.",
          ]}
          interpretation="Read-only 조사여도 main verifier가 없으면 H=0이다. 이때 결과를 곧바로 source 변경의 근거로 쓰지 않는다."
        />
      </section>
      <section id="merge-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          input과 output이 독립일 때만 병렬화가 이득이다
        </h2>
        <ParallelMergeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            UI 오류 경로를 보는 일과 server log를 보는 일은 둘 다 read-only라
            나눠 맡길 수 있다. 그러나 두 subagent가 같은 file을 동시에 편집하면
            누가 쓰고 누가 merge하며 누가 검증하는지가 흐려진다. 그래서 main은
            돌아온 summary 대신 실제 source와 command receipt를 읽고, 최소 diff를
            writer 한 명에게 맡긴다.
          </p>
          <p>
            일반 custom subagent는 main 대화도, main이 이미 읽은 file도 받지 않는다. 다만 main이 load한 user·project·local CLAUDE.md
            hierarchy와 시작 시점의 Git status snapshot은 기본으로 받고, main의 auto memory와 output style은 넘어가지 않는 쪽이다. Fork는
            history 전체를 물려받아 배경 설명이 긴 side task에 유리한 대신 fresh context의 격리를 잃는다.
          </p>
        </div>
      </section>
      <section id="paper-claude-subagents" className="scroll-mt-20">
        <div className="not-prose">
          <CitationBlock
            source="Anthropic — Create custom subagents"
            citeKey={1}
            href="https://code.claude.com/docs/en/sub-agents"
          >
            문제: 긴 작업에서는 context와 도구 권한·책임을 나눠야 한다. 기여:
            공식 문서는 subagent마다의 context·system prompt·tool·permission과 상위
            대화로 결과가 돌아오는 과정을 설명한다. 전제: 현재 Claude Code subagent
            configuration이다. 근거 범위: 공개된 delegation interface다.
            하지 않는 주장: agent 수를 늘리면 품질이 저절로 오른다거나 같은 file의
            병렬 merge가 안전하다고 보장한다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
