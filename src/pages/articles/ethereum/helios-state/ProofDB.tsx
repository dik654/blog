import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation";
import { codeRefs } from "./codeRefs";
import CacheIdentityViz from "./viz/CacheIdentityViz";

interface Props {
  title: string;
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function ProofDB({ title, onCodeRef }: Props) {
  return (
    <section id="proof-db" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <CacheIdentityViz />
      <div
        id="proof-caching"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>캐시 키가 달라지는 이유</h3>
        <p>헬리오스의 계정 캐시 키는 <code className="whitespace-normal [overflow-wrap:anywhere]">(address, block_hash)</code>다. 같은 주소라도 블록마다 계정이 달라질 수 있다. 저장소 증명은 <code>storage_hash</code>별로 나눈 뒤 그 안에서 <code>slot</code>을 찾는다. 코드는 <code>code_hash</code>만 알면 찾을 수 있다. 저장소와 코드는 블록이 달라도 내용이 같은지 루트와 해시로 각각 확인하면 다시 쓸 수 있다.</p>
        <p>검증을 마친 뒤에만 캐시에 넣는다. 잠정 헤더가 H1에서 H2로 바뀌면 H1의 계정으로 H2의 조회에 답할 수 없다. 다만 H2의 계정 증명으로 같은 저장소 루트 <code>S</code>나 코드 해시 <code>C</code>를 다시 확인했다면 해당 항목은 다시 쓴다. 주소만 키로 쓰는 최신 계정 캐시에는 블록을 구분할 정보가 없다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="계정과 저장소, 코드의 캐시 키 보기"
          onClick={() => onCodeRef("hl-state-cache", codeRefs["hl-state-cache"])}
        />
      </div>

      <div
        id="error-cases"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>값이 없는 경우와 증명에 실패한 경우를 구분한다</h3>
        <p>빈 값과 온전한 부재 증명이 함께 오면 계정이나 슬롯이 없다고 판단할 수 있다. 상태 루트가 맞지 않거나 노드 배열이 잘렸거나 저장소 루트나 코드 해시가 다르면 검증은 실패다. 서버가 보낸 값을 Account로 반환하거나 캐시에 넣어서는 안 된다.</p>
        <p>검증에 성공해도 확인한 것은 <code>H</code>에 속한 상태뿐이다. H가 최신 블록인지, 확정됐는지, 체인 재구성으로 바뀌었는지는 합의 과정에서 판단한다. 증명으로는 제공자가 계속 응답할지나 최신 자료를 주는지도 알 수 없다.</p>
      </div>

      <div
        id="self-check"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>블록 H의 값만 확인했다는 뜻</h3>
        <ol>
          <li>블록 해시 H와 상태 루트 R은 각각 무엇을 가리킬까?</li>
          <li>계정 증명에서 확인한 저장소 루트만 다음 검증에 쓰는 이유는 무엇일까?</li>
          <li>빈 계정이나 슬롯의 증명과 중간에서 끊긴 증명은 어떻게 구분할까?</li>
          <li>계정과 저장소, 코드의 캐시 키가 각각 다른 이유는 무엇일까?</li>
          <li>검증한 블록이 최신 블록인지, 확정 블록인지는 어디에서 판단할까?</li>
        </ol>
      </div>

      <div id="paper-eip1186-state-proof" className="scroll-mt-24">
        <CitationBlock
          source="EIP-1186 — eth_getProof"
          href="https://eips.ethereum.org/EIPS/eip-1186"
          citeKey={1}
        >원격 계정과 저장값을 상태 루트에 대조할 수 있도록 EIP-1186은 계정 항목과 accountProof, 슬롯별 storageProof의 형식을 제시한다. 호출자가 신뢰할 블록과 상태 루트를 별도로 확보해야 한다. 증명 응답 형식과 부재를 확인하는 취지는 살펴볼 수 있지만 제공자 호환성과 최신 블록, 확정 여부는 보장하지 않는다.</CitationBlock>
      </div>

      <div id="paper-yellowpaper-state-trie" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum Yellow Paper — pinned state-trie snapshot"
          href="https://github.com/ethereum/yellowpaper/blob/efc5f9a1f356cba376c978eedb63cb0363c2aa85/Paper.tex"
          citeKey={2}
        >이더리움 옐로페이퍼는 전체 상태를 루트 하나로 나타내는 트라이와 논스, 잔액, 저장소 루트, 코드 해시로 이루어진 계정 구조를 설명한다. 명세의 Keccak과 RLP, 트라이 인코딩 규칙에 따라 상태와 계정, 저장소가 어떻게 이어지는지 살펴본다. 헬리오스의 RPC 호출이나 캐시 구현을 정하지는 않는다.</CitationBlock>
      </div>

      <div id="paper-helios-proof-source" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios source snapshot 43a8c9f — proof, RPC provider and state cache"
          href="https://github.com/a16z/helios/tree/43a8c9f3cdda41a6f383c4db41d9a83f102638b1/core/src/execution"
          citeKey={3}
          type="code"
        >커밋 43a8c9f3의 헬리오스가 외부 EIP-1186 응답을 검증해 Account로 돌려주는 과정이다. 같은 Alloy 의존성과 네트워크 명세에서 블록 해시를 지정한 getProof, 계정과 저장소와 코드 검증, 검증 후 캐시 키를 확인한다. 이 구현만으로 개별 환경의 성능이나 제공자의 가용성, 최신 상태까지 보장할 수는 없다.</CitationBlock>
      </div>
    </section>
  );
}
