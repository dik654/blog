import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SOURCE, RECORD } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_CALENDAR = `# 공공 사업 담보·기한 달력 (예시 출력) — 5억 원 구축 사업
항목              금액/기한           근거                 상태
입찰보증금         2,500만 원          시행령 제37조 5%      보증서 제출
계약보증금         5,000만 원          시행령 제50조 10%     보증서 제출
하도급 계획        2.25억 원 이하       SW 진흥법 제51조      1.8억 원 계획   통과
지연 기록          기관 탓 10일         시행령 제74조 ①       회의록 2건 첨부
지체상금 셈        62.5만 원 20일분     시행규칙 제75조       1,250만 원
검사 기한          완료 통지 + 14일      시행령 제55조         달력 등록
지급 기한          청구 + 5일(영업일)    시행령 제58조         달력 등록
하자보수보증금      1,500만 원(3%)       시행령 제62조         지급 전 제출 예정`;

const FAULT_CALENDAR = `# 같은 달력, 기록과 서면 요청이 빠진 경우 (예시 출력)
항목              금액/기한           근거                 상태
지연 기록          기관 탓 10일         시행령 제74조 ①       기록 없음        경고
지체상금 셈        62.5만 원 30일분     시행규칙 제75조       1,875만 원       +625만 원
범위 변경          화면 추가 요청        SW 진흥법 제50조      구두 합의만      대가 근거 없음
보증 한도          남은 한도 3,000만 원  (보증기관 약정)        하자 1,500만 원 + 새 입찰 2,500만 원 → 부족
→ 지연 근거와 범위 변경을 서면으로 다시 남기고, 새 입찰 전에 보증 한도를 확인`;

/** 본문 대응: 5(source) → 6(operations). 원문은 조항 위치와 확인일로 적고, 적용은 3절의 5억 원 사업(가정)에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 금액과 기한은 어느 법령에서 확인할까?</h2>
        <ShortExplainer spec={SOURCE} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞서 사용한 숫자는 법률과 시행령, 시행규칙, 계약예규, 기관의 세부기준과 고시에서 가져왔다. 근거에 따라 바뀌는 주기와 확인할 곳도 다르다. 다음은 2026년 12월 12일에 확인한 한국 기준이다.
          </p>
        </div>

        <div id="source-contract-decree" className="scroll-mt-20">
          <CitationBlock source="국가를 당사자로 하는 계약에 관한 법률 시행령 제26조·제37조·제43조·제50조·제55조·제58조·제62조·제74조·제75조 (시행 2026.12.10., 대통령령 제36927호)" citeKey={1} href="https://www.law.go.kr/법령/국가를당사자로하는계약에관한법률시행령">
            수의계약 금액 구간과 인증·지정 사유, 보증금 비율(입찰 5%, 계약 10%, 하자 2~10%)을 정한다. 검사 14일, 지급 5일, 기성 30일과 지체상금 상한 30%, 해지 여부를 판단할 기준의 근거다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 글에 나오는 숫자 대부분이 이 시행령에서 나온다. 제26조 제1항은 경쟁 없이 계약하는 사유를 열거한다. 제2항에 따르면 인증 제품의 수의계약은 유효기간 안에서 최대 6년까지 가능하다. 매출 계획을 세울 때 인증 만료일을 살피는 이유다.
            </p>
            <p className="leading-7">
              제74조에서는 계약금액과 비율, 지체일수로 지체상금을 계산한다. 이미 검사하고 인수한 부분은 금액에서 빼고(제2항), 회사 책임이 없는 날도 지연일에서 뺀다(제1항). 제75조 제2항에 따라 지체상금이 계약보증금에 해당하는 금액에 이르면 해지 여부를 판단한다.
            </p>
          </div>
        </div>

        <div id="source-contract-rule" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가를 당사자로 하는 계약에 관한 법률 시행규칙 제75조 (시행 2026.12.10., 재정경제부령 제59호)" citeKey={2} href="https://www.law.go.kr/법령/국가를당사자로하는계약에관한법률시행규칙">
            하루 지체상금률은 공사 1,000분의 0.5, 물품 1,000분의 0.75(소프트웨어 물품·용역 일괄 입찰 포함), 용역 1,000분의 1.25다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 소프트웨어 일이라도 물품과 용역을 한꺼번에 입찰하면 물품 비율을 적용한다. 구축 용역이면 용역 비율을 적용한다. 계약서에 적힌 계약 종류에 따라 하루 지체상금이 달라진다.
            </p>
          </div>
        </div>

        <div id="source-negotiation" className="mt-8 scroll-mt-20">
          <CitationBlock source="(계약예규) 협상에 의한 계약체결기준 제7조·제8조 (시행 2026.1.2., 재정경제부계약예규 제40호), 조달청 협상에 의한 계약 제안서평가 세부기준 제9조" citeKey={3} href="https://www.law.go.kr/행정규칙/협상에의한계약체결기준">
            협상적격자의 기술 점수 85% 이상 기준과 배점의 ±20점 조정, 조달청 세부기준의 정량 평가 20점 이하를 정한 근거다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              기술과 가격의 기본 배점은 예규 별표에 나온다. 2차 자료에 따르면 일반 용역에는 80 대 20, 소프트웨어·정보화 사업에는 90 대 10을 널리 쓴다. 이번에는 별표 원문을 열어 보지 못해 이 글에서 90점은 가정으로만 쓴다.
            </p>
          </div>
        </div>

        <div id="source-sw-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="소프트웨어 진흥법 제49조·제50조·제51조 (시행 2025.4.23., 제50조 개정분 시행 2027.2.12.)" citeKey={4} href="https://www.law.go.kr/법령/소프트웨어진흥법">
            소프트웨어 사업에서 협상 방식을 우선 적용하고 과업심의위원회를 두며 사업자가 개최를 요청할 수 있는 근거다. 물품 구매액을 뺀 사업금액의 50%를 넘겨 하도급하는 것도 금지한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              2026년 8월 11일 개정한 제50조는 2027년 2월 12일부터 시행한다. 기관은 심의 결과를 반영할 재원을 확보해야 한다. 과업을 변경할 가능성이 높은 사업에서는 설계 완료 등 정해진 단계에 위원회를 열어야 한다. 2027년에 걸친 사업에는 언제 시행하는 조문이 적용되는지 따로 확인한다.
            </p>
          </div>
        </div>

        <div id="source-procurement-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="조달사업에 관한 법률 제26조·제27조 (시행 2026.9.11., 법률 제21420호), 클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률 제20조 (시행 2025.10.1.)" citeKey={5} href="https://www.law.go.kr/법령/조달사업에관한법률">
            우수조달물품과 혁신제품 지정, 구매 담당자의 손실 책임 면제(제27조 제4항), 디지털서비스 선정과 수의계약·카탈로그 계약의 근거다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              디지털서비스에는 클라우드 서비스와 이를 지원하는 컨설팅, 운영관리, 이전 서비스가 포함된다. 클라우드 융합 서비스도 대상이다. 선정되면 기관이 이용지원시스템에서 골라 사는 카탈로그 방식으로 팔 수 있다.
            </p>
            <p className="leading-7">
              혁신제품 운영의 세부 사항은 2026년 2월 3일 시행한 조달청고시 제2026-19호에서 정한다. 수의계약 기본 3년에 최대 3년 연장, AI 전용 평가 트랙, 외국산 직접재료비 50% 초과 시 지정 제한은 2차 기사에서만 확인했다. 고시 원문과는 대조하지 못했다.
            </p>
            <p className="leading-7">
              금액 구간과 담보 비율, 기한은 시행령에서 정해 쉽게 바뀌지 않는다. 반면 배점과 인증 운영의 세부 사항은 예규와 고시에서 정해 더 자주 바뀐다. 그래서 사업마다 공고문과 그때의 예규를 다시 읽는다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 지연 기록과 보증 한도를 놓치면 생기는 일</h2>
        <ShortExplainer spec={RECORD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            공공 사업에서는 평가 전부터 어떤 방식으로 계약할지 살펴야 한다. 사업을 시작한 뒤에는 지연 기록을 놓치거나 보증 한도가 모자라 손해를 보는 경우가 많다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 이런 말이 나오면 무엇을 확인할까?</h3>
          <ol>
            <li>“조달 들어가 봐요”라는 제안이 나오면 경쟁 입찰과 금액에 따른 수의계약, 인증·지정, 디지털서비스 카탈로그 가운데 어떤 방식을 쓸지 정한다. 방식마다 준비할 것과 걸리는 시간이 크게 다르다.</li>
            <li>“이 제안요청서 우리가 할 수 있어요”라는 말을 들으면 참가 자격 제한과 정량 평가에서 요구하는 실적, 하도급 50% 한도와 지체상금률을 먼저 본다.</li>
            <li>“낙찰되면 보증서 내면 돼요”라는 말을 들으면 보증 기관의 남은 한도 안에서 입찰과 계약, 하자 담보를 모두 마련할 수 있는지 확인한다.</li>
            <li>“범위가 늘었어요”라는 보고를 받으면 과업심의위원회 개최를 서면으로 요청했는지 본다. 말로만 합의한 추가 작업은 대가를 받기 어렵다.</li>
            <li>“금액을 둘로 나눠 수의계약으로 하자고 하네요”라는 말을 들으면 분할 발주가 감사 지적 대상이라는 점을 떠올린다. 공급사도 받아들이지 않는 편이 안전하다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">여러 사업의 담보와 기한을 한 달력에 모은다</h3>
          <p className="leading-7">
            담보와 기한은 사업마다 따로 생기므로 한 표에 모아 매주 확인한다. 3절의 5억 원 사업을 계획대로 진행한 경우와 기록도 남기지 않고 서면 요청도 빠뜨린 채 새 입찰이 겹친 경우를 비교해 보자.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_CALENDAR}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_CALENDAR}</code>
          </pre>
          <p className="leading-7">
            두 번째 달력에는 문제가 세 가지다. 기관이 지연을 일으켰다는 기록이 없어 회사가 625만 원을 더 낸다. 추가로 개발한 화면의 대가를 받을 근거도 없다. 하자 담보와 새 입찰 담보를 합치면 남은 보증 한도 3,000만 원을 넘는다(한도는 가정).
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">회사가 지체상금을 더 내고 추가 작업의 대가도 받지 못한 사례</h3>
          <p className="leading-7">두 번째 달력의 문제가 실제 손해로 이어졌다고 하자(가정). 회사는 원인을 찾고 다른 사업에서 반복하지 않도록 다음과 같이 기록했다.</p>
          <ol>
            <li>준공 정산에서 지체상금 1,875만 원이 빠졌다. 추가 화면을 개발한 대가는 받지 못했다.</li>
            <li>기관이 자료를 늦게 준 일과 화면을 더 만들어 달라는 요청을 메신저와 말로만 주고받았다.</li>
            <li>다른 공공 사업에도 같은 방식으로 처리한 변경과 지연이 있는지 사업별 회의록을 다시 대조했다.</li>
            <li>진행 중인 사업에서는 지연 사유와 범위 변경을 공문으로 다시 남겼다. 과업심의위원회 개최도 서면으로 요청했다.</li>
            <li>고객 요청은 하루 안에 공문이나 회의록으로 남기기로 했다. 영업 절차에 입찰 전 보증 한도를 확인하는 단계도 넣었다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">입찰 전부터 사업을 끝낼 때까지 확인할 일</h3>
          <ol>
            <li>입찰 전에는 계약 방식을 정하고 참가 자격과 인증 유효기간, 보증 한도와 하도급 계획을 확인한다.</li>
            <li>제안서를 쓸 때는 기술 점수의 하한을 먼저 충족하고 가격은 이익이 남는 선에서 정한다.</li>
            <li>계약 직후 지체상금률과 계약 기간, 검사 방식, 하자 담보 비율과 책임 기간을 달력에 적는다.</li>
            <li>일을 진행하는 동안 매주 기관 때문에 생긴 지연과 범위 변경을 서면으로 남긴다. 범위가 늘면 위원회 개최를 요청한다.</li>
            <li>일을 끝내면 완료 통지일을 적고 검사 14일과 지급 5일을 센다. 하자 담보는 대금을 받기 전에 낸다.</li>
          </ol>
          <p className="leading-7">
            공공 사업 대금은 청구한 뒤 비교적 빨리 들어온다. 다만 담보가 보증 한도를 차지하고 검사에서 지적한 사항을 고치는 데 시간이 걸리면 입금도 늦어진다. 그래서 현금 계획을 세울 때는 매출이 생긴 날보다 완료 통지일과 검사일을 기준으로 입금일을 잡는다.
          </p>
          <p className="leading-7">
            수의계약 요건을 갖추면 얼마나 오래 경쟁 없이 계약할 수 있을까? 각 금액과 기한을 어디까지 적용할 수 있는지도 구분해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
