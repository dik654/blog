import { CitationBlock } from "@/components/ui/citation";
import ParityFlowViz from "./viz/ParityFlowViz";
import PythonSubsystemsViz from "./viz/PythonSubsystemsViz";
import CanonicalizationViz from "./viz/CanonicalizationViz";

const COMPARISON_SURFACES = [
  ["Request", "같은 login fixture, workspace snapshot, model/tool catalog와 permission mode"],
  ["Trace", "정규화한 provider event, tool name·input, permission outcome와 call order"],
  ["State", "turn 전후 session message와 exit state; 내부 class layout은 제외"],
  ["Effect", "workspace diff, test exit code·stdout와 실패 시 side effect 부재"],
  ["Reply", "근거 artifact와 성공·실패 의미; 문장 byte 일치는 보통 제외"],
] as const;
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PYTHON_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function PythonLayer() {
  return (
    <section id="python-layer" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Python reference는 비교용 oracle 후보일 뿐 실행 경로의 자동 정본이 아니다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={PYTHON_HEAD_SHORT} />
      </div>

      <div className="not-prose mb-8 min-w-0">
        <ParityFlowViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          테스트에서 입력에 맞는 기대 결과를 판정하는 기준을 오라클(oracle)이라고 한다. Claw Code의 최상위 <code>src/</code>에는 비교용 Python 코드와 점검용 함수가 남아 있지만, 저장소가 현재 구현의 기준으로 제시하는 곳은 <code>rust/</code>다. Python의 출력이 언제나 Rust가 따라야 할 명세인 것은 아니다.
        </p>
        <p>
          같은 로그인 오류를 별도로 구현한 프로그램에서 재현해 보면 Rust로 옮기면서 빠뜨린 동작을 찾을 수 있다. 하지만 두 구현이 공개된 동작을
          보고 비슷하게 추정했다면 같은 오해가 남아 있을 수도 있다.
        </p>
        <p>
          따라서 테스트를 설계할 때부터 공개된 동작 규칙과 제품의 의도를 살펴야 한다. 이를 바탕으로 어떤 항목을 비교하고 어느 쪽을 판정 기준으로 삼을지 정한다.
        </p>
      </div>


      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>두 구현의 동작을 무엇으로 비교할까</h3>
        <p>
          Python의 <code>QueryEngine</code> 클래스와 Rust의 <code>ConversationRuntime</code> 타입을 1:1로 대응시키면 언어별로 달리 선택할 수 있는 구현 방식까지 맞추게 된다.
        </p>
        <p>
          그래서 사용자가 관찰하거나 다음 component가 소비하는 request, event, permission decision, state transition, file effect, result를 비교한다. 자료구조가 달라도 같은 의미와 side effect를 만들면 contract 수준에서는 parity일 수 있다.
        </p>
      </div>

      <div className="not-prose my-7 min-w-0 space-y-3">
        {COMPARISON_SURFACES.map(([surface, contract]) => (
          <article key={surface} className="grid min-w-0 gap-3 rounded-lg border border-border/70 bg-background p-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
            <h3 className="break-words text-sm font-semibold text-primary">{surface}</h3>
            <p className="min-w-0 break-words text-xs leading-5 text-muted-foreground">{contract}</p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>같은 로그인 실패 사례를 두 구현에서 실행한다</h3>
        <ol>
          <li>같은 repository snapshot에 실패하는 login test와 수정 전 file hash를 준비한다.</li>
          <li>같은 user request, tool catalog, permission mode를 Python과 Rust 경로에 넣는다.</li>
          <li>시간, UUID, temp path처럼 의미 없는 차이는 canonicalization rule로 정규화한다.</li>
          <li>tool call 순서, deny·allow 판정, 최종 diff와 test receipt를 비교한다.</li>
          <li>mismatch가 나면 한쪽 expected output을 바로 덮어쓰지 않고 contract owner가 원인을 분류한다.</li>
        </ol>
      </div>

      <div className="not-prose my-8 min-w-0">
        <CanonicalizationViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          비교에 앞서 실행할 때마다 달라지는 UUID와 시각을 각각 <code>$RUN_ID</code>와 <code>$TIME</code>으로 바꾼다. 임시 작업 공간의 절대 경로는 <code>$WORKSPACE</code>로 표시할 수 있다.
        </p>
        <p>
          Windows에서 쓰는 역슬래시와 Unix에서 쓰는 슬래시는 같은 경로일 때 표기를 맞춘다. 항목 순서에 의미가 없는 맵은 키를 정렬해
          비교한다. 이렇게 표기를 통일하더라도 실제 동작의 차이는 남겨야 한다.
        </p>
        <p>
          그러나 허용된 경로와 workspace 밖 경로를 모두 같은 문자열로 지우거나 tool call 순서를 정렬하면 보안·제어 흐름의 차이가 사라진다. Normalizer 자체도 version과 test가 필요한 verifier component다.
        </p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <PythonSubsystemsViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>모의 입출력으로 확인할 수 있는 범위</h3>
        <p>
          In-memory file map이나 scripted shell을 쓰면 login file의 초기 내용, edit 결과, test exit code를 매번 똑같이 만들 수 있다. 덕분에 denied edit가 실제 mutation을 만들지 않는지, test failure가 완료 상태로 둔갑하지 않는지 같은 control-flow invariant를 빠르게 검사한다.
        </p>
        <p>
          symlink resolution, filesystem permission, process signal, locale, shell quoting, network timeout은 사정이 다르다.
        </p>
        <p>
          실제 운영체제에서 달라지는 값들이라 이런 위험은 temp repository integration test와 sandboxed end-to-end test에 넘겨야 한다. “Python reference와 같았다”는 결과만으로는 host security나 실제 provider compatibility를 인증할 수 없다.
        </p>

        <h3>결과가 다른 원인을 다섯 가지로 나눈다</h3>
        <ul>
          <li><strong>Fixture drift:</strong> 두 실행의 input·workspace·tool catalog가 처음부터 달랐다.</li>
          <li><strong>Normalizer bug:</strong> 의미 있는 차이를 지웠거나 비결정적 field를 남겼다.</li>
          <li><strong>Rust regression:</strong> 합의한 contract와 Rust observation이 다르다.</li>
          <li><strong>Reference defect:</strong> Python이 낡았거나 public contract를 잘못 모델링했다.</li>
          <li><strong>Intentional change:</strong> contract 자체를 바꾸기로 했으며 migration과 새 evidence가 필요하다.</li>
        </ul>
        <p>
          어느 경우든 기대 결과만 덮어쓰면 다음에 차이가 생겼을 때 이전 기능이 잘못됐는지 판단하기 어렵다. 판정 근거와 두 구현의 커밋 SHA,
          시험 자료와 표기를 맞추는 프로그램의 버전, 검토 결과를 비교 기록에 남긴다.
        </p>
      </div>

      <div
        id="paper-claw-python-reference"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · 비교 자료로 남아 있는 Python 코드</p>
        <CitationBlock
          source="ultraworkers/claw-code — pinned src/ snapshot"
          citeKey={4}
          type="code"
          href="https://github.com/ultraworkers/claw-code/tree/b71afddae100ced324457337925a694686b8fef2/src"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> Rust로 옮긴 코드와 Python 코드가 함께 있으면 어느 쪽을 기준으로 삼고 어떤 동작을 비교할지 모호해진다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Pinned source tree 덕분에 Python query/runtime/permission/tool 관련 reference surface를 실제 code로 확인하고 Rust와 무관하게 관찰 가능한 contract를 뽑을 수 있다.</p>
            <p><strong>전제·조건:</strong> 지정한 커밋에서 비교와 점검에 쓰는 작업 공간을 살폈다. 파일이 있다는 사실만으로 올바른 구현인지, 현재도 실행되는지 알 수 없다.</p>
            <p><strong>근거 범위:</strong> 이 절에서 비교 대상으로 삼은 Python 코드의 위치와 해당 버전에서 확인한 범위를 뒷받침한다.</p>
            <p><strong>비주장:</strong> Python의 출력이 언제나 정답인 것은 아니다. 이 코드가 원래 Claude Code의 소스이거나 Rust와 내부 클래스 및 항목까지 같아야 한다는 뜻도 아니다. 모의 실행 결과가 일치해도 실제 작업의 품질은 별도로 확인한다.</p>
          </div>
        </CitationBlock>
      </div>
    </section>
  );
}
