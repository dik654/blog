import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BASIS, RENEW } from "./viz/sectionHeads.shorts";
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
        <h2 className="mb-6 text-2xl font-bold">7. 결정 요건과 기한을 어디서 확인할까?</h2>
        <ShortExplainer spec={BASIS} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞서 본 결의 요건과 기한은 주로 상법에서 정한다. 외부감사 기준은 시행령에서, 신고 기한은 세법에서 정한다. 모두 한국 기준이며 2026년 12월 12일 국가법령정보센터에서 법령 본문을 확인했다.
          </p>
        </div>

        <div id="source-resolution" className="scroll-mt-20">
          <CitationBlock source="상법 제368조 제1항, 제434조 (시행 2026.9.10.)" citeKey={1} href="https://www.law.go.kr/법령/상법">
            <q>출석한 주주의 의결권의 3분의 2 이상의 수와 발행주식총수의 3분의 1 이상의 수로써 하여야 한다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              인용한 조문은 정관을 바꾸는 특별결의의 요건이다. 보통결의에는 제368조 제1항에 따라 출석 의결권의 과반수와 발행주식총수의 4분의 1 이상이 찬성해야 한다. 두 조문 모두 출석 기준과 전체 기준을 함께 두고 있어 3절의 회사도 두 기준을 모두 따졌다.
            </p>
            <p className="leading-7">
              두 기준을 함께 두면 몇 사람만 나온 회의에서 회사 전체의 일을 결정하기 어렵다(해석). 보통결의 조문에는 정관에서 달리 정하면 그에 따른다는 단서가 있어 정관에 따라 요건이 바뀔 수 있다.
            </p>
          </div>
        </div>

        <div id="source-small-company" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제383조 제1항·제4항, 제363조 제3항·제4항 (시행 2026.9.10.)" citeKey={2} href="https://www.law.go.kr/법령/상법">
            <q>자본금 총액이 10억원 미만인 회사는 1명 또는 2명으로 할 수 있다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 조 제4항에 따르면 이사가 1~2명인 회사는 신주 발행(제416조)이나 이사의 자기거래 승인 같은 조문에서 이사회를 주주총회로 본다. 제363조에 따라 이런 회사는 소집 통지를 10일 전에 해도 되고 주주 전원이 동의하면 서면결의로 회의를 대신할 수 있다.
            </p>
            <p className="leading-7">
              자본금 10억 원 미만이면 감사를 두지 않을 수도 있다(제409조 제4항). 작은 회사는 형식을 갖추는 부담을 덜고 주주가 직접 결정하도록 했다.
            </p>
          </div>
        </div>

        <div id="source-registration" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제183조, 제317조 제4항, 제423조 제1항, 제635조 제1항 제1호 (시행 2026.9.10.)" citeKey={3} href="https://www.law.go.kr/법령/상법">
            <q>본점의 소재지에서 2주일 내에 변경등기를 하여야 한다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              제183조는 원래 합명회사 조문이다. 제317조 제4항에 따라 주식회사 등기에도 준용한다. 제423조 제1항에 따르면 새 주식을 인수한 사람은 납입기일 다음 날부터 주주의 권리와 의무를 갖는다.
            </p>
            <p className="leading-7">
              제635조 제1항에 따르면 이사 등이 이 편에서 정한 등기를 게을리하면 500만 원 이하의 과태료를 부과한다. 실무에서 자주 놀라는 점은 과태료가 회사에 부과될 거라는 예상과 달리 이사 같은 개인에게 부과된다는 사실이다.
            </p>
          </div>
        </div>

        <div id="source-annual" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제449조, 법인세법 제60조 제1항·제2항 (상법 시행 2026.9.10., 법인세법 시행 2026.7.1.)" citeKey={4} href="https://www.law.go.kr/법령/법인세법">
            이사는 정기총회에 재무제표를 내고 승인을 요구해야 한다. 법인세 신고는 사업연도가 끝난 달의 말일부터 3개월(성실신고확인서 제출 법인은 4개월) 안에 해야 한다. 이때 첨부할 재무제표도 조문에서 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              상법 제449조의2에 따라 정관에 근거가 있고 일정한 요건을 갖추면 예외로 이사회 결의를 거쳐 재무제표를 승인할 수 있다. 이사가 1명인 소규모 회사는 이사회가 없어 주주총회에서 승인받는 것이 기본이다(해석).
            </p>
          </div>
        </div>

        <div id="source-audit" className="mt-8 scroll-mt-20">
          <CitationBlock source="주식회사 등의 외부감사에 관한 법률 시행령 제5조 (시행 2026.5.26.)" citeKey={5} href="https://www.law.go.kr/법령/주식회사등의외부감사에관한법률시행령">
            <q>다음 각 목의 사항 중 2개 이상에 해당하는 회사</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              네 가지 기준은 직전 사업연도 말 자산총액 120억 원 이상, 부채총액 70억 원 이상, 직전 사업연도 매출액 100억 원 이상, 종업원 100명 이상이다. 같은 항에 따라 자산 500억 원 이상이나 매출 500억 원 이상 중 하나만 충족해도 대상이 된다.
            </p>
            <p className="leading-7">
              누가 결정하고 언제까지 등기할지는 상법을 본다. 언제부터 외부감사를 받을지는 시행령을, 언제 신고할지는 세법을 본다. 투자 일정표에는 상법의 기한을 적고 연간 달력에는 세법과 시행령의 기한을 적는다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 대표이사 중임을 결정하고도 대출 서류가 돌아온 이유</h2>
        <ShortExplainer spec={RENEW} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            법 조항을 알아도 서류를 반려당할 수 있다. 주로 누가 결정했는지, 그 결정을 제때 등기했는지가 문제다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 이런 말이 나오면 무엇을 확인할까?</h3>
          <ol>
            <li>“이사회 열어서 처리하죠”라는 제안을 들으면 회사 이사 수부터 확인한다. 이사가 1~2명이면 주주총회가 대신 결정하는 사항인지, 정관에 근거가 있는지 본다.</li>
            <li>“대표님 도장만 받으면 돼요”라는 말을 들으면 중요 자산 처분이나 큰돈을 빌리는 일처럼 이사회 결의가 필요한지, 투자 계약에 따라 투자자의 동의를 받아야 하는지 확인한다.</li>
            <li>“등기는 나중에 하죠”라는 말이 나오면 변경일부터 2주 안에 등기해야 하며 기한을 넘기면 이사 개인에게 과태료가 부과된다는 점을 알린다.</li>
            <li>“투자자가 이사 한 명을 보내겠대요”라는 말을 들으면 이사가 늘어나 이사회 운영 방식도 바뀌는지 확인한다. 새 이사가 회사와 주주 전체를 위해 일할 의무가 투자자의 이익과 충돌하는 안건도 살펴본다.</li>
            <li>“올해 흑자 전환했어요”라는 보고를 받으면 개발비를 자산으로 올려 흑자가 났는지, 다음 해에 외부감사를 받을 기준에 드는지 본다.</li>
            <li>“투자 받으면 감사 받아야 하나요”라는 질문을 받으면 투자 뒤 연말의 자산과 부채, 매출, 직원 수 중 기준에 드는 항목이 두 개 이상인지 센다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">일정표와 등기부를 나란히 놓고 확인한다</h3>
          <p className="leading-7">
            투자를 받을 때마다 일정표 한 장에 날짜를 적고 절차를 마치면 등기부와 주주명부를 같은 표에 놓고 대조한다. 3절의 회사가 계획대로 투자를 받은 일정표와 3년 뒤 은행 대출을 준비하며 만든 대조표를 보자.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_SCHEDULE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_SCHEDULE}</code>
          </pre>
          <p className="leading-7">
            투자를 받을 때는 서류가 모두 맞았다. 그 뒤 이사의 임기가 끝나 정기주주총회에서 같은 사람을 다시 선임하고도 등기를 빠뜨렸다. 외부에서 공개 장부를 보면 대표의 임기가 끝난 회사다.
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">중임 등기를 빠뜨린 원인과 그 뒤에 바꾼 절차</h3>
          <p className="leading-7">위 대조표의 사례가 실제로 일어났다고 하자(가정). 회사가 경위를 파악하고 대책을 마련하는 과정을 따라가 보자.</p>
          <ol>
            <li>은행이 등기부상 대표이사 임기가 끝났다는 이유로 대출 약정 서류를 반려했다.</li>
            <li>3월 28일 정기주주총회에서 중임을 결의하고 의사록까지 만들었지만 등기를 신청할 담당자를 정하지 않았다.</li>
            <li>같은 기간에 있었던 본점 이전과 신주 발행, 임원 사임 등 다른 변경도 등기했는지 등기부와 의사록을 하나씩 대조했다.</li>
            <li>뒤늦게 의사록을 붙여 중임 등기를 신청했다. 과태료 통지가 오면 대표 개인이 내야 한다는 점도 미리 알렸다.</li>
            <li>임원 임기 만료일을 달력에 넣었다. 모든 결의서 양식에 등기가 필요한지, 누가 언제까지 신청할지 적는 칸을 더했다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">시기별로 점검할 일</h3>
          <ol>
            <li>결의할 때마다 이사 수를 기준으로 결정할 기관이 맞는지 확인한다. 정관에 근거가 있는지, 등기 사항이 바뀌는지 살펴보고 바뀐다면 2주 기한과 담당자를 적는다.</li>
            <li>매달 장부를 마감하고 통장 잔액과 맞춘다. 법인 인감을 찍은 기록은 보관자와 승인자가 함께 확인한다.</li>
            <li>이사회가 있는 회사라면 석 달마다 이사가 이사회에 업무 집행 상황을 보고한다(상법 제393조 제4항). 투자자에게도 같은 주기로 보고한다.</li>
            <li>12월부터 3월까지의 일정은 3월 31일 신고일부터 거꾸로 잡는다. 결산하면서 감가상각과 개발비를 어떻게 처리할지 판단하고 정기주주총회에서 승인을 받는다.</li>
            <li>한 해에 한 번 임원 임기 만료일과 외부감사 기준 네 가지를 다시 확인한다. 대상이 될 것 같으면 다음 해 예산에 감사 보수를 넣는다.</li>
          </ol>
          <p className="leading-7">
            도장을 관리할 때도 마찬가지다. 한 사람이 법인 인감과 인감카드, 은행 보안 장치를 모두 갖고 있으면 누가 어떤 문서에 도장을 찍었는지 확인할 길이 없다(경험담). 보관자와 승인자를 나누고 날인 대장에 기록을 남긴다.
          </p>
          <p className="leading-7">
            서류와 숫자만 보고서는 어떤 사실까지 알 수 있을까? 법령에서 정한 요건과 계산을 위한 가정도 구분해 두자.
          </p>
        </div>
      </section>
    </>
  );
}
