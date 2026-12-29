import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_3, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import EthereumStatePathLocator, { EthereumStateMapReturn } from "../state-shared/EthereumStatePathLocator";
import MptProofTraceViz, { StateRootNestingViz } from "./viz/MptProofTraceViz";
import HexPrefixPackingViz from "./viz/HexPrefixPackingViz";
import ProofOutcomeViz from "./viz/ProofOutcomeViz";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">1. 이 블록에서 내 계정의 잔액은 10일까?</h2>
        <MptProofTraceViz />
        <p className="max-w-3xl text-lg leading-8 text-foreground/90">블록 헤더에서 믿을 만한 32바이트 값 <code>stateRoot</code>를 얻었다고 가정하자. 이 값은 해당 블록의 계정 상태를 대표한다. 이제 증명 제공자가 보낸 계정 주소와 몇 개의 노드로 그 계정의 잔액이 10인지 확인하려 한다. 주소에서 길을 찾고 맨 위의 루트부터 계정 값이 든 잎까지 연결이 맞는지 대조하면 된다.</p>

        <p>이더리움은 주소를 따라 값을 찾는 자료구조인 트라이(trie)를 쓴다. 정식 이름은 Modified Merkle Patricia Trie이고 줄여서 MPT라고 부른다. 패트리샤 압축으로 여러 경로의 공통 구간을 묶고, 머클 참조로 하위 노드의 바이트를 루트까지 연결한다. 계정 값 한 글자를 바꾸면 잎에서 루트까지의 참조도 달라진다.</p>
        <p>MPT 노드를 데이터베이스에 저장할 수 있다. B+ 트리의 페이지, LSM의 압축 정리, MDBX의 트랜잭션은 데이터를 디스크에 저장하고 유지하는 데 쓰인다. MPT로 확인하는 것은 특정 경로와 값이 신뢰한 루트에 연결되는지다. 디스크에 영구 저장하거나 트랜잭션을 처리하는 기능은 데이터베이스가 맡는다.</p>
        <EthereumStatePathLocator current="mpt-proof" />
      </section>

      <section id="path-encoding" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">2. 주소에서 얻은 64칸의 경로를 어떻게 줄일까?</h2>
        <HexPrefixPackingViz />
        <p>이더리움의 계정 트라이는 주소의 정해진 바이트 표현에 <code>Keccak-256</code>을 적용한다. 결과 32바이트에서 매 바이트를 위아래 4비트씩 나누면 0부터 f까지의 16진수 한 자리, 즉 니블(nibble)이 64개 나온다. 예를 들어 0xab를 나누면 a 다음에 b가 온다. 각 니블은 루트에서 따라갈 길을 정한다. 그림의 <code>a7 · 1 · 355…</code>는 긴 경로를 줄여서 적은 값이다.</p>

        <dl className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          <div className="bg-background p-4">
            <dt className="font-mono text-xs font-black text-primary">Branch</dt>
            <dd className="mt-2 break-keep text-sm leading-6">분기 노드는 0부터 f까지 하위 노드로 이어지는 칸 16개를 둔다. 경로가 여기서 끝날 때 쓸 값도 한 칸에 담는다.</dd>
          </div>
          <div className="bg-background p-4">
            <dt className="font-mono text-xs font-black text-primary">Extension</dt>
            <dd className="mt-2 break-keep text-sm leading-6">연장 노드는 여러 키가 함께 지나는 경로 조각과 다음 노드의 참조를 담는다. 경로는 여기서 끝나지 않는다.</dd>
          </div>
          <div className="bg-background p-4">
            <dt className="font-mono text-xs font-black text-primary">Leaf</dt>
            <dd className="mt-2 break-keep text-sm leading-6">잎 노드는 마지막 경로 조각과 그 키의 값을 담는다.</dd>
          </div>
        </dl>

        <p>연장 노드와 잎은 경로 앞에 짧은 표지(hex-prefix)를 붙인다. 첫 니블은 노드의 종류와 경로 길이의 홀짝을 나타낸다. 홀수 길이인 잎의 경로 <code>[1,2,3,4,5]</code> 앞에 표지 3을 붙이면 <code>31 23 45</code>가 된다. 짝수 길이인 연장 노드의 경로 <code>[a,b]</code> 앞에는 표지 0과 자리 맞춤용 0을 붙여 <code>00 ab</code>로 쓴다.</p>
        <p>같은 경로라도 표지와 자리 맞춤 규칙이 다르면 바이트가 달라진다. 노드의 항목과 길이를 순서대로 적는 RLP 표현과 맨 위 루트도 달라질 수 있다. 그래서 경로를 읽을 때는 정해진 바이트 표현을 따랐는지까지 살핀다.</p>
      </section>

      <section id="root-proof" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">3. 하위 노드의 길이가 32바이트에 이르면 참조 방식이 바뀐다</h2>
        <ShortExplainer spec={SECTION_3} />
        <ExplainedFormula
          question="하위 노드의 바이트가 어떻게 루트에 연결될까?"
          idea="정해진 RLP 표현을 b, Keccak256을 K라고 하자. 하위 노드의 바이트 길이에 따라 상위 노드에 b를 직접 넣거나 해시 K(b)를 넣는다. 루트 노드는 길이에 관계없이 해시를 구해 헤더와 비교한다."
          formula={String.raw`ref(n)=\begin{cases}RLP(n),&|RLP(n)|<32\\Keccak256(RLP(n)),&|RLP(n)|\ge 32\end{cases},\qquad R=Keccak256(RLP(n_{root}))`}
          mobileFormula={String.raw`\begin{aligned}b&=RLP(n)\\K&=Keccak256\\ref(n)&=\begin{cases}b&|b|<32\\K(b)&|b|\ge32\end{cases}\\R&=K(RLP(n_{root}))\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}b&=RLP(n),\quad K=Keccak256\\ref(n)&=\begin{cases}\underbrace{b}_{\text{원문}}&|b|<32\\\underbrace{K(b)}_{\text{해시}}&|b|\ge32\end{cases}\\R&=\underbrace{K(RLP(n_{root}))}_{\text{헤더와 비교할 루트}}\end{aligned}`}
          operations={[
            { expression: String.raw`RLP(n)`, annotation: ["하위 노드를 규칙대로 RLP로 적는다.", "32바이트보다 짧으면 상위 노드에 그대로 넣는다."] },
            { expression: String.raw`Keccak256(RLP(n))`, annotation: ["32바이트 이상은 해시를 넣는다.", "31바이트는 원문, 32바이트는 해시에 해당한다."] },
            { expression: String.raw`Keccak256(RLP(n_{root}))`, annotation: ["루트 노드는 길이에 관계없이 해시를 구한다.", "이 값이 블록 헤더의 stateRoot와 같아야 한다."] },
          ]}
          terms={[
            { symbol: "n", name: "트라이 노드", description: "분기, 연장, 잎 노드 가운데 하나다." },
            { symbol: "RLP(n)", name: "정해진 바이트 표현", description: "노드의 항목과 길이를 규칙에 맞춰 순서대로 적은 바이트다." },
            { symbol: "ref(n)", name: "하위 노드 참조", description: "상위 노드에 들어 있는 하위 노드의 바이트나 그 해시다." },
            { symbol: "R", name: "트라이 루트", description: "블록 헤더나 계정 값에 들어 있는 32바이트 루트다." },
          ]}
          assumptions={[
            "Keccak-256, RLP와 경로 표지 규칙을 똑같이 적용한다.",
            "검증을 시작할 stateRoot는 신뢰할 수 있는 블록 헤더에서 얻는다.",
            "해시 함수의 충돌 저항성과 역상 저항성을 전제로 한다.",
          ]}
          interpretation="31바이트인 하위 노드를 해시하거나 32바이트인 노드를 그대로 넣으면 상위 노드의 RLP가 달라진다. 그 차이가 위로 이어져 마지막에 루트도 달라진다."
        />

        <AlgorithmBlock
          title="신뢰한 stateRoot에서 계정 포함 증명을 확인하는 절차"
          input={[
            "trusted_root = block_header.stateRoot",
            "address_bytes = 검증할 정해진 형식의 계정 주소 바이트",
            "proof_nodes = 증명 제공자가 보낸 RLP 노드 목록",
          ]}
          steps={[
            { code: "path = nibbles(keccak256(address_bytes))", note: "32바이트 해시에서 4비트씩 차례로 읽어 64칸 경로를 만든다." },
            { code: "node = decode_canonical_rlp(proof_nodes[0])", note: "RLP 표현이 정해진 규칙을 어겼거나 노드 형식이 잘못됐으면 오류로 끝낸다." },
            { code: "require keccak256(rlp(node)) == trusted_root", note: "블록 헤더의 루트를 기준으로 삼는다. 증명에 담긴 루트는 대조할 값이다." },
            { code: "extension → 경로를 대조하고 확인한 하위 노드로 이동", note: "연장 노드에서는 공통 경로를 대조하고 다음 참조로 옮긴다. 분기와 연장은 나타나는 순서대로 반복해 읽는다." },
            { code: "branch → 다음 한 칸을 읽고 확인한 하위 노드로 이동", note: "분기 노드에서는 다음 니블이 가리키는 칸을 고른다. 두 경우 모두 길이에 따른 참조 규칙과 하위 노드의 바이트를 확인해야 한다." },
            { code: "require node is leaf and consume_exact(node.path, path)", note: "포함을 확인하려면 잎의 마지막 조각까지 읽고 남은 경로가 없어야 한다." },
            { code: "account = decode_canonical_rlp(node.value)", note: "잎의 계정 값에서 nonce, balance, storageRoot와 codeHash를 읽는다." },
          ]}
          output="포함이면 검증한 계정 값, 부재가 확인되면 ABSENT, 증명에 오류가 있으면 INVALID_PROOF"
        />
      </section>

      <section id="proof-failures" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">4. 계정이 없는 경우와 증명이 빠진 경우를 가린다</h2>
        <ProofOutcomeViz />
        <p>루트부터 경로를 끝까지 읽고 마지막 잎의 값까지 참조와 일치하면 해당 값이 들어 있다는 포함 증명이 성립한다. 중간 노드가 빠졌거나 무관한 잎이 왔거나 하위 노드의 바이트가 상위 참조와 맞지 않는다면 증명을 받아들일 수 없다. 그 계정이 없다고 결론 내릴 근거도 없다.</p>
        <p>계정이 없다는 부재 증명을 확인하려면 신뢰한 루트에서 어느 지점까지 이어지는지 봐야 한다. 거기서 필요한 분기 칸이 비어 있거나 연장 노드나 잎의 경로 조각이 찾는 경로와 다르면 해당 계정이 없다고 판단할 수 있다. 경로가 갈라진 노드 자체가 루트와 연결되는 경우에만 이 결론이 성립한다.</p>
        <aside className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="MPT 증명의 세 가지 결론">
          <div className="bg-background p-4"><strong className="text-sm">포함</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">경로를 끝까지 읽었고 잎의 값까지 연결이 맞는다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">부재</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">검증한 분기 칸이 비어 있거나 검증한 경로가 찾는 길과 갈라진다.</p></div>
          <div className="bg-background p-4"><strong className="text-sm">잘못된 증명</strong><p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">노드가 빠졌거나 참조가 어긋난다. 경로 확인이 덜 끝났거나 표현 규칙을 어겨도 증명을 거절한다.</p></div>
        </aside>
      </section>

      <section id="state-tries" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">5. 계약의 저장소 루트는 계정 값 안에 있다</h2>
        <StateRootNestingViz />
        <p>계약의 저장소 칸(slot)은 그 계약의 저장소 트라이에 있다. 이 트라이의 루트가 계정 값 안의 <code>storageRoot</code>다. 계정 값은 다시 전체 계정 트라이의 잎에 담긴다. 저장소 값을 검증하려면 칸의 증명을 계정의 storageRoot에 연결하고 계정 증명을 블록 헤더의 stateRoot에 연결해야 한다.</p>
        <p>블록 헤더에는 <code>stateRoot</code>와 <code>transactionsRoot</code>, <code>receiptsRoot</code>가 있다. 여기에 계약별 저장소 트라이가 더해진다. 트라이의 종류를 넷으로 나눌 수 있지만 이더리움 전체에 트라이가 정확히 네 개만 있다는 뜻은 아니다.</p>
        <p>계정 값을 바꾸면 그 잎과 루트까지 이어진 노드의 바이트를 아래에서부터 다시 계산한다. 다른 가지의 해시는 그대로 쓸 수 있다. <Link className="text-primary underline underline-offset-4" to="/cs/blockchain/reth-trie#overview">Reth에서 트라이를 갱신하는 과정</Link>에서는 잔액이 10에서 11로 바뀌는 예를 이어서 본다.</p>
      </section>

      <section id="evidence" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">6. 문서와 코드에서 검증 근거를 찾는다</h2>
        <ShortExplainer spec={SECTION_6} />
        <div id="paper-ethereum-mpt-docs">
          <CitationBlock source="ethereum.org · Merkle Patricia Trie" citeKey={1} href="https://ethereum.org/developers/docs/data-structures-and-encoding/patricia-merkle-trie/">
            <p><strong>확인한 내용</strong> 이더리움 MPT의 니블 경로와 분기, 연장, 잎 노드, 경로 표지와 RLP 참조가 어떻게 연결되는지 설명한다.</p>
            <p><strong>범위</strong> 실행 계층의 MPT 구조를 다룬다. 특정 클라이언트가 어떤 데이터베이스를 쓰고 얼마나 빠른지는 별도 문제다.</p>
          </CitationBlock>
        </div>
        <div id="paper-yellowpaper-trie">
          <CitationBlock source="Ethereum Yellow Paper · Shanghai efc5f9a" citeKey={2} href="https://github.com/ethereum/yellowpaper/blob/efc5f9a1f356cba376c978eedb63cb0363c2aa85/Paper.tex">
            <p><strong>확인한 내용</strong> 이더리움의 전체 계정 상태와 수정 머클 패트리샤 트리의 관계를 명세한다.</p>
            <p><strong>범위</strong> 상하이(Shanghai) 판의 문서다. 이후 포크의 모든 실행 규칙까지 담고 있지는 않다.</p>
          </CitationBlock>
        </div>
        <div id="paper-geth-trie-source">
          <CitationBlock source="go-ethereum trie · 6bb0588 고정 원문" citeKey={3} href="https://github.com/ethereum/go-ethereum/tree/6bb0588ad8e7f922e4ad5580f51265a4097af08f/trie">
            <p><strong>확인할 위치</strong> 고정한 버전의 코드와 시험에서 트라이 갱신, 노드 인코딩과 증명 구현을 확인할 수 있다.</p>
            <p><strong>범위</strong> 이 커밋의 구현을 설명한다. 다른 클라이언트와 이후 자료구조 전환은 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>

        <aside className="not-prose border-y border-border py-5" aria-label="이 글을 읽은 뒤 설명할 수 있어야 하는 질문">
          <p className="text-xs font-bold text-primary">스스로 확인하기</p>
          <ol className="mt-3 grid gap-3 text-sm leading-6 sm:grid-cols-2">
            <li className="border-l-2 border-border pl-3"><strong>1.</strong> 주소에서 얻은 경로가 니블 64개인 이유는 무엇일까?</li>
            <li className="border-l-2 border-border pl-3"><strong>2.</strong> 31바이트인 하위 노드와 32바이트인 노드를 어떻게 다르게 가리킬까?</li>
            <li className="border-l-2 border-border pl-3"><strong>3.</strong> 도중에 끊긴 증명으로 부재를 판단할 수 없는 이유는 무엇일까?</li>
            <li className="border-l-2 border-border pl-3"><strong>4.</strong> 계약의 저장소 칸은 어떤 두 루트를 거쳐 블록 헤더에 연결될까?</li>
          </ol>
        </aside>

        <EthereumStateMapReturn current="mpt-proof" />
      </section>
    </article>
  );
}
