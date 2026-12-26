import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { PRICE_SHORT } from "./viz/price.shorts";
import { HIKES_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(hikes). 숫자는 ../dc-korea-power-price-ppa-selfgen.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 40MW 센터의 연 532억 원</h2>
        <ShortExplainer spec={PRICE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            계약전력 40MW짜리 센터가 22.9kV로 전기를 받는다고 가정하고(설명용이다) 한 해 전기료를 손으로 따라가 보자. 평균으로 계약의 80%인 32MW를 쓰고 15분 최대수요가 36MW라면 연 약 532억 원, kWh당으로 환산하면 약 190원이다.
          </p>
          <p className="leading-7">
            이 숫자를 먼저 세워 두는 것은 뒤에 나오는 제도를 모두 이 532억 원에서 얼마를 움직이는지로 따지기 때문이다. 요금표가 두 해 반 동안 얼마나 올랐고, 2027년에 시행될 지역요금제가 그 가운데 얼마를 되돌리며, 직접 PPA나 자가 발전은 몇 %를 대신할 수 있는지를 같은 센터로 계산한다.
          </p>
          <p className="leading-7">
            요금표의 생김새는 <Link to="/cs/gpu/dc-power-usage-billing">전기 사용량과 요금 구조</Link> 글의 몫이라 기본요금의 12개월 래칫이나 초과사용 부가금은 여기서 되풀이하지 않는다. 살펴볼 것은 그 요금표 바깥, 곧 요금표가 바뀌어 온 경과와 한전이 아닌 곳에서 전기를 사는 길의 규제다.
          </p>
          <p className="leading-7">
            기준일은 2026년 12월 25일이다. 조문은 국가법령정보센터 본문을 옮긴 사본으로 대조했고, 정부 발표는 정책브리핑에 올라온 보도자료 본문을 열어 확인했다. 언론 보도로만 본 것은 그렇다고 적었으며 열지 못한 것은 맨 끝 상자에 모았다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 40MW 센터의 연간 전기료"
          question="평균 32MW를 쓰는 40MW 센터의 한 해 전기료는 얼마이고 kWh당 얼마일까?"
          scope="(가정) 고압A 선택III, 계약 40,000kW, 평균 32,000kW, 15분 최대수요 36,000kW, 연평균 전력량요금 139.2원에 기후환경요금 9원과 연료비조정 5원(둘 다 가정값)을 더한 153.2원, 기본요금 9,810원/kW·월. 단가는 앞선 글이 2026-12-11 한전ON 요금표에서 읽은 값이며 이번에 다시 열지 못했다."
          conclusion="연 280GWh에 전력량요금 429.5억 원과 기본요금 42.4억 원이 붙고, 세금·기금을 얹으면 약 532억 원, kWh당 약 190원이다. 평균 단가 153.2원보다 높은 것은 기본요금과 세금이 함께 들어가기 때문이다."
          steps={[
            {
              label: "연간 전력량",
              expression: "32,000kW × 8,760시간",
              result: "280,320,000kWh (약 280GWh)",
              reason: "평균 32MW가 한 해 내내 이어진다고 본 전력량이다. 계약 40MW를 전부 쓰면 350.4GWh가 된다.",
            },
            {
              label: "전력량요금",
              expression: "280,320,000kWh × 153.2원",
              result: "약 429.5억 원",
              reason: "kWh마다 붙는 몫으로, 요금표의 시간대별 단가를 24시간 평탄 부하로 평균한 값이다.",
            },
            {
              label: "기본요금",
              expression: "36,000kW × 9,810원 × 12개월",
              result: "약 42.4억 원",
              reason: "kW마다 붙는 몫이라 쓴 양과 상관없이 15분 최대수요가 정한다. 평균(32MW)이 아니라 피크(36MW)가 들어간다.",
            },
            {
              label: "소계",
              expression: "429.5억 + 42.4억",
              result: "약 471.8억 원",
              reason: "부가세와 기금을 얹기 전의 전기료다. 뒤에 나오는 인상·인하 환산은 모두 이 세전 기준이다.",
            },
            {
              label: "세금·기금 포함",
              expression: "471.8억 × 1.127",
              result: "약 532억 원",
              reason: "부가세 10%와 전력산업기반기금 2.7%를 더하는 배율이다. 기금 2.7%는 앞선 글이 한전ON에서 확인한 값이다.",
            },
            {
              label: "kWh당 실효 단가",
              expression: "532억 원 ÷ 280.32GWh",
              result: "약 190원/kWh",
              reason: "요금표의 평균 153.2원과 차이 나는 몫은 기본요금과 세금이다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            위 그림의 마지막 두 장면이 이 글의 질문이다. 같은 센터에서 두 해 반 동안 늘어난 몫은 연 199억 원이었는데 2027년에 시행될 인하는 최대로 받아도 46억 원이다. 그러니 요금이 어디로 향할지 말할 때는 인하 소식만이 아니라 올라간 몫도 함께 놓고 봐야 한다.
          </p>
        </div>
        <ContentBoundary article="dc-korea-power-price-ppa-selfgen" />
      </section>

      <section id="hikes" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 두 해 반 동안 일곱 번 올랐다</h2>
        <ShortExplainer spec={HIKES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            산업용(을) 요금은 2022년 4월부터 2024년 10월까지 일곱 번 올랐다. 아래 표는 앞선 글이 정리한 인상폭을 수전 전압별로 다시 묶은 것으로, 한전 요금표 단가끼리 빼서 맞춰 본 행(2023년 11월, 2024년 10월)과 보도로만 읽은 행을 나눠 적었다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">시점</th>
                <th className="py-2 pr-3">고압A(22.9kV급)</th>
                <th className="py-2 pr-3">고압B·C(154kV·345kV)</th>
                <th className="py-2">확인 방법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">2022.4</td><td className="py-2 pr-3">+6.9</td><td className="py-2 pr-3">+6.9</td><td className="py-2">보도 기준</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2022.7</td><td className="py-2 pr-3">+5.0</td><td className="py-2 pr-3">+5.0</td><td className="py-2">보도 기준(연료비조정)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2022.10</td><td className="py-2 pr-3">+7.4 +7.0 = +14.4</td><td className="py-2 pr-3">+7.4 +11.7 = +19.1</td><td className="py-2">보도 기준(전 용도분과 산업용(을) 추가분)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2023.1</td><td className="py-2 pr-3">+13.1</td><td className="py-2 pr-3">+13.1</td><td className="py-2">보도 기준</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2023.5</td><td className="py-2 pr-3">+8.0</td><td className="py-2 pr-3">+8.0</td><td className="py-2">보도 기준</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2023.11.9</td><td className="py-2 pr-3">+6.7</td><td className="py-2 pr-3">+13.5</td><td className="py-2">한전 요금표 단가 대조(고압A), 고압B·C는 보도</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2024.10.24</td><td className="py-2 pr-3">+16.9</td><td className="py-2 pr-3">+16.9</td><td className="py-2">한전ON 현행표와의 차이로 확인(고압A·B)</td></tr>
              <tr className="border-b font-bold"><td className="py-2 pr-3">누계</td><td className="py-2 pr-3">+71.0원/kWh</td><td className="py-2 pr-3">+82.5원/kWh</td><td className="py-2">위 일곱 칸의 합(계산)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            두 열의 합계는 왜 다를까? 산업용(을)에 얹은 추가분이 2022년 10월에는 고압A 7.0원, 고압B·C 11.7원이었고 2023년 11월에는 고압A 6.7원, 고압B·C 13.5원이었다. 두 번의 차이 4.7원과 6.8원을 합치면 11.5원이고, 71.0에 11.5를 더하면 82.5로 맞아떨어진다.
          </p>
          <p className="leading-7">
            154kV로 받는 큰 센터일수록 더 많이 올랐다는 뜻으로 읽히지만, 이는 이 표의 계산 결과에 대한 해석이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 인상 누계를 40MW 센터의 연간 금액으로"
          question="두 해 반 사이의 누계 인상은 평균 32MW를 쓰는 센터에게 연간 얼마일까?"
          scope="인상폭은 위 표의 합이고 전력량은 앞 장부의 연 280.32GWh다. 기본요금이 아니라 전력량에 붙는 단가 인상만 환산한 세전 금액이며, 154kV 값은 같은 사용량을 가정한 계산이지 고압B 요금표로 다시 계산한 것이 아니다."
          conclusion="두 해 반 사이에 늘어난 몫은 22.9kV 수전이면 연 약 199억 원, 같은 사용량을 154kV로 받으면 연 약 231억 원이다. 세전 전기료 471.8억 원의 42%와 49%에 해당한다."
          steps={[
            {
              label: "고압A 누계",
              expression: "6.9 + 5.0 + 14.4 + 13.1 + 8.0 + 6.7 + 16.9",
              result: "+71.0원/kWh",
              reason: "표의 일곱 칸을 더한 값이다. 각 칸의 확인 방법은 위 표에 있다.",
            },
            {
              label: "고압A 연간 환산",
              expression: "280.32GWh × 71.0원",
              result: "약 199.0억 원",
              reason: "kWh마다 오른 원 단위를 연 사용량에 곱했다. 1GWh가 100만 kWh라서 280.32GWh × 71.0원이 약 199억 원이다.",
            },
            {
              label: "고압B·C 연간 환산",
              expression: "280.32GWh × 82.5원",
              result: "약 231.3억 원",
              reason: "같은 사용량을 154kV로 받는다고 가정한 값이다.",
            },
            {
              label: "세전 전기료에 대한 비율",
              expression: "199.0 ÷ 471.8, 231.3 ÷ 471.8",
              result: "약 42%, 약 49%",
              reason: "앞 장부의 세전 소계 471.8억 원을 같은 기준으로 삼았다. 단 471.8억에는 이미 오른 단가가 들어 있어 인상 이전 요금 대비 비율은 아니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            2026년 4월 16일에는 시간대가 개편돼 최대부하 시간대 단가는 내리고 경부하 단가는 올랐다. 평균 인상이 아니라 시간대 이동이라, 24시간 평탄한 센터에서는 kWh당 0.3원 안팎의 차이라는 것이 앞선 글의 계산이다. 2026년 12월 11일 이후 요금표 자체가 바뀐 것은 확인하지 못했다.
          </p>
          <p className="leading-7">
            그러면 두 해 반의 인상은 어떻게 불러야 할까? 2024년 10월분은 한전ON 현행표와 2023년 11월 단가의 차이로 확인했고 그 앞의 다섯 칸은 보도 기준이어서, 합계 71.0원은 확인된 칸과 보도 칸이 섞인 값이다.
          </p>
          <p className="leading-7">
            순서를 바꿔도 합은 같지만 칸 하나가 달라지면 누계가 그만큼 움직이므로, 인용할 때는 이 점을 함께 적는 편이 안전하다.
          </p>
        </div>
      </section>
    </>
  );
}
