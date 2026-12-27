import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PERIOD, SWAP, TERMS, TIMELINE } from "./commercial-lease-and-rent/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ClaimsTriangleViz from "./commercial-lease-and-rent/viz/ClaimsTriangleViz";
import ConvertedDepositThresholdViz from "./commercial-lease-and-rent/viz/ConvertedDepositThresholdViz";
import DividendOrderViz from "./commercial-lease-and-rent/viz/DividendOrderViz";
import ExchangeDirectionViz from "./commercial-lease-and-rent/viz/ExchangeDirectionViz";
import FloorRecordLayersViz from "./commercial-lease-and-rent/viz/FloorRecordLayersViz";
import LeaseCashStaircaseViz from "./commercial-lease-and-rent/viz/LeaseCashStaircaseViz";
import RenewalRentCapViz from "./commercial-lease-and-rent/viz/RenewalRentCapViz";
import RenewalWindowViz from "./commercial-lease-and-rent/viz/RenewalWindowViz";
import TenantProtectionLadderViz from "./commercial-lease-and-rent/viz/TenantProtectionLadderViz";
import VacancyYearCellsViz from "./commercial-lease-and-rent/viz/VacancyYearCellsViz";

/** 공식 자료 확인: 2026-10-04. 금액 사례는 본문에 표시한 가정입니다. */
export default function CommercialLeaseAndRentArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 계약 기간 안에 시설에 쓴 돈을 회수할 수 있을까?</h2>
        <ShortExplainer spec={PERIOD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가게를 오래 쓸수록 시설에 들인 돈을 회수할 기회도 늘어난다. 건물주와 장사하는 사람이 다르면 언제까지 공간을 쓰고 어떤 상태로 돌려줄지부터 정해야 한다.</p>
          <p className="leading-7">계약할 때 맡긴 돈과 매달 내는 돈, 마지막 날 돌려받는 돈을 차례로 비교해 보자. 처음 내는 금액만 비교하면 수선하고 이전하는 데 드는 비용과 가게가 비는 동안의 손실, 맡긴 돈을 돌려줄 부담을 놓치기 쉽다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          시설에 쓴 돈을 언제 회수할지 생각하려면 먼저 계약 기간 내내 어떤 돈이 오가는지 살펴야 한다.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 공간을 넘겨받을 때부터 돌려줄 때까지 오가는 돈</h2>
        <ShortExplainer spec={SWAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">건물주는 점주에게 공간을 내주고 점주는 정해진 기간에 공간을 쓰는 대가를 낸다. 마지막 날에는 공간 상태와 정산할 돈을 확인한다. 그 뒤에도 건물주에게는 새 점주를 찾는 시간이 필요하고 점주에게는 시설을 회수하거나 철거할 일이 남는다.</p>
        </div>

        <FlowRail title="공간을 넘겨받은 뒤 돌려줄 때까지" steps={[{"actor": "어디를 쓰나", "movement": "건물주가 공간을 넘기고 처음 상태를 확인한다.", "receives": "사용할 장소"}, {"actor": "얼마를 내나", "movement": "점주가 약속한 기간만큼 사용료를 낸다.", "receives": "약속한 기간의 사용권"}, {"actor": "어떻게 돌려주나", "movement": "두 사람이 공간 상태를 확인하고 남은 돈을 정산한다.", "receives": "반환과 잔액"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계약 기간이 3년이면 처음과 마지막에 주고받은 돈이 점주에게 얼마의 부담으로 남을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 3천만 원을 맡기고 매달 200만 원씩 3년을 쓴다</h2>
        <LeaseCashStaircaseViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">점주가 계약을 시작할 때 3천만 원을 맡기고 3년 동안 매달 200만 원을 낸다고 하자. 월별 금액은 같고 무상으로 쓰는 기간은 없다. 별도 관리비와 세금, 공사비는 계산에서 뺀다. 계약이 끝날 때 공제할 채무가 없고 공간도 약속대로 돌려줘 3천만 원을 전액 돌려받는 경우다. 금액과 조건은 모두 가정이다.</p>
          <p className="leading-7">36개월 동안 공간을 쓰는 대가는 200만 원 × 36 = 7천200만 원이다. 처음 맡긴 3천만 원을 더하면 점주가 낸 현금은 1억200만 원이다. 마지막에 3천만 원을 돌려받으면 순지급액은 7천200만 원이다. 개업에 필요한 자금에는 처음 맡길 3천만 원 외에 첫 달 사용료와 공사비도 들어간다.</p>
          <p className="leading-7">돌려받을 돈도 3년간 다른 곳에 쓸 수 없다. 아예 돌려받지 못할 위험도 있다. 그래서 3천만 원 전액을 사용료로 더해도, 아무 부담이 없다고 봐도 잘못이다. 여기서는 현금이 언제 나가고 돌아오는지 비교한다. 회계상 비용으로 잡는 시점은 따로 계산하지 않는다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">7천200만 원은 사용료로 나갔고 3천만 원은 돌려받았다. 이때 공간과 돈은 각각 누구에게서 누구에게로 움직일까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 마지막 날에는 공간도 맡긴 돈도 방향이 바뀐다</h2>
        <ExchangeDirectionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">계약을 시작할 때 돈과 공간을 주고받는다. 마지막에는 점포를 돌려주는 일과 맡긴 돈을 정산하는 일이 맞물린다. 매달 낸 돈만 적으면 반환과 복구 책임이 빠진다.</p>
        </div>
        <FlowRail
          title="(가정) 같은 3년 계약의 시작, 매달, 마지막 날"
          steps={[
            { actor: "시작할 때", movement: "점주가 건물주에게 3천만 원을 맡긴다.", receives: "점주는 약속한 상태의 공간을 넘겨받는다." },
            { actor: "매달", movement: "점주가 건물주에게 200만 원씩 36번, 총 7천200만 원을 낸다.", receives: "점주는 36개월 동안 공간을 쓴다." },
            { actor: "마지막 날", movement: "점주가 약속대로 공간을 돌려주면 건물주는 3천만 원을 공제 없이 돌려준다.", receives: "건물주는 공간을, 점주는 맡긴 돈을 돌려받는다." },
          ]}
        />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">마지막에 공간을 돌려주려면 처음 어떤 상태로 받았는지 확인할 기록이 필요하다.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 입주할 때 찍은 사진이 마지막 날에 필요한 이유</h2>
        <FloorRecordLayersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">처음부터 있던 바닥 위에 점주가 새 바닥을 깔았다면 어느 상태로 돌려줄지 다툴 수 있다. 계약 전의 사진과 도면을 함께 보면 마지막에 공제할 금액을 판단할 기준이 생긴다.</p>
          <VacancyYearCellsViz />
          <p className="leading-7">3년 안에 시설에 들인 돈을 회수하기 어렵다면 계약 연장이 가능한지, 어떤 조건이 붙는지 살펴야 한다. 건물주도 월 200만 원을 모두 순수익으로 쓸 수 없다. 앞의 3년 계약과 별개로 다음 점주를 찾지 못해 두 달간 가게가 빈 1년을 가정하자. 12개월 내내 받았을 2천400만 원에서 400만 원이 빠지니 받은 돈은 2천만 원이다. 여기서 수선비와 세금, 이자 등도 빼야 한다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계약 기간과 입주 당시 기록은 마지막 정산에 영향을 준다. 계약서에서는 맡긴 돈과 사용료, 시설을 되돌릴 책임을 어떻게 구분할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 보증금과 차임, 원상복구는 어떻게 다를까?</h2>
        <ShortExplainer spec={TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">계약을 마칠 때 남은 채무를 정산하고 돌려받기로 맡긴 돈이 보증금이다. 점주가 3천만 원을 맡겼어도 건물을 산 것은 아니다.</p>
          <p className="leading-7">공간을 쓰는 대가를 차임이라 하고 일상에서는 월세라고 부른다. 월 200만 원이 한 달 사용료다. 관리비와 부가세까지 포함하는지는 따로 확인한다.</p>
          <p className="leading-7">계약이 끝날 때 공간을 약속한 상태로 되돌릴 의무를 원상복구라고 한다. 원래 상태가 무엇인지는 계약과 처음 넘겨받은 상태, 이후의 합의와 적용 법을 함께 살펴 판단한다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보증금과 차임, 원상복구를 구분해 계약 전부터 36개월이 끝날 때까지 따라가 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 입주 전에 확인한 사항을 3년 뒤에 다시 보는 이유</h2>
        <ShortExplainer spec={TIMELINE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">계약 전에는 등기상 소유자와 계약 상대가 일치하는지, 대리인에게 권한이 있는지 확인한다. 담보권과 체납 등 보증금 회수에 영향을 주는 자료도 살펴본다. 주소와 호수, 실제 사용 면적을 맞춰 보고 업종과 공사 범위, 간판을 설치할 범위를 서면으로 남긴다.</p>
          <p className="leading-7">입주일에 보증금 3천만 원을 내고 열쇠와 공간을 넘겨받았는지 확인한다. 이후 36개월 동안은 월세 200만 원과 관리비를 나눠 기록한다. 이 사례와 달리 공사 중 무상 사용을 약속한다면 언제부터인지, 월세만 면제하는지 관리비도 면제하는지 적는다.</p>
          <p className="leading-7">관리비를 따로 기록하려면 항목별로 얼마를 청구했는지 알아야 한다. 어느 달 관리비가 30만 원이라고 하자(가정). 청소와 전기, 승강기 몫이 나뉘어 있지 않으면 점주는 30만 원이 맞는지 판단하기 어렵다. 한국 상가건물 임대차보호법은 2026-05-12 시행한 개정으로 제19조의2를 신설했다. 계약에서 합의한 대로 관리비를 내는 임차인은 임대인에게 관리비 부과 내역을 요청할 수 있고 임대인은 그 요청에 따라야 한다.</p>
          <p className="leading-7">부칙 제2조에 따르면 시행 이후 체결하거나 갱신하는 계약부터 이 조항을 적용한다. 그 전에 맺은 계약은 갱신할 때부터 내역을 요청할 수 있다. 내역에 담을 구체적인 항목은 시행령에서 정한다(2026-10-09 확인).</p>
          <p className="leading-7">누수와 구조체, 설비와 소모품은 각각 누가 수선할지 정한다. 고장을 알린 때와 답을 받은 때, 긴급 수리 비용을 어떤 자료로 확인할지도 남긴다. 달력에 남은 계약 기간과 갱신 통지 날짜를 적고 중도에 이전할 때의 손해와 새 임차인에게 요구할 조건을 확인한다.</p>
          <p className="leading-7">3년이 끝나면 점포를 돌려줄 때의 상태를 입주 사진과 대조한다. 미납액과 합의한 복구액을 항목별로 정산해 공제할 사유가 없으면 3천만 원을 돌려받는다. 36개월이 지났어도 공간을 돌려주고 정산하는 절차가 남아 있다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">그런데 계약 기간 중 건물주가 바뀐다면 어떨까? 한국에서 새 소유자에게 임대차의 효력을 주장하려면 어떤 요건이 필요한지 살펴보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 건물주가 바뀌면 보증금은 어떻게 될까?</h2>
        <TenantProtectionLadderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            계약서를 써도 건물 소유자가 바뀌면 새 소유자에게 임대차를 주장할 수 있는지가 문제가 된다. 한국 상가건물 임대차보호법 제3조 제1항은 건물 인도와 사업자등록 신청 두 가지를 요건으로 둔다.
          </p>
        </div>
        <SourceApplication source="한국 상가건물 임대차보호법 제3조 제1항" excerpt="그 다음 날부터 제3자에 대하여 효력이 생긴다" application="3천만 원을 맡긴 점주는 실제 넘겨받은 공간과 사업자등록 신청서에 적은 사업장이 일치하는지 확인한다. 이 조항으로 생기는 효력과 보증금을 먼저 돌려받을 요건은 별개다. 선순위 권리와 확정일자(임대차계약서에 관할 세무서장에게서 받아 두는 날짜), 법의 적용 범위도 함께 확인한다." />
        <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
          <p className="leading-7">건물을 넘겨받고 사업자등록을 신청하면 그다음 날부터 제3자에게 임대차의 효력을 주장할 수 있다. 이를 대항력이라고 한다. 제3조 제2항에 따르면 건물을 넘겨받은 사람은 임대인의 지위를 승계한다. 계약서에 서명하는 것만으로 이 요건이 모두 갖춰지지는 않는다.</p>
          <DividendOrderViz />
          <p className="leading-7">경매·공매에서 후순위 권리자나 다른 채권자보다 먼저 받을 권리가 우선변제권이다. 제5조에 따라 앞의 요건에 확정일자가 더 필요하고 법의 적용 범위도 확인해야 한다. 제2조는 보증금 규모에 따라 일반 적용 범위를 정하지만 제3조 등 일부 조항은 그 범위를 넘는 임대차에도 적용한다. 대항력이 있어도 제5조가 적용된다는 보장이나 3천만 원을 모두 회수한다는 보장은 없다. 전액을 받을지는 선순위 권리와 실제 배당할 돈에 달려 있다.</p>
          <ConvertedDepositThresholdViz />
          <p className="leading-7">적용 범위를 판단할 때 월세가 있다면 월세에 100을 곱해 보증금에 더한다. 이 합계를 환산보증금이라 부른다(시행령 제2조 제3항의 &ldquo;1분의 100&rdquo;). 이 사례에서는 3천만 원 + 200만 원 × 100 = 2억3천만 원이다.</p>
          <p className="leading-7">2026-07-01 시행한 시행령 제2조의 기준액은 서울특별시 9억 원, 과밀억제권역(서울 제외)과 부산광역시 6억9천만 원, 광역시 등 5억4천만 원, 그 밖의 지역 3억7천만 원이다. 2억3천만 원은 어느 지역에서나 기준 안에 든다(2026-10-09 확인).</p>
          <p className="leading-7">서울에서 보증금 1억 원에 월세 900만 원이라고 하자(가정). 환산보증금은 1억 원 + 900만 원 × 100 = 10억 원으로 서울 기준인 9억 원을 넘는다. 이때도 제2조 제3항에서 열거한 제3조 대항력, 제10조 제1항·제2항·제3항 본문의 갱신요구, 제10조의2부터 제10조의9까지(권리금 회수 기회 보호 포함), 제11조의2와 제19조는 그대로 적용된다. 목록에 없는 제5조 우선변제권과 제11조 증액 제한은 적용되지 않는다.</p>
        </div>
        <CitationBlock source="한국 상가건물 임대차보호법 제3조" citeKey={1} href="https://law.go.kr/LSW/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=1013685403">2026-05-12 시행한 조문을 2026-10-04 확인했다. 건물 인도와 사업자등록 신청, 그다음 날부터 생기는 효력과 양수인의 지위 승계가 근거 조문에 나온다.</CitationBlock>
        <CitationBlock source="한국 상가건물 임대차보호법 제2조·제5조" citeKey={6} href="https://www.law.go.kr/LSW/lsSideInfoP.do?lsiSeq=279651&amp;joNo=0005&amp;joBrNo=00&amp;docCls=jo&amp;urlMode=lsScJoRltInfoR">제2조의 일반 적용 범위와 예외, 제5조 제2항의 대항 요건과 확정일자, 우선변제 조문을 대조했다. 개별 점포의 적용 여부나 배당액은 판정하지 않았다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          임대차를 주장할 요건과 돈을 돌려받는 순위가 다르듯 계약을 갱신하는 요건도 따로 있다. 나라별로 어떻게 다른지 비교해 보자.
        </p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 갱신과 양도 조건은 나라마다 어떻게 다를까?</h2>
        <RenewalWindowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">한국에서는 임차인이 갱신을 요구한 시점과 거절 사유를 함께 본다. 제10조는 계약 종료 6개월 전부터 1개월 전까지 갱신을 요구할 수 있도록 했다. 처음 계약 기간을 포함해 총 10년이 한도이고 차임 연체 등 예외도 있다. 모든 계약을 자동으로 10년 보장하지는 않는다. 제10조의4는 일정한 요건에서 권리금을 회수할 기회를 보호한다. 기존 점주가 새 점주에게 받을 금액까지 건물주가 보장하는 제도는 아니다.</p>
          <RenewalRentCapViz />
          <p className="leading-7">갱신할 때 월세를 올릴 수 있는 폭에도 제한이 있다. 제10조 제3항에 따르면 갱신한 계약의 차임과 보증금은 제11조의 범위에서 늘리거나 줄일 수 있다. 시행령 제4조는 증액 청구가 청구 당시 차임이나 보증금의 100분의 5를 넘지 못하도록 정한다.</p>
          <p className="leading-7">월세 200만 원은 210만 원까지, 보증금 3천만 원은 3천150만 원까지가 한 번에 청구할 수 있는 상한이다. 앞의 서울 10억 원 사례처럼 환산보증금이 기준을 넘으면 갱신요구권이 있어도 이 5% 상한은 적용되지 않는다. 이때 증액 폭은 계약과 협의로 정한다(2026-10-09 확인한 현행 법·시행령 기준).</p>
          <p className="leading-7">영국 잉글랜드·웨일스에서는 1954년 법의 사업 임차 갱신권이 적용되는지, 계약 전에 정해진 절차로 갱신권을 배제했는지 확인한다. 한국의 10년 기준을 옮겨 쓸 수 없다. 2026-10-04 확인한 Law Commission 페이지에는 같은 해 9월 16일 끝난 2차 의견 수렴의 답변을 분석 중이라고 나온다. 그 페이지의 개정 제안은 현재 시행 중인 규칙과 구별해서 읽어야 한다.</p>
          <p className="leading-7">호주 NSW의 소매 임대차 안내는 계약이 끝날 때 공간을 계약에서 정한 상태로 되돌린다고 설명한다. 처음 상태를 기록한 자료와 계약 조항을 대조하고 실제 공사 대신 돈으로 정산하기로 합의했는지도 살핀다. NSW 안내로 한국 점포의 복구 범위를 확정할 수는 없다.</p>
          <p className="leading-7">미국은 주와 도시, 계약별 차이가 커서 한국의 갱신 기간을 그대로 적용할 수 없다. 어느 나라든 임차권의 보호 대상과 강행규정, 갱신의 예외, 건물주 동의와 보증금 보관 규칙부터 확인한다.</p>
        </div>
        <SourceApplication source="NSW Small Business Commissioner · Make good" excerpt="restore the premises to the state agreed in the lease" application="같은 3년 계약의 마지막 날에 입주 사진과 도면을 약속한 반환 상태와 대조하는 데 이 안내를 참고한다. 복구비를 보증금 3천만 원에서 임의로 빼서는 안 된다. 해당 관할의 법과 계약, 실제 공사 내역과 합의에 따라 정산해야 한다." />
        <CitationBlock source="NSW · What to do at the end of the lease" citeKey={2} href="https://www.smallbusiness.nsw.gov.au/help/common-questions/what-to-do-at-the-end-of-the-lease">2026-10-04 NSW 소매 임대차 안내의 Make good 항목에서 계약에 정한 상태와 최초 기록, 금전 정산 합의를 읽었다. 2026-10-09 다시 확인할 때는 페이지가 응답하지 않아 검색 색인의 문장으로만 인용문을 대조했다.</CitationBlock>
        <CitationBlock source="대한민국 상가건물 임대차보호법 제10조·제10조의4" citeKey={3} href="https://www.law.go.kr/LSW/lsInfoP.do?ancNo=21083&ancYd=20251111&efYd=20260512&lsiSeq=279651">2026-05-12 시행한 법령의 조문별 원문을 2026-10-04 확인했다. 갱신 요구 기간과 총 10년 한도, 예외와 권리금 회수 기회 보호를 구분한다.</CitationBlock>
        <CitationBlock source="UK Law Commission · Business tenancies" citeKey={4} href="https://lawcom.gov.uk/project/business-tenancies-the-right-to-renew/">1954년 법의 배경과 2026년 2차 의견 수렴 뒤의 상황을 확인했다. 개정 제안이 곧 시행법이라는 근거로 쓸 수는 없다.</CitationBlock>
        <CitationBlock source="GOV.UK · Renewing and ending business leases" citeKey={5} href="https://www.gov.uk/government/publications/renewing-and-ending-business-leases-a-guide-for-tenants-and-landlords">2026-07-30 갱신한 웹 안내에서 잉글랜드·웨일스에 적용하는 범위와 계약 전 갱신권 배제 절차를 읽었다. 첨부 PDF 전체를 읽지는 않았다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          시설을 산 사람은 그 공간도 계속 쓸 수 있을까? 기존 점주와 새 점주, 건물주 사이에 어떤 약속이 남는지 살펴보자.
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 권리금과 보증금, 시설값은 누구에게 청구할까?</h2>
        <ClaimsTriangleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">장사가 잘되는 가게에서 새 점주가 기존 점주에게 돈을 줘도 임대인에게 낸 보증금과는 별개다. 시설을 샀어도 임대인이 새 임대차를 거절할 수 있는 조건과 법적 제한을 따로 확인해야 한다.</p>
          <p className="leading-7">원상복구 조항이 있다고 해서 벽을 무조건 전부 헐어야 하는 것도 아니다. 처음 넘겨받은 상태와 이후 합의, 실제 철거 의사, 적용 법과 관련 판례를 대조해야 한다. 새 점주에게 시설을 팔아도 기존 점주의 임대차 채무나 복구 의무가 모두 사라지지는 않는다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">계약할 때의 공간 상태와 끝날 때의 의무를 함께 적어 두면 같은 공간을 두고도 누가 누구에게 무엇을 청구할지 구분하기 쉽다.</p>

        <ReviewPrompts questions={["처음부터 계약이 끝날 때까지 낸 현금은 얼마이고 3천만 원을 전액 돌려받으면 순지급액은 얼마일까? (3절 참고)", "한국에서 건물을 넘겨받고 사업자등록을 신청한 사실만으로 보증금 3천만 원의 우선변제와 전액 회수까지 확정할 수 있을까? (8절 참고)", "잉글랜드·웨일스 점포에 한국의 10년 기준을 적용하거나 Law Commission의 개정 제안을 시행법으로 읽으면 왜 잘못일까? (9절 참고)"]} />
      </section>
    </div>
  );
}
