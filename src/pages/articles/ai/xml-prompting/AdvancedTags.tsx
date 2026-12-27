import ShortExplainer from "@/components/viz/ShortExplainer";
import { XMLP_RECORDS } from "./viz/XmlSections.shorts";
import { Link } from "react-router-dom";
import AdvancedTagsViz from "./viz/AdvancedTagsViz";
import AdvancedTagsDetailViz from "./viz/AdvancedTagsDetailViz";
import PositionVsIdViz from "./viz/PositionVsIdViz";

export default function AdvancedTags() {
  return (
    <section id="advanced-tags" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        반복되는 문서와 example에는 순서 말고 identity가 필요하다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={XMLP_RECORDS} />
      </div>

      <div className="not-prose my-8">
        <AdvancedTagsViz />
      </div>

      <div className="not-prose my-8">
        <PositionVsIdViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          문서가 하나면 <code>&lt;document&gt;</code>로 감싸면 되지만, 스무 개가 되면 “세 번째 문서”라는 위치만으로는 안정적으로 인용하기 어렵다. 검색 순위가 바뀌거나 문서 몇 개가 빠지는 순간 같은 번호가 다른 자료를 가리키기 때문이다.
        </p>
        <p>
          반복 record는 <code>&lt;documents&gt;</code> container 아래에 두고,
          <code> &lt;document&gt;</code>마다 <code>id</code>와 <code>source</code>처럼 바뀌지 않는 identity를 준다.
        </p>
        <p>
          output citation도 이 ID를 참조하게 해야 model의 주장과 application 쪽 원문 조회가 같은 record를 가리킨다.
        </p>
        <pre className="whitespace-pre-wrap break-words">
          <code>{`<documents>
  <document id="policy-v7-s3" source="employee-handbook">
    <content>...</content>
  </document>
  <document id="faq-42" source="hr-faq">
    <content>...</content>
  </document>
</documents>`}</code>
        </pre>
        <p>
          attribute 이름을 <code>id</code>로 지었다고 XML processor가 uniqueness를 알아서 확인하지는 않는다. DTD나 XSD에서 ID type과 reference 관계를 선언하거나, application validator가 중복 ID와 존재하지 않는 citation을 검사해야 한다.
        </p>
        <p>
          ID에는 민감한 내부 경로나 임시 access token을 넣지 않는다. 재시도하면서 log에 남아도 안전한 opaque identifier를 쓴다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>example은 input과 expected output을 한 record로 묶는다</h3>
        <p>
          few-shot example도 같은 원리다. input을 모아 놓고 output을 따로 늘어놓으면 어느 것끼리 짝인지 순서에 기대게 되므로, <code>&lt;examples&gt;</code> 아래에서 example 하나마다 input과 expected output을 함께 묶는다.
        </p>
        <p>
          예시는 label의 뜻, 경계 사례, abstention과 output format을 보여 주는 장치다. 어떤 사례를 고르고 순서를 어떻게 검증할지는
          <Link to="/cs/ai/prompt-engineering#few-shot"> few-shot 정본 글</Link>이 맡는다.
        </p>
        <p>
          여기서는 예시 record가 서로 섞이지 않게 직렬화하는 일만 본다.
        </p>
        <pre className="whitespace-pre-wrap break-words">
          <code>{`<examples>
  <example id="refund-with-order-id">
    <input>주문 A-104를 취소하고 싶습니다.</input>
    <expected_output>
      <request_type>refund</request_type>
      <order_id>A-104</order_id>
    </expected_output>
  </example>
  <example id="missing-evidence">
    <input>지난번 주문을 취소해 주세요.</input>
    <expected_output>
      <request_type>refund</request_type>
      <order_id status="unknown" />
    </expected_output>
  </example>
</examples>`}</code>
        </pre>
        <p>
          dynamic text를 넣을 때는 앞 절의 serializer를 그대로 쓴다. CDATA로 감싸도 <code>]]&gt;</code> 종료 표식은 따로 처리해야 하고, tag처럼 보이는 문장이 뜻까지 안전해지는 것도 아니다. 구조를 지키는 escaping과, untrusted content를 지시로 실행하지 않게 하는 runtime 방어는 한 기능으로 묶지 않는다.
        </p>
      </div>

      <div className="not-prose my-8">
        <AdvancedTagsDetailViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>조건·반복·tool 실행은 XML이 아니라 runtime의 몫이다</h3>
        <p>
          XML은 tree 모양의 data를 담을 수 있지만 program의 control flow를 실행하지는 않는다.
          <code>&lt;if confidence=&quot;low&quot;&gt;review&lt;/if&gt;</code>라고 적어 봐야 model에게 의도를 설명할 뿐이고, 조건을 결정적으로 판정하거나 review queue에 넣는 code는 아니다.
        </p>
        <p>
          반복과 분기, retry budget, tool permission, database write, network egress는 application code나 agent runtime에 남긴다.
        </p>
        <p>
          실전에서는 model이 <code>confidence</code>, <code>status</code>, <code>requested_action</code>처럼 검증할 수 있는 candidate를 돌려주게 하고, runtime이 type과 허용 값을 확인한 다음 state를 고른다.
        </p>
        <p>
          그러면 prompt는 “무엇을 읽고 무엇을 제안할지”에 집중하고, “무엇을 실제로 실행할 수 있는지”는 system이 코드와 policy로 통제한다. XML을 작은 workflow language처럼 키울수록 두 책임이 섞여 테스트하기 어려워진다.
        </p>
      </div>
    </section>
  );
}
