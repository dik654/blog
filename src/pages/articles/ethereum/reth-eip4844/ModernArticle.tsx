import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECORDS, REFERENCE, CHECKS, HANDOFF, SOURCES, REVIEW } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import type { ProjectMeta } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import RethEip4844Locator, {
  RethEip4844MapReturn,
} from "./RethEip4844Locator";
import {
  alloyEip4844Tree,
  rethEip4844Tree,
} from "./modernFileTree";
import { modernCodeRefs } from "./modernCodeRefs";
import { BlobBoundaryViz } from "./viz/ModernEip4844Viz";
import TamperCheckViz from "./viz/TamperCheckViz";

const PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
  alloy: {
    id: "alloy",
    label: "Alloy v2.5.0 · Rust",
    badgeClass: "bg-sky-500/10 border-sky-500 text-sky-700",
  },
};

export default function ModernRethEip4844() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">거래에 적힌 32바이트는 어느 블롭을 가리킬까?</h2>
        <BlobBoundaryViz />
        <p className="text-lg leading-8">
          거래 한 건과 함께 롤업 데이터를 보냈다. 원문은 131,072바이트인데
          거래 본문에서 이 자료를 가리키는 값은 32바이트다. 원문은
          어디에 있고, 받는 쪽에서는 두 기록이 한 쌍인지 어떻게 알까?
        </p>
        <p>
          롤업에서 한 번에 모은 데이터를 32바이트짜리 칸 4096개에 맞춰
          기록한 덩어리가 <strong>블롭(Blob)</strong>이다. 이 예의 블롭을 B₀라고 하자.
          거래에는 B₀를 가리키는 값 h₀를 적고, B₀와 검증에 필요한 두 값은{" "}
          <strong>사이드카(sidecar)</strong>라는 별도 묶음에 싣는다.
        </p>
        <p>
          두 값 중 하나는 B₀에 대응하는 48바이트짜리 커밋먼트(commitment) C₀다.
          C₀에서 거래의 참조값인 버전 해시(versioned hash) h₀를 다시 구할 수 있다.
          다른 하나는 B₀와 C₀의 관계를 확인할 때 쓰는 48바이트짜리 증명(proof) π₀다.
        </p>
        <p>
          받는 쪽은 네 목록의 길이와 순서를 확인하고 같은 번호에 있는 값을
          대조한다. C₀에서 구한 값이 h₀와 같고 B₀·C₀·π₀가 KZG 검증까지
          통과해야 두 기록을 한 쌍으로 받아들인다. 아래첨자 0은 각 목록의
          첫 번째 자리를 뜻한다.
        </p>
        <RethEip4844Locator current="reth-eip4844" />
        <ContentBoundary article="reth-eip4844" />
      </section>

      <section id="body-sidecar" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">거래와 사이드카에서 같은 번호의 항목을 찾는다</h2>
        <ShortExplainer spec={RECORDS} />
        <p>
          실행 노드가 유형 3 거래(Type-3 transaction)를 받았다. 본문에는 실행 필드와
          블롭 가스 가격의 상한, 블롭 참조 목록이 있다. 이 목록의
          첫 칸 <code className="wrap-anywhere">blob_versioned_hashes[0]</code>에 h₀가 들어 있다.
        </p>
        <dl className="not-prose grid grid-cols-1 gap-3 wrap-anywhere md:grid-cols-2">
          <div className="min-w-0 border border-border p-4">
            <dt className="font-bold">거래 본문에 남는 값</dt>
            <dd className="mt-2 text-sm leading-6">
              h₀와 블롭 가스 가격의 상한, 실행 필드를 읽는다.
              실행 페이로드가 어느 블롭을 가리키는지 알 수 있다.
              B₀를 실제로 구할 수 있는지, 증명이 유효한지는 따로 확인한다.
            </dd>
          </div>
          <div className="min-w-0 border border-border p-4">
            <dt className="font-bold">사이드카에 담긴 값</dt>
            <dd className="mt-2 text-sm leading-6">
              세 목록의 첫 칸인 <code>blobs[0]</code>, <code>commitments[0]</code>,{" "}
              <code>proofs[0]</code>에서 B₀, C₀, π₀를 읽는다.
              서명된 거래 중 어느 것과 짝을 이루는지 알려면 거래에 적힌 참조값이 필요하다.
            </dd>
          </div>
        </dl>
        <p>
          두 기록을 나누면 블롭 원문 전체를 실행 페이로드에 넣어 영구히
          보관할 필요가 없다. 그 대신 원문과 참조값이 서로 맞는지 확인해야 한다.
          예를 들어 거래가 블롭 두 개를 가리키는데 사이드카에는 한 묶음만
          있다면 두 번째 참조값과 대조할 자료가 없다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() => sidebar.open("transaction-fields", modernCodeRefs["transaction-fields"])}
          />
          <span className="text-xs text-muted-foreground">
            Alloy · 거래에 적힌 참조값을 검증 함수에 넘기는 부분
          </span>
          <CodeViewButton
            onClick={() => sidebar.open("sidecar-fields", modernCodeRefs["sidecar-fields"])}
          />
          <span className="text-xs text-muted-foreground">
            Alloy · 블롭과 커밋먼트, 증명을 담는 세 목록
          </span>
        </div>
      </section>

      <section id="versioned-binding" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">첨부한 C₀에서 거래의 참조값 h₀를 다시 구한다</h2>
        <ShortExplainer spec={REFERENCE} />
        <p>
          거래 본문에 적힌 h₀는 32바이트이고 사이드카에 담긴 C₀는 48바이트다.
          두 값을 대조하려면 거래를 만들 때와 같은 방식으로 C₀에서 참조값을 구해야 한다.
          그 값의 첫 바이트는 검증 방식을 나타낸다. 여기서는 KZG를 뜻하는 <code>0x01</code>이다.
        </p>
        <ExplainedFormula
          question="48바이트인 C₀에서 32바이트인 h₀를 어떻게 구할까?"
          idea="C₀에 SHA-256을 적용한 뒤 첫 바이트만 바꾼다. C₀에서 B₀를 복원할 수는 없고 KZG 증명도 따로 확인한다."
          formula={String.raw`h_0=\mathtt{0x01}\,\|\,\operatorname{SHA256}(C_0)[1{:}32]`}
          mobileFormula={String.raw`\begin{gathered}h_0=\mathtt{0x01}\,\|\\\,\operatorname{SHA256}(C_0)[1{:}32]\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}d&=\underbrace{\operatorname{SHA256}(C_0)}_{\text{48바이트에서 32바이트로}}\\h_0&=\underbrace{\mathtt{0x01}}_{\text{KZG 버전}}\,\|\,\underbrace{d[1{:}32]}_{\text{뒤의 31바이트}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\operatorname{SHA256}(C_0)`,
              annotation: ["48바이트인 C₀를 입력한다.", "32바이트인 해시값 d를 얻는다."],
            },
            {
              expression: String.raw`d[1{:}32]`,
              annotation: ["해시값의 첫 바이트를 제외한다.", "뒤의 31바이트는 그대로 둔다."],
            },
            {
              expression: String.raw`\mathtt{0x01}\,\|\,d[1{:}32]`,
              annotation: ["맨 앞에 KZG 버전 0x01을 붙인다.", "결과 h₀는 32바이트다."],
            },
          ]}
          terms={[
            { symbol: "C₀", name: "KZG commitment", description: "블롭 B₀에 대응하는 48바이트 값이다." },
            { symbol: "d", name: "SHA-256 digest", description: "C₀에서 얻은 32바이트 중간값이다." },
            { symbol: "h₀", name: "Versioned hash", description: "거래 본문에 적는 32바이트짜리 블롭 참조값이다." },
          ]}
          assumptions={[
            "EIP-4844 v0에서 KZG 버전은 0x01이다.",
            "커밋먼트를 바이트로 바꾸는 방식과 SHA-256에 넣는 순서를 고정한다.",
            "거래의 참조값과 블롭 증명을 각각 확인한다.",
          ]}
          interpretation="C₀만 있어도 h₀를 계산할 수 있다. 따라서 h₀가 일치해도 B₀를 구할 수 있는지, 증명 π₀가 유효한지는 알 수 없다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() => sidebar.open("versioned-hash", modernCodeRefs["versioned-hash"])}
          />
          <span className="text-xs text-muted-foreground">
            Alloy v2.5.0 · kzg_to_versioned_hash
          </span>
        </div>
      </section>

      <section id="validation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">목록의 길이와 순서, 참조값, 증명을 확인한다</h2>
        <ShortExplainer spec={CHECKS} />
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          {[
            ["01 · 개수와 순서", "거래의 참조값과 사이드카의 블롭, 커밋먼트, 증명이 각각 1개다. 같은 번호끼리 짝을 짓는다."],
            ["02 · 참조값", "C₀에서 다시 구한 버전 해시가 거래의 0번 칸에 적힌 h₀와 같은지 본다."],
            ["03 · KZG 증명", "B₀·C₀·π₀를 일괄 검증 함수에 넣고 결과가 true인지 본다."],
          ].map(([title, body]) => (
            <li key={title} className="bg-background p-4">
              <strong className="block text-xs text-primary">{title}</strong>
              <span className="mt-2 block break-keep">{body}</span>
            </li>
          ))}
        </ol>
        <TamperCheckViz />
        <p>
          개수가 다르면 모든 항목에 짝을 지어 줄 수 없다. 개수가 같아도
          같은 번호의 커밋먼트에서 구한 값이 거래의 참조값과 다르면 검증은
          거기서 끝난다. 참조값이 일치하더라도 증명 π₀가 B₀와 C₀의 관계를
          뒷받침하지 못하면 검증을 통과하지 못한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() => sidebar.open("sidecar-binding", modernCodeRefs["sidecar-binding"])}
          />
          <span className="text-xs text-muted-foreground">개수와 버전 해시 대조</span>
          <CodeViewButton
            onClick={() => sidebar.open("sidecar-proof", modernCodeRefs["sidecar-proof"])}
          />
          <span className="text-xs text-muted-foreground">블롭의 KZG 증명 일괄 검증</span>
        </div>
      </section>

      <section id="implementation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth가 형식을 고르고 Alloy가 자료를 검증한다</h2>
        <ShortExplainer spec={HANDOFF} />
        <div className="not-prose grid gap-px bg-border p-px text-sm leading-6 sm:grid-cols-3">
          {[
            ["Reth v2.8.1", "거래와 사이드카 버전을 확인하고 Alloy에 검증을 맡긴다."],
            ["Alloy v2.5.0", "같은 번호의 항목을 대조하고 버전 해시와 KZG 증명을 확인한다."],
            ["Reth BlobStore", "검증에 성공한 사이드카만 저장 대상으로 받는다."],
          ].map(([title, body], index) => (
            <div key={title} className="bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong className="mt-2 block text-sm">{title}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          Reth v2.8.1은 EIP-4844의 v0 사이드카와 EIP-7594의 v1 사이드카를 구분한다.
          어느 버전을 허용할지는 현재 적용 중인 포크와 노드 설정에 따라 달라진다.
          이 글에서 쓴 B₀·C₀·π₀는 v0을 허용하는 경우의 예다.
        </p>
        <p>
          거래 대기열에서 검사할 때는 Reth가 <code className="wrap-anywhere">transaction.validate_blob</code>을 호출한다.
          Alloy v2.5.0의 <code className="wrap-anywhere">BlobTransactionSidecarVariant</code>는
          선택한 버전에 맞춰 검증 함수를 호출한다. v1에도 이 예의 v0 구조를 그대로 적용할 수는 없다.
        </p>
        <p>
          검증에 실패하면 Reth는 실패 횟수를 기록하고 대기열에 넣을 수 없는 이유를
          EIP-4844 오류로 돌려준다. 성공하면 걸린 시간을 기록하고 추출한 사이드카를
          저장 단계로 보낸다. 거래가 실제로 대기열에 남을지는 다음 글에서 살핀다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() => sidebar.open("sidecar-version-boundary", modernCodeRefs["sidecar-version-boundary"])}
          />
          <span className="text-xs text-muted-foreground">Reth · 포크별 사이드카 버전</span>
          <CodeViewButton
            onClick={() => sidebar.open("alloy-sidecar-variant", modernCodeRefs["alloy-sidecar-variant"])}
          />
          <span className="text-xs text-muted-foreground">Alloy · 버전에 맞는 검증 함수 호출</span>
          <CodeViewButton
            onClick={() => sidebar.open("reth-delegation", modernCodeRefs["reth-delegation"])}
          />
          <span className="text-xs text-muted-foreground">Reth · 오류 기록과 검증된 사이드카 전달</span>
        </div>
      </section>

      <section id="paper-eip4844" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">표준이 정한 형식과 노드가 정한 저장 방침을 구분한다</h2>
        <ShortExplainer spec={SOURCES} />
        <CitationBlock
          type="paper"
          citeKey={1}
          source="EIP-4844 · Shard Blob Transactions"
          href="https://eips.ethereum.org/EIPS/eip-4844"
        >
          <p>EIP-4844는 유형 3 거래와 v0 사이드카의 형식, 버전 해시와 네트워크에서 검사할 세 조건을 정한다.</p>
          <p>이 규격이 블롭의 영구 보존이나 롤업 내부 실행의 정확성을 보장하지는 않는다. 거래 대기열과 저장 방침은 클라이언트마다 다를 수 있다.</p>
        </CitationBlock>
        <CitationBlock
          type="code"
          citeKey={2}
          source="Reth v2.8.1 · d763342fa185"
          href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"
        >
          <p>Reth v2.8.1의 거래 대기열 코드에서 사이드카 버전을 고르고 Alloy에 검증을 맡기는 부분을 읽는다. 실패를 집계하거나 검증한 사이드카를 넘기는 부분도 확인한다.</p>
          <p>개발 중인 main 브랜치나 다른 버전에서는 포크 일정과 크레이트 구조가 달라질 수 있다.</p>
        </CitationBlock>
        <CitationBlock
          type="code"
          citeKey={3}
          source="Alloy v2.5.0 · EIP-4844 transaction and sidecar"
          href="https://github.com/alloy-rs/alloy/tree/v2.5.0/crates/eips/src/eip4844"
        >
          <p>Reth v2.8.1이 사용하는 Alloy v2.5.0에서 거래 필드와 v0 사이드카 구조, 버전 해시와 KZG 검증을 확인한다.</p>
          <p>코드만 보고 특정 환경의 처리 속도나 블롭을 구할 수 있는 기간을 판단할 수는 없다.</p>
        </CitationBlock>
      </section>

      <section id="reth-eip4844-review" className="scroll-mt-20 space-y-5 border-y border-border py-5" aria-labelledby="reth-eip4844-review-heading">
        <h2 id="reth-eip4844-review-heading" className="break-keep text-2xl font-bold">블롭 하나를 제출하고 확인하는 과정을 되짚는다</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          {[
            ["01 · 두 기록", "거래가 블롭 두 개를 가리키는데 사이드카에 한 묶음만 있다면 어느 칸의 짝이 빠졌을까? (답: 2절)"],
            ["02 · 참조값", "C₀만으로 h₀를 다시 구할 수 있다면, 아직 확인하지 못한 것은 무엇일까? (답: 3절)"],
            ["03 · 검증", "길이와 순서가 맞고 h₀도 일치한다. 마지막으로 어떤 세 값을 함께 확인할까? (답: 4절)"],
          ].map(([title, body]) => (
            <li key={title} className="bg-background p-4">
              <strong className="block text-xs text-primary">{title}</strong>
              <span className="mt-2 block break-keep">{body}</span>
            </li>
          ))}
        </ol>
      </section>

      <RethEip4844MapReturn current="reth-eip4844" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={modernCodeRefs}
        fileTrees={{ reth: rethEip4844Tree, alloy: alloyEip4844Tree }}
        projectMetas={PROJECT_META}
      />
    </article>
  );
}
