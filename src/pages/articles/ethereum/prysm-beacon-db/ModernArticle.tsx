import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmBeaconDBLocator, { PrysmBeaconDBMapReturn } from "./PrysmBeaconDBLocator";
import CacheFlagViz from "./viz/CacheFlagViz";
import PruneCancelViz from "./viz/PruneCancelViz";
import PrysmBeaconDBFlowViz from "./viz/PrysmBeaconDBFlowViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DB_CASE, DB_CHECK, DB_COMMIT, DB_FAIL, DB_PREPARE, DB_PRUNE, DB_READS, DB_SEPARATE, DB_SRC } from "./viz/sectionHeads.shorts";

const fixture = [
  ["블록 A", "root 0x8a…31", "slot 64 · parent 0x10…aa"],
  ["블록 B", "root 0x2f…b9", "slot 64 · parent 0x10…aa"],
  ["root로 조회", "원본 하나", "root → encode한 블록"],
  ["slot으로 조회", "후보 둘", "64 → {A root, B root}"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <PrysmBeaconDBLocator />

      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">어디까지 한 번에 저장되는가</h2>
        </div>
        <PrysmBeaconDBFlowViz />
        <p className="max-w-3xl break-keep text-base leading-7 text-muted-foreground">
            같은 slot 64에 서로 경쟁하는 블록 두 개가 들어왔다. Prysm은 둘 다 다시 찾을 수 있게 어떻게 저장하고, 블록·색인(index)·상태(state)·finalized checkpoint 가운데 어디까지를 쪼개지지 않는 한 번의 변경으로 묶을까?
          </p>
        <p className="text-lg leading-8">
          답부터 말하면 한꺼번에 남거나 한꺼번에 빠지는 범위(원자성)는 BeaconDB 전체가 아니라 <strong><code>db.Update</code>에 넘긴 함수(callback) 하나</strong>다. <code>SaveROBlocks</code>는 블록 원본과 slot·parent 색인을 함께 쓰지만, 상태와 finalized checkpoint는 다른 함수가 저마다 다른 transaction(한 묶음의 쓰기)으로 저장한다.
        </p>
        <p>
          앞의 <Link to="/cs/blockchain/prysm-sync#owner">동기화 글</Link>에서는 blockchain receiver가 검증과 저장을 요청하는 주체라는 것을 확인했다. 여기서는 그 요청이 DB 안에서 어떤 key/value와 transaction으로 나뉘는지만 본다. 어느 가지가 head(지금의 끝 블록)인지는 <Link to="/cs/blockchain/prysm-forkchoice#overview">가지 선택</Link>이 정하고, 운영 환경의 backup·disk·보관 기간 정책은 별도 실무 글에서 다룬다.
        </p>
        <ContentBoundary article="prysm-beacon-db" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">slot 64에 들어온 블록 두 개</h2>
        <ShortExplainer spec={DB_CASE} />
        <p>
          slot(블록이 제안되는 시간 칸) 64와 줄여 적은 root 두 개는 저장 모양을 보려고 만든 설명용 값이어서, <code>0x8a…31</code>과 <code>0x2f…b9</code>는 실제 mainnet의 block hash가 아니다. 눈여겨볼 것은 역할의 차이다. 블록 내용에서 계산한 식별값인 root는 원본 하나를 가리키고, slot은 같은 시각에 제안된 후보를 묶어 찾는 기준이 된다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="같은 slot의 경쟁 블록 두 개">
          {fixture.map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="prepare" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">쓰기 전에 미리 계산한다</h2>
        <ShortExplainer spec={DB_PREPARE} />
        <p>
          <code>SaveROBlocks</code>는 쓰기 transaction부터 열지 않는다. <code>prepareBlockBatch</code>가 먼저 블록마다 root, slot·parent 색인에 넣을 값, 저장할 표현(본문을 줄인 blinded 블록이나 전체 블록), 그것을 바이트로 바꾼(encode) 결과를 만든다. 소스 주석도 비싼 값은 transaction 밖에서 미리 계산한다고 밝힌다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch" aria-label="블록 묶음(batch)을 준비하는 순서">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">INPUT</span><strong className="mt-2 block text-sm">ROBlock A · B</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">이미 계산한 root를 함께 받는다.</p></div>
          <div className="hidden items-center bg-background px-3 text-primary sm:flex" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">PREPARE</span><strong className="mt-2 block text-sm">slot · parent indices</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">조회 key와 root value를 만든다.</p></div>
          <div className="hidden items-center bg-background px-3 text-primary sm:flex" aria-hidden>→</div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">ENCODE</span><strong className="mt-2 block text-sm">블록 바이트</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">실패하면 transaction을 열지 않는다.</p></div>
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Batch 준비" onClick={() => sidebar.open("prepare-block-batch", codeRefs["prepare-block-batch"])} />
          <CodeViewButton label="Store와 buckets" onClick={() => sidebar.open("kv-store", codeRefs["kv-store"])} />
        </div>
      </section>

      <section id="block-transaction" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">블록을 한 번에 저장하는 범위</h2>
        <ShortExplainer spec={DB_COMMIT} />
        <p>
          준비가 끝나면 <code>s.db.Update</code>가 한 번 열린다. 새 root마다 <code>blocksBucket.Put(root, enc)</code>로 원본을 bucket(DB 안의 이름 붙은 저장 칸)에 넣고, 같은 transaction 객체를 <code>updateValueForIndices</code>에 넘겨 slot·parent 색인을 고친다. callback이 오류를 돌려주면 bbolt의 쓰기 transaction은 commit(확정)되지 않는다.
        </p>
        <ExplainedFormula
          question="블록 한 개는 이 transaction에서 key와 value의 관계를 몇 개 바꿀까?"
          idea="Prysm v7.3.1의 blockIndices는 slot 색인과 parent-root 색인 두 개를 만든다. 여기에 원본 기록(primary record) 하나를 더하면 관계(mapping)는 셋이다."
          formula={String.raw`W_{\rm block}=1+2=3`}
          annotatedFormula={String.raw`W_{\rm block}=\underbrace{1}_{\text{root→block bytes}}+\underbrace{2}_{\text{slot·parent indices}}=3`}
          operations={[
            { expression: String.raw`1`, annotation: ["blocksBucket의 root→encode한 블록 한 건"] },
            { expression: String.raw`+2`, annotation: ["blockSlotIndicesBucket", "blockParentRootIndicesBucket"] },
            { expression: String.raw`=3`, annotation: ["블록 하나가 바꾸는 논리적 관계 수", "disk page를 쓰는 횟수와는 다름"] },
          ]}
          terms={[
            { symbol: "1", name: "Primary mapping", description: "블록 root에서 encode한 블록으로 가는 원본 기록이다." },
            { symbol: "2", name: "Secondary mappings", description: "slot과 parent root로 블록 root를 찾는 색인이다." },
            { symbol: "W_{\\rm block}", name: "Logical mappings", description: "여기서 읽은 판본의 소스에서 블록 한 건이 transaction 안에서 바꾸는 key/value 관계 수다." },
          ]}
          assumptions={[
            "Prysm v7.3.1의 blockIndices 구현을 기준으로 한다.",
            "같은 root가 이미 있으면 그 항목(entry)은 건너뛴다.",
            "관계가 셋이라고 해서 bbolt의 page write·fsync가 정확히 세 번이라는 뜻은 아니다.",
          ]}
          interpretation="블록 A와 B를 둘 다 새로 저장하면 논리적 관계를 최대 여섯 개 고친다. 묶음(batch) 전체가 같은 db.Update 안에 있어서, 뒤 블록의 색인 갱신이 실패하면 앞 블록의 DB 변경도 함께 commit되지 않는다."
        />
        <p>
          이 callback이 묶는 것은 블록 원본과 블록 색인 두 개까지다. 블록을 처리한 뒤의 상태(post-state)와 finalized checkpoint는 여기에 없으니, “블록이 저장됐으므로 같은 root의 상태와 checkpoint도 같은 시점에 보인다”는 결론은 이 함수만으로 끌어낼 수 없다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Block transaction" onClick={() => sidebar.open("save-block-batch", codeRefs["save-block-batch"])} />
        </div>
      </section>

      <section id="reads" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">root로 찾기, slot으로 찾기</h2>
        <ShortExplainer spec={DB_READS} />
        <p>
          <code>BlockRootsBySlot</code>이 돌려주는 것은 root 하나가 아니라 목록(<code>[][32]byte</code>)이어서, 같은 slot에서 경쟁하는 블록을 모두 남겨 둘 수 있다. 다만 이 목록은 저장소에서 후보를 찾은 결과일 뿐이고 A와 B 중 어느 쪽이 정식(canonical) head인지는 판정하지 않는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2" aria-label="root 조회와 slot 조회 비교">
          <div className="min-w-0 bg-background p-4"><span className="font-mono text-[9px] font-black text-primary">ROOT</span><strong className="mt-2 block text-sm">0x8a…31 → 블록 A</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">원본의 식별값을 알 때 원본 기록을 찾는다.</p></div>
          <div className="min-w-0 bg-background p-4"><span className="font-mono text-[9px] font-black text-primary">SLOT</span><strong className="mt-2 block text-sm">64 → A root · B root</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">같은 slot의 후보 root 목록을 읽기 transaction 한 번에 가져온다.</p></div>
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Slot으로 root 찾기" onClick={() => sidebar.open("read-block-roots-by-slot", codeRefs["read-block-roots-by-slot"])} />
        </div>
      </section>

      <section id="separate-transactions" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">상태와 checkpoint는 따로 확정된다</h2>
        <ShortExplainer spec={DB_SEPARATE} />
        <p>
          상태와 checkpoint는 블록 transaction에 딸려 가는 항목이 아니다. <code>SaveStates</code>는 상태를 바이트로 미리 encode한 뒤 자기 <code>db.Update</code>를 열어 상태의 slot 색인과 <code>stateBucket</code>을 고친다. <code>SaveFinalizedCheckpoint</code> 역시 상태나 상태 요약(state summary)이 있는지 확인하고 나서 자기 <code>db.Update</code>에서 checkpoint와 finalized-root 색인을 고치므로, 세 함수의 쓰기는 저마다 따로 확정되는 셈이다.
        </p>
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">함수</th><th className="p-3">함께 commit되는 것</th><th className="p-3">들어 있지 않은 것</th></tr></thead>
            <tbody>
              {[
                ["SaveROBlocks", "블록 바이트 · slot 색인 · parent 색인", "상태 · checkpoint"],
                ["SaveStates", "상태 바이트 · 상태 slot 색인", "블록 · checkpoint"],
                ["SaveFinalizedCheckpoint", "checkpoint · finalized block root", "새 블록·상태 저장"],
              ].map(([fn, together, outside]) => <tr key={fn} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{fn}</td><td className="p-3">{together}</td><td className="p-3 text-muted-foreground">{outside}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>
          그래서 상위의 blockchain service가 블록은 저장하고 상태는 저장하기 전에 종료되면 두 함수 사이의 중간 상태가 남을 수 있다. 어떤 순서로 불러 복구하고 다시 실행하는지는 저장 함수 셋이 함께 쓰는 transaction에서 알 수 있는 것이 아니다. 상위 작업 흐름과, 같은 요청을 다시 해도 결과가 같아야 한다는 약속(idempotency)을 따로 확인해야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="State transaction" onClick={() => sidebar.open("save-states", codeRefs["save-states"])} />
          <CodeViewButton label="Checkpoint transaction" onClick={() => sidebar.open("save-finalized-checkpoint", codeRefs["save-finalized-checkpoint"])} />
        </div>
      </section>

      <section id="cache-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">저장이 취소되면 cache는 어떻게 될까</h2>
        <CacheFlagViz />
        <p>
          cache는 DB를 다시 읽지 않으려고 메모리에 올려 두는 사본이다. <code>SaveROBlocks</code>는 <code>cache</code> 인자가 true일 때만 <code>db.Update</code> 호출이 돌아온 뒤 <code>updated</code>가 true인 항목을 블록 cache에 넣는다. <code>cache</code>가 false면 그 자리에서 <code>err</code>를 그대로 돌려주므로, 아래의 위험은 cache를 요청한 호출에서만 생긴다.
        </p>
        <p>
          문제는 현재 v7.3.1 코드가 cache를 요청받은 경우 <code>err</code>가 nil인지 확인하기 전에 cache 반복문으로 들어간다는 점이다. 묶음 앞쪽 항목이 <code>updated=true</code>가 된 다음 뒤쪽 항목에서 오류가 나면, bbolt transaction은 되돌려지지만(rollback) 앞쪽 항목의 표시는 남을 수 있다.
        </p>
        <div className="not-prose border-l-2 border-amber-500/70 bg-amber-500/5 p-4">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-300">소스에서 확인한 위험 경계</p>
          <p className="mt-2 break-keep text-sm leading-6">“DB commit이 성공한 뒤에만 cache가 채워진다”는 강한 불변식(항상 지켜지는 조건)은 소스만으로 증명되지 않는다. cache에만 있는 블록이 실제로 읽히는지, 어떤 입력에서 이런 오류가 나는지는 일부러 오류를 넣어 보는 별도 시험(fault-injection test)이 필요하다.</p>
        </div>
        <p>
          그러니 “commit 뒤에 cache에 올린다”는 설명을 그대로 사실로 둘 수는 없다. process를 다시 시작하면 cache는 사라지므로, DB와 cache가 어긋났는지 살필 때는 같은 요청을 다시 실행하면서 cache에서 찾았는지(cache hit)와 DB에 있는지를 함께 봐야 한다.
        </p>
      </section>

      <section id="pruning" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">오래된 기록 지우기</h2>
        <ShortExplainer spec={DB_PRUNE} />
        <p>
          오래된 기록을 덜어 내는 일(pruning)은 <code>DeleteHistoricalDataBeforeSlot</code>이 맡는다. 기준(cutoff) 이전의 slot·root 쌍을 먼저 읽은 다음, 고른 블록과 거기에 딸린 기록을 쓰기 transaction 하나에서 지운다.
        </p>
        <p>
          딸린 기록이란 finalized-root 색인, 상태와 그 요약, validator hash를 말한다. 같은 <code>db.Update</code> callback은 이어서 블록·상태의 slot 색인과 process 안의 cache까지 정리하는데, 그래서 slot 색인 삭제도 앞의 삭제와 함께 commit된다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="오래된 기록을 지울 때의 범위와 남는 것">
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">선택</span><strong className="mt-2 block text-sm">slot·root 쌍</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">별도의 읽기 경로에서 묶음을 정한다.</p></div>
          <div className="min-w-0 bg-background p-4"><span className="text-[9px] font-bold text-muted-foreground">삭제</span><strong className="mt-2 block text-sm">블록 · 상태 · 색인</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">db.Update callback 하나에서 정리한다.</p></div>
          <div className="min-w-0 bg-background p-4 ring-2 ring-inset ring-primary"><span className="text-[9px] font-bold text-primary">별도 과제</span><strong className="mt-2 block text-sm">payload envelope</strong><p className="mt-2 text-xs leading-5 text-muted-foreground">key가 payload block hash라 이 반복문으로는 지울 수 없다.</p></div>
        </div>
        <p>
          빠지는 것도 있다. Gloas의 execution payload envelope(실행 payload를 담은 기록)는 beacon block root가 아니라 execution payload block hash를 key로 쓴다. 소스에도 보조 색인이나 cursor로 훑는 방식 같은 별도의 pruning 방법이 필요하다는 TODO가 남아 있어서, “historical prune이 관련 객체를 모두 지운다”고 넓혀 말하면 안 된다.
        </p>
        <PruneCancelViz />
        <p>
          하나 더 있다. callback이 도는 중에 context 취소(호출한 쪽의 그만두라는 신호)를 만나면 현재 코드는 오류가 아니라 <code>nil</code>을 돌려준다. 이미 지운 항목이 있는 시점이라면 거기까지의 삭제가 commit될 수 있고, 뒤에 있는 slot 색인·cache 정리는 실행되지 않는다. 이 장애 경로도 조건을 고정한 시험이 필요한 곳이다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton label="Historical prune" onClick={() => sidebar.open("delete-history", codeRefs["delete-history"])} />
        </div>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">중간에 멈추면 어디까지 남을까</h2>
        <ShortExplainer spec={DB_FAIL} />
        <p>
          같은 실패라도 어느 자리에서 났는지에 따라 DB에 남는 것이 다르다. 아래 표에서는 소스로 확인되는 동작과, 그것만으로는 장담할 수 없는 것을 나란히 놓았다.
        </p>
        <div className="not-prose overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-border"><th className="p-3">상황</th><th className="p-3">소스로 확인되는 동작</th><th className="p-3">장담할 수 없는 것</th></tr></thead>
            <tbody>
              {[
                ["블록 encode 실패", "db.Update를 열기 전에 반환", "묶음 일부가 DB에 기록됐다는 주장"],
                ["블록 색인 갱신 실패", "SaveROBlocks의 쓰기 transaction을 rollback", "cache까지 반드시 비어 있다는 보장"],
                ["블록 commit 뒤, 상태 저장 전 실패", "블록 transaction과 상태 transaction 사이의 상태가 남을 수 있음", "전체를 모두 저장하거나 모두 버리는 commit"],
                ["slot 64 조회", "db.View 한 번에서 root 목록 반환", "정식 head 선택"],
                ["prune 중 context 취소", "현재 callback에는 nil을 반환하는 경로가 있음", "모든 색인 정리의 완료"],
                ["Gloas payload envelope", "현재의 slot·root 반복에서 제외", "자동 삭제와 용량 회수"],
              ].map(([situation, behavior, unknown]) => <tr key={situation} className="border-b border-border/70"><td className="p-3 font-mono text-xs text-primary">{situation}</td><td className="p-3">{behavior}</td><td className="p-3 text-muted-foreground">{unknown}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">어디서 확인했나</h2>
        <ShortExplainer spec={DB_SRC} />
        <p>
          함수가 어떻게 움직이는지는 Prysm의 소스에서, transaction의 약속은 그 아래의 저장 엔진 bbolt에서 확인한다. 어느 판본을 읽었고 어디까지 말할 수 있는지는 아래에 적었다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <a id="paper-prysm-beacon-db-source" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/beacon-chain/db/kv" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · Implementation</span>
            <strong className="mt-2 block break-keep text-sm leading-6">OffchainLabs Prysm v7.3.1 · 96d418cd</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">SaveROBlocks, BlockRootsBySlot, SaveStates, SaveFinalizedCheckpoint와 historical pruning의 실제 transaction 경계를 확인했다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> 이 release 소스의 동작이며, 다른 client나 앞으로의 schema에 넓혀 적용하지 않는다.</p>
          </a>
          <a id="paper-bbolt-contract" href="https://github.com/etcd-io/bbolt/tree/v1.4.3" target="_blank" rel="noreferrer" className="min-w-0 bg-background p-4 hover:bg-muted/30">
            <span className="font-mono text-[10px] font-black text-primary">O · Storage engine</span>
            <strong className="mt-2 block break-keep text-sm leading-6">etcd-io bbolt v1.4.3</strong>
            <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">View·Update transaction, 그리고 callback이 오류를 돌려주면 rollback된다는 저장 엔진의 약속을 확인하는 기준이다.</p>
            <p className="mt-2 break-keep text-xs leading-5"><strong>범위:</strong> Prysm의 호출 순서·cache·checkpoint·pruning이 올바른지까지 자동으로 보장하지는 않는다.</p>
          </a>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={DB_CHECK} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>slot 64의 색인이 A와 B 중 하나만 저장하면 안 되는 까닭은 무엇일까? <strong>(답: slot은 정식 블록을 가리키는 식별값이 아니라 같은 slot의 후보를 찾는 조회 기준이고, 경쟁하는 블록 둘은 서로 다른 root의 원본을 가질 수 있기 때문이다.)</strong></li>
          <li><code>SaveROBlocks</code>에서 한 번에 commit되는 범위는 어디까지일까? <strong>(답: 블록 원본 바이트와 slot·parent 색인까지다. 상태와 checkpoint는 다른 transaction이다.)</strong></li>
          <li>지금의 소스만 보고 cache가 DB보다 먼저 보이는 일은 없다고 단정할 수 없는 까닭은 무엇일까? <strong>(답: 묶음 항목의 updated 표시는 callback 안에서 켜지는데, cache 인자가 true인 호출에서는 db.Update가 오류를 돌려줘도 cache 반복문 앞에서 err를 검사하지 않기 때문이다.)</strong></li>
          <li>historical pruning이 관련 자료를 모두 정리한다고 말할 수 없는 까닭은 무엇일까? <strong>(답: Gloas payload envelope는 다른 key를 써서 지금의 반복문에서 빠지고, context 취소 경로의 일부 commit과 색인 정리도 실험으로 확인해야 하기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmBeaconDBMapReturn />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ prysm: prysmTree }}
        projectMetas={{
          prysm: {
            id: "prysm",
            label: "Prysm · Go",
            badgeClass: "bg-violet-500/10 border-violet-500 text-violet-700",
          },
        }}
      />
    </article>
  );
}
