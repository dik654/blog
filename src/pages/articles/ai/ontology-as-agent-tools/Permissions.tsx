import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PERM_HEAD, PROPOSE_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 5(permissions) → 6(propose). 숫자는 ../ontology-as-agent-tools.tsx 머리 주석의 공유 숫자. */
export default function Permissions() {
  return (
    <>
      <section id="permissions" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 에이전트 권한은 사용자 권한의 부분집합, 쓰기는 행위로만</h2>
        <ShortExplainer spec={PERM_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            에이전트에게 별도 계정을 만들어 넓은 권한을 주면 편해 보이지만, 그러면 영업담당이 에이전트에게 물어 단가를 볼 수 있게 된다. 한 제품의 온톨로지 MCP 문서는 접근이 인증한 사용자의 권한과 응용 제한에 달렸다고 적고(그 회사의 설명, 2026-12-25 확인), 같은 회사의 AI FDE 문서도 모든 동작이 사용자의 기존 권한을 존중한다고 말한다. 이 예제는 그 문장을 설계 원칙으로 삼는다.
          </p>
          <p className="leading-7">
            원칙은 셋이다. 에이전트의 권한은 호출한 사용자 권한의 부분집합이고, 쓰기는 이름 붙은 행위로만 하며, 행위의 제출 기준은 에이전트에게도 똑같이 걸린다. 도구 목록 자체도 사용자에게 열린 것 중 일부만 고른다.
          </p>
          <p className="leading-7">
            시험은 파이썬 도구 세 개로 했다. 영업담당 사용자는 담당 고객(C-88)의 주문 라인만 보고 단가 열이 가려진다고 가정했으며, 구매 시스템을 부르는 행위는 에이전트 도구 목록에 넣지 않았다.
          </p>
        </div>
        <pre className={PRE}>{`영업 사용자, query_objects SupplyOffer partNo=P-00417
-> unitPriceKrw 열이 응답에 없음                         (열 가림 통과)
영업 사용자, query_objects OrderLine
-> SO-1042/1, SO-1042/2 (고객 C-88)만                    (행 제한 통과)
영업 사용자, propose_alternate_supply
-> 오류: 제출자가 구매담당 그룹이 아님                    (제출 기준 통과)
에이전트가 direct_alternate_supply 호출
-> 오류: 이 에이전트에 열려 있지 않음                    (도구 목록 통과)
영업 사용자, follow_link OrderLine.allocations key=SO-1039/1
-> {orderLineId: SO-1039/1, poId: PO-7699, allocatedQty: 8}   (구멍: 다른 고객의 건이 보임)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            마지막 줄이 이 시험에서 건진 것이다. 조회 도구에는 행 제한을 걸었는데 링크를 따라가는 도구에는 걸지 않아서, 영업담당이 남의 고객 주문 라인의 할당을 읽을 수 있었다. 도구가 여럿이면 접근 길도 여럿이므로, 행·열 제한은 도구마다 따로 구현하지 말고 객체 읽기 한 곳에서 걸어야 한다.
          </p>
          <p className="leading-7">
            읽기 제한이 쓰기를 막지 않는다는 점과 가림이 내려받은 파생물을 따라가지 않는다는 점은 <Link to="/cs/ai/ontology-actions-writeback-permissions#permissions">행위·권한 글의 7절</Link>에서 이미 다뤘으니, 여기서는 같은 구멍이 에이전트 길에도 열려 있다고만 적어 둔다. 승인은 의도를 보고 샌드박스는 실제 동작을 본다는 구분은 <Link to="/cs/ai/agent-approval-and-sandbox">에이전트 승인과 샌드박스</Link>를 보면 된다.
          </p>
        </div>
      </section>

      <section id="propose" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 제안은 에이전트가, 승인은 사람이</h2>
        <ShortExplainer spec={PROPOSE_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            행위 도구를 줄 때 정해야 하는 것은 누가 눌러야 하느냐다. 한 제품은 에이전트의 행위 도구를 자동으로 실행할지, 사용자 확인 뒤에 실행할지를 도구마다 고르게 한다고 설명한다(그 회사 문서, 2026-12-25 확인). 이 예제는 한 걸음 더 나아가, 에이전트에게는 실행 행위 대신 제안 행위만 열어 둔다.
          </p>
          <p className="leading-7">
            이유는 행위 글 8절의 승인 한도다. 마루씰 대체의 추가 비용 140,000원은 한도 100,000원을 넘으므로 제안 도구가 초안 안에 needsApproval을 켜서 돌려주고, 구매팀장이 사람으로서 승인한 뒤에야 승인된 초안만 구매 시스템을 부른다.
          </p>
        </div>
        <pre className={PRE}>{`propose_alternate_supply latePoId=PO-7731 offerSupplierId=S-402 qty=40
-> 오류: 제출 기준 위반: 공급 조건 승인 상태 IN_REVIEW

propose_alternate_supply latePoId=PO-7731 offerSupplierId=S-311 qty=40
-> draft: {state: PROPOSED, newExpectedReceiptDate: 2027-01-12, arrival: 2027-01-14,
           extraCostKrw: 140000, needsApproval: true}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            첫 호출이 보여 주는 것은 제출 기준이 에이전트에게도 똑같이 걸린다는 사실이다. 모델이 심사 중인 공급사를 골라도 행위가 거절하고, 거절 사유는 다음 시도의 단서가 된다.
          </p>
          <p className="leading-7">
            승인자가 초안만 보고 눌러도 되도록, 초안에는 에이전트가 근거로 삼은 조회 두 번의 결과를 함께 붙인다. 다만 이것은 이 글의 설계 판단이고, 한 제품이 그렇게 한다는 문서까지 확인하지는 못했다. 사람이 승인 화면을 습관적으로 누르게 되는 문제는 도구만으로 풀리지 않아서 9절의 평가에 승인 거절률도 넣어 둔다.
          </p>
        </div>
      </section>
    </>
  );
}
