import { CASE } from "./viz/checkpoints.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RULES, CLOSE } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_TABLE = `# 시리즈 A 마감 지분표 (예시 출력) — 완전희석 기준, 회사·투자자 같은 파일
주주            주식 수       지분      비고
창업자 A        450,000      31.5%
창업자 B        450,000      31.5%
엔젤            100,000       7.0%
직원 몫(풀)     142,857      10.0%    투자 전 주식 수에 포함
시리즈 A        285,714      20.0%    한 주 7,000원, 20억 원
전체          1,428,571
→ 납입 금액 ÷ 한 주 값 = 발행 주식 수 일치`;

const FAULT_TABLE = `# 같은 라운드, 마감 전날 두 파일을 맞춰 본 결과 (예시 출력)
항목              회사 파일      투자자 파일    차이
투자 전 주식 수    1,000,000      1,142,857     풀 포함 여부
한 주 값            8,000원        7,000원
발행 주식 수        250,000        285,714      35,714주
창업자 A 지분        36.0%          31.5%       4.5%p
→ 이사회 결의안의 발행 주식 수를 확정할 수 없음`;

/** 본문 대응: 5(source) → 6(operations). 원문은 조항 위치와 확인일로 적고, 적용은 3·6절의 회사(80억 원·20억 원, 풀 10%)에 한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 상법과 벤처투자 법령은 투자 조건을 어디까지 정할까?</h2>
        <ShortExplainer spec={RULES} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            주당 가격과 직원 몫의 포함 시점, 우선 회수 배수는 계약에서 정한다. 법은 신주를 줄 근거와 투자 방식별 기본 요건을 정한다. 여기서 인용한 내용은 모두 한국 기준으로 2026년 12월 12일에 확인했다.
          </p>
        </div>

        <div id="source-third-party" className="scroll-mt-20">
          <CitationBlock source="상법 제418조 제2항 (시행 2026.9.10.)" citeKey={1} href="https://www.law.go.kr/법령/상법">
            주주가 아닌 사람에게 신주를 배정하려면 정관에 근거가 있어야 한다. 신기술 도입이나 재무구조 개선 등 회사의 경영상 목적을 위해 필요한 경우여야 한다는 조항이다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              2절에서 돈을 받기 전에 정관을 확인하는 이유가 이 조항에 있다. 정관에 근거가 없으면 주주총회 특별결의로 정관부터 바꿔야 해 납입일보다 앞서 일정을 잡는다. 결의와 등기 절차는 회사의 의사결정과 등기를 다룬 글에서 따로 본다.
            </p>
          </div>
        </div>

        <div id="source-class-shares" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제345조·제346조 (시행 2026.9.10.)" citeKey={2} href="https://www.law.go.kr/법령/상법">
            제345조는 주주가 상환을 청구하는 경우를 포함해 상환주식의 근거를 정한다. 제346조는 다른 종류의 주식으로 바꿀 수 있는 전환주식의 근거다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              상환전환우선주는 이 두 조항을 한 종류의 주식에 함께 적용한다. 상법에서는 배당가능이익의 범위에서만 상환할 수 있다. 4절에서 적자 회사의 투자자가 상환권으로 현금을 받기 어려울 수 있다고 설명한 근거다. 우선 회수 배수와 참가 여부는 법에 일률적인 값이 없고 정관과 투자 계약에서 정한다.
            </p>
          </div>
        </div>

        <div id="source-bonds" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제513조·제516조의2 (시행 2026.9.10.)" citeKey={3} href="https://www.law.go.kr/법령/상법">
            전환사채(제513조)와 신주인수권부사채(제516조의2)를 발행할 수 있는 근거다. 사채에 주식으로 전환할 권리나 새 주식을 살 권리를 붙이는 방식을 정한다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              두 사채는 전환이나 권리 행사가 있기 전까지 주식으로 지분표에 나타나지 않는다. 그래서 완전희석 주식 수에 포함할지 계약에서 따로 정한다. 상장사의 전환가 조정 하한과 같은 규칙은 비상장 회사의 계약과 다르다.
            </p>
          </div>
        </div>

        <div id="source-venture-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 제2조제1호 라목·마목 (시행 2026.7.1.)" citeKey={4} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률">
            투자의 정의에 <q>투자금액의 상환만기일이 없고 이자가 발생하지 아니하는 계약</q>인 조건부지분인수계약(라목)과 조건부지분전환계약(마목)을 포함한 조항이다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 조항에 따라 나중에 지분을 정하는 계약도 벤처투자 법령상 투자로 인정된다. 같은 법 제52조의2는 2026년 9월 29일에 신설됐다. 2027년 3월 30일부터 불공정한 투자 계약조건을 무효로 하는 조항이다. 적용 범위는 투자 계약 조항을 다룬 글에서 살핀다.
            </p>
          </div>
        </div>

        <div id="source-venture-rule" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 시행규칙 제3조·제3조의2" citeKey={5} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률시행규칙">
            조건부지분인수계약은 투자금을 먼저 지급하고 후속 투자 때의 기업가치에 연동한다. 회사가 계약 당사자가 되고 주주 전원이 동의해야 한다. 나중에 자본을 바꾸는 계약을 맺을 때는 상대방에게 문서로 알린다. 조건부지분전환계약은 후속 투자가 있으면 무담보 전환사채를 발행하고 없으면 원리금을 갚는 조건이다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              주주가 많은 회사는 모두의 동의를 얻기 어려워 이 계약을 쓰기 힘들 수 있다. 상한과 할인율, 전환 산식은 시행규칙에 정해진 값이 없다. 4절의 계산을 실제로 적용하려면 계약에서 어떻게 정했는지 다시 살핀다.
            </p>
            <p className="leading-7">
              법에서 누가 어떤 근거로 주식과 사채를 받을 수 있는지 확인한다. 몇 주를 얼마에 받고 매각 대금은 누가 먼저 받는지는 계약에서 찾는다. 결국 희석을 계산하는 데 필요한 값은 대부분 계약서와 지분표에 있다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 같은 80억 원에 합의해도 발행할 주식 수가 어긋나는 이유</h2>
        <ShortExplainer spec={CLOSE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            계산법을 알아도 마감 전날 두 지분표가 다를 수 있다. 회사 가치에 합의하고도 몇 주로 나눌지 다르게 이해하거나 그사이 주식 수가 달라져 문제가 생기는 경우가 많다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회의에서 이런 말을 들으면 무엇을 확인할까?</h3>
          <ol>
            <li>“프리 80억이요”라는 말이 나오면 프리머니와 포스트머니 중 어느 쪽인지 묻는다. 완전희석 기준인지, 직원 몫을 투자 전에 넣는지도 확인한다.</li>
            <li>“주당 얼마에 들어갑니다”라고 하면 같은 파일에서 기준 주식 수를 확인한다. 미발행 스톡옵션과 나중에 지분을 정하는 계약, 전환사채 전환분을 셌는지도 살핀다.</li>
            <li>“나중 지분 계약으로 받자”라는 제안에는 상한과 할인율, 지금 주주 구성으로 전원 동의를 받을 수 있는지, 앞서 같은 계약으로 받은 돈이 얼마인지 확인한다.</li>
            <li>“우선주로 들어온대요”라는 말을 들으면 상환 시작일과 이율, 전환 비율을 조정하는 조건과 하한, 우선 회수 배수와 참가 여부를 확인한다.</li>
            <li>“전환사채로 버티자”라는 말이 나오면 만기와 이자, 전환가 조정 조건부터 본다. 전환하지 않았을 때 만기에 갚을 현금이 있는지도 확인한다.</li>
            <li>“기존 주식도 같이 사겠대요”라는 말을 들으면 돈은 회사에 들어가는 돈이 아니라 주식을 판 사람이 받는다는 점을 짚는다. 다른 주주의 우선매수권과 동의권, 거래 가격이 세금에 미치는 영향도 확인한다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">회사와 투자자가 같은 지분표를 쓴다</h3>
          <p className="leading-7">
            회사와 투자자가 각자 엑셀 파일을 만들면 같은 조건 요약서를 읽고도 다른 값이 나올 수 있다. 6절의 조건대로 마감한 표와 마감 전날 직원 몫을 넣었는지에 따라 두 파일이 달라진 표를 비교해 보자.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_TABLE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_TABLE}</code>
          </pre>
          <p className="leading-7">
            회사는 주당 8,000원으로, 투자자는 7,000원으로 계산해 발행할 주식 수가 35,714주 차이 났다. 둘 다 프리머니 80억 원에 합의했지만 분모가 달랐다. 조건 요약서를 받을 때 표를 한 파일에 만들었다면 협상 첫날 차이를 발견할 수 있었다.
          </p>

        </div>
        <ShortExplainer spec={CASE} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">발행할 주식 수가 달라 마감이 늦어진 사례</h3>
          <p className="leading-7">두 표의 차이 때문에 실제로 마감이 늦어졌다면 어떤 기록이 남을까? 다음은 그 과정을 적은 예다(가정).</p>
          <ol>
            <li>납입 전날 이사회 결의안에 적힌 발행 주식 수가 투자자의 파일과 달라 결의를 미뤘다.</li>
            <li>조건 요약서에는 프리머니에 직원 몫을 포함한다고 적혀 있었는데 회사는 기존 1,000,000주만 분모에 넣었다.</li>
            <li>같은 기간에 바뀐 주식이 더 있는지 주주 명부와 계약 목록을 대조했다. 나중에 지분을 정하는 계약과 전환사채, 마감 전에 부여한 스톡옵션을 다시 확인했다.</li>
            <li>투자자와 기준을 맞춰 주당 7,000원에 285,714주를 발행하도록 결의안을 고쳤다. 새 납입일에 맞춰 일정도 다시 잡았다.</li>
            <li>다음부터는 조건 요약서를 받는 날 회사와 투자자가 같은 지분표 파일을 쓰기로 했다. 각 문구에 따라 분모에 넣을 주식도 표에 적어 두기로 했다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">투자 전후로 확인할 일</h3>
          <ol>
            <li>조건 요약서를 받기 전에 정관에서 제3자 배정과 종류주식의 근거를 찾는다. 기존에 맺은 조건부지분인수계약과 전환사채의 목록과 조건도 모은다.</li>
            <li>조건 요약서를 받는 날 프리머니를 나눌 주식 수와 직원 몫의 크기, 우선 회수 조건을 한 지분표에 숫자로 옮긴다.</li>
            <li>실사 중에는 주주 명부와 이전 라운드의 계약, 스톡옵션 부여 내역을 표에 맞춰 보고 스톡옵션을 새로 주는 일은 멈춘다.</li>
            <li>계약에 서명하기 전에는 투자 직후 회사 가치보다 높거나 낮은 매각 가격을 몇 가지 넣어 보고 보통주 몫을 계산한다.</li>
            <li>납입과 발행을 마치면 바로 등기와 주주 명부를 고친다. 마감 지분표는 다음 투자 때 실사에 쓰도록 보관한다.</li>
          </ol>
          <p className="leading-7">
            런웨이를 구할 때도 자금의 성격을 구분한다. 신주 대금과 구주 대금 중 회사가 받는 현금은 신주 대금뿐이다. 전환사채도 회사에 현금이 들어오지만 전환하지 않으면 만기에 갚아야 하므로 따로 기록한다.
          </p>
          <p className="leading-7">
            지분표를 맞춰 투자를 마쳤다. 이 계산에서 알 수 있는 범위와 원문으로 확인하지 못한 수치를 구분해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
