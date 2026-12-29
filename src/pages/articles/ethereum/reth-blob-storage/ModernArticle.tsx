import ShortExplainer from "@/components/viz/ShortExplainer";
import { KEY, READ, SOURCE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import type { ProjectMeta } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation-block";
import RethEip4844Locator, {
  RethEip4844MapReturn,
} from "../reth-eip4844/RethEip4844Locator";
import BlobStoreTraceViz from "./BlobStoreTraceViz";
import CacheFileBoundaryViz from "./viz/CacheFileBoundaryViz";
import FinalityRetentionViz from "./viz/FinalityRetentionViz";
import { codeRefs } from "./codeRefs";
import { rethBlobStorageTree } from "./fileTree";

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

export default function ModernRethBlobStorage() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-3xl font-bold">거래가 블록에 들어갔는데도 사이드카를 남기는 이유</h2>
        <BlobStoreTraceViz />
        <p className="text-lg leading-8">
          T₀가 대기열에서 나와 블록 N에 들어갔다. 그런데 노드는 이 거래에 딸린 큰 자료를 아직 지우지 않는다. 블록 N이 확정되기 전에 기준 체인에서 빠지면 T₀를 대기열에 다시 넣을 수 있기 때문이다.
        </p>
        <RethEip4844Locator current="reth-blob-storage" />
        <p className="leading-7">앞 글에서 블롭 거래 T₀는 <code>ValidWithSidecar</code>로 검증을 통과했고 대기열에 등록됐다. 거래의 해시를 H₀, 검증한 블롭과 부속 자료를 담은 사이드카를 S₀라고 하자. 노드는 실행과 순서 결정에 쓸 거래와 S₀를 나누어 보관한다. H₀로 조회하면 S₀를 다시 찾을 수 있다.</p>
        <p>Reth v2.8.1의 디스크 저장소는 캐시와 임시 파일을 쓴다. 프로그램을 다시 시작해 저장소를 열면 이전 블롭 디렉터리를 지운다. 노드에 이 자료를 두는 목적은 <strong>체인이 바뀔 수 있는 기간에 같은 거래의 사이드카를 다시 쓰는 것</strong>이다.</p>
        <ContentBoundary article="reth-blob-storage" />
      </section>

      <section id="store-contract" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">거래 해시 H₀로 어떤 자료를 찾을 수 있을까?</h2>
        <ShortExplainer spec={KEY} />
        <p>
          <code>BlobStore</code>에 자료를 넣을 때 키는 거래 해시 H₀다. 값으로 넘기는 <code>PooledBlobSidecar</code>는 사이드카 S₀와 어떤 셀을 사용할 수 있는지를 함께 담는다. 이 예의 v0 사이드카는 모든 셀을 사용할 수 있는 상태로 시작한다.
          </p>
          <p>저장소의 공통 인터페이스는 insert, get, get_exact, delete, cleanup을 정의한다. 검증기의 판본이나 별도 요약값을 함께 저장하라는 규칙은 없다.
        </p>
        <TermBreakdown
          title="거래 해시 H₀와 사이드카 S₀를 연결하는 방법"
          items={[
            {
              term: "H₀ · 거래 해시",
              description: "대기열에 있는 거래와 사이드카를 다시 연결하는 기본 키다.",
              boundary: "블록 번호가 바뀌어도 같은 거래라면 해시로 다시 찾을 수 있다.",
            },
            {
              term: "S₀ · 사이드카",
              description: "검증한 블롭과 커밋먼트, 증명이 들어 있다. 저장소에 넘길 때는 어떤 셀을 쓸 수 있는지도 함께 표시한다.",
              boundary: "BlobStore에 넣을 때 KZG 증명을 다시 검증하지 않는다.",
            },
            {
              term: "버전이 붙은 해시 색인",
              description: "Engine API에서 조회할 수 있게 버전이 붙은 해시를 최근 거래의 해시와 연결한다. 오래 쓰지 않은 항목부터 밀어내는 LRU 방식이다.",
              boundary: "같은 블롭이 여러 거래에 실려도 이 색인은 최근 거래 하나만 가리킬 수 있다.",
            },
            {
              term: "노드의 보관 기간",
              description: "최종 확정 전에 체인이 바뀌면 거래를 다시 넣을 수 있도록 보관한다.",
              boundary: "합의 참가자가 자료를 받아 볼 수 있는 기간이나 장기 보관소의 보존 기간은 여기서 정하지 않는다.",
            },
          ]}
        />
        <CodeLink
          codeKey="store-contract"
          label="Reth v2.8.1 · BlobStore의 누락, 형식 해석과 입출력 오류"
          open={sidebar.open}
        />
      </section>

      <section id="write-read" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">캐시와 파일에 쓰고 읽는 순서를 확인한다</h2>
        <ShortExplainer spec={READ} />
        <p>
          디스크 방식은 <code>into_sidecar()</code>로 사이드카만 꺼내 <code>insert_one</code>에 넘긴다. S₀의 각 필드를 RLP 형식의 바이트로 바꾼 뒤 버전이 붙은 해시 색인과 사이드카 LRU 캐시를 먼저 갱신한다.
          </p>
          <p>이후 <code>blob_dir/H₀</code> 파일을 쓰고 저장량을 갱신한다. 파일명과 내용이 맞는지 따로 확인하는 요약값, 기록 세대 번호나 모든 쓰기가 한꺼번에 끝났다는 영수증은 남기지 않는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px text-sm leading-6 sm:grid-cols-3">
          {[
            ["캐시에서 찾음", "H₀가 캐시에 있으면 사이드카를 가리키는 Arc를 바로 돌려준다."],
            ["파일에서 찾음", "캐시에 없으면 파일을 읽어 RLP 형식을 해석한 뒤 캐시에 다시 넣는다."],
            ["누락과 읽기 오류", "파일이 없으면 None이다. 내용을 해석하지 못했거나 그 밖의 입출력에 실패하면 오류다."],
          ].map(([title, description]) => (
            <div key={title} className="bg-background p-4">
              <strong className="block text-primary">{title}</strong>
              <span className="mt-2 block text-muted-foreground">{description}</span>
            </div>
          ))}
        </div>
        <p>
          <code>contains(H₀)</code>는 캐시에 자료가 있거나 파일이 있는지만 본다. <code>get(H₀)</code>은 캐시에 없으면 파일 내용까지 읽는다. 파일이 없다는 <code>None</code>과 형식 해석에 실패한 <code>DecodeError</code>를 구분할 수 있다.
          </p>
          <p>여러 건을 빠짐없이 받아야 한다면 <code>get_exact</code>로 요청한다. 하나라도 찾지 못하면 <code>MissingSidecar</code>를 돌려준다.
        </p>
        <CodeLink
          codeKey="disk-path"
          label="Reth v2.8.1 · open, insert_one, get_one, read_one의 호출 순서"
          open={sidebar.open}
        />
      </section>

      <section id="retention" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">블록 N까지 확정하면 N+1의 자료는 어떻게 될까?</h2>
        <FinalityRetentionViz />
        <p>
          Reth는 기준 체인에 블록이 추가될 때마다 해당 블록에 든 블롭 거래의 해시를 <code>BlobStoreCanonTracker</code>에 기록한다. 블록 N이 최종 확정되기 전에는 기준 체인에서 빠질 수 있다. 이때 T₀를 다시 등록하려면 H₀로 S₀를 찾을 수 있어야 한다.
        </p>
        <div className="not-prose border-y border-border py-5">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)_2rem_minmax(0,1fr)] sm:items-center">
            <div className="border border-border p-4">
              <span className="text-[9px] font-black text-primary">기준 블록 채택</span>
              <strong className="mt-1 block">블록 N → H₀</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">블록 번호에 블롭 거래 해시를 연결한다.</p>
            </div>
            <span className="hidden text-center text-primary sm:block" aria-hidden>→</span>
            <div className="border border-primary p-4">
              <span className="text-[9px] font-black text-primary">최종 확정 전</span>
              <strong className="mt-1 block">S₀ 유지</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">기준 체인이 바뀌면 T₀를 S₀와 다시 연결한다.</p>
            </div>
            <span className="hidden text-center text-primary sm:block" aria-hidden>→</span>
            <div className="border border-border p-4">
              <span className="text-[9px] font-black text-primary">블록 높이 N ≤ 확정 높이 F</span>
              <strong className="mt-1 block">H₀ 삭제 대상</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">디스크 방식은 삭제를 예약하고 메모리 방식은 바로 지운다.</p>
            </div>
          </div>
        </div>
        <p>
          새로 확정한 블록 높이를 F라고 하자. 추적기는 높이가 F 이하인 블록에 든 거래 해시를 <code>Finalized</code>로 넘긴다. N이 F 이하면 H₀가 여기에 든다.
          </p>
          <p>디스크 방식의 <code>delete_all</code>은 지울 파일의 해시를 <code>txs_to_delete</code>에 넣는다. 이 시점에는 파일이 남아 있다. 뒤에서 별도 작업이 <code>cleanup</code>을 호출하면 실제 파일을 지운다.
        </p>
        <CodeLink
          codeKey="finality-cleanup"
          label="Reth v2.8.1 · 확정된 거래 추적과 삭제 예약, 파일 정리"
          open={sidebar.open}
        />
      </section>

      <section id="failure-boundaries" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">파일을 쓰지 못했는데도 조회에 성공할 수 있다</h2>
        <CacheFileBoundaryViz />
        <p>
          대기열과 BlobStore는 서로 다른 곳에서 기록을 관리한다. 대기열에 거래가 있고 캐시에서도 S₀를 찾을 수 있는데 디스크에는 파일이 없을 수 있다. 어느 단계까지 성공했는지 차례로 확인해야 한다.
        </p>
        <TermBreakdown
          title="결과가 갈릴 수 있는 다섯 지점"
          items={[
            {
              term: "대기열 등록 성공과 저장 실패",
              description: "등록 뒤 BlobStore에 넣지 못하면 경고를 남기고 저장 실패 횟수를 센다.",
              boundary: "이 함수가 이미 끝난 대기열 등록을 되돌리지는 않는다.",
            },
            {
              term: "캐시와 파일",
              description: "파일을 쓰기 전에 캐시가 바뀐다. 같은 프로세스에서는 파일 쓰기에 실패한 직후에도 캐시에서 찾을 수 있다.",
              boundary: "캐시에서 밀려나고 파일도 없으면 자료를 못 찾는다. 두 쓰기가 항상 함께 성공하거나 실패한다고 가정할 수 없다.",
            },
            {
              term: "파일 손상",
              description: "파일을 찾았지만 RLP 형식을 해석하지 못하면 DecodeError다. 파일이 없을 때만 None이다.",
              boundary: "별도의 요약값이나 기록 세대 번호를 검사하지 않는다. 형식을 해석하는 단계에서 KZG 증명을 재검증하지도 않는다.",
            },
            {
              term: "파일 정리 실패",
              description: "파일을 지우지 못한 횟수를 결과에 기록한다. 꺼낸 해시를 삭제 대기 목록에 자동으로 다시 넣지는 않는다.",
              boundary: "운영자는 delete_failed를 보고 남은 파일을 다시 확인해야 한다.",
            },
            {
              term: "프로세스 재시작",
              description: "DiskFileBlobStore::open은 이전 블롭 디렉터리를 통째로 지우고 새로 만든다.",
              boundary: "다시 만들 수 있는 노드 내부 캐시다. 미리 쓰는 로그(WAL)나 영수증을 바탕으로 중단된 쓰기를 복구하는 저장소와 구별한다.",
            },
          ]}
        />
        <CodeLink
          codeKey="pool-boundary"
          label="Reth v2.8.1 · 대기열에 등록한 뒤 BlobStore 저장에 실패한 경우"
          open={sidebar.open}
        />
      </section>

      <section id="paper-reth-blobstore" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">Reth v2.8.1의 코드가 보장하는 범위는 어디까지일까?</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock
          type="code"
          citeKey={1}
          source="Reth v2.8.1 · d763342fa185 · transaction-pool/blobstore"
          href="https://github.com/paradigmxyz/reth/tree/v2.8.1/crates/transaction-pool/src/blobstore"
        >
          <p>BlobStore 인터페이스와 디스크 및 메모리 구현을 확인했다. 캐시와 파일을 조회하는 순서, 기준 체인의 블록 추적과 확정 뒤의 정리 과정도 대조했다.</p>
          <p>근거로 삼은 버전은 Reth v2.8.1이고 커밋은 d763342fa185다.</p>
          <p>별도 요약값과 기록 세대, 쓰기 완료 영수증, 재시작할 때의 복구 절차는 이 구현에서 보장하지 않는다.</p>
          <p>실행 노드가 거래 대기열에 딸린 자료를 보관한다고 해서 합의 계층이나 롤업의 자료 제공, 장기 보존까지 보장되지는 않는다.</p>
          <p>대상 파일 시스템에서 쓰고 읽는 시간, 캐시에서 찾는 비율, 파일 삭제 실패율과 재시작의 영향은 아직 측정하지 않았다.</p>
        </CitationBlock>
      </section>

      <RethEip4844MapReturn current="reth-blob-storage" />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ reth: rethBlobStorageTree }}
        projectMetas={PROJECT_META}
      />
    </article>
  );
}
