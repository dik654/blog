import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation";
import { codeRefs } from "./codeRefs";
import GossipBlockFlowViz from "./viz/GossipBlockFlowViz";

export default function Overview({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">이웃 P7이 보낸 블록 B352는 어디까지 전달될까?</h2>
      <GossipBlockFlowViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          이웃 노드 P7이 보낸 알림 한 건이 도착했다. 블록을 제안할 수 있는
          시간 구간을 슬롯이라고 한다. 이 알림에는 352번 슬롯의 비콘 블록 B352가 들어 있다.
          검증자의 표만 구독하는 이웃에게도 이 블록을 전해야 할까?
        </p>
        <p>
          블록 소식과 검증자의 표에는 서로 다른 주제 이름이 붙는다.
          노드가 관심 있는 주제를 구독하고 그 주제로 소식을 주고받는 방식이{" "}
          <strong>GossipSub</strong>다. B352는 블록 소식을 구독한 이웃에게 전할 수 있다.
          그 전에 우리 노드가 받은 자료를 읽고 전파해도 되는지 판단한다.
        </p>
        <p>
          <strong>Accept는 B352를 전파해도 된다는 판정이다.</strong>{" "}
          이웃이 실제로 받았는지, 체인에서 이 블록이 최종 확정됐는지는
          이 판정만 보고 알 수 없다.
        </p>
      </div>

      <section id="why-pipeline" className="mt-12 space-y-5 scroll-mt-20">
        <h3 className="break-keep text-xl font-bold">전파를 결정하기 전에 무엇을 확인할까?</h3>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            주제 이름을 보면 어떤 규칙과 형식으로 블록을 읽어야 할지 알 수 있다.
            압축을 풀기 전에는 필요한 메모리 크기가 한도 안에 드는지 본다.
            그다음 원문을 정해진 순서로 기록하는 SSZ 형식에 맞춰 읽는다.
            이 과정을 거치고 나면 서명을 확인하고 앞선 블록의 상태를 조회할 수 있다.
          </p>
          <p>
            새로 받은 B352가 검사를 통과하면 Accept다. 서명이 잘못됐거나
            B352가 가리키는 이전 블록인 부모 블록이 이미 무효로 판명됐다면 Reject다.
            이미 받은 블록이거나 우리 노드에 부모가 아직 없다면 Ignore가 될 수 있다.
            우리 쪽에 정보가 부족하다고 해서 P7이 잘못 보냈다고 할 수는 없다.
          </p>
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() =>
              onCodeRef(
                "validate-block-pubsub",
                codeRefs["validate-block-pubsub"],
              )
            }
          />
          <span className="text-xs text-muted-foreground">
            Prysm v7.3.1 · 부모 블록을 찾는 단계부터 전파 판정까지
          </span>
        </div>
      </section>

      <section id="scope" className="mt-12 space-y-5 scroll-mt-20">
        <h3 className="break-keep text-xl font-bold">전파 앞뒤에 어떤 일이 있을까?</h3>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            여기서는 이더리움 합의 노드가 메시지를 받을 때 주제와 SSZ-Snappy 형식을
            확인하고 블록을 검사해 전파 여부를 정하는 데까지 따라간다.
            이웃을 찾고 연결하는 과정과 연결망의 피어 점수는{" "}
            <Link to="/cs/blockchain/prysm-p2p-libp2p">Prysm의 이웃 연결</Link>에서 다룬다.
            Accept 뒤에 상태를 갱신하고 체인의 끝을 고르는 과정은{" "}
            <Link to="/cs/blockchain/prysm-forkchoice">포크 선택</Link>에서 이어진다.
          </p>
          <p>
            P7과 B352, 포크 구분자는 설명을 위해 정한 값이다. 대기열의 수와 처리량,
            지연 시간은 실제로 노드를 운영하는 환경에서 측정해야 한다.
          </p>
        </div>
      </section>

      <ContentBoundary article="prysm-gossipsub" />

      <section id="evidence" className="mt-12 space-y-5 scroll-mt-20">
        <h3 className="break-keep text-xl font-bold">근거와 범위</h3>
        <div id="paper-ethereum-gossip-spec" className="scroll-mt-24">
          <CitationBlock
            source="Ethereum Consensus Specifications v1.7.0-beta.4 @ aa16bb4c"
            citeKey={1}
            href="https://github.com/ethereum/consensus-specs/tree/aa16bb4c156184e9548a997d53efaf2a228a6304/specs/phase0/p2p-interface.md"
          >
            주제의 형식과 SSZ-Snappy, 메시지 ID, 압축 전후의 크기 상한과
            전파 판정의 기준을 정한 명세다. Prysm이 함수를 어디에 두거나
            운영 중 대기열의 크기를 얼마로 잡을지는 구현에 달려 있다.
          </CitationBlock>
        </div>
        <div id="paper-gossipsub-v11" className="scroll-mt-24">
          <CitationBlock
            source="libp2p Gossipsub v1.1 specification"
            citeKey={2}
            href="https://github.com/libp2p/specs/blob/master/pubsub/gossipsub/gossipsub-v1.1.md"
          >
            주제별 연결망을 유지하는 방식과 피어 점수를 설명한다.
            유효하지 않은 메시지를 받았을 때 적용할 벌점 규칙도 다룬다. 이더리움 블록 자체의 유효성은 합의 명세에서 확인한다.
          </CitationBlock>
        </div>
        <div id="paper-prysm-gossip-source" className="scroll-mt-24">
          <CitationBlock
            source="OffchainLabs Prysm v7.3.1 @ 96d418cd"
            citeKey={3}
            type="code"
            href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db"
          >
            주제를 등록하고 포크별 형식으로 읽는 과정, Snappy 크기 상한,
            비콘 블록의 Accept·Reject·Ignore 판정을 확인할 수 있다.
            여기서 읽은 코드의 버전은 v7.3.1이다. 이후 버전의 동작은 따로 확인해야 한다.
          </CitationBlock>
        </div>
      </section>
    </section>
  );
}
