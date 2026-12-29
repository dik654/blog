import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NOTICE, BOOK } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_LEDGER = `# 월말 런웨이 장부 (예시 출력) — 투자 1년 뒤 3개월 차
항목                        금액       비고
확정 현금                   24.0억     통장 잔액만
월 지출                      2.5억     인건비 70%
월 회수(실제 입금)            0.5억
월 순유출                    2.0억
런웨이                      12.0개월   기준 12개월  도달
따로 둔 것: 투자 약정(미입금) 0억, 정부 연구비 잔액(용도 제한) 별도
→ 이번 달 다음 투자 준비 시작`;

const FAULT_LEDGER = `# 같은 달, 미입금 약정과 정부 연구비를 현금에 섞은 장부 (예시 출력)
항목                        금액       비고
확정 현금                   24.0억
+ 투자 약정(미입금)          10.0억     납입일 미정
+ 정부 연구비 잔액            6.0억     연구 항목 전용
"현금" 합계                 40.0억
런웨이                      20.0개월   기준 12개월  여유 있음(착시)
→ 다음 투자 준비를 8개월 미룸`;

/** 본문 대응: 5(source) → 6(operations). 원문은 조항 위치와 확인일로 적고, 적용은 3절의 회사(30억 원, 순유출 2억 원)와 4절의 500억 원 펀드에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 펀드 보수와 대출 조건, 세금과 상장 규칙을 찾을 곳</h2>
        <ShortExplainer spec={NOTICE} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            펀드 보수는 출자사업 공고에서, 대출 조건은 융자계획 공고에서 정한다. 세금과 상장 뒤의 보호 장치는 법령과 규정을 따른다. 다음은 2026년 12월 12일에 확인한 한국 기준이다.
          </p>
        </div>

        <div id="source-fund-notice" className="scroll-mt-20">
          <CitationBlock source="한국벤처투자 「모태펀드(중기부 소관) 2026년 1차 정시 출자사업 계획 공고」 (2026.1.23.)" citeKey={1} href="https://www.kvic.or.kr">
            출자 규모 약 1조 6,300억 원, 분야별 최대 출자비율(창업초기 60%), GP 의무출자 1% 이상의 근거다. 관리보수 요율 상한 2.5%·2.3%·2.1%와 지급 방식, 기준수익률 7%·5%·3%, 성과보수 20% 이내와 두 보수를 맞바꾸는 조건도 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              관리보수 요율은 결성액 300억 원 이하 2.5%, 300억~600억 원 구간 2.3%, 600억 원 초과 2.1%로 펀드가 클수록 낮다. 펀드가 커져도 운영비가 같은 비율로 늘지는 않는다고 판단한 것으로 읽힌다(해석).
            </p>
            <p className="leading-7">
              공고에 따르면 운용사가 5년 이상의 존속기간을 제안한다. 4절의 8년은 계산을 위한 가정이다. 실제 만기는 펀드마다 달라 투자받기 전에 직접 묻는다.
            </p>
          </div>
        </div>

        <div id="source-loan-notice" className="mt-8 scroll-mt-20">
          <CitationBlock source="중소벤처기업부 공고 제2026-639호 「2026년도 중소기업 정책자금 융자계획 변경공고」 (2026.11.24.)" citeKey={2} href="https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=310">
            총 융자 4조 7,143억 원, 회사당 대출 잔액 60억 원 이내, 창업기반지원자금 금리와 한도, 청년전용창업자금 고정금리 2.5%의 근거다. 성장공유형 대출의 인수 방식과 금리, 투자조건부 융자 요건도 여기서 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 공고의 투자조건부 융자는 신청 전 24개월 안에 투자기관에서 1억 원 이상을 투자받았거나 받을 예정인 회사가 대상이다. 민간이 먼저 투자하기로 했는지를 정책 대출의 판단 기준으로 쓰는 셈이다.
            </p>
            <p className="leading-7">
              정책자금 금리의 바탕은 분기별 기준금리다. 2026년 4분기 값은 공고 첨부 자료에 있지만 이번에 원문 수치를 확인하지 못했다. 그래서 6절 계산에 쓰인 금리는 모두 가정했다.
            </p>
          </div>
        </div>

        <div id="source-joint-guarantee" className="mt-8 scroll-mt-20">
          <CitationBlock source="중소벤처기업부 보도자료 「공공기관 연대보증 폐지」 (2018)" citeKey={3} href="https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=86">
            2018년 4월부터 신용보증기금과 기술보증기금, 중소벤처기업진흥공단, 지역신용보증재단은 신규·증액 대출과 보증에서 법인 대표자에게 연대보증을 요구하지 않는다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              대표가 개인 재산으로 갚을 의무가 없어져도 보증 대출은 회사의 빚이다. 연체하면 회사의 보증 사고 기록이 남는다.
            </p>
          </div>
        </div>

        <div id="source-tax-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="조세특례제한법 제6조 제2항 (시행 2026.9.18.)" citeKey={4} href="https://www.law.go.kr/법령/조세특례제한법">
            창업 뒤 3년 안에 벤처기업 확인을 받은 창업벤처중소기업(2027년 12월 31일까지)이 법인세나 소득세의 50%를 감면받는 근거다. 기간은 확인 뒤 처음 소득이 생긴 해부터 5년이다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              감면받을 세금은 이익이 나야 생긴다. 그래서 적자 회사의 런웨이는 당장 늘어나지 않는다. 벤처기업 확인으로 런웨이에 곧바로 영향을 줄 수 있는 쪽은 보증료 감면과 스톡옵션 특례다.
            </p>
          </div>
        </div>

        <div id="source-venture-investment-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 제26조 (시행 2026.7.1.)" citeKey={5} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률">
            창업기획자는 등록 뒤 5년이 지난 날까지 전체 투자금의 일정 비율 이상을 초기 창업 회사에 투자해야 한다. 법률상 50% 이내에서 시행령이 비율을 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이행 기간이 3년에서 5년으로 늘었다는 설명은 2차 해설을 따랐다. 시행령이 정한 구체적인 비율은 이번에 확인하지 못했다.
            </p>
          </div>
        </div>

        <div id="source-underwriting-rule" className="mt-8 scroll-mt-20">
          <CitationBlock source="금융투자협회 「증권 인수업무 등에 관한 규정」 환매청구권 조항 (2025.12.4. 개정)" citeKey={6} href="https://law.kofia.or.kr">
            이익이 나지 않은 회사가 상장 주선인의 추천으로 상장하면 인수회사는 일반 청약자에게 주식을 되팔 권리를 줘야 한다. 상장일부터 3개월 동안 공모가의 90% 이상으로 되팔 수 있다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              펀드와 대출 조건은 해마다 공고에서 정하므로 그해 공고를 다시 읽는다. 세금 감면과 투자 의무는 법에서, 상장 뒤 보호 장치는 협회와 거래소 규정에서 정한다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 현금에 무엇을 넣느냐에 따라 런웨이가 8개월 달라진다</h2>
        <ShortExplainer spec={BOOK} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            자금 회의에서 계산을 그르치기 쉬운 곳은 현금으로 센 금액이다. 상대 펀드에 남은 기간이나 투자 조건을 미처 묻지 않아도 준비가 늦어질 수 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 이런 말이 나오면 무엇을 확인할까?</h3>
          <ol>
            <li>“런웨이 몇 개월이에요?”라는 질문을 받으면 통장 잔액만 셌는지, 미입금 투자금과 정부 연구비를 뺐는지 확인한다. 대금 회수에 관한 가정과 채용 계획을 반영했는지도 살핀다.</li>
            <li>“○○펀드에서 검토 중입니다”라는 말을 들으면 펀드의 주목적(업력, 분야, 지역)과 남은 투자기간, 존속 만기를 묻는다. 벤처투자조합인지 신기술조합인지에 따라 적용하는 법 조항도 다르다.</li>
            <li>“보증 받아서 버티죠”라는 제안이 나오면 남은 보증 한도와 이자·보증료의 합계, 거치 기간이 끝나 원금을 갚기 시작할 달, 주거래 보증기관을 확인한다.</li>
            <li>“공단 성장공유형으로 받죠”라는 제안이 나오면 전환 가격과 조건이 지분표와 다음 투자 가격에 미칠 영향을 살핀다. 기존 투자자에게 동의권이 있는지도 본다.</li>
            <li>“값을 낮춰서라도 받죠”라는 말이 나오면 투자자별 리픽싱 방식과 하한으로 지분표를 다시 계산한다. 동의권을 가진 사람의 명단과 스톡옵션을 다시 줄 계획도 살핀다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">매달 같은 장부로 쓸 수 있는 현금을 구분한다</h3>
          <p className="leading-7">
            3절 회사의 3개월 차 장부를 두 가지로 비교해 보자. 첫 장부는 런웨이를 계산할 때 실제로 쓸 수 있는 돈만 넣었다. 둘째 장부에는 아직 받지 못한 투자 약정 10억 원과 정부 연구비 잔액 6억 원도 넣었다(가정).
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_LEDGER}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_LEDGER}</code>
          </pre>
          <p className="leading-7">
            둘째 장부를 보면 20개월치 현금이 있는 듯하다. 하지만 약정한 투자가 늦어지고 연구비를 운영비로 쓸 수 없다면 실제로는 12개월만 버틸 수 있다. 이 차이 때문에 다음 투자 준비를 8개월 미루면 6절에서처럼 낮은 가격에 투자받을 압박이 커진다.
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">런웨이를 잘못 계산해 낮은 가격으로 투자 제안을 받은 경우</h3>
          <p className="leading-7">둘째 장부를 믿었다가 실제로 다운라운드까지 밀렸다고 하자(가정). 회사가 남긴 기록을 살펴보자.</p>
          <ol>
            <li>런웨이가 6개월 남았을 때 주당 5,000원에 투자하겠다는 제안을 받았다. 시리즈 A의 리픽싱을 적용하면 창업팀 지분이 68.2%까지 내려갔다.</li>
            <li>미입금 약정과 정부 연구비를 현금으로 계산해 런웨이가 20개월이라고 봤다. 그래서 12개월 남았을 때 시작할 투자 준비를 놓쳤다.</li>
            <li>다른 장부 항목에도 시설용 정책자금이나 보증금처럼 용도가 정해진 돈이 섞였는지 계좌별로 다시 대조했다.</li>
            <li>기존 투자자의 단기 연결 투자와 보증 대출로 몇 달을 더 버텼다. 그사이에 매출 지표를 높여 투자 가격을 다시 협상했다.</li>
            <li>런웨이 장부에 확정 현금과 따로 둔 돈을 나눠 적었다. 12개월과 6개월이 남을 때 자동으로 회의를 열도록 이사회 보고 절차도 바꿨다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">언제 어떤 항목을 확인할까?</h3>
          <ol>
            <li>매달 같은 표에서 확정 현금과 순유출, 런웨이를 다시 계산한다. 미입금 약정과 정부 연구비는 따로 적는다.</li>
            <li>분기마다 정책자금 기준금리와 보증료, 투자사 펀드별 남은 투자기간과 만기를 지분표 옆에 적는다.</li>
            <li>런웨이가 12개월 남으면 다음 투자 준비를 시작한다. 먼저 회사가 원하는 펀드의 주목적에 맞는지 확인한다.</li>
            <li>런웨이가 6개월 남으면 연결 투자와 보증, 정책자금, 비용 절감, 다운라운드를 같은 표에 놓고 지분과 상환 부담을 비교한다.</li>
            <li>첫 투자 직후에는 벤처기업 확인을 받을 수 있는지 본다. 세금 감면과 보증료 감면, 스톡옵션 특례에 영향을 주기 때문이다.</li>
          </ol>
          <p className="leading-7">
            회사가 다음 투자를 준비하는 동안 기존 투자자는 어떻게 돈을 회수할까? 펀드가 지분을 파는 방법과 이 글의 숫자가 적용되는 범위를 살펴보자.
          </p>
        </div>
      </section>
    </>
  );
}
