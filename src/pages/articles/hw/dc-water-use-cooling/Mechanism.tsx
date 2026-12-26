import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EVAPORATION_WATER_SHORT } from "./viz/evaporation.shorts";
import { WUE_HEAD_SHORT } from "./viz/wue.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 0(small-case) → 1(wue). 숫자는 ../dc-water-use-cooling.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 열 1MW가 한 시간에 물 몇 리터를 데려가는지 손으로 세기</h2>
        <ShortExplainer spec={EVAPORATION_WATER_SHORT} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            물이 증발하면 얼마나 많은 열을 가져가는지만 알면 나머지는 나눗셈이다. NIST 물성표에서 30°C의 포화 증기 엔탈피 2,555.5kJ/kg과 포화 액체 엔탈피 125.73kJ/kg의 차를 구하면, 물 1kg이 증발하며 가져가는 열은 약 2,430kJ이다. 아래 계산 장부는 이 값으로 증발량을 구한 뒤 농축 배수에 따라 보충수가 얼마나 달라지는지 따라간다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 열 1MW, 한 시간, 증발식 냉각탑"
          question="열 1MW를 한 시간 증발로 버릴 때 증발량과 보충수는 각각 몇 리터일까?"
          scope="열은 전부 증발로 버리고 공기를 데우는 현열 몫과 비산은 뺀다. 물성은 30°C 값이고 농축 배수 C는 가정이다. 보충수 = 증발 + 블로다운이며 블로다운 = 증발 ÷ (C − 1)이다."
          steps={[
            {
              label: "잠열",
              expression: "2,555.5 − 125.73",
              result: "2,429.8kJ/kg",
              reason: "30°C 포화 증기와 포화 액체의 엔탈피 차이다. 20°C는 2,453.5, 100°C는 2,256.4라 온도가 높을수록 조금 줄어든다.",
            },
            {
              label: "한 시간의 열",
              expression: "1,000kJ/s × 3,600s",
              result: "3,600,000kJ",
              reason: "1MW는 초당 1,000kJ이다.",
            },
            {
              label: "증발 질량",
              expression: "3,600,000 ÷ 2,429.8",
              result: "1,481.6kg",
              reason: "버릴 열을 물 1kg당 가져가는 열로 나눈다.",
            },
            {
              label: "증발 부피",
              expression: "1,481.6 ÷ 0.99561",
              result: "약 1,488L",
              reason: "30°C 물의 밀도가 995.61kg/m³라 1kg이 약 1.0044L이며, 열 1kWh당 약 1.49L인 셈이다.",
            },
            {
              label: "블로다운(C = 3)",
              expression: "1,488 ÷ (3 − 1)",
              result: "744L",
              reason: "농도가 3배가 될 때까지 쓰려면 증발량의 절반을 버려야 한다.",
            },
            {
              label: "보충수(C = 3)",
              expression: "1,488 + 744",
              result: "2,232L",
              reason: "새로 넣어야 하는 물은 사라진 두 몫의 합.",
            },
            {
              label: "보충수(C = 6)",
              expression: "1,488 + 1,488 ÷ (6 − 1)",
              result: "1,786L",
              reason: "블로다운이 298L로 줄어 3일 때보다 보충수가 20% 적다.",
            },
          ]}
          conclusion="열 1MW당 한 시간 증발은 약 1,488L이고, 보충수는 농축 배수 3이면 2,232L, 6이면 1,786L이다. 보충수를 줄일 길은 블로다운 몫뿐이라 농축 배수를 아무리 올려도 증발량 1,488L 밑으로는 내려가지 않는다."
          caveats={[
            "농축 배수 3과 6은 설명용 가정이다. 실제 상한은 보충수의 수질과 수처리가 정한다.",
            "FEMP 문서는 3에서 6으로 올리면 보충수 20%, 블로다운 50%가 줄어든다고 적는다. 위 식에서는 블로다운이 744L에서 298L로 60% 줄기 때문에 보충수는 문서와 같지만 블로다운은 다르다. 비산을 뺀 식이라 생기는 차이인지는 확인하지 못했다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            표로 놓으면 농축 배수를 올릴수록 이득이 빠르게 줄어드는 모양이 보인다. 아래 값은 모두 열 1MW를 한 시간 버릴 때의 리터다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">농축 배수 C</th>
                <th className="py-2 pr-3">블로다운</th>
                <th className="py-2 pr-3">보충수</th>
                <th className="py-2">증발 대비</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">2</td><td className="py-2 pr-3">1,488</td><td className="py-2 pr-3">2,976</td><td className="py-2">2.00배</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3</td><td className="py-2 pr-3">744</td><td className="py-2 pr-3">2,232</td><td className="py-2">1.50배</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4</td><td className="py-2 pr-3">496</td><td className="py-2 pr-3">1,984</td><td className="py-2">1.33배</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">6</td><td className="py-2 pr-3">298</td><td className="py-2 pr-3">1,786</td><td className="py-2">1.20배</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">10</td><td className="py-2 pr-3">165</td><td className="py-2 pr-3">1,653</td><td className="py-2">1.11배</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            홀 하나로 옮겨 보면 감이 온다. IT 부하 10MW를 열 10MW로 보고 농축 배수 4(가정)로 돌리면 시간당 증발이 14,881L, 보충수가 약 19,840L이고, 이 상태로 연 8,760시간을 돌면 약 173,800m³가 된다. 한 해 내내 풀부하로 돌며 열을 전부 증발로 버린다는, 가장 큰 쪽의 가정이다.
          </p>
          <p className="leading-7">
            실제 냉각탑은 열의 일부를 공기를 데우는 데 쓰고, 겨울이나 바깥 공기가 선선한 시간에는 증발을 거의 하지 않으므로 연평균은 이보다 낮다. 얼마나 낮은지는 시설이 열을 어디로 버리느냐에 달려 있다. 다음 절에서는 물 사용량을 숫자 하나로 줄이는 방법과 그 숫자가 가리는 것을 보자. 연 외기 냉방 시간은 <Link to="/cs/gpu/dc-cooling-operations#operations">데이터센터 냉각 운영</Link>에 도시별 계산이 있다.
          </p>
        </div>
      </section>

      <section id="wue" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. WUE라는 한 숫자가 말해 주는 것과 가리는 것</h2>
        <ShortExplainer spec={WUE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            물 사용 효율 WUE는 한 해 시설이 쓴 물(L)을 같은 기간 IT 장비가 쓴 에너지(kWh)로 나눈 값으로, 전력 효율 PUE와 같은 자리에서 쓰는 지표다. 앞 절의 가정 홀을 넣으면 보충수 1,984L를 IT 1,000kWh로 나눈 약 1.98L/kWh가 나온다. 열 1kWh당 증발 약 1.49L에 블로다운이 얹힌 숫자이니, 열을 전부 증발로 버리는 설비의 WUE는 대체로 2L/kWh 근처에서 시작한다고 읽을 수 있다(이 글의 계산이다).
          </p>
          <p className="leading-7">
            공개된 사업자 수치는 이보다 훨씬 작다. 마이크로소프트는 자사 데이터센터의 평균 WUE가 2021년 0.49L/kWh에서 최근 회계연도 0.30L/kWh로 내려갔다고 밝혔고(공급자 발표), 이 수치를 한 곳당 연 1억 2,500만 L 이상을 아낀다는 계산의 기준으로 쓴다.
          </p>
          <p className="leading-7">
            0.30이 2에 비해 작은 것은 연중 대부분을 외기나 건식으로 식히고 더운 시간에만 물을 쓰기 때문이라는 것이 이 글의 해석이다. 앞 절의 가정 홀에서 증발이 필요한 시간이 연 10%뿐이면 약 17,400m³, WUE 약 0.2L/kWh가 되어 이 범위에 든다.
          </p>
          <p className="leading-7">
            Meta의 지속가능성 페이지는 AI에 맞춘 설계의 냉각 계통에서 운영 중 물 사용이 없다고만 적을 뿐 WUE 숫자는 싣지 않았다. 지표를 내놓는 곳과 안 내놓는 곳이 이렇게 갈리니, 두 시설의 WUE를 견줄 때는 숫자 옆의 조건부터 읽어야 한다.
          </p>
          <p className="leading-7">
            WUE 한 숫자에 안 담기는 것도 셋 있다. 분모가 IT 에너지라서 같은 물을 쓰고도 서버를 효율 좋게 돌리면 숫자가 달라지고, 발전소가 전기를 만드는 데 쓴 물(간접 사용)은 들어 있지 않으며, 물을 어디서 뽑았는지도 나오지 않는다. 같은 0.3L/kWh라도 물이 넉넉한 지역과 부족한 지역에서는 뜻이 다르다.
          </p>
        </div>
      </section>
    </>
  );
}
