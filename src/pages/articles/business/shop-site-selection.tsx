import { CitationBlock } from "@/components/ui/citation";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SITE_TEST, SITE_SALES, SITE_PATH, OBSERVE, SITE_TERMS, SITE_TARGET, SITE_SOURCE, SITE_RISK } from "./shop-site-selection/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ShopSiteSelectionViz from "./ShopSiteSelectionViz";
import UseClassViz from "./shop-site-selection/viz/UseClassViz";

/** 공식 자료 확인: 2026-11-01. 금액 사례는 본문에 표시한 가정이다. */
export default function ShopSiteSelectionArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 사람이 많이 지나는 길이면 가게가 잘될까?</h2>
        <ShopSiteSelectionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">가게 앞 거리가 북적인다고 손님도 많은 것은 아니다. 지나가는 사람이 이 가게의 물건을 찾을까? 문을 발견하고 들어올 수 있을까? 그 건물에서 원하는 업종으로 영업할 수 있는지도 살펴야 한다.</p>
          <p className="leading-7">후보지마다 얼마나 꾸준히 팔 수 있고 그 돈으로 공간 비용을 낼 수 있는지 따져 보자. 계약이나 공사에 돈을 쓰기 전에 영업이 어려운 조건도 찾아본다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">그림에서 하루 20건을 팔아도 월 고정비를 다 내지 못했다. 길을 지나는 사람 중 몇 명이 실제로 주문했을까? 손익과 영업 허용 조건은 왜 따로 확인해야 할까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 손님이 들어오는 길과 건물에서 허용하는 일을 따로 본다</h2>
        <ShortExplainer spec={SITE_TEST} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">사람이 가게 앞을 지나고 문 안으로 들어와 물건을 사기까지 세 단계로 나눠 보자. 앞 단계에 사람이 많아도 다음 단계에서 빠지면 주문은 적다. 한편 주문이 충분해도 그 건물에서 해당 업종으로 영업할 수 있는지는 따로 확인해야 한다. 이 확인은 실제 계약을 맺고 공사비를 내기 전에 한다.</p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">가게 앞을 지나는 천 명을 출발점으로 잡아 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 하루 1천 명이 지나가도 구매는 20건이다</h2>
        <ShortExplainer spec={SITE_SALES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">앞 글의 카페와 다른 점포를 생각해 보자. 하루 통행 1천 명 중 5%가 들어오고 그중 40%가 8천 원어치를 산다. 한 건이 늘 때마다 비용은 2천 원 더 든다. 한 달 고정비는 800만 원이고 30일 문을 연다. 모두 계획을 검토하기 위해 정한 수치다(가정). 실제로 관측한 통계와 구분한다.</p>
          <p className="leading-7">통행과 입장은 같은 영업시간에 세고 구매자 한 명이 한 건을 결제한다고 하자. 30일 동안 같은 비율과 판매가, 건당 비용을 유지하며 주문을 모두 처리할 수 있다고 가정한다. 가격과 비용은 모두 부가세를 뺀 금액이다. 세금을 내는 시점과 보증금, 초기 공사비는 계산에서 제외한다.</p>
          <p className="leading-7">1천 명 가운데 50명이 들어와 20건을 구매한다. 하루 매출은 16만 원이고 고정비에 보탤 수 있는 돈은 12만 원이다. 한 달 동안 모으면 360만 원이므로 고정비 800만 원을 채우려면 440만 원이 모자란다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">하루 구매가 20건이라고 할 때 어느 단계에서 사람이 얼마나 빠졌을까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 길에서 출입문까지, 출입문에서 계산대까지</h2>
        <ShortExplainer spec={SITE_PATH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">길을 지나던 사람이 모두 들어오지는 않고, 들어온 사람도 전부 사지는 않는다. 두 단계에서 사람이 얼마나 줄어드는지 현장에서 확인하지 않으면 지도에 나온 통행 수를 곧바로 매출로 착각하기 쉽다.</p>
        </div>
        <div className="not-prose mt-6 grid grid-cols-3 gap-px bg-border p-px text-center">
          {[
            ["통행", "1,000명", "관찰"],
            ["입장", "50명", "× 5%"],
            ["구매", "20건", "× 40%"],
          ].map(([label, value, note]) => (
            <div key={label} className="min-w-0 bg-background p-3 sm:p-4">
              <p className="break-keep text-[10px] font-bold text-muted-foreground sm:text-xs">{label}</p>
              <p className="mt-1 font-mono text-sm font-black text-primary sm:text-lg">{value}</p>
              <p className="mt-1 break-keep text-[9px] font-bold sm:text-[11px]">{note}</p>
            </div>
          ))}
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">통행이 많아도 주문이 적은 경우와 주문은 충분해도 영업이 어려운 경우를 나눠 보자.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 손님 수를 세는 일과 건물을 확인하는 일이 다른 이유</h2>
        <ShortExplainer spec={OBSERVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">평일 점심에 북적이는 길도 저녁에는 한산할 수 있다. 같은 천 명이라도 카페를 찾는 사람과 버스를 갈아타는 사람은 구매할 이유가 다르다. 실제로 문을 열 요일과 시간대에 여러 번 인원을 세는 이유다.</p>
          <p className="leading-7">지도에 같은 반경을 그려도 횡단보도와 출입구 위치, 걷는 방향, 경쟁점과 배달 접근 여건은 점포마다 다르다. 같은 시간 길이로 관찰하고 한 사람이 반복해 지날 때는 어떻게 셌는지도 기록한다. 개업 전이라면 주변 점포나 허용된 시험 운영에서 얻은 비율을 참고값으로 표시한다. 새 점포에서 직접 관찰한 입장률 5%와 구매율 40%로 적을 수는 없다.</p>
          <p className="leading-7">
            구매할 사람이 많아도 조리 냄새를 내보낼 길이 없으면 음식점으로 쓰기 어렵다. 손님 수를 조사한 기록과 건물을 확인한 기록을 따로 남기면 손님이 늘어도 해결하기 어려운 제약을 놓쳐 돈을 잃을 위험을 줄일 수 있다.
          </p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">길에서 센 사람 수와 실제 주문을 구분할 때 어떤 단위가 필요할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 유동인구와 전환율로 주문 수를 구하고 객단가를 곱한다</h2>
        <ShortExplainer spec={SITE_TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            일정 시간에 지나는 사람 수를 유동인구라고 한다. 이 사례에서는 하루 1천 명이다. 지역 전체를 대상으로 한 보고서와 점포 바로 앞에서 센 인원은 측정 범위가 다르다.
          </p>
          <p className="leading-7">다음 행동으로 이어지는 비율을 전환율이라고 한다. 통행인 가운데 5%가 들어오고 입장한 사람 가운데 40%가 산다. 따라서 통행 전체에서 구매로 이어지는 비율은 2%다.</p>
          <p className="leading-7">
            실제 구매 한 건의 평균 금액이 객단가다. 여기서는 8천 원이다. 결제한 사람 수와 영수증 수가 다르면 어느 쪽을 한 건으로 셌는지 먼저 맞춘다.
          </p>
          <p className="leading-7">8천 원에서 주문 한 건 때문에 더 든 비용 2천 원을 빼면 공헌이익 6천 원이 남는다. 아직 고정비를 내기 전이므로 순이익과 다르다. 결제 대금이 나중에 들어오거나 재료비를 먼저 내면 통장 잔액도 이 계산과 달라진다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 후보지의 유동인구와 전환율, 객단가를 한 달치로 바꿔 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 하루 20건을 팔 수 있는 자리에서 필요한 주문은 몇 건일까?</h2>
        <ShortExplainer spec={SITE_TARGET} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">통행을 관찰한 기록과 전환율, 비용을 나눠 적는다. 1천 명을 출발점으로 두고 평일 점심과 저녁, 주말을 같은 방식으로 관찰한다. 50명 입장과 20건 구매를 가정한 근거가 무엇인지도 적는다. 건당 6천 원이 남으면 월 600건으로 고정비에 360만 원을 보탤 수 있다.</p>
          <p className="leading-7">고정비 800만 원을 채우려면 8,000,000 ÷ 6,000 = 1,333.33건이므로 월 최소 1,334건을 팔아야 한다. 30일로 나누면 하루 평균은 1,333.33 ÷ 30 ≈ 44.44건이다. 정수로 올린 월 1,334건을 기준으로 삼으면 1,334 ÷ 30 ≈ 44.47건이다. 매일 같은 정수로 목표를 잡으면 45건이다. 예상 20건과의 간격이 크다면 할인이나 낙관에 기대기 전에 임대료와 업종, 자리를 다시 살펴야 한다.</p>
          <p className="leading-7">통행만 두 배로 늘어도 다른 조건이 그대로면 하루 구매는 40건이다. 월 1,200건을 팔아 720만 원을 모아도 80만 원이 모자란다. 할인으로 주문을 늘릴 계획이라면 바뀐 판매가에서 건당 비용을 빼고 다시 계산한다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">원래 예상대로라면 한 달에 440만 원이 부족하다. 이 예상의 근거를 점검하려면 무엇을 더 관찰해야 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 호주 정부의 입지 질문을 관찰표에 옮긴다</h2>
        <ShortExplainer spec={SITE_SOURCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            호주 정부 안내는 많은 사람이 지나는 길목이 해당 업종에 중요한지 묻는다. 하루 1천 명이 지나는 점포에 이 질문을 적용하면 그 사람들이 여기서 물건을 살 이유가 있는지 조사하게 된다.
          </p>
        </div>
        <SourceApplication source="Australian Government · Choose your business location, Location" excerpt="Is high foot traffic (the number of people who visit the area) important?" application="1천 명 통행과 50명 입장, 구매 20건을 따로 확인할 가정으로 적는다. 보고서의 천 명만으로 입장률 5%와 구매율 40%를 입증할 수 없다. 같은 시간의 현장 관찰과 영업 요건을 갖춘 시험 운영으로 확인한다. 다른 자리의 결과를 새 점포에서 직접 잰 값으로 적지 않는다." />
        <CitationBlock source="Australian Government · Choose your business location, Location" citeKey={1} href="https://business.gov.au/planning/new-businesses/choose-your-business-location">2026-11-01에 확인했다. 공식 안내는 통행량과 함께 비용과 시설, 용도지역과 허가, 더 작은 공간에서 시험하는 방법도 검토하라고 설명한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">통행과 구매를 연결할 자료를 정했다. 이제 그 건물에서 영업할 수 있는지 업종별 기준과 대조해 보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 건물 용도와 설비는 계획한 업종에 맞을까?</h2>
        <UseClassViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            호주 정부의 창업 안내는 비용과 고객 접근성, 시설과 지방정부가 허용하는 사항을 함께 확인한다. 한국 음식점 사례에서도 계약 전에 건축물 용도와 식품위생 시설기준, 지역별 요건을 나눠 살핀다. 임대인이 허용해도 관청에 신고하는 절차가 자동으로 끝나지는 않는다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">법제처 생활법령 「음식점 영업이 가능한 입지」(2026-11-01 확인)는 휴게음식점과 제과점을 살필 때 같은 건물에서 그 용도로 쓰는 바닥면적을 합한다. 합계가 300㎡ 미만이면 제1종, 300㎡ 이상이면 제2종 근린생활시설에 해당한다. 일반음식점은 제2종 근린생활시설에 해당한다(「건축법 시행령」 별표 1).</p>
          <p className="leading-7">후보 점포가 건축물대장에 제1종 근린생활시설로 올라 있고 바닥면적이 120㎡(가정)라고 하자. 같은 건물에서 이미 휴게음식점과 제과점으로 쓰는 면적을 합해도 300㎡ 미만이라면 커피와 빵을 파는 휴게음식점은 이 용도에 맞는다. 술과 식사를 파는 일반음식점은 그대로 들어갈 수 없다. 용도가 맞지 않을 때는 「건축법」 제19조에 따른 용도변경 허가나 신고 등 필요한 절차와 기간, 비용도 계약 전에 살핀다.</p>
          <p className="leading-7">소상공인365의 공식 서비스 개시 자료에는 입지평가와 배달정보 분석, 매출과 유동인구 등이 제공 항목으로 나온다. 이 자료로 후보지를 좁힌 뒤에도 여기서 가정한 입장률 5%와 구매율 40%는 현장에서 따로 확인해야 한다.</p>
          <p className="leading-7">지도 수치가 이 점포를 찾는 이유나 구매 전환을 직접 잰 것은 아니다. 건축물 용도와 임대차에서 허용한 업종, 간판과 배기, 전기 증설 가능성을 확인한 뒤에 보증금과 공사비를 약속한다.</p>
        </div>
        <SourceApplication source="한국 식품위생법 시행규칙 제36조" excerpt="업종별 시설기준은 별표 14과 같다" application="하루 20건을 예상한 후보지가 음식점이라면 건축물 용도가 맞아도 확인할 항목이 남는다. 별표 14에서 해당 업종의 시설요건을 찾아 도면과 대조한다. 관할 위생부서에 배기와 급배수, 구획 등을 확인한 뒤 계약 조건을 정한다." />
        <CitationBlock source="법제처 · 음식점 영업이 가능한 입지" citeKey={2} href="https://www.easylaw.go.kr/CSP/CnpClsMain.laf?ccfNo=2&cciNo=1&cnpClsNo=1&csmSeq=839">2026-11-01에 확인했다. 공식 생활법령 안내는 용도지역과 건축물 용도를 따로 살피고 용도가 맞지 않으면 용도변경 절차를 검토하도록 설명한다. 개별 점포에서 허가가 날지 판단한 자료는 아니다.</CitationBlock>
        <CitationBlock source="한국 식품위생법 시행규칙 제36조·별표 14" citeKey={3} href="https://law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0036&lsiSeq=289161&urlMode=lsScJoRltInfoR">2026-11-01에 확인했다. 제36조는 업종별 시설기준을 별표 14로 연결한다. 별표의 식품접객업 기준은 영업장 분리와 구획, 환기, 조리와 세척, 급수 등의 조건을 정한다.</CitationBlock>
        <CitationBlock source="중소벤처기업부 · 소상공인365 정식 서비스 개시" citeKey={4} href="https://www.mss.go.kr/site/chungbuk/ex/bbs/View.do?bcIdx=1055594&cbIdx=180">2026-11-01에 확인했다. 2025-01-02 공식 보도자료에는 입지평가와 배달정보 분석, 매출액과 고객 관심도, 시간대별 인기 메뉴와 유동인구 등 제공 항목이 나온다. 특정 점포의 전환율이나 매출 예측 정확도를 검증한 자료는 아니다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">매출과 영업 조건을 확인한 뒤에도 관찰했던 통행과 구매 비율은 달라질 수 있다.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 하루 구매가 20건에서 10건으로 줄어든다면</h2>
        <ShortExplainer spec={SITE_RISK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">주변에서 공사를 하거나 손님을 끌던 큰 점포가 문을 닫을 수 있다. 교통 동선이 바뀌거나 경쟁점이 들어와도 통행과 전환율이 달라진다. 마음에 드는 곳일수록 장사가 가장 안되는 달을 가정해 월세를 낼 현금과 계약을 끝낼 비용을 따로 계산해 본다.</p>
          <p className="leading-7">같은 가격과 건당 비용에서 하루 구매가 20건에서 10건으로 줄면 월 300건을 팔아 180만 원을 고정비에 보탠다. 고정비가 그대로라면 부족액은 620만 원이다. 이 부족액과 실제 입출금 날짜를 맞춰 버틸 현금을 계산한다. 보증금을 돌려받는 시점과 원상복구 비용, 계약 종료 비용은 별도 예산에 반영한다.</p>
          <p className="leading-7">입지 조사에서 확인한 사항은 임대차 특약으로 이어진다. 원하는 업종으로 쓸 수 있는지, 간판과 배기 설비를 설치하고 전기를 늘릴 수 있는지 모르는 상태에서 공사비부터 쓰면 위험하다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">관찰한 주문과 비용, 영업 허용 조건이 함께 맞아야 한다. 언제 각 조건을 다시 확인할지도 정한다. 다음 장에서는 공사하는 동안에도 월세가 나가는 가게를 살펴본다.</p>

        <ReviewPrompts questions={["다른 조건이 같고 통행만 두 배가 되면 월 고정비 800만 원을 모두 채울 수 있을까? (7절 참고)", "예상 주문이 충분해도 계약 전에 음식점의 시설기준을 따로 확인하는 이유는 무엇일까? (9절 참고)", "가격과 건당 비용이 같고 하루 구매가 10건으로 줄면 한 달에 얼마가 부족할까? (10절 참고)"]} />
      </section>
    </div>
  );
}
