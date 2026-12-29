import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import MptPathConsumeViz from "./viz/MptPathConsumeViz";

interface Props {
  title: string;
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function MptTraversal({ title, onCodeRef: _onCodeRef }: Props) {
  return (
    <section id="mpt-traversal" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <MptPathConsumeViz />
      <ExplainedFormula
        question="한 건을 검증할 때 어떤 입력을 함께 확인할까?"
        idea="원래 키를 니블 경로로 바꾸고 기대하는 값을 RLP 바이트로 바꾼다. 루트와 경로, 기대하는 값이 트라이 안에서 하나로 이어지는지 증명으로 확인한다."
        formula={String.raw`k={\rm Nibbles}({\rm Keccak256}(x)),\quad v={\rm RLP}(y),\quad {\rm Verify}(R,k,v,\pi)=\mathrm{true}`}
            mobileFormula={String.raw`\begin{gathered}k={\rm Nibbles}({\rm Keccak256}(x))\\v={\rm RLP}(y)\\{\rm Verify}(R,k,v,\pi)=\mathrm{true}\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}k&=\underbrace{{\rm Nibbles}({\rm Keccak256}(x))}_{\text{니블 경로}}\\v&=\underbrace{{\rm RLP}(y)}_{\text{대조할 바이트}}\\&\underbrace{{\rm Verify}(R,k,v,\pi)}_{\text{루트에서 경로를 확인한다}}\\&=\mathrm{true}\end{aligned}`}
        operations={[
          { expression: String.raw`{\rm Nibbles}({\rm Keccak256}(x))`, annotation: ["주소나 저장 슬롯의 키에 Keccak-256을 적용한다", "32바이트를 4비트씩 나누면 니블 64개다", "이 경로를 따라 트라이를 읽는다"] },
          { expression: String.raw`{\rm RLP}(y)`, annotation: ["RPC가 제시한 계정이나 슬롯 값을 읽는다", "잎과 바이트 단위로 대조할 값이다", "정해진 RLP 바이트로 나타낸다"] },
          { expression: String.raw`{\rm Verify}(R,k,v,\pi)`, annotation: ["R에서 증명 노드 π를 따라간다", "경로와 자식 참조를 함께 확인한다", "끝의 값이나 부재가 기대한 결과와 맞아야 한다"] },
        ]}
        terms={[
          {
            symbol: "x",
            name: "원래 키",
            description: "계정 주소 또는 32바이트 저장 슬롯 키다.",
          },
          {
            symbol: "k",
            name: "니블 경로",
            description: "Keccak-256 결과를 4비트씩 64자리로 나눈 경로다.",
          },
          {
            symbol: "y",
            name: "기대하는 값",
            description: "RPC가 제시한 계정의 네 항목 또는 저장소의 정숫값이다.",
          },
          {
            symbol: "v",
            name: "RLP로 나타낸 값",
            description: "트라이의 잎과 대조할 기대값을 바이트로 나타냈다.",
          },
          {
            symbol: "\\pi",
            name: "증명 노드",
            description: "루트부터 마지막으로 경로가 맞는 노드까지 담은 RLP 노드 배열이다.",
          },
          {
            symbol: "R",
            name: "기준 루트",
            description: "검증한 블록의 상태 루트 또는 확인한 계정의 저장소 루트다.",
          },
        ]}
        assumptions={[
          "검증된 블록 헤더에서 상태 루트 R을 먼저 가져왔다.",
          "Keccak-256과 16진 접두사, RLP, 자식을 직접 넣거나 해시로 가리키는 규칙은 고정한 Alloy 트라이 구현을 따른다.",
          "부재를 확인할 때 연결 함수가 빈 값을 None으로 바꾼다.",
        ]}
        interpretation="Verify=true는 R과 x, y, 증명으로 확인한 포함이나 부재만 나타낸다. 해당 블록이 현재 잠정 헤더나 확정 헤더에 해당하는지는 합의 상태에서 따로 판단한다."
      />

      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <h3>세 종류의 노드는 경로를 얼마나 읽을까?</h3>
        <p>분기 노드(branch)는 다음 니블 하나로 갈 자식을 고른다. 확장 노드(extension)는 여러 키가 공유하는 앞부분을 한 번에 읽는다. 잎 노드(leaf)에서는 남은 뒷부분과 기대한 값이 모두 맞아야 한다. 짧은 자식은 부모 안에 그대로 들어가고 긴 자식은 Keccak 해시로 가리키므로 연결마다 32바이트 해시가 있다고 가정하면 안 된다.</p>
        <h3>마지막으로 확인한 노드에서 부재의 근거를 찾는다</h3>
        <p>분기 노드에서 갈 자식이 비거나 확장·잎 노드의 경로가 찾는 경로와 갈라지면 그 키가 없음을 확인할 수 있다. 루트부터 그 노드까지 연결이 모두 맞아야 한다. 이 예에서 RPC 시간 초과나 빈 배열, 중간 노드 누락만으로는 그런 연결을 확인할 수 없다.</p>
      </div>
    </section>
  );
}
