import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExecutionRpcTraceViz from "./viz/ExecutionRpcTraceViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">블록 H에서 저장 슬롯 5를 읽는 eth_call</h2>
      <ExecutionRpcTraceViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">앞에서 검증한 실행 블록 <code>H</code>에서 계약 <code>A</code>의 저장 슬롯 <code>5</code>를 읽는 <code>eth_call</code>을 따라가 보자. 헬리오스는 필요한 계정과 코드, 저장값을 <code>H</code>의 증명으로 확인한다. 이 값들로 로컬 이더리움 가상 머신인 revm에서 호출을 실행해 결과를 얻는다.</p>
      </div>

      <ContentBoundary article="helios-execution" />

      <div
        id="request-contract"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>같은 결과를 얻으려면 어떤 입력을 고정할까?</h3>
        <p>호출 요청 <code>T</code>가 같아도 결과가 달라질 수 있다. 헬리오스 0.11.1은 먼저 요청에 적힌 블록 태그를 실제 헤더 해시 <code>H</code>로 고정한다.</p>
        <p>헤더의 블록 번호와 시각, 보상 수령인, 기본 수수료와 난숫값도 입력에 넣는다. 체인의 포크 일정과 호출자가 모의실행에 지정한 대체 상태도 필요하다. 시각이 달라져 다른 포크가 적용되거나 상태 루트가 바뀌면 같은 <code>T</code>도 결과가 달라질 수 있다.</p>
        <p>이 예에서 결과 <code>0x…07</code>은 블록 <code>H</code>의 환경과 증명한 상태, 포크 <code>f</code>, 호출 <code>T</code>, 대체 상태 <code>O</code>로 로컬에서 모의실행한 결과다. 이후 거래 대기열에서 받아들일지, 블록에 포함되거나 확정될지는 이 결과만으로 알 수 없다.</p>
      </div>

      <div id="paper-execution-api-rpc" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum execution-apis — pinned JSON-RPC specification"
          href="https://github.com/ethereum/execution-apis/tree/742d45db810b31265c8d3c075af324953330d1ed"
          citeKey={1}
        >
          <p><strong>이더리움 실행 API 명세</strong>에서 JSON-RPC의 메서드와 매개변수, 결과와 오류의 형식을 확인했다. 명세만으로 제공자가 올바르게 계산했는지, 증명을 확인했는지, 거래가 포함됐는지를 알 수는 없다.</p>
        </CitationBlock>
      </div>

      <div id="paper-eels-local-execution" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum execution-specs — pinned snapshot"
          href="https://github.com/ethereum/execution-specs/tree/56e8617b619c0ab22284b140b49cc5501e5e6227"
          citeKey={2}
        >
          <p><strong>이더리움 실행 명세</strong>는 포크와 블록 환경, 실행 전 상태와 거래를 고정했을 때 EVM의 상태가 바뀌는 규칙을 정한다. 헬리오스의 증명 요청과 캐시, 재실행 방법은 아래 코드에서 확인한다.</p>
        </CitationBlock>
      </div>

      <div id="paper-helios-execution-source" className="scroll-mt-24">
        <CitationBlock
          source="a16z/helios 0.11.1 · commit 204c998a — EVM and ProofDB"
          href="https://github.com/a16z/helios/tree/204c998a927348e1c000a664f08d5b37b1b0d924"
          citeKey={3}
          type="code"
        >
          <p><strong>고정한 헬리오스 구현</strong>에서 블록 해시를 정하는 과정과 ProofDB의 StateMissing 기록을 확인했다. 비동기로 증명을 채운 뒤 같은 입력으로 다시 실행하며 가스 추정에는 <code>gas_used</code>를 돌려준다. 이 릴리스의 동작을 개발 중인 main이나 다른 제공자 구성의 성능까지 일반화할 수는 없다.</p>
        </CitationBlock>
      </div>
    </section>
  );
}
