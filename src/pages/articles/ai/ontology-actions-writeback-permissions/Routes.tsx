import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IDEMPOTENT_RETRY_SHORT } from "./viz/retry.shorts";
import { ROUTES_HEAD, MERGE_HEAD } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 4(routes) → 5(order) → 6(merge). 숫자는 ../ontology-actions-writeback-permissions.tsx 머리 주석의 공유 숫자. */
export default function Routes() {
  return (
    <>
      <section id="routes" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 원 시스템으로 돌아가는 세 갈래 길</h2>
        <ShortExplainer spec={ROUTES_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            온톨로지에서 낸 지시는 어딘가에서 실제로 실행되어야 한다. 구매 요청은 구매 시스템에, 약속 납기는 ERP에 들어가야 현업의 정본과 맞기 때문이다. 길은 크게 셋이며, 원 시스템이 정본인지, API가 있는지, 실패했을 때 업무가 멈춰도 되는지가 어느 길이 맞는지를 정한다(일반 실무의 분류이고, 첫 둘은 한 제품이 제공하는 방식과 대응된다).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">길</th>
                <th className="py-2 pr-3">고르는 때</th>
                <th className="py-2 pr-3">실패하면</th>
                <th className="py-2">다온부품유통</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">가. 외부를 먼저 부르고 성공해야 온톨로지를 바꿈</td><td className="py-2 pr-3">원 시스템이 정본이고 API가 있음</td><td className="py-2 pr-3">아무것도 안 바뀜. 단 외부 성공·내부 실패가 남음</td><td className="py-2">구매 요청(대체 발주)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">나. 온톨로지를 먼저 바꾸고 외부에는 알림</td><td className="py-2 pr-3">알림이 실패해도 업무가 멈추면 안 됨</td><td className="py-2 pr-3">사용자에게 안 보일 수 있음</td><td className="py-2">영업 담당자 알림</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">다. 편집을 표로 내려 배치로 원 시스템에 반영</td><td className="py-2 pr-3">원 시스템에 쓰는 API가 없음</td><td className="py-2 pr-3">반영 전까지 두 곳이 다름(지연 창)</td><td className="py-2">약속 납기 변경(ERP)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            셋 가운데 조용히 문제를 키우는 것은 세 번째 길이다. ERP에 API가 없다고 가정하면, 영업 담당자가 약속 납기를 01-22로 고쳐도 야간 배치가 돌기 전까지 ERP에는 01-15가 남는다. 그 사이에 ERP 화면을 보는 다른 부서는 옛 약속을 보게 되니, 온톨로지 화면에 &quot;ERP 반영 대기&quot; 같은 표시를 두는 편이 낫다.
          </p>
        </div>
      </section>

      <section id="order" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 먼저 부르고 나중에 바꾼다: 순서와 남는 구멍</h2>
        <ShortExplainer spec={IDEMPOTENT_RETRY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            공개 문서가 가장 구체적으로 적은 동작은 한 제품의 웹훅(외부 호출) 두 종류다. 되쓰기 웹훅은 다른 규칙이 평가되기 전에 먼저 실행되고, 실패하면 다른 변경은 하나도 일어나지 않으며 사용자에게 오류가 보인다. 행위당 하나만 둘 수 있으며 외부가 돌려준 값을 뒤 규칙에서 쓸 수 있어서, 요청 번호를 새 발주에 적는 일이 가능하다.
          </p>
          <p className="leading-7">
            부작용 웹훅은 거꾸로 온톨로지 변경 뒤에 실행된다. 여러 개를 둘 수 있지만 실행 순서는 정해져 있지 않고, 실패해도 사용자에게 알려 주지 않으며 성공 메시지가 부작용보다 먼저 뜰 수도 있다고 문서는 적는다(2026-12-25 확인, 요약 도구).
          </p>
          <p className="leading-7">
            같은 문서가 한계도 밝힌다. 외부 요청은 성공했는데 온톨로지 변경이 실패하는 일은 여전히 생길 수 있다는 것이다. 분산 트랜잭션이 아니라는 말이니, 이 구멍은 제품이 아니라 설계가 메워야 한다.
          </p>
          <p className="leading-7">
            구멍이 실제로 어떻게 보이는지 확인하려고 구매 시스템과 온톨로지를 흉내 낸 작은 파이썬 코드를 돌려 봤다. 제품이 아니라 이 글을 쓰며 만든 가짜 시스템이고, 같은 멱등 키로 다시 부르면 같은 요청 번호를 돌려준다고 가정했다.
          </p>
        </div>
        <pre className={PRE}>{`① 외부 실패: 결과=중단: 구매 시스템 오류 | 구매시스템 요청=[] | 온톨로지 PO-7731=OPEN 새 발주=[]
② 외부 성공·내부 실패: 결과=예외: 온톨로지 쓰기 실패 | 구매시스템 요청=['REQ-0001'] | 온톨로지 PO-7731=OPEN 새 발주=[]
   대사: 짝 없는 요청 ['REQ-0001']
   재시도 뒤: 결과=완료(같은 번호 재사용) | 구매시스템 요청=['REQ-0001'] | 온톨로지 PO-7731=SUPERSEDED 새 발주=['PO-NEW']
③ 멱등 키가 매번 다르면 요청 REQ-0001 REQ-0002 둘`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            ①은 안전하다. 구매 시스템에도 온톨로지에도 흔적이 없으니 사용자가 다시 누르면 된다. 문제는 ②다. 구매 시스템에는 REQ-0001이 있는데 온톨로지의 PO-7731은 아직 OPEN이어서, 구매 담당자는 실패한 줄 알고 다시 누를 것이고 그러면 ③처럼 요청이 두 번 나갈 수 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 호출에 멱등 키를 싣는다. SO-1042/2|PO-7731|S-311처럼 같은 지시가 늘 같은 문자열이 되게 만들면, 다시 불러도 구매 시스템이 같은 요청 번호를 돌려준다.</p>
          <p className="leading-7">
            한 결제 API의 공개 문서는 같은 키로 재시도하면 처음 응답을 그대로 돌려주고, 키는 최대 255자이며 24시간 뒤에 지워지고, 같은 키에 다른 매개변수를 보내면 오류를 낸다고 적는다(2026-12-25 확인). 구매 시스템에 이런 기능이 없다면, 요청에 주문 참조(so_ref)를 싣고 호출 전에 같은 참조의 요청이 있는지 먼저 조회하는 쪽으로 대신해야 한다.
          </p>
        </div>
      </section>

      <section id="merge" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 편집한 값과 원천 값이 부딪칠 때</h2>
        <ShortExplainer spec={MERGE_HEAD} />
        <div className={PROSE}>
          <p className="leading-7">
            행위로 고친 값은 객체에 바로 보이는데 원천 표는 몇 시간 뒤에야 바뀌니, 두 값이 한 속성을 두고 겨루는 시간이 생긴다. 한 제품의 기본 규칙은 편집한 값이 이기는 것이고, 대안은 원천 행의 타임스탬프 열과 편집 시각을 견줘 더 최근 값을 쓰는 것인데 객체 타입마다 정한다(문서 확인, 2026-12-25).
          </p>
          <p className="leading-7">
            약속 납기로 따라가 보자. 아래 시각과 값은 설명용 가정이고 규칙은 위 문서의 것이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">시각</th>
                <th className="py-2 pr-3">일어난 일</th>
                <th className="py-2 pr-3">편집 우선일 때 온톨로지</th>
                <th className="py-2">최근 값 우선일 때 온톨로지</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">01-05 09:00</td><td className="py-2 pr-3">원천(ERP) 01-15</td><td className="py-2 pr-3">01-15</td><td className="py-2">01-15</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">01-05 10:00</td><td className="py-2 pr-3">영업 담당이 01-22로 편집</td><td className="py-2 pr-3">01-22</td><td className="py-2">01-22</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">01-05 11:30</td><td className="py-2 pr-3">다른 담당이 ERP에서 같은 행의 상태만 고침(타임스탬프 갱신, 약속일 01-15)</td><td className="py-2 pr-3">01-22</td><td className="py-2">01-15로 되돌아감</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">01-05 22:00</td><td className="py-2 pr-3">야간 배치가 ERP에 01-22를 씀</td><td className="py-2 pr-3">01-22</td><td className="py-2">01-22</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">01-07</td><td className="py-2 pr-3">ERP에서 누가 01-25로 직접 수정</td><td className="py-2 pr-3">01-22(편집이 남아 새 오류)</td><td className="py-2">01-25</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            어느 쪽도 완전하지 않다. 편집 우선은 영업 담당자의 수정이 날아가지 않는 대신, 01-07에 ERP가 바로잡혀도 온톨로지는 01-22를 계속 보여 준다. 최근 값 우선은 그런 수정을 받아들이지만, 약속일과 상관없는 열 하나만 고쳐져도 행의 타임스탬프가 올라가면 방금 한 편집이 사라진다(11:30 줄).
          </p>
          <p className="leading-7">
            그래서 배치 반영으로 원천이 편집값을 따라잡는 시점을 알려 주는 표시와, 편집과 원천이 달라진 객체의 목록(&quot;ERP 반영 대기&quot;)이 필요하다. 나머지 규칙도 알아 둬야 한다. 원천 행이 사라지면 객체도 사라지되 편집으로 만든 객체는 남고, 행위로 삭제한 객체는 원천 상태와 상관없이 숨겨지며, 편집은 읽기에 즉시 보이지만 영속 저장은 새 데이터가 오거나 편집이 있을 때 6시간마다 도는 병합 작업을 기다린다.
          </p>
          <p className="leading-7">
            이 병합 규칙이 키와 이력 문제로 이어지는 경우, 곧 번호 체계가 바뀌어 편집이 고아가 되는 일은 <Link to="/cs/ai/ontology-identifiers-time-history">식별자·시간·이력</Link> 글에서 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
