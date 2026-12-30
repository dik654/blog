import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { CheckpointBoundaryViz } from "../claude-code/viz/ModernClaudeCodeViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECOVERY } from "./viz/sectionHeads.shorts";
import RecoverableSetViz from "./viz/RecoverableSetViz";

export default function ClaudeCodeCheckpointingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <span id="file-boundary" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          Checkpoint는 추적된 file edit의 snapshot이다
        </h2>
        <CheckpointBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Session을 되감는다고 해서 machine 전체가 과거로 돌아가는 것은 아니다. 복구 대상은 Claude Code가 direct edit 전에 snapshot한 file
            content와 conversation 지점이고, Bash·database·API·deploy effect는 밖에 남는다.
          </p>
          <p>
            한 session에서 direct Edit로 <code>auth.ts</code>를 바꾸고, Bash formatter가 <code>generated.ts</code>를 다시 썼으며,
            API로 ticket <code>INC-81</code>도 만들었다고 하자. Rewind를 누르기 전에 무엇이 실제로 돌아갈지부터 나눠야 한다.
          </p>
          <ol>
            <li><code>auth.ts</code>, <code>generated.ts</code>, <code>INC-81</code> 중 checkpoint가 직접 복원하는 것은 무엇일까?</li>
            <li>Conversation만 되감는 선택과 code까지 되감는 선택은 같은 결과일까?</li>
            <li>Symlink나 hard link를 거친 file도 일반 file과 같다고 가정해도 될까?</li>
          </ol>
        </div>
        <TermBreakdown
          title="복구 범위를 정하는 네 대상"
          items={[
            {
              term: "Snapshot",
              description: "Direct file edit 전에 저장한 이전 content.",
              example: "auth.ts 수정 전 bytes를 보존한다.",
              boundary: "Git commit이나 disk 전체 snapshot이 아니다.",
            },
            {
              term: "Rewind",
              description: "선택한 conversation 지점과 추적 file을 복원한다.",
              example: "잘못된 auth condition edit를 되돌린다.",
              boundary: "외부 process의 모든 변경을 되돌리지는 않는다.",
            },
            {
              term: "Local side effect",
              description:
                "Bash·subagent·manual editor가 만든 별도 변화.",
              example: "Formatter가 여러 file을 다시 쓴다.",
              boundary: "Checkpoint coverage를 작은 시험으로 확인해야 한다.",
            },
            {
              term: "Remote effect",
              description:
                "Database·API·deploy처럼 machine 밖에 남는 상태.",
              example: "Migration이나 ticket 생성이 그런 예다.",
              boundary: "독립 transaction·receipt·compensation이 필요하다.",
            },
          ]}
        />
        <ContentBoundary article="claude-code-checkpointing" />
      </section>
      <section id="coverage" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Recoverable effect는 file effect와 tracked path의 교집합이다
        </h2>
        <RecoverableSetViz />
        <ExplainedFormula
          question="어떤 effect가 checkpoint rewind만으로 복구될까?"
          idea={
            <p>
              Effect 전체에서 file change이면서 direct edit tracker가 기록한
              것만 recoverable set에 남긴다.
            </p>
          }
          formula={String.raw`R=E_{file}\cap T_{direct},\quad E_{remote}\cap R=\varnothing`}
          annotatedFormula={String.raw`\begin{aligned}R&=\underbrace{E_{file}\cap T_{direct}}_{\text{file effect 중 tracker가 기록한 것}}\\E_{remote}\cap R&=\underbrace{\varnothing}_{\text{remote effect는 rewind 밖}}\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}R=\underbrace{E_{file}\cap T_{direct}}_{\substack{\text{file effect 중}\\[2pt]\text{tracker가 기록한 것}}}\\[9pt]E_{remote}\cap R=\underbrace{\varnothing}_{\substack{\text{remote effect는}\\[2pt]\text{rewind 밖}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`E_{file}\cap T_{direct}`,
              annotation: [
                "모든 file change가 아니라",
                "direct tracker와 겹친 것만 선택",
              ],
            },
            {
              expression: String.raw`E_{remote}\cap R`,
              annotation: [
                "Database·API effect와",
                "checkpoint 복구 집합 비교",
              ],
            },
            {
              expression: String.raw`=\varnothing`,
              annotation: [
                "Remote effect는 없다고 보고",
                "별도 rollback을 요구",
              ],
            },
          ]}
          terms={[
            {
              symbol: "R",
              name: "Recoverable set",
              description: "Checkpoint만으로 복원할 수 있는 effect.",
            },
            {
              symbol: "E_{file}",
              name: "File effects",
              description: "Session 동안 발생한 모든 file content 변화.",
            },
            {
              symbol: "T_{direct}",
              name: "Direct-edit trace",
              description:
                "Claude Code가 snapshot으로 추적한 direct edit.",
            },
            {
              symbol: "E_{remote}",
              name: "Remote effects",
              description:
                "Database·API·deploy·message처럼 외부에 남은 변화.",
            },
          ]}
          assumptions={[
            "현재 session에서 direct edit snapshot이 존재한다.",
            "Symlink·hard link path는 restore가 건너뛰고, 외부 editor 경계는 별도로 시험한다.",
            "Remote system은 operation receipt와 rollback 방법을 제공한다.",
          ]}
          interpretation="Bash formatter가 만든 file이나 API deployment는 E_file 또는 E_remote에 있어도 T_direct와 겹치지 않으므로 R에 들어가지 않는다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            처음의 두 번째 질문에 답하면 두 선택의 결과는 다르다. Rewind menu의 Restore conversation은 그 message로
            대화만 되돌리고 현재 code는 그대로 두며, Restore code는 대화를 둔 채 추적된 file 변경만 되돌린다. 둘 다 원할 때 쓰는 항목이
            Restore code and conversation이다.
          </p>
          <p>
            세 번째 질문의 답은 &quot;같다고 가정하면 안 된다&quot;이다. 공식 문서에 따르면 code restore는 symlink나 hard link인
            tracked path를 건너뛰고 <code>Restored the code, but skipped N files</code> 경고를 띄우므로, 이런 file은 T_direct에
            기록돼 있어도 R에서 빠진다. 건너뛴 file은 현재 content가 그대로 남으니 Claude에게 edit를 거꾸로 적용하게 하거나 직접 고쳐야 한다.
          </p>
        </div>
      </section>
      <section id="recovery-plan" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Effect 종류마다 다른 rollback owner를 둔다
        </h2>
        <ShortExplainer spec={RECOVERY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <ul>
            <li>Direct edit: checkpoint와 diff로 복원한다.</li>
            <li>
              Bash가 만든 local file: command log·Git·backup으로 복원한다.
            </li>
            <li>
              Database/API: transaction, stable operation ID, status lookup과
              compensation을 사용한다.
            </li>
            <li>
              Destructive action 전: target·approval·rollback receipt를 먼저
              고정한다.
            </li>
          </ul>
        </div>
      </section>
      <section id="paper-claude-checkpointing" className="scroll-mt-20">
        <div className="not-prose">
          <CitationBlock
            source="Anthropic — Checkpointing"
            citeKey={1}
            href="https://code.claude.com/docs/en/checkpointing"
          >
            문제: Agent의 file edit를 빠르게 되돌리되 복구 범위를 과장하지
            않아야 한다. 기여: 공식 문서는 session checkpoint·rewind와
            제외되는 Bash·external effect·link 경계를 설명한다. 전제: 현재
            client·동일 session·지원 direct edit path다. 근거 범위: 제품이
            snapshot하는 file change다. 하지 않는 주장: checkpoint가
            Git·database transaction·distributed rollback·exactly-once effect를
            보장한다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
