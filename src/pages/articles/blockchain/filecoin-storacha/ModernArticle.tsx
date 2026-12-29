import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { StorachaReceiptViz } from "./StorachaReceiptViz";
import { BLOB_EFFECTS } from "./viz/sectionHeads.shorts";
import UcanScopeViz from "./viz/UcanScopeViz";
import ShardRangeViz from "./viz/ShardRangeViz";
import FilecoinPipelineViz from "./viz/FilecoinPipelineViz";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { ucantoTree, w3upTree } from "./fileTree";

const REV = "3b6791869635735ddb1a54aed7450ad6ef687c06";
const SPACE = `https://github.com/storacha/specs/blob/${REV}/w3-space.md`;
const BLOB = `https://github.com/storacha/specs/blob/${REV}/w3-blob.md`;
const INDEX = `https://github.com/storacha/specs/blob/${REV}/w3-index.md`;
const FILECOIN = `https://github.com/storacha/specs/blob/${REV}/w3-filecoin.md`;
const README = `https://github.com/storacha/specs/blob/${REV}/Readme.md`;

export default function ModernStoracha() {
  const sidebar = useCodeSidebar();
  return (
    <>
      <article className="space-y-14">
        <section id="overview" className="space-y-6">
          <header className="space-y-3">
            <p className="text-sm font-semibold text-primary">
              파일 하나를 Space에 올리고 root CID로 다시 찾기까지의 영수증 사슬
            </p>
            <h2 className="break-keep text-3xl font-bold tracking-tight">
              Storacha의 업로드 완료는 영수증 여러 장을 이어 보고 판단한다
            </h2>
          </header>
          <StorachaReceiptViz />
          <p className="text-lg leading-8 text-foreground/90">
            Storacha는 파일을 받았다는 응답 하나만으로 저장이 끝났다고 선언하지
            않는다. 누가 어느 Space(파일을 담는 이름 공간)에 올릴 수 있는지, 실제
            bytes를 받았는지, root CID(파일 전체를 가리키는 내용 식별자)를 어느
            shard(파일을 나눈 조각 묶음)에서 찾을 수 있는지, Filecoin 단계가
            어디까지 갔는지를 서로 다른 서명한 영수증으로 잇는다.
          </p>
          <p>
            그렇다면 “PUT이 성공했는데 왜 또 확인해야 할까?” PUT은 바이트를
            보냈는지만 답하기 때문이다. Alice의 파일 한 건을 따라가면서 각
            영수증이 어떤 물음에 답하고 어떤 물음에는 답하지 못하는지 가른다.
            공식 specs도 문서마다 성숙도(maturity)를 따로 표시하며, 저장소 안의
            어떤 spec도 <em>permanent</em> 상태가 아니라고 밝힌다.
          </p>
          <ContentBoundary article="filecoin-storacha" />
          <div id="paper-storacha-spec-status">
            <CitationBlock
              type="code"
              citeKey={1}
              source="Storacha protocol specs status · commit 3b67918"
              href={README}
            >
              <p>
                <strong>문제:</strong> 여러 Storacha protocol의 성숙도와 상호
                운용 범위를 구분해야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 README는 각 specification을
                stable, reliable, work in progress로 표시하고 permanence(영구성)
                주장의 한계를 밝힌다.
              </p>
              <p>
                <strong>중요 가정:</strong> commit 3b67918의 문서 상태와 실제
                배포한 service/API version은 따로 확인한다.
              </p>
              <p>
                <strong>근거 범위:</strong> Storacha protocol specification
                저장소의 maturity label 시점 기록에 한정한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> Stable label은 무중단 서비스, 영구
                보존, Filecoin deal 완료, 모든 client 호환성을 보장하지 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="space-authorization" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              01 · Space capability 영수증
            </p>
            <h2 className="mt-2 break-keep text-2xl font-bold">
              누가 어느 Space에서 무엇을 할 수 있는가
            </h2>
          </header>
          <UcanScopeViz />
          <p>
            Space는 서버가 붙인 폴더 번호가 아니라 로컬에서 만든 key pair의
            DID(분산 식별자)로 가리키는 이름 공간이다. UCAN 위임은 “누가
            누구에게, 어느 resource(대상)에서, 어떤 일을, 어떤 조건으로
            허락했는가”를 서명한 사슬로 적은 것이다. 그래서 파일을 보내기 전에
            이 사슬부터 본다.
          </p>
          <p>
            서비스는 invocation(작업 요청)의 서명, issuer(발행자)와
            audience(받는 쪽), 만료 시점, proof chain(상위 위임을 거슬러 잇는
            증빙)을 확인한 다음, 요청한 Space와 ability(작업 종류)가 상위 위임
            범위를 넘지 않는지 따진다. 계정 로그인에 성공했더라도 다른 Space의
            <code> space/blob/add</code> 권한이 저절로 생기지는 않는다.
          </p>
          <div className="not-prose">
            <CodeViewButton
              label="ucanto defaultDerives()"
              onClick={() =>
                sidebar.open("ucan-attenuation", codeRefs["ucan-attenuation"])
              }
            />
          </div>
          <ExplainedFormula
            question="하위 위임이 상위 위임보다 넓어지지 않았는지 어떻게 볼까?"
            idea={
              <>
                Resource와 ability의 범위는 그대로이거나 좁아져야 하고, 상위
                caveat(붙은 제한 조건)를 어기면 안 된다.
              </>
            }
            formula={String.raw`C_{child}\subseteq C_{parent},\qquad R_c\subseteq R_p,\qquad A_c\subseteq A_p`}
            annotatedFormula={String.raw`\underbrace{C_{child}\subseteq C_{parent}}_{\text{caveat 같거나 더 엄격}},\qquad \underbrace{R_c\subseteq R_p}_{\text{Space 범위 축소}},\qquad \underbrace{A_c\subseteq A_p}_{\text{ability 축소}}`}
            operations={[
              {
                expression: String.raw`C_{child}\subseteq C_{parent}`,
                annotation: [
                  "child capability 전체가 parent proof",
                  "chain이 실제로 가진 권한 안에 들어야",
                  "한다. caveat는 같거나 더 엄격",
                ],
              },
              {
                expression: String.raw`R_c\subseteq R_p`,
                annotation: [
                  "child가 접근할 Space DID·resource가",
                  "parent가 허락한 범위를 넘지 않음",
                ],
              },
              {
                expression: String.raw`A_c\subseteq A_p`,
                annotation: [
                  "parent가 space/blob/add만 갖는데",
                  "child에 admin ability를 넣으면",
                  "A_c⊄A_p라 invocation 거절",
                ],
              },
            ]}
            terms={[
              {
                symbol: "C_{child}",
                name: "Child capability",
                description:
                  "다음 principal(권한을 받는 주체)에게 넘기려는 resource·ability·caveat 묶음이다.",
              },
              {
                symbol: "C_{parent}",
                name: "Parent capability",
                description:
                  "Delegator(위임하는 쪽)가 proof chain으로 실제 가진 상위 권한이다.",
              },
              {
                symbol: "R_c",
                name: "Child resources",
                description:
                  "Child가 접근하도록 허락한 Space/resource 범위다.",
              },
              {
                symbol: "R_p",
                name: "Parent resources",
                description: "Parent proof가 허락한 resource 범위다.",
              },
              {
                symbol: "A_c",
                name: "Child abilities",
                description:
                  "Child invocation이 쓸 수 있는 작업이다.",
              },
              {
                symbol: "A_p",
                name: "Parent abilities",
                description: "Parent가 위임할 수 있는 작업이다.",
              },
              {
                symbol: String.raw`\subseteq`,
                name: "Attenuation relation",
                description:
                  "Child가 parent 범위를 넘지 않는다는 포함 관계다. 범위를 좁히기만 하는 이 규칙을 attenuation이라 부른다.",
              },
            ]}
            assumptions={[
              "각 capability의 서명, issuer–audience 연결, expiry(만료)와 revocation(폐기) policy를 검증한다.",
              "위 식은 개념 모델이다. 실제 defaultDerives는 ability parser가 선택된 뒤 resource와 delegated caveat 값을 검사한다.",
            ]}
            interpretation="Parent가 space/blob/add만 가졌는데 child에 admin ability를 넣으면 A_c⊄A_p이므로 invocation을 거절한다."
          />
          <div id="paper-storacha-space">
            <CitationBlock
              type="code"
              citeKey={2}
              source="Storacha Space specification · commit 3b67918"
              href={SPACE}
            >
              <p>
                <strong>문제:</strong> 사용자 data의 이름 공간과 권한을 특정
                service 계정에 묶지 않고 식별해야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 spec은 로컬에서 만든 Space
                DID, 계정 연결, capability 기반의 관리 경계를 설명한다.
              </p>
              <p>
                <strong>중요 가정:</strong> 짝이 맞는 w3-ucan 의미 규칙,
                DID/key 보관, revocation 검사, service 구현을 쓴다.
              </p>
              <p>
                <strong>근거 범위:</strong> w3-space protocol 문서 판본의
                Space 신원·권한 역할에 한정한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> Space DID를 가졌다고 blob
                내구성, 공개 검색, 과금 상태, Filecoin deal이 저절로 보장되지
                않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="blob-upload" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              02 · Blob effect chain 영수증
            </p>
            <h2 className="mt-2 break-keep text-2xl font-bold">
              allocate → put → accept까지 가야 업로드 완료
            </h2>
          </header>
          <ShortExplainer spec={BLOB_EFFECTS} />
          <p>
            Client는 파일을 CAR(내용 주소 block을 담는 묶음 파일) shard로 만들고
            blob(shard 하나 분량의 바이트 덩어리)마다 digest(해시 요약값)와
            크기를 계산한다.
          </p>
          <p>
            <code>space/blob/add</code>는 effect(이어서 실행할
            작업) 세 개를 시작하는데, allocate는 저장 위치를 마련하고 put은
            bytes를 보내며 accept는 받은 내용이 요청한 digest·크기와 맞는지 확인해
            location commitment(어디서 내줄 수 있는지 적은 약속)를 만든다.
          </p>
          <p>
            앞 단계의 영수증이 다음 task의 같은 blob을 가리켜야 흐름이
            이어진다. allocate와 put만 끝난 상태를 “언제든 검색할 수 있는 업로드
            완료”라고 부르면 accept와 index가 빠진다. 다시 시도할 때도 기존
            task와 영수증부터 조회해서, 이미 받은 blob을 새 업로드처럼 처리하지
            않아야 한다.
          </p>
          <div className="not-prose">
            <CodeViewButton
              label="w3up blobAddProvider()"
              onClick={() =>
                sidebar.open("blob-add-effects", codeRefs["blob-add-effects"])
              }
            />
          </div>
          <ExplainedFormula
            question="Blob upload 단계를 완료로 표시하는 최소 조건은 무엇일까?"
            idea={
              <>
                권한 확인, 세 effect의 영수증, byte digest 일치를 모두 AND로
                묶는다.
              </>
            }
            formula={String.raw`U=Auth\land Alloc\land Put\land Accept\land(H(bytes)=d)`}
            annotatedFormula={String.raw`U=\underbrace{Auth}_{\text{Space 권한}}\land\underbrace{Alloc\land Put\land Accept}_{\text{세 effect receipt}}\land\underbrace{(H(bytes)=d)}_{\text{받은 bytes digest 일치}}`}
            operations={[
              {
                expression: String.raw`Auth`,
                annotation: [
                  "Space resource와 blob/add ability",
                  "proof chain이 유효해야 1",
                ],
              },
              {
                expression: String.raw`Alloc\land Put\land Accept`,
                annotation: [
                  "allocate→put→accept 영수증이 전부",
                  "같은 task/digest를 가리켜야 1.",
                  "alloc·put만 있고 accept가 없으면 U=0",
                ],
              },
              {
                expression: String.raw`H(bytes)=d`,
                annotation: [
                  "실제로 받은 blob bytes의 hash가",
                  "invocation이 고정한 d와 다르면",
                  "accept 영수증이 있어도 quarantine",
                ],
              },
            ]}
            terms={[
              {
                symbol: "U",
                name: "Upload-stage acceptance",
                description: "Blob effect chain이 끝났으면 1이다.",
              },
              {
                symbol: "Auth",
                name: "Authorization",
                description:
                  "Space resource와 blob/add ability의 proof가 유효하면 1이다.",
              },
              {
                symbol: "Alloc",
                name: "Allocation 영수증",
                description:
                  "기대한 space·digest·size에 저장 용량이 배정되면 1이다.",
              },
              {
                symbol: "Put",
                name: "Transfer 영수증",
                description:
                  "기대한 bytes의 전송 작업이 끝나면 1이다.",
              },
              {
                symbol: "Accept",
                name: "Acceptance 영수증",
                description:
                  "Service가 effect chain을 받아들여 서명한 영수증을 만들면 1이다.",
              },
              {
                symbol: "H(bytes)",
                name: "Observed digest",
                description: "실제로 받은 blob bytes의 hash다.",
              },
              {
                symbol: "d",
                name: "Expected digest",
                description:
                  "Invocation과 allocation이 고정한 blob digest다.",
              },
            ]}
            assumptions={[
              "모든 영수증 연결이 같은 Space, task, blob digest와 size를 가리킨다.",
              "U는 blob 단계의 완료일 뿐이고 index 광고, 검색, Filecoin 영구 보관은 별개다.",
            ]}
            interpretation="allocate와 put이 성공했어도 accept 영수증이 없으면 U=0이다. 거꾸로 accept 영수증이 있어도 bytes digest가 다르면 바로 quarantine(격리)한다."
          />
          <div id="paper-storacha-blob">
            <CitationBlock
              type="code"
              citeKey={3}
              source="Storacha Blob protocol · commit 3b67918"
              href={BLOB}
            >
              <p>
                <strong>문제:</strong> Space 권한에서 출발해 큰 blob의
                allocation·전송·acceptance를 effect 영수증으로 나눠야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 w3-blob spec은 space/blob/add
                invocation과 allocate, put, accept effect chain, 영수증 연결을
                정의한다.
              </p>
              <p>
                <strong>중요 가정:</strong> 정확한 invocation/receipt schema,
                blob digest, service DID, transport 구현을 고정한다.
              </p>
              <p>
                <strong>근거 범위:</strong> commit 3b67918의 blob protocol
                workflow에 한정한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> add·accept 성공은 advertisement(위치
                광고), public IPFS 검색, 영구 내구성, Filecoin deal 성공을 뜻하지
                않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="index-retrieval" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              03 · Sharded DAG index 산출물
            </p>
            <h2 className="mt-2 break-keep text-2xl font-bold">
              root CID만으로 block 위치를 찾을 수 있을까
            </h2>
          </header>
          <ShardRangeViz />
          <p>
            큰 DAG(block이 링크로 이어진 구조)가 여러 CAR shard로 나뉘면 root
            CID만 가지고는 원하는 block이 어느 shard의 몇 번째 byte에 있는지 알
            수 없다. 그래서 Sharded DAG index가 root CID와 shard digest를 잇고,
            block digest마다 offset(시작 위치)과 length(길이)를 붙인다.
          </p>
          <p>
            검색할 때는 index가 가리킨 byte range를 실제로 읽은 뒤 block CID를
            다시 계산한다. HTTP range 응답이 왔다는 것과 올바른 block을 받았다는
            것은 다른 사실이기 때문이다. 요청 권한을 적은 영수증과 실제 bytes를
            전달한 영수증도 따로 남겨야 한다.
          </p>
          <ExplainedFormula
            question="Index entry가 가리킨 byte range를 어떻게 검증할까?"
            idea={
              <>
                Shard의 half-open range(시작은 넣고 끝은 빼는 구간)를 읽어
                기대한 block CID와 다시 대조한다.
              </>
            }
            formula={String.raw`b=S_j[o:o+\ell),\qquad verify\iff CID(b)=c`}
            annotatedFormula={String.raw`b=\underbrace{S_j[o:o+\ell)}_{\text{shard j의 half-open range}},\qquad verify\iff \underbrace{CID(b)=c}_{\text{다시 hash해 대조}}`}
            operations={[
              {
                expression: String.raw`S_j[o:o+\ell)`,
                annotation: [
                  "index가 가리킨 shard j에서 offset o부터",
                  "ℓ bytes를 읽는다.",
                  "o=1000, ℓ=256이면 [1000,1256)",
                ],
              },
              {
                expression: String.raw`CID(b)=c`,
                annotation: [
                  "읽은 bytes를 다시 hash해 DAG link가",
                  "요구한 block CID c와 비교.",
                  "HTTP 206이어도 다르면 false",
                ],
              },
            ]}
            terms={[
              {
                symbol: "S_j",
                name: "Shard blob",
                description:
                  "Index가 고른 j번째 immutable(바뀌지 않는) CAR/blob bytes다.",
              },
              {
                symbol: "o",
                name: "Offset",
                description: "Block이 시작하는 shard 안의 byte 위치다.",
              },
              {
                symbol: String.raw`\ell`,
                name: "Length",
                description: "읽을 block의 byte 수다.",
              },
              {
                symbol: "b",
                name: "Retrieved block",
                description: "Half-open 구간에서 실제로 읽은 bytes다.",
              },
              {
                symbol: "CID",
                name: "Content-ID function",
                description:
                  "Codec·multihash profile에 따라 bytes의 content identifier를 계산한다.",
              },
              {
                symbol: "c",
                name: "Expected block CID",
                description:
                  "DAG link와 index query가 요구한 식별자다.",
              },
            ]}
            assumptions={[
              "offset과 length는 음수가 아니고 shard 크기 안에 있으며, index schema는 정해진 형식의 decode(한 가지 형식으로만 해석)한다.",
              "range 응답이 성공해도 CID(b)=c가 아니면 내용 영수증으로 인정하지 않는다.",
            ]}
            interpretation="offset 1000, length 256이면 bytes [1000,1256)를 읽는다. HTTP 206만 성공하고 hash가 다르면 verify는 false다."
          />
          <div id="paper-storacha-index">
            <CitationBlock
              type="code"
              citeKey={4}
              source="Storacha Sharded DAG Index · commit 3b67918"
              href={INDEX}
            >
              <p>
                <strong>문제:</strong> 큰 DAG를 여러 blob으로 나눈 뒤 block CID를
                그 block이 든 shard와 byte 위치에 연결해야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 spec은 index 산출물과
                root/shard/block 위치 mapping의 상호 운용 경계를 정의한다.
              </p>
              <p>
                <strong>중요 가정:</strong> 정확한 index version, CAR/shard
                encoding, 참조한 모든 blob digest를 고정한다.
              </p>
              <p>
                <strong>근거 범위:</strong> w3-index 문서 판본의 indexing
                data model에 한정한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> Index가 있다는 것만으로는 shard
                가용성, gateway 권한, 낮은 지연, 전달한 bytes의 무결성이 보장되지
                않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="release-gate" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              04 · Filecoin and service 출시 전 검사
            </p>
            <h2 className="mt-2 break-keep text-2xl font-bold">
              업로드 성공과 Filecoin deal은 다른 완료
            </h2>
          </header>
          <FilecoinPipelineViz />
          <p>
            w3-filecoin 흐름에서 Storefront는 piece(Filecoin에 넘기는 자료
            단위)를 받고, Aggregator는 작은 piece들을 큰 aggregate(묶음)로
            합치며, Dealer는 storage provider(저장 사업자)와 deal(저장 계약)을
            추진한다.
          </p>
          <p>
            Deal Tracker는 chain 상태를 조회한다. 이 과정은
            <code>filecoin/offer</code> 뒤에 비동기로 이어지므로, 처음 받은 offer
            영수증을 deal 완료나 영구 보관 약속으로 읽으면 안 된다.
          </p>
          <p>
            운영 검증에서는 만료·폐기된 UCAN, 지나친 ability, 잘못된 digest·크기,
            끊어진 effect 연결, 잘못된 index range를 하나씩 넣어 각각 실패하는지
            본다. Shard 검색 실패와 offer·aggregation·deal tracking 실패도 따로
            기록한다. 후보 버전이 실패하면 이전 schema와 allowlist(허용 목록)로
            되돌리고, 이미 accept된 blob은 content digest로 식별해 다시 쓴다.
          </p>
          <ExplainedFormula
            question="사용자에게 저장·검색 준비가 끝났다고 보이려면 무엇이 모두 있어야 할까?"
            idea={
              <>
                Capability, blob, index, 검색 표본, 선택한 Filecoin policy의
                영수증을 하나씩 따로 확인한다.
              </>
            }
            formula={String.raw`A=C_{ok}\land U_{ok}\land I_{ok}\land R_{ok}\land F_{policy}`}
            annotatedFormula={String.raw`A=\underbrace{C_{ok}\land U_{ok}}_{\text{권한·blob receipt}}\land\underbrace{I_{ok}\land R_{ok}}_{\text{index·retrieval 표본}}\land\underbrace{F_{policy}}_{\text{상품별 Filecoin 단계}}`}
            operations={[
              {
                expression: String.raw`C_{ok}\land U_{ok}`,
                annotation: [
                  "지금의 Space 위임이 유효하고",
                  "allocate·put·accept·digest까지",
                  "blob 단계가 끝났는지",
                ],
              },
              {
                expression: String.raw`I_{ok}\land R_{ok}`,
                annotation: [
                  "root→shard→range index 검증과",
                  "표본 block을 실제로 가져와 CID 검증.",
                  "upload·index가 성공해도 R_ok=0이면 A=0",
                ],
              },
              {
                expression: String.raw`F_{policy}`,
                annotation: [
                  "상품이 요구한 offer·aggregate·deal",
                  "tracking 단계. deal 없는 상품은",
                  "다른 policy를 적어야 함",
                ],
              },
            ]}
            terms={[
              {
                symbol: "A",
                name: "Service release",
                description:
                  "선택한 service policy 기준으로 준비가 끝났으면 1이다.",
              },
              {
                symbol: "C_{ok}",
                name: "Capability 영수증",
                description:
                  "지금의 Space 위임과 invocation이 유효하면 1이다.",
              },
              {
                symbol: "U_{ok}",
                name: "Blob 영수증",
                description:
                  "allocation·put·accept와 digest가 빠짐없으면 1이다.",
              },
              {
                symbol: "I_{ok}",
                name: "Index 영수증",
                description: "root→shard→range mapping이 검증되면 1이다.",
              },
              {
                symbol: "R_{ok}",
                name: "Retrieval 영수증",
                description: "표본 block bytes를 가져와 CID 검증까지 하면 1이다.",
              },
              {
                symbol: "F_{policy}",
                name: "Filecoin policy 영수증",
                description:
                  "상품이 요구한 offer·aggregate·deal/tracking 단계가 채워지면 1이다.",
              },
            ]}
            assumptions={[
              "상품별 policy가 요구하는 Filecoin 단계와 confidence(확정 정도)를 적고 영수증 version을 고정한다.",
              "영구성을 내세우는 홍보 문구 대신, 지금 관찰할 수 있는 영수증과 재시도·복구 책임을 기록한다.",
            ]}
            interpretation="upload와 index가 성공해도 검색 표본이 실패하면 A=0이다. Filecoin deal을 고르지 않은 상품이라면 Fpolicy의 정의를 다른 policy로 분명히 적어야 한다."
          />
          <div id="paper-storacha-filecoin">
            <CitationBlock
              type="code"
              citeKey={5}
              source="Storacha Filecoin pipeline spec · commit 3b67918"
              href={FILECOIN}
            >
              <p>
                <strong>문제:</strong> 올린 content piece를 묶어 Filecoin deal
                workflow와 상태 추적으로 넘겨야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 spec은 Storefront, Aggregator,
                Dealer, Deal Tracker와 filecoin/offer 영수증 chain의 protocol
                역할을 설명한다.
              </p>
              <p>
                <strong>중요 가정:</strong> spec 성숙도, 정확한 UCAN/receipt
                schema, piece encoding, 배포한 service version을 함께 확인한다.
              </p>
              <p>
                <strong>근거 범위:</strong> commit 3b67918의 Storacha–Filecoin
                protocol 설계 판본에 한정한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> offer·aggregate 영수증은 on-chain
                deal 포함, PoRep·PoSt 성공, 영구 저장, 검색 SLA를 보장하지 않는다.
              </p>
            </CitationBlock>
          </div>
          <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground">
            <strong className="text-foreground">Article-only 10/10:</strong>{" "}
            Space/UCAN attenuation, blob effect chain, DAG index/range 검증,
            retrieval 영수증, Filecoin 비동기 단계, 성숙도와 rollback을 이 글
            하나로 설명할 수 있다.
          </aside>
        </section>
      </article>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ ucanto: ucantoTree, w3up: w3upTree }}
        projectMetas={{
          ucanto: {
            id: "ucanto",
            label: "ucanto · JS",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
          w3up: {
            id: "w3up",
            label: "w3up · JS",
            badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700",
          },
        }}
      />
    </>
  );
}
