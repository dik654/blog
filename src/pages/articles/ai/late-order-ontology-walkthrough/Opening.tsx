import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LATE_ORDER_TODAY_SHORT } from "./viz/today.shorts";
import { LATE_ORDER_MODEL_SHORT } from "./viz/model.shorts";
import { DataTable, PROSE } from "./Tables";
import { LO_DECISION_HEAD } from "./viz/heads.shorts";

/** 본문 대응: overview(1절) → decision(2절) → model(3절). 숫자·키는 ./data.ts, 그림 값은 viz/*.shorts.ts. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 아침마다 40분, 주문 목록과 발주 목록을 맞추는 일</h2>
        <ShortExplainer spec={LATE_ORDER_TODAY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            산업용 부품을 떼어다 파는 유통사의 구매 담당자는 아침마다 ERP에서 아직 나가지 않은 주문 목록을, 구매 시스템에서 아직 들어오지 않은 발주 목록을 내려받아 엑셀 한 장에 놓고 품번으로 맞춘다(회사·사람·숫자는 모두 설명하려고 지어낸 것이고, 오늘은 2027-01-05라고 둔다).
          </p>
          <p className="leading-7">
            두 시스템의 품번 표기가 달라 몇 개는 손으로 고쳐야 하고, 대체할 공급사는 구매팀 공유 엑셀에서 따로 찾는다. 여기에 하루 40분을 쓰고도 약속 납기를 못 맞출 주문을 일주일에 두세 건은 놓친다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            온톨로지라고 하면 개체와 관계를 선으로 이은 그림부터 떠오르지만, 이 아침 일과를 대신하려면 그림 뒤에서 정할 것이 훨씬 많다. 주문 라인을 무슨 키로 부를까, 약속 납기는 어느 표에서 가져올까, 공급사 이름은 어떻게 한 개체로 묶을까, 지시를 눌렀을 때 구매 시스템에는 무엇이 먼저 가야 할까?
          </p>
          <p className="leading-7">
            그래서 납기 지연 주문 하나(SO-1042의 2번 라인)를 결정에서 화면까지 끝까지 따라가며 원천 표 세 장과 손 계산 한 벌을 이 묶음 전체의 기준으로 정해 둔다. 뒤따르는 글은 이 예제를 한 조각씩 확대해 쓰기 때문에 여기서 본 키와 값이 그대로 다시 나온다.
          </p>
          <p className="leading-7">
            같은 모델을 트리플, 속성 그래프, 운영 온톨로지 세 가지로 적어 본 부분은 요약만 싣고, 계열별 차이는 <Link to="/cs/ai/ontology-four-traditions">네 계열 비교</Link>에서 따로 다룬다. 결정에서 거꾸로 설계하는 절차는 <Link to="/cs/ai/ontology-design-from-decisions">설계 글</Link>에, 문서에서 그래프를 뽑는 일은 <Link to="/cs/ai/knowledge-graph-construction">지식 그래프 구축</Link>에 있다.
          </p>
        </div>
        <ContentBoundary article="late-order-ontology-walkthrough" />
      </section>

      <section id="decision" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 결정 한 문장과, 그 결정이 던지는 질문 다섯</h2>
        <ShortExplainer spec={LO_DECISION_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            모델링은 데이터가 아니라 결정에서 출발한다. 이 예제의 결정은 한 문장이다. 구매 담당자가 매일 아침 약속한 납기를 못 맞출 주문 라인을 찾아 다른 공급사로 대체 발주를 지시하고, 대체가 안 되면 영업 담당자가 약속 납기를 고친다.
          </p>
          <p className="leading-7">
            이 결정을 내리려면 시스템이 답해야 할 질문이 다섯 개 나오고, 질문마다 답의 모양이 정해져 있다. 나중에 개체와 관계를 고를 때 이 다섯이 기준이 되고, 모델을 바꿀 때는 회귀 시험으로도 쓴다.
          </p>
        </div>
        <DataTable
          caption="역량 질문 다섯"
          head={["#", "질문", "답의 모양"]}
          min="36rem"
          rows={[
            ["Q1", "오늘 기준으로 약속 납기를 못 맞출 주문 라인은 무엇인가", "주문 라인 목록과 예상 지연 일수"],
            ["Q2", "그 라인이 기다리는 발주는 무엇이고 어느 공급사 것인가", "라인별 발주·공급사·입고 예정일"],
            ["Q3", "그 부품을 공급할 수 있는 승인된 다른 공급사와 조건은", "공급사·리드타임·단가 목록"],
            ["Q4", "대체하면 납기를 맞추나, 추가 비용은 얼마인가", "예·아니오와 금액"],
            ["Q5", "지난 분기에 누가 어떤 대체 지시를 했고 결과는 어땠나", "지시 목록과 실제 입고일"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            Q1부터 Q4까지는 지금 들어 있는 데이터를 읽으면 답이 나오는 읽기 질문이지만 Q5는 다르다. 누가 언제 어떤 조건에서 지시했는지는 어느 원천 표에도 없고, 지시를 실행할 때 기록해 두어야만 나중에 답할 수 있다. 읽기 모델만으로는 Q5를 영영 못 푼다. 행위를 모델에 넣는 첫 번째 이유다.
          </p>
        </div>
      </section>

      <section id="model" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 개체 여섯과 관계 여덟</h2>
        <ShortExplainer spec={LATE_ORDER_MODEL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다섯 질문에서 명사를 뽑으면 주문, 주문 라인, 부품, 발주, 공급사, 공급 조건 여섯이 남는다. 먼저 그림으로 이어 붙여 보고, 키를 어떻게 잡았는지는 그 아래에서 따진다.
          </p>
        </div>
        <DataTable
          caption="개체 여섯: 기본 키와 메모"
          head={["개체", "기본 키", "주요 속성", "메모"]}
          min="44rem"
          rows={[
            ["주문 Order", "orderNo (SO-1042)", "고객 코드, 접수일", "원천에서는 라인 표에 접혀 있음"],
            ["주문 라인 OrderLine", "orderLineId = 주문번호/라인번호 (SO-1042/2)", "수량, 약속 납기 promiseDate, 상태", "결정의 단위"],
            ["부품 Part", "partNo 정규형 (P-00417)", "이름, 개정", "두 시스템의 품번을 맞춘 결과"],
            ["공급사 Supplier", "supplierId (대응표가 발급, S-203)", "정식 이름, 사업자 번호", "엑셀의 이름과 구매 시스템의 코드를 맞춘 결과"],
            ["발주 PurchaseOrder", "poId (PO-7731)", "수량, 입고 예정일 eta, 상태", "단순화를 위해 발주 하나는 부품 하나"],
            ["공급 조건 SupplyOffer", "supplierId|partNo (S-311|P-00417)", "리드타임(일), 단가(원), 승인 여부", "공급사와 부품 사이의 연결 개체"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            주문 라인의 키는 주문 번호와 라인 번호를 이어 붙인 문자열이다. ERP 행에서 바로 계산되니 같은 입력이면 언제나 같은 키가 나오고, 사람이 읽어도 어느 주문의 몇 번째 줄인지 보인다. 이런 키를 결정적 키라고 부르는데, 사람이 고친 약속 납기와 지시 기록이 여기에 매달리므로 한번 정하면 바꾸기 어렵다.
          </p>
          <p className="leading-7">
            공급 조건을 따로 개체로 둔 것도 같은 맥락이다. 리드타임과 단가는 공급사의 속성도 부품의 속성도 아니고 둘의 짝에 붙는 값이라서, 짝 자체를 개체로 세워야 한다. 승인 여부도 이 짝에 붙으므로 Q3에서 승인된 다른 공급사를 거르는 자리가 된다.
          </p>
        </div>
        <DataTable
          caption="관계 여덟"
          head={["관계", "기수", "메모"]}
          mono={false}
          min="30rem"
          rows={[
            ["주문 — 주문 라인", "1 : N", ""],
            ["주문 라인 → 부품", "N : 1", ""],
            ["발주 → 부품", "N : 1", ""],
            ["발주 → 공급사", "N : 1", ""],
            ["공급 조건 → 공급사", "N : 1", ""],
            ["공급 조건 → 부품", "N : 1", ""],
            ["주문 라인 ⇄ 발주 (할당)", "N : M", "할당 수량이 붙음. 관계가 속성을 가지는 예"],
            ["발주 → 발주 (대체함)", "N : 1, 자기 참조", "행위가 만드는 링크"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            여덟 관계 중 일곱은 평범한 외래 키이고 눈여겨볼 것은 할당과 대체함 둘이다. 한 주문 라인이 여러 발주에서 나눠 채워질 수 있고 한 발주가 여러 라인을 채울 수도 있어 둘 사이는 다대다이며, 얼마씩 채우는지가 할당 수량이다. 대체함은 원천 어디에도 없다가 대체 지시를 실행하는 순간 생기는 링크다.
          </p>
        </div>
      </section>
    </>
  );
}
