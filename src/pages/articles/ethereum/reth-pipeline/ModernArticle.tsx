import ShortExplainer from "@/components/viz/ShortExplainer";
import { ORDER, BATCH, STAGE, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import RethPipelineLocator, { RethPipelineMapReturn } from "./RethPipelineLocator";
import { rethPipelineTree } from "./fileTree";
import { RETH_PIPELINE_PROJECT_META, rethPipelineCodeRefs } from "./modernCodeRefs";
import RethPipelineViz from "./viz/RethPipelineViz";
import CommitCrashViz from "./viz/CommitCrashViz";
import UnwindOrderViz from "./viz/UnwindOrderViz";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">동기화를 멈췄다가 다시 켜면 몇 번 블록부터 읽을까?</h2>
        <RethPipelineViz />
        <p className="text-lg leading-8">노드가 99번 블록까지 저장했다. 100번부터 250번까지 채우다가 껐다면 다시 켰을 때 어디부터 이어갈까? 64개씩 처리해서 첫 묶음을 저장했다면 164번부터다. 저장을 마치지 못했다면 100번부터다.</p>
        <RethPipelineLocator current="reth-pipeline" />
        <p className="leading-7">Reth는 과거 블록을 채우는 일을 여러 단계로 나눈다. 각 단계에서 마지막으로 저장한 지점을 체크포인트라고 한다. 다음에 처리할 범위는 이 지점과 앞 단계에서 확보한 자료에 따라 달라진다.</p>
        <p className="text-sm text-muted-foreground">이 글에서 99와 250, 한 번에 처리하는 64개는 범위를 계산하려고 정한 예다. 실제 체인의 높이나 노드의 기본 설정값은 따로 확인해야 한다.</p>
      </section>

      <section id="order" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록 본문을 227번까지 모았다면 보낸 사람은 어디까지 찾을까?</h2>
        <ShortExplainer spec={ORDER} />
        <div className="not-prose overflow-x-auto border-y border-border"><table className="w-full min-w-[48rem] border-collapse text-left text-xs leading-5"><thead><tr className="text-muted-foreground"><th className="px-3 py-3">구간</th><th className="px-3 py-3">v2.8.1 기본 순서</th><th className="px-3 py-3">만드는 자료</th></tr></thead><tbody>{[
          ["자료 수집", "ERA1(선택) → Headers → Bodies", "검사를 마친 블록 머리글과 본문"],
          ["거래 실행", "Sender Recovery → Execution → sender pruning(선택)", "보낸 사람, 상태 변경과 영수증"],
          ["상태 루트 계산", "Merkle unwind → Account Hashing → Storage Hashing → Merkle execute", "해시한 상태와 상태 루트"],
          ["조회와 보관", "Transaction Lookup → Storage History → Account History → Prune → Finish", "색인과 이력, 마지막으로 저장한 지점"],
        ].map((row) => <tr key={row[0]} className="border-t border-border">{row.map((cell) => <td key={cell} className="px-3 py-3">{cell}</td>)}</tr>)}</tbody></table></div>
        <p>머리글은 250번까지 받았어도 블록 본문이 227번까지만 있으면 거래를 보낸 사람도 거기까지만 찾을 수 있다. 보낸 사람을 180번까지 찾았다면 실행에 쓸 수 있는 자료는 180번까지다. 단계마다 저장한 지점이 다른 것은 자연스럽다.</p>
        <p>실행기가 목표를 고르는 코드는 <code>self.max_block.or(previous_stage)</code>다. 최대 블록 번호를 설정하면 그 값을 우선한다. 따로 정하지 않으면 첫 단계에는 앞 단계가 없고, 둘째 단계부터는 바로 앞 단계가 저장한 지점을 목표로 삼는다.</p>
        <p>체크포인트는 이 단계의 결과와 진도를 어디까지 저장했는지 나타낸다. 합의로 확정한 지점이나 네트워크에서 들은 최신 블록, 메모리에서만 계산한 위치와 구별해야 한다.</p>
      </section>

      <section id="batch" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">99번 다음부터 64개씩 처리하면 세 번째에는 23개가 남는다</h2>
        <ShortExplainer spec={BATCH} />
        <div className="not-prose border-y border-border py-4"><div className="grid gap-3 sm:grid-cols-3">{[
          ["1차", "100..163", "99에서 64개 전진"], ["2차", "164..227", "163에서 64개 전진"], ["3차", "228..250", "목표까지 23개"],
        ].map(([title, range, detail]) => <div key={title} className="border border-border p-4"><span className="text-[9px] font-bold text-muted-foreground">{title}</span><strong className="mt-2 block text-sm text-primary">{range}</strong><p className="mt-2 text-xs text-muted-foreground">{detail}</p></div>)}</div></div>
        <pre className="not-prose overflow-x-auto border-y border-border bg-muted/20 p-4 text-[11px] leading-5"><code>{`// 마지막으로 저장한 블록 다음에서 시작한다.
start = checkpoint.block_number + 1

// 목표와 한 번의 처리 한도 중 가까운 지점을 고른다.
end = min(target, checkpoint.block_number + threshold)

// 예: c=99, t=250, threshold=64
range = 100..=163`}</code></pre>
        <p>첫 묶음은 100번과 163번을 포함해 64개다. Reth v2.8.1의 <code>ExecInput::next_block_range_with_threshold</code>가 이 범위를 계산한다. 입력이 부족하거나 검사에 실패해 오류를 반환한 경우에는 계산해 둔 끝 번호를 새 체크포인트로 쓰지 않는다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("next-block-range", rethPipelineCodeRefs["next-block-range"])} /><span className="text-xs text-muted-foreground">stage.rs L74–84 · 한 번에 처리할 범위</span></div>
      </section>

      <section id="commit" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">처리 결과와 마지막 블록 번호를 함께 저장한다</h2>
        <CommitCrashViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">{[
          ["01", "쓰기 준비", "읽고 쓸 수 있는 트랜잭션을 연다."], ["02", "stage.execute", "이 묶음을 처리한 결과를 쓴다."], ["03", "save_stage_checkpoint", "실제로 끝낸 블록 번호를 적는다."], ["04", "provider.commit", "결과와 진행 지점을 함께 공개한다."],
        ].map(([step, title, body]) => <div key={step} className="bg-background p-4"><span className="text-[9px] font-bold text-primary">{step}</span><strong className="mt-2 block text-sm">{title}</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div>
        <p>100번부터 163번까지 계산한 결과를 쓴 다음 163을 적는다. 두 기록은 같은 트랜잭션에 들어간다. 마지막에 커밋을 마쳐야 두 기록을 함께 읽을 수 있다. 결과만 163번까지 보이고 진도는 99번에 머무는 중간 상태는 이 절차에서 생기지 않는다.</p>
        <p><code>post_execute_commit</code>은 커밋 뒤에 호출하는 함수다. 체크포인트는 이미 저장됐다. 이 함수가 실패해도 앞서 확정한 데이터베이스 기록이 취소되지는 않는다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("execute-commit", rethPipelineCodeRefs["execute-commit"])} /><span className="text-xs text-muted-foreground">pipeline/mod.rs L486–554 · 목표 선택과 실행, 저장과 확정</span></div>
      </section>

      <section id="stage-api" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">단계가 돌려준 진행 지점은 누가 저장할까?</h2>
        <ShortExplainer spec={STAGE} />
        <pre className="not-prose overflow-x-auto border-y border-border bg-muted/20 p-4 text-[11px] leading-5"><code>{`trait Stage<Provider> {
    // 각 단계의 체크포인트를 구별할 식별자다.
    fn id(&self) -> StageId;

    // 필요한 외부 입력을 받았는지 확인한다.
    fn poll_execute_ready(&mut self, cx: &mut Context<'_>, input: ExecInput);

    // 범위를 처리하고 새 체크포인트를 돌려준다.
    fn execute(&mut self, provider: &Provider, input: ExecInput) -> ExecOutput;

    // 목표를 넘는 부분을 되돌린다.
    fn unwind(&mut self, provider: &Provider, input: UnwindInput) -> UnwindOutput;
}`}</code></pre>
        <p><code>Stage</code>는 각 단계가 구현하는 인터페이스다. 입력이 준비됐는지 확인하고 처리 결과를 쓴 뒤 새 체크포인트를 돌려준다. 그 값을 받아 저장하고 트랜잭션을 확정하는 쪽은 실행기다.</p>
        <p>위 코드는 역할을 보여 주려고 줄인 예다. 실제 v2.8.1의 선언에는 준비 여부와 오류를 나타내는 형식, 확정 뒤에 호출하는 함수가 더 있다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("stage-contract", rethPipelineCodeRefs["stage-contract"])} /><span className="text-xs text-muted-foreground">stage.rs L241–308 · Stage 인터페이스</span></div>
      </section>

      <section id="unwind" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">140번으로 돌아갈 때는 마지막 단계부터 거꾸로 처리한다</h2>
        <UnwindOrderViz />
        <p className="text-sm text-muted-foreground">두 갈래의 마지막 공통 블록이 140번이라고 하자. 그림은 조회와 보관 단계를 생략하고 다섯 단계만 보여 준다. 실제로는 맨 끝의 <code>Finish</code>부터 시작한다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">{["Merkle", "Execution", "Senders", "Bodies", "Headers"].map((stage, index) => <div key={stage} className="bg-background p-3"><span className="text-[9px] font-bold text-primary">{String(index + 1).padStart(2, "0")}</span><strong className="mt-2 block text-xs">{stage}</strong><p className="mt-2 text-[10px] leading-4 text-muted-foreground">진행 지점 → 140</p></div>)}</div>
        <p>앞 단계의 결과를 쓰는 뒤 단계부터 141번 이후를 되돌린다. 실행기는 각 단계의 <code>unwind</code>가 돌려준 체크포인트를 저장한 뒤 트랜잭션을 확정한다. 한 번에 140번에 이르지 못하면 같은 절차를 반복한다.</p>
        <p>먼저 오래된 자료를 어디까지 지웠는지 확인해야 한다. 정리 설정에 따라 필요한 자료가 이미 사라졌다면 140번까지 돌아가지 못할 수 있다. 실행기는 목표를 삭제 지점과 비교한다. 다음 글에서는 입력과 설정을 고정해 이 경계를 시험한다.</p>
        <div className="not-prose flex flex-wrap items-center gap-2"><CodeViewButton onClick={() => sidebar.open("unwind-order", rethPipelineCodeRefs["unwind-order"])} /><span className="text-xs text-muted-foreground">pipeline/mod.rs L365–420 · 삭제 지점 확인과 역순 복구</span><CodeViewButton onClick={() => sidebar.open("unwind-commit", rethPipelineCodeRefs["unwind-commit"])} /><span className="text-xs text-muted-foreground">pipeline/mod.rs L420–463 · 복구 지점 저장</span></div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth v2.8.1에서 처리 순서와 저장 시점을 확인한다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock source="Reth v2.8.1 release" citeKey={1} href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"><p>구현을 확인할 판본은 Reth v2.8.1이다.</p><p>개발 중인 브랜치의 동작이나 특정 노드의 처리량은 따로 확인해야 한다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · default stage set" citeKey={2} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/stages/stages/src/sets.rs"><p>기본 단계를 추가하는 순서와 선택할 수 있는 단계를 확인했다.</p><p>기능 설정이나 오래된 자료를 지우는 설정에 따라 일부 단계가 달라진다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Pipeline runner" citeKey={3} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/stages/api/src/pipeline/mod.rs"><p>최대 블록 번호와 앞 단계의 지점 중 무엇을 우선하는지, 진행 지점을 저장하고 확정한 뒤 어떻게 역순으로 되돌리는지 확인했다.</p><p>코드의 순서만으로 모든 파일 시스템과 데이터베이스의 장애에서 자료가 보존된다고 결론 내릴 수 없다.</p></CitationBlock>
        <CitationBlock source="Reth v2.8.1 · Stage API" citeKey={4} href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/stages/api/src/stage.rs"><p>단계 식별자와 입력 준비, 실행과 되돌리기, 저장 뒤 호출하는 함수의 역할을 확인했다.</p><p>본문에서 생략한 형식 매개변수와 오류 형식은 이 원문을 따른다.</p></CitationBlock>
      </section>

      <section id="review" className="not-prose border-y border-border py-5" aria-labelledby="reth-pipeline-review">
        <h2 id="reth-pipeline-review" className="mt-2 text-xl font-bold">99번에서 시작해 250번에 도달한 뒤 140번으로 돌아간다</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3"><li className="bg-background p-4"><strong className="block text-xs text-primary">01 · 범위</strong><span className="mt-2 block">왜 첫 묶음은 100번부터 163번까지일까?</span></li><li className="bg-background p-4"><strong className="block text-xs text-primary">02 · 저장</strong><span className="mt-2 block">결과와 새 진행 지점을 언제 함께 읽을 수 있을까?</span></li><li className="bg-background p-4"><strong className="block text-xs text-primary">03 · 복구</strong><span className="mt-2 block">기준 체인이 바뀌면 왜 뒤 단계부터 되돌릴까?</span></li></ol>
      </section>

      <RethPipelineMapReturn current="reth-pipeline" />
      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={rethPipelineCodeRefs} fileTrees={{ reth: rethPipelineTree }} projectMetas={RETH_PIPELINE_PROJECT_META} />
    </article>
  );
}
