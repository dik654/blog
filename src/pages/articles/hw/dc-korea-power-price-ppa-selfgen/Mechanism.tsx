import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { PPA_SHORT } from "./viz/price.shorts";
import { ZONE_SHORT, DIRECT_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(regional) → 4(ppa-24h) → 5(direct-buy). 지역요금제 수치는 2026-12-22 기후에너지환경부 보도자료 본문, 조문은 국가법령정보센터 본문. */
export default function Mechanism() {
  return (
    <>
      <section id="regional" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 지역요금제: 발표는 했고 시행은 2027년 4월</h2>
        <ShortExplainer spec={ZONE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            기후에너지환경부는 2026년 12월 22일 국무회의에 &quot;산업용 지역요금제 추진계획&quot;을 보고한다고 밝혔고, 보도자료 제목대로 시행일은 2027년 4월 1일이다. 기준일인 12월 25일에는 아직 시행 전이어서 아래 내용은 현행 요금이 아니라 예정이며, 약관 개정과 인가가 어디까지 진행됐는지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            보도자료에 따르면 계약전력 300kW 미만의 산업용(갑)과 300kW 이상의 산업용(을)이 모두 대상이고, 전국 228개 시군구(제주 제외)를 11개 지역으로 나눈다. 전력계통 구조로 가른 4개 광역권(수도권 남부·수도권 북부·중부권·남부권)에 행정안전부의 지방우대지수 4개 권역을 겹쳐 만든 구분이다.
          </p>
          <p className="leading-7">
            인하 폭은 세 조각의 합이다. 송전 비용과 전력 자급률에 따라 광역권별 최대 11.4원, 지역 균형성장 여건에 따라 최대 5원이 기본이고, 산업위기선제대응지역(현재 7곳)과 앞으로 지정될 석탄발전폐지지역은 1원을 더 깎는다.
          </p>
          <p className="leading-7">
            그래서 서울과 경기 남부 대부분은 현행을 유지하고, 남부권의 해남·안동·통영 등은 kWh당 16.4원이 내리며, 경남 고성·하동은 석탄발전폐지지역으로 지정되면 17.4원이 된다.
          </p>
          <p className="leading-7">
            정부는 어느 지역도 요금이 오르지 않게 설계했다고 밝혔다. 산업용 평균 판매단가가 181.9원에서 172.9원으로 평균 9원 내리고 산업계 부담은 연 약 2조 5천억 원 줄 것이라는 전망이다.
          </p>
          <p className="leading-7">
            같은 달부터 송전 제약이 생기는 시간대의 지역별 수급을 시장가격에 반영하는 전력시장 지역가격제도를 함께 도입하고, 한전의 재무 부담을 덜도록 출자 5,000억 원과 취약계층 요금 지원 3,500억 원을 내년 예산에 미리 넣었다는 설명도 있다.
          </p>
          <p className="leading-7">
            석탄발전폐지지역은 「석탄화력발전소 노동자 및 폐지지역 지원 특별법」이 시행되는 2027년 9월 이후에 지정한다는 주석이 붙어 있다. 그러니 17.4원은 4월 시행 시점에는 아직 닿지 않는 값이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 지역요금제가 40MW 센터에 주는 몫"
          question="남부권의 최대 인하를 받으면 평균 32MW 센터는 연간 얼마를 덜 내고, 앞서 늘어난 199억 원의 몇 %를 되돌릴까?"
          scope="인하 폭은 보도자료의 값이고, 센터는 앞 장부와 같은 평균 32MW(연 280.32GWh)로 가정한다. 전력량에 붙는 단가 인하만 환산한 세전 금액이다. 센터가 어느 지역에 있느냐에 따라 값이 달라지며 서울·경기 남부는 0이다."
          conclusion="최대로 받아도 연 약 46억 원, 두 해 반 사이 늘어난 199억 원의 23%이자 세전 전기료 471.8억 원의 약 9.7%다. 수도권 남부에서는 0원이라 이 인하 하나만으로 입지를 옮길 이유가 되기에는 부족해 보이는데, 이는 이 글의 해석이다."
          steps={[
            {
              label: "16.4원 인하",
              expression: "280.32GWh × 16.4원",
              result: "약 46.0억 원",
              reason: "남부권(해남·안동·통영 등)이 받는 최대 폭이다. 280.32GWh가 280,320,000kWh이므로 곱하면 4,597,000,000원이다.",
            },
            {
              label: "17.4원 인하(조건부)",
              expression: "280.32GWh × 17.4원",
              result: "약 48.8억 원",
              reason: "석탄발전폐지지역으로 지정되면 1원이 더해진다. 지정은 2027년 9월 이후다.",
            },
            {
              label: "인상분 대비",
              expression: "46.0 ÷ 199.0",
              result: "약 23%",
              reason: "두 해 반 동안 늘어난 몫의 4분의 1에 못 미친다. 둘 다 세전 환산이다.",
            },
            {
              label: "세전 전기료 대비",
              expression: "46.0 ÷ 471.8",
              result: "약 9.7%",
              reason: "전력량요금과 기본요금 합계에서 차지하는 비율이다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            설계가 바뀐 흔적도 있다. 2026년 8월 26일 공개된 설계안(정책뉴스 기준)에서 남부권은 최대 18원 인하였는데 12월 확정안은 최대 17.4원이라 최대 폭이 조금 줄었다. 보도자료는 8월 공청회 이후 여러 의견을 반영했다고만 할 뿐 줄인 이유를 밝히지 않아서, 이 글도 이유를 말하지 않는다.
          </p>
          <p className="leading-7">
            데이터센터에게 이 제도는 &quot;수도권을 불리하게 만드는 장치&quot;가 아니라 &quot;비수도권에 더하는 혜택&quot;이다. 수도권 요금은 그대로라 수요를 옮기는 신호로 얼마나 강한지는 공개된 분석을 찾지 못했다. 입지 쪽 논의는 <Link to="/cs/gpu/dc-korea-siting-permits-opposition">입지와 주민 반대</Link> 글의 7절에 있다.
          </p>
        </div>
      </section>

      <section id="ppa-24h" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 태양광 직접 PPA는 24시간 부하를 채우지 못한다</h2>
        <ShortExplainer spec={PPA_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전기사업법 제31조는 발전사업자와 판매사업자가 전력시장에서 거래해야 한다고 정한다. 다만 재생에너지전기공급사업자는 재생에너지로 만든 전기를 시장을 거치지 않고 사용자에게 직접 공급할 수 있다(제16조의5 제1항).
          </p>
          <p className="leading-7">
            요금과 조건은 개별 협의로 계약하고(제4항), 이렇게 공급한 전기는 재생에너지 공급인증서(REC)의 발급 대상이 아니다(제5항). 이 구조를 흔히 직접 PPA(전력구매계약)라고 부른다.
          </p>
          <p className="leading-7">
            센터가 이 길로 얼마를 채울 수 있느냐는 법보다 발전 시간표가 정한다. 센터는 밤낮 없이 평탄하게 쓰는데 태양광은 낮에만 나오기 때문이다. 설비이용률 15%라는 설명용 가정으로 같은 센터를 따라가 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 태양광 PPA로 채울 수 있는 몫"
          question="센터 계약 용량과 같은 40MW 태양광을 직접 PPA로 붙이면 평균 32MW 센터의 연 사용량 가운데 얼마를 채우고, 연 합계를 맞추려면 설비가 얼마나 필요할까?"
          scope="(가정) 설비이용률 15%(연 평균 1,314시간 분량의 발전), 센터는 평균 32MW 평탄 부하이고 연 280.32GWh다. 이용률은 설비와 지역에 따라 달라지는 설명용 값이다. 저장장치를 붙이는 경우는 계산하지 않았다."
          conclusion="40MW 설비는 연 52.56GWh로 센터 사용량의 18.75%를 채운다. 연 합계만 맞추려 해도 약 213MW(센터 계약 용량의 5.3배)가 필요하고, 그 설비는 한낮에 센터 부하를 약 181MW 넘게 낸다. 밤에는 0이라 한전 공급은 남는다."
          steps={[
            {
              label: "40MW 설비의 연 발전량",
              expression: "40MW × 8,760시간 × 0.15",
              result: "52,560MWh (52.56GWh)",
              reason: "설비이용률은 한 해의 평균 출력을 설비 용량으로 나눈 값이다. 8,760시간 가운데 1,314시간 분량을 풀 출력으로 낸 셈이다.",
            },
            {
              label: "채우는 몫",
              expression: "52.56GWh ÷ 280.32GWh",
              result: "18.75%",
              reason: "연 합계 기준의 몫이다. 시간대별로 맞추면 낮의 일부 시간만 채워지므로 이 값에 못 미치는 시간이 많다.",
            },
            {
              label: "나머지",
              expression: "100% − 18.75%",
              result: "81.25%",
              reason: "밤과 흐린 날에는 한전이나 다른 전원이 대야 한다.",
            },
            {
              label: "연 합계를 맞추는 설비",
              expression: "280,320MWh ÷ 1,314시간",
              result: "약 213MW",
              reason: "필요한 에너지를 설비이용률 15%의 연간 시간으로 나눈 설비 용량이다. 센터 계약 용량 40MW의 5.3배다.",
            },
            {
              label: "한낮 잉여",
              expression: "213MW − 32MW",
              result: "약 181MW",
              reason: "한낮 최대 출력이 설비 용량과 같다고 본 상한이다. 남는 전기를 계약상 누구에게 어떻게 팔 수 있는지는 단정하지 않는다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            법이 길을 하나 더 열어 둔 것도 확인했다. 제16조의5 제1항은 재생에너지전기저장판매사업자도 같은 방식으로 공급할 수 있다고 적어서, 전기저장장치에 담아 두었다가 밤에 파는 사업이 제도에는 들어 있다. 다만 센터가 실제로 이런 계약을 맺은 사례와 저장장치 규모별 비용은 이번에 찾지 못했다.
          </p>
          <p className="leading-7">
            그렇다면 직접 PPA가 쓰이지 않는 이유는 시간표뿐일까? 2026년 5월 보도에 따르면 기후솔루션이 지난해 기업을 대상으로 한 설문에서 재생에너지 조달 방식으로 직접 PPA를 가장 선호한다는 응답이 36.2%였지만 실제로는 다른 방식을 쓰고 있었다.
          </p>
          <p className="leading-7">
            그 이유로는 PPA 비용이 높다(67.7%), 망 이용요금 산정이 불투명하다(45.2%), 망 이용요금이 중복 부과된다(41.9%)를 꼽았다.
          </p>
          <p className="leading-7">
            직접 PPA에서 기업은 발전사업자에게 전력량 요금을 내고 한전에는 송배전망 이용료를 따로 낸다. 전력거래소는 이 비용의 산정 기준과 전력량 요금 단일화를 검토하는 연구 용역을 발주했다고 한다(보도 기준, 설문 보고서 원문은 열지 못함). 설문 응답자가 데이터센터 사업자인지는 기사에 없어서 이 숫자를 센터의 선택으로 읽을 수는 없다.
          </p>
        </div>
      </section>

      <section id="direct-buy" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 시장에서 직접 사는 길은 3만kVA부터</h2>
        <ShortExplainer spec={DIRECT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            재생에너지가 아니어도 시장에서 도매로 전기를 직접 살 수 있는 사용자가 있다. 전기사업법 제32조는 전기사용자의 전력시장 직접 구매를 막으면서 대통령령이 정하는 규모 이상은 예외로 두었다.
          </p>
          <p className="leading-7">
            시행령 제20조는 그 규모를 수전설비 용량 3만 kVA 이상으로 정했고, 재생에너지전기공급사업자에게 전기를 받는 경우에는 고시에 따라 수전설비를 합산할 수 있다.
          </p>
          <p className="leading-7">
            kVA는 겉보기 전력의 단위이고 kW는 실제로 일하는 전력이라 둘 사이에 역률이 끼어 있다. 40MW 센터가 이 문턱을 넘는지는 곱셈이 아니라 나눗셈으로 확인한다.
          </p>
          <p className="leading-7">
            역률 0.95를 가정하면 수전설비 용량은 42,105kVA라 문턱을 넘고, 거꾸로 3만kVA는 같은 역률에서 28.5MW 부근이다(설명용 가정이며 실제 수전설비 용량은 설계마다 다르다).
          </p>
          <p className="leading-7">
            이 길로 들어가면 한전이 아니라 시장에서 사는 것이고, 법 제20조에 따라 송전·배전사업자는 직접 구매 사용자가 설비를 차별 없이 이용하게 해야 한다. 시장 가격 위에 어떤 정산 항목이 얼마나 붙고 최소 몇 년을 유지해야 하는지는 업체 보고서에 정리돼 있다고 하나 열지 못해 숫자를 쓰지 않았다.
          </p>
          <p className="leading-7">
            직접 PPA와는 다른 제도이니 섞어 부르지 않는 편이 좋다.
          </p>
        </div>
      </section>
    </>
  );
}
