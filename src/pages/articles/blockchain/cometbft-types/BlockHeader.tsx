import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import AppHashLagViz from "./viz/AppHashLagViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BLOCK_HEADER } from "./viz/sectionHeads.shorts";

export default function BlockHeader({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="block-header" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">B41의 Header hash가 BlockID HB41이 된다</h2>
      <ShortExplainer spec={BLOCK_HEADER} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          B41은 Header·Data·Evidence·LastCommit으로 이루어지고, DataHash가 달라지면 Header hash HB41도 달라진다.
          LastCommitHash는 직전 높이의 결정 증거를 가리키며 AppHash와 LastResultsHash는 직전 block의 application 실행 결과를
          가리키는데, 아직 실행하지 않은 B41의 결과를 B41 Header에 미리 담을 수는 없기 때문이다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="실제 Block · Header 필드" onClick={() => onCodeRef("block-header-struct", codeRefs["block-header-struct"])} />
      </div>
      <ExplainedFormula
        question="B41의 여러 필드를 하나의 BlockID로 어떻게 묶을까?"
        idea={<>각 field를 release가 정한 canonical encoding으로 바꾼 다음 field 순서를 그대로 살려 Merkle commitment를 계산한다. 뜻이 같아 보여도 encoding·순서·version이 다르면 다른 identity가 된다.</>}
        formula={String.raw`C_H=\operatorname{MerkleRoot}\!\left(E(f_{1:m})\right)`}
        annotatedFormula={String.raw`C_H=\underbrace{\operatorname{MerkleRoot}}_{\text{순서 보존 commitment}}\!\left(\underbrace{E(f_{1:m})}_{\text{field별 canonical encoding}}\right)`}
        operations={[
          { expression: String.raw`E(f_{1:m})`, annotation: ["header field m개를 release가 정한","canonical encoding으로 바꾼다","version이 다르면 다른 bytes가 된다"] },
          { expression: String.raw`\operatorname{MerkleRoot}`, annotation: ["encoded field를 순서대로 Merkle tree에","넣어 짧은 block identity를 만든다","한 bit만 달라도 C_H가 바뀐다"] },
        ]}
        terms={[
          { symbol: "f_i", name: "Header field", description: "Version·ChainID·Height와 각 commitment field다." },
          { symbol: "E", name: "Canonical encoding", description: "선택한 release schema의 field encoding이다." },
          { symbol: "C_H", name: "Header commitment", description: "Header hash로 쓰는 Merkle commitment다." },
        ]}
        assumptions={["모든 verifier의 field order와 encoding rule이 같다.", "Hash collision resistance와 Merkle construction의 domain separation을 가정한다.", "Commitment가 증명하는 것은 같은 bytes에 묶였다는 사실이며, payload 의미의 유효성은 아니다."]}
        interpretation="B41의 field 하나만 달라져도 HB41이 달라지니, HB41에 한 precommit을 다른 payload의 결정 증거로 바꿔 끼우기 어렵다. 다만 AppHash가 application 규칙에 맞는지는 따로 실행하고 검증해야 안다."
      />
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="실제 Header.Hash()" onClick={() => onCodeRef("header-hash", codeRefs["header-hash"])} />
        <CodeViewButton label="실제 Data.Hash()" onClick={() => onCodeRef("data-hash", codeRefs["data-hash"])} />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>AppHash는 왜 한 높이 늦게 보일까?</h3>
      </div>
      <AppHashLagViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Height <code>h</code>의 header는 proposal 전에 만들어야 해서 block <code>h</code>의 실행 결과를 미리 담을 수
          없다. 그래서 header의 AppHash·LastResultsHash는 이전 block을 적용하고 남은 receipt이고, block
          <code>h</code>의 FinalizeBlock 결과는 다음 header에 연결된다. 장애를 조사하다가 “header h의 AppHash”를
          “block h 실행 뒤 state”로 읽으면 한 높이를 어긋나게 판단한다(off-by-one).
        </p>
        <h3>hash를 다시 계산해도 검증은 끝나지 않는다</h3>
        <p>
          Verifier는 chain ID·height 증가·last BlockID, 당시 validator와 next-validator commitment, consensus
          parameters, block time, LastCommit, evidence를 local state와 대조한다. Hash가 맞아도 높이나 chain이 틀린
          객체라면, 또는 유효 기간이 지난 evidence를 담았다면 그 block은 유효하지 않다.
        </p>
      </div>
      <div className="not-prose my-4 flex flex-wrap gap-3">
        <CodeViewButton label="실제 MakePartSet()" onClick={() => onCodeRef("make-partset", codeRefs["make-partset"])} />
      </div>
    </section>
  );
}
