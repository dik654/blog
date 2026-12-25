import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { FLOOR_LOAD_SHORT } from "./viz/floor-load.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../dc-floor-load-structure.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 랙 네 자리 중 한 자리만 채운 전산실</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            새 AI 랙 여덟 대를 들일 전산실이 있다고 해 봅시다(설명용으로 구성한 가정입니다). 랙은 가득 채우면 약 1.5톤이고 도면에는 이 방 바닥의 허용치가 5kPa로 적혀 있는데, 전력과 냉각이 넉넉해도 랙을 아무 데나 놓을 수는 없습니다.
          </p>
          <p className="leading-7">
            5kPa를 평균으로 넘지 않으려면 랙 한 대에 바닥 약 3m²가 있어야 하고 랙이 선 자리는 0.72m²이니, 네 자리 중 한 자리에만 랙이 서고 여덟 대에는 약 24m²가 듭니다. 바닥이 방의 밀도를 먼저 정하는 셈인데, 전력과 냉각은 장비를 갈아 끼워 바꿀 수 있어도 슬래브 두께와 보의 깊이는 건물이 서 있는 동안 그대로라서 이 제약은 나중에 풀기 어렵습니다.
          </p>
          <p className="leading-7">
            그래서 1.5톤이 어떻게 kPa라는 숫자가 되는지를 그림으로 먼저 보고, 그 숫자를 기준값에 견주어 봅니다. 랙 한 대의 면하중과 점하중을 처음 계산하는 방법은 <Link to="/cs/gpu/datacenter-site-readiness#floor-load">데이터센터 현장 준비</Link>에서 다뤘으니, 여기서는 그 계산을 건물이 정한 설계값에 이어 붙입니다.
          </p>
        </div>
        <ShortExplainer spec={FLOOR_LOAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 1,500kg인데 발자국으로 나누면 20.4kPa, 통로까지 나누면 10.2kPa라서 숫자가 두 번 바뀝니다. 어느 쪽이 맞는지는 무엇과 견주느냐에 달려 있으니, 비교 대상부터 가려야 합니다.
          </p>
        </div>
        <ContentBoundary article="dc-floor-load-structure" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 랙에 숫자가 셋인 이유</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            같은 랙을 두고 사람마다 다른 숫자를 부르는 것은 어느 면적으로 나눴는지가 다르기 때문입니다. 현장에서는 면하중, 점하중, 설계 활하중이 따로 쓰이고, 셋은 견주는 대상도 다릅니다.
          </p>
          <p className="leading-7">
            면하중은 무게를 면적으로 나눈 값인데, 랙이 선 자리로 나누면 발자국 기준이고 앞뒤 통로의 절반씩을 더해 나누면 분담 면적(랙 한 대가 바닥에서 맡는 몫의 넓이) 기준입니다. 점하중은 랙의 네 발 같은 접지점 하나가 받는 힘이고, 설계 활하중은 건물이 방 바닥 전체에 평균으로 올려도 된다고 정한 값입니다.
          </p>
          <p className="leading-7">
            활하중은 사람과 장비처럼 옮겨질 수 있는 짐에 잡는 하중이라, 슬래브와 이중마루처럼 늘 거기 있는 고정하중은 따로 셉니다. 단위는 kPa를 쓰며 1kPa는 1kN/m²이고 중력 가속도로 환산하면 약 102kg/m²이니, 5kPa는 약 510kg/m², 12kPa는 약 1,224kg/m²입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">이름</th>
                <th className="py-2 pr-3">무엇을 나눈 값인가</th>
                <th className="py-2">무엇과 비교하나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">발자국 면하중</td>
                <td className="py-2 pr-3">랙 무게 ÷ 랙이 선 자리</td>
                <td className="py-2">한 자리에 실린 압력의 상한 감각</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">분담 면적 면하중</td>
                <td className="py-2 pr-3">랙 무게 ÷ (랙 + 통로 절반씩)</td>
                <td className="py-2">설계 활하중(방 바닥의 평균 허용치)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">점하중</td>
                <td className="py-2 pr-3">랙 무게 ÷ 접지점 수</td>
                <td className="py-2">이중마루 패널이나 슬래브의 집중 하중 허용치</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            설계 활하중은 평균을 말하므로 랙 한 대의 발자국 값과 곧바로 견주면 안 됩니다. 랙이 선 자리가 아무리 눌려도 방 전체로 퍼진 평균이 허용치 안이면 설계는 약속을 지킨 것이어서, 다음 계산에서는 분담 면적 기준의 값을 씁니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 1,500kg을 0.72m²로 나눌 때와 1.44m²로 나눌 때</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            가득 찬 랙을 1,500kg으로 가정하고(공급자 문서에 무게 항목이 없어 둔 값입니다) 폭 0.6m, 깊이 1.2m인 랙을 바닥에 놓습니다. 같은 무게를 두 면적으로 나누면 kPa로 얼마가 되고, 통로를 넓히면 얼마나 내려갈까요?
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 대의 무게를 세 이름으로"
          question="1,500kg 랙의 발자국 면하중, 분담 면적 면하중, 점하중은 각각 얼마인가요?"
          scope="랙 한 대의 무게만 셉니다. 이중마루와 배관, 천장 설비 같은 고정하중과 통로의 사람은 넣지 않습니다. g = 9.80665m/s²로 힘을 구합니다."
          steps={[
            {
              label: "발자국 면적",
              expression: "0.6m × 1.2m",
              result: "0.72m²",
              reason: "랙 외형이 바닥에 투영된 넓이입니다.",
            },
            {
              label: "발자국 면하중",
              expression: "1,500kg ÷ 0.72m²",
              result: "2,083kg/m²",
              reason: "면적당 질량입니다. 힘으로 바꾸려면 g를 곱합니다.",
            },
            {
              label: "kPa로 환산",
              expression: "2,083 × 9.80665 ÷ 1,000",
              result: "20.4kPa",
              reason: "1kPa는 1,000N/m²이고 질량에 g를 곱하면 N이 됩니다.",
            },
            {
              label: "분담 면적",
              expression: "0.6m × (1.2 + 0.6 + 0.6)m",
              result: "1.44m²",
              reason: "앞뒤 통로를 각 1.2m로 두고(가정) 마주 보는 열과 반씩 쓴다고 보아 절반인 0.6m씩을 더합니다.",
            },
            {
              label: "분담 면적 면하중",
              expression: "1,500 ÷ 1.44 → 1,042kg/m²",
              result: "10.2kPa",
              reason: "방 바닥의 평균을 가늠하는 값이라 설계 활하중과 견줄 수 있습니다.",
            },
            {
              label: "통로를 3.0m로 넓히면",
              expression: "1,500 ÷ (0.6 × 3.0) → 833kg/m²",
              result: "8.2kPa",
              reason: "분담 면적이 1.8m²가 되어 같은 랙도 평균이 20% 가까이 내려갑니다.",
            },
            {
              label: "점하중",
              expression: "1,500kg ÷ 4",
              result: "375kg, 3.68kN",
              reason: "네 발에 고르게 나뉜다고 둔 값이며 실제는 장비 배치에 따라 한쪽으로 치우칩니다.",
            },
          ]}
          conclusion="같은 1,500kg이 발자국 기준 20.4kPa, 분담 면적 기준 10.2kPa, 발 하나에는 3.68kN입니다. 방 평균과 견주는 값은 10.2kPa입니다."
          caveats={[
            "1,500kg과 통로 1.2m, 마주 보는 열과 반씩 쓴다는 것은 모두 설명용 가정입니다.",
            "분담 면적으로 나눈 값은 감을 잡는 용도이고, 실제 판정은 슬래브와 보에 하중 배치를 올려 구조 검토로 합니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            무게는 그대로인데 통로를 넓히면 방 평균이 내려가니, 같은 바닥에서도 랙을 띄엄띄엄 놓거나 통로를 넉넉히 잡으면 허용치 안에 들어옵니다. 그렇다면 10.2kPa는 큰 숫자일까요? 기준값이 없으면 알 수 없으니, 다음 절에서 해설 기사에 실린 전산실 바닥의 값과 견주고 거꾸로 랙 한 대에 몇 m²가 필요한지도 구합니다.
          </p>
        </div>
      </section>
    </>
  );
}
