import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import { DD_ENTITY_HEAD } from "./viz/heads.shorts";
import { DD_SHAPE_HEAD } from "./viz/heads.shorts";
import { DD_LINK_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(entities) → 5(shapes) → 6(links). 숫자는 ../ontology-design-from-decisions.tsx 머리 주석의 공유 숫자. */
export default function Entities() {
  return (
    <>
      <section id="entities" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 질문의 답에서 개체를 뽑는다</h2>
        <ShortExplainer spec={DD_ENTITY_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            열네 개의 말마다 자기 식별자와 수명이 있는가, 그것을 바꾸는 행위가 있는가, 질문의 답에 행으로 나오는가를 묻는다. 셋 가운데 하나도 못 채우면 개체가 아니라 화면 이름이거나 아직 필요하지 않은 말이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">말</th>
                <th className="py-2 pr-3">식별자·수명</th>
                <th className="py-2 pr-3">바꾸는 행위</th>
                <th className="py-2 pr-3">답의 행</th>
                <th className="py-2">판정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">주문 라인</td><td className="py-2 pr-3">SO-1042/2, 출하까지</td><td className="py-2 pr-3">약속 납기 변경</td><td className="py-2 pr-3">Q1, Q4</td><td className="py-2">개체</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">발주</td><td className="py-2 pr-3">PO-7731, 입고까지</td><td className="py-2 pr-3">대체 지시가 상태를 바꿈</td><td className="py-2 pr-3">Q2, Q5</td><td className="py-2">개체</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">부품</td><td className="py-2 pr-3">P-00417, 오래 감</td><td className="py-2 pr-3">거의 없음</td><td className="py-2 pr-3">Q3</td><td className="py-2">개체</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">공급사</td><td className="py-2 pr-3">S-311, 오래 감</td><td className="py-2 pr-3">거의 없음</td><td className="py-2 pr-3">Q2, Q3</td><td className="py-2">개체</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">공급 조건</td><td className="py-2 pr-3">공급사+부품, 분기마다 갱신</td><td className="py-2 pr-3">승인, 리드타임 갱신</td><td className="py-2 pr-3">Q3</td><td className="py-2">개체(연결)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">할당</td><td className="py-2 pr-3">라인+발주</td><td className="py-2 pr-3">대체 때 수량을 옮김</td><td className="py-2 pr-3">Q1, Q2</td><td className="py-2">6절에서 판정</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">대체 지시</td><td className="py-2 pr-3">한 번 일어난 일</td><td className="py-2 pr-3">없음(그 자체가 행위)</td><td className="py-2 pr-3">Q5</td><td className="py-2">행위 기록</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">주문</td><td className="py-2 pr-3">SO-1042</td><td className="py-2 pr-3">없음</td><td className="py-2 pr-3">직접 안 나옴</td><td className="py-2">아래에서 따로</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">고객, 창고, 배송 기사, 운송 경로</td><td className="py-2 pr-3">있음</td><td className="py-2 pr-3">이 결정과 무관</td><td className="py-2 pr-3">없음</td><td className="py-2">뺌</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">대시보드, 주간 지연 보고</td><td className="py-2 pr-3">없음(화면·문서 이름)</td><td className="py-2 pr-3">없음</td><td className="py-2 pr-3">없음</td><td className="py-2">개체 아님</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 판정은 대부분 단순하지만 대체 지시와 할당 두 줄은 짚어 볼 만하다. 대체 지시는 상자로 그릴 대상처럼 보여도 실은 행위가 한 번 실행된 기록이라, 질문 Q5에 답하려면 행위 로그가 필요하다는 뜻일 뿐이다. 할당은 6절에서 관계로 다룬다.
          </p>
          <p className="leading-7">
            주문은 일곱 개에 못 들었는데도 이 예제 모델에는 남는다. 약속 납기와 수량은 주문 라인에 있어 Q1~Q5 어디에도 주문이 직접 나오지 않지만, 대체 발주 뒤에 영업 담당자에게 알림을 보내는 요구가 있고 그 알림에 고객 코드가 필요하다. 알림 요구가 빠지면 가장 먼저 지울 후보가 이 개체이니, 설계가 질문에서 어디까지 따라가는지 보여 주는 경계 사례다.
          </p>
          <p className="leading-7">
            데이터 쪽에서 보면 더 분명하다. ERP의 주문 라인 표는 주문 번호, 고객 코드, 품번, 수량이 한 행에 섞여 있어서, 표 이름을 그대로 객체 이름으로 쓰면 고객 정보까지 한 객체에 들어온다. 한 제품의 설계 지침도 주문 번호·고객 이름·상품 번호·수량이 든 파일 한 장에는 이미 개체 셋이 담겨 있으니 원천 표를 읽기 전에 현업과 개체부터 정하라고 한다(그 회사 문서, 2026-12-25 확인). 표를 올리는 쪽은 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">표 세 장을 객체로 올린다</Link>에서 본다.
          </p>
        </div>
      </section>

      <section id="shapes" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 사건·상태·역할은 개체일까, 속성일까</h2>
        <ShortExplainer spec={DD_SHAPE_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            개체 목록을 거르고 나면 사건과 상태와 역할이 애매하게 남는데, 셋 다 질문이 정해 준다. 사건은 속성이 여럿이거나 사건끼리 이어지거나 세어야 할 때 개체로 두는 것이 원칙이다. 대체 지시는 누가, 언제, 그때 본 지연 일수와 고른 조건이 함께 남아야 하고 분기마다 건수를 세므로 개체(행위 기록)로 올라간다. 반대로 입고는 Q5가 &quot;실제 입고일&quot; 하나만 묻기 때문에 발주의 속성 하나면 충분하고, 입고 검수가 사건으로 따로 필요해지는 날 승격하면 된다.
          </p>
          <p className="leading-7">
            상태는 지금 값만 필요하면 열거형 속성이다. 발주의 OPEN, REQUESTED, SUPERSEDED가 그렇다. 상태가 바뀐 이력과 이유를 묻는 질문이 생기면 그때 상태 전이를 사건으로 올리는데, 이력을 어디에 두는지는 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link> 글이 맡는다. 상태값이 운영 중에 계속 늘어난다면 참조 표로 뺀다.
          </p>
          <p className="leading-7">
            역할을 정할 때는 같은 실체가 두 역할을 동시에 맡을 수 있는지 따진다. 공급사이면서 고객인 법인이 질문에 나오면 당사자 하나에 역할을 관계로 붙이는 편이 맞고, 안 나오면 역할별 개체가 단순한 선택이다. 이 예제의 질문 다섯에는 공급사가 고객이기도 한 경우가 없어 공급사 개체를 따로 두었지만, 표를 봐서는 정할 수 없고 구매팀에 물어야 정해진다. 판정 규칙을 한 줄씩 줄이면 아래 표가 된다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">후보</th>
                <th className="py-2 pr-3">개체로 올리는 조건</th>
                <th className="py-2">다온부품유통의 판정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">사건(대체 지시, 입고)</td><td className="py-2 pr-3">속성이 여럿, 사건끼리 이어짐, 세어야 함</td><td className="py-2">지시는 개체, 입고는 발주 속성</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">상태(발주 상태)</td><td className="py-2 pr-3">이력과 이유를 묻는 질문이 있음</td><td className="py-2">열거형 속성(지금은 이력 질문 없음)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">역할(공급사·고객)</td><td className="py-2 pr-3">같은 법인이 두 역할을 동시에 가짐</td><td className="py-2">질문에 안 나와 분리하지 않음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">품목 분류</td><td className="py-2 pr-3">자주 바뀌고 계층이 깊음</td><td className="py-2">객체 타입이 아니라 참조 데이터</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            분류에는 덧붙일 말이 하나 있다. 품목 분류를 객체 타입 계층(소모품 아래 씰, 씰 아래 오링)으로 만들면 분류를 고칠 때마다 스키마를 고쳐야 한다. 분류 코드를 개체로 두고 상위·하위 링크를 거는 쪽이 고치기 쉽다는 것이 일반 실무의 권고다.
          </p>
        </div>
      </section>

      <section id="links" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 관계: 기수, 양쪽 이름, 속성이 붙을 때</h2>
        <ShortExplainer spec={DD_LINK_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            관계는 개체 사이의 선인데, 선마다 몇 대 몇인지와 양쪽에서 부를 이름, 선 자체에 붙는 속성을 정해야 한다. 아래 표는 다온부품유통의 여덟 관계다. 마지막 열은 그 선을 따라가는 질문이며, 질문을 적지 못하는 선은 지운다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">관계</th>
                <th className="py-2 pr-3">기수</th>
                <th className="py-2 pr-3">양쪽 이름</th>
                <th className="py-2">따라가는 질문</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">주문 — 주문 라인</td><td className="py-2 pr-3">1 : N</td><td className="py-2 pr-3">order.lines / line.order</td><td className="py-2">알림에 쓸 고객 코드</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">주문 라인 → 부품</td><td className="py-2 pr-3">N : 1</td><td className="py-2 pr-3">line.part / part.orderLines</td><td className="py-2">Q3</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">발주 → 부품</td><td className="py-2 pr-3">N : 1</td><td className="py-2 pr-3">po.part / part.purchaseOrders</td><td className="py-2">Q2</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">발주 → 공급사</td><td className="py-2 pr-3">N : 1</td><td className="py-2 pr-3">po.supplier / supplier.purchaseOrders</td><td className="py-2">Q2, Q5</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">공급 조건 → 공급사</td><td className="py-2 pr-3">N : 1</td><td className="py-2 pr-3">offer.supplier / supplier.offers</td><td className="py-2">Q3</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">공급 조건 → 부품</td><td className="py-2 pr-3">N : 1</td><td className="py-2 pr-3">offer.part / part.offers</td><td className="py-2">Q3</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">주문 라인 ⇄ 발주 (할당)</td><td className="py-2 pr-3">N : M, 수량이 붙음</td><td className="py-2 pr-3">line.allocations / po.allocations</td><td className="py-2">Q1, Q2</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">발주 → 발주 (대체함)</td><td className="py-2 pr-3">N : 1, 자기 참조</td><td className="py-2 pr-3">po.supersedes / po.supersededBy</td><td className="py-2">Q5</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            기수는 지금 데이터가 아니라 업무 규칙으로 정한다. 현재는 발주 하나에 공급사 하나지만 구매팀이 분할 발주를 도입할 예정이라면 N : M으로 그려야 하는데, 이것도 표를 봐서는 알 수 없어 물어야 한다. 이 예제는 설명을 줄이려고 발주 하나에 부품 하나로 단순화했다.
          </p>
          <p className="leading-7">
            양쪽 이름을 따로 짓는 것은 한쪽 이름으로는 반대편에서 읽기 어색해서다. line.part는 &quot;이 라인의 부품&quot;, part.orderLines는 &quot;이 부품을 주문한 라인들&quot;이며, 저장은 한 번만 하고 읽을 때 양쪽을 다 쓴다.</p>
          <p className="leading-7">
            역방향을 따로 저장하면 두 값이 어긋나니 한쪽에서 유도하라는 것이 2001년 스탠퍼드 입문서의 권고다(앞선 조사에서 본문을 확인한 내용이고, 그 PDF에 다시 접속하지는 못했다). &quot;관련됨&quot; 같은 이름은 어느 질문이 따라가는 선인지 알려 주지 못한다고 한 제품의 안티패턴 문서가 지적하기도 한다.
          </p>
          <p className="leading-7">
            이제 할당이다. 주문 라인과 발주를 잇는 선에는 할당 수량이 붙고, 대체 발주 지시가 실행되면 옛 발주의 할당을 새 발주로 옮긴다. 선의 속성을 고치는 행위가 있고 그 선을 따로 조회·집계한다면 선 대신 개체(연결 개체)로 올린다는 것이 판정 규칙이다. 공급 조건도 같은 이유로 처음부터 개체다. 공급사와 부품을 잇는 단순한 조인 표로 두면 리드타임이 바뀐 이력과 승인 절차를 얹을 자리가 없다.
          </p>
          <p className="leading-7">
            개체로 올리는 표기는 제품마다 다른데, 속성 그래프는 선에 수량을 직접 적고, RDF는 중간 노드를 만들고, 운영 온톨로지는 가운데 객체를 둔다. 어느 쪽이든 판정은 같고 표기만 갈리는 셈이다. 같은 주문 라인을 네 가지 표기로 나란히 적어 보는 일은 <Link to="/cs/ai/ontology-four-traditions">네 계열 비교</Link> 글로 넘긴다.
          </p>
          <p className="leading-7">
            끝으로 부채꼴을 조심해야 한다. 부품에서 모든 과거 주문 라인으로 가는 링크는 한 번 열면 수만 건이 딸려 온다. 이런 링크는 기본 화면에서 숨기고 기간 필터를 강제하는 편이 낫고, 그런 결정도 이 표의 마지막 열이 있어야 내릴 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
