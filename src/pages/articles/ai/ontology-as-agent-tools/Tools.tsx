import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AGENT_TOOLS_SHORT } from "./viz/tools.shorts";
import { NAMING_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 3(tools) → 4(naming). 숫자는 ../ontology-as-agent-tools.tsx 머리 주석의 공유 숫자. */
export default function Tools() {
  return (
    <>
      <section id="tools" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 객체 조회, 링크 따라가기, 행위 제안: 도구 셋으로 Q3을 풀어 본다</h2>
        <ShortExplainer spec={AGENT_TOOLS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            한 제품의 챗봇 도구 문서는 에이전트에게 줄 수 있는 도구를 행위, 객체 질의, 함수, 응용 변수 갱신, 다른 응용에 명령, 사용자에게 되묻기로 나눈다(그 회사의 설명, 2026-12-25 확인). 그중 객체 질의 도구는 필터, 집계, 조회, 링크 따라가기를 하며, 접근할 객체 타입과 속성을 도구마다 지정한다.
          </p>
          <p className="leading-7">
            이 글의 예제에는 그 가운데 셋이면 충분하다. 조회(<code>query_objects</code>), 링크 따라가기(<code>follow_link</code>), 행위 제안(<code>propose_alternate_supply</code>)이고, 대체 발주를 실제로 내보내는 <code>directAlternateSupply</code>는 일부러 목록에서 뺐다.
          </p>
        </div>
        <pre className={PRE}>{`{ "name": "query_objects",
  "description": "업무 객체를 조회한다(읽기 전용). type: OrderLine(주문 라인), PurchaseOrder(발주), SupplyOffer(공급 조건).
                  filter의 키는 그 type의 속성 이름이어야 한다. approval 값: APPROVED, IN_REVIEW.",
  "input_schema": { "type": "object",
    "properties": { "type": { "enum": ["OrderLine","PurchaseOrder","SupplyOffer"] },
                    "filter": { "type": "object" } },
    "required": ["type"] } }`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            위 JSON은 파싱이 되는지만 확인했고 어느 모델 API에 실제로 올려 보지는 않았다(실행 확인하지 않음). 이름·설명·스키마 세 칸의 뜻은 앞선 도구 계약 글이 설명하니, 여기서는 설명 칸에 업무 말과 코드값을 넣었다는 점만 보면 된다.
          </p>
          <p className="leading-7">
            이제 Q3을 두 번의 호출로 풀어 보자. Q1·Q2에서 SO-1042/2가 지연이고 발주 PO-7731(청솔정밀 S-203)을 기다린다는 것은 이미 알았다고 치자. 아래는 같은 가짜 데이터에 파이썬 함수 세 개를 붙여 돌린 출력이다.
          </p>
        </div>
        <pre className={PRE}>{`1) query_objects  type=OrderLine  filter={orderLineId: "SO-1042/2"}
   -> {orderLineId: SO-1042/2, partNo: P-00417, qty: 40, promiseDate: 2027-01-15, status: OPEN, customerCode: C-88}

2) query_objects  type=SupplyOffer  filter={partNo: "P-00417", approval: "APPROVED"}
   -> {supplierId: S-203, leadTimeDays: 20, unitPriceKrw: 15000}
      {supplierId: S-311, leadTimeDays: 7,  unitPriceKrw: 18500}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            첫 호출이 부품을, 둘째 호출이 후보를 돌려준다. 모델이 한 일은 호출 1의 partNo를 호출 2의 필터에 옮긴 것과 후보 중 현재 공급사(S-203)를 빼고 마루씰(S-311)을 고른 것 둘뿐이라 조인 키나 코드값은 건드릴 일이 없었고, 승인 안 된 해오름부품(S-402)은 필터 단계에서 이미 빠졌다.
          </p>
        </div>
        <CalculationWalkthrough
          title="Q3에서 Q4까지 손계산 (가정)"
          question="마루씰(S-311)로 대체하면 약속을 맞출 수 있고, 추가 비용은 얼마일까?"
          scope="오늘 2027-01-05, 입고 뒤 고객 도착까지 2일, 수량 40. 모든 값은 설명용 가정이다."
          steps={[
            { label: "대체 발주 입고", expression: "01-05 + 7일", result: "01-12", reason: "마루씰 리드타임 7일(leadTimeDays)을 오늘에 더한다." },
            { label: "고객 도착", expression: "01-12 + 2일", result: "01-14", reason: "출하에 2일이 걸린다고 가정했다." },
            { label: "약속 납기와 비교", expression: "01-14 ≤ 01-15", result: "맞춘다", reason: "SO-1042/2의 약속 납기는 2027-01-15다." },
            { label: "단가 차이", expression: "18,500 − 15,000", result: "3,500원", reason: "새 공급사 단가에서 현재 공급사 단가를 뺀다." },
            { label: "추가 비용", expression: "40 × 3,500", result: "140,000원", reason: "수량을 곱해야 지시 한 건의 비용이 된다. 2절의 3,500원은 이 곱을 빠뜨린 값이다." },
          ]}
          conclusion="Q3과 Q4의 답은 마루씰 7일, 18,500원이고, 약속을 맞추며 추가 비용은 140,000원이다. 제안 도구가 이 계산을 초안에 담아 돌려준다."
        />
      </section>

      <section id="naming" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 이름과 설명이 곧 프롬프트다</h2>
        <ShortExplainer spec={NAMING_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            에이전트에게는 도구 이름, 설명, 속성 이름, 오류 메시지가 업무 지식의 전부다. 속성이 <code>promise_dt</code>였다면 모델은 약속 납기인지 출하 약속인지 짐작해야 하지만, <code>promiseDate</code>에 표시 이름 &quot;약속 납기&quot;가 붙어 있으면 짐작할 일이 줄어든다. 이름을 업무 말로 짓는 이유는 <Link to="/cs/ai/ontology-design-from-decisions">설계 글의 이름 절</Link>에서 사람에게 필요한 것으로 이미 다뤘는데, 같은 이름이 에이전트에게는 입력의 일부가 된다.
          </p>
          <p className="leading-7">
            한 제품의 설계 검증 문서도 방향이 같다. 만들지 않은 사람에게 질문을 시킨 뒤 같은 질문을 에이전트에게 시켜서, 사람은 풀고 에이전트가 못 풀면 사람이 경험으로 채운 도메인 지식이 온톨로지에 적혀 있지 않은 것으로 읽으라고 한다(문서의 설명, 2026-12-25 확인). 에이전트만 돌린 결과가 사람 시험을 대신하지는 못한다는 말도 같은 문서에 있다.
          </p>
          <p className="leading-7">
            오류 메시지도 설명의 연장이다. 모델이 <code>approved</code>라는 없는 속성으로 필터를 걸었을 때 도구가 돌려준 말은 아래와 같았다. 실패가 다음 행동을 알려 주는 결과가 되게 한 것은 도구 계약 글의 &quot;실패는 예외가 아니라 결과&quot; 원리를 그대로 쓴 것이다.
          </p>
        </div>
        <pre className={PRE}>{`query_objects type=SupplyOffer filter={approved: "Y"}
-> error: SupplyOffer에 속성 approved 없음.
   쓸 수 있는 속성: [supplierId, partNo, leadTimeDays, unitPriceKrw, approval]`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            도구의 크기도 함께 정한다. 한 제품 문서는 객체 타입을 여러 개 지정하고 접근할 속성을 적어 두면 질의가 토큰을 덜 쓴다고 하는데(그 회사 설명), 이 예제에서도 주문 라인은 여섯 속성만 보이고 내부 키는 숨기는 식이다. 도구가 수십 개로 늘면 정의가 입력 토큰을 차지하는 문제가 생기며, 그때는 <Link to="/cs/ai/agent-code-mode">도구가 백 개가 되면</Link>의 방법으로 넘어간다.
          </p>
        </div>
      </section>
    </>
  );
}
