import ReplLoopViz from "./viz/ReplLoopViz";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REPL_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        CLI는 입력창이 아니라 런타임의 제어면이다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={REPL_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <ReplLoopViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="text-lg leading-8">
          코딩 에이전트의 CLI를 단순한 채팅 입력창으로만 보면 설계 책임을 놓치기 쉽다. CLI는 세션을 시작하고 로컬 제어 명령과 모델에 보낼 프롬프트를 가르며 tool call과 권한 요청을 사용자에게 보여 주는 실행 인터페이스다. 대화형 REPL(Read-Eval-Print Loop)이면서 런타임을 조작하는 control plane이기도 한 셈이다.
        </p>
        <p>
          이 글을 꿰는 생각은 입력·실행 상태·표시를 한 덩어리로 만들지 않는다는 것이다. REPL은 한 줄을 읽고(Read) 입력 종류를 판정해 실행한 뒤(Eval) 결과를 보여 주는(Print) 일을 되풀이하는 loop인데, 여기서 slash command는 로컬 제어로, 일반 프롬프트는 model turn으로, renderer는 구조화된 event의 projection으로 떼어 놓아야 취소·재시도·CI 출력에서도 같은 의미가 유지된다.
        </p>
        <p>
          구현 설명은 독립 공개 Claw Code commit <code>b71afdd…</code>의 <code>commands</code>와 <code>rusty-claude-cli</code> source 안에서만 한다. 제안하는 reducer·inspect/plan/apply·atomic update가 source에 없으면 현재 기능이 아니라 hardening contract로 표시한다.
        </p>

        <p>
          같은 입력창에 세 입력이 차례로 들어온다고 해 보자. <code>/status</code>, <code>테스트를 고쳐줘</code>, 그리고 <code>EOF</code>다. CLI는 첫째를 local handler로, 둘째를 model turn으로, 셋째를 종료 신호로 보내야 한다.
        </p>
        <p>
          화면에 뜨는 결과는 셋이 서로 달라도 session·turn·event identity는 한 실행 기록으로 이어져야 한다.
        </p>
        <p>이어 읽기 전에 세 가지를 스스로 답해 보자.</p>
        <ol>
          <li><code>/status</code>는 model prompt로 전송될까, local registry에서 끝날까?</li>
          <li>일반 prompt를 처리하다 tool permission이 필요해지면 renderer가 입력 focus를 승인 UI로 옮겨야 할까?</li>
          <li>같은 event를 TTY와 JSONL로 표시할 때 색과 줄바꿈은 달라도 terminal state는 같아야 할까?</li>
        </ol>


        <div id="paper-claw-cli-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code CLI entry @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/rusty-claude-cli/src/main.rs"
            citeKey={1}
            type="code"
          >
            <p>
              <strong>문제:</strong> interactive REPL·one-shot command·session·provider event를 binary entry 하나에서 조정하는 일이다. <strong>기여:</strong> pinned source는 input dispatch와 runtime 연결, streaming 표시 경로를 제공한다.
            </p>
            <p>
              <strong>전제:</strong> commit·terminal mode·CLI args·config를 고정한다. <strong>근거 범위:</strong> 이 entry가 실제로 호출하는 command와 renderer까지다. <strong>일반화 금지:</strong> 모든 terminal, crash recovery, remote UI나 private product 내부구조를 보장하지는 않는다.
            </p>
          </CitationBlock>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          먼저 입력의 의미가 아니라 실행 경계를 나눈다
        </h3>
        <p>
          <code>/help</code>, <code>/config</code>, <code>/exit</code> 같은 slash command는 CLI가 문법과 효과를 알고 있는 로컬 명령이고, “테스트를 고쳐줘” 같은 일반 요청은 현재 세션 문맥과 함께 모델로 간다. 입력 직후에 둘을 갈라 두어야 제어 명령이 프롬프트에 섞이지 않고, 모델 응답에 따라 종료나 설정 변경이 우연히 일어나는 일도 막힌다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          실행 코어와 표시 방식은 분리한다
        </h3>
        <p>
          같은 실행이라도 사람이 터미널에서 볼 때와 CI가 파이프로 받을 때는 필요한 출력이 다르다. 대화형 TTY라면 text delta, tool 진행 상태, 권한 요청을 읽기 좋게 갱신하면 되지만, 비대화형 환경에서는 ANSI 커서 제어를 걷어 내고 순서가 보존된 JSONL 같은 형식을 써야 한다. 실행 이벤트를 먼저 구조화해 두면 두 표현 방식을 코어 하나 위에 올릴 수 있다.
        </p>
        <p>
          turn 하나의 최소 receipt에는 input kind와 session·turn ID, command 또는 prompt identity가 들어가고 여기에 event sequence, tool/permission terminal state, exit code, output mode가 붙는다. 이 receipt를 기준으로 TTY와 JSONL을 비교하면 색상이나 줄바꿈 차이는 무시하면서도 실행 의미가 사라지지 않았는지 확인할 수 있다.
        </p>
        <p>
          먼저 slash command의 로컬 실행 계약을 정리하고, 이어서 스트리밍 이벤트가 터미널 화면이 되는 과정을 본다. 마지막 초기화 절은 새 프로젝트를 감지하면서도 기존 파일의 소유권을 침범하지 않는 방법까지 다룬다.
        </p>
      </div>
    </section>
  );
}
