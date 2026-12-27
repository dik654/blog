import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import CIDStructViz from "./viz/CIDStructViz";

export default function CID() {
  return (
    <section id="cid" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        hello의 CID에서 01 55 12 20은 무엇을 뜻할까?
      </h2>
      <div className="not-prose my-8">
        <CIDStructViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <strong>raw 형식의 hello에 붙인 CID를 열면 <code>01 55 12 20</code>이 나온다. 차례로 버전 CIDv1, 코덱 raw, 알고리즘 sha2-256, 해시값 길이 32바이트를 뜻한다.</strong>{" "}
          그 뒤에 실제 해시값 32바이트가 이어진다. 이 정보를 읽으면 외부 설정 없이도 바이트의 형식과 해시 알고리즘을 알 수 있다.
        </p>
        <p>
          문자열 첫 글자 <code>b</code>는 이진 CID를 base32로 표현했다는 멀티베이스(multibase) 접두사다. 이진 CID 자체는 <code>0x01</code>로 시작한다. 같은 이진 CID를 허용된 다른 멀티베이스로 적으면 문자열은 달라져도 주소의 이진 값은 같다.
        </p>
      </div>
      <ExplainedFormula
        question="이진 CIDv1에서 코덱과 해시 정보는 어떤 순서로 나올까?"
        idea="작은 정수는 부호 없는 가변 길이 정수(varint)로 최대한 짧게 적는다. 멀티해시는 해시 알고리즘 코드, 해시값의 바이트 수, 해시값 순서로 이어진다."
        formula={String.raw`\begin{aligned}
\mathrm{CIDv1}_{bin} &= \operatorname{varint}(1)\,\|\,\operatorname{varint}(codec)\,\|\,mh,\\
mh &= \operatorname{varint}(hcode)\,\|\,\operatorname{varint}(|d|)\,\|\,d.
\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}
\mathrm{CIDv1}_{bin}&=\operatorname{varint}(1)\\
&\quad\|\,\operatorname{varint}(codec)\\
&\quad\|\,mh,\\
mh&=\operatorname{varint}(hcode)\\
&\quad\|\,\operatorname{varint}(|d|)\\
&\quad\|\,d.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\mathrm{CIDv1}_{bin} &= \underbrace{\operatorname{varint}(1)}_{\text{CIDv1}}\,\|\,\underbrace{\operatorname{varint}(codec)}_{\text{내용 형식}}\\ &\quad\|\,\underbrace{mh}_{\text{멀티해시}},\\
mh &= \underbrace{\operatorname{varint}(hcode)}_{\text{알고리즘}}\,\|\,\underbrace{\operatorname{varint}(|d|)}_{\text{길이}}\\ &\quad\|\,\underbrace{d}_{\text{해시값}}.
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\operatorname{varint}(1)`,
            annotation: [
              "최소 길이로 적은 첫 정수가 1이면 CIDv1이다",
              "raw 형식의 hello에서는 한 바이트인 0x01이다",
            ],
          },
          {
            expression: String.raw`\operatorname{varint}(codec)`,
            annotation: [
              "해시값이 가리키는 내용의 형식을 읽는다",
              "raw 코덱의 코드는 0x55다",
            ],
          },
          {
            expression: String.raw`\operatorname{varint}(hcode)\,\|\,\operatorname{varint}(|d|)`,
            annotation: [
              "0x12는 sha2-256 알고리즘의 코드다",
              "0x20은 뒤에 해시값 32바이트가 온다는 뜻이다",
            ],
          },
          {
            expression: String.raw`\operatorname{varint}(|d|)\,\|\,d`,
            annotation: [
              "지정한 길이만큼 해시값을 읽는다",
              "바이트가 모자라거나 뒤에 남으면 거부한다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "codec",
            name: "내용 형식 코드",
            description: "raw, dag-pb, dag-cbor 등 바이트를 읽는 형식이다.",
          },
          {
            symbol: "hcode",
            name: "해시 함수 코드",
            description: "sha2-256처럼 해시값을 구할 때 쓴 알고리즘의 코드다.",
          },
          {
            symbol: "|d|",
            name: "해시값 길이",
            description: "뒤따르는 해시값의 바이트 수다.",
          },
          {
            symbol: "d",
            name: "해시값",
            description: "원본 바이트를 해시 함수에 넣어 얻은 값이다.",
          },
        ]}
        assumptions={[
          "각 가변 길이 정수는 최소 길이로 적어야 한다. 더 길게 적은 값은 거부한다.",
          "코덱으로 바이트의 형식을 알 수 있지만 내용이 스키마가 정한 의미에 맞는지까지 보장하지는 않는다.",
          "이전 버전인 CIDv0은 길이가 정확히 34바이트인 sha2-256 멀티해시를 쓰며 코덱은 따로 적지 않아도 dag-pb로 정해져 있다.",
        ]}
        interpretation="raw 형식의 hello에 붙인 주소를 나누면 01 | 55 | 12 | 20 | 2cf24dba…38b9824다. 앞의 네 표지 4바이트와 뒤의 해시값 32바이트를 더하면 이진 CIDv1 전체는 36바이트다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <AlgorithmBlock
          title="bafk…4yeq를 규격에 맞게 읽는 순서"
          input={[
            "CID 문자열 bafkreibm6jg3…hc4yeq",
            "multibase·multicodec·multihash 등록표",
          ]}
          steps={[
            {
              code: "prefix 'b' → base32_decode(rest)",
              note: "멀티베이스 접두사로 문자열을 이진 CID로 되돌리는 방법을 정한다.",
            },
            {
              code: "read_minimal_varint() == 0x01",
              note: "이 예에서는 CIDv1만 받는다. 예약된 버전과 필요 이상으로 길게 적은 정수는 거부한다.",
            },
            {
              code: "codec = read_minimal_varint()  // 0x55 raw",
              note: "해시 함수에 넣은 바이트를 어떤 형식으로 읽을지 정한다.",
            },
            {
              code: "hcode=0x12; digest_len=0x20",
              note: "sha2-256 해시값 32바이트가 이어져야 한다.",
            },
            {
              code: "digest = read_exact(32); require_eof()",
              note: "해시값이 짧거나 읽은 뒤에 바이트가 남으면 거부한다.",
            },
          ]}
          output="CIDv1(raw, sha2-256, 2cf24dba…38b9824)"
        />
        <p>
          한 식별자의 바이트 표현을 하나로 정하려면 해석 규칙을 엄격히 지켜야 한다. 필요 이상으로 긴 가변 길이 정수나 끝에 남는 바이트까지 허용하면 구현에 따라 캐시 키나 서명할 데이터가 달라질 수 있다. 두 주소가 같은지 판단한 결과도 달라진다.
        </p>
      </div>
    </section>
  );
}
