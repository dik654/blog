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
        <h2 className="mb-6 text-2xl font-bold">7. 공고와 법령이 각각 정하는 것</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 숫자 가운데 어떤 것은 해마다 바뀌는 공고가 정하고, 어떤 것은 법과 시행령이 정합니다. 출처가 다르면 바뀌는 속도도 다르니 원문 위치로 나눠 둡니다. 모두 한국 기준이며 2026년 12월 12일에 확인했습니다.
          </p>
        </div>

        <div id="source-notice" className="scroll-mt-20">
          <CitationBlock source="중소벤처기업부 공고 제2026-40호 「2026년 팁스(TIPS) 창업기업 지원계획 공고」 (2026.1.26.)" citeKey={1} href="https://www.mss.go.kr/site/smba/ex/bbs/List.do?cbIdx=310">
            일반 트랙 2년 최대 8억 원, 정부 75% 이내와 기관 25% 이상, 운영사 2억 원 이상(비수도권 1억 원 이상), 창업팀 60% 이상, 운영사 30% 이하, 퇴직연금 도입, 선정 뒤 투자 취소 시 지급 중단의 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              자격과 지분 조건, 금액은 모두 이 공고에서 나옵니다. 2025년에는 같은 트랙이 2년 5억 원이었고 2026년에 8억 원으로 올랐습니다. 접수도 수시에서 1·2·3분기 한 번씩으로 바뀌었습니다. 공고 숫자는 해마다 바뀐다는 뜻입니다.
            </p>
            <p className="leading-7">
              같은 공고는 일반 트랙을 마친 회사가 후속 투자를 받으면 최대 15억 원·36개월의 딥테크 트랙으로 이어질 길과, 사업화와 해외 마케팅 같은 연구개발 외 지원도 적습니다. 이 글은 일반 트랙 연구개발비만 따라갑니다.
            </p>
          </div>
        </div>

        <div id="source-innovation-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가연구개발혁신법 제13조·제16조·제32조 (시행 2026.10.2., 제32조 개정분 시행 2027.3.16.)" citeKey={2} href="https://www.law.go.kr/법령/국가연구개발혁신법">
            연구비의 통합정보시스템 사용, 단계 종료 3개월 안의 정산, 성과의 수행기관 소유 원칙, 참여 제한과 제재부가금의 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              제재 숫자는 법 개정으로 바뀝니다. 현행 10년 이내 참여 제한 또는 지급액 5배 이내 제재부가금이, 2027년 3월 16일부터는 20년과 30배로 올라갑니다. 과제를 2027년에 걸쳐 수행하는 회사라면 어느 날의 규칙이 적용되는지 따로 확인합니다.
            </p>
          </div>
        </div>

        <div id="source-innovation-decree" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가연구개발혁신법 시행령 제19조·제26조·제38조·제39조 (시행 2026.7.28.)" citeKey={3} href="https://www.law.go.kr/법령/국가연구개발혁신법시행령">
            기관부담 의무와 미납 시 지급 중지, 정산 회수 대상, 정부납부기술료 2.5%와 상한 10%, 납부 기간 5년 또는 7년의 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              제26조는 직접비 잔액, 기준을 어기고 쓴 금액 전액, 영리기관의 간접비 잔액, 기관부담금 가운데 실제로 내지 않은 금액 상당액을 회수 대상으로 둡니다. 회사 몫 25%를 계획서에만 적고 내지 않으면 그만큼을 돌려줘야 한다는 뜻입니다.
            </p>
            <p className="leading-7">
              기술료 비율은 기업 규모에 따라 중소 2.5%, 중견 5%, 대기업 등 10%이고, 상한도 정부 몫의 10%, 20%, 40%로 올라갑니다. 상한액을 한 번에 내면 매년 매출 자료를 내지 않아도 됩니다(제39조 제3항).
            </p>
          </div>
        </div>

        <div id="source-venture-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 제52조의2 (2026.9.29. 신설, 시행 2027.3.30.)" citeKey={4} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률">
            벤처투자 계약의 불공정한 계약조건 네 가지를 정하고 해당 부분을 무효로 하는 조항입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              운영사 투자 계약에 정부 연구비에서 떨어지면 투자금을 돌려받거나 지분을 조정한다는 조항이 붙는 경우가 있다는 지적이 있습니다. 이런 조항이 이 조문에 해당하는지는 시행 시점과 시행령, 투자 재원에 따라 달라지므로 단정하지 않습니다.
            </p>
          </div>
        </div>

        <div id="source-retirement-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="근로자퇴직급여 보장법 제5조 (시행 2026.9.18.)" citeKey={5} href="https://www.law.go.kr/법령/근로자퇴직급여보장법">
            새로 성립한 사업장이 1년 안에 확정급여형이나 확정기여형 퇴직연금을 설정하게 하는 조항입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              공고의 퇴직연금 필수 조건을 맞추려면 제도를 고르고 근로자 대표의 동의를 받는 시간이 듭니다. 신청 직전에 서두르기보다 투자사와 이야기를 시작할 때 함께 준비하는 편이 일정에 맞습니다.
            </p>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 보입니다. 금액, 지분 선, 자격은 해마다 공고가 정하고, 정산과 기술료와 제재는 법과 시행령이 정합니다. 그래서 공고 숫자는 그해 것으로 다시 읽고, 정산 규칙은 과제 기간 내내 같은 무게로 지킵니다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            제도를 아는 것과 회사가 탈락하지 않는 것은 다른 일입니다. 실제로 걸리는 자리는 대부분 평가가 아니라 그 앞뒤의 서류, 지분, 정산입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">이 말이 나오면 먼저 확인할 것</h3>
          <ol>
            <li>“운영사와 이야기 중입니다” → 그 운영사의 올해 남은 추천 자리, 투자 금액과 회사 가치, 투자 뒤 운영사 지분 합계가 30%를 넘지 않는지 봅니다.</li>
            <li>“선정되면 8억 원입니다” → 회사 몫 25%(현금 포함)를 2년 동안 낼 수 있는지, 퇴직연금이 도입되어 있는지 봅니다.</li>
            <li>“떨어지면 어떻게 되나요” → 투자 계약서에 미선정 시 상환이나 지분 조정 조항이 있는지 봅니다. 없다면 투자금과 지분은 그대로 남습니다.</li>
            <li>“투자사에 새 주식을 줍니다” → 정관에 주주가 아닌 사람에게 신주를 배정할 근거가 있는지 봅니다. 상법 제418조 제2항이 정관 근거와 경영상 목적을 요구하기 때문입니다.</li>
            <li>“연구비로 장비를 삽니다” → 계획서의 항목과 기준에 들어 있는지, 다른 일과 함께 쓰면 나눠 계산하는지 봅니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">지분 요건을 표 하나로 지킵니다</h3>
          <p className="leading-7">
            지분 선은 추천 마감일부터 협약일까지 유지되어야 하므로, 주주 명부를 그 기간에 두 번 이상 같은 표로 다시 계산합니다. 아래는 3절 회사의 정상 표와, 협약 전에 운영사가 6억 원을 같은 한 주 값으로 더 넣은 경우의 표입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_TABLE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_TABLE}</code>
          </pre>
          <p className="leading-7">
            창업팀은 69.2%로 여전히 선 위인데 운영사가 30.8%로 선을 넘었습니다. 돈이 더 들어와 좋은 일처럼 보여도 요건 쪽에서는 탈락 사유입니다. 후속 투자는 협약 뒤로 미루거나 다른 투자자로 나누는 것을 먼저 따져 봅니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 번의 탈락을 끝까지 따라가는 기록</h3>
          <p className="leading-7">위의 고장 표가 실제 탈락이 되었다고 가정하고 한 줄씩 적어 봅니다(가정).</p>
          <ol>
            <li>증상: 평가를 통과했는데 협약 전 서류 확인에서 운영사 지분 합계 초과 통보를 받았습니다.</li>
            <li>원인: 추천 마감 뒤 운영사의 후속 투자를 받으며 지분 요건 기간을 확인하지 않았습니다.</li>
            <li>격리: 같은 기간에 주식이 바뀐 다른 일(직원 주식 보상 행사, 기존 주식 거래)이 더 있는지 주주 명부를 다시 대조했습니다.</li>
            <li>복구: 이번 회차는 되돌릴 수 없어 다음 접수 회차의 자격과 투자 인정 기간 3년이 남는지부터 다시 계산했습니다.</li>
            <li>재발 방지: 투자 계약 체크리스트에 추천 마감일부터 협약일까지 주식 변동 금지 확인을 넣고, 이사회 안건마다 지분 표를 붙였습니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">협약 뒤 2년 동안의 점검표</h3>
          <ol>
            <li>협약 직후: 회사 몫 현금을 넣을 날짜와 현물로 잡은 사람의 참여율을 계획서와 맞춥니다.</li>
            <li>매달: 연구비 계좌 지출마다 증빙을 붙이고, 과제와 상관없는 지출이 섞이지 않았는지 봅니다.</li>
            <li>매 분기: 남은 직접비와 간접비를 보고, 남길 돈이 회수된다는 전제로 계획을 조정합니다.</li>
            <li>연구 기록: 연구노트를 날짜에 맞춰 쓰고, 끝에 몰아 쓰지 않습니다.</li>
            <li>종료 뒤 3개월: 정산 자료를 내고 회수 금액을 확인합니다. 제품 매출이 시작되면 기술료 기간과 상한을 장부에 적어 둡니다.</li>
          </ol>
          <p className="leading-7">
            런웨이를 계산할 때도 두 돈을 나눕니다. 정부 몫은 계획된 연구 지출만 대신하고, 회사 몫 현금은 오히려 지출에 더합니다. 투자사의 2억 원만 회사가 자유롭게 쓰는 돈으로 셉니다.
          </p>
          <p className="leading-7">
            지키는 쪽의 원문과 절차는 여기까지입니다. 마지막 절은 이 흐름이 답하지 못하는 경계와 이 글의 숫자를 어디까지 믿어도 되는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
