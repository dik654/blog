import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import MerkleDAGViz from "./viz/MerkleDAGViz";

export default function MerkleDAG() {
  return (
    <section id="merkle-dag" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        lib.rs를 고치면 왜 프로젝트의 주소까지 바뀔까?
      </h2>
      <div className="not-prose my-8">
        <MerkleDAGViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <strong>머클 DAG에서는 상위 블록에 하위 블록의 CID를 적어 두므로 맨 아래 파일을 고치면 그 CID를 담은 상위 블록의 바이트도 달라진다. 이 변화가 꼭대기의 루트까지 이어진다.</strong>{" "}
          다른 가지에서 바뀌지 않은 블록은 원래 CID로 다시 쓸 수 있다.
        </p>
        <p>
          프로젝트 루트는 <code>hello</code>가 담긴 raw 형식의 <code>readme</code> 블록과 <code>src</code> 디렉터리를 가리킨다. src 아래에 있는 <code>lib.rs</code>를 v1에서 v2로 한 번 고쳐 보자. 그림의 <code>C_lib1</code> 같은 표기는 긴 CID를 줄여 쓴 이름이다.
        </p>
      </div>
      <ExplainedFormula
        question="lib.rs의 새 CID가 프로젝트 루트까지 어떻게 전해질까?"
        idea="하위 블록의 CID는 상위 블록을 직렬화한 바이트에 들어 있다. 이 링크가 바뀌면 상위 블록의 바이트와 해시값도 달라진다."
        formula={String.raw`\begin{aligned}
c_L &= \operatorname{CID}(b_L),\\
b_P &= \operatorname{Encode}(data_P,[c_L,c_2,\ldots]),\\
c_P &= \operatorname{CID}(b_P).
\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}
c_L &= \operatorname{CID}(b_L),\\
b_P &= \operatorname{Encode}(data_P,\\
&\qquad [c_L,c_2,\ldots]),\\
c_P &= \operatorname{CID}(b_P).
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
c_L &= \underbrace{\operatorname{CID}(b_L)}_{\text{lib.rs 주소}},\\
b_P &= \operatorname{Encode}(\underbrace{data_P}_{\text{상위 블록의 값}},\underbrace{[c_L,c_2,\ldots]}_{\text{하위 CID 목록}}),\\
c_P &= \underbrace{\operatorname{CID}(b_P)}_{\text{링크가 든 상위 블록의 주소}}.
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\operatorname{CID}(b_L)`,
            annotation: [
              "lib.rs v1의 바이트로 C_lib1을 얻는다",
              "한 바이트를 고친 v2의 CID는 C_lib2다",
            ],
          },
          {
            expression: String.raw`\operatorname{Encode}(data_P,[c_L,c_2,\ldots])`,
            annotation: [
              "src 디렉터리의 정보와 하위 블록의 CID를 함께 직렬화한다",
              "C_lib1이 C_lib2로 바뀌면 상위 블록의 바이트도 바뀐다",
            ],
          },
          {
            expression: String.raw`\operatorname{CID}(b_P)`,
            annotation: [
              "새 src 바이트에서 C_src2를 얻는다",
              "루트에 C_src2가 들어가면 주소가 C_root2로 바뀐다",
              "내용이 같은 hello 블록의 CID는 그대로다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "b_L, c_L",
            name: "맨 아래 블록의 바이트와 CID",
            description:
              "lib.rs 같은 파일 블록의 바이트와 내용 주소다.",
          },
          {
            symbol: "data_P",
            name: "상위 블록 자체의 정보",
            description: "디렉터리의 메타데이터처럼 상위 블록이 직접 가진 값이다.",
          },
          {
            symbol: "[c_L,c_2,…]",
            name: "하위 블록 링크",
            description: "상위 블록을 인코딩할 때 포함하는 하위 블록의 CID 목록이다.",
          },
          {
            symbol: "b_P, c_P",
            name: "상위 블록의 바이트와 CID",
            description:
              "하위 블록의 링크까지 직렬화한 바이트와 그 내용 주소다.",
          },
        ]}
        assumptions={[
          "노드 코덱의 표준 인코딩 방식과 링크 순서, 메타데이터 규칙을 고정해야 한다.",
          "파일의 바이트가 같아도 나누는 방식에 따라 맨 아래 블록의 경계와 루트 CID가 달라질 수 있다.",
          "루트 CID로 링크를 따라 포함된 바이트의 무결성을 확인할 수 있다. 누락된 블록을 받을 수 있는지나 누가 게시했는지는 보장하지 않는다.",
        ]}
        interpretation="C_lib1→C_lib2, C_src1→C_src2, C_root1→C_root2 순서로 새 CID가 생긴다. raw 형식의 hello 블록은 그대로여서 두 루트가 같은 블록을 공유한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          화면에서 같은 파일로 보여도 256 KiB씩 자를 때와 내용에 따라 나눌 때는 맨 아래 블록의 경계가 달라질 수 있다. 상위 블록을 DAG-PB로 쓰는지 DAG-CBOR로 쓰는지에 따라서도 바이트가 다르다. 루트 CID가 식별하는 대상은 이 모든 규칙을 적용해 얻은 그래프의 바이트다.
        </p>
      </div>
      <CitationBlock
        source="IPLD — A Terse, Quick Primer for the Engineer"
        citeKey={2}
        href="https://ipld.io/docs/intro/primer/"
      >
        <p id="paper-ipld-primer" className="text-sm leading-6">
          IPLD가 블록, 노드, 링크를 구분하는 방식과 CID 링크가 블록을 가리킨다는 설명을 따랐다. 어떤 분할 방식이나 코덱이 항상 더 빠르다는 근거로 쓰지는 않았다.
        </p>
      </CitationBlock>
    </section>
  );
}
