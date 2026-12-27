import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SHOP, PEOPLE, PROOF, WORDS } from "./shop-transfer-and-goodwill/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import BalanceConditionsViz from "./shop-transfer-and-goodwill/viz/BalanceConditionsViz";
import CustomerNoticeViz from "./shop-transfer-and-goodwill/viz/CustomerNoticeViz";
import CutoverCashViz from "./shop-transfer-and-goodwill/viz/CutoverCashViz";
import DepositTriangleViz from "./shop-transfer-and-goodwill/viz/DepositTriangleViz";
import FoodLawWindowViz from "./shop-transfer-and-goodwill/viz/FoodLawWindowViz";
import GoodwillCheckViz from "./shop-transfer-and-goodwill/viz/GoodwillCheckViz";
import LeaseThreeChecksViz from "./shop-transfer-and-goodwill/viz/LeaseThreeChecksViz";
import PaybackMonthsViz from "./shop-transfer-and-goodwill/viz/PaybackMonthsViz";
import PriceEvidenceViz from "./shop-transfer-and-goodwill/viz/PriceEvidenceViz";
import SettlementBarsViz from "./shop-transfer-and-goodwill/viz/SettlementBarsViz";

/** 공식 자료 확인: 2026-10-04. 금액 사례는 본문에 표시한 가정입니다. */
export default function ShopTransferAndGoodwillArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 가게를 사면 그 자리에서 계속 장사할 수 있을까?</h2>
        <ShortExplainer spec={SHOP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가게를 살 때는 냉장고처럼 손에 잡히는 물건과 같은 자리에서 장사할 기회를 함께 생각한다. 물건을 다 받아도 공간을 계속 쓰거나 손님에게 같은 서비스를 제공할 수 없다면 기대한 대로 영업을 이어받기 어렵다.</p>
          <p className="leading-7">
            양도대금을 실제로 확인할 수 있는 항목별로 나눠 보자. 어떤 조건을 갖춰야 대금을 치를 수 있을까? 기존 점주에게는 얼마를 받는지와 함께 가게를 넘긴 뒤 어떤 책임이 끝나는지도 중요하다.
          </p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">영업을 이어받으려면 먼저 돈을 내고 넘겨받을 대상부터 구분해야 한다.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 물건과 장소, 아직 지키지 못한 약속은 누구 몫일까?</h2>
        <ShortExplainer spec={PEOPLE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">기존 점주는 자신이 가진 물건과 영업 자료를 보여 주고 새 점주는 물건의 상태와 가게 수익을 확인한다. 공간 소유자와 허가 기관은 새 점주가 영업할 수 있는지 판단한다. 고객에게 남은 약속과 직원과의 관계는 가게를 넘겨도 저절로 사라지지 않는다.</p>
        </div>

        <FlowRail title="인수하기 전에 답할 세 가지 질문" steps={[{"actor": "무엇을 넘기나", "movement": "물건과 영업 자료를 확인한다.", "receives": "양도 대상"}, {"actor": "계속 쓸 수 있나", "movement": "장소를 쓸 수 있는지와 영업 조건을 확인한다.", "receives": "인수 조건"}, {"actor": "언제 지급하나", "movement": "약속한 조건을 갖췄는지 확인하고 대금을 치른다.", "receives": "인수 완료"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">가게 인수에 3천300만 원을 쓰기로 했다면 그 안에 무엇이 들어 있을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 시설과 재고, 단골이 다시 올 가능성에 붙인 값 3천300만 원</h2>
        <PriceEvidenceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">시설에 2천만 원, 팔 수 있는 재고에 300만 원, 기존 손님이 계속 찾아올 가능성에 1천만 원을 주기로 했다고 하자. 합계는 3천300만 원이다. 보증금과 세금, 중개비, 인수 뒤 운영 자금은 뺐다. 이해를 돕기 위해 당사자가 이렇게 합의했다고 가정했다. 실제 거래 통계나 세법에 따른 배분과는 다르다.</p>
          <p className="leading-7">2천만 원어치 시설은 장비 번호와 소유자, 작동 상태를 확인한다. 300만 원어치 재고는 수량과 사용기한을 살핀다. 마지막 1천만 원은 미래에 대한 기대에 붙인 값이다. 과거 매출과 새 임대료를 검토해도 앞으로 들어올 현금이 확정되지는 않는다.</p>
          <p className="leading-7">
            새 점주가 먼저 300만 원을 내고 인수 조건을 확인한 날 나머지 3천만 원을 치르기로 했다고 가정하자. 재고 금액은 그날 실제로 센 수량과 미리 합의한 단가로 다시 계산한다. 업계 표준이나 법정 비율에 따라 지급액을 나눈 것은 아니다.
          </p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          금액마다 확인할 자료가 다르다. 새 점주가 잔금을 내기 전에 갖춰야 할 조건을 더 살펴보자.
        </p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 잔금을 치르기 전에 확인할 세 가지 약속</h2>
        <BalanceConditionsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">새 점주가 물건을 넘겨받아도 아직 확인할 일이 남아 있다. 공간을 쓸 수 있다는 약속과 영업을 계속할 조건까지 갖춰야 대금을 모두 지급할 근거가 생긴다.</p>
        </div>
        <FlowRail
          title="총 3천300만 원을 지급하기까지의 절차(가정)"
          steps={[
            { actor: "처음 합의", movement: "시설과 재고, 남은 약속을 목록에 적고 인수가 무산되면 돈을 어떻게 돌려줄지 정한다. 그 뒤 300만 원을 낸다.", receives: "기존 점주가 새 점주에게서 먼저 받기로 한 300만 원을 받는다." },
            { actor: "인수 조건 확인", movement: "시설 상태와 장소 사용 계약, 영업에 필요한 절차와 책임 분담을 확인한다.", receives: "새 점주가 실제로 무엇을 이어받는지 확인한다." },
            { actor: "인수일 정산", movement: "재고가 약속한 300만 원이면 총액 3천300만 원에서 먼저 낸 300만 원을 빼고 3천만 원을 낸다.", receives: "새 점주는 합의한 대상을, 기존 점주는 남은 대금을 받는다." },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          장비가 기존 점주 소유인지, 단골이 계속 올지는 어떤 자료로 확인할까?
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 장비 소유권과 단골의 재방문 가능성은 다른 자료로 판단한다</h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">매장의 2천만 원어치 시설 중에 빌린 장비가 섞여 있다면 기존 점주는 그 장비를 자기 물건처럼 팔 수 없다. 장비 공급계약과 소유 문서를 맞춰 봐야 같은 물건을 두 번 사는 일을 막을 수 있다.</p>
          <p className="leading-7">
            손님 명단도 물건처럼 통째로 넘길 수는 없다. 개인정보와 온라인 계정에는 별도 법률과 서비스 약관이 적용된다. 물건을 인수해도 같은 매출을 올린다는 보장은 없다. 미래 수익을 예상할 때는 환불과 광고비, 기존 점주의 노동을 대신할 사람에게 줄 임금까지 반영한다.
          </p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">시설에 붙인 가격과 영업을 이어갈 기회에 붙인 가격은 성격이 다르다. 이때 주고받는 권리와 확인 절차를 계약서에서는 어떻게 부를까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 권리금과 실사, 임차권 양도는 어떻게 다를까?</h2>
        <ShortExplainer spec={WORDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국 상가건물 임대차보호법 제10조의3은 영업 시설과 비품, 거래처와 노하우, 자리의 이점 등 유형·무형 가치에 지급하는 대가를 권리금으로 정의한다. 보증금과 차임은 따로 구분한다. 여기서 시설과 재고, 미래에 대한 기대를 나눈 것은 가격을 검토하기 위해서다. 세 항목의 법률·회계·세무 처리가 모두 같다고 볼 수는 없다.</p>
          <p className="leading-7">실제 물건과 채무, 매출 자료를 확인하는 과정을 실사라고 한다. 시설을 직접 돌려 보고 신고 매출을 카드와 배달 정산액에 맞춰 보는 일이 그 예다.</p>
          <p className="leading-7">
            공간을 쓰는 계약상 지위를 넘기는 일을 임차권 양도라고 한다. 가게 시설을 사는 계약과는 별개다. 임대차계약을 새로 맺는 방법도 있어 임대인과 주고받은 문서를 살펴야 한다.
          </p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">권리금에 합의한 뒤 실사를 하고 공간을 쓸 권리까지 확인하는 과정을 인수일까지 따라가 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 인수일에 재고를 다시 세니 잔금이 50만 원 줄었다</h2>
        <SettlementBarsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">3천300만 원에 가게를 넘기겠다는 제안을 받은 새 점주가 2천만 원어치 시설과 300만 원어치 재고 목록을 받았다. 리스와 담보, 소유권 유보가 있는지 살피고 수리 이력을 확인했다. 인수일에 센 재고가 약정한 단가로 250만 원이고 다른 조건은 같다면 총액은 2천만 + 250만 + 1천만 = 3천250만 원이다. 먼저 낸 300만 원을 뺀 잔금은 2천950만 원이다. 사용기한이 지난 물건을 뺄지, 수량 차이를 어떻게 반영할지도 미리 합의해야 한다.</p>
          <GoodwillCheckViz />
          <p className="leading-7">
            영업상 이점에 붙인 1천만 원을 검토하려면 여러 기간의 신고 매출과 카드·배달 정산액, 계좌 입금액을 맞춰 본다. 임대료는 새 계약의 금액으로 바꾸고 점주와 가족의 노동을 대신할 임금을 뺀다. 양도 직전 할인행사로 일시적으로 늘어난 매출과 미사용 선불권도 따로 표시한다.
          </p>
          <p className="leading-7">거래에 따라 임대인의 동의나 새 임대차, 필요한 영업 지위승계와 신고, 가맹본부와 장비 소유자의 승인 등을 계약 조건으로 정한다. 어떤 자료로 완료를 판단할지, 정한 기한까지 조건을 갖추지 못하면 누가 언제 300만 원을 돌려줄지도 정한다. 실제로 영업을 넘기는 일과 신고 수리, 잔금 지급은 업종에 맞춰 순서를 정한다. 계약서 한 문장으로 필요한 절차를 대신하거나 이미 약속한 지급을 임의로 미룰 수는 없다.</p>
          <FoodLawWindowViz />
          <p className="leading-7">예를 들어 한국 음식점의 영업자 지위를 승계하면 식품위생법 제39조 제3항에 따라 승계한 날부터 1개월 이내에 신고해야 한다. 같은 법 제78조에 따르면 종전 영업자가 받은 행정 제재처분의 효력은 처분기간이 끝난 날부터 1년간 양수인에게 이어진다. 진행 중인 절차도 양수인에게 계속할 수 있다.</p>
          <p className="leading-7">다만 가게를 넘겨받을 때 그 처분이나 위반 사실을 몰랐다는 점을 양수인이 증명하면 승계되지 않는다. 그래서 인수 전에는 장비 작동 상태와 함께 위반·처분 이력도 확인한다. 이력을 찾지 못했다면 확인한 기록이 몰랐다는 점을 뒷받침할 수 있다. 이력이 나왔다면 이미 알게 됐으니 이 예외에 기대기 어렵다. 이때는 가격과 계약 조건에 반영한다(2026-10-08 시행판, 2026-10-09 확인).</p>
          <CutoverCashViz />
          <p className="leading-7">인수일에는 장비를 시험하고 재고 수량과 열쇠, 전화와 계정에 접근할 권한을 확인한 뒤 서명한다. 카드와 배달 대금은 주문일과 입금일이 다르므로 인수 전 주문의 정산과 환불을 누가 맡을지 정한다. 사업을 실제로 어떻게 넘기느냐에 따라 고용관계와 채무 승계가 문제가 될 수 있다. 계약서에 한 줄 적어 직원 동의와 정산 책임을 임의로 없애서는 안 된다.</p>
        </div>
        <CitationBlock source="한국 식품위생법 제39조·제78조" citeKey={5} href="https://www.law.go.kr/LSW/lsSideInfoP.do?lsiSeq=285339&amp;joNo=0039&amp;joBrNo=00&amp;docCls=jo&amp;urlMode=lsScJoRltInfoR">2026-10-08 시행판(법률 제21525호)의 제39조 제3항에 나온 1개월 이내 신고와 제78조의 처분기간 종료 후 1년 승계, 선의 증명 예외를 2026-10-09 확인했다. 이전 링크(lsiSeq=277149)는 조문 없이 머리말만 보여 교체했다. 음식점 영업이 이전되는지, 어떤 절차가 필요한지는 실제 거래에 맞춰 판단한다.</CitationBlock>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">3천300만 원에 포함된 영업상 이점에 단골 자료도 들어 있다면 손님에게는 무엇을 알려야 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 고객정보를 넘길 때는 고객에게 따로 알린다</h2>
        <CustomerNoticeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">이 사례에서 1천만 원을 매긴 영업상 이점에 단골 관리 자료가 포함된다면 어떤 정보를 무슨 목적으로 넘길지 확인한다. 한국 개인정보 보호법 제27조는 영업양도 때 정보주체에게 알려야 할 사항을 정한다.</p>
        </div>
        <SourceApplication source="한국 개인정보 보호법 제27조 제1항" excerpt="해당 정보주체에게 알려야 한다" application="같은 양도계약에서도 시설·재고 목록과 고객정보 이전 여부는 따로 적는다. 기존 점주는 법이 정한 방법으로 이전 사실과 받는 사람의 이름·주소·전화번호 등 연락처, 이전을 원하지 않을 때의 조치 방법과 절차를 미리 알려야 한다." />
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          <p className="leading-7">제27조 제2항에 따르면 새 점주도 정보를 받으면 지체 없이 알려야 한다. 기존 점주가 제1항에 따라 이미 알린 경우는 예외다. 제3항에 따라 정보를 이용하거나 제공할 때는 이전 당시 본래 목적을 지켜야 한다. 고객 관계에 값을 매겼어도 다른 사업의 광고에 명단을 마음대로 쓸 수 없다.</p>
        </div>
        <CitationBlock source="한국 개인정보 보호법 제27조 제1항" citeKey={1} href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029335679">2026-09-11 시행한 조문에서 이전 전에 알릴 사항을 2026-10-04 확인했다.</CitationBlock>
        <CitationBlock source="한국 개인정보 보호법 제27조 제2항" citeKey={6} href="https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1029331507">양수자가 알릴 의무와 양도자가 이미 알린 경우의 예외를 확인했다.</CitationBlock>
        <CitationBlock source="한국 개인정보 보호법 제27조 제3항" citeKey={7} href="https://law.go.kr/LSW/lsLawLinkInfo.do?chrClsCd=010202&amp;lsJoLnkSeq=1006185845">이전 당시의 본래 목적과 양수자가 갖는 개인정보처리자 지위를 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">고객정보를 넘길 때 따로 절차를 밟듯 장소를 쓸 권리도 별도 절차를 확인한다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 한국의 권리금 회수 기회 보호와 호주 NSW의 임차권 양도</h2>
        <LeaseThreeChecksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국 상가건물 임대차보호법 제10조의4는 계약 종료 6개월 전부터 종료 때까지 일정한 방해행위를 금지한다. 차임 연체 등의 예외와 새 임차인의 지급 능력 등에 따른 정당한 거절 사유도 정한다. 시설과 미래에 대한 기대에 값을 합의했는지, 법의 보호를 받는지, 새 임대차가 성립했는지는 따로 확인해야 한다.</p>
          <p className="leading-7">
            호주 NSW의 소매 임대차 양도 안내에 따르면 임대인에게 서면으로 동의를 요청하고 기존 임대 조건과 양도인의 공개 문서를 새 임차인과 임대인에게 제공한다. 양도 뒤 기존 점주의 책임을 끝내려면 해당 법의 절차를 갖춰야 한다. 열쇠를 건네고 돈을 받았어도 책임이 남을 수 있다. 이 절차를 한국 계약에 그대로 적용할 수는 없다.
          </p>
          <p className="leading-7">미국과 영국 등 다른 나라에서는 계약의 양도(assignment) 조항과 영업 허가를 이전하는 방식부터 확인한다. 세금을 계산할 때 영업양도와 개별 자산 매매를 어떻게 다루는지도 별도로 검토한다.</p>
        </div>
        <SourceApplication source="한국 상가건물 임대차보호법 제10조의4 제1항" excerpt="권리금을 지급받는 것을 방해하여서는 아니 된다" application="시설 2천만 원, 재고 300만 원, 영업상 이점 1천만 원에 합의했다고 하자. 이 조항은 임대인의 특정 방해행위와 그 기간, 예외를 다룬다. 양도대금 합의만으로 새 임대차가 성립하지 않으므로 잔금을 내기 전에 장소 사용 조건을 확인한다." />
        <CitationBlock source="한국 상가건물 임대차보호법 제10조의3·제10조의4" citeKey={2} href="https://www.law.go.kr/LSW/lsInfoP.do?ancNo=21083&ancYd=20251111&efYd=20260512&lsiSeq=279651">2026-05-12 시행한 조문에서 권리금의 정의와 보호 기간, 방해행위와 예외를 읽었다. 가격에 합의해도 새 임대차가 바로 성립하지는 않는다.</CitationBlock>
        <CitationBlock source="NSW Small Business Commissioner: Transferring your lease" citeKey={4} href="https://www.smallbusiness.nsw.gov.au/help/common-questions/transferring-your-lease">호주 NSW의 소매 임대차(retail lease) 양도 동의와 공개 절차를 다룬 안내다. 2026-10-09 다시 확인할 때는 페이지가 응답하지 않았고 보관 사본도 없어 원문과 다시 대조하지 못했다. 앞의 설명은 2026-10-04 읽은 내용에 근거했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          공간을 계속 쓸 수 있게 돼도 새 임대료가 오르면 단골에게서 기대한 수익은 어떻게 달라질까?
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 매출이 같아도 들인 돈을 회수하는 데 두 배 걸릴 수 있다</h2>
        <PaybackMonthsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">기존 점주의 노동시간과 할인행사, 배달 앱 리뷰와 상권 변화를 놓치면 과거 매출을 보고 새 점주의 매출을 잘못 짚을 수 있다. 매출이 같아도 새 임대료가 오르면 새 점주의 이익은 줄어든다.</p>
          <p className="leading-7">재료비와 직원 임금, 점주의 노동을 대신할 임금, 월세 등 운영 비용을 빼고 매달 100만 원이 남을 것으로 예상했다고 하자(가정). 새 월세만 50만 원 오르면 남는 돈은 50만 원이다. 미래 수익을 기대해 낸 1천만 원만 놓고 봐도 단순 회수기간은 10개월에서 20개월로 늘어난다.</p>
          <p className="leading-7">매달 같은 금액이 남는다고 가정했다. 세금과 이자, 시설값 회수와 돈의 시간가치는 뺐다. 전체 3천300만 원의 투자 가치를 평가하거나 적정 권리금을 구한 것은 아니다.</p>
          <p className="leading-7">가게를 넘길 수 없거나 제안받은 값이 너무 낮으면 폐업과 원상복구에 드는 비용과 비교한다. 기존 점주에게는 가장 비싼 값보다 잔금을 확실히 받고 임대차를 끝낼 때 책임에서 벗어나는 일이 더 중요할 수 있다.</p>
          <DepositTriangleViz />
          <p className="leading-7">양도가 성립해도 기존 점주의 임대차 책임이 끝났는지, 임대인에게서 보증금을 누가 돌려받는지, 새 점주는 언제 보증금을 내는지 세 사람의 계약서에서 대조한다. 명의만 바꾸고 채무 정산을 놓치지 않도록 기존 점주의 마지막 거래일과 인수 뒤 첫 거래일을 정해 매출과 비용을 나눠 적는다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 인수일을 기준으로 서로 다른 권리를 정리하고 그 뒤에 남는 책임까지 확인해야 양도가 끝난다.</p>

        <ReviewPrompts questions={["합의한 단가로 센 인수일 재고가 250만 원이면 총액은 얼마이고 먼저 낸 300만 원을 뺀 잔금은 얼마일까? (7절 참고)", "단골 명단을 넘기면 기존 점주와 새 점주에게 각각 어떤 통지 의무와 이용 제한이 따를까? (8절 참고)", "매달 100만 원이 남을 것으로 봤는데 새 월세가 50만 원 더 나간다면 미래 수익을 기대해 낸 1천만 원의 단순 회수기간은 어떻게 바뀔까? (10절 참고)"]} />
      </section>
    </div>
  );
}
