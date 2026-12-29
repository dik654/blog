import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_3 } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import LogReceiptRootViz from "./viz/LogReceiptRootViz";
import RpcTrustMap from "./viz/RpcTrustMap";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function RpcMethods({ onCodeRef }: Props) {
  return (
    <section id="rpc-methods" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">RPC 종류마다 확인할 수 있는 사실이 다르다</h2>
      <ShortExplainer spec={SECTION_3} />
      <RpcTrustMap />

      <div
        id="get-balance"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>잔액과 저장값, 코드의 기준은 상태 루트다</h3>
        <p><code>eth_getBalance</code>와 논스 조회는 블록 <code>H</code>의 상태 루트로 검증한 계정 항목을 돌려준다. <code>eth_getStorageAt</code>은 그 계정에서 확인한 저장소 루트에 슬롯 증명을 한 번 더 대조한다.</p>
        <p><code>eth_getCode</code>는 계정에서 확인한 코드 해시와 받은 바이트코드의 Keccak 해시를 비교한다. 앞 글에서 이 검증을 살펴봤다. 여기서는 ProofDB가 그 결과를 EVM에 건네준다.</p>
      </div>

      <div
        id="gas-estimation"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>가스 추정치는 이 실행에서 쓴 양이다</h3>
        <p>헬리오스 0.11.1의 이더리움 가스 추정은 <code>eth_call</code>과 같은 <code>transact</code> 경로를 쓴다. 거래 검사 일부를 적용하지 않고 <code>result.gas_used()</code>를 돌려준다. 이 릴리스에는 10%를 일괄로 더하는 코드가 없다.</p>
        <p>추정에 성공한 뒤에도 최신 블록의 논스와 저장값, 기본 수수료가 바뀔 수 있다. 실제 거래의 가스 한도가 부족해도 제출 결과는 달라진다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="call과 estimateGas가 돌려주는 결과 보기"
          onClick={() => onCodeRef("hl-call-estimate", codeRefs["hl-call-estimate"])}
        />
      </div>

      <div
        id="get-logs"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>영수증 루트와 로그 바이트를 함께 확인한다</h3>
      </div>
      <LogReceiptRootViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>헤더의 로그 블룸 필터는 찾는 주소나 주제가 없는 블록을 빠르게 걸러 낸다. 일치할 가능성이 있다고 나와도 실제로는 없는 경우가 있다. 이 필터만으로 로그가 들어 있다고 결론 내릴 수는 없다.</p>
        <p>헬리오스 0.11.1의 일반 RPC 제공자는 반환된 로그가 가리키는 블록마다 영수증 전체를 받는다. 순서대로 계산한 영수증 루트를 헤더와 비교한다. 해당 거래 영수증에 같은 RLP 로그 바이트가 있는지와 조회 조건도 확인한다.</p>
        <p>별도의 Verifiable API 제공자는 영수증마다 머클 패트리샤 트라이(MPT) 증명을 받을 수도 있다. 어느 쪽이든 기준은 검증한 헤더의 영수증 루트다. 상태 루트는 계정과 저장값의 기준이고 영수증 루트는 실행 기록과 로그의 기준이다. 서로 바꿔 쓸 수 없다.</p>
      </div>

      <div className="not-prose mt-5 flex flex-wrap gap-3">
        <CodeViewButton
          label="영수증 루트와 로그 대조 코드 보기"
          onClick={() => onCodeRef("hl-log-verification", codeRefs["hl-log-verification"])}
        />
        <CodeViewButton
          label="영수증을 순서대로 묶어 루트를 계산하는 코드 보기"
          onClick={() => onCodeRef("hl-receipts-root", codeRefs["hl-receipts-root"])}
        />
      </div>

      <div
        id="send-tx"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>거래 제출 응답 뒤에도 포함 여부를 확인해야 한다</h3>
        <p>서명한 바이트에서 거래 해시를 로컬로 계산할 수 있다. 헬리오스 0.11.1은 <code className="whitespace-normal [overflow-wrap:anywhere]">sendRawTransaction</code> 요청을 실행 제공자에게 넘기고 그쪽에서 받은 해시를 돌려준다. 이때 다른 노드에 전파됐는지, 거래 대기열에서 받아들였는지, 블록에 포함될지는 아직 알 수 없다.</p>
        <p>지금 확인한 것은 전파 요청에 응답이 왔다는 사실뿐이다. 나중에 검증한 블록의 영수증 루트에서 그 거래 영수증을 확인하면 해당 블록에 포함됐다고 판단할 수 있다. 합의로 확정됐는지는 별도로 확인해야 한다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="전파 요청과 영수증 조회 코드 보기"
          onClick={() => onCodeRef("hl-broadcast", codeRefs["hl-broadcast"])}
        />
      </div>

      <div
        id="self-check"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>응답마다 확인할 근거 다시 보기</h3>
        <ol>
          <li>ProofDB가 Database 함수 안에서 네트워크 응답을 기다리지 않는 이유는 무엇일까?</li>
          <li>접근 목록의 예상이 틀려도 상태를 따로 검증할 수 있는 이유는 무엇일까?</li>
          <li>재실행 도중 latest를 다시 읽으면 어떤 시점이 섞일 수 있을까?</li>
          <li>StateMissing과 잘못된 증명, 계약 실행 취소는 각각 어느 단계에서 생길까?</li>
          <li>가스 추정과 영수증으로 확인한 포함, 합의에 따른 확정은 어떻게 다를까?</li>
        </ol>
      </div>
    </section>
  );
}
