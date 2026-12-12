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
        <h2 className="mb-6 text-2xl font-bold">7. 상법과 벤처투자 법령이 각각 정하는 것</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 계산 가운데 법이 정하는 것은 생각보다 적습니다. 한 주 값, 직원 몫의 위치, 우선 회수 배수는 계약이 정하고, 법은 새 주식을 줄 근거와 각 모양의 뼈대를 정합니다. 모두 한국 기준이며 2026년 12월 12일에 확인했습니다.
          </p>
        </div>

        <div id="source-third-party" className="scroll-mt-20">
          <CitationBlock source="상법 제418조 제2항 (시행 2026.9.10.)" citeKey={1} href="https://www.law.go.kr/법령/상법">
            주주가 아닌 사람에게 신주를 배정하려면 정관에 근거가 있어야 하고, 신기술 도입이나 재무구조 개선 같은 회사의 경영상 목적을 위해 필요한 경우여야 한다는 조항입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              2절의 순서에서 정관 점검이 돈보다 먼저 오는 이유가 이 조항입니다. 정관에 근거가 없으면 주주총회 특별결의로 정관부터 바꿔야 하므로 그 일정이 납입일보다 앞에 놓입니다. 결의와 등기의 절차는 회사 의사결정과 등기를 다루는 글에서 따로 봅니다.
            </p>
          </div>
        </div>

        <div id="source-class-shares" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제345조·제346조 (시행 2026.9.10.)" citeKey={2} href="https://www.law.go.kr/법령/상법">
            주주가 상환을 청구할 수 있는 형태를 포함한 상환주식(제345조)과, 다른 종류의 주식으로 바꿀 수 있는 전환주식(제346조)의 근거입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              상환전환우선주는 이 두 조항을 한 종류의 주식에 겹친 것입니다. 상법상 상환이 배당가능이익의 범위에서만 가능해 적자 회사에서는 상환권이 실제 현금이 되기 어렵다는 4절의 설명이 여기서 나옵니다. 우선 회수의 배수와 참가 여부는 법이 아니라 정관과 투자 계약이 정합니다.
            </p>
          </div>
        </div>

        <div id="source-bonds" className="mt-8 scroll-mt-20">
          <CitationBlock source="상법 제513조·제516조의2 (시행 2026.9.10.)" citeKey={3} href="https://www.law.go.kr/법령/상법">
            전환사채(제513조)와 신주인수권부사채(제516조의2)의 발행 근거입니다. 사채에 주식으로 바꿀 권리나 새 주식을 살 권리를 붙이는 틀을 정합니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              두 사채는 바뀌거나 행사되기 전까지 지분표에 보이지 않습니다. 그래서 완전희석 주식 수를 셀 때 넣을지 말지를 계약에서 따로 정합니다. 상장사의 전환가 조정 하한 같은 규칙은 비상장 계약과 다르게 정해져 있습니다.
            </p>
          </div>
        </div>

        <div id="source-venture-act" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 제2조제1호 라목·마목 (시행 2026.7.1.)" citeKey={4} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률">
            투자의 정의에 <q>투자금액의 상환만기일이 없고 이자가 발생하지 아니하는 계약</q>인 조건부지분인수계약(라목)과 조건부지분전환계약(마목)을 넣은 조항입니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 조항 덕에 나중 지분 계약이 벤처투자 법령상 투자로 인정됩니다. 같은 법 제52조의2는 2026년 9월 29일 신설되어 2027년 3월 30일부터 불공정한 투자 계약조건을 무효로 하지만, 그 범위는 투자 계약 조항을 다루는 글에서 봅니다.
            </p>
          </div>
        </div>

        <div id="source-venture-rule" className="mt-8 scroll-mt-20">
          <CitationBlock source="벤처투자 촉진에 관한 법률 시행규칙 제3조·제3조의2" citeKey={5} href="https://www.law.go.kr/법령/벤처투자촉진에관한법률시행규칙">
            조건부지분인수계약의 세 요건(투자금 선지급과 후속 기업가치 연동, 회사 당사자와 주주 전원 동의, 이후 자본 변동 상대방에게 문서 고지)과 조건부지분전환계약의 요건(후속 투자 시 무담보 전환사채 발행, 없으면 원리금 상환)을 정합니다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              주주 전원 동의는 주주가 많은 회사에서 이 계약을 쓰기 어렵게 만듭니다. 상한과 할인율, 전환 산식은 시행규칙이 아니라 계약이 정하므로 4절의 계산은 계약서 문구로 다시 확인합니다.
            </p>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 보입니다. 법은 누가 어떤 근거로 주식과 사채를 받을 수 있는지를 정하고, 몇 주를 얼마에 받는지와 팔릴 때 누가 먼저 받는지는 계약이 정합니다. 그래서 희석 계산의 대부분은 계약서와 지분표에서 결정됩니다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 회의에서 먼저 확인할 것과 마감 날 걸리는 자리</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            계산을 아는 것과 마감 날 표가 맞는 것은 다른 일입니다. 실제로 걸리는 자리는 대부분 회사 가치가 아니라 어떤 주식 수로 나누는지와 그 사이에 바뀐 주식입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">이 말이 나오면 먼저 확인할 것</h3>
          <ol>
            <li>“프리 80억이요” → 프리머니인지 포스트머니인지, 완전희석 기준인지, 직원 몫 풀을 투자 전에 넣는지 봅니다.</li>
            <li>“주당 얼마에 들어갑니다” → 기준 주식 수 표를 같은 파일로 맞췄는지, 미발행 스톡옵션과 나중 지분 계약, 전환사채 전환분이 들어갔는지 봅니다.</li>
            <li>“나중 지분 계약으로 받자” → 상한과 할인율, 주주 전원 동의를 받을 수 있는 주주 구성인지, 이미 쌓인 같은 계약의 합계를 봅니다.</li>
            <li>“우선주로 들어온대요” → 상환 시작 시점과 이율, 전환 비율 조정 조건과 하한, 우선 회수 배수와 참가 여부를 봅니다.</li>
            <li>“전환사채로 버티자” → 만기와 이자, 전환가 조정 조건, 바뀌지 않을 때 만기에 갚을 현금이 있는지 봅니다.</li>
            <li>“기존 주식도 같이 사겠대요” → 그 돈이 회사가 아니라 판 사람에게 간다는 점, 다른 주주의 우선매수권과 동의권, 거래 가격의 세금 영향을 봅니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">지분표를 한 파일로 맞춥니다</h3>
          <p className="leading-7">
            회사와 투자자가 각자 엑셀을 만들면 같은 조건 요약서로도 다른 숫자가 나옵니다. 아래는 6절 회사의 정상 마감 표와, 마감 전날 두 파일을 맞춰 보니 직원 몫 풀을 넣는지에서 갈린 경우입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_TABLE}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_TABLE}</code>
          </pre>
          <p className="leading-7">
            회사는 한 주 8,000원을, 투자자는 7,000원을 기준으로 계산해 발행 주식 수가 35,714주 어긋났습니다. 둘 다 프리머니 80억 원이라는 같은 문장을 읽었지만 분모가 달랐습니다. 조건 요약서 단계에서 표를 한 파일로 만들었다면 이 차이는 협상 첫날 드러났을 것입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 번의 마감 지연을 끝까지 따라가는 기록</h3>
          <p className="leading-7">위의 어긋난 표가 실제 마감 지연이 되었다고 가정하고 한 줄씩 적어 봅니다(가정).</p>
          <ol>
            <li>증상: 납입 전날 이사회 결의안의 발행 주식 수가 투자자 파일과 맞지 않아 결의를 미뤘습니다.</li>
            <li>원인: 조건 요약서의 프리머니에 직원 몫 풀 포함 문장이 있었는데 회사 파일은 기존 1,000,000주로만 나눴습니다.</li>
            <li>격리: 같은 기간에 바뀐 주식이 더 있는지, 즉 나중 지분 계약, 전환사채, 마감 전 스톡옵션 부여를 주주 명부와 계약 목록에서 다시 대조했습니다.</li>
            <li>복구: 투자자 기준 표로 다시 계산해 7,000원과 285,714주로 결의안을 고치고, 바뀐 납입일에 맞춰 일정을 다시 잡았습니다.</li>
            <li>재발 방지: 조건 요약서를 받는 날 회사와 투자자가 같은 지분표 파일 하나를 쓰고, 문장마다 분모에 들어가는 주식을 표에 적어 두기로 했습니다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">라운드 앞뒤의 점검표</h3>
          <ol>
            <li>조건 요약서를 받기 전: 정관에 제3자 배정과 종류주식 근거가 있는지, 기존 나중 지분 계약과 전환사채의 목록과 조건을 모아 둡니다.</li>
            <li>조건 요약서를 받은 날: 프리머니의 분모, 직원 몫 크기, 우선 회수 조건을 지분표 한 파일에 숫자로 옮깁니다.</li>
            <li>실사 중: 주주 명부, 이전 라운드 계약, 스톡옵션 부여 내역이 표와 맞는지 확인하고, 새 부여를 멈춥니다.</li>
            <li>계약 서명 전: 매각 대금 몇 가지(투자 직후 회사 가치의 아래와 위)를 넣어 보통주 몫이 어떻게 바뀌는지 계산해 봅니다.</li>
            <li>납입과 발행 뒤: 등기와 주주 명부를 바로 고치고, 다음 라운드 실사에서 쓸 마감 지분표를 보관합니다.</li>
          </ol>
          <p className="leading-7">
            런웨이를 계산할 때도 돈의 모양을 나눕니다. 신주로 받은 돈만 회사 현금이 되고, 구주 거래 대금은 회사 현금이 아닙니다. 전환사채는 들어온 돈이지만 만기에 갚을 돈으로 따로 적어 둡니다.
          </p>
          <p className="leading-7">
            마감 날을 지키는 표와 절차는 여기까지입니다. 마지막 절은 이 계산이 답하지 못하는 것과, 이 글의 숫자와 원문을 어디까지 믿어도 되는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
