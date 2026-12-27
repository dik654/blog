import ShortExplainer from "@/components/viz/ShortExplainer";
import { XMLP_PARSING } from "./viz/XmlSections.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ParsingViz from "./viz/ParsingViz";
import ParsingDetailViz from "./viz/ParsingDetailViz";
import OutputGateRoutingViz from "./viz/OutputGateRoutingViz";
import UntrustedEntityViz from "./viz/UntrustedEntityViz";

export default function Parsing() {
  return (
    <section id="parsing" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        model의 XML 출력은 parse에 성공해도 세 번을 더 검사한다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={XMLP_PARSING} />
      </div>

      <div className="not-prose my-8">
        <ParsingViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          model completion은 신뢰할 수 없는 text다. XML을 요청해도 앞뒤에 설명을 붙이거나 tag를 빠뜨리고, 예상에 없던 element와 attribute를 만들기도 한다.
        </p>
        <p>
          그래서 output을 곧바로 업무 로직에 넘기지 않고, byte·character size와 허용된 최상위 frame 수부터 확인한다.
        </p>
        <p>
          계약이 <code>&lt;result&gt;</code> 하나라면 그 밖의 text는 조용히 무시하지 말고 framing error로 분명히 기록한다.
        </p>
        <p>
          다음으로 strict XML parser가 well-formedness를 검사한다. 중첩은 깊이가 얼마든 될 수 있고 escaped character와 같은 이름의 반복 element도 있으니, 정규표현식으로 tag 사이를 잘라내는 방식은 일반 XML parser를 대신하지 못한다.
        </p>
        <p>
          parse error를 “관대한 parser→regex” 순서로 슬쩍 복구하면 잘못된 구조가 다른 뜻으로 실행될 수 있다. 실패 원인은 typed error로 남기는 편이 안전하다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>well-formed, schema-valid, domain-valid는 서로 다른 판정이다</h3>
        <p>
          parser가 XML tree를 만들었다고 내용까지 맞는 것은 아니다. 첫 번째 검사인 allowlist·schema 단계에서는 허용된 element·attribute와 required field, type, cardinality를 보고, 추가 field가 없는지도 확인한다.
        </p>
        <p>
          XML 1.0에서 <em>valid</em>는 선언된 DTD를 만족한다는 규범적인 뜻이다. 실무에서는 XSD, Relax NG, application schema를 고를 수도 있으므로, 어느 판정을 말하는지 계약에 적는다.
        </p>
        <p>
          두 번째는 값이 실제 업무 세계에서 가능한지 보는 domain validation이다.
          <code>&lt;refund&gt;&lt;amount&gt;-100&lt;/amount&gt;&lt;/refund&gt;</code>는 well-formed이고, schema가 signed integer를 허용하면 schema-valid일 수도 있다. 그래도 환불액은 음수일 수 없다는 업무 규칙에는 걸린다.
        </p>
        <p>
          product ID가 catalog에 정말 있는지, citation ID가 input document를 가리키는지, evidence span이 원문에 있는지도 여기서 확인한다.
        </p>
        <p>
          세 번째 policy validation은 값이 지금 caller의 권한과 실행 정책에 맞는지 판정한다. 구조와 금액이 모두 정상이어도 사용자에게 환불 승인 권한이 없으면 side effect를 실행하지 않는다.
        </p>
        <p>
          파이프라인을 한 줄로 쓰면
          <strong>
            size/frame→parse→allowlist/schema→domain/evidence→policy→typed result
          </strong>
          이고, 단계마다 서로 다른 실패를 설명할 수 있어야 한다.
        </p>
      </div>

      <div className="not-prose my-8">
        <ParsingDetailViz />
      </div>

      <div className="not-prose my-8">
        <OutputGateRoutingViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>retry는 실패 원인과 최대 횟수를 정해 둔 복구 경로다</h3>
        <p>
          닫는 tag 하나가 빠진 syntax error라면 error location과 기대 root를 담아 한 번 다시 생성하면 되고, 필수 field가 빠졌다면 그 field만 알려 주면 된다.
        </p>
        <p>
          없는 상품 ID나 근거 없는 citation은 문법을 다시 요청해 봐야 풀리지 않는다. evidence를 다시 찾거나 abstention, human review로 돌려야 한다.
        </p>
        <p>
          retry count와 누적 token·latency budget을 정하고 한도를 넘으면 분명하게 실패시켜야 무한 재시도와 silent repair를 피한다.
        </p>
        <p>
          문법 위반은 생성 단계에서부터 줄여야 한다. 그리고 XML을 고를 특별한 이유가 없다면 JSON Schema 같은 native structured output이 더 단순하다.
        </p>
        <p>
          parser와 grammar state로 invalid token을 막는 원리는
          <Link to="/cs/ai/grammar-constrained-generation">
            {" "}grammar-constrained generation
          </Link>
          에서 CFG·token mask부터 볼 수 있다. 다만 constrained decoding도 domain value와 권한은 검증하지 않으므로 뒤쪽 validator는 그대로 필요하다.
        </p>

        <h3>untrusted XML은 DTD와 external entity부터 막는다</h3>
      </div>

      <div className="not-prose my-8">
        <UntrustedEntityViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          XML의 <strong>entity</strong>는 이름을 다른 text로 바꿔 넣는 기능이다. parser가 untrusted document의 DTD와 external entity를 허용하면 entity를 통해 local file이나 URL을 읽게 만들 수 있다. 그 결과 file disclosure, SSRF와 denial of service가 생길 수 있고, 이를 XXE(XML External Entity)라고 부른다.
        </p>
        <p>
          prompt에 태그를 쓰는 것과 server가 untrusted XML을 parser로 읽는 것은 위협면이 다르다. 뒤쪽에는 parser hardening이 필요하다.
        </p>
        <p>
          기본 원칙은 DTD, general·parameter external entity resolution, external DTD, XInclude, network access를 쓰지 않는 것이다. 문서 size와 element depth, attribute·text 길이, entity expansion, CPU time, memory에도 limit를 둔다.
        </p>
        <p>
          “Billion Laughs”처럼 작은 입력의 entity를 되풀이해 펼치는 공격은 외부 network 없이도 일어나므로, XXE 설정 하나로 끝낼 수 없다.
        </p>
        <p>
          쓰는 language binding과 그 밑의 parser version을 함께 기록하고, 공격 fixture로 실제 설정을 시험한다. Python이라면 pyexpat와 연결된 Expat version까지 확인한다.
        </p>

        <div id="paper-python-xml-security" className="not-prose scroll-mt-24">
          <CitationBlock
            source="Python documentation — XML vulnerabilities"
            citeKey={3}
            href="https://docs.python.org/3/library/xml.html#xml-vulnerabilities"
          >
            Python 문서는 stdlib XML module과 underlying Expat에서 고려할 entity
            expansion, external entity, large token 등 XML vulnerability의 영향과
            version 조건을 정리한다. 이 표는 사용하는 Python·parser·Expat
            version이 해당 조건과 일치할 때의 출발점이며, 모든 parser의 default가
            같거나 application 전체 threat model이 자동으로 해결된다는 뜻은
            아니다.
          </CitationBlock>
        </div>

        <div id="paper-owasp-xxe" className="not-prose scroll-mt-24">
          <CitationBlock
            source="OWASP — XML External Entity Prevention Cheat Sheet"
            citeKey={4}
            href="https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html"
          >
            OWASP는 attacker-controlled DTD와 external entity가 local file
            disclosure, SSRF와 denial of service로 이어지는 문제를 다루며, DTD와
            entity resolution을 기본적으로 끄고 parser별 안전한 configuration을
            확인하도록 권고한다. 이는 XXE 방어 지침이며, entity expansion 외의
            모든 resource exhaustion, business validation, prompt injection 또는
            tool authorization까지 해결한다는 주장은 아니다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
