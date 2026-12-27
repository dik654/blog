import ShortExplainer from "@/components/viz/ShortExplainer";
import { KUBO_ROUTE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { KuboGcViz, KuboReceiptViz } from "./viz/ModernKuboViz";
import GatewayVerifyViz from "./viz/GatewayVerifyViz";
import ReleaseTraceViz from "./viz/ReleaseTraceViz";

const KUBO_BITSWAP =
  "https://github.com/ipfs/kubo/blob/v0.43.1/core/node/bitswap.go";
const KUBO_PROVIDER =
  "https://github.com/ipfs/kubo/blob/v0.43.1/core/node/provider.go";
const KUBO_GC =
  "https://github.com/ipfs/kubo/blob/v0.43.1/gc/gc.go";
const TRUSTLESS_GATEWAY =
  "https://specs.ipfs.tech/http-gateways/trustless-gateway/";

export default function ModernKuboArticle() {
  return (
    <article>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          밥이 CID A만 알고도 보고서를 받을 수 있을까?
        </h2>
        <KuboReceiptViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              Kubo는 블록을 요청할 상대를 찾고 받은 바이트가 CID와 맞는지 확인한 뒤 내 저장소에 계속 보관할지 정한다.
            </strong>
          </p>
          <p>
            앨리스(Alice)의 저장소에는 <code>payroll-report-v1</code>의 UnixFS 블록들이 연결된 구조(DAG)가 있다. 루트 블록 <code>A</code>가 자식 블록 <code>B</code>와 <code>C</code>를 가리킨다. 밥(Bob)은 루트 CID <code>A</code>만 알고 있다. 밥의 블록 저장소에는 세 블록이 하나도 없다.
          </p>
          <p>
            밥이 제공자를 찾자 후보 <code>P1</code>과 <code>P2</code>가 나왔다. <code>P1</code>은 오래된 제공 기록만 남아 있고 답하지 않는다. <code>P2</code>는 앨리스다. 밥은 같은 CID를 P2에 요청해 <code>A</code>를 받는다. 그 안의 링크를 따라 <code>B</code>와 <code>C</code>도 같은 방법으로 가져온다. 마지막으로 A에 재귀 고정(recursive pin)을 걸어 밥의 저장소를 정리할 때 세 블록을 모두 남긴다.
          </p>
          <p>
            이때 네 가지 기록을 구분해야 한다. CID는 원하는 바이트를, 제공자 기록은 물어볼 후보를 알려 준다. 수신 기록은 블록이 실제로 왔는지, 고정 표시는 이 저장소에서 계속 보존할지를 나타낸다. 구분해야 오래된 제공 정보와 누락된 블록, 해시 불일치, 저장소 정리(GC)로 인한 삭제를 가려낼 수 있다.
          </p>
          <p>
            CID와 머클 DAG는 <Link to="/cs/p2p/content-addressing#overview">내용 주소 지정</Link>에서, 후보를 반복해 좁히는 방법은 <Link to="/cs/p2p/kademlia#overview">Kademlia</Link>에서 다룬다. 여기서는 Kubo v0.43.1이 이 두 과정을 어떻게 잇는지 살펴본다.
          </p>
        </div>

      </section>

      <section id="routing-bitswap" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          첫 후보가 답하지 않으면 같은 CID로 다시 요청한다
        </h2>
          <ShortExplainer spec={KUBO_ROUTE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            앨리스가 저장소에 블록을 넣으면 해당 멀티해시의 제공 사실을 알리는 작업을 등록할 수 있다. v0.43.1에서 <code>StartProviding</code>과 <code>ProvideOnce</code>는 비동기 제공 경로를 쓸 때 작업을 대기열에 넣은 뒤 반환한다.
          </p>
          <p>
            호출이 성공해도 분산 해시 테이블(DHT)의 모든 노드가 소식을 받았는지는 알 수 없다. 제공 기능이 닫혔거나 오랫동안 오프라인이라면 대기열 등록부터 실패할 수 있다.
          </p>
          <p>
            밥의 Kubo는 자체 제공자 검색 관리자를 Bitswap 클라이언트에 연결한다. v0.43.1에서 제공자 검색 전 대기는 기본 1초이고 결과는 최대 10개다. 1초 안에 10명을 찾는다는 보장은 없다. 후보가 한 명도 없거나 첫 후보의 정보가 오래됐을 수 있다.
          </p>
          <p>
            설정에 따라 libp2p의 Bitswap 네트워크와 HTTP로 블록을 받는 경로를 함께 쓸 수 있다. 두 경로를 모두 끄면 Kubo는 Bitswap을 초기화하지 못한다. 어떤 경로로 받아도 요청한 CID가 블록의 바이트와 일치해야 한다. 루트의 링크를 따라 자식 블록도 모두 받아야 DAG가 완성된다.
          </p>
        </div>

        <AlgorithmBlock
          title="CID A에서 출발해 A와 B, C를 모두 검증하는 순서"
          input={[
            "루트는 A, 대기는 {A}, 검증 완료는 빈 집합, 제공 후보는 P1(오래된 기록)과 P2(앨리스)",
            "내 블록 저장소에 A와 B, C가 없음",
          ]}
          steps={[
            {
              code: "cid = pending.pop(); local = blockstore.get(cid)",
              note: "내 저장소에 블록이 있으면 네트워크를 쓰지 않는다. 없으면 같은 CID를 다른 곳에 요청한다.",
            },
            {
              code: "if local is missing: candidates = findProviders(cid, boundedLimit)",
              note: "제공자 기록은 물어볼 후보를 가리킨다. 현재 보유 여부와 응답 속도, 신뢰도는 알 수 없다.",
            },
            {
              code: "for peer in candidates: block = request(peer, cid, deadline)",
              note: "P1의 시간 초과를 기록하고 P2에 같은 CID를 요청한다. 시간 초과와 CID 오류는 구별한다.",
            },
            {
              code: "if hash(block.bytes) != cid.multihash: reject(peer, mismatch)",
              note: "보안 연결이 성공하거나 HTTP 200을 받아도 내용은 따로 확인한다. 일치하지 않는 바이트는 공개하지 않는다.",
            },
            {
              code: "blockstore.put(block); verified.add(cid); pending.add(block.links - verified)",
              note: "A를 저장한 뒤 A가 가리키는 B와 C를 대기 목록에 더한다. 루트만 받아서는 DAG가 완성되지 않는다.",
            },
            {
              code: "when pending is empty: pinRecursive(A)",
              note: "고정한 블록은 내 저장소를 정리할 때 남긴다. 다른 노드에 복제하거나 백업하려면 별도 작업이 필요하다.",
            },
          ]}
          repeatUntil="대기 목록이 비거나 후보를 모두 쓸 때까지 CID별로 반복한다. 취소되거나 크기 한도나 기한에 이르면 멈춘다."
          output="검증한 {A,B,C}와 DAG 완성 기록, 내 저장소의 재귀 고정 결과"
        />

        <CitationBlock
          source="Kubo v0.43.1 — core/node/bitswap.go · Boxo v0.43.0"
          citeKey={1}
          type="code"
          href={KUBO_BITSWAP}
        >
          <div id="paper-kubo-routing-v0431" className="space-y-2 text-sm leading-6">
            <p>
              <strong>확인한 구현</strong> 제공자 검색 대기 1초와 최대 10개라는 기본값, Kubo의 제공자 검색 관리자, libp2p와 HTTP를 함께 쓰는 방법을 확인한다.
            </p>
            <p>
              <strong>근거 범위</strong> Kubo에서 검색 후보와 통신 경로를 구성하는 방식이다. 후보의 수나 찾는 시간, 내려받기 성공률을 보장하지 않는다.
            </p>
          </div>
        </CitationBlock>

        <CitationBlock
          source="Kubo v0.43.1 — core/node/provider.go"
          citeKey={2}
          type="code"
          href={KUBO_PROVIDER}
        >
          <div id="paper-kubo-provider-v0431" className="space-y-2 text-sm leading-6">
            <p>
              <strong>확인한 구현</strong> <code>StartProviding</code>과 <code>ProvideOnce</code>는 키를 대기열에 넣고 비동기로 제공 사실을 알린다. 기능을 닫았거나 오프라인이면 등록부터 실패할 수 있다.
            </p>
            <p>
              <strong>근거 범위</strong> 내 노드의 제공 작업을 다룬다. 다른 노드의 라우팅 표에 반영될 시점이나 파일의 영구적인 가용성은 보장하지 않는다.
            </p>
          </div>
        </CitationBlock>
      </section>

      <section id="pinning-gc" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          재귀 고정을 풀면 블록을 바로 지울까?
        </h2>
        <KuboGcViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            밥이 가진 블록 키의 전체 집합을 <code>B={"{A,B,C,D,E}"}</code>라고 하자. 집합 B와 그 안의 블록 B는 문맥으로 구별한다. 재귀 고정한 <code>A</code>에서 <code>A→B,C</code>를 따라간다. 변경 가능한 파일 시스템(MFS)이나 내부 루트가 <code>E</code>를 가리킨다. 보호 집합은 <code>R={"{A,B,C,E}"}</code>이고, 어느 루트에서도 닿지 않는 <code>D</code>만 삭제 후보다.
          </p>
          <p>
            루트 <code>A</code>의 고정을 풀어도 <code>B</code>와 <code>C</code>를 바로 지우면 안 된다. 다른 고정 항목이나 MFS에서도 같은 블록을 쓸 수 있다. GC는 모든 보존 루트에서 어떤 블록에 닿을 수 있는지 다시 계산한 뒤 전체 블록 키에서 그 집합을 뺀다.
          </p>
        </div>


        <CalculationWalkthrough
          title="블록 다섯 개 중 지울 수 있는 블록 고르기"
          question="A와 B, C, E는 왜 남고 D만 삭제 후보가 될까?"
          scope="Kubo v0.43.1의 표시와 삭제 단계만 단순화했다. 실제 디스크 용량과 저장소 자체가 쓰는 공간, 동시 쓰기 비용은 제외했다."
          steps={[
            {
              label: "GC가 시작할 때 가진 블록 키를 적는다",
              expression: "B = {A, B, C, D, E}",
              result: "전체 5개",
              reason: "이 집합은 그 시점에 비교할 블록 키를 모은 것이다. 저장 용량을 뜻하지 않는다.",
            },
            {
              label: "재귀 고정한 A에서 링크를 따라간다",
              expression: "reach(A) = {A, B, C}",
              result: "3개 보호",
              reason: "루트 A와 A가 가리키는 B, C를 모두 표시한다.",
            },
            {
              label: "다른 보존 루트에서 닿는 E를 더한다",
              expression: "R = {A, B, C} ∪ {E}",
              result: "R = {A, B, C, E}",
              reason: "고정한 블록과 MFS, 내부 루트 중 한 곳에서라도 닿으면 보호한다.",
            },
            {
              label: "전체 집합에서 보호 집합을 뺀다",
              expression: "D_delete = B ∖ R",
              result: "D_delete = {D}",
              reason: "D에만 어떤 보존 루트에서도 닿지 않아 삭제 후보가 된다.",
            },
          ]}
          conclusion="다섯 블록 중 삭제 후보는 D 하나다. 고정을 풀면 다음 GC에서 보호 대상을 다시 계산한다. 그 시점에 삭제가 끝났다는 뜻은 아니다."
          caveats={[
            "v0.43.1에서 재귀 고정한 블록의 필수 링크를 읽지 못하면 ErrCannotFetchAllLinks로 삭제 전에 멈춘다. MFS처럼 가능한 범위에서만 확인하는 루트의 블록을 찾지 못한 경우는 예외다.",
            "개별 삭제가 실패해도 다른 후보는 계속 처리한다. 마지막에 ErrCannotDeleteSomeBlocks를 반환한다.",
            "고정은 내 저장소의 보존 규칙이다. 다른 노드에 복제하거나 백업하거나 디스크 장애에서 복구하는 일은 따로 필요하다.",
          ]}
        />

        <ExplainedFormula
          question="보호 집합과 삭제 후보는 어떻게 계산할까?"
          idea="저장소의 모든 블록 키에서 보존 루트를 따라 도달한 키를 뺀다. 남은 키가 삭제 후보다."
          formula={String.raw`R=R_{\mathrm{pin}}\cup R_{\mathrm{MFS}}\cup R_{\mathrm{internal}},\qquad D_{\mathrm{delete}}=B\setminus R`}
          mobileFormula={String.raw`\begin{aligned}
R&=R_{\mathrm{pin}}\cup R_{\mathrm{MFS}}\\
 &\quad\cup R_{\mathrm{internal}}\\
D_{\mathrm{delete}} &= B\setminus R
\end{aligned}`}
          annotatedFormula={String.raw`\begin{gathered}
\underbrace{R}_{\text{보호 집합}}=\underbrace{R_{\mathrm{pin}}\cup R_{\mathrm{MFS}}\cup R_{\mathrm{internal}}}_{\text{각 root에서 닿은 block}}\\
\underbrace{D_{\mathrm{delete}}}_{\text{삭제 후보}}=\underbrace{B}_{\text{local 전체}}\setminus\underbrace{R}_{\text{보호됨}}
\end{gathered}`}
          operations={[
            {
              expression: String.raw`R_{\mathrm{pin}}\cup R_{\mathrm{MFS}}\cup R_{\mathrm{internal}}`,
              annotation: ["각 보존 루트에서", "링크로 도달한 키의 합집합"],
            },
            {
              expression: String.raw`B\setminus R`,
              annotation: ["전체 키에서 보호하는 키를 제외", "남은 키만 삭제 후보"],
            },
          ]}
          terms={[
            { symbol: "B", name: "Blockstore keys", description: "GC가 살펴보는 저장소의 모든 블록 키다." },
            { symbol: "R", name: "Protected keys", description: "고정 항목과 MFS, 내부 루트에서 도달한 블록 키다." },
            { symbol: "D_delete", name: "Delete candidates", description: "어느 보존 루트에서도 닿지 않은 삭제 후보다." },
          ]}
          assumptions={[
            "GC 잠금을 유지하며 가능한 범위에서 확인할 루트의 상태를 기록하고 표시와 삭제를 진행한다.",
            "필수 링크를 모두 확인한 뒤에야 삭제를 시작한다.",
            "코덱이 달라도 멀티해시가 같으면 같은 저장 블록으로 보호한다.",
          ]}
          interpretation="예시에서 B={A,B,C,D,E}, R={A,B,C,E}이므로 D_delete={D}다. 이 식으로 정하는 것은 지울 수 있는 키다. 실제로 확보할 수 있는 바이트 수는 따로 계산해야 한다."
        />

        <CitationBlock
          source="Kubo v0.43.1 — gc/gc.go"
          citeKey={3}
          type="code"
          href={KUBO_GC}
        >
          <div id="paper-kubo-gc-v0431" className="space-y-2 text-sm leading-6">
            <p>
              <strong>확인한 구현</strong> GC 잠금과 재귀·직접 고정, 가능한 범위에서 확인하는 루트의 표시, raw CID 키 변환과 미표시 블록 삭제를 대조한다. 필수 표시가 실패하면 멈추고 개별 삭제 실패 뒤에는 다른 후보를 계속 처리한다.
            </p>
            <p>
              <strong>근거 범위</strong> 한 Kubo 저장소에서 도달할 수 있는 블록과 삭제할 블록을 가린다. 다른 노드의 복제본 수나 백업에서 복구할 수 있는지는 알 수 없다.
            </p>
          </div>
        </CitationBlock>
      </section>

      <section id="release" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          HTTP 200을 받은 뒤 어떤 내용을 확인해야 할까?
        </h2>
        <GatewayVerifyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            일반 게이트웨이가 UnixFS 파일을 복원해 HTTP 응답 본문으로 돌려줬다고 하자. 보통 루트 CID는 UnixFS의 루트 블록을 가리킨다. 복원한 파일 전체와 루트 블록은 서로 다른 바이트열이므로 파일 전체의 해시를 루트 CID와 바로 비교할 수 없다. HTTP 200은 요청에 성공 응답이 왔다는 뜻이다.
          </p>
          <p>
            직접 내용을 검증할 수 있는 게이트웨이(Trustless Gateway)는 두 가지 응답 형식을 정한다. 원시 블록(raw) 응답은 <code>/ipfs/{"{cid}"}</code> 한 블록에 한해 응답 본문에서 계산한 멀티해시를 요청 CID와 대조할 수 있다. 경로를 따라가거나 UnixFS DAG 전체가 필요할 때는 여러 블록을 담은 CAR 스트림을 받는다. 블록마다 CID를 확인하고 요청한 루트와 경로를 따라 원하는 결과가 나오는지 검사한다.
          </p>
          <p>
            밥은 두 차례에 걸쳐 확인한다. 먼저 블록별 CID를 확인한다. 그다음 <code>A→B,C</code>의 모든 링크를 따라갔는지, 크기와 코덱, 권한 정책에 맞는지 본다. 모두 통과할 때까지 임시 파일이나 CAR를 급여 처리 시스템에 공개하지 않는다.
          </p>
        </div>

        <CitationBlock
          source="IPFS Trustless Gateway Specification — 2026-03-05"
          citeKey={4}
          type="spec"
          href={TRUSTLESS_GATEWAY}
        >
          <div id="paper-kubo-trustless-gateway-20260305" className="space-y-2 text-sm leading-6">
            <p>
              <strong>확인한 규격</strong> 검증할 수 있는 응답은 원시 블록이나 CAR 스트림이다. 원시 블록은 단일 CID 경로로만 받으며 본문 해시가 요청 CID의 멀티해시와 같아야 한다.
            </p>
            <p>
              <strong>근거 범위</strong> HTTP 게이트웨이에서 최종 수신자가 무결성을 확인하는 형식이다. 내용을 받을 수 있는지, 애플리케이션 권한이 있는지, 악성 코드가 없는지는 따로 확인한다.
            </p>
          </div>
        </CitationBlock>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>요청 한 건을 끝까지 추적하려면</h3>
        </div>

        <ReleaseTraceViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            앨리스가 <code>A·B·C</code>를 추가하고 제공 대기열에 넣은 시각을 기록한다. 밥이 후보를 발견한 시각, <code>P1</code>에서 제한 시간이 지난 시각, <code>P2</code>에서 블록을 받은 시각도 같은 추적 ID로 묶는다.
          </p>
          <p>
            블록별 CID 검증과 DAG 완성 여부를 남긴다. 마지막으로 재귀 고정한 뒤 GC를 거쳐 <code>A·B·C</code>가 남는지 확인한다.
          </p>
          <p>
            제공 API 호출은 성공했는데 블록을 받지 못했다면 이 기록을 보고 대기열과 경로 탐색, 블록 수신, 내용 검증 중 어디서 멈췄는지 좁힐 수 있다.
          </p>
          <p>
            시간 초과와 오래된 제공 정보는 다음 후보에게 같은 CID를 요청하는 방법으로 대처할 수 있다. 해시 불일치는 손상됐거나 악의적인 응답일 수 있으므로 구분한다. DAG가 불완전하면 빠진 CID를 기록한다. 권한이 없을 때는 다른 제공자를 찾는다고 해결되지 않는다. 취소하면 열린 스트림과 반복자를 닫고 검증 전의 임시 결과를 삭제한다.
          </p>
          <h3>밥이 보고서를 받는 과정을 다시 살펴보자</h3>
          <ul>
            <li>
              후보가 10명이지만 제공 기록이 모두 오래됐다면 밥은 무엇까지 확인하고 어디서 멈출까?
            </li>
            <li>
              A는 받았지만 C가 빠졌다면 CID A 검증과 파일 공개 여부는 각각 어떻게 될까?
            </li>
            <li>
              A의 고정을 해제해도 MFS가 B를 가리키면 다음 GC 때 왜 B가 남을까?
            </li>
            <li>
              일반 게이트웨이가 복원한 파일과 검증용 CAR에 같은 방식으로 해시를 적용하면 왜 틀릴까?
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}
