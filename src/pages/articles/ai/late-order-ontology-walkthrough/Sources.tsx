import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LATE_ORDER_KEYS_SHORT } from "./viz/keys.shorts";
import { DataTable, PRE, PROSE, RecordTable } from "./Tables";
import { NORMALIZE } from "./code";
import { ERP_SO_LINE, EXCEL_OFFERS, HAND, OFFERS, PO_TABLE, SHIP_DAYS, SUPPLIER_MAP, TODAY, VENDOR_MASTER } from "./data";
import { LO_SOURCES_HEAD, LO_HAND_HEAD } from "./viz/heads.shorts";

const won = (n: number) => n.toLocaleString("ko-KR") + "원";

/** 본문 대응: source-tables(4절) → hand(5절). 표 값은 ./data.ts, 정규화 코드는 ./code.ts(실제로 실행해 확인). */
export default function Sources() {
  return (
    <>
      <section id="source-tables" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 원천 표 세 장, 그리고 맞지 않는 키 셋</h2>
        <ShortExplainer spec={LO_SOURCES_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            모델이 정해졌으니 값이 어디서 오는지 볼 차례다. 원천은 ERP의 주문 라인 표, 구매 시스템의 발주 표, 구매팀 엑셀 세 곳인데, 세 표를 나란히 놓으면 키가 맞지 않는 곳이 셋 보인다.
          </p>
        </div>
        <RecordTable caption="① ERP so_line (주문과 주문 라인이 한 행에 접혀 있음)" rows={ERP_SO_LINE} />
        <RecordTable caption="② 구매 시스템 po" rows={PO_TABLE} />
        <DataTable caption="③ 구매팀 엑셀 공급사_조건.xlsx" head={["공급사명", "품번", "리드타임", "단가", "승인"]} mono={false} rows={EXCEL_OFFERS.map((r) => [r.name, r.part, r.lead, r.price, r.ok])} />
        <div className={PROSE}>
          <p className="leading-7">
            ERP 표의 한 행에는 주문(so_no, cust_cd)과 주문 라인(line_no 이하)이 함께 들어 있다. 주문 하나가 두 행으로 나오는 것이 그 증거여서 개체 둘로 나누고, 고객 코드 C-88은 주문 쪽에 놓는다.
          </p>
        </div>

        <h3 className="mb-3 mt-10 text-xl font-semibold">어긋남 하나: 같은 부품이 세 가지 글자로 적혀 있다</h3>
        <div className={PROSE}>
          <p className="leading-7">
            ERP는 P-00417, 구매 시스템은 417과 00310-A, 엑셀은 P-417이라고 적는다. 접두어를 붙이고 다섯 자리로 0을 채우는 규칙이면 대부분 풀리는데, 아래 정규화 함수를 실제로 돌리면 P-00417, 417, P-417이 모두 P-00417이 된다(2026-12-25 실행 확인).
          </p>
        </div>
        <ShortExplainer spec={LATE_ORDER_KEYS_SHORT} />
        <pre className={PRE}>{NORMALIZE}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 규칙이 풀지 못하는 것이 00310-A의 -A다. 이것이 개정 접미사라면 개정이 다른 부품을 같은 부품으로 볼지가 문제가 된다. 현업이 호환되는 개정은 같은 품목으로 주문받는다고 하면 부품은 하나이고 개정은 발주의 속성이 된다. 개정이 다르면 못 쓴다고 하면 부품을 개정 단위로 쪼개거나 부품-개정 개체를 따로 둔다.
          </p>
          <p className="leading-7">
            표만 봐서는 정할 수 없고 물어봐야 정해지는 설계 판단이라서, 이 예제는 호환되는 개정은 같은 부품이라고 가정한다. 이 가정이 틀리면 부품 키부터 바뀌므로 첫 방문에서 가장 먼저 확인할 질문 중 하나다.
          </p>
        </div>

        <h3 className="mb-3 mt-10 text-xl font-semibold">어긋남 둘: 공급사에는 공통 키가 없다</h3>
        <div className={PROSE}>
          <p className="leading-7">
            구매 시스템은 V-203 같은 코드로, 엑셀은 이름 글자로만 공급사를 부른다. 공급사 마스터에 사업자 번호와 정식 이름이 있다고 보고, 엑셀의 이름에서 (주)와 주식회사와 공백을 지운 값을 마스터 이름과 맞춘다.
          </p>
        </div>
        <RecordTable caption="구매 시스템 공급사 마스터(가정)" rows={VENDOR_MASTER} />
        <div className={PROSE}>
          <p className="leading-7">
            실행해 보면 청솔정밀(주)는 V-203 하나, 마루씰 주식회사는 V-311 하나로 정해지는데 (주)해오름부품에는 V-402와 V-405 둘이 걸린다. 이름에서 법인 표기를 지우면 둘이 같은 글자가 되기 때문이다.
          </p>
          <p className="leading-7">
            같은 회사를 두 번 등록한 것인지 다른 회사인지는 이름만으로 알 수 없으니 자동으로 정하지 않고, 사람이 정한 결과를 이유와 함께 대응표에 남긴다. 개체 해소를 아주 작게 줄인 모습이며, 규모가 커졌을 때의 방법은 <Link to="/cs/ai/source-tables-to-objects-entity-resolution">원천 표에서 객체로</Link>에서 이어 간다.
          </p>
        </div>
        <RecordTable caption="대응표: 공급사 정본 키 supplierId" rows={SUPPLIER_MAP} />

        <h3 className="mb-3 mt-10 text-xl font-semibold">어긋남 셋: 주문 참조가 자유로운 글이다</h3>
        <div className={PROSE}>
          <p className="leading-7">
            발주 표의 so_ref에는 SO-1042/2도 있고 so1042-1도 있다. 패턴 두세 개로 파싱하면 두 값이 각각 SO-1042/2와 SO-1042/1이 되지만, 앞으로 SO 1042 L2 같은 모양이 들어오면 파싱은 None을 돌려준다(위 함수로 실행 확인).
          </p>
          <p className="leading-7">
            그래서 파싱 실패율을 지표로 둔다. 파싱에 실패한 발주는 할당 링크가 없어 Q1에서 원인 불명으로 보여야 한다. 아무 말 없이 빠진다면 지연 주문을 놓치던 일이 시스템 안으로 들어온 셈이다.
          </p>
          <p className="leading-7">
            값의 모양도 함께 정리한다. 리드타임 20일과 5는 정수 일로, 단가 15,000은 원 단위 정수로, 승인 Y와 심사중은 APPROVED와 IN_REVIEW 열거값으로 바꾼다. 이렇게 정리한 공급 조건이 {OFFERS.length}행이고 그중 승인된 것은 둘이다.
          </p>
        </div>
      </section>

      <section id="hand" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 손으로 따라가 보기: 15일 지연, 140,000원</h2>
        <ShortExplainer spec={LO_HAND_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            Q1부터 Q4의 답을 SO-1042/2 하나에 대해 손으로 계산해 보자. 앞으로 모든 글이 이 숫자를 쓴다.
          </p>
        </div>
        <CalculationWalkthrough
          title="SO-1042/2의 지연과 대체 비용 (가정)"
          question="오늘이 2027-01-05일 때 SO-1042/2는 며칠 늦고, 대체하면 맞추나, 추가 비용은 얼마인가?"
          scope={`입고 뒤 고객 도착까지 ${SHIP_DAYS}일로 가정한다. 모든 날짜·단가는 설명용 가정이다. 지연은 오늘 날짜에 따라 달라진다.`}
          steps={[
            { label: "약속 납기와 할당된 발주", expression: "SO-1042/2: 2027-01-15 / PO-7731: 입고 예정 2027-01-28 (청솔정밀)", result: "발주 7731", reason: "Q2: 이 라인이 기다리는 발주와 공급사다." },
            { label: "고객 도착 예정", expression: `2027-01-28 + ${SHIP_DAYS}일`, result: HAND.arrival, reason: "입고 예정일에 출하 기간을 더한다." },
            { label: "지연 일수", expression: `${HAND.arrival} − 2027-01-15`, result: `${HAND.delayDays}일`, reason: "Q1: 약속보다 15일 늦다." },
            { label: "대체 후보", expression: "P-00417의 승인된 다른 조건: 마루씰(7일, 18,500원)", result: "1건", reason: "Q3: 해오름부품은 심사 중이라 뺀다." },
            { label: "대체 도착", expression: `${TODAY} + 7일 = ${HAND.altEta}, + ${SHIP_DAYS}일`, result: HAND.altArrival, reason: "Q4: 2027-01-15 이내라서 납기를 맞춘다." },
            { label: "추가 비용", expression: "40 × (18,500 − 15,000)", result: won(HAND.extraCost), reason: "Q4: 현재 단가 15,000원과의 차이가 40개에 붙는다." },
            { label: "다른 라인 확인", expression: `SO-1042/1: 2027-01-12 + ${SHIP_DAYS}일 = ${HAND.line1Arrival} ≤ 2027-01-20`, result: "지연 아님", reason: "Q1이 이 라인을 목록에 올리면 안 된다." },
          ]}
          conclusion="오늘 목록에 오를 라인은 SO-1042/2 하나이고 지연은 15일이며, 마루씰로 대체하면 140,000원을 더 내고 납기를 맞춘다."
          caveats={["출하 2일은 가정이다. 실제로는 공급사·고객마다 다르고, 이것이 틀리면 지연 여부 판정이 뒤집힌다.", "부분 납품·다중 창고·환율은 이 예제에 넣지 않았다(9절)."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산에서 오늘 날짜는 대체 도착일 한 군데에 들어간다. 지연 판정에는 직접 들어가지 않아도 대체 가능 여부는 오늘에 달려 있으니, 이 값을 파이프라인에서 미리 계산해 두면 자정이 지나는 순간 틀린 값이 된다. 읽을 때 계산하거나 매일 새벽에 다시 계산해야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
