import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SOURCE, OPERATIONS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_READING = `# 랙 R07 경보 설정 (예시)
A-PDU  정격 30A   경고 12A(40%)   위험 15A(50%)
B-PDU  정격 30A   경고 12A(40%)   위험 15A(50%)

# B줄 정비 직전 읽기 (예시 출력)
A-PDU  12.1A  40%  경고
B-PDU  11.9A  40%  정상
합계   24.0A  → B를 내리면 A가 24.0A, 정격의 80%  → 정비 가능`;

const FAULT_READING = `# 같은 랙에 서버 두 대를 더한 뒤 (예시 출력)
A-PDU  18.0A  60%  위험
B-PDU  18.0A  60%  위험
합계   36.0A  → B를 내리면 A가 36.0A, 정격의 120%  → 정비 중지`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(30A 랙, 0.167초, 3·8초)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 약관과 기준이 실제로 요구하는 것</h2>
        <div className="mb-6"><ShortExplainer spec={SOURCE} /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 숫자 가운데 어떤 것은 법과 약관이 정하고 어떤 것은 운영자가 스스로 정한다. 원문 몇 줄로 그 경계를 확인해 보자.
          </p>
        </div>

        <div id="source-kepco-voltage" className="scroll-mt-20">
          <CitationBlock source="한국전력공사 기본공급약관 제23조 제3항 제1호 (2026.12.1 시행)" citeKey={1} href="https://www.kepco.co.kr/home/disclosure/regulations/internalrule/boardList.do">
            <q>한전변전소의 공급능력에 여유가 있고 전력계통의 보호협조, 선로구성 및 계량방법에 문제가 없으면</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 조 제1항의 표는 계약전력 1,000kW 이상 10,000kW 이하를 22,900V로, 10,000kW 초과 400,000kW 이하를 154,000V로 공급한다. 인용한 문구는 예외 조건이어서, 계약전력 40,000kW 이하 고객은 이 조건이 맞으면 22.9kV로 받을 수 있다.
            </p>
            <p className="leading-7">
              예를 들어 30MW 센터(가정)는 원칙상 154kV이지만 한전 변전소에 여유가 있으면 22.9kV 예외를 노릴 수 있다. 시행세칙은 20,000kW를 넘는 이 구간을 22.9kV 2회선으로 받게 하고, 회선 하나에 붙일 부하설비를 20,000kW 이하로 묶는다.
            </p>
          </div>
        </div>

        <div id="source-kepco-circuits" className="mt-8 scroll-mt-20">
          <CitationBlock source="한국전력공사 기본공급약관 시행세칙 제14조의2 (2026.12.1 시행)" citeKey={2} href="https://www.kepco.co.kr/home/disclosure/regulations/internalrule/boardList.do">
            <q>동일 변전소의 서로 다른 주변압기에서 인출하여 공급함을 원칙</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              4절의 같은 변전소 장면이 이 원칙이다. 같은 조항은 다른 변전소를 변전소 여유가 없거나 같은 변전소가 불합리할 때의 선택으로 두고, 예비 선로에는 다른 선로와 루프 운전되지 않도록 인터록을 달게 한다.
            </p>
            <p className="leading-7">
              인터록은 두 전원을 함께 붙이는 순간 때문에 필요하다. 서로 다른 변전소의 전기는 위상과 전압이 미세하게 달라, 병렬로 붙이면 계통 사이로 큰 순환 전류가 흐를 수 있다.
            </p>
          </div>
        </div>

        <div id="source-nftc-102" className="mt-8 scroll-mt-20">
          <CitationBlock source="옥내소화전설비의 화재안전기술기준(NFTC 102) 2.5.3 (2026.7.1 시행)" citeKey={3} href="https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000281772">
            <q>상용전원으로부터 전력의 공급이 중단된 때에는 자동으로 비상전원으로부터 전력을 공급받을 수 있도록 할 것</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 조항이 비상전원에 요구하는 것은 자동 전환, 20분 이상 작동, 방화구획이고, 몇 초 안에 켜지라는 숫자는 없다. 소방 기준의 목적이 소화 펌프를 20분 돌리는 것이라 몇 초 늦어도 소화 성능은 같기 때문이다.
            </p>
            <p className="leading-7">
              따라서 6절의 8초를 정하는 것은 법이 아니라 설계 사양이다. 서버가 견딜 기동 시간은 UPS 배터리 시간과 NFPA 110 Type 10 같은 해외 기준을 빌린 사양으로 묶는다.
            </p>
            <p className="leading-7">
              바로 앞 2.5.2는 둘 이상의 변전소에서 동시에 받거나 자동으로 다른 변전소로 넘어가는 상용전원이면 소화설비용 비상전원을 두지 않아도 된다고 한다. 소방 기준은 다른 변전소 2회선을 발전기와 같은 급으로 보지만, 0.167초를 못 견디는 서버에는 해당하지 않는 이야기다.
            </p>
          </div>
        </div>

        <div id="source-raritan-forty" className="mt-8 scroll-mt-20">
          <CitationBlock source="Raritan(Legrand) 블로그 — Avoiding unscheduled downtime by removing the guesswork from rack loading (2014-06-18)" citeKey={4} href="https://www.raritan.com/blog/avoiding-unscheduled-downtime-by-removing-the-guesswork-from-rack-loading">
            <q>typically 80% of the total kVA of the enclosure</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 글은 이 80%를 두 랙 PDU에 반씩 나누는 흔한 관행, 곧 피드당 40%를 소개한 뒤 경고를 붙인다. 단상 5kVA 미만에서는 통하지만 그보다 크면 연쇄 장애 가능성이 크게 높아진다는 것이다.
            </p>
            <p className="leading-7">
              3절의 랙 전체 24A는 220V에서 약 5.3kW라(가정) 이 경계를 살짝 넘는다. 3상 PDU는 상과 분기마다 차단기가 따로 있어 랙 합계가 40%여도 분기 하나가 넘칠 수 있으니, 이런 랙은 분기별로 같은 계산을 다시 해야 한다.
            </p>
          </div>
        </div>

        <div id="source-vertiv-fifty" className="mt-8 scroll-mt-20">
          <CitationBlock source="Vertiv 백서 — Considerations for a Highly Available Intelligent Rack Power Distribution Unit" citeKey={5} href="https://www.vertiv.com/globalassets/products/critical-power/power-distribution/considerations-for-a-highly-available-intelligent-rack-power-distribution-unit-.pdf">
            <q>the thresholds for the branches are set at less than 50 percent of the overall rack PDU rating</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              Vertiv는 2N 구성에서 50%를 운용 목표가 아니라 PDU에 걸어 두는 경보선으로 쓴다. 한쪽이 50%를 넘으면 반대쪽이 죽는 순간 남은 쪽이 100%를 넘는다는 사실을 미리 알리려는 것이다.
            </p>
            <p className="leading-7">
              50%와 40%는 다른 규칙이 아니라 분모만 다른 같은 규칙이다. 50%는 남은 쪽이 100%까지만 견디면 된다고 본 값이고, 40%는 오래 흘려도 되는 80%를 한 번 더 곱한 값이다.
            </p>
          </div>
        </div>

        <ExplainedFormula
          question="평소 한 피드에 얼마까지 실어야 한쪽을 잃어도 버틸까?"
          idea="한쪽을 잃으면 두 피드의 합이 남은 피드 하나로 온다. 그래서 그 합이 연속 허용 전류 안에 들어가도록 평소 한 피드를 절반으로 묶는다."
          formula={String.raw`I_{\text{feed}} \le \frac{k_{\text{cont}} \, I_{\text{rated}}}{2}`}
          annotatedFormula={String.raw`\underbrace{I_{\text{feed}}}_{\text{평소 한 피드}} \le \frac{\overbrace{k_{\text{cont}}}^{\text{연속 허용 비율 }0.8} \, \overbrace{I_{\text{rated}}}^{\text{정격 }30\text{A}}}{\underbrace{2}_{\text{두 피드가 반씩}}}`} mobileFormula={String.raw`\underbrace{I_{\text{feed}}}_{\substack{\text{평소 한}\\[2pt]\text{피드}}} \le \frac{\overbrace{k_{\text{cont}}}^{\substack{\text{연속 허용}\\[2pt]\text{비율 }0.8}} \, \overbrace{I_{\text{rated}}}^{\text{정격 }30\text{A}}}{\underbrace{2}_{\substack{\text{두 피드가}\\[2pt]\text{반씩}}}}`}
          operations={[
            {
              expression: String.raw`k_{\text{cont}} \, I_{\text{rated}}`,
              annotation: "남은 피드 하나가 몇 시간씩 들어도 되는 전류다. 30A에 0.8을 곱해 24A가 된다",
            },
            {
              expression: String.raw`\frac{k_{\text{cont}} \, I_{\text{rated}}}{2}`,
              annotation: "평소에는 그 전류를 두 피드가 반씩 나눠 들기에 2로 나눈다. 24A의 절반인 12A다",
            },
            {
              expression: String.raw`I_{\text{feed}} \le`,
              annotation: "평소 읽은 한 피드 값이 이 선을 넘으면 정비나 고장으로 한쪽을 잃는 순간 남은 쪽이 넘친다",
            },
          ]}
          terms={[
            { symbol: String.raw`I_{\text{feed}}`, name: "평소 한 피드 전류", description: "A 또는 B 랙 PDU 하나에서 평소 읽히는 전류다." },
            { symbol: String.raw`k_{\text{cont}}`, name: "연속 허용 비율", description: "정격 대비 몇 시간씩 흘려도 되는 비율이다. 미국 NEC의 125% 조항을 뒤집은 0.8을 쓴다." },
            { symbol: String.raw`I_{\text{rated}}`, name: "피드 정격 전류", description: "랙 PDU나 그 상위 차단기의 정격이다. 사례는 30A(가정)다." },
          ]}
          assumptions={[
            "서버 전원 두 개가 부하를 반씩 나눠 드는 균등 분담 모드라고 가정한다.",
            "단상 랙 합계 기준이다. 3상 PDU나 5kVA를 넘는 랙은 상과 분기마다 같은 식을 다시 적용한다.",
          ]}
          interpretation="사례에 넣으면 30A × 0.8 ÷ 2 = 12A, 정격의 40%다. 이 식은 한쪽 상실만 견디게 할 뿐, 돌입 전류나 순간 피크 여유까지 보장하지는 않는다."
        />

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            0.8의 출처는 미국 전기 규정 NEC 210.20이다. 3시간 이상 이어지는 연속 부하에는 과전류 보호장치 정격을 부하의 125% 이상으로 잡으라는 조항인데, 1을 1.25로 나누면 0.8이 된다. 차단기는 열로 동작해서 밀폐된 함 안에 몇 시간씩 정격 가까이 흘리면 스스로 데워져 일찍 떨어질 수 있다.
          </p>
          <p className="leading-7">
            NFPA 원문은 로그인해야 열람할 수 있어, 조항 번호와 125%는 미국 전기검사관협회(IAEI) 기고와 텍사스 교통부 매뉴얼의 인용으로 확인했다. 국내 전기설비 규정의 대응 조항은 이번에 확인하지 못했으니 국내 설계에서는 적용 기준을 따로 확인해야 한다.
          </p>
          <p className="leading-7">
            원문 다섯 줄을 겹쳐 보면 경계가 드러난다. 공급 전압과 회선 구성은 약관이, 비상전원의 자동 전환은 소방 기준이 정하지만, 서버가 견딜 몇 초와 피드당 40%는 운영자가 스스로 정하는 숫자다. 스스로 정한 숫자를 지키게 하는 것은 시험과 점검뿐인 셈이다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 시험과 점검은 실제 실패 경로를 건드려야 한다</h2>
        <div className="mb-6"><ShortExplainer spec={OPERATIONS} /></div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            6절의 계산은 발전기가 켜진다는 전제에 기댄다. 그런데 발전기가 실제로 부하를 받는 시간의 대부분은 진짜 정전이 아니라 시험이다. 한 운영자는 예비선 전환이 신축 센터에서 2~3년에 한 번이었다고 적었다(경험담). 그러니 시험 방식이 실제 정전의 성패를 가른다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">법정 시험만 지키면 생기는 함정</h3>
          <p className="leading-7">
            「전기안전관리자의 직무에 관한 고시」의 점검 표는 예비발전설비에 발전기 무부하 또는 부하시험을 분기마다 요구한다. 문구대로라면 무부하로 돌려도 합격이다.
          </p>
          <p className="leading-7">
            하지만 디젤 발전기를 정격의 약 30% 미만으로 돌리면 연소 온도가 오르지 않아 타지 않은 연료와 카본이 배기계에 쌓인다(wet stacking). 무부하 운전은 냉각수만 데우고 증명하는 것이 거의 없다는 지적도 있다. 법정 최소만 지키면 발전기를 망가뜨리는 방식으로 시험하게 될 수 있다.
          </p>
          <p className="leading-7">
            미국 NFPA 110을 요약한 주 소방청 자료는 매월 30분 이상, 정격 30% 이상이나 제조사 최소 배기 온도를 유지하는 부하로 돌리라고 한다. 이 부하를 못 채우면 해마다 로드뱅크(가짜 부하 저항기) 시험을 더한다. 연간 시험의 단계는 출처마다 다르니 적용하는 판부터 확인할 일이다.
          </p>
          <p className="leading-7">
            더 하는 곳도 있다. 1990년대 말부터 영업했다는 한 코로케이션 운영자는 매주 6분 무부하, 매달 센터 부하를 30분 넘기는 실부하 전환, 1년에 두 번 0%에서 95%까지 올리는 로드뱅크 시험을 한다고 적었다(경험담). 고장 날 거라면 새벽 폭풍 속이 아니라 고칠 준비를 하고 서 있을 때 나길 바란다는 이유였다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">실패 경로를 건드리지 않는 시험</h3>
          <p className="leading-7">
            한 독자 기고에서는 발전기를 매주 시험했지만 방법이 서버실 차단기만 내리는 것이었다(경험담). 그래서 발전기 제어 PC는 시험 때 늘 살아 있었는데, 실제 정전에서는 그 PC가 꺼져 발전기가 아예 켜지지 않았다. 해결책은 제어 PC용 소형 UPS였다.
          </p>
          <p className="leading-7">
            같은 종류의 실패가 발전기 제조사 자료에도 있다. 2017년 아시아의 한 데이터센터에서 주간 시험 중 발전기가 켜지지 않았는데, 엔진 제어기에 직류를 주는 소형 차단기 하나가 내려가 있었다. 국내 고시가 축전지와 충전장치 점검을 반기마다 따로 둔 자리가 여기와 맞물린다.
          </p>
          <p className="leading-7">
            로드뱅크로 통과했다고 끝난 것도 아니다. 로드뱅크는 역률 1.0의 저항 부하지만, 서버 부하는 전압이 떨어지면 전류를 더 끄는 정전력 부하이고 입력 콘덴서 때문에 진상 역률로 기울기 쉽다. UPS가 바이패스로 넘어가 발전기가 이 부하를 직접 받으며 흔들린 사례도 제조사 자료에 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">40%를 매일 지키는 감시 설정</h3>
          <p className="leading-7">
            3절의 40%는 감시 설정으로 옮겨야 매일 지켜진다. 아래는 사례 랙의 경보 설정과, B줄을 내리기 직전에 읽은 값이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_READING}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_READING}</code>
          </pre>
          <p className="leading-7">
            판단을 가르는 값은 한쪽이 아니라 두 PDU의 합계다. 한쪽 60%만 보면 정격 안이라 정상으로 읽히지만, 합계 36A를 정격 30A와 견줘야 정비해도 되는지가 나온다. 서버가 한쪽 전원만 일하는 고효율 모드면 값이 한쪽에 쏠리므로 더욱 합계로만 봐야 한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">
            위의 고장 출력이 실제 장애가 되었다고 가정하고, 증상에서 재발 방지까지 한 줄씩 적어 보자(가정).
          </p>
          <ol>
            <li>증상: B쪽 UPS 정비로 B를 내리자 R07 랙 전체가 꺼지고 A-PDU 차단기 동작 기록이 남았다.</li>
            <li>원인: 증설 때 서버 두 대를 더해 평소 A·B가 60%씩이었는데 경보선이 정격 100%에 걸려 있었다.</li>
            <li>격리: 같은 B쪽 UPS에 물린 다른 랙의 합계를 먼저 읽어 같은 상태인 랙을 찾고, 그 랙들의 정비를 멈췄다.</li>
            <li>복구: 부하 일부를 다른 랙으로 옮겨 합계를 24A 아래로 낮춘 뒤 A 차단기를 다시 올리고 B를 복귀했다.</li>
            <li>재발 방지: 경보선을 40%와 50%로 바꾸고, 증설 승인과 정비 전 점검에 두 PDU 합계 확인을 넣었다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">계획 정전 전 점검표</h3>
          <p className="leading-7">
            한전 공사로 전기가 멈추는 날은 공짜로 얻는 실전 시험이다. 일반적인 순서는 다음과 같다.
          </p>
          <ol>
            <li>발전기 연료량, 기동 배터리, 냉각수와 UPS 배터리 상태, ATS 정상 여부를 확인한다.</li>
            <li>정전 직전에 발전기를 먼저 부하로 돌려 본다.</li>
            <li>미리 수동으로 넘겨 받을지(안전), 실제 정전에서 자동 전환을 확인할지(진짜 시험) 정한다.</li>
            <li>정전 중에는 연료 소모, 배기 온도, 부하를 기록하고 급유 차량을 대기시킨다.</li>
            <li>복전 뒤 전압이 안정됐는지 보고 되돌린 다음 배터리 재충전까지 확인한다.</li>
          </ol>
          <p className="leading-7">
            이 점검을 상시로 해야 하는 이유는 약관에 있다. 기본공급약관 제47조는 공사로 공급을 멈출 때 미리 알린다고만 할 뿐 며칠 전인지 숫자가 없고, 제49조는 한전의 직접 책임이 아닌 공사 중지를 손해배상에서 면책한다. 통지를 받고서야 준비하는 체계로는 늦다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">정전 없이 하기 어려운 점검</h3>
          <p className="leading-7">
            열화상 점검이 찾는 것은 느슨한 볼트나 산화된 접속부가 내는 열이다. 전류가 흐르지 않으면 불량 접속도 뜨겁지 않으니 부하가 걸린 상태에서 찍는다. 국내 고시는 분기마다 요구하는데, 패널 문 대신 적외선 창으로 찍으면 충전부가 노출되지 않아 아크플래시 보호구가 필요한 작업이 되지 않는다.
          </p>
          <p className="leading-7">
            절연저항 측정은 회로를 정전시켜야 해서 24시간 센터에서 가장 까다롭다. 그래서 한쪽 경로를 내리는 계획 작업 때 몰아서 하거나, 고시가 허용하는 무정전 점검장비 측정이나 정기검사와 겹치는 항목의 합격 판정으로 대신한다.
          </p>
          <p className="leading-7">
            이 점검을 맡을 사람도 법이 정한다. 외부 대행이 맡을 수 있는 수용설비는 1,000kW 미만이라 메가와트급 센터는 전기안전관리자를 직접 선임하고, 1만kW 이상이면 안전관리보조원 2명이 더 붙는다. 증설로 용량 구간을 넘으면 인력 요건도 바뀐다.
          </p>
          <p className="leading-7">
            켜고 버티는 쪽의 원문과 절차는 여기까지다. 남은 것은 반대쪽, 곧 끄는 일의 설계와 이 숫자들이 답하지 못하는 경계다.
          </p>
        </div>
      </section>
    </>
  );
}
