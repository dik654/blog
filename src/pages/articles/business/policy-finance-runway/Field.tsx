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
        <h2 className="mb-6 text-2xl font-bold">7. 펀드 공고, 융자 공고, 법령이 각각 정하는 것</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 숫자 가운데 펀드 보수는 출자사업 공고가, 대출 조건은 융자계획 공고가, 세금과 상장 뒤 보호 장치는 법령과 규정이 정합니다. 모두 한국 기준이며 2026년 12월 12일에 확인했습니다.
          </p>
        </div>

        <div id="source-fund-notice" className="scroll-mt-20">
          <CitationBlock source="한국벤처투자 「모태펀드(중기부 소관) 2026년 1차 정시 출자사업 계획 공고」 (2026.1.23.)" citeKey={1} href="https://www.kvic.or.kr">
            출자 규모 약 1조 6,300억 원, 분야별 최대 출자비율(창업초기 60%), GP 의무출자 1% 이상, 관리보수 요율 상한 2.5%·2.3%·2.1%와 지급 방식, 기준수익률 7%·5%·3%, 성과보수 20% 이내와 맞바꾸기 조건의 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              관리보수 요율은 결성 300억 원 이하 2.5%, 300억~600억 원 2.3%, 600억 원 초과 2.1%로 펀드가 클수록 낮습니다. 펀드가 커져도 운영비가 같은 비율로 늘지 않는다는 판단으로 읽힙니다(해석).
            </p>
            <p className="leading-7">
              공고는 존속기간을 5년 이상에서 운용사가 제안하게 합니다. 4절의 8년은 계산을 위한 가정이고, 실제 만기는 회사가 투자받는 펀드마다 다르니 투자 전에 직접 묻습니다.
            </p>
          </div>
        </div>

        <div id="source-loan-notice" className="mt-8 scroll-mt-20">
          <CitationBlock source="중소벤처기업부 공고 제2026-639호 「2026년도 중소기업 정책자금 융자계획 변경공고」 (2026.11.24.)" citeKey={2} href="https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=310">
            총 융자 4조 7,143억 원, 회사당 대출 잔액 60억 원 이내, 창업기반지원자금 금리와 한도, 청년전용창업자금 고정금리 2.5%, 성장공유형 대출의 인수 방식과 금리, 투자조건부 융자 요건의 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 공고는 투자조건부 융자도 둡니다. 신청 전 24개월 안에 투자기관에서 1억 원 이상을 투자받았거나 받을 예정인 회사가 대상입니다. 민간이 먼저 걸었다는 사실을 정책 대출의 거름망으로 쓰는 셈입니다.
            </p>
            <p className="leading-7">
              금리의 바탕인 분기별 정책자금 기준금리의 2026년 4분기 값은 공고 첨부 자료에 있지만 이번에 원문 수치를 확인하지 못했습니다. 그래서 6절의 금리는 모두 가정으로 두었습니다.
            </p>
          </div>
        </div>

        <div id="source-joint-guarantee" className="mt-8 scroll-mt-20">
          <CitationBlock source="중소벤처기업부 보도자료 「공공기관 연대보증 폐지」 (2018)" citeKey={3} href="https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=86">
            2018년 4월부터 신용보증기금, 기술보증기금, 중소벤처기업진흥공단, 지역신용보증재단의 신규·증액 대출과 보증에서 법인 대표자 연대보증을 요구하지 않는다는 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              연대보증이 없어도 보증 대출은 회사의 빚입니다. 대표가 개인 재산으로 갚을 의무가 사라졌을 뿐, 연체하면 회사의 보증 사고 기록은 남습니다.
            </p>
          </div>
        </div>

        <div id="source-tax-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="조세특례제한법 제6조 제2항 (시행 2026.9.18.)" citeKey={4} href="https://www.law.go.kr/법령/조세특례제한법">
            창업 뒤 3년 안에 벤처기업 확인을 받은 창업벤처중소기업(2027년 12월 31일까지)이 확인 뒤 첫 소득이 난 해부터 5년간 법인세나 소득세 50%를 감면받는 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              감면은 이익이 나야 의미가 있어, 적자 회사의 런웨이를 당장 늘려 주지는 않습니다. 벤처 확인이 런웨이에 바로 닿는 길은 보증료 감면과 스톡옵션 특례 쪽입니다.
            </p>
          </div>
        </div>

        <div id="source-venture-investment-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 제26조 (시행 2026.7.1.)" citeKey={5} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률">
            창업기획자가 등록 뒤 5년이 지난 날까지 전체 투자금액의 일정 비율(법률상 50% 이내에서 시행령이 정함) 이상을 초기 창업 회사에 투자해야 한다는 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이행 기간이 3년에서 5년으로 늘었다는 설명은 2차 해설에 기댄 것이고, 시행령의 비율 수치는 이번에 확인하지 못했습니다.
            </p>
          </div>
        </div>

        <div id="source-underwriting-rule" className="mt-8 scroll-mt-20">
          <CitationBlock source="금융투자협회 「증권 인수업무 등에 관한 규정」 환매청구권 조항 (2025.12.4. 개정)" citeKey={6} href="https://law.kofia.or.kr">
            이익이 나지 않은 회사를 상장 주선인 추천으로 상장시킬 때 인수회사가 일반 청약자에게 상장일부터 3개월 동안 공모가의 90% 이상으로 되팔 권리를 주게 하는 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 보입니다. 펀드와 대출의 숫자는 해마다 공고가 정하고, 세금 감면과 투자 의무는 법이, 상장 뒤 보호 장치는 협회 규정과 거래소 규정이 정합니다. 그래서 공고 숫자는 그해 것으로 다시 읽습니다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 회의에서 먼저 확인할 것과 런웨이가 틀리는 자리</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            자금 회의에서 실제로 틀리는 자리는 대부분 계산식이 아니라 무엇을 현금으로 셌는지, 그리고 상대 펀드의 사정을 묻지 않은 데 있습니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">이 말이 나오면 먼저 확인할 것</h3>
          <ol>
            <li>“런웨이 몇 개월이에요?” → 통장 잔액만 셌는지, 미입금 투자와 정부 연구비를 뺐는지, 회수 가정과 채용 계획을 넣었는지 봅니다.</li>
            <li>“○○펀드에서 검토 중입니다” → 그 펀드의 주목적(업력, 분야, 지역), 남은 투자기간, 존속 만기, 벤처투자조합인지 신기술조합인지 묻습니다. 적용 법 조항이 달라지기 때문입니다.</li>
            <li>“보증 받아서 버티죠” → 보증 한도 잔여, 이자와 보증료 합계, 거치가 끝나 원금을 갚기 시작하는 달, 주거래 보증기관을 봅니다.</li>
            <li>“공단 성장공유형으로 받죠” → 전환 가격과 조건이 지분표와 다음 투자 가격에 미치는 영향, 기존 투자자의 동의권을 봅니다.</li>
            <li>“값을 낮춰서라도 받죠” → 투자자별 리픽싱 방식과 하한으로 지분표를 다시 계산하고, 동의권자 명단과 스톡옵션 재부여 계획을 봅니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">런웨이 장부 하나로 착시를 막습니다</h3>
          <p className="leading-7">
            런웨이는 매달 같은 표로 다시 셉니다. 아래는 3절 회사의 3개월 차 정상 장부와, 같은 달에 미입금 약정 10억 원과 정부 연구비 잔액 6억 원을 현금에 섞은 장부입니다(가정).
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_LEDGER}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_LEDGER}</code>
          </pre>
          <p className="leading-7">
            둘째 장부는 20개월이라 여유 있어 보이지만, 약정이 늦어지고 연구비를 운영비로 못 쓰면 실제로는 12개월입니다. 착시가 다음 투자 준비를 8개월 미루게 만들고, 그 8개월이 6절의 다운라운드 압박으로 돌아옵니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">다운라운드까지 밀린 한 번을 끝까지 따라가는 기록</h3>
          <p className="leading-7">위의 고장 장부가 실제로 다운라운드로 이어졌다고 가정하고 한 줄씩 적어 봅니다(가정).</p>
          <ol>
            <li>증상: 남은 시간이 6개월일 때 주당 5,000원 제안을 받았고, 시리즈 A 리픽싱으로 창업팀 몫이 68.2%까지 내려간다는 계산이 나왔습니다.</li>
            <li>원인: 미입금 약정과 정부 연구비를 현금으로 세어 런웨이를 20개월로 보고, 12개월 시점의 투자 준비를 놓쳤습니다.</li>
            <li>격리: 장부의 다른 항목에도 용도가 정해진 돈(정책자금 시설자금, 보증금)이 섞였는지 계좌별로 다시 대조했습니다.</li>
            <li>복구: 기존 투자자의 짧은 연결 투자와 보증 대출로 몇 달을 벌고, 그 사이 매출 지표를 올려 가격을 다시 협상했습니다.</li>
            <li>재발 방지: 런웨이 장부에 확정 현금과 따로 둔 돈을 나눠 적고, 12개월과 6개월에 자동으로 회의를 여는 규칙을 이사회 보고에 넣었습니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">기간별 점검표</h3>
          <ol>
            <li>매달: 확정 현금, 순유출, 런웨이를 같은 표로 다시 셉니다. 미입금 약정과 정부 연구비는 따로 적습니다.</li>
            <li>매 분기: 정책자금 기준금리와 보증료, 투자사 펀드별 남은 투자기간과 만기를 지분표 옆에 적습니다.</li>
            <li>런웨이 12개월: 다음 투자 준비를 시작하고, 원하는 펀드의 주목적에 회사가 맞는지 먼저 확인합니다.</li>
            <li>런웨이 6개월: 연결 투자, 보증, 정책자금, 비용 절감, 다운라운드를 같은 표에 놓고 지분과 상환 부담을 비교합니다.</li>
            <li>첫 투자 직후: 벤처기업 확인을 받을 수 있는지 봅니다. 세금 감면, 보증료 감면, 스톡옵션 특례가 여기에 걸려 있습니다.</li>
          </ol>
          <p className="leading-7">
            지키는 쪽의 원문과 절차는 여기까지입니다. 마지막 절은 펀드가 결국 돈을 회수하는 출구와, 이 글의 숫자를 어디까지 믿어도 되는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
