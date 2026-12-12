import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_SCHEDULE = `# 시리즈 A 서류 일정표 (예시 출력) — 3절 회사, D = 납입기일
날짜      할 일                              근거                 상태
D-14     정관 변경 서면결의 (제3자 배정 근거)     특별결의 · 전원 서면   완료
D-7      신주 발행 서면결의 (100,000주)        이사 1명 → 주주총회    완료
D-3      투자 계약 서명 · 법인 인감 날인                              완료
D        주금 납입 20억 원                                          완료
D+1      투자자가 주주가 됨                                          확인
D+10     변경등기 신청 (자본금 1.5억 원)        2주 안                완료
D+12     주주명부 300,000주 · 투자자 보고                             완료
→ 등기부, 주주명부, 자본금표의 주식 수 일치`;

const FAULT_SCHEDULE = `# 등기부와 내부 기록 대조 (예시 출력) — 3년 뒤 대출 서류 준비 중
항목              등기부              내부 기록                 판정
대표이사 A 임기     3년 전 취임         3월 28일 정기주총 중임 결의   등기 안 됨
등기 기한          -                  4월 11일                  41일 경과
발행주식총수        300,000주          300,000주                 일치
→ 은행이 임원 임기 만료로 서류 반려, 대표이사 개인 과태료 대상(500만 원 이하)`;

/** 본문 대응: 5(source) → 6(operations). 원문 문구는 국가법령정보센터 본문 저장본에서 확인한 것만 짧게 인용하고, 적용은 3절의 회사에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 상법과 시행령이 정하는 문턱과 기한</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 문턱과 기한은 대부분 상법이 정하고, 외부감사 기준은 시행령이, 신고 기한은 세법이 정합니다. 모두 한국 기준이며 2026년 12월 12일에 국가법령정보센터 본문으로 확인했습니다.
          </p>
        </div>

        <div id="source-resolution" className="scroll-mt-20">
          <CitationBlock source="상법 제368조 제1항, 제434조 (시행 2026.9.10.)" citeKey={1} href="https://www.law.go.kr/법령/상법">
            <q>출석한 주주의 의결권의 3분의 2 이상의 수와 발행주식총수의 3분의 1 이상의 수로써 하여야 한다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              인용한 문구는 정관 변경의 특별결의입니다. 보통결의는 제368조 제1항이 출석 의결권의 과반수와 발행주식총수의 4분의 1 이상으로 정하고, 두 조문 모두 출석 기준과 전체 기준을 함께 둡니다. 3절의 회사가 두 기준을 모두 센 이유입니다.
            </p>
            <p className="leading-7">
              두 기준을 함께 두는 것은 몇 사람만 나온 회의가 회사 전체의 일을 정하지 못하게 하려는 장치로 읽힙니다(해석). 보통결의 조문에는 정관에 다른 정함이 있으면 그에 따른다는 단서가 있어, 정관이 문턱을 바꿀 수 있습니다.
            </p>
          </div>
        </div>

        <div id="source-small-company" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제383조 제1항·제4항, 제363조 제3항·제4항 (시행 2026.9.10.)" citeKey={2} href="https://www.law.go.kr/법령/상법">
            <q>자본금 총액이 10억원 미만인 회사는 1명 또는 2명으로 할 수 있다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 조 제4항은 이사가 1~2명인 회사에서 신주 발행(제416조), 이사의 자기거래 승인 같은 조문의 이사회를 주주총회로 본다고 정합니다. 제363조는 이런 회사의 소집 통지를 10일 전으로 줄이고, 주주 전원이 동의하면 서면결의로 갈음하게 합니다.
            </p>
            <p className="leading-7">
              감사도 자본금 10억 원 미만이면 두지 않을 수 있습니다(제409조 제4항). 작은 회사가 형식을 갖추느라 멈추지 않게 하되, 그 대신 주주에게 결정을 돌려보내는 구조입니다.
            </p>
          </div>
        </div>

        <div id="source-registration" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제183조, 제317조 제4항, 제423조 제1항, 제635조 제1항 제1호 (시행 2026.9.10.)" citeKey={3} href="https://www.law.go.kr/법령/상법">
            <q>본점의 소재지에서 2주일 내에 변경등기를 하여야 한다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              제183조는 원래 합명회사 조문이지만 제317조 제4항이 주식회사 등기에 준용합니다. 제423조 제1항은 새 주식을 인수한 사람이 납입기일의 다음 날부터 주주의 권리의무를 가진다고 정합니다.
            </p>
            <p className="leading-7">
              제635조 제1항은 이사 등이 이 편에서 정한 등기를 게을리하면 500만 원 이하 과태료를 매깁니다. 과태료를 받는 쪽이 회사가 아니라 이사 같은 사람으로 적혀 있다는 점이 실무에서 가장 자주 놀라는 대목입니다.
            </p>
          </div>
        </div>

        <div id="source-annual" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제449조, 법인세법 제60조 제1항·제2항 (상법 시행 2026.9.10., 법인세법 시행 2026.7.1.)" citeKey={4} href="https://www.law.go.kr/법령/법인세법">
            이사가 재무제표를 정기총회에 내고 승인을 요구하게 하는 조항과, 사업연도가 끝난 달의 말일부터 3개월(성실신고확인서 제출 법인은 4개월) 안에 법인세를 신고하게 하고 첨부 재무제표를 정하는 조항입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              상법 제449조의2는 정관과 일정 요건을 갖추면 이사회 결의로 재무제표를 승인할 수 있게 하는 예외를 둡니다. 그래도 이사가 1명인 소규모 회사는 이사회가 없어 주주총회 승인이 기본 경로가 됩니다(해석).
            </p>
          </div>
        </div>

        <div id="source-audit" className="mt-8 scroll-mt-20">
          <CitationBlock source="주식회사 등의 외부감사에 관한 법률 시행령 제5조 (시행 2026.5.26.)" citeKey={5} href="https://www.law.go.kr/법령/주식회사등의외부감사에관한법률시행령">
            <q>다음 각 목의 사항 중 2개 이상에 해당하는 회사</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              네 목은 직전 사업연도 말 자산총액 120억 원 이상, 부채총액 70억 원 이상, 직전 사업연도 매출액 100억 원 이상, 종업원 100명 이상입니다. 같은 항은 자산 500억 원 이상이나 매출 500억 원 이상이면 하나만으로 대상으로 둡니다.
            </p>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 보입니다. 누가 정하고 언제까지 올리는지는 상법이, 언제 외부의 눈이 붙는지는 시행령이, 언제 신고하는지는 세법이 정합니다. 그래서 투자 일정표에는 상법 기한을, 연간 달력에는 세법과 시행령 기한을 적습니다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 회의에서 먼저 확인할 것과 실제로 걸리는 자리</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            조문을 아는 것과 서류가 반려되지 않는 것은 다른 일입니다. 실제로 걸리는 자리는 대부분 결정 자체가 아니라 누가 결정했는지, 그리고 그것을 제때 올렸는지입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">이 말이 나오면 먼저 확인할 것</h3>
          <ol>
            <li>“이사회 열어서 처리하죠” → 우리 회사 이사가 몇 명인지 봅니다. 1~2명이면 이사회가 아니라 주주총회가 정하고, 정관에 그 사항의 근거가 있는지도 봅니다.</li>
            <li>“대표님 도장만 받으면 돼요” → 중요 자산 처분이나 큰 차입처럼 이사회 결의 사항인지, 투자 계약상 투자자 동의 사항인지 봅니다.</li>
            <li>“등기는 나중에 하죠” → 변경일부터 2주 기한이 있고, 과태료는 이사 개인에게 나온다는 점을 말합니다.</li>
            <li>“투자자가 이사 한 명을 보내겠대요” → 이사가 늘면 이사회 운영 방식이 바뀌는지, 그 이사가 회사와 주주 전체를 위해 일할 의무와 투자자 이익이 부딪히는 안건이 무엇인지 봅니다.</li>
            <li>“올해 흑자 전환했어요” → 개발비 자산화로 만든 흑자인지, 다음 해 외부감사 기준을 넘는지 봅니다.</li>
            <li>“투자 받으면 감사 받아야 하나요” → 투자 뒤 연말의 자산, 부채, 매출, 직원 수 가운데 두 개가 기준을 넘는지 셉니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">서류 일정표를 등기부와 맞춥니다</h3>
          <p className="leading-7">
            투자 하나마다 일정표를 한 장 만들고, 끝나면 등기부와 주주명부를 같은 표로 대조합니다. 아래는 3절 회사의 정상 일정표와, 3년 뒤 은행 대출을 준비하다 발견한 대조표입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_SCHEDULE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_SCHEDULE}</code>
          </pre>
          <p className="leading-7">
            투자 날의 서류는 모두 맞았는데, 이사 임기가 끝나 정기주주총회에서 다시 선임한 일을 등기하지 않았습니다. 결정은 했지만 공개 장부에 올리지 않았으니 바깥에서 보면 대표의 임기가 끝난 회사입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 번의 누락을 끝까지 따라가는 기록</h3>
          <p className="leading-7">위의 대조표가 실제로 일어났다고 가정하고 한 줄씩 적어 봅니다(가정).</p>
          <ol>
            <li>증상: 은행이 대출 약정 서류를 받고 등기부상 대표이사 임기가 끝났다며 반려했습니다.</li>
            <li>원인: 3월 28일 정기주주총회에서 중임을 결의하고 의사록까지 만들었지만, 등기 신청을 맡은 사람이 정해져 있지 않았습니다.</li>
            <li>격리: 같은 기간의 다른 변경(본점 이전, 새 주식, 임원 사임)도 등기되었는지 등기부와 의사록을 하나씩 대조했습니다.</li>
            <li>복구: 지금이라도 의사록을 붙여 중임 등기를 신청하고, 과태료 통지가 오면 대표 개인이 낼 것을 미리 알렸습니다.</li>
            <li>재발 방지: 임원 임기 만료일을 달력에 넣고, 모든 결의서 양식에 등기 필요 여부와 담당자, 기한 칸을 붙였습니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">기간별 점검표</h3>
          <ol>
            <li>결의할 때마다: 결정 기관이 맞는지(이사 수), 정관 근거가 있는지, 등기 사항이 바뀌는지, 바뀌면 2주 기한과 담당자를 적습니다.</li>
            <li>매달: 장부를 닫고 통장과 맞춥니다. 법인 인감 날인 대장을 보관자와 승인자가 함께 봅니다.</li>
            <li>석 달마다: 이사회가 있는 회사라면 이사가 업무 집행 상황을 이사회에 보고합니다(상법 제393조 제4항). 투자자 보고도 같은 주기로 맞춥니다.</li>
            <li>12월부터 3월까지: 결산, 감가상각과 개발비 판단, 정기주주총회 승인, 3월 31일 신고를 거꾸로 세어 일정을 잡습니다.</li>
            <li>한 해에 한 번: 임원 임기 만료와 외부감사 기준 네 가지를 다시 셉니다. 기준을 넘을 것 같으면 감사 보수를 다음 해 예산에 넣습니다.</li>
          </ol>
          <p className="leading-7">
            도장도 같은 원리로 지킵니다. 법인 인감, 인감카드, 은행 보안 장치를 한 사람이 모두 들고 있으면 누가 무엇에 찍었는지 확인할 길이 없습니다(경험담). 보관자와 승인자를 나누고 날인 대장을 남깁니다.
          </p>
          <p className="leading-7">
            지키는 쪽의 원문과 절차는 여기까지입니다. 마지막 절은 이 흐름이 답하지 못하는 경계와, 이 글의 숫자를 어디까지 믿어도 되는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
