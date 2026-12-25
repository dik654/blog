import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { RACK_KW_SHORT } from "./viz/mw.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(rack-kw) → 4(floor-load) → 5(liquid-boundary). 바닥·수냉의 원리는 ②③ 글이 소유하고 여기서는 묻는 법만 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="rack-kw" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 랙당 kW라는 문장이 평균인지 상한인지</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전기가 있어도 랙 한 대에 얼마까지 줄 수 있는지는 또 다른 질문입니다. 센터 계약서에 &quot;랙당 10kW&quot;라고 적혀 있을 때 이 문장은 열 전체를 나눈 평균일 수도, 랙 하나가 넘을 수 없는 상한일 수도 있고, 어느 쪽이냐에 따라 같은 AI 랙이 들어가거나 못 들어갑니다.
          </p>
        </div>
        <ShortExplainer spec={RACK_KW_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 평균으로 읽을 때와 상한으로 읽을 때"
          question="한 열 10대에 랙당 10kW라고 적힌 계약에서 한 대 130kW인 AI 랙은 어떻게 판정되나요?"
          scope="설명용 가정입니다. 한 열 랙 10대, 계약 문구 랙당 10kW, AI 랙 한 대 130kW. 실제 센터의 값이 아닙니다."
          conclusion="계약의 랙당 10kW가 평균이든 상한이든 130kW 랙 한 대는 들어가지 못하므로, 고밀도 구역의 한도(kW)를 센터에 따로 물어야 합니다."
          steps={[
            {
              label: "평균으로 읽으면",
              expression: "10kW × 10대 = 100kW(열의 한도)",
              result: "열 한도 100kW",
              reason: "다른 랙이 덜 쓰면 어떤 랙이 더 써도 되는 읽기입니다.",
            },
            {
              label: "AI 랙 한 대",
              expression: "130kW > 100kW",
              result: "열 한도 초과",
              reason: "나머지 9대를 비워도 한 대가 열 전체의 한도를 넘습니다. 평균으로 읽어도 계약 문구 그대로는 안 됩니다.",
            },
            {
              label: "상한으로 읽으면",
              expression: "130kW > 10kW",
              result: "한 대도 불가",
              reason: "열이 비어 있어도 랙 하나가 상한을 넘어 들어갈 수 없습니다.",
            },
            {
              label: "그래서 필요한 값",
              expression: "고밀도 구역 한도(kW) ÷ 랙당 kW",
              result: "구역에 들어가는 랙 수",
              reason: "예를 들어 구역 한도가 650kW라면 650 ÷ 130 = 5대입니다. 650은 이 계산을 보이려는 가정이고 센터가 말해 줘야 하는 값입니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            기존 센터가 가정해 온 랙 전력에서는 문구가 평균이든 상한이든 크게 문제 되지 않았지만, AI 랙은 그 가정을 훌쩍 넘습니다. 그래서 묻는 것이 문구 하나에서 셋으로 늘어납니다. 고밀도 구역이 따로 있는지, 그 구역의 전력 한도가 몇 kW인지, 한도 안에 랙이 몇 대까지 들어가는지입니다.
          </p>
          <p className="leading-7">
            랙에 전기를 넣는 방식도 함께 묻습니다. 교류 3상으로 주는지 직류 버스바(랙 뒤에서 전기를 모아 나르는 금속 막대)로 주는지, 전압은 얼마인지가 AI 랙의 전원 장치와 맞아야 하기 때문입니다. 어느 방식이 맞는지는 랙 제조사 문서가 정할 일이라 여기서 값을 적지 않습니다.
          </p>
        </div>
      </section>

      <section id="floor-load" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 바닥 허용 하중은 숫자와 면적을 함께 받는다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바닥은 센터가 &quot;튼튼합니다&quot;라고 답하게 두지 않고 숫자로 받습니다. 허용 하중을 kN/m² (또는 kg/m²)로, 어느 면적에 퍼진 값인지와 한 점에 몰리는 집중 하중 허용치와 함께 받고, 이중마루인지 콘크리트 슬래브 위인지도 확인합니다. 구조 기준과 보강의 원리는 <Link to="/cs/gpu/dc-floor-load-structure">바닥 하중과 구조</Link>에서 풀었습니다.
          </p>
          <p className="leading-7">
            왜 면적까지 묻는지는 거꾸로 계산하면 보입니다. 랙 한 대가 1,500kg이라고 가정하면(AI 랙 무게를 공급자 원문으로 확인하지 못해 가정으로 둔 값입니다) 바닥을 누르는 힘은 1,500 × 9.80665 ÷ 1,000 ≈ 14.7kN이고, 허용값이 5kPa라면 랙 한 대가 차지해야 하는 면적은 14.7 ÷ 5 ≈ 2.9㎡, 12kPa라면 1.2㎡입니다.
          </p>
          <p className="leading-7">
            같은 랙이 같은 방에 있어도 허용값이 낮으면 랙 사이를 비워야 하고, 그 비는 면적만큼 랙 수가 줄어드니 1절의 &quot;랙 몇 대&quot;가 바닥에서 한 번 더 깎입니다. 5kPa와 12kPa는 설명용으로 둔 값이고 건축구조기준의 전산실 활하중은 이번에 원문으로 확인하지 못해 쓰지 않았습니다.
          </p>
          <p className="leading-7">
            반입 경로도 같은 질문입니다. 화물 엘리베이터의 정격과 문 높이와 경사로가 랙을 실은 채 지나갈 수 있어야 하고, 랙 한 대의 면하중과 점하중 감각은 <Link to="/cs/gpu/datacenter-site-readiness">현장 준비</Link> 글에 있습니다.
          </p>
        </div>
      </section>

      <section id="liquid-boundary" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 수냉은 시설 물이 어디까지 오고 누가 책임지는지</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            수냉 랙을 받는다는 센터에는 시설의 차가운 물이 랙 가까이까지 올 수 있는지부터 묻습니다. 공급 온도와 유량과 압력이 얼마인지, 수질은 누가 관리하는지, 열을 물로 옮기는 장치(CDU)는 센터 것인지 입주자 것인지가 답으로 필요합니다. 배관과 층고가 건물에 요구하는 것은 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉과 건물 개조</Link> 글에 있고, 운영 중의 수질과 누수는 <Link to="/cs/gpu/dc-cooling-operations">냉각 운영</Link> 글에 있습니다.
          </p>
          <p className="leading-7">
            계약 쪽에는 더 큰 걸림돌이 있습니다. ASHRAE TC 9.9의 2021년 백서는 코로케이션 센터에서 서비스 수준 계약이 랙 가까이에 물을 두지 않도록 일부러 써 놓은 경우가 있다고 적었고, 그렇다면 그 센터는 공기 냉각만 남아 열 단위 냉각이나 후면 도어, 서버 안쪽 수냉의 이점을 쓸 수 없다고 짚었습니다. 물이 새면 옆 랙까지 젖을까 걱정하는 것인지 1차 물을 들이기 싫은 것인지는 백서도 모른다고 합니다.
          </p>
          <p className="leading-7">
            그래서 책임 경계를 문서로 받습니다. 2차 루프(랙 쪽 물 회로)에서 누수가 나면 장비 손해는 누가 지는지, 센터 약관에 &quot;랙 근처 물 금지&quot; 같은 조항이 있는지, 수냉 랙의 CDU를 입주자가 가져와도 되는지를 묻습니다. 이 항목은 소개서에 나오지 않고 계약서 별첨에 있는 경우가 많습니다.
          </p>
          <p className="leading-7">
            수냉이라고 열이 전부 물로 빠지는 것도 아닙니다. 가정으로 130kW 랙의 15%가 공기로 나간다고 하면 19.5kW(130 × 0.15)를 식힐 공조가 랙마다 따로 필요하고, 센터가 수냉만 준비하고 공조 용량을 안 남겼다면 물은 되는데 방이 더워지는 일이 생깁니다. 15%는 설명용 가정이며 실제 비율은 랙 제조사가 밝힌 값을 받아야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
