import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import AddressingCompareViz from "./viz/AddressingCompareViz";

const HELLO_CID = "bafkreibm6jg3ux5qumhcn2b3flc3tyu6dmlb4xa7u5bf44yegnrjhc4yeq";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        받은 파일이 요청한 hello와 같은지 어떻게 알까?
      </h2>
      <div className="not-prose my-8">
        <AddressingCompareViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          <strong>URL을 보면 어디에 파일을 요청할지 알 수 있다. 내용 주소(content address)를 보면 받은 바이트가 요청한 내용과 일치하는지 확인할 수 있다.</strong>{" "}
          파일을 보내는 제공자가 바뀌어도 검사 기준은 같다. 다만 내용 주소만으로는 제공자를 찾거나 누군가에게 파일을 계속 보관하게 할 수 없다.
        </p>
        <p>
          줄바꿈 없이 <code>hello</code> 다섯 글자만 담은 파일을 예로 들어 보자. 원본 바이트를 그대로 쓰는 raw 형식에서 SHA-256 해시값은 <code>2cf24dba…38b9824</code>다. 이 값을 넣은 내용 식별자(CID)의 버전 1인 CIDv1을 문자열로 쓰면 <code className="[overflow-wrap:anywhere]">{HELLO_CID}</code>다.
        </p>
        <p>
          해시값이 일치하면 바이트의 무결성을 확인할 수 있다. 누가 썼는지, 내용이 사실인지, 악성 코드가 없는지는 따로 확인해야 한다. 같은 뜻을 담아도 줄바꿈, 인코딩 형식(코덱), 키 순서, 파일을 나누는 방식이 달라지면 해시의 입력이 달라져 다른 CID가 나올 수 있다.
        </p>
      </div>
      <p className="mt-4 leading-7">뒤에서는 이 블록을 프로젝트의 머클 DAG에서 <code>readme</code> 파일로 쓴다. 다른 파일인 <code>lib.rs</code>를 고치면 프로젝트의 최상위 노드인 루트의 CID도 달라진다. 그때 IPNS와 DNSLink로 새 루트를 찾는 과정까지 살펴보자.</p>
      <ContentBoundary article="content-addressing" />
      <ExplainedFormula
        question="제공자가 보낸 바이트의 해시값을 왜 다시 구할까?"
        idea={
          <>
            보내는 쪽이 CID에 담은 해시값을 기댓값으로 삼는다. 받는 쪽은 같은 알고리즘으로 받은 바이트의 해시값을 구해 기댓값과 비교한다.
          </>
        }
        formula={String.raw`\begin{aligned}
b &= \operatorname{Encode}_{codec}(x),\\
d &= H(b),\\
\operatorname{accept}(b^{\prime}) &\iff H(b^{\prime})=d.
\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}
b &= \operatorname{Encode}_{codec}(x),\\
d &= H(b),\\
\operatorname{accept}(b^{\prime}) &\iff H(b^{\prime})=d.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
b &= \underbrace{\operatorname{Encode}_{codec}(x)}_{\text{주소를 붙일 바이트}},\\
d &= \underbrace{H(b)}_{\text{CID에 든 기댓값}},\\
\operatorname{accept}(b^{\prime}) &\iff \underbrace{H(b^{\prime})=d}_{\text{받은 바이트의 해시값 비교}}.
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\operatorname{Encode}_{codec}(x)`,
            annotation: [
              "값 x를 코덱 규칙에 따라 직렬화한다",
              "그 결과인 b가 해시 함수의 입력이다",
              "줄바꿈이나 키 순서가 달라지면 b도 달라진다",
            ],
          },
          {
            expression: String.raw`H(b)`,
            annotation: [
              "b를 SHA-256 같은 해시 함수에 넣는다",
              "hello의 해시값은 2cf24dba…38b9824다",
              "CID의 멀티해시(multihash)에는 알고리즘 코드와 해시값이 함께 들어 있다",
            ],
          },
          {
            expression: String.raw`H(b^{\prime})=d`,
            annotation: [
              "제공자가 보낸 b′의 해시값을 같은 방식으로 구한다",
              "기댓값 d와 같을 때만 받은 바이트를 쓴다",
              "게시자와 파일의 가용성은 따로 확인해야 한다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "x",
            name: "인코딩할 값",
            description: "파일이나 IPLD 노드처럼 주소를 붙이려는 값이다.",
          },
          {
            symbol: "b",
            name: "인코딩한 바이트",
            description: "코덱으로 인코딩한 뒤 해시 함수에 넣은 바이트다.",
          },
          {
            symbol: "d",
            name: "기대하는 해시값",
            description: "CID의 멀티해시에 담긴 해시값이다.",
          },
          {
            symbol: "b^{\\prime}",
            name: "받은 바이트",
            description: "제공자에게 받아 검증할 바이트다.",
          },
        ]}
        assumptions={[
          "해시 함수가 충돌과 제2역상에 충분히 강하다고 가정한다. 구현은 CID에 적힌 알고리즘 코드와 해시값 길이를 그대로 따라야 한다.",
          "같은 값도 코덱이나 조각을 나누는 방식에 따라 바이트와 CID가 달라질 수 있다.",
          "해시값의 일치로 확인하는 범위는 바이트의 무결성까지다. 게시자 신원이나 내용의 안전성, 가용성까지 보장하지 않는다.",
        ]}
        interpretation="hello의 UTF-8 바이트는 68 65 6c 6c 6f이고 SHA-256 해시값은 2cf24dba…38b9824다. hello!를 받으면 해시값이 달라 같은 CID의 응답으로 받아들일 수 없다."
      />
      <div className="not-prose my-6 rounded-xl border border-border/70 bg-muted/20 p-4 text-sm leading-6">
        <p className="font-semibold">
          raw 형식의 hello를 바이트부터 읽는 순서
        </p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-foreground/75">
          <li>
            <code>hello</code>를 UTF-8로 적으면 <code>68 65 6c 6c 6f</code>다.
          </li>
          <li>
            SHA-256 해시값은 <code>2cf24dba…38b9824</code>다.
          </li>
          <li>
            앞에 CIDv1, raw, sha2-256, 길이 32바이트를 뜻하는
            <code>01 55 12 20</code>을 붙인다.
          </li>
          <li>
            이진 CID를 base32로 표현하고 맨 앞에 b를 붙이면 <code className="[overflow-wrap:anywhere]">{HELLO_CID}</code>가 된다.
          </li>
        </ol>
      </div>
      <CitationBlock
        source="IPFS Standards — CID (Content IDentifier)"
        citeKey={1}
        href="https://specs.ipfs.tech/cid/"
      >
        <p id="paper-cid-spec" className="text-sm leading-6">
          2026-06-26자 CID 규격에서 raw 형식의 hello 예시와 CIDv1의 이진 구조, 엄격한 해석 규칙을 따랐다. 파일을 계속 받을 수 있는지, 경로를 얼마나 빨리 찾을 수 있는지는 이 규격으로 판단할 수 없다.
        </p>
      </CitationBlock>
    </section>
  );
}
