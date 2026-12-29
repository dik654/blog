import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import type { CodeRef } from "@/components/code/types";
import ValidatorDutyTraceViz from "./viz/ValidatorDutyTraceViz";

export default function Overview({
  onCodeRef: _onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        Validator client: 정해진 시각에 안전한 표 하나만 내보내는 실행기
      </h2>
      <ValidatorDutyTraceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          <strong>
            Beacon node가 “무엇에 투표할지”를 준비하면, validator client는 “내가
            언제 어떤 key로 서명해 내보낼지”를 책임진다.
          </strong>{" "}
          Signature를 만드는 것은 keymanager이고, 그 signature를 network에 내보내도
          되는지 따질 근거는 slashing protection DB(처벌 대상이 되는 겹친 서명을
          막는 기록장)에 남는다.
        </p>
        <p>
          Validator <strong>V37</strong>이 slot 100의 attester(투표하는 역할)라고
          해 보자. Slot이 시작됐다고 바로 서명하지는 않는다. 이번 slot의 유효한
          block이 보이거나 정해 둔 시각(due time)이 될 때까지 기다린 뒤에야 head
          root R100과 source·target checkpoint를 attestation data로 고정하고,
          attester domain까지 묶어 signing root <strong>RA</strong>를 만든다.
        </p>
        <p>
          RA를 keymanager에 넘기면 BLS signature <strong>σA</strong>가 돌아오는데,
          이때까지도 local slashing history는 거치지 않은 상태다.
        </p>
        <p>
          짐작과 어긋나는 대목이 여기다.{" "}
          <strong>
            Prysm v7.3.1의 실제 attestation 경로는 local slashing DB를 먼저 확인한
            다음 서명하는 순서가 아니다.
          </strong>{" "}
          σA를 먼저 만들고, 그다음에 DB가 같은 target epoch의 다른 vote나 surround
          vote(한 투표 구간이 다른 구간을 감싸는 경우)인지 검사한다. 안전하면
          history를 저장한 뒤에 beacon node로 제출한다.
        </p>
        <p>
          그러니 지금 구현에서 이 local gate가 서 있는 자리는 <em>pre-sign</em>{" "}
          (서명 전)이 아니라 <em>post-sign, pre-submit</em>(서명 뒤, 제출 전)이다.
        </p>
      </div>

      <ContentBoundary article="prysm-validator-client" />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>역할을 네 조각으로 나눠 보는 이유는?</h3>
        <p>
          V37이 slot 100에 무슨 역할을 맡았는지는 <strong>duty store</strong>가
          들고 있고, <strong>runner</strong>는 slot clock과 마감을 만들어 그 역할을
          실행한다. Public key에 맞는 secret을 찾아 signing root에 서명하는 일은{" "}
          <strong>keymanager</strong>의 몫이며, <strong>slashing DB</strong>는 과거
          proposal·attestation history와 새 root를 견줘 보고 안전한 기록만 남긴다.
        </p>
        <p>
          이 넷을 “validator가 알아서 안전하게 서명한다”로 뭉뚱그리면 정작 중요한
          물음이 사라진다. Data는 누가 만들었고, signature는 어느 시점에 생겼으며,
          같은 key의 전체 history를 아는 DB는 어디인지 가려낼 수 없기 때문이다.
        </p>
        <p>
          Attestation의 head·source·target이 무슨 뜻인지는{" "}
          <Link to="/cs/blockchain/prysm-attestation">attestation lifecycle</Link>,
          domain과 signing root는 <Link to="/cs/blockchain/prysm-bls">BLS</Link>,
          duty가 참조하는 head는 <Link to="/cs/blockchain/prysm-forkchoice">fork
          choice</Link> 글에서 더 깊게 다룬다. 여기서는 그 결과가 validator process
          하나 안에서 서명되고 기록되고 제출되는 경계에 집중한다.
        </p>
      </div>

      <div id="paper-ethereum-validator-spec" className="scroll-mt-24">
        <CitationBlock
          source="Ethereum Consensus Specifications v1.7.0-beta.4 @ aa16bb4c — Honest Validator"
          href="https://github.com/ethereum/consensus-specs/blob/aa16bb4c156184e9548a997d53efaf2a228a6304/specs/phase0/validator.md"
          citeKey={1}
        >
          Validator duty, attestation을 언제 관찰해 보낼지, proposer·attester
          slashing을 피하려면 어떤 순서로 기록해야 하는지를 정한 protocol 기준이다.
          Client 안의 함수 배치나 DB backend까지 정하는 문서는 아니다.
        </CitationBlock>
      </div>
      <div id="paper-eip3076" className="scroll-mt-24">
        <CitationBlock
          source="EIP-3076 — Slashing Protection Interchange Format"
          href="https://eips.ethereum.org/EIPS/eip-3076"
          citeKey={2}
        >
          Validator key를 다른 client로 옮길 때 signed block과 attestation
          history를 주고받는 공통 JSON 형식이다. Import가 성공했다고 이전 signer가
          멈췄다거나 active-active(둘이 함께 켜진 상태)가 막혔다는 것까지 증명되지는
          않는다.
        </CitationBlock>
      </div>
      <div id="paper-prysm-validator-source" className="scroll-mt-24">
        <CitationBlock
          source="OffchainLabs Prysm v7.3.1 @ 96d418cd — validator client, keymanager and slashing DB"
          href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db/validator"
          citeKey={3}
          type="code"
        >
          Slot runner, attestation signing, local·Web3Signer keymanager, complete
          BoltDB slashing-protection 경로가 실제로 어떤 순서로 호출되는지는 이
          snapshot에서 확인했다. 계속 바뀌는 master나 다른 backend도 같은 순서라고
          일반화하지 않는다.
        </CitationBlock>
      </div>
    </section>
  );
}
