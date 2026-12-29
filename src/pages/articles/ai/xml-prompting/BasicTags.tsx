import ShortExplainer from "@/components/viz/ShortExplainer";
import { XMLP_SYNTAX } from "./viz/XmlSections.shorts";
import { CitationBlock } from "@/components/ui/citation";
import BasicTagsViz from "./viz/BasicTagsViz";
import BasicTagsDetailViz from "./viz/BasicTagsDetailViz";
import NestingOrderViz from "./viz/NestingOrderViz";

export default function BasicTags() {
  return (
    <section id="basic-tags" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        자료 속 글자 하나가 구조를 깨는 까닭은 최소 문법에 있다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={XMLP_SYNTAX} />
      </div>

      <div className="not-prose my-8">
        <BasicTagsViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          XML이 처음이라면 element를 이름이 붙은 상자로 생각하면 된다. <code>&lt;input&gt;</code>은 상자를 여는 start tag, <code>&lt;/input&gt;</code>은 같은 이름의 end tag이고, 두 태그 사이의 text나 다른 element가 상자의 내용이다.
        </p>
        <p>
          XML document 전체를 parser로 읽으려면 가장 바깥에 root element가 하나 있어야 한다. 여러 블록은 <code>&lt;request&gt;...&lt;/request&gt;</code> 같은 root 아래에 둔다.
        </p>
      </div>

      <div className="not-prose my-8">
        <NestingOrderViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          중첩에는 마지막에 연 상자를 먼저 닫는 순서가 있는데, 이를 <strong> proper nesting</strong>이라고 한다.
          <code>&lt;request&gt;&lt;input&gt;환불&lt;/input&gt;&lt;/request&gt;</code>는 올바르지만,
          <code>&lt;request&gt;&lt;input&gt;환불&lt;/request&gt;&lt;/input&gt;</code>은 두 element가 교차하므로 parser가 거부한다.
        </p>
        <p>
          start tag와 end tag는 대소문자까지 같아야 하고, attribute value는
          <code> id=&quot;doc-1&quot;</code>처럼 quote로 감싼다. 이 최소 조건을 만족한 XML을
          <strong> well-formed</strong>라고 부른다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>태그 이름은 번호가 아니라 역할을 말한다</h3>
        <p>
          prompt용 표준 태그 목록은 없으니 task의 data model에 맞춰 vocabulary를 정한다. 정책 비교라면 <code>&lt;instructions&gt;</code>, <code>&lt;source_documents&gt;</code>, 반복되는 <code>&lt;document&gt;</code>, <code>&lt;examples&gt;</code>, <code>&lt;output_requirements&gt;</code>처럼 이름만 보고 책임을 알 수 있게 짓는다.
        </p>
        <p>
          <code>&lt;data1&gt;</code>과 <code>&lt;data2&gt;</code>는 순서를 바꾸는 순간 뜻이 흐려진다. 역할을 담은 이름은 순서와 상관없이 읽힌다.
        </p>
        <p>
          이름이 길다고 저절로 좋아지지는 않는다. 같은 역할에는 같은 tag를 쓰고, instruction과 source, example과 실제 input처럼 헷갈릴 경계만 나눈다. 한 문장짜리 질문에 wrapper를 다섯 겹 씌우면 가독성은 떨어지고 token cost만 늘기 쉬우니, 필요한 구조를 가장 적은 element로 담는 편이 낫다.
        </p>
        <pre className="whitespace-pre-wrap break-words">
          <code>{`<request id="policy-comparison-17">
  <instructions>두 정책의 적용 조건과 예외를 비교한다.</instructions>
  <source_documents>
    <document id="policy-a" source="handbook-v7">...</document>
    <document id="policy-b" source="faq-2026-08">...</document>
  </source_documents>
  <output_requirements>주장마다 document id를 인용한다.</output_requirements>
</request>`}</code>
        </pre>
      </div>

      <div className="not-prose my-8">
        <BasicTagsDetailViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>외부 text는 markup과 떼어서 serialize한다</h3>
        <p>
          template에 user text를 문자열로 곧장 이어 붙이면 text 속의 <code>&amp;</code>와 <code>&lt;</code>가 entity나 새 tag의 시작으로 읽힐 수 있다. 원문 <code>R&amp;D &lt; 5</code>라면 XML character data에서 <code>R&amp;amp;D &amp;lt; 5</code>로 serialize해야 parser가 원문 <code>R&amp;D &lt; 5</code>를 그대로 복원한다.
        </p>
        <p>
          attribute에 double quote가 들어 있으면 <code>&amp;quot;</code>로 바꾼다. single quote attribute라면 필요할 때 <code>&amp;apos;</code>를 쓴다.
        </p>
        <p>
          이 치환을 손으로 여러 번 하면 double escaping이나 누락이 생기기 쉽다. 그래서 XML library의 element builder와 serializer를 쓴다.
        </p>
        <p>
          CDATA는 긴 text를 편하게 넣게 해 주지만 종료 표식 <code>]]&gt;</code>는 그대로 담지 못한다. parser 권한이나 prompt injection을 막는 security boundary도 아니다.
        </p>
        <p>
          data가 markup 구조를 바꾸지 못하게 serialize하는 일과, model이 그 내용의 지시를 따르지 않게 통제하는 일은 별개다.
        </p>

        <div id="paper-w3c-xml-10" className="not-prose scroll-mt-24">
          <CitationBlock
            source="W3C — Extensible Markup Language (XML) 1.0"
            citeKey={2}
            href="https://www.w3.org/TR/xml/"
          >
            W3C XML 1.0 규격은 document, element, attribute, character data,
            entity, well-formedness와 DTD validity의 문법 및 conforming processor의
            동작을 정의한다. 여기서 얻을 수 있는 근거는 XML syntax와 processor
            판정 범위까지다. 문서 내용의 사실성·업무 타당성·안전성이나 LLM이 tag의
            의도를 반드시 따른다는 결론은 규격이 보장하지 않는다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
