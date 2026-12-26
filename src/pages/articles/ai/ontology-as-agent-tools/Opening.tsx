import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW_HEAD, SQL_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 1(overview) → 2(sql-fails). 숫자는 ../ontology-as-agent-tools.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 취소된 주문이 지연 목록에 올라왔다</h2>
        <ShortExplainer spec={OVERVIEW_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            다온부품유통의 구매 담당자가 에이전트에게 물었다. &quot;오늘 약속 납기를 못 맞출 주문 라인이 뭐야?&quot; 에이전트는 주문과 발주 표를 읽고 SQL을 써서 두 줄을 돌려줬는데, 하나는 진짜 지연인 SO-1042/2였고 다른 하나는 열흘 전에 취소된 SO-1039/1이었다(설명하려고 지어낸 가정이다).
          </p>
          <p className="leading-7">
            이런 답이 무서운 까닭은 틀렸다는 표시가 어디에도 없다는 데 있다. 문법은 맞고 결과도 나오니 담당자는 취소 건에 대체 발주를 낼 뻔한다. 거꾸로 진짜 늦는 SO-1043/1은 조용히 빠져 있었다.
          </p>
          <p className="leading-7">
            그래서 표를 통째로 맡기는 대신 &quot;주문 라인&quot;, &quot;발주&quot;, &quot;공급 조건&quot;이라는 객체와 그것을 잇는 링크, 규칙이 붙은 행위만 도구로 건네면 무엇이 달라지는지를 같은 질문 Q3(승인된 다른 공급사가 누구인가)으로 따라가 본다.
          </p>
          <p className="leading-7">
            객체와 행위를 어떻게 설계했는지는 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 예제</Link>와 <Link to="/cs/ai/ontology-actions-writeback-permissions">행위·권한 글</Link>에서 이미 다뤘으니, 여기서는 그 결과를 에이전트의 손에 쥐여 줄 때 정할 것만 본다. 도구 정의의 형식은 <Link to="/cs/ai/tool-calling-lifecycle-and-costs">도구 정의와 호출의 계약</Link>, MCP로 내놓는 규약은 <Link to="/cs/ai/mcp-primitives">MCP Primitives</Link>를 먼저 읽었다고 치고 다시 쓰지 않는다.
          </p>
        </div>
        <ContentBoundary article="ontology-as-agent-tools" />
      </section>

      <section id="sql-fails" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 자유 SQL이 틀리는 다섯 모습</h2>
        <ShortExplainer spec={SQL_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 SQL은 모델이 실제로 쓴 것이 아니라 이런 SQL이 자연스럽게 나온다는 보기다. 허브 글의 표를 SQLite에 넣고 돌렸고, 실패하는 모습을 보이려고 이 글에서만 행을 몇 개 더했다. 취소된 주문 라인 SO-1039/1(발주 PO-7699, 입고 02-01), 약속 01-15에 입고 01-14인 SO-1043/1(발주 PO-7752), 그 부품의 공급 조건 하나다.
          </p>
          <p className="leading-7">
            첫째는 시간 기준과 암묵 필터다. 입고 예정일이 약속일을 넘었는지만 비교하고 출하 2일을 빠뜨리면 SO-1043/1을 놓치고, 상태 조건이 없으면 취소 건이 따라온다.
          </p>
        </div>
        <pre className={PRE}>{`-- 에이전트가 쓸 법한 SQL (SQLite로 실행 확인)
select l.order_line_id, l.status
from order_line l join allocation a using(order_line_id) join po p using(po_id)
where p.eta > l.promise_dt;
-- SO-1042/2 OPEN, SO-1039/1 CANCELLED      (SO-1043/1이 빠짐)

-- 올바른 조건: OPEN만, 입고 + 2일
where l.status='OPEN' and date(p.eta,'+2 day') > l.promise_dt;
-- SO-1042/2, SO-1043/1`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            둘째는 코드값을 모르는 경우다. 구매팀 엑셀의 승인 칸이 Y였으니 <code>approval = &apos;Y&apos;</code>로 거르면 0행이 나오고, 에이전트는 &quot;대체할 공급사가 없습니다&quot;라고 자신 있게 답한다. 실제 값은 APPROVED와 IN_REVIEW였다.
          </p>
          <p className="leading-7">
            셋째는 조인 경로다. 주문 라인에 공급 조건을 부품 번호로 그냥 붙이면 P-00417에 조건이 셋이라 한 줄이 세 줄로 불어나고, 수량 합계가 40이 아니라 120으로 나온다. 넷째는 후보에서 현재 공급사를 빼지 않는 것이다. 승인된 조건 둘 가운데 S-203이 지금 늦는 발주의 공급사다.
          </p>
          <p className="leading-7">
            다섯째가 가장 찾기 어렵다. 추가 비용을 단가 차이로만 계산하면 3,500원이 나오는데, 문법도 맞고 숫자도 그럴듯해 보이니까. 수량 40을 곱해야 140,000원이라는 것은 업무 규칙이라 표에는 적혀 있지 않다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">틀리는 모습</th>
                <th className="py-2 pr-3">돌려 본 결과</th>
                <th className="py-2">객체와 행위로 주면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">시간 기준·암묵 필터</td><td className="py-2 pr-3">취소 건 포함, SO-1043/1 누락</td><td className="py-2">지연 판정을 정의 한 곳에 두고 도구가 같은 정의를 부름</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">코드값 추측</td><td className="py-2 pr-3">approval=&apos;Y&apos;가 0행</td><td className="py-2">열거형 값이 도구 설명과 오류 메시지에 나옴</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">조인 경로</td><td className="py-2 pr-3">합계 40이 120</td><td className="py-2">링크 이름을 따라가므로 키를 모델이 잇지 않음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">현재 공급사 포함</td><td className="py-2 pr-3">후보에 S-203</td><td className="py-2">후보 판단은 모델 몫으로 남음(도구가 못 막음)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">그럴듯한 틀린 계산</td><td className="py-2 pr-3">추가 비용 3,500원</td><td className="py-2">비용은 행위의 초안이 계산해 140,000원으로 돌려줌</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 마지막 열을 읽을 때는, 다섯 모습 중 넷째는 도구를 줘도 사라지지 않는다는 점을 놓치면 안 된다. 객체와 행위는 모델이 고를 수 있는 범위를 좁힐 뿐 판단을 대신하지 않으므로, 판단이 남는 자리는 9절의 평가 묶음에서 따로 잡는다.
          </p>
        </div>
      </section>
    </>
  );
}
