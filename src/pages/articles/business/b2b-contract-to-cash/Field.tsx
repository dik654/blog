import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LAWS, MONTH } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_TABLE = `# 받을 돈 표 (예시 출력) — 12월 15일 기준
거래            공급가액     검수일    청구 발급   입금 예정    상태
구축 1억 원      1억 원      11/20    12/08     12/31     정상
구독 1월분       100만 원     -        -         -         선수금에서 매달 매출로
리셀러 A        960만 원     12/01    12/05     1/31      정상
일본 고객        1,000만 엔   11/25    해당없음    12/20     원천징수영수증 요청함
→ 12월 말 입금 예정 1억 1,000만 원 + 900만 엔`;

const FAULT_TABLE = `# 같은 표, 구축 건 검수가 밀린 뒤 (예시 출력)
거래            공급가액     검수일    청구 발급   입금 예정    상태
구축 1억 원      1억 원      12/05    미발급      1/31      한 달 밀림
리셀러 A        960만 원     12/01    12/05     1/31      리셀러 신용 확인 안 함
일본 고객        1,000만 엔   11/25    해당없음    12/20     영수증 미수령
→ 12월 말 입금 예정 900만 엔. 12월 급여일 현금 부족 경고`;

/** 본문 대응: 5(source) → 6(operations). 원문은 조항 위치와 확인일로 적고, 적용은 3절의 회사(1억 원, 11월 10일 완료)에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 법에서 정한 기한과 계약으로 정할 수 있는 조건</h2>
        <ShortExplainer spec={LAWS} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            기한과 이율, 가산세는 법령에서 정한다. 책임 한도와 대금 지급 규정은 계약과 고객사 내부 규정에서 정한다. 무엇을 협상할 수 있는지는 근거에 따라 달라진다. 다음은 2026년 12월 12일에 확인한 한국 기준이다.
          </p>
        </div>

        <div id="source-subcontract" className="scroll-mt-20">
          <CitationBlock source="하도급거래 공정화에 관한 법률 제9조·제10조·제13조 (시행 2026.10.2., 법률 제21857호)" citeKey={1} href="https://www.law.go.kr/법령/하도급거래공정화에관한법률">
            수령일부터 10일 안에 검사 결과를 서면으로 알리고 통지하지 않으면 합격으로 보는 근거다. 검사 기준을 불분명하게 정해 부당하게 불합격시키는 일을 금지한다. 수령일부터 60일 안에 정하는 지급기일, 발주자에게 받은 날부터 15일 안에 지급할 의무와 어음 할인료, 대체결제 수수료 부담도 여기서 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              지급기일을 정하지 않았다면 수령일이 지급기일이다. 60일을 넘겨 정했다면 60일째를 지급기일로 본다(제13조 제2항). 계약서에 “90일 지급”이라고 적어도 하도급에 해당하면 60일로 당겨진다.
            </p>
            <p className="leading-7">
              원사업자가 발주자에게 준공금이나 기성금을 받으면 받은 날부터 15일 안에 해당 부분을 수급사업자에게 지급해야 한다(제13조 제3항). 발주자가 돈을 줬는데 중간에 묶이는 일을 막으려는 조항이다.
            </p>
          </div>
        </div>

        <div id="source-interest" className="mt-8 scroll-mt-20">
          <CitationBlock source="선급금 등 지연지급 시의 지연이율 고시 (공정거래위원회고시 제2018-21호)" citeKey={2} href="https://www.law.go.kr/행정규칙/선급금등지연지급시의지연이율고시">
            하도급대금을 법정 기한보다 늦게 지급할 때 초과 기간에 붙는 이율을 연 15.5%로 정한 고시다.
          </CitationBlock>
        </div>

        <div id="source-note" className="mt-8 scroll-mt-20">
          <CitationBlock source="전자어음의 발행 및 유통에 관한 법률 제6조·제6조의2 (시행 2020.12.10.)" citeKey={3} href="https://www.law.go.kr/법령/전자어음의발행및유통에관한법률">
            전자어음 만기를 발행일부터 3개월 이내로 제한한다. 외부감사 대상 주식회사 등은 약속어음을 전자어음으로 발행해야 한다. 총 배서 횟수는 20회 이하다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              어음으로 받으면 입금일이 다시 최대 3개월 밀린다. 3절의 12월 31일 지급분을 3개월 만기 전자어음으로 받으면 현금은 이듬해 3월 말에야 들어온다. 그 전에 쓰려면 할인료를 낸다.
            </p>
          </div>
        </div>

        <div id="source-vat" className="mt-8 scroll-mt-20">
          <CitationBlock source="부가가치세법 제21조·제22조·제32조·제34조·제60조 (시행 2026.1.2.)와 같은 법 시행령 제33조·제59조·제68조 (시행 2026.4.1.)" citeKey={4} href="https://www.law.go.kr/법령/부가가치세법">
            수출과 국외 공급의 영세율, 법인의 전자세금계산서 발급 의무와 다음 날 전송, 공급 시기 발급 원칙과 월합계 발급 기한인 다음 달 10일의 근거다. 지연발급 1%·미발급 2%·지연전송 0.3%·미전송 0.5%·가공 4% 가산세와 외화 환산 기준도 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              국내에서 공급하더라도 국내사업장이 없는 외국법인에 소프트웨어 개발이나 시스템 통합, 자료처리, 호스팅 같은 용역을 제공하고 대금을 외국환은행을 통해 받으면 영세율 대상이다(시행령 제33조 제2항). 상대에게 한국 사업장이 있으면 요건이 달라진다.
            </p>
            <p className="leading-7">
              공급 시기 전에 외화를 원화로 바꿨다면 바꾼 금액을 쓴다. 공급 시기 뒤에 받거나 외화로 보유하면 공급 시기의 기준환율이나 재정환율로 환산한다(시행령 제59조). 6절의 100엔당 900원이 여기에 적용한 환율이다.
            </p>
          </div>
        </div>

        <div id="source-corporate-tax" className="mt-8 scroll-mt-20">
          <CitationBlock source="법인세법 제57조 (시행 2026.7.1., 법률 제21217호)" citeKey={5} href="https://www.law.go.kr/법령/법인세법">
            국외원천소득에 대해 외국에서 낸 법인세를 한도 안에서 한국 세액에서 빼 준다. 한도를 넘은 부분은 10년간 이월한다. 그래도 쓰지 못하면 이월기간이 끝난 다음 사업연도에 손금으로 넣는다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              조약에 따라 상대국에서 감면받은 세액에 해당하는 금액도 조약 범위에서 공제 대상으로 본다(제57조 제3항). 국가별 제한세율은 국세청의 조세조약 제한세율 요약표에서 찾을 수 있다. 국세청도 개별 사례는 조약 원문과 의정서를 확인하라고 안내한다.
            </p>
            <p className="leading-7">
              법령에서 정한 기한과 이율, 가산세, 영세율 요건은 협상할 수 없다. 계약 회의에서는 검수 기준과 책임 한도, 고객사 지급 규정처럼 당사자가 계약으로 정할 수 있는 조건을 논의한다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 검수 지연으로 12월 급여일에 현금이 부족해진 경우</h2>
        <ShortExplainer spec={MONTH} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            매출이 생겨도 대금을 제때 받지 못할 수 있다. 계약을 맺은 뒤 검수와 청구서 발급, 고객사 지급일에서 입금이 늦어지는 경우가 많다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 이런 말이 나오면 무엇을 확인할까?</h3>
          <ol>
            <li>“이번 달 매출 잡혔어요”라는 말을 들으면 검수확인서가 나왔는지, 세금계산서를 발급했는지, 언제 입금될 예정인지 본다. 세 날짜는 서로 다르다.</li>
            <li>“시험 사용해 보고 결정한대요”라는 말을 들으면 시험 사용 기간과 무상 여부, 숫자로 정한 성공 기준을 확인한다. 성공했을 때 맺을 본계약의 금액과 시점이 메일에라도 남았는지 살핀다.</li>
            <li>“어음으로 준대요”라는 말을 들으면 전자어음인지, 언제 만기인지, 할인료는 누가 내는지 확인한다. 하도급이면 60일 뒤 할인료는 원사업자가 부담한다.</li>
            <li>“계약서는 고객 양식으로 하재요”라는 말이 나오면 손해배상 한도와 기존 지식재산을 지키는 조항부터 본다. 한쪽에서 계약을 해지할 수 있는지와 해지 때 정산하는 방법도 확인한다.</li>
            <li>“SLA 99.9%로 해 달래요”라는 요구를 들으면 측정 단위와 계획 점검 제외 여부, 크레딧 상한을 본다. 우리가 쓰는 클라우드가 약속한 수준보다 높은지도 확인한다.</li>
            <li>“ARR 10억 찍었어요”라는 말을 들으면 일회성 구축비나 시험 사용 대금을 포함했는지, 여러 해 계약을 한 해 기준으로 환산했는지, 해지 예정 고객도 셌는지 살핀다.</li>
            <li>“해외 고객이 10% 떼고 준대요”라는 말이 나오면 상대국에서 그 대가를 사용료로 보는지 사업소득으로 보는지 확인한다. 거주자증명서를 냈는지, 원천징수영수증을 받을 수 있는지도 본다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">받을 돈을 적은 표에서 세 날짜를 비교한다</h3>
          <p className="leading-7">
            거래마다 검수일과 청구서 발급일, 입금 예정일을 한 줄에 적어야 어느 날짜가 밀렸는지 보인다. 12월 중순에 예정대로 받을 돈을 정리한 표와 3절처럼 구축 건의 검수가 밀린 뒤의 표를 비교해 보자.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_TABLE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_TABLE}</code>
          </pre>
          <p className="leading-7">
            두 표에서 받을 돈의 합계는 같다. 하지만 둘째 표에서는 입금일이 한 달 늦어져 12월 말 급여일에 쓸 현금이 줄어든다. 표가 없으면 급여일 직전에야 이 사실을 알게 된다.
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">급여일 이틀 전 발견한 현금 부족을 해결한 과정</h3>
          <p className="leading-7">둘째 표처럼 입금이 밀려 실제로 12월 급여일에 쓸 현금이 부족해졌다고 하자(가정). 회사가 남긴 기록을 살펴보자.</p>
          <ol>
            <li>12월 말 급여일 이틀 전에 통장 잔액이 급여 총액보다 적다는 사실을 알았다.</li>
            <li>구축 건의 SOW에는 검수 기준이 “고객 확인 후”로만 적혀 있었다. 수정 요청이 오가면서 합격이 12월 5일로 늦어졌다. 고객사가 대금을 월말에 일괄 지급하므로 입금일은 1월 31일이 됐다.</li>
            <li>같은 고객의 다른 거래와 리셀러 거래의 입금 예정일을 다시 확인했다. 구축 건 하나만 늦어진 것인지부터 가렸다.</li>
            <li>고객사 구매팀에 하도급에 해당하는지와 60일 기한을 확인했다. 현금이 모자란 기간에는 매출채권을 담보로 단기 자금을 마련했다.</li>
            <li>SOW 서식에 검수 항목 목록과 검수 기한을 넣었다. 받을 돈을 적은 표에는 고객사별 지급 마감일을 적을 열을 추가했다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">계약 전부터 입금 뒤까지 확인할 일</h3>
          <ol>
            <li>계약 전에는 NDA부터 맺고 시험 사용의 성공 기준과 기간을 숫자로 적는다. 고객사 지급 규정과 지급 마감일도 묻는다.</li>
            <li>계약할 때는 SOW에 검수 기준과 기한, 변경 요청 절차를 넣고 MSA의 책임 한도와 지식재산 조항을 확인한다.</li>
            <li>납품한 날 납품서와 검수 요청을 함께 보낸다. 고객사 지급 마감일 전에 합격을 받도록 일정을 거꾸로 잡는다.</li>
            <li>매달 10일 전에는 지난달 공급분의 세금계산서를 발급했는지, 다음 날 전송됐는지 본다.</li>
            <li>매주 받을 돈을 적은 표에서 입금 예정일이 지난 건을 찾고 거래처의 부도나 회생 소식을 확인한다.</li>
            <li>해외 거래 때마다 거주자증명서를 먼저 낸다. 입금 뒤에는 원천징수영수증을 받아 법인세 신고 자료로 보관한다.</li>
          </ol>
          <p className="leading-7">
            런웨이 계산에도 날짜를 쓴다. 받을 돈은 입금 예정일에 맞춰 넣고 구독 선수금에서는 해지하면 돌려줄 수 있는 금액을 빼 둔다. 해외 매출은 원천징수를 뺀 금액으로 센다.
          </p>
          <p className="leading-7">
            어느 거래에서나 검수 지연이 한 달 차이를 만들까? 이 예의 계산이 성립하는 조건과 원문으로 확인하지 못한 수치를 살펴보자.
          </p>
        </div>
      </section>
    </>
  );
}
