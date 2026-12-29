import ShortExplainer from "@/components/viz/ShortExplainer";
import { DIFF, JOIN, MISS, CLEAN, RESULT, SOURCE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import type { ProjectMeta } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation-block";
import RethEip4844Locator, {
  RethEip4844MapReturn,
} from "../reth-eip4844/RethEip4844Locator";
import BlobReorgTraceViz from "./BlobReorgTraceViz";
import TrackerReplaceViz from "./TrackerReplaceViz";
import { codeRefs } from "./codeRefs";
import { rethBlobReorgReleaseTree } from "./fileTree";

const PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
};

function CodeLink({
  codeKey,
  label,
  open,
}: {
  codeKey: keyof typeof codeRefs;
  label: string;
  open: (key: string, ref: (typeof codeRefs)[string]) => void;
}) {
  return (
    <div className="not-prose flex flex-wrap items-center gap-2">
      <CodeViewButton onClick={() => open(codeKey, codeRefs[codeKey])} />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export default function ModernBlobReorgRelease() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-3xl font-bold">블록 100에서 빠진 거래 T₀는 어떻게 대기열로 돌아올까?</h2>
        <BlobReorgTraceViz />
        <p className="text-lg leading-8">
          블록 100에 들어간 거래 T₀가 대기열에서 빠졌다. 잠시 뒤 같은 높이에서 100′이 기준 블록이 됐다. 100′에는 T₀가 없다. 노드가 이 거래를 다시 받으려면 이전 블록에 없는 자료가 하나 더 필요하다.
        </p>
        <RethEip4844Locator current="reth-blob-reorg-release" />
        <p className="text-lg leading-8">이전 블록의 본문에서 서명한 거래 T₀를 읽을 수 있다. 블롭 원문을 담은 사이드카 S₀는 이 노드의 저장소인 BlobStore에서 거래 해시 H₀로 찾는다. T₀와 S₀, H₀, 블록 100과 100′, 101은 계산을 따라가기 위한 예시다.</p>
        <p className="leading-7">기준 체인이 이렇게 다른 갈래로 바뀌는 일을 체인 재구성(reorg)이라고 한다. Reth v2.8.1에서 블롭 거래를 다시 등록할 수 있는지는 먼저 <code>get_blob(H₀)</code>가 S₀를 돌려주는지에 달렸다. 자료가 없거나 읽지 못하면 이 경로에서 T₀를 후보로 만들 수 없다.</p>
        <ContentBoundary article="reth-blob-reorg-release" />
      </section>

      <section id="old-new" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">새 갈래에 남지 않은 거래만 고른다</h2>
        <ShortExplainer spec={DIFF} />
        <p>
          <code className="break-all">CanonStateNotification::Reorg</code> 알림에는 이전 갈래와 새 갈래가 함께 담겨 있다. Reth는 새 갈래에 든 거래 해시를 모아 집합을 만든다. 이전 갈래의 거래 중 이 집합에 없는 것만 고른다. T₀의 해시 H₀가 새 집합에 없으므로 T₀가 <code className="break-all">pruned_old_transactions</code>에 들어갈 후보가 된다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px text-sm sm:grid-cols-3">
          {[
            ["이전 블록 100", "{H₀} · T₀가 들어 있다."],
            ["새 블록 100′", "{} · H₀가 없다."],
            ["이전 집합에서 새 집합을 뺀 결과", "{H₀} · T₀를 다시 검사할 수 있다."],
          ].map(([title, detail]) => (
            <div key={title} className="bg-background p-4">
              <strong className="block text-primary">{title}</strong>
              <span className="mt-2 block break-keep text-muted-foreground">{detail}</span>
            </div>
          ))}
        </div>
        <p>
          이 차집합은 재검사할 후보를 고르는 데 쓴다. 새 갈래의 끝 블록에서는 계정의 거래 순번인 논스와 잔액, 기본 수수료가 달라졌을 수 있다. 대기열 정책도 달라질 수 있어 이전에 유효하던 거래가 다시 등록된다는 보장은 없다.
        </p>
      </section>

      <section id="reinsert" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">거래 본문에 이 노드가 보관한 사이드카를 붙인다</h2>
        <ShortExplainer spec={JOIN} />
        <p>
          일반 거래는 이전 블록 본문의 거래와 보낸 사람 정보로 대기열에 넣을 후보를 다시 만들 수 있다. 블롭 거래의 본문에는 블롭 원문이 빠져 있다.
          </p>
          <p>Reth는 <code>pool.get_blob(H₀)</code>로 S₀를 읽고 <code className="break-all">try_from_eip4844(T₀, S₀)</code>를 호출한다. 코드 주석을 보면 자료를 다시 붙이는 이유가 나온다. 다른 노드에 보낼 형태로 거래를 변환했을 때의 길이를 정확히 구해야 하기 때문이다.
        </p>
        <TermBreakdown
          title="자료가 오는 곳과 다시 검사하는 곳"
          items={[
            {
              term: "이전 블록 본문",
              description: "서명한 거래 T₀와 보낸 사람 정보를 얻는다.",
              boundary: "본문에는 블롭의 바이트와 KZG 증명이 들어 있지 않다.",
            },
            {
              term: "노드의 BlobStore",
              description: "H₀로 이전에 검증해 저장한 사이드카 S₀를 찾는다.",
              boundary: "버전이 붙은 해시만으로는 저장소에 없는 원문을 되살릴 수 없다.",
            },
            {
              term: "거래 대기열",
              description: "T₀와 S₀를 결합한 후보를 새 갈래의 끝 블록에 맞춰 다시 검사한다.",
              boundary: "원래 이 노드에서 보냈는지 외부에서 받았는지 알 수 없어 외부 거래로 넣는다.",
            },
          ]}
        />
        <CodeLink
          codeKey="reorg-maintain"
          label="Reth v2.8.1 · 빠진 거래 선택과 get_blob 조회, 상태 갱신과 재등록"
          open={sidebar.open}
        />
      </section>

      <section id="missing-sidecar" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">사이드카 S₀를 찾지 못하면 어떤 일이 생길까?</h2>
        <ShortExplainer spec={MISS} />
        <p>
          체인 재구성을 처리하는 코드가 <code className="break-all">get_blob(H₀).ok().flatten()</code>을 호출한다. 자료가 없어 <code>None</code>을 받든 저장소 오류가 나든 이 자리에서는 같은 결과가 나온다. 다음 <code>filter_map</code>은 T₀를 재등록 목록에서 뺀다. 이 함수는 다른 노드에 S₀를 다시 요청하거나 빈 사이드카를 만들어 붙이지 않는다.
        </p>
        <p>
          앞 글에 나온 거래 검증 함수에는 별도의 <code>Missing</code> 처리가 있다. 사이드카를 새로 받지 못했을 때 <code className="break-all">blob_store.contains(H₀)</code>로 이미 검증한 자료가 있는지 확인한다.
          </p>
          <p>자료가 있으면 계속 검사한다. 존재를 확인할 수 없으면 <code className="break-all">MissingEip4844BlobSidecar</code>로 거절한다. 여기서는 별도 영수증을 확인하지 않는다.
        </p>
        <CodeLink
          codeKey="validate-missing"
          label="Reth v2.8.1 · Missing일 때 저장소 확인과 거절 사유"
          open={sidebar.open}
        />
      </section>

      <section id="update-order" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">새 갈래의 상태부터 반영하고 거래를 다시 검사한다</h2>
        <TrackerReplaceViz />
        <p>
          먼저 <code className="break-all">on_canonical_state_change</code>로 새 갈래의 끝 블록과 다음 블록의 예상 기본 수수료, 블롭 수수료와 바뀐 계정을 대기열에 반영한다. 새 갈래에 이미 들어간 거래도 대기열에서 뺀다.
          </p>
          <p>그런 다음 <code className="break-all">add_external_transactions</code>에 T₀를 넘긴다. 이 순서를 지켜야 새 기준 상태로 T₀를 다시 검사할 수 있다.
        </p>
        <div className="not-prose border-y border-border py-5">
          <ol className="grid gap-3 text-sm sm:grid-cols-3">
            {[
              ["01", "상태 갱신", "새 끝 블록, 수수료와 계정, 이미 포함된 거래를 반영한다."],
              ["02", "재등록", "T₀와 S₀를 한데 묶은 후보를 외부 거래로 받는다."],
              ["03", "기록 교체", "높이 100의 기록을 100′의 내용으로 바꾼다."],
            ].map(([number, title, detail]) => (
              <li key={number} className="border border-border p-4">
                <span className="font-mono text-[9px] font-black text-primary">{number}</span>
                <strong className="mt-1 block">{title}</strong>
                <span className="mt-2 block break-keep text-xs leading-5 text-muted-foreground">
                  {detail}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <p>
          블록마다 블롭 거래를 기록하는 추적기도 높이 100의 목록 <code>[H₀]</code>를 100′의 빈 목록으로 바꾼다. 예전 기록을 그대로 두면 100′이 확정됐을 때 아직 대기 중인 T₀의 S₀를 잘못 지울 수 있다.
        </p>
      </section>

      <section id="finality" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">블록 101에 다시 들어간 거래의 자료는 언제 지울까?</h2>
        <ShortExplainer spec={CLEAN} />
        <p>
          이제 T₀가 블록 101에 다시 들어갔다고 하자. 추적기는 <code>101 → [H₀]</code>를 기록한다. 최종 확정 높이가 101에 이르면 <code className="break-all">on_finalized_block(101)</code>이 H₀를 <code>Finalized</code>로 넘긴다. 대기열 관리 코드가 <code>delete_blobs</code>를 호출한 뒤 별도 작업에서 <code>cleanup_blobs</code>를 실행한다.
        </p>
        <p>
          거래가 블록에 들어가지 못한 채 오래 대기한다면 노드가 정한 보관 기한과 대상 조건에 따라 오래된 거래를 빼면서 사이드카도 지운다. 두 경우 모두 이 노드가 자료를 보관하는 기간을 다룬다. 합의 계층이 블롭을 제공할 기간이나 영구 보관소의 보존 기간은 따로 정한다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeLink
            codeKey="tracker"
            label="Reth v2.8.1 · 같은 높이의 기록을 바꾸고 확정한 거래 해시를 내보내는 곳"
            open={sidebar.open}
          />
          <CodeLink
            codeKey="finality-maintain"
            label="Reth v2.8.1 · delete_blobs 호출 뒤 별도 작업에서 정리하는 과정"
            open={sidebar.open}
          />
        </div>
      </section>

      <section id="failure-boundaries" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">다시 만든 후보 수와 실제 등록 건수는 다를 수 있다</h2>
        <ShortExplainer spec={RESULT} />
        <TermBreakdown
          title="접수 결과와 보관 기간이 달라지는 네 지점"
          items={[
            {
              term: "저장소 누락과 조회 오류",
              description: "두 경우 모두 S₀를 붙일 수 없어 이 경로의 후보 목록에서 T₀가 빠진다.",
              boundary: "이 함수 안에서 자료를 다시 내려받거나 자동으로 복구하지 않는다.",
            },
            {
              term: "재구성 실패",
              description: "try_from_eip4844가 실패하면 filter_map이 T₀를 제외한다.",
              boundary: "예전 블록에 들어갔던 거래라도 후보를 만들 수 있어야 다시 검사한다.",
            },
            {
              term: "재등록 거절",
              description: "add_external_transactions는 새 상태에 맞춰 대기열의 접수 규칙을 다시 적용한다.",
              boundary: "재등록 지표는 만든 후보 수를 센다. 최종적으로 등록한 수는 이보다 적을 수 있다.",
            },
            {
              term: "추적 기록 교체 누락",
              description: "기준 체인이 바뀐 뒤 같은 높이의 기록을 새 갈래의 내용으로 바꿔야 확정할 때 정리할 자료를 가릴 수 있다.",
              boundary: "같은 높이에 이전 목록과 새 목록을 동시에 남기지 않는다.",
            },
          ]}
        />
      </section>

      <section id="source" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">Reth v2.8.1의 코드로 어디까지 확인할 수 있을까?</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock
          type="code"
          citeKey={1}
          source="Reth v2.8.1 · d763342fa185 · transaction-pool maintenance"
          href="https://github.com/paradigmxyz/reth/blob/d763342fa185e4e90ee79dc65f6a5706168b0bcb/crates/transaction-pool/src/maintain.rs"
        >
          <p>
            두 갈래의 거래 집합을 비교하고 BlobStore에서 자료를 찾은 뒤 거래를 다시 구성하는 과정을 확인했다. 새 상태의 반영과 추적 기록 교체, 확정 후 정리도 살폈다.
          </p>
          <p>
            2026-10-23에 공개한 Reth v2.8.1의 커밋 <code className="break-all">d763342fa185e4e90ee79dc65f6a5706168b0bcb</code>을 기준으로 삼았다.
          </p>
          <p>
            이 코드에는 별도로 확인하는 사이드카 저장 영수증이나 기록 세대 번호가 없다. 자료가 없을 때 다른 노드에 재요청하는 동작도 없다.
          </p>
          <p>
            여기서 확인한 범위는 실행 노드 안의 거래 대기열이다. 합의 계층이 자료를 제공할 수 있는지, 다른 노드에서 다시 받는 데 시간이 얼마나 걸릴지, 자료를 영구 보관하는지는 보장할 수 없다.
          </p>
          <p>
            실제 체인 변경 빈도와 get_blob 조회 시간, 재등록 성공률과 파일 정리 시간은 대상 환경에서 아직 측정하지 않았다.
          </p>
        </CitationBlock>
      </section>

      <RethEip4844MapReturn current="reth-blob-reorg-release" />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ reth: rethBlobReorgReleaseTree }}
        projectMetas={PROJECT_META}
      />
    </article>
  );
}
