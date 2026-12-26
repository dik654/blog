import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { RAISED_FLOOR_SLAB_SHORT } from "./viz/slab.shorts";
import { DESIGN_VALUE_SHORT, OTHER_LOADS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(design-values) → 3(raised-floor) → 4(other-loads). 숫자는 ../dc-floor-load-structure.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="design-values" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 기준표의 바닥은 5~12kPa, 거꾸로 풀면 랙 한 대에 1.2~2.9m²</h2>
        <ShortExplainer spec={DESIGN_VALUE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전산실 바닥을 얼마로 지어야 하는지는 통신 인프라 표준 TIA-942가 권고한다. 2004년에 이 표준을 해설한 업계지 기사는 최소 150lb/ft², 권장 250lb/ft²를 적었는데, kPa로 바꾸면 약 7.2kPa와 12kPa다.
          </p>
          <p className="leading-7">
            2024년 개정판(TIA-942-C)을 해설한 기사는 면적 20m² 미만의 작은 전산실에 한해 최소를 5kPa(100lb/ft²)로 낮췄다고 전하면서, 바닥 하중은 늘 구조 기술사가 확인해야 한다는 전문가의 말을 함께 싣는다. 두 값 모두 표준 원문이 아니라 해설 기사에서 읽은 것이다.
          </p>
          <p className="leading-7">
            한국에서 짓는 건물의 값은 건축 구조 기준과 그 건물의 설계 도면이 정한다. 다만 한국 기준의 전산실 값은 원문으로 확인하지 못해 이 글에 쓰지 않았고, 아래의 5kPa, 7.2kPa, 12kPa는 위 해설 기사의 값을 비교용으로 놓은 것뿐이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">기준값</th>
                <th className="py-2 pr-3">발자국 20.4kPa는</th>
                <th className="py-2 pr-3">분담 10.2kPa는</th>
                <th className="py-2">랙 한 대에 필요한 바닥</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">5kPa (소형실 최소)</td>
                <td className="py-2 pr-3">4.1배</td>
                <td className="py-2 pr-3">2.0배</td>
                <td className="py-2">2.94m²</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">7.2kPa (최소)</td>
                <td className="py-2 pr-3">2.8배</td>
                <td className="py-2 pr-3">1.4배</td>
                <td className="py-2">2.04m²</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">12kPa (권장)</td>
                <td className="py-2 pr-3">1.7배</td>
                <td className="py-2 pr-3">0.85배(들어옴)</td>
                <td className="py-2">1.23m²</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            오른쪽 열은 거꾸로 푼 값이다. 랙의 무게는 힘으로 1,500 × 9.80665 ÷ 1,000 = 14.7kN이니, 이를 허용 활하중으로 나누면 랙 한 대가 평균을 넘지 않으려고 차지해야 할 바닥이 나온다. 5kPa이면 14.7 ÷ 5 = 2.94m²다.
          </p>
          <p className="leading-7">
            2.94m²는 발자국 0.72m²의 4.1배라서 5kPa 바닥에는 네 자리 중 한 자리에만 랙이 선다. 12kPa 바닥이면 1.23m²로 충분해, 통로를 포함한 분담 면적 1.44m²가 이미 그 안에 든다. 같은 랙이 놓일 수 있는 밀도가 바닥에 따라 두 배 넘게 갈리는 셈이다.
          </p>
          <p className="leading-7">
            다만 이 역산은 허용치가 방 평균이라는 전제 위에서만 맞는다. 도면의 허용치가 어떤 면적에 대한 값인지, 집중 하중은 따로 정해져 있는지는 구조 도면에서 읽어야 하므로 표는 질문을 던지는 용도로 보면 된다. 바닥의 숫자가 정해지고 나면 그 바닥이 어떻게 생겼는지가 문제다.
          </p>
        </div>
      </section>

      <section id="raised-floor" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 이중마루는 어디서 먼저 한계에 닿을까</h2>
        <ShortExplainer spec={RAISED_FLOOR_SLAB_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이중마루(액세스 플로어)는 슬래브 위에 받침대를 세우고 그 위에 패널을 깔아 바닥을 띄운 구조다. 패널 밑 빈 공간으로 찬 공기와 케이블이 지나가고 랙은 패널 위에 서기 때문에, 랙의 네 발 아래 패널 한 장이 점하중을 먼저 받는다.</p>
          <p className="leading-7">
            1,500kg 랙이면 발 하나가 375kg(3.68kN)이라 패널의 점하중 등급이 그보다 높아야 한다. 등급은 제품마다 달라 이 글은 숫자를 쓰지 않았으니 제조사 표로 확인하면 된다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            패널을 지난 힘은 받침대 하나하나를 거쳐 슬래브에 점으로 닿는다. 이중마루를 걷으면 이 길이 사라져 슬래브와 보의 검토만 남지만, 거꾸로 슬래브가 약하면 패널을 아무리 단단히 해도 소용이 없다.
          </p>
          <p className="leading-7">
            이중마루가 부딪히는 두 번째 한계는 하중이 아니라 바람이다. ASHRAE TC 9.9의 2021년 백서에 따르면 업계 최상급 바닥 타일 한 장이 내는 공기가 1,900cfm(분당 입방피트)인데, 서버가 100cfm/U 이상을 요구하면 타일 하나로는 랙의 19U밖에 못 채우고 40~50kW 랙은 최대 5,000cfm을 원한다.
          </p>
          <p className="leading-7">
            100kW 랙을 공기로만 식히려면(공기 온도 상승 10K 가정) 약 17,500cfm이 필요해 최상급 타일 9장분이니, 타일 하나 폭의 랙에는 바닥 송풍이 댈 수 없다. 이 계산은 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit#overview">수냉이 건물에 요구하는 것</Link>에서 이어진다.
          </p>
          <p className="leading-7">
            그렇다고 수냉이면 이중마루를 반드시 걷는다는 말은 아니다. 같은 백서는 랙 옆 CDU를 자리가 있으면 이중마루 밑에 둘 수 있다고 하며 배관이 통로 위로 지나가는 안도 함께 드는데, 신축에서 슬래브 직접 설치가 늘고 있다는 통계는 찾지 못했다. 한계가 둘이라 걷어 내는 설계가 나올 이유가 있다는 데까지만 이 글은 말한다.
          </p>
        </div>
      </section>

      <section id="other-loads" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 랙 밖에서 바닥과 천장에 실리는 것</h2>
        <ShortExplainer spec={OTHER_LOADS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            수랭 랙이면 열교환 장치 CDU, 물이 찬 배관, 전력을 나르는 버스웨이(굵은 도체를 담은 통), 케이블 트레이가 건물에 더해지는데, 이 가운데 무게를 공개 자료로 확인한 것은 거의 없다. Supermicro의 GB200 NVL72 자료(공급자 자료)에도 랙 안에 넣는 4U 250kW CDU와 열 단위 1.3MW 인로(in-row) CDU가 나오지만 크기와 용량만 있고 무게 항목은 없었다.
          </p>
          <p className="leading-7">
            ASHRAE 백서는 전력, 냉각, 네트워크 트레이와 소방 설비가 같은 천장 공간을 다툰다고 적는다. 물 자체의 무게는 아래 계산처럼 평균으로 나누면 랙 한 대의 압력에 비해 미미하다. 배관이 문제인 까닭은 무게보다 지나갈 자리와 한 점에 몰리는 힘, 곧 CDU의 받침과 헤더 접속부와 행거 자리에 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 머리 위 물 찬 배관"
          question="안지름 50mm 배관 100m에 찬 물은 얼마이고, 통로 300m² 위에 평균으로 퍼지면 얼마일까?"
          scope="관 속 물의 무게만 센다. 관 자체와 보온재, 접속부, 행거, 매다는 철물은 넣지 않는다. 물의 밀도는 약 1,000kg/m³로 둔다."
          steps={[
            {
              label: "관 단면",
              expression: "π × (0.025m)²",
              result: "0.00196m²",
              reason: "안지름 50mm(가정)의 반지름 25mm로 구한 흐르는 단면이다.",
            },
            {
              label: "100m의 물 부피",
              expression: "0.00196m² × 100m",
              result: "0.196m³",
              reason: "1m당 약 2L가 찬다.",
            },
            {
              label: "물 질량",
              expression: "0.196m³ × 1,000kg/m³",
              result: "약 196kg",
              reason: "랙 한 대 1,500kg의 약 13%다.",
            },
            {
              label: "통로 300m² 위에 평균",
              expression: "196kg ÷ (100m × 3m)",
              result: "0.65kg/m²",
              reason: "통로 폭 3m(가정) 위를 지나는 관 한 줄이라고 둔다.",
            },
            {
              label: "kPa로 환산",
              expression: "0.65 × 9.80665 ÷ 1,000",
              result: "0.0064kPa",
              reason: "발자국 20.4kPa의 약 3,000분의 1이다.",
            },
          ]}
          conclusion="관 속 물의 무게는 평균으로는 거의 보이지 않는다. 문제는 관과 보온재와 행거가 한 점에 모으는 힘과, 관이 지나가는 자리다."
          caveats={[
            "안지름 50mm, 관 한 줄 100m, 통로 3m는 설명용 가정이고 실제 관경은 유량으로 정한다.",
            "천장 매달림 하중의 설계 기준값은 공개 자료로 확인하지 못해 쓰지 않았다. 도면의 값과 견줘야 한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            건물 규모로 보면 이 모든 것이 합쳐진다. Microsoft는 위스콘신 AI 데이터센터에 구조용 강재 2,650만 lb(약 1.2만 톤), 깊은 기초 말뚝 46.6마일(약 75km), 기계 배관 72.6마일(약 117km)을 썼고 랙을 두 층으로 쌓아 랙 사이 거리를 줄였다고 소개한다(공급자 발표).
          </p>
          <p className="leading-7">
            한 건물의 사례일 뿐 일반 기준은 아니지만, 랙을 위층에도 놓는 설계라면 아래층 천장이 위층 바닥이라서 지금까지 본 바닥 계산이 층마다 되풀이된다. 바닥 말고도 위로 쌓이는 높이와 랙이 들어오는 길이 남았다.
          </p>
        </div>
      </section>
    </>
  );
}
