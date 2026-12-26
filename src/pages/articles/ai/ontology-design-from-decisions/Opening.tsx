import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ONTOLOGY_DECISION_SHORT } from "./viz/decision.shorts";
import { DD_SENTENCE_HEAD } from "./viz/heads.shorts";
import { DD_QUESTION_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(decision) → 0(questions). 숫자는 ../ontology-design-from-decisions.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 명사를 다 적었더니 열네 개가 나왔다</h2>
        <ShortExplainer spec={ONTOLOGY_DECISION_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            산업용 부품을 파는 유통사 다온부품유통의 구매팀이 온톨로지를 만들어 달라고 했다고 하자(회사와 숫자는 모두 설명하려고 지어낸 것이다). 요구 메모를 읽으며 명사에 밑줄을 쳤더니 주문, 주문 라인, 고객, 부품, 발주, 공급사, 공급 조건, 창고, 배송 기사, 운송 경로, 대시보드, 주간 지연 보고 같은 말이 열네 개 나왔다.
          </p>
          <p className="leading-7">
            이걸 전부 상자로 그리면 그럴듯한 도식이 나오지만, 몇 달 뒤에도 그 위에서 내려진 결정이 하나도 없는 일이 흔하다. 상자는 늘었는데 누가 어떤 화면에서 무엇을 물을지 정한 적이 없으니, 데이터를 올릴 때 어느 상자부터 채울지도 못 정한다.
          </p>
          <p className="leading-7">
            그래서 상자를 그리기 전에 구매 담당자가 아침마다 내리는 결정부터 적고, 거기서 질문 다섯을 뽑아 답에 행으로 나오는 말만 개체로 남긴다. 명사 열네 개 가운데 남는 것은 일곱 개이고, 그 일곱 안에도 상자가 아닌 것이 섞여 있다.
          </p>
          <p className="leading-7">
            같은 예제를 끝까지 따라가는 글은 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 하나로 따라가는 온톨로지</Link>에 있고, 여기서는 그중 설계를 정하는 부분만 확대한다. 문서에서 관계를 뽑아 그래프를 만드는 쪽은 <Link to="/cs/ai/knowledge-graph-construction">지식 그래프 구축</Link> 글이 맡으므로, 여기서 다루는 것은 업무 표 데이터 위에 개체 모델을 세우는 쪽이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 숫자 가운데 14와 7은 아래 3절의 질문 다섯을 놓고 직접 센 값이다. 운영 온톨로지를 만드는 한 제품의 설계 지침도 같은 순서를 권하는데, 모델을 만든 사람이 아니라 현업이 반복해 묻는 질문에서 출발하라는 것이다(그 회사의 공식 문서, 2026-12-25 확인).
          </p>
        </div>
        <ContentBoundary article="ontology-design-from-decisions" />
      </section>

      <section id="decision" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 결정 한 문장과 지금의 40분</h2>
        <ShortExplainer spec={DD_SENTENCE_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            결정 문장은 누가, 언제, 무엇을 보고, 무엇을 바꾸는지 네 칸만 채우면 된다. 다온부품유통에서는 이렇게 쓴다. 구매 담당자가 매일 아침 약속한 납기를 못 맞출 주문 라인을 찾아 다른 공급사에 대체 발주를 지시하고, 대체가 안 되면 영업 담당자가 약속 납기를 고친다.
          </p>
          <p className="leading-7">
            문장에 &quot;무엇을 바꾸나&quot;가 들어 있다는 점이 중요하다. 읽기만 하는 화면이었다면 개체 몇 개로 끝나겠지만, 바꾸는 일이 있으면 누가 어떤 상태에서 바꿀 수 있는지까지 설계에 들어오는데, 그 부분은 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위와 원 시스템 되쓰기</Link> 글에서 이어 간다.
          </p>
          <p className="leading-7">
            다음으로 지금 사람이 이 결정을 어떻게 내리는지 적는다. 구매 담당자는 ERP에서 미출고 주문 목록을, 구매 시스템에서 미입고 발주 목록을 각각 내려받아 엑셀에서 품번으로 맞추는데, 품번 형식이 달라 손으로 고쳐야 하고 대체할 공급사도 구매팀 공유 엑셀에서 찾는다. 여기에 하루 40분이 들고도 놓치는 건이 주 2~3건이다.
          </p>
          <p className="leading-7">
            이 장면까지 적는 까닭은 1995년 토론토 대학 기업 모델링 연구가 방법론의 첫 순서로 &quot;동기 시나리오&quot;를 두었기 때문이다. 현장이 겪는 문제를 이야기로 적고 해법 후보를 함께 적는 것인데, 논문은 시나리오 없이 제안된 객체는 왜 있어야 하는지 설명하지 못한다고 본다(조사 노트가 스캔 원문 1~2쪽을 이미지로 확인한 내용이며 이번에 글자는 다시 대조하지 못했다). 그 연구가 다룬 과제가 공급망 관리였다는 점도 이 예제와 맞닿아 있다.
          </p>
        </div>
      </section>

      <section id="questions" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 질문 다섯: 답의 모양이 정해진 질문</h2>
        <ShortExplainer spec={DD_QUESTION_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            결정을 내리려고 알아야 하는 것을 질문으로 쪼갠다. 좋은 질문은 답의 형태(목록, 숫자, 예·아니오)가 정해져 있고, 지금 데이터로 정답을 확인해 볼 사례가 하나 이상 있으며, 답이 바뀌면 결정도 바뀌어야 한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">질문</th>
                <th className="py-2">답의 형태</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">Q1</td><td className="py-2 pr-3">오늘 기준으로 약속 납기를 못 맞출 주문 라인은 무엇인가</td><td className="py-2">주문 라인 목록과 예상 지연 일수</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q2</td><td className="py-2 pr-3">그 라인이 기다리는 발주는 무엇이고 어느 공급사 것인가</td><td className="py-2">라인별 발주, 공급사, 입고 예정일</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q3</td><td className="py-2 pr-3">그 부품을 공급하는 승인된 다른 공급사와 조건은</td><td className="py-2">공급사, 리드타임, 단가 목록</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q4</td><td className="py-2 pr-3">대체하면 납기를 맞추는가, 추가 비용은 얼마인가</td><td className="py-2">예·아니오와 금액</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q5</td><td className="py-2 pr-3">지난 분기에 누가 어떤 대체 지시를 했고 결과는 어땠나</td><td className="py-2">지시 목록과 실제 입고일</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 가운데 두 번째 조건이 실무에서 제일 자주 빠진다. 정답을 아는 사례가 없는 질문은 모델이 맞게 답했는지 확인할 길이 없다. 그래서 질문마다 &quot;담당자가 정답을 아는 건&quot;을 하나씩 붙여 둔다. 다온부품유통에서는 주문 라인 SO-1042/2가 그 사례이고, 손으로 따라가면 아래와 같다.
          </p>
        </div>
        <CalculationWalkthrough
          title="SO-1042/2 한 건으로 Q1~Q4 손계산 (가정)"
          question="오늘(2027-01-05) 이 주문 라인은 몇 일 늦고, 대체하면 맞추며, 비용은 얼마인가?"
          scope="모든 날짜와 숫자는 설명용 가정이다. 입고 뒤 고객 도착까지 2일로 둔다."
          steps={[
            { label: "Q2 기다리는 발주", expression: "발주 PO-7731, 청솔정밀, 입고 예정 2027-01-28", result: "01-28", reason: "주문 라인에 할당된 발주를 따라가면 나온다." },
            { label: "Q1 고객 도착", expression: "01-28 + 2일", result: "01-30", reason: "약속 납기 01-15와 비교한다." },
            { label: "Q1 지연 일수", expression: "01-30 − 01-15", result: "15일", reason: "양수이므로 약속을 못 맞춘다." },
            { label: "Q3 대체 후보", expression: "P-00417의 승인된 다른 조건", result: "마루씰 7일, 18,500원", reason: "해오름부품은 승인 심사 중이라 후보에서 뺀다." },
            { label: "Q4 맞추는가", expression: "01-05 + 7일 + 2일", result: "01-14 ≤ 01-15", reason: "하루 여유로 맞춘다." },
            { label: "Q4 추가 비용", expression: "40 × (18,500 − 15,000)", result: "140,000원", reason: "수량 40개에 단가 차이 3,500원을 곱한다." },
          ]}
          conclusion="Q1~Q4의 정답이 15일, 마루씰, 맞춤, 140,000원으로 정해졌다. 나중에 모델이 바뀌어도 이 값으로 돌아와 확인한다."
          caveats={["Q5는 읽기 모델만으로 답할 수 없다. 지난 분기에 누가 어떤 지시를 했는지는 행위 로그가 있어야 남는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산이 실제로 그 값을 내는지 파이썬과 SQLite로 표 몇 줄을 올려 돌려 봤다(이 글을 쓰며 실행 확인). 아래는 핵심 질의와 출력이다.
          </p>
        </div>
        <pre className={PRE}>{`select l.order_line_id, p.po_id, p.supplier_id, p.eta, l.promise_date
from allocation a
join order_line l using (order_line_id)
join purchase_order p using (po_id)
where p.state = 'OPEN';          -- 도착일 = eta + 2일은 파이썬에서 더함

(출력, 지어낸 표 2줄로 실행)
SO-1042/2 PO-7731 S-203 도착 2027-01-30 지연일 15
SO-1042/1 PO-7740 V-118 도착 2027-01-14 지연일 -6
SO-1042/2 대체 S-311 도착 2027-01-14 맞춤 추가비용 140000`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 질의는 설계가 아니라 확인용이다. 질문의 답이 표 몇 줄로 정해진다는 것, 그리고 답을 내려면 주문 라인, 발주, 할당, 공급 조건, 공급사 다섯 가지 표가 필요하다는 것이 여기서 드러난다. 개체 후보는 이 질의에 나온 말에서 뽑는다.
          </p>
        </div>
      </section>
    </>
  );
}
