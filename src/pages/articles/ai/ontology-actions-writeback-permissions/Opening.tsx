import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ONTOLOGY_WRITEBACK_SHORT } from "./viz/writeback.shorts";
import { PARTS_HEAD, UNIT_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(parts) → 0(unit). 숫자는 ../ontology-actions-writeback-permissions.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 지난 분기에 누가 대체 지시를 했더라</h2>
        <ShortExplainer spec={ONTOLOGY_WRITEBACK_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            월요일 아침, 영업 담당자가 구매팀에 묻는다. 주문 라인 SO-1042/2의 납기가 15일이나 밀렸는데 지난주에 대체 발주를 지시한 사람이 누구이고, 그때 얼마나 늦는다고 보고했느냐는 것이다(다온부품유통은 설명하려고 지어낸 부품 유통사다).
          </p>
          <p className="leading-7">
            온톨로지가 읽기만 한다면 이 질문에는 답이 없다. 지연 라인과 대체 후보, 추가 비용 140,000원까지는 화면이 보여 주지만, 구매 담당자가 그걸 보고 구매 시스템 화면으로 건너가 요청을 손으로 넣는 순간 흔적은 구매 시스템 안에만 남는다. 누가 어떤 근거로 했는지는 사람 기억에 맡겨진다.
          </p>
          <p className="leading-7">
            그래서 결정 뒤의 절반까지 모델에 넣는다. 단추 하나가 구매 시스템에 요청을 내고, 옛 발주를 대체됨으로 바꾸고, 영업 담당자에게 알리고, 누가 언제 무엇을 보고 했는지 기록하는 것이다. 한 제품 문서는 이런 변경 묶음을 행위라 부르며 행위 하나가 트랜잭션 하나라고 적는다(그 회사 문서, 2026-12-25 확인). 여기서는 그 행위를 설계하는 쪽을 본다.
          </p>
          <p className="leading-7">
            개체와 질문을 정하는 앞 작업은 <Link to="/cs/ai/ontology-design-from-decisions">결정에서 거꾸로 설계</Link>에, 같은 예제를 처음부터 끝까지 따라가는 글은 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 하나로 따라가는 온톨로지</Link>에 있다. 행위를 에이전트의 도구로 열 때 생기는 문제는 <Link to="/cs/ai/ontology-as-agent-tools">에이전트 도구</Link> 글이 이어받는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 그림의 순서는 한 제품이 공개한 동작(되쓰기 호출이 먼저, 실패하면 변경 없음, 외부 성공 후 내부 실패는 남는 구멍)을 단순화한 것이며, 구매 시스템과 요청 번호는 지어낸 예제다. 공개 문서로 확인하지 못한 동작은 쓰지 않았고, 다른 제품은 다르게 움직이기도 한다.
          </p>
        </div>
        <ContentBoundary article="ontology-actions-writeback-permissions" />
      </section>

      <section id="parts" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 행위의 부품: 입력, 제출 기준, 변경, 부작용, 로그</h2>
        <ShortExplainer spec={PARTS_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            행위를 설계할 때는 누가 제출하는지, 객체가 어떤 상태일 때인지, 무엇이 바뀌는지, 원 시스템에는 어떻게 돌아가는지, 무엇이 남는지를 차례로 묻는다. 다온부품유통의 대체 발주 지시라면 답은 아래와 같다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">질문</th>
                <th className="py-2">directAlternateSupply의 답</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">입력(파라미터)</td><td className="py-2">늦는 발주, 고른 공급 조건, 수량, 사유</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">누가·언제(제출 기준)</td><td className="py-2">구매담당 그룹, 공급 조건이 승인됨, 조건의 부품 = 발주의 부품, 수량 ≤ 발주 수량, 발주 상태 OPEN</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">무엇이 바뀌나</td><td className="py-2">새 발주 생성(REQUESTED, 입고 예정 = 오늘 + 리드타임), 새 발주가 옛 발주를 대체함 링크, 할당 이동, 옛 발주 SUPERSEDED</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">원 시스템</td><td className="py-2">구매 시스템의 구매 요청 API를 먼저 부르고, 돌려받은 요청 번호를 새 발주에 적음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">부작용·기록</td><td className="py-2">영업 담당자에게 알림, 로그에 제출자·시각·그때 본 지연 일수와 조건</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            같은 내용을 운영 온톨로지식 의사 표기로 적으면 이렇다. 특정 제품의 문법이 아니라 이 글에 쓰려고 만든 표기이고, 실행해서 확인한 코드도 아니다.
          </p>
        </div>
        <pre className={PRE}>{`actionType: directAlternateSupply
  parameters: { latePo: PurchaseOrder, offer: SupplyOffer, qty: integer,
                reason: string, seenDelayDays: integer }
  submissionCriteria:
    - user in group "구매담당"
    - offer.approval == APPROVED
    - offer.partNo == latePo.partNo
    - qty <= latePo.qty and latePo.state == OPEN
  writebackCall: 구매시스템.createRequisition(key, latePo, offer, qty)   # 먼저 실행, 실패하면 전부 중단
  rules:
    - create PurchaseOrder { state: REQUESTED, eta: today + offer.leadTimeDays,
                             externalRef: writebackCall.output.requisitionNo }
    - link new.supersedes -> latePo
    - move Allocation(latePo) -> new
    - modify latePo.state = SUPERSEDED
  sideEffects: [ notify(영업담당, latePo.allocations.orderLine) ]   # 변경 뒤, 실패해도 사용자에게 안 보임
  actionLog: on                                                      # seenDelayDays가 파라미터라서 로그에 남음`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            마지막 줄이 설계의 요점이다. &quot;그때 본 지연 일수&quot;는 행위가 끝난 뒤에 계산하면 이미 값이 달라져 있으므로, 제출하는 순간의 값을 파라미터로 받아 둬야 로그에 남는다. 문서가 적은 행위 로그의 필수 칸은 행위 종류와 판, 시각, 제출자, 바뀐 객체의 기본 키뿐이고 파라미터 값은 선택이다(2026-12-25 확인). 그 선택 칸을 켜는 일이 바로 Q5의 설계다.
          </p>
        </div>
      </section>

      <section id="unit" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 업무 동작 하나가 행위 하나</h2>
        <ShortExplainer spec={UNIT_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            속성마다 &quot;설정&quot; 행위를 하나씩 만들면 구현은 쉽지만 업무가 조각난다. 약속 납기 변경을 새 약속일 넣기, 사유 넣기, 영업 알림 보내기의 행위로 나누는 순간 한 번의 업무가 세 번의 제출이 되고 감사 기록도 세 조각이 된다.
          </p>
          <p className="leading-7">
            한 제품의 안티패턴 문서는 이것을 행위 난립이라 부른다. 객체 타입 하나에 행위가 열 개를 넘거나 &quot;○○ 설정&quot;이 줄줄이 있으면 경고 신호라는 것이다. 처방은 업무 동작 단위로 묶는 것이어서, 약속 납기 변경은 새 약속일과 사유를 한 번에 받는 revisePromiseDate 하나로 두고 이전 값은 로그에 남긴다.
          </p>
          <p className="leading-7">
            다온부품유통의 행위가 둘뿐인 것도 같은 까닭이다. 하나는 구매 담당자의 대체 발주 지시이고 다른 하나는 영업 담당자의 약속 납기 변경인데, 제출하는 사람도, 바뀌는 객체도, 원 시스템으로 돌아가는 길(다음 절)도 달라서 하나로 합칠 수 없다.
          </p>
          <p className="leading-7">
            거꾸로, 항상 같이 실행되는 행위를 쪼개 놓았다면 합쳐야 한다. 판정 기준은 이렇다. 사용자가 한 번의 판단으로 한꺼번에 내리는 결정이면 행위 하나, 판단이 따로면 행위도 따로다.
          </p>
        </div>
      </section>
    </>
  );
}
