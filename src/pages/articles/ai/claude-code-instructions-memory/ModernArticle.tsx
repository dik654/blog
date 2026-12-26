import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { InstructionMemoryViz } from "../claude-code/viz/ModernClaudeCodeViz";
import AgentsMdBranchViz from "./viz/AgentsMdBranchViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEMORY_HEAD_SHORT, SOURCE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function ClaudeCodeInstructionsMemoryArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <span id="instruction-order" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          CLAUDE.md와 auto memory는 context source다
        </h2>
        <ShortExplainer spec={SOURCE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Instruction은 model이 지금 판단할 때 참고하는 글이지, permission이나 sandbox처럼 action을 강제하는 설정이 아니다. 그래서
            누가 썼고, 어느 scope에 있으며, 언제 load되는지부터 나눠 본다.
          </p>
          <p>
            한 repository를 열었다고 하자. 조직 파일에는 <code>production 명령은 승인받기</code>가, 사용자 파일에는 <code>한국어로 설명하기</code>가,
            project <code>CLAUDE.md</code>에는 <code>pnpm test</code>가, <code>CLAUDE.local.md</code>에는 <code>staging URL 사용</code>이 적혀 있다.
          </p>
          <p>
            <code>.claude/rules/auth.md</code>는 <code>src/auth/**</code>에만 적용되고, auto memory에는 <code>표로 비교하는 설명을 선호함</code>이
            남아 있다. 이제 Claude가 <code>src/auth/token.ts</code>를 처음 읽는다.
          </p>
          <p>다음 절의 그림을 보기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li><code>auth.md</code>는 session 시작 때부터 들어올까, 해당 file을 읽을 때 들어올까?</li>
            <li>같은 directory에 <code>CLAUDE.md</code>와 <code>AGENTS.md</code>가 있으면 기본 설정에서 둘을 모두 읽을까?</li>
            <li><code>production 명령은 승인받기</code>를 읽었다는 사실만으로 실제 Bash call이 차단될까?</li>
          </ol>
        </div>
        <TermBreakdown
          title="서로 owner가 다른 context source"
          items={[
            {
              term: "CLAUDE.md",
              description: "사용자·팀·조직이 반복해서 지킬 규칙을 적는 파일이다.",
              example: "Build command와 repository convention을 적는다.",
              boundary: "Runtime permission이 아니다.",
            },
            {
              term: "Path rule",
              description:
                "특정 subtree나 file pattern에만 필요한 instruction이다.",
              example: "auth path를 열 때 security rule을 더한다.",
              boundary:
                "관련 path가 발견되기 전에는 load되지 않을 수 있다.",
            },
            {
              term: "Auto memory",
              description:
                "Claude가 correction·pattern에서 저장해 둔 repository별 note다.",
              example: "자주 쓰는 test command를 기억한다.",
              boundary: "사용자가 검토한 정본과 같지 않다.",
            },
            {
              term: "Compaction",
              description:
                "긴 conversation의 오래된 detail을 줄여 context를 확보하는 일이다.",
              example: "Tool output을 비우고 conversation을 요약한다.",
              boundary:
                "초기 대화의 세부 instruction이 보존된다는 보장은 없다.",
            },
          ]}
        />
        <ContentBoundary article="claude-code-instructions-memory" />
      </section>
      <section id="load-order" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          넓은 scope에서 path-specific source로 context를 조립한다
        </h2>
        <InstructionMemoryViz />
        <ExplainedFormula
          question="지금 file을 읽을 때 어떤 instruction이 context에 합쳐질까?"
          idea={
            <p>
              전역·개인·project source를 먼저 잇고, 현재 file에 맞는 nested rule과 repository memory를 그 뒤에 연결한다.
            </p>
          }
          formula={String.raw`X=M\mathbin{\Vert}U\mathbin{\Vert}P\mathbin{\Vert}L\mathbin{\Vert}N_f\mathbin{\Vert}A`}
          annotatedFormula={String.raw`\begin{aligned}X&=\underbrace{M\mathbin{\Vert}U}_{\text{조직·개인 scope}}\\&\quad\mathbin{\Vert}\underbrace{P\mathbin{\Vert}L}_{\text{project·local source}}\\&\quad\mathbin{\Vert}\underbrace{N_f\mathbin{\Vert}A}_{\text{현재 path·auto memory}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`M\mathbin{\Vert}U`,
              annotation: ["넓은 scope의 source를", "load order대로 연결"],
            },
            {
              expression: String.raw`P\mathbin{\Vert}L`,
              annotation: [
                "Team project source와 개인 local source를",
                "같은 context에 이어 붙임",
              ],
            },
            {
              expression: String.raw`N_f\mathbin{\Vert}A`,
              annotation: ["현재 file의 path rule과", "repository memory를 추가"],
            },
          ]}
          terms={[
            {
              symbol: "X",
              name: "Current context",
              description:
                "이번 model call이 실제로 읽는 instruction context다.",
            },
            {
              symbol: "M",
              name: "Managed source",
              description: "조직 관리자가 배포한 instruction이다.",
            },
            {
              symbol: "U",
              name: "User source",
              description: "개인 범위의 instruction이다.",
            },
            {
              symbol: "P",
              name: "Project source",
              description: "설정에 따라 CLAUDE.md·AGENTS.md에서 읽는 공유 instruction이다.",
            },
            {
              symbol: "L",
              name: "Local source",
              description: "현재 project에서 개인만 쓰는 CLAUDE.local.md다.",
            },
            {
              symbol: "N_f",
              name: "Nested source",
              description: "현재 file f에 해당하는 path-specific rule이다.",
            },
            {
              symbol: "A",
              name: "Auto memory",
              description: "Repository별로 Claude가 기록한 note다.",
            },
          ]}
          assumptions={[
            "각 source의 owner와 scope를 식별할 수 있다.",
            "기호 ∥는 overwrite가 아니라 ordered context concatenation이다.",
            "AGENTS.md 선택은 Project instructions 설정과 client version에 따라 확인한다.",
          ]}
          interpretation="X에 금지 문장이 있어도 tool 실행을 차단하려면 별도의 permission·hook·credential boundary가 필요하다."
        />
      </section>
      <section id="memory-compaction" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          항상 지킬 규칙과 Claude가 배운 note를 같은 저장소로 보지 않는다
        </h2>
        <ShortExplainer spec={MEMORY_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금 문서에 따르면 CLAUDE.md는 사용자가, auto memory는 Claude가 작성한다. 두 source 모두 conversation 시작에 context로
            들어가지만 owner도 다르고 audit 방법도 다르다.
          </p>
          <p>
            Auto memory는 첫 200줄 또는 25KB까지만 load되므로 중요한 조직 정책을 밀어 넣을 저장소가 못 된다. Compaction 뒤에도 필요한 규칙은
            짧고 구체적인 instruction으로 유지하고, 실제 context를 점검한다.
          </p>
        </div>
        <AgentsMdBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Claude Code v2.1.277 이상은 <code>AGENTS.md</code>를 project instruction으로 직접 읽을 수 있다. 다만 기본값에서는 working
            directory 위에 <code>CLAUDE.md</code>나 <code>CLAUDE.local.md</code>가 있으면 그쪽을 읽고 <code>AGENTS.md</code>는 생략한다.
          </p>
          <p>
            둘을 함께 쓰려면 Project instructions를 <code>claude-md-and-agents-md</code>로 정하거나, <code>CLAUDE.md</code>에서
            <code>@AGENTS.md</code>를 import한다.
          </p>
        </div>
      </section>
      <section id="paper-claude-memory" className="scroll-mt-20">
        <div className="not-prose">
          <CitationBlock
            source="Anthropic — How Claude remembers your project"
            citeKey={1}
            href="https://code.claude.com/docs/en/memory"
          >
            문제: session 사이에 남는 persistent instruction과 Claude가 발견한 note를
            구분해야 한다. 기여: 공식 문서는 CLAUDE.md·path rule·auto memory의
            owner·scope·load behavior를 설명한다. 전제: 현재 client와 settings
            scope다. 근거 범위: 공개된 context loading 계약이다. 하지 않는
            주장: instruction이 permission을 강제하거나 auto memory가 검토된
            project 정본이라는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
