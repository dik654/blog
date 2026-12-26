import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { MW_THREE_NUMBERS_SHORT } from "./viz/mw.shorts";
import { COLO_POWER_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(three-numbers) → 2(power-confirmed). 숫자는 ../dc-colocation-due-diligence-ai.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. &quot;100MW 센터&quot;의 100MW는 무엇의 크기일까</h2>
        <ShortExplainer spec={MW_THREE_NUMBERS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            AI 랙을 몇 대 넣을 상면을 구하려고 센터 소개서를 받았는데, 첫 장에 큼직하게 100MW라고 적혀 있다고 해 보자(설명용으로 구성한 장면이다). 이 숫자로 랙이 몇 대 들어갈지 계산하려면 먼저 무엇의 100MW인지 알아야 하는데, 소개서는 대개 그 말을 적지 않는다.
          </p>
          <p className="leading-7">
            한 사업자가 공개한 하남 센터의 자산 소개에는 수전용량 40MW, 목표 IT 부하 25.44MW, 연면적 41,919㎡, 서버랙 2,800개, 준공 2023년 11월 28일이 나란히 적혀 있다(사업자 자료이고 2026년 12월 25일에 열어 확인했다). 같은 센터를 40MW로도, 25.44MW로도 부를 수 있다는 뜻이다.
          </p>
          <p className="leading-7">
            그런 소개서를 받으면 계약 전에 무엇을 되물어야 할까? 전기가 들어오는지(2절), 랙 한 대에 몇 kW까지 주는지(3절), 바닥과 수냉과 등급과 회선은 어떤지(4~7절)를 차례로 묻고 마지막에 점검표 한 장으로 줄인다. 바닥의 구조는 <Link to="/cs/gpu/dc-floor-load-structure">바닥 하중과 구조</Link>, 수냉이 건물에 요구하는 것은 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉과 건물 개조</Link>, 전기를 받는 심사는 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가</Link> 글에서 풀었으니 여기서는 그 결과를 어떻게 묻는지만 다룬다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 그림은 가정으로 둔 100MW 센터를 한 겹씩 벗겨 간다. 받을 수 있는 크기(수전 용량)에서 한전과 계약한 크기(계약 전력)로, 다시 서버가 실제로 쓰는 크기(IT 부하)로 내려오면 값이 줄고, 마지막에 랙 한 대의 크기로 나누면 랙 수가 나온다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 하남 숫자와 AI 랙 한 대의 크기"
          question="수전 40MW·목표 IT 부하 25.44MW라는 두 숫자에서 랙은 몇 대 나올까?"
          scope="수전 40MW와 IT 부하 25.44MW, 랙 2,800개는 사업자 자료의 값이고 두 값이 같은 시점의 계획인지는 모른다. AI 랙 한 대 130kW는 설명용 가정이다."
          conclusion="수전 40MW 가운데 IT 몫은 약 64%다. 같은 전기를 130kW 랙에 쓰면 2,800랙이 아니라 약 195랙이 채워지므로 랙 수와 전기량은 따로 확인해야 한다."
          steps={[
            {
              label: "수전 대비 IT 부하",
              expression: "25.44 ÷ 40",
              result: "63.6%",
              reason: "건물이 받는 전기의 약 64%만 서버 몫이라는 뜻이다. 나머지가 냉각·손실·여유분인지 계약이 덜 된 것인지는 소개서만으로 알 수 없다.",
            },
            {
              label: "랙당 평균",
              expression: "25,440kW ÷ 2,800랙",
              result: "약 9.1kW",
              reason: "랙 2,800개에 목표 IT 부하를 단순히 나눈 평균이다. 이 센터가 AI 랙을 받아 준다는 뜻은 아니다.",
            },
            {
              label: "AI 랙으로 채우면",
              expression: "25,440kW ÷ 130kW",
              result: "약 195랙",
              reason: "같은 전기를 한 대 130kW 랙에 쓰면 2,800개는커녕 200대도 채 안 된다. 랙 수와 전기가 따로 움직인다는 점이 3절의 질문으로 이어진다.",
            },
          ]}
        />
        <ContentBoundary article="dc-colocation-due-diligence-ai" />
      </section>

      <section id="power-confirmed" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 전기가 이미 계약되어 있나, 신청 중인가</h2>
        <ShortExplainer spec={COLO_POWER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            첫 질문은 소개서의 MW가 한전과 계약이 끝난 값인지, 아직 신청하거나 협의하는 중인 값인지다. 10MW 이상의 전기는 심사를 통과해야 계약할 수 있으니(<Link to="/cs/gpu/dc-grid-impact-assessment-korea#paper-trail">서류 다섯 장</Link>), 건물을 100MW로 지었다는 말이 곧 100MW를 쓸 수 있다는 말은 아니다.
          </p>
          <p className="leading-7">
            그래서 센터에는 계통영향평가 통보서를 받았는지, 받았다면 용량과 발급일과 유효기간(1년, 불가피한 사유가 있으면 만료 2개월 전까지 신청해 1년 범위에서 한 번 연장)이 어떻게 되는지, 통보서가 지금 상면을 빌려줄 사업자 이름으로 되어 있는지를 묻는다. 통보서는 받은 사람에게만 효력이 있어 다른 곳으로 넘길 수 없다.
          </p>
          <p className="leading-7">
            증설 여지도 같은 방식으로 따진다. 지금 계약한 용량 위로 더 받으려면 평가를 다시 받아야 하고(<Link to="/cs/gpu/dc-grid-impact-assessment-korea#where-10mw">추가 10MW도 대상</Link>), 그때는 첫 용량이 이미 변전소 부하에 들어가 있어 처음보다 불리하다. 센터가 &quot;증설 가능&quot;이라고 말한다면 무엇을 되물을까? 평가를 이미 받았다는 뜻인지, 앞으로 받을 계획이라는 뜻인지다.
          </p>
          <p className="leading-7">
            회선 구성도 그 자리에서 묻는다. 두 회선을 받는다는 센터에는 두 회선이 서로 다른 변전소에서 오는지, 같은 변전소의 다른 변압기에서 오는지를 확인한다. 한전 시행세칙의 기본은 같은 변전소의 다른 변압기이고 다른 변전소는 협의로 얻는 것이라, 변전소 사고에 함께 끊기는지는 <Link to="/cs/gpu/dc-power-intake-path#why-two">전기 인입 경로</Link>에서 본 대로 소개서 문장만으로는 알 수 없다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">센터가 한 말</th>
                <th className="py-2 pr-3">되물을 것</th>
                <th className="py-2">받아야 할 답의 모양</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">100MW 센터다</td>
                <td className="py-2 pr-3">수전·계약·IT 중 어느 MW인가</td>
                <td className="py-2">세 값을 각각 적은 문서</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">전력은 확보했다</td>
                <td className="py-2 pr-3">평가 통보서가 있는가</td>
                <td className="py-2">용량·발급일·유효기간·사업자 이름</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">증설도 가능하다</td>
                <td className="py-2 pr-3">추가분 평가를 받았는가</td>
                <td className="py-2">받았다면 통보서, 아니면 일정과 책임</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2회선이다</td>
                <td className="py-2 pr-3">어느 변전소에서 오는가</td>
                <td className="py-2">변전소 이름과 변압기 구분</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표의 오른쪽 열을 문서로 받는 것이 핵심이다. 말로 들은 답은 계약 협상이 끝나면 증거가 남지 않지만, 문서로 받아 두면 나중에 용량이 달라졌을 때 어느 쪽 책임인지 따질 근거가 된다. 센터가 공개를 꺼리는 항목이 있다면 그 사실 자체가 판단 재료다.
          </p>
        </div>
      </section>
    </>
  );
}
