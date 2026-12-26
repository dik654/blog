import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DCO_PJM_SHORT, DCO_IRELAND_SHORT, DCO_SG_SHORT, DCO_JAPAN_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(pjm) → 5(ireland) → 6(singapore) → 7(japan). 숫자는 ../dc-overseas-grid-rules.tsx 머리 주석의 공유 숫자. */
export default function Field() {
  return (
    <>
      <section id="pjm" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 미국 동부 PJM: 발전소 옆에 붙는 부하가 고르는 송전 메뉴</h2>
        <ShortExplainer spec={DCO_PJM_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            미국 연방에너지규제위원회(FERC)는 2025년 12월 18일 명령(EL25-49)에서 PJM의 요금표가 발전소에 바로 붙는 부하(공동 입지 부하)를 충분히 명확하게 다루지 못해 부당하다고 판단했다. 명령문 본문을 직접 열어 보니 PJM에게 60일 안에 이를 고치는 서류를 내라고 했고, 임시 접속 같은 제도의 쓰임을 밝히는 서류는 30일 안에 내라고 했다.
          </p>
          <p className="leading-7">
            핵심은 공동 입지 부하를 대신해 송전 서비스를 받는 고객이 기존의 네트워크 통합 송전 서비스, 새로 만드는 확정 계약수요 서비스, 새로 만드는 비확정 계약수요 서비스 가운데 하나를 반드시 택하게 한 것이다.
          </p>
          <p className="leading-7">
            법무법인 해설(2차)에 따르면 확정 계약수요는 고객이 정한 MW만큼 기존 확정 서비스와 같은 순위로 받고 PJM은 그만큼만 계통을 계획하며, 비확정 계약수요는 필요할 때 끊길 수 있는 대신 값이 더 싸야 한다. 명령문은 이와 별도로 기존 서비스를 요청한 부하가 송전 보강이 끝날 때까지 쓰는 중단 가능한 임시 서비스도 만들게 했다.
          </p>
          <p className="leading-7">
            이 명령은 소비 지점 뒤쪽 자가 발전(BTMG)으로 부하를 상계하는 규칙도 더는 적정하지 않다고 보았다. 자가 발전이 있는 부하가 자원 적정성 계획에 충분히 잡히지 않고 비용을 다른 송전 고객에게 넘긴다는 이유다.
          </p>
          <p className="leading-7">
            2026년 12월 17일 재심 명령은 이를 대체로 유지했고, 법무법인 해설(2차)에 따르면 상계는 전기적 위치마다 50MW까지로 묶고 그 위의 부하는 송전 서비스로 덮어야 하며 기존 고객에게는 3년의 전환 기간을 준다. 아래 계산이 그 모양을 보여 준다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 상계 한도를 넘는 부하는 송전 서비스로"
          question="자가 발전이 있는 80MW 센터가 상계 한도 50MW를 적용받으면 송전 서비스로 얼마를 덮어야 할까?"
          scope="부하 80MW는 설명용 가정이다. 한도 50MW와 3년 전환 기간은 FERC 재심 명령(2026-12-17)에 대한 법무법인 해설의 값으로, 명령 원문은 이번에 열지 못했다."
          conclusion="80MW 가운데 50MW는 자가 발전으로 상계하고 나머지 30MW는 확정 또는 비확정 계약수요 같은 송전 서비스로 덮어야 하며, 확정을 고르면 PJM은 그만큼을 계통에 계획한다."
          steps={[
            {
              label: "상계 몫",
              expression: "min(80, 50)",
              result: "50MW",
              reason: "상계 한도가 전기적 위치마다 50MW라서 부하가 더 커도 상계되는 몫은 50MW까지다(2차 해설).",
            },
            {
              label: "송전 서비스 몫",
              expression: "80 − 50",
              result: "30MW",
              reason: "상계되지 않는 부하는 기존 서비스, 확정 계약수요, 비확정 계약수요 가운데 어느 것으로든 덮어야 한다.",
            },
          ]}
        />
      </section>

      <section id="ireland" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 아일랜드: 발전기를 가져오면 붙여 준다</h2>
        <ShortExplainer spec={DCO_IRELAND_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            아일랜드 통계청(CSO)은 2025년 6월 10일 데이터센터가 계량 전력 소비에서 차지하는 비중이 2015년 5%에서 2023년 21%, 2024년 22%로 늘었다고 발표했다. 전기 규제기관 CRU는 2025년 2월 18일 결정안을 내어 신규 센터가 요청 용량만큼의 발전이나 저장을 현장이나 가까이에 두고 전력시장에 참여시키게 하겠다고 했고, 2025년 12월 12일 최종 결정(CRU/2025236)을 냈다.
          </p>
          <p className="leading-7">
            결정문을 직접 열어 보면 규모로 세 갈래다. 접속 요청 용량(MIC)이 1MVA 미만이면 이 정책의 요건이 없고, 1MVA 이상 10MVA 미만이면 감가(디레이팅) 기준으로 MIC만큼을 맞추는 자가 발전 설비를 두고 도매 전력시장에 참여해야 한다.
          </p>
          <p className="leading-7">
            10MVA 이상은 현장이나 가까운 곳에 급전 가능한 발전·저장을 MIC만큼 두되 별도로 연결하고 계량하며 시장에 참여시켜야 한다. 그 설비가 갖춰지기 전에는 접속이 전체 용량으로 가동하거나 늘려 갈 수 없다고 결정문이 적었다.
          </p>
          <p className="leading-7">
            이와 별개로 1MVA 이상 모든 센터는 연간 수요의 최소 80%를 아일랜드에서 새로 만든 재생 전력으로 채워야 하고, 가동(통전) 시점부터 6년의 경과 기간을 준다. 계통 운영자는 위치별 여유 용량 정보의 공개 방안을 2026년 3월 31일까지 CRU에 내고 접속 절차도 같은 날까지 마련해 공표하라는 요구를 받았다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 30MVA 센터가 갖춰야 하는 발전과 재생 전력"
          question="MIC 30MVA인 센터는 얼마의 발전·저장을 갖춰야 하고 연간 재생 전력은 얼마여야 할까?"
          scope="MIC 30MVA, 감가 계수 0.5, 연간 수요 200,000MWh는 모두 설명용 가정이다. 실제 감가 계수는 결정문의 별도 규칙이며 이번에 읽지 않았다."
          conclusion="가정에서는 명판 용량 60MVA의 발전·저장이 필요하고 연간 재생 전력은 160,000MWh이며, 두 요구는 서로 다른 시간 척도의 의무라 따로 지켜야 한다."
          steps={[
            {
              label: "감가 후 용량 맞추기",
              expression: "30 ÷ 0.5",
              result: "60MVA",
              reason: "감가 후 용량이 MIC 이상이어야 하므로, 계수가 0.5라면 명판은 두 배가 된다(가정).",
            },
            {
              label: "연간 재생 전력",
              expression: "200,000 × 0.8",
              result: "160,000MWh",
              reason: "연간 수요의 80%를 새 재생 전력으로 채운다는 요구다. 가동 6년 안에 닿으면 된다.",
            },
          ]}
        />
      </section>

      <section id="singapore" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 싱가포르: 정부가 총량을 나누고 조건으로 겨루게 한다</h2>
        <ShortExplainer spec={DCO_SG_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            싱가포르 정보통신미디어개발청(IMDA)의 2024년 5월 녹색 데이터센터 로드맵(파일 정보 기준)은 가까운 시일 안에 최소 300MW의 용량을 더 내놓고, 녹색 에너지를 쓰면 훨씬 더 열어 주겠다고 밝혔다. 배분은 신청이 몰리는 대로가 아니라 정부가 정한 총량을 공모로 나누는 방식이다.
          </p>
          <p className="leading-7">
            로드맵은 앞으로의 배분에서 사업자에게 실행 가능한 저탄소 에너지 제안과 최상급 효율 해법을 함께 요구하겠다고 적었고, 현재 센터 설계는 IT 부하 100%에서 PUE 1.3 이하가 가능하다며 10년 안에 모든 센터를 이 수준으로 끌어올리겠다고 했다. 물은 PUB와 함께 10년 안에 WUE 2.0m³/MWh 이하를 목표로 한다(2021년 대형 물 사용 센터의 중앙값은 2.2였다고 로드맵이 적었다).
          </p>
          <p className="leading-7">
            이 모델의 특징은 계통이 아니라 정부가 문턱을 쥔다는 점이다. 누가 전기를 받을지가 서류 통과 여부가 아니라 정해진 총량 안의 순위로 정해지므로, 자리가 없는 이유가 설비 부족인지 정책적 총량인지는 같은 문서에서 구분되지 않는다.
          </p>
          <p className="leading-7">
            로드맵은 시범 공모(DC-CFA)를 이미 치렀다고 적었지만, 그 결과와 이전 경과는 이번에 확인하지 못해 쓰지 않는다.
          </p>
        </div>
      </section>

      <section id="japan" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 일본: 남는 자리를 공개하고 새 거점은 전기와 통신을 먼저 깐다</h2>
        <ShortExplainer spec={DCO_JAPAN_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            일본은 총무성과 경제산업성이 함께 연 &quot;와트·비트 연계 민관 간담회&quot;의 2025년 6월 정리 1.0(안)에서 전력과 통신을 한 몸으로 정비하겠다는 방향을 적었다. 경제산업성의 공표 페이지는 이번에 열리지 않았고, 총무성이 게재한 정리 1.0(안)의 PDF 본문을 직접 읽었다.
          </p>
          <p className="leading-7">
            지금 당장의 수요에는 기존 계통의 여유를 쓰는 방향이다. 일반송배전사업자가 공개하는 &quot;웰컴 존 맵&quot;을 확대해 큰 송전선을 새로 짓지 않아도 빨리 전기를 줄 수 있는 곳을 알리고, 문서는 도쿄 근교에만도 기존 계통의 여유가 최대 약 500만 kW 있다고 적었다.
          </p>
          <p className="leading-7">
            투기적 입지가 만드는 과잉 증설은 수혜자 부담 원칙으로 막겠다고 했고, 진짜 전기가 필요한 사업에 서둘러 공급하도록 접속 규칙을 고치는 안도 검토 대상이다. 규칙이 확정되었다는 문장은 이 문서에 없다.
          </p>
          <p className="leading-7">
            장기 방향은 새 집적 거점이다. 한 곳이 GW급이 되는 거점을 여럿 만들되 전기 인프라의 확장 가능성, 통신망의 지중화·이중화와 지반·용지·물 같은 입지 요건, 도쿄·오사카권에서 떨어진 분산이라는 세 기준으로 지역을 고르고 전기와 통신을 먼저 정비한다고 했다.
          </p>
          <p className="leading-7">
            문서는 통신 정비가 전력 정비보다 일반적으로 기간과 비용이 작다고 쓰고 광 전송망(APN)으로 떨어진 센터를 묶는 쓰임을 연구한다고 적었다. 지역명은 이 문서에서 확인하지 못했다.
          </p>
        </div>
      </section>
    </>
  );
}
