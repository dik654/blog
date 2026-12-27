import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SAME_SUPPLIER_SHORT } from "./viz/samesupplier.shorts";
import { OW_FIT_SHORT } from "./viz/sections.shorts";
import { DataTable, PRE, PROSE } from "./Tables";
import { FUNCTIONAL, HIERARCHY, RUN_FUNCTIONAL, RUN_HIERARCHY } from "./code";

/** 본문 대응: open-world(4절) → fit(5절). 규격 문장은 2026-12-25에 W3C 문서를 내려받아 찾은 것. */
export default function Open() {
  return (
    <>
      <section id="open-world" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 모르는 것과 틀린 것은 다르다: 열린 세계와 이름 합치기</h2>
        <ShortExplainer spec={SAME_SUPPLIER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            W3C의 OWL 2 입문서(2판, 2012-12-11 권고)에 따르면 데이터베이스와 OWL은 가정하는 세계부터 다르다. 데이터베이스는 없는 사실을 보통 거짓으로 치지만, OWL 문서에서 없는 사실은 아직 적히지 않았을 뿐 참일 수 있다. 같은 문서는 OWL로는 어떤 정보가 꼭 적혀 있도록 강제할 방법이 없다고 말한다.
          </p>
          <p className="leading-7">
            1절의 결과가 바로 이 설명대로다. 약속 납기 없는 라인을 만난 추론기는 &quot;어딘가에 납기가 있겠지&quot;라고 읽고 지나갔고, 실행 결과를 보면 SO-1099_1에 붙은 형식에 최소 개수 조건을 만족하는 개체라는 항목까지 늘어 있었다. 필수 규칙을 OWL에 적으면 위반을 찾기는커녕 만족한다고 가정하는 셈이다.
          </p>
          <p className="leading-7">
            이름 쪽에도 같은 성격의 가정이 있다. 입문서는 OWL이 서로 다른 이름을 서로 다른 개체로 가정하지 않는다고 적고, 여러 조직이 모르는 채로 같은 개체에 다른 이름을 붙일 수 있는 웹 환경에 맞춘 것이라고 설명한다. 그러니 함수형 속성(주어마다 값이 하나뿐)에 값 둘을 적으면 오류 대신 &quot;둘은 같은 것&quot;이라는 결론이 나온다.
          </p>
        </div>
        <pre className={PRE}>{FUNCTIONAL}</pre>
        <pre className={PRE}>{RUN_FUNCTIONAL}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            첫 줄이 owlrl의 결과다. 청솔정밀(S-203)과 마루씰(S-311)이 같은 회사라는 결론이 나왔고, 그 결론은 곧바로 질의에 번지는데 어디까지일까? 현재 공급사가 아닌 쪽의 공급 조건을 물으면 합치기 전에는 마루씰의 조건 하나였는데, 합친 뒤에는 청솔정밀 자신의 20일 조건까지 &quot;다른 공급사의 대안&quot;으로 나온다.
          </p>
          <p className="leading-7">
            다르다고 명시해야 비로소 모순이 된다. differentFrom을 더하자 owlrl은 예외를 던지지 않고 ErrorMessage 트리플로 모순을 남겼다(owlrl 7.6.2에서 확인했고, 다른 추론기가 어떻게 알리는지는 확인하지 못했다). 알림 방식이 무엇이든 입력 점검이 목적이라면 원본에서 발주 하나에 공급사가 둘이라고 바로 알려 주는 SHACL의 maxCount가 훨씬 단순하다.
          </p>
          <p className="leading-7">
            같은 회사인지 판정하는 일은 추론기에 맡기지 말고 사람과 규칙이 정해 대응표에 남긴다. 이름이 비슷하다고 합쳐 버리면 어떤 비용이 생기는지는 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표에서 객체로 올리기</Link>에서 볼 수 있다.
          </p>
        </div>
      </section>

      <section id="fit" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 그럼 OWL은 무엇에 쓰나: 계층과 추이, 그리고 프로파일</h2>
        <ShortExplainer spec={OW_FIT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            OWL이 잘하는 일은 이미 적힌 사실에서 따라 나오는 것을 찾는 쪽이다. 씰은 부품의 한 종류라는 부품 계층이 그렇고, PO-7850이 7802를 대체하고 7802가 7731을 대체하면 7850도 7731을 대체한다는 발주 사슬이 그렇다.
          </p>
        </div>
        <pre className={PRE}>{HIERARCHY}</pre>
        <pre className={PRE}>{RUN_HIERARCHY}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            그런데 돌려 보면 이런 계층과 추이는 추론기 없이 SPARQL의 속성 경로(<code>rdfs:subClassOf*</code>, <code>supersedes+</code>)로도 같은 답이 나온다. 추론기를 들일 이유는 경로를 질의마다 적기 어려울 만큼 규칙이 얽히거나 여러 응용이 같은 결론을 공유해야 할 때로 좁아지고, 한 응용이 질의 몇 개에 쓰는 계층이라면 경로 한 줄이 더 싸고 디버깅하기도 쉽다.
          </p>
          <p className="leading-7">
            추론을 들이기로 했다면 OWL 2의 프로파일 셋 가운데서 고른다. 프로파일 문서(2012-12-11 권고)에 따르면 EL은 아주 큰 용어 체계의 분류를, QL은 질의를 관계형 데이터베이스 질의로 다시 쓰는 방식의 큰 데이터 질의 응답을, RL은 규칙 엔진으로 구현하는 확장성 있는 추론을 겨냥한다. owlrl이 구현한 것은 RL이다.
          </p>
          <p className="leading-7">
            문법을 찾아보면 눈에 띄는 것이 하나 있다. EL과 QL은 개수 제한(최소, 최대, 정확히)을 아예 지원하지 않고, RL은 상위 클래스 자리에서 최대 개수가 0 또는 1인 제한만 받으며 최소 개수 제한은 문법에 나오지 않는다. 어느 프로파일을 고르든 &quot;납기가 최소 하나&quot;를 추론기가 위반으로 찾아 주게 적을 수는 없다.
          </p>
        </div>
        <DataTable
          caption="OWL 2 프로파일 셋: 무엇을 얻고 무엇을 포기하나 (W3C Profiles 문서, 2026-12-25 확인)"
          head={["프로파일", "겨냥하는 일", "문서가 지원하지 않는다고 밝힌 것(일부)", "이 예제에서의 뜻"]}
          mono={false}
          min="46rem"
          rows={[
            ["EL", "아주 큰 용어 체계의 분류", "개수 제한, 보편 한정, 합집합, 부정", "부품 분류 체계가 수만 개일 때 후보"],
            ["QL", "큰 인스턴스 데이터 위의 질의 응답", "개수 제한, 속성 연쇄, 함수형 속성", "이미 관계형 DB에 있는 데이터를 질의로 감싸는 때"],
            ["RL", "규칙 엔진으로 하는 확장성 있는 추론", "최소 개수 제한, 상위 자리의 존재 한정", "owlrl처럼 RDF 데이터에 규칙을 적용하는 때"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            앞 세 열은 W3C 프로파일 문서에서 확인한 내용이고, 마지막 열만은 규격이 말한 것이 아니라 이 글의 판단이다.
          </p>
        </div>
      </section>
    </>
  );
}
