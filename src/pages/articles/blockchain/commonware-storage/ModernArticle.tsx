import ShortExplainer from "@/components/viz/ShortExplainer";
import { BATCH, EVID, QUIZ, BACK } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import CommonwareStorageLocator, { CommonwareStorageMapReturn } from "./CommonwareStorageLocator";
import { codeRefs } from "./codeRefs";
import { commonwareStorageTree } from "./fileTrees";
import {
  BranchDurabilityViz,
  MmrElevenViz,
  ProofBoundaryViz,
  StorageLifecycleViz,
} from "./viz/ModernCommonwareStorageViz";
import MmrAppendPositionViz from "./viz/MmrAppendPositionViz";

export default function ModernCommonwareStorageArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <header>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">바꾼 두 값을 재시작한 뒤에도 확인하려면 무엇을 저장해야 할까?</h2>
        </header>
        <StorageLifecycleViz />

        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">
          블록을 확정한 뒤 외부 애플리케이션이 Alice의 값을 10으로, Bob의 값을 15로 바꾼다고 가정하자. Commonware QMDB는 앱이 정한 두 값을 받는다. 송금액을 계산하는 일은 맡지 않는다. 변경 두 건을 <code>batch-7</code>에 묶는다. 언제부터 새 값을 조회할 수 있을까? 장애 뒤에 남은 값이 최신인지도 확인해 보자.
        </p>

        <p className="text-lg leading-8">
          <strong>merkleize는 변경을 적용했을 때 나올 루트 후보를 계산한다. apply는 지금 조회할 수 있는 상태와 저널을 바꾼다. commit이나 sync가 끝나야 그 상태를 영구 저장한다.</strong> 현재 값을 검증하는 Current는 같은 기준 루트에서 연산이 기록에 남았는지와 그 연산의 활성 비트가 1인지 함께 확인한다.
        </p>
        <p>
          여기서는 Commonware v2026.9.0의 MMR과 QMDB가 각각 어디까지 보장하는지 살핀다. 앱에서 값을 바꾸는 규칙과 실제 디스크 성능, 백업과 운영 배포, 데이터베이스 선택 기준은 다루지 않는다.
        </p>
        <CommonwareStorageLocator />
        <ContentBoundary article="commonware-primitives-simplex-storage" />
      </section>

      <section id="batch-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">변경 묶음은 현재 이력을 잇는 동안만 유효하다</h2>
        <ShortExplainer spec={BATCH} />

        <p>
          <code>new_batch()</code>는 데이터베이스의 현재 상태를 부모로 삼아 변경 묶음(batch)을 만든다. <code>write()</code>로 값의 변경이나 삭제를 묶음에만 적는다. <code>merkleize()</code>가 현재 상태에서 이 변경을 반영했을 때의 루트 후보를 계산한다. 지금 조회되는 루트와 디스크에 저장된 상태는 아직 그대로다.
        </p>
        <p>
          <code>validate_batch()</code>는 묶음의 출발점과 부모를 거슬러 올라간 이력이 데이터베이스에 이미 반영된 이력과 이어지는지 검사한다. 검사를 통과한 묶음을 <code>apply_batch()</code>에 넘기면 연산 로그와 Current에서 조회하는 값이 바뀐다. 메서드 문서에 따르면 이 상태를 영구 저장하려면 commit, start_sync, sync 중 하나를 거쳐야 한다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="변경 묶음 처리 코드" onClick={() => sidebar.open("qmdb-lifecycle", codeRefs["qmdb-lifecycle"])} />
          <CodeViewButton label="적용과 영구 저장 코드" onClick={() => sidebar.open("qmdb-durability", codeRefs["qmdb-durability"])} />
        </div>
      </section>

      <section id="proof-layout" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">MMR에 잎을 붙여도 기존 노드 번호는 그대로다</h2>
        <MmrAppendPositionViz />

        <p>
          머클 산맥(Merkle Mountain Range, MMR)은 빈 곳 없이 채운 이진 트리를 높은 것부터 늘어놓은 구조다. 잎을 붙인 순서를 <code>location</code>이라고 한다. 잎과 내부 노드를 모두 세되 자식부터 부모 순서로 붙인 번호는 <code>position</code>이다. 새 잎은 뒤에만 추가하므로 기존 노드 번호가 바뀌지 않는다.
        </p>
        <MmrElevenViz />
        <ExplainedFormula
          question="MMR에 잎을 11개 붙이면 꼭대기와 전체 노드는 각각 몇 개일까?"
          idea={<>11을 이진수로 쓰면 1011이다. 1인 자리마다 완전히 채운 이진 트리가 하나씩 대응한다. 잎이 8·2·1개인 트리가 있으므로 꼭대기(peak)는 세 개다. 잎이 L개인 트리 하나에는 노드가 2L−1개 있으므로 세 트리의 노드를 합하면 19개다.</>}
          formula={String.raw`\begin{aligned}peaks(N)&=popcount(N)\\nodes(N)&=2N-popcount(N)\\N=11&:\ 3\ peaks,\ 19\ nodes\end{aligned}`}
          mobileFormula={String.raw`\begin{gathered}peaks(N)\\=popcount(N)\\nodes(N)\\=2N-popcount(N)\\N=11:\\\ 3\ peaks,\ 19\ nodes\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}peaks(N)&=\underbrace{popcount(N)}_{\text{1인 bit마다 mountain 하나}}\\nodes(N)&=\underbrace{2N-popcount(N)}_{\text{각 tree의 2L-1을 합함}}\\N=11&:\ 3\ peaks,\ 19\ nodes\end{aligned}`}
          operations={[
            { expression: String.raw`11_{10}=1011_2`, annotation: ["8·2·1 자리에 1이 있다.", "그래서 높이가 다른 트리 세 개가 생긴다."] },
            { expression: String.raw`popcount(1011_2)=3`, annotation: ["이진수에서 1을 세면 꼭대기 수가 나온다.", "그림에서 노드 번호 14·17·18이 세 꼭대기다."] },
            { expression: String.raw`2\times11-3=19`, annotation: ["잎 11개를 두 배 한 뒤", "분리된 트리 수 3을 뺀다."] },
          ]}
          terms={[
            { symbol: "N", name: "leaf count", description: "뒤에 추가한 잎의 수다." },
            { symbol: "popcount(N)", name: "set-bit count", description: "N을 이진수로 썼을 때 1인 자리의 수다." },
            { symbol: "peak", name: "mountain root", description: "빈 곳 없이 채운 각 이진 트리의 루트다." },
            { symbol: "position", name: "node index", description: "자식부터 부모 순서로 모든 노드에 붙인 번호다." },
          ]}
          assumptions={[
            "Commonware MMR은 자식부터 부모 순서로 노드를 끝에만 추가한다.",
            "루트를 계산할 때 검증기와 같은 꼭대기 결합 규칙(bagging)과 잎 개수를 사용한다.",
            "노드의 해시를 구할 때는 Commonware가 정한 방식으로 노드 위치도 반영한다.",
            "MMR에 잎이 포함된 사실만으로 해당 값이 최신인지, 디스크에 기록됐는지는 알 수 없다.",
          ]}
          interpretation="잎 11개를 8·2·1개씩 세 트리로 나누면 전체 노드는 19개다. 검증기는 해당 잎에서 꼭대기까지의 경로와 나머지 꼭대기들을 같은 규칙으로 결합해 루트를 다시 계산하고 기대한 루트와 비교한다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="MMR location·position 코드" onClick={() => sidebar.open("mmr-family", codeRefs["mmr-family"])} />
        </div>
      </section>

      <section id="database-paths" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">과거 값과 현재 값은 어떻게 확인할까?</h2>
        <ProofBoundaryViz />

        <p>
          QMDB는 연산을 뒤에만 덧붙이는 로그에서 현재 상태를 구한다. Any로는 어떤 키에 한때 특정 값이 있었다는 사실을 증명할 수 있다. 그 뒤 같은 키의 값을 바꿨거나 지웠는지까지 알 수는 없다.
        </p>

        <p>
          Current는 각 연산이 지금도 유효한지 한 비트씩 표시한 비트맵을 관리한다. 검증기는 연산의 범위 증명과 해당 위치가 든 비트맵 조각을 받는다. 둘을 접붙이는 지점(grafting boundary)에서 한 경로로 합친다.
        </p>
        <p>
          활성 비트가 0이면 연산이 로그에 남아 있어도 현재 값 검증에 실패한다. 비트가 1이어도 다시 계산한 루트가 기대한 기준 루트와 다르면 검증에 실패한다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Current 검증 코드" onClick={() => sidebar.open("current-proof", codeRefs["current-proof"])} />
        </div>
      </section>

      <section id="failure" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold"><span id="release" className="block scroll-mt-20">이력에서 갈라진 묶음과 저장을 기다리는 묶음</span></h2>
        <BranchDurabilityViz />

        <p>
          같은 상태에서 묶음 A와 B를 만들고 A를 먼저 적용했다고 하자. B는 A를 잇는 묶음이 아니므로 <code>StaleBatch</code> 오류가 난다. Current 문서는 B를 다시 읽거나, 그 아래에 새 묶음을 만들거나, B를 적용해서는 안 된다고 명시한다. <code>validate_batch()</code>는 데이터베이스를 조작할 핸들을 넘겨 쓰기 전에 이를 확인한다.
        </p>
        <p>
          이력이 맞아 적용을 마쳐도 영구 저장 절차가 남는다. <code>commit()</code>을 마치면 적용한 상태가 남지만 장애 뒤에 복구 절차가 필요할 수 있다. <code>sync()</code>는 데이터베이스의 전체 상태와 비트맵 메타데이터까지 디스크에 써서 다음에 시작할 때 별도 복구가 필요 없게 한다.
        </p>
        <p>
          어느 단계에서 외부에 성공을 알릴지는 애플리케이션의 규약으로 정한다.
        </p>
        <p>
          오래된 기록을 정리하는 prune에는 남길 자료를 고르는 일도 포함된다. Current는 비활성 경계 아래의 비트맵 조각을 지우기 전에 접붙인 트리에서 필요한 꼭대기의 해시를 메타데이터에 고정 노드로 남긴다. 이미 정리한 연산의 증명을 요청하면 <code>OperationPruned</code> 같은 오류가 날 수 있다. 루트 하나만으로 과거의 증명을 다시 만들 수는 없다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="같은 부모에서 갈라진 묶음 처리 코드" onClick={() => sidebar.open("qmdb-stale", codeRefs["qmdb-stale"])} />
          <CodeViewButton label="commit과 sync 코드" onClick={() => sidebar.open("qmdb-durability", codeRefs["qmdb-durability"])} />
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">문서와 구현이 보장하는 범위</h2>
        <ShortExplainer spec={EVID} />

        <div className="not-prose grid gap-px bg-border p-px lg:grid-cols-3">
          <div id="paper-commonware-qmdb">
            <CitationBlock source="Commonware QMDB module docs · v2026.9.0" citeKey={1} type="code" href="https://docs.rs/commonware-storage/2026.9.0/commonware_storage/qmdb/index.html">
              <p><strong>처리 순서</strong>를 문서에서 확인했다. 묶음을 만들고 변경을 적어 merkleize와 apply를 거친다. commit과 start_sync, sync가 언제 영구 저장을 보장하는지도 살폈다.</p>
              <p><strong>루트 후보</strong>만으로 영구 저장이나 외부 클라이언트의 성공 응답을 확인할 수는 없다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-current">
            <CitationBlock source="Commonware Current QMDB docs · v2026.9.0" citeKey={2} type="code" href="https://docs.rs/commonware-storage/2026.9.0/commonware_storage/qmdb/current/index.html">
              <p><strong>Current의 규약</strong>에는 Any와의 차이, 활성 비트맵을 접붙이는 방식, 기준 루트, 한 갈래에서만 유효한 묶음과 기록 정리 뒤의 복구 절차가 나온다.</p>
              <p><strong>증명 크기와 성능</strong>은 별도 문제다. 증명 크기가 모두 같거나 어떤 저장 장치를 써도 성능이 같다고 보장하지 않는다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-storage-source">
            <CitationBlock source="Commonware storage source · v2026.9.0 · d476a236" citeKey={3} type="code" href="https://github.com/commonwarexyz/monorepo/tree/d476a2361ce6840d2b9d0aa6fb30a924429046d4/storage/src">
              <p><strong>구현</strong>에서는 MMR의 잎 번호 변환, OperationProof의 활성 여부 검사, 이력이 어긋난 묶음의 거절, Current의 apply와 commit, sync를 확인했다.</p>
              <p><strong>버전</strong>은 2026-10-30에 고정한 공개 구현의 태그와 커밋을 따른다.</p>
            </CitationBlock>
          </div>
        </div>
        <p>
          이 버전에서는 기존 글이 설명한 공통 트레이트 <code>Persistable</code>을 제거해 여기서는 사용하지 않는다. Alice와 Bob의 값, <code>batch-7</code>, <code>R6</code>, <code>R7</code>은 한 묶음의 처리 과정을 설명하기 위해 정한 가정이다. 프로토콜 필드나 측정값으로 해석해서는 안 된다.
        </p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">재시작한 뒤 무엇을 확인할 수 있을까?</h2>
        <ShortExplainer spec={QUIZ} />

        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li><code>merkleize()</code>로 루트 후보를 구했어도 왜 저장이 끝났다고 할 수 없을까? <strong>데이터베이스에 아직 적용하지 않았고 영구 저장에 필요한 commit이나 sync도 마치지 않았기 때문이다.</strong></li>
          <li>Any에서 Alice=10이 확인돼도 지금 값이 10이라고 단정할 수 없는 이유는 무엇일까? <strong>Alice의 값이 그 뒤에 바뀌어 첫 연산인 op 0의 활성 비트가 0이 됐을 수 있다.</strong></li>
          <li>같은 상태에서 시작한 묶음 A와 B 중 A를 적용한 뒤 B가 실패하는 이유는 무엇일까? <strong>B의 출발점과 부모 이력이 A를 적용한 데이터베이스의 현재 이력을 잇지 못해 StaleBatch 오류가 난다.</strong></li>
          <li><code>commit()</code>과 <code>sync()</code>를 마친 뒤 다시 시작할 때 어떤 차이가 있을까? <strong>두 방식 모두 적용한 상태를 영구 저장한다. sync까지 마치면 다음에 시작할 때 복구 절차를 거치지 않아도 된다.</strong></li>
        </ol>
        <p className="text-sm text-muted-foreground">
          <Link to="/cs/blockchain/commonware-crypto-p2p#overview" className="font-bold text-primary hover:underline">Commonware authenticated P2P</Link> 편에서는 저장된 바이트가 신원을 확인한 상대에게 인증된 채널을 거쳐 전달되는 과정을 살핀다.
        </p>
      </section>

      <section id="return-map" className="space-y-5 scroll-mt-20 border-y border-border py-6">
        <h2 className="break-keep text-2xl font-bold">다시 읽은 값의 이력과 현재 상태를 검증한다</h2>
        <ShortExplainer spec={BACK} />

        <CommonwareStorageMapReturn />
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ commonware: commonwareStorageTree }}
        projectMetas={{
          commonware: {
            id: "commonware",
            label: "Commonware v2026.9.0 · Rust",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </article>
  );
}
