import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SOURCES, SHEET } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_SHEET = `# A 연차 정산 점검표 (예시 출력) — 단계 종료 뒤 3개월 안
항목                  계획          집행          차이       판정
정부 몫 입금           3억 원        3억 원         0          확인
자기 몫 현금           1,000만 원    1,000만 원     0          납부 완료
자기 몫 현물(인건비)    9,000만 원    9,000만 원     0          참여율·근무 기록 일치
위탁(C) 지급           3,000만 원    3,000만 원     0          위탁 계약·결과물 있음
직접비 잔액                                       1,200만 원  회수
간접비 잔액                                         300만 원  회수(영리기관)
→ 회수 합계 1,500만 원, 제재 사유 없음`;

const FAULT_SHEET = `# 같은 표, 증빙 부실과 현금 미납이 섞인 경우 (예시 출력)
항목                  계획          집행          차이       판정
자기 몫 현금           1,000만 원      400만 원     600만 원   미납 → 상당액 회수, 지급 중지 위험
연구활동비(회의비)       ...            200만 원    증빙 없음   기준 위반 → 전액 회수
직접비 잔액                                       1,200만 원  회수
간접비 잔액                                         300만 원  회수(영리기관)
→ 회수 합계 2,300만 원, 기한 안에 못 내면 제재 사유`;

/** 본문 대응: 5(source) → 6(operations). 원문은 조항 위치와 확인일로 적고, 적용은 3절의 A(정부 3억 원·자기 몫 1억 원)에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 법과 시행령, 해마다 나오는 공고는 무엇을 정할까?</h2>
        <ShortExplainer spec={SOURCES} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            연구비를 쓰는 기본 규칙은 법이 정하고 비율과 회수 대상은 시행령이 정한다. 금액과 일정은 해마다 공고에 나온다. 다음은 2026년 12월 12일에 확인한 한국 기준이다.
          </p>
        </div>

        <div id="source-innovation-act" className="scroll-mt-20">
          <CitationBlock source="국가연구개발혁신법 제13조·제14조·제16조·제32조 (시행 2026.10.2., 제32조 개정분 시행 2027.3.16.)" citeKey={1} href="https://www.law.go.kr/법령/국가연구개발혁신법">
            연구비를 직접비와 간접비로 나누고 통합정보시스템에서 쓰는 근거다. 단계가 끝난 뒤 3개월 안에 하는 정산과 간접비 조정 요청, 선정·단계·최종 평가도 규정한다. 연구를 수행한 기관이 성과를 소유한다는 원칙과 참여 제한, 제재부가금의 근거도 여기에 있다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              2026년 9월 15일 개정으로 2027년 3월 16일부터 참여 제한 상한이 10년에서 20년으로, 제재부가금 상한이 5배에서 30배로 올라간다. 과제 기간이 그날에 걸쳐 있으면 어느 규칙이 적용되는지 따로 확인한다.
            </p>
            <p className="leading-7">
              같은 조는 제재와 별도로 관련 연구비를 환수할 수 있게 한다. 제재 사유가 생긴 과제의 종료일부터 10년이 지나면 처분할 수 없다. 과제가 끝난 뒤에도 정산 서류와 연구노트를 오래 보관하는 이유로 볼 수 있다(해석).
            </p>
          </div>
        </div>

        <div id="source-innovation-decree" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가연구개발혁신법 시행령 제19조·제20조·제21조·제26조·제38조·제39조·제64조·제65조 (시행 2026.7.28.)" citeKey={2} href="https://www.law.go.kr/법령/국가연구개발혁신법시행령">
            기관부담 의무와 면제, 미납 시 지급 중지, 이자의 국고 납입, 간접비 계상 기준과 정산 회수 대상을 정한다. 기술료 비율과 상한, 연구자가 동시에 맡을 수 있는 과제 수와 연구노트 작성 의무의 근거도 여기에 있다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              제64조 제1항은 한 사람이 동시에 참여할 수 있는 과제를 5개, 그중 책임자를 맡을 수 있는 과제를 3개로 제한한다. 제65조는 과학기술 분야 과제에서 연구노트를 쓰도록 한다. 둘 다 신청할 때부터 과제가 끝날 때까지 지켜야 한다.
            </p>
            <p className="leading-7">
              기업 규모별 부담 비율은 제19조와 별표 1에 나온다. 중소기업 75%, 25%, 10%와 중견기업 70%, 30%, 13%, 대기업 50%, 50%, 15%라는 값은 2차 요약에서만 확인했다. 별표 원문과는 대조하지 못했다.
            </p>
          </div>
        </div>

        <div id="source-cost-standard" className="mt-8 scroll-mt-20">
          <CitationBlock source="과학기술정보통신부 고시 「국가연구개발사업 연구개발비 사용 기준」 (혁신법 제13조 제4항의 위임)" citeKey={3} href="https://www.law.go.kr/행정규칙/국가연구개발사업연구개발비사용기준">
            비목별 계상 한도와 인정 기준, 사전에 승인을 받을 사항, 연구자별 참여율 한도를 정하는 고시다. 이번에는 원문과 대조하지 못했다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              실제 정산에서 문제가 되는 경우는 대부분 이 고시의 세부 기준과 관련이 있다. 회의비 증빙에 무엇을 붙이는지, 얼마짜리 장비부터 심의를 받는지는 그해 고시와 전문기관 지침에서 확인한다.
            </p>
          </div>
        </div>

        <div id="source-vouchers" className="mt-8 scroll-mt-20">
          <CitationBlock source="2026년 AI 통합 바우처 공고(과기정통부 공고 제2026-0242호, 2026.3.20. 수정), 클라우드 바우처 공고(2026.3.3.), 데이터바우처 수요기업 모집공고(2026.2.27.)" citeKey={4} href="https://www.nipa.kr">
            AI 바우처의 과제당 한도 2억 원과 수요·공급기업 컨소시엄, 공급기업 명단 1,428개사의 근거다. 클라우드 바우처의 정부 최대 75%, 공급기업 5~10%, 수요기업 20%와 데이터바우처의 4,500만 원과 7,500만 원도 이 공고에서 확인한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              클라우드 바우처는 수요기업당 최대 6,910만 원, 대상 60개사, 예산 41.46억 원이었다. 데이터바우처는 일반 부문 최대 4,500만 원, 공개·활용 부문 최대 7,500만 원으로 총 72억 원, 120건이었다.
            </p>
            <p className="leading-7">
              데이터바우처는 지역 진흥원이 다시 게시한 공고에서 확인했다. 한국데이터산업진흥원의 원 게시물은 열어 보지 못했다. 금액과 비율은 해마다 달라지므로 그해 공고를 다시 읽는다.
            </p>
            <p className="leading-7">
              회수 대상과 제재는 과제 기간 내내 법과 시행령을 따른다. 비목 한도는 고시에서, 바우처 금액은 그해 공고에서 정한다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 같은 연구를 하고도 정산액이 800만 원 달라진 이유</h2>
        <ShortExplainer spec={SHEET} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            과제에 뽑힌 뒤에도 어느 연구원이 얼마나 참여하는지, 증빙을 남겼는지, 자기 몫의 현금을 냈는지 확인해야 한다. 연구 결과가 좋아도 이 세 가지에서 문제가 생기면 돌려줄 돈이 늘어난다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 이런 말이 나오면 무엇을 확인할까?</h3>
          <ol>
            <li>“국책과제 붙었어요”라는 말이 나오면 우리 회사가 주관기관인지 공동기관인지 위탁기관인지부터 확인한다. 현금을 얼마씩 언제 낼지도 본다.</li>
            <li>“기존 연구원 인건비를 현물로 잡을게요”라는 말을 들으면 연구원의 참여율 합계와 실제 근무가 계획서에 맞는지 본다. 동시에 맡은 과제가 5개, 책임자를 맡은 과제가 3개를 넘지 않는지도 센다.</li>
            <li>“정부 돈으로 장비 사요”라는 말을 들으면 장비비 기준과 별도 심의 대상 여부를 확인한다. 다른 과제와 함께 쓴다면 비용을 나눠 계산하는지도 확인한다.</li>
            <li>“성과 나오면 팔아도 돼요?”라는 질문에는 성과가 어느 기관 소유인지, 기술료 비율과 상한은 얼마인지, 보안과제인지부터 살핀다.</li>
            <li>“바우처로 팔면 돼요”라는 말이 나오면 회사가 공급기업 명단에 등록돼 있는지, 회사가 얼마를 부담하고 언제 대금을 받는지 본다.</li>
            <li>“수요기업이 자기 몫을 대신 내 달래요”라는 말을 들으면 공모 안내서부터 확인한다. 부담금을 대신 내거나 돌려주는 일은 일반적으로 부정 수급에 해당해 환수와 제재를 받을 수 있다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">매달 점검표로 돌려줄 돈을 미리 계산한다</h3>
          <p className="leading-7">
            연구비를 정산할 때 돌려줄 돈은 매달 미리 계산할 수 있다. 3절의 A가 증빙과 현금 납부를 모두 챙긴 경우와 증빙이 부족하고 현금도 덜 낸 경우를 비교해 보자(가정).
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_SHEET}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_SHEET}</code>
          </pre>
          <p className="leading-7">
            정상적으로 처리한 표에서는 1,500만 원을 돌려준다. 여기에 회의비 200만 원을 더한 값이 6절의 1,700만 원이다. 현금도 600만 원을 덜 냈다면 2,300만 원이 된다.
          </p>
          <p className="leading-7">
            두 표의 차이 800만 원은 기록을 남기지 않은 회의비와 내지 않은 현금이다. 연구 결과와 관계없이 돌려줘야 한다. 기한 안에 돌려주지 않으면 회수금 미납으로 다음 과제에 참여하지 못할 수도 있다.
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">회의비를 인정받지 못한 뒤 무엇을 고쳤을까?</h3>
          <p className="leading-7">두 번째 표에서 회의비 200만 원을 인정받지 못했다고 하자(가정). A가 문제를 발견하고 바로잡기까지 남긴 기록을 살펴보자.</p>
          <ol>
            <li>정산 서류를 검토한 결과 증빙이 부족해 회의비 200만 원을 인정할 수 없다는 통보를 받았다.</li>
            <li>연구비 카드로 결제한 영수증만 남고 참석자 명단과 회의 안건 기록이 없었다.</li>
            <li>같은 카드로 결제한 다른 회의비와 출장비를 모두 다시 살펴 같은 기록이 빠진 지출이 몇 건 더 있는지 셌다.</li>
            <li>회수금 미납으로 이어지지 않도록 인정받지 못한 돈을 기한 안에 돌려줬다.</li>
            <li>카드 결제를 승인하기 전에 참석자와 안건 기록을 반드시 첨부하도록 했다. 매달 비목별로 증빙이 빠진 건수도 센다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">한 해 과제를 시작하기 전부터 끝난 뒤까지 확인할 일</h3>
          <ol>
            <li>신청 전에는 연구원별로 동시에 맡은 과제 수와 책임자를 맡은 과제 수, 참여율 합계를 표에 적는다.</li>
            <li>협약 직후에는 자기 몫의 현금을 넣을 날짜와 인건비를 현물로 잡은 연구원의 근무를 기록할 방법을 정한다.</li>
            <li>매달 연구비 지출마다 증빙을 붙인다. 연구노트는 과제가 끝날 때 몰아 쓰지 않고 연구한 날짜에 맞춰 쓴다.</li>
            <li>단계가 끝나기 전에는 직접비와 간접비가 얼마나 남을지 본다. 남은 돈을 돌려준다고 보고 계획을 바꿀지 검토한다.</li>
            <li>단계가 끝난 뒤 3개월 안에 정산 자료를 내고 기한에 맞춰 회수금을 돌려준다.</li>
            <li>연구 성과로 매출이 나면 기술료 비율과 상한, 납부 기간을 장부에 적는다.</li>
            <li>바우처 공급기업은 다음 해 공급기업 모집 시기를 확인한다. 지원이 끝난 뒤에도 자기 돈을 내고 서비스를 쓰는 고객이 몇 곳인지 따로 센다.</li>
          </ol>
          <p className="leading-7">
            현금 흐름을 계산할 때도 돈의 성격을 구분한다. 정부 몫은 계획에 있는 연구 지출만 대신한다. 회사가 부담하는 현금은 지출에 더한다. 바우처 매출은 납품한 달에 바로 들어오지 않으므로 정산을 거쳐 대금을 받는 달에 적는다.
          </p>
          <p className="leading-7">
            어떤 경우에 돌려줄 돈이 더 늘어날까? 계산에 쓴 숫자 중 가정한 값과 원문으로 확인하지 못한 값도 구분해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
