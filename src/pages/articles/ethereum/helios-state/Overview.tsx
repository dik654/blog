import ContentBoundary from "@/components/articles/content-boundary";
import type { CodeRef } from "@/components/code/types";
import StateProofTraceViz from "./viz/StateProofTraceViz";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function Overview({ onCodeRef: _onCodeRef }: Props) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">주소 A의 저장 슬롯 5에서 값 7을 읽는 과정</h2>
      <StateProofTraceViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">헬리오스는 이더리움 전체 상태를 보관하지 않는다. 검증해 둔 실행 블록 <code>H</code>에서 주소 <code>A</code>의 저장 슬롯 <code>5</code>를 읽어 보자. 여기서 슬롯은 계정 안의 저장 위치다. 원격 RPC가 값 <code>7</code>을 보내도 <code>H</code>의 상태 루트에서 이어지는 두 증명이 맞아야 이 값을 쓴다.</p>
      </div>

      <ContentBoundary article="helios-state" />

      <div
        id="anchor-chain"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>체크포인트와 블록 해시, 상태 루트의 역할</h3>
        <p>체크포인트는 합의 검증의 출발점이다. 그 검증을 거쳐 고른 실행 블록의 해시 <code>H</code>가 조회 시점을 정한다. 블록 헤더에 있는 상태 루트 <code>R</code>은 그 시점의 계정 트라이 전체를 나타낸다. 앞에서 블록 <code>H</code>를 정했으므로 여기서는 <code>R</code> 아래의 값을 확인한다.</p>
        <p>같은 주소도 블록이 달라지면 논스와 잔액, 저장소 루트가 달라질 수 있다. 최신 계정을 받고 나중에 최신 증명을 따로 받으면 두 값의 시점이 같다는 보장이 없다. 이 버전의 헬리오스는 블록부터 구해 헤더 해시를 <code>eth_getProof</code>의 블록 식별자로 쓴다.</p>
      </div>

      <div
        id="eip1186"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>EIP-1186 응답에 담긴 값과 증거</h3>
        <p><code className="whitespace-normal [overflow-wrap:anywhere]">eth_getProof(A, [5], H)</code>는 논스와 잔액, 코드 해시와 저장소 해시, <code>accountProof</code>와 각 슬롯의 키와 값, 증명을 돌려준다. 앞의 네 항목과 슬롯 값은 서버가 제시한 값이다. 증명 노드 배열은 그 값이 루트와 이어지는지 확인할 재료다. HTTP 200을 받거나 JSON을 읽는 데 성공해도 검증은 남아 있다.</p>
        <p>저장 슬롯 키 <code>5</code>와 기대하는 값 <code>7</code>은 설명을 위한 예다. 실제 검증과 마찬가지로 계정 증명은 상태 루트 <code>R</code>에, 저장소 증명은 그 계정에서 확인한 저장소 루트 <code>S</code>에 대조한다.</p>
      </div>
    </section>
  );
}
