import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function ProofTrace({
  title,
  onCodeRef,
}: Props & { title: string }) {
  return (
    <section id="proof-trace" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_2} />
      <div
        id="account-proof"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>1. 계정의 네 항목을 함께 확인한다</h3>
        <p>헬리오스는 RPC가 보낸 논스와 잔액, 저장소 해시와 코드 해시로 <code>TrieAccount</code>를 만든다. 이 계정이 있어야 할 자리에 어떤 바이트가 나올지 RLP로 인코딩해 검증 함수에 넘긴다. 증명 노드에서 계정을 꺼내 응답과 따로 맞춰 보는 과정은 없다. 잔액 하나만 달라져도 기대하는 바이트가 달라져 검증에 실패한다.</p>
        <p>주소 <code>A</code>에 Keccak-256을 적용한 결과를 4비트씩 읽으면 니블 64개가 된다. <code className="whitespace-normal [overflow-wrap:anywhere]">verify_mpt_proof(R, A, account, accountProof)</code>에 성공하면 상태 루트 <code>R</code> 아래 이 주소에 네 항목이 함께 들어 있음을 확인한 셈이다. 거기서 얻은 저장소 해시 <code>S</code>가 다음 증명의 기준이다.</p>
      </div>

      <div className="not-prose mt-5 flex flex-wrap gap-3">
        <CodeViewButton
          label="계정 증명 함수 보기"
          onClick={() =>
            onCodeRef("hl-account-proof", codeRefs["hl-account-proof"])
          }
        />
        <CodeViewButton
          label="RPC가 블록 H를 고정하는 코드 보기"
          onClick={() => onCodeRef("hl-rpc-account", codeRefs["hl-rpc-account"])}
        />
      </div>

      <div
        id="storage-proof"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>2. 계정에서 확인한 루트로 저장 슬롯을 검증한다</h3>
        <p>저장 슬롯 <code>5</code>는 계정마다 둔 별도 저장소 트라이에 있다. 헬리오스는 각 저장소 증명에 담긴 키와 값을 읽는다. 이 예의 호출은 <code className="whitespace-normal [overflow-wrap:anywhere]">verify_mpt_proof(S, 5, 7, storageProof)</code>다. 여기서 <code>S</code>는 같은 EIP-1186 응답으로 받은 저장소 해시이며 앞서 <code>R</code>에서 검증한 값이다.</p>
        <p>H1의 계정 증명과 H2의 저장소 증명을 섞어 바로 쓸 수는 없다. H2에서도 같은 저장소 루트를 확인하면 같은 트라이를 가리키므로 내용을 다시 쓴다. 루트가 다르면 H1에서 확인한 <code>S1</code>로 H2의 증명을 검증할 수 없다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="저장소 증명 함수 보기"
          onClick={() =>
            onCodeRef("hl-storage-proof", codeRefs["hl-storage-proof"])
          }
        />
      </div>

      <div
        id="rlp-decode"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>3. 값이 있으면 포함을, 비었으면 부재를 확인한다</h3>
        <p>헬리오스의 연결 함수는 원래 키에 Keccak-256을 적용해 니블 경로를 만들고, 자료형에 맞춰 읽은 값을 정해진 RLP 바이트로 바꾼다. 빈 계정이나 RLP가 <code>0x80</code>인 빈 슬롯이면 기대값을 <code>None</code>으로 두고 부재를 확인한다. 값이 있으면 <code className="whitespace-normal [overflow-wrap:anywhere]">Some(encoded value)</code>를 기대한다.</p>
        <p>루트부터 확인한 경로에 빈 자식이 있거나 남은 경로가 갈라지면 키가 없다는 증거가 된다. 반면 중간에서 배열이 끊기거나 노드 해시가 다르면 검증에 실패한다. RLP가 규칙에 맞는지와 분기·확장·잎 노드의 해석은 고정된 버전의 Alloy 트라이 검증기가 맡는다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="트라이 검증과 부재 처리 코드 보기"
          onClick={() =>
            onCodeRef("hl-verify-proof", codeRefs["hl-verify-proof"])
          }
        />
      </div>
    </section>
  );
}
