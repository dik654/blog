import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { AIR_VS_WATER_FLOW_SHORT } from "./viz/flow.shorts";
import { LIQUID_LOOP_BUILDING_SHORT } from "./viz/loop.shorts";
import { SAME_HEAT_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../dc-liquid-cooling-building-retrofit.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 최상급 바닥 타일 한 장으로도 바람이 모자란 랙</h2>
        <ShortExplainer spec={AIR_VS_WATER_FLOW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이중마루 밑으로 찬 공기를 불어 올리는 전산실에서 랙이 40~50kW를 내기 시작했다고 해 보자. ASHRAE TC 9.9의 2021년 백서에 따르면 이런 랙은 공기가 최대 5,000cfm(분당 입방피트)까지 필요한데, 업계 최상급 바닥 타일 한 장이 내는 바람은 1,900cfm이다.
          </p>
          <p className="leading-7">
            서버가 U(랙 높이 단위)당 100cfm 이상을 요구하면 타일 하나로는 랙의 19U밖에 못 채워서, 42U 랙(가정)이면 절반도 안 되는 셈이다. 랙이 100kW로 올라가면 공기로만 식히는 데 약 17,500cfm이 드니, 최상급 타일 9장 가까이가 한 랙 앞에 있어야 한다.
          </p>
          <p className="leading-7">
            그래서 열을 공기가 아니라 물로 뺀다. 그런데 물을 쓰면 문제가 사라지는 것이 아니라 건물이 받아야 할 것이 바뀐다. 바닥 밑 송풍 대신 배관이 전산실 안으로 들어오는데, 그 배관은 지나갈 길과 매달 자리와 천장 높이와 계약서의 허락을 요구한다.
          </p>
          <p className="leading-7">
            먼저 같은 100kW를 공기와 물로 뺄 때 흘려야 하는 양이 얼마나 다른지 재 보고, 이어서 물이 건물 어디를 지나는지 따라가 보자. 냉각수의 수질과 펌프가 멈췄을 때 남는 시간은 <Link to="/cs/gpu/dc-cooling-operations#trace">데이터센터 냉각 운영</Link>에서 다뤘으니, 여기서는 건물 쪽 요구에 집중한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            눈여겨볼 것은 둘이다. 같은 열을 공기는 시간당 약 3만 m³, 물은 분당 144L로 나른다. 그리고 그렇게 물로 옮겨도 수랭 랙의 열 일부는 여전히 공기로 나간다.
          </p>
        </div>
        <ContentBoundary article="dc-liquid-cooling-building-retrofit" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 칩의 열이 건물 밖까지 지나는 물길은 둘</h2>
        <ShortExplainer spec={LIQUID_LOOP_BUILDING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            칩에서 나온 열은 물에 실려 건물 밖으로 나가는데, 그 사이에 물길이 둘로 나뉜다. 서버와 랙 안을 도는 물과 건물 설비가 대는 물이 중간의 열교환 장치 CDU(냉각수 분배 장치)에서 만나 열만 주고받는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            서버 쪽 순환은 2차 루프, 건물 쪽 순환은 1차 루프라고 부른다. 서버 쪽 물은 머리카락 굵기쯤 되는 콜드플레이트 유로를 지나야 해서 수질과 필터를 따로 엄격히 지켜야 한다. 게다가 건물 쪽 물과 한 계통으로 묶으면 건물 설비의 사정이 서버 안까지 번지기 때문에 보통 둘로 가른다.
          </p>
          <p className="leading-7">
            CDU는 랙 안에 들어가는 것부터 줄 전체를 맡는 것까지 크기가 다양하다. Supermicro의 GB200 NVL72 자료는 랙 안 4U 250kW와 열 단위 1.3MW 인로 CDU를 제시하고, 시설 물이 없는 곳을 위한 액체-공기형 180kW·240kW도 함께 낸다(공급자 자료).
          </p>
          <p className="leading-7">
            NVIDIA의 Vera Rubin 참조 설계도 640kW급과 1,350kW급을 예시로 들면서, 실제 용량은 열 부하와 온도와 유량과 시설수 조건과 이중화 목표로 따로 확인하라고 밝힌다.
          </p>
          <p className="leading-7">
            여기서 건물에 걸리는 요구가 보인다. 2차 루프는 랙 가까이까지, 1차 루프는 CDU에서 옥상까지 배관이 이어지고, 그 길 전체가 하중과 층고와 계약에 닿는다. 요구가 얼마나 큰지는 유량으로 재 보면 곧바로 알 수 있다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100kW를 공기로 뺄 때와 물로 뺄 때</h2>
        <ShortExplainer spec={SAME_HEAT_SHORT} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            열 100kW를 입구와 출구의 온도차 10K로 빼려면 공기와 물이 각각 얼마나 흘러야 할까? 열을 나르는 양은 흐르는 부피에 밀도와 비열과 온도차를 곱한 것이니, 거꾸로 열을 이 세 값의 곱으로 나누면 필요한 유량이 나온다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 100kW를 공기와 물로"
          question="온도차 10K에서 100kW를 빼는 공기와 물의 유량은 각각 얼마이고, 배관과 바람으로 옮기면 어떤 크기일까?"
          scope="한 랙의 열만 센다. 식은 V = Q ÷ (ρ × cp × ΔT)다. 공기는 20°C·101.325kPa 건조, 물은 30°C 포화액 물성을 쓰고, 냉각수에 글리콜을 섞는 경우는 따지지 않는다."
          steps={[
            {
              label: "공기 밀도",
              expression: "101,325 ÷ (287.05 × 293.15)",
              result: "1.204kg/m³",
              reason: "이상기체식 ρ = P ÷ RT로 구했고 공학 편람의 20°C 값 1.205와 같다.",
            },
            {
              label: "부피당 열용량",
              expression: "공기 1.204 × 1.006 / 물 995.61 × 4.1801",
              result: "공기 1.211, 물 4,162kJ/m³·K",
              reason: "물의 밀도와 비열은 NIST 물성표의 30°C 값이고, 공기 비열 1.006은 이번에 따로 열어 보지 않은 편람 값이다.",
            },
            {
              label: "공기 유량",
              expression: "100 ÷ (1.211 × 10)",
              result: "8.26m³/s = 29,700m³/h",
              reason: "약 17,500cfm이고, 온도차를 15K로 늘리면 19,800m³/h, 20K이면 14,900m³/h다.",
            },
            {
              label: "물 유량",
              expression: "100 ÷ (4,162 × 10)",
              result: "2.40L/s = 144L/분",
              reason: "온도차가 5K면 288L/분, 15K면 96L/분, 20K면 72L/분이다.",
            },
            {
              label: "부피당 열용량 비",
              expression: "4,162 ÷ 1.211",
              result: "약 3,400배",
              reason: "대표 온도와 조건을 바꾸면 값이 조금 달라지므로 이 글은 위 물성으로 직접 구한 값만 쓴다.",
            },
            {
              label: "물을 관에 넣으면",
              expression: "0.0024m³/s ÷ 2m/s = 0.0012m² → 지름 약 39mm",
              result: "안지름 약 39mm 관 하나",
              reason: "유속 2m/s는 설명용 가정이다.",
            },
            {
              label: "공기를 랙 앞면에 넣으면",
              expression: "8.26m³/s ÷ (0.6m × 2.0m)",
              result: "면풍속 약 6.9m/s",
              reason: "랙 앞면 1.2m²로 모두 들이려면 초속 약 7m의 바람이어야 한다.",
            },
          ]}
          conclusion="같은 100kW가 물로는 안지름 39mm 관 하나, 공기로는 시간당 약 3만 m³다. 부피당 열을 싣는 능력이 약 3,400배 다르기 때문이다."
          caveats={[
            "온도차 10K와 유속 2m/s는 설명용 가정이고, 공기와 물은 각 매체의 대표 온도(20°C, 30°C)에서 구했다.",
            "공급자 사양과 견주면 NVL72의 액체 115kW, 130L/분은 물 물성으로 근사해 온도차 약 12.8K다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            숫자가 건물에 주는 뜻은 이렇다. 공기 8.26m³/s를 한 랙에 불어 넣는 길은 바닥 밑 공간과 타일로는 만들 수 없지만, 물 144L/분은 관경 40mm쯤의 배관으로 지나간다. 물이 건물 안으로 들어오는 대신 바람이 줄어드는 거래인데, 그렇다고 이 거래가 모든 방식에서 같은 모양일까? 다음 절에서는 방식마다 건물에 무엇을 요구하는지 견주어 본다.
          </p>
        </div>
      </section>
    </>
  );
}
