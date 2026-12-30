import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { YEAR, BEFORE } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_TABLE = `# 지분 요건 점검표 (예시 출력) — 추천 마감일 기준
주주          주식 수      지분      기준
창업자 A      450,000     45.0%
창업자 B      450,000     45.0%
창업팀 합계    900,000     90.0%    60% 이상   통과
운영사 합계    100,000     10.0%    30% 이하   통과
전체         1,000,000
→ 협약일까지 주식 변동 없음 확인 필요`;

const FAULT_TABLE = `# 같은 표, 협약 전 운영사 추가 투자 6억 원 뒤 (예시 출력)
주주          주식 수      지분      기준
창업팀 합계    900,000     69.2%    60% 이상   통과
운영사 합계    400,000     30.8%    30% 이하   위반
전체         1,300,000
→ 평가와 상관없이 요건 미충족`;

/** 본문 대응: 5(source) → 6(operations). 원문은 조항 위치와 확인일로 적고, 적용은 3절의 회사(90%·10%·8억 원)에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 공고가 정한 신청 조건과 법령이 정한 정산 기준</h2>
        <ShortExplainer spec={YEAR} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            어떤 금액과 조건은 해마다 공고로 정하고 어떤 기준은 법과 시행령에서 정한다. 바뀌는 시점이 서로 달라 근거를 나눠 본다. 한국의 2026년 팁스 공고와 2026년 12월 31일 기준 법령을 대조했다. 시행을 앞둔 조항은 시행일을 따로 적었다.
          </p>
        </div>

        <div id="source-notice" className="scroll-mt-20">
          <CitationBlock source="중소벤처기업부 공고 제2026-40호 「2026년 팁스(TIPS) 창업기업 지원계획 공고」 (2026.1.26.)" citeKey={1} href="https://www.mss.go.kr/site/smba/ex/bbs/View.do?bcIdx=1065054&cbIdx=310">
            일반 트랙은 2년간 최대 8억 원을 지원한다. 정부는 총액의 75% 이내, 기업은 25% 이상을 부담한다. 기업은 자기 몫의 10% 이상을 현금으로 낸다. 운영사 투자 2억 원 이상(본사가 비수도권이면 1억 원 이상), 창업팀 지분 60% 이상과 운영사 지분 30% 이하, 퇴직연금 가점과 선정 뒤 투자 취소 시 지급 중단 및 선정 취소도 이 공고에서 확인할 수 있다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              자격과 지분 조건, 지원액은 이 공고에서 정한다. 2025년 같은 트랙의 2년 지원 한도는 5억 원이었고 2026년에 8억 원으로 올랐다. 수시로 받던 접수도 1분기와 2분기, 3분기에 한 번씩 받는 방식으로 바뀌었다. 해마다 공고를 다시 읽어야 하는 이유다.
            </p>
            <p className="leading-7">
              같은 공고에는 딥테크 트랙도 나온다. 일반 트랙 완료 판정과 협약 이후 후속 투자 5억 원 이상, 퇴직연금 도입 등이 필요하다. 최대 15억 원에 36개월이다. 사업화와 해외 마케팅 등 연구개발 외 지원도 있다. 이 글에서는 일반 트랙 연구개발비만 계산했다.
            </p>
          </div>
        </div>

        <div id="source-innovation-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가연구개발혁신법 제13조·제16조·제32조 (시행 2026.10.2., 제32조 개정분 시행 2027.3.16.)" citeKey={2} href="https://www.law.go.kr/법령/국가연구개발혁신법">
            각 단계가 끝난 날부터 3개월 안에 담당 부처는 정산을 실시한다. 연구기관은 같은 기한 안에 사용실적보고서를 낸다(시행령 제26조 제1항). 연구자가 낸 성과의 권리는 원칙적으로 과제를 수행한 기관이 승계한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              법이 바뀌면 제재의 상한도 변한다. 확인일 기준으로 참여 제한은 10년 이내, 제재부가금은 지급액의 5배 이내다. 2027년 3월 16일부터는 각각 20년과 30배로 올라간다. 2027년에 걸쳐 과제를 수행하는 회사라면 어느 시점의 규칙을 적용할지 따로 확인해야 한다.
            </p>
          </div>
        </div>

        <div id="source-innovation-decree" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가연구개발혁신법 시행령 제19조·제26조·제39조와 별표 1 (시행 2026.9.11.)" citeKey={3} href="https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&chrClsCd=010202&efYd=20260911&lsiSeq=288335&urlMode=lsInfoP">
            중소기업이 내는 현금은 회사 부담액의 10% 이상이 원칙이다. 부담액을 기한 안에 내지 않으면 정부가 지급을 중지할 수 있다. 성과를 직접 활용해 수익이 났을 때 시행령은 두 기한 중 이른 날까지 기술료를 내도록 한다. 첫 수익이 난 해의 다음 해부터 5년이 되는 날과 과제 종료일부터 7년이 되는 날이다. 6절의 팁스 공고는 기술개발 종료 뒤 5년 동안의 계산 방법을 따로 제시한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              제26조에 따르면 남은 직접비와 사용 기준을 어긴 금액 전액이 회수 대상이다. 여기서는 별도 사용 기준을 적용하는 학생인건비나 연구시설·장비비 등은 제외했다. 6절에서 두 금액의 합은 2,300만 원이다. 실제 반환액은 협약과 운영지침에서 확인한다. 이 예의 중소기업이 쓰고 남긴 간접비와 회사 부담금 중 내지 않은 부분에 해당하는 고시상 금액도 회수 대상이다.
            </p>
            <p className="leading-7">
              시행령에서 실시 수익에 기술기여도를 곱한 금액에 적용하는 기술료율은 중소기업 2.5%, 중견기업 5%, 대기업 등 10%다. 상한도 각각 정부 몫의 10%, 20%, 40%로 높아진다. 상한액을 납부할 때는 담당 부처에 미리 서면으로 알리면 매출 자료 제출을 생략할 수 있다(제39조 제3항).
            </p>
          </div>
        </div>

        <div id="source-venture-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 제52조의2 (2026.9.29. 신설, 시행 2027.3.30.)" citeKey={4} href="https://www.law.go.kr/LSW/lsInfoP.do?efYd=20270330&lsiSeq=290195">
            벤처투자조합의 업무집행조합원이 투자 계약에 넣을 수 없는 조건과 해당 부분의 무효를 정한다. 부칙에 따라 시행 이후 처음 체결하는 계약부터 적용한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              정부 연구비를 받지 못하면 투자금을 돌려받거나 지분을 조정한다는 조항이 운영사 투자 계약에 붙기도 한다는 지적이 있다. 이 조항이 불공정한 조건에 해당할지는 법 시행 시점과 시행령, 투자 재원에 따라 달라져 여기서 단정하지 않는다.
            </p>
          </div>
        </div>

        <div id="source-retirement-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="근로자퇴직급여 보장법 제5조 (시행 2026.9.18.)" citeKey={5} href="https://www.law.go.kr/법령/근로자퇴직급여보장법">
            신설 사업장의 사용자는 근로자 대표의 의견을 듣고 사업이 성립한 뒤 1년 안에 확정급여형이나 확정기여형 퇴직연금을 마련해야 한다. 합병이나 분할로 생긴 사업장은 이 조항에서 제외한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              신설 사업장이 퇴직연금을 마련할 의무와 팁스 평가에서 받는 점수는 구별해야 한다. 2026년 공고에서 일반 트랙은 도입하면 가점 1점을 주고, 딥테크 트랙은 도입 여부를 필수 요건으로 확인한다. 평가 전에 가입 여부를 증명할 서류를 확인한다.
            </p>
            <p className="leading-7">
              지원 금액과 지분 기준, 자격은 해당 연도 공고에서 다시 확인한다. 정산과 기술료, 제재는 법과 시행령에 근거한다. 연구를 진행하는 내내 정산 규칙에 맞춰 기록해야 한다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 평가를 통과하고도 협약 전에 지분 요건을 놓친다면?</h2>
        <ShortExplainer spec={BEFORE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            발표에서 좋은 평가를 받아도 안심하기는 이르다. 평가 전후로 서류와 지분에 문제가 생기거나 과제가 끝날 때 정산에 어려움을 겪을 수 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 확인할 다섯 가지</h3>
          <ol>
            <li>“운영사와 이야기 중입니다”라는 말을 들으면 올해 운영사에 남은 추천 자리와 투자 금액, 회사 가치를 확인한다. 투자 뒤 운영사 지분이 30%를 넘는지도 본다.</li>
            <li>“선정되면 8억 원입니다”라는 말이 나오면 현금을 포함해 회사 몫 25%를 2년 동안 낼 수 있는지 묻는다. 일반 트랙의 퇴직연금 도입 가점도 따로 확인한다.</li>
            <li>“떨어지면 어떻게 되나요”라는 질문에는 투자 계약서부터 살핀다. 선정되지 않을 때 상환하거나 지분을 조정할 조항이 없으면 투자금과 지분은 그대로 남는다.</li>
            <li>“투자사에 새 주식을 줍니다”라는 말이 나오면 외부인에게 신주를 줄 근거가 정관에 있는지 본다. 상법 제418조 제2항에서 정관의 근거와 경영상 목적을 요구하기 때문이다.</li>
            <li>“연구비로 장비를 삽니다”라는 제안이 나오면 계획서에 정한 항목과 기준에 드는지 본다. 다른 일에도 쓰는 장비라면 비용을 나눠 계산하는지 확인한다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">같은 지분표를 추천 마감일과 협약일에 다시 계산한다</h3>
          <p className="leading-7">
            추천 마감일부터 협약일까지 지분 요건을 유지해야 한다. 이 기간에 같은 표를 놓고 주주 명부를 기준으로 지분율을 두 번 이상 다시 계산한다. 3절의 조건을 그대로 지킨 표와 협약 전에 운영사가 같은 주당 가격에 6억 원을 더 넣은 표를 비교해 보자.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_TABLE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_TABLE}</code>
          </pre>
          <p className="leading-7">
            창업팀은 69.2%로 하한을 넘지만 운영사는 30.8%로 상한을 벗어났다. 투자금이 더 들어왔어도 선정 요건에 어긋난다. 후속 투자를 협약 뒤로 미루거나 다른 투자자와 나눌 수 있는지 먼저 따져 본다.
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">운영사 지분이 상한을 넘어 탈락한 사례</h3>
          <p className="leading-7">두 번째 표처럼 지분율이 바뀌어 이 회사가 실제로 탈락했다고 하자(가정). 담당자가 어떤 기록을 남길지 따라가 보자.</p>
          <ol>
            <li>평가를 통과했지만 협약 전 서류를 확인할 때 운영사 지분이 상한을 넘었다는 통보를 받았다.</li>
            <li>추천 마감 뒤 운영사의 후속 투자를 받으면서 언제까지 지분 요건을 유지해야 하는지 확인하지 않았다.</li>
            <li>같은 기간에 주식 수나 주주가 또 바뀌었는지 주주 명부를 다시 대조했다. 직원의 주식 보상 행사와 기존 주식 거래도 살폈다.</li>
            <li>이번 회차는 되돌릴 수 없어 다음 회차에 자격을 갖출 수 있을지, 투자 인정 기간 3년이 남을지 다시 계산했다.</li>
            <li>회사는 투자 계약 점검표에 추천 마감일부터 협약일까지 주식 변동을 막는 절차를 넣었다. 이사회 안건마다 지분표도 붙였다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">협약 뒤 2년 동안 확인할 일</h3>
          <ol>
            <li>협약 직후 회사 몫의 현금을 넣을 날짜와 현물로 반영한 연구 인력의 과제 참여율을 계획서와 맞춘다.</li>
            <li>매달 연구비 계좌에서 지출한 건마다 증빙을 붙인다. 과제와 관계없는 지출이 섞이지 않았는지도 살핀다.</li>
            <li>분기마다 직접비와 간접비 잔액을 확인한다. 남은 돈이 회수된다는 전제로 계획을 조정한다.</li>
            <li>연구노트는 연구한 날짜에 맞춰 쓴다. 과제가 끝날 때 몰아서 쓰지 않는다.</li>
            <li>각 단계가 끝난 뒤 3개월 안에 사용실적보고서를 낸다. 정산 결과를 받으면 회수 금액을 확인한다. 기술료는 해당 공고와 협약에서 정한 기간과 상한을 장부에 적는다.</li>
          </ol>
          <p className="leading-7">
            회사가 가진 돈으로 버틸 수 있는 기간인 런웨이를 계산할 때도 두 돈을 구분한다. 정부 몫은 계획에 든 연구 지출만 대신한다. 회사가 부담할 현금은 오히려 지출에 더한다. 이 사례에서 회사가 자유롭게 쓸 수 있는 돈은 투자사에서 받은 2억 원뿐이다.
          </p>
          <p className="leading-7">
            지금까지 협약과 정산에 필요한 절차를 봤다. 선정되지 못하면 어떤 약속과 돈이 남을까? 계산에 쓴 값과 원문에서 미처 확인하지 못한 조건도 구분해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
