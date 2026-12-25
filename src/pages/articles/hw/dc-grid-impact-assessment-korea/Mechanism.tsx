import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CalendarViz from "./viz/CalendarViz";
import { GRID_LOAD_RATE_SHORT } from "./viz/grid.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(calendar) → 4(load-rate). 숫자는 ../dc-grid-impact-assessment-korea.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="calendar" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100MW 센터의 달력을 전기가 들어오는 날에서 거꾸로 센다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            센터를 언제 열고 싶은지가 정해져 있다면 서류는 그 날에서 거꾸로 세어야 합니다. 조문이 정한 기한은 서류마다 흩어져 있어서 한 줄로 이어 보기 전에는 감이 오지 않으니, 전기가 들어오는 날을 T라 두고 100MW(=100,000kW) 센터를 예로 놓아 봅니다.
          </p>
          <p className="leading-7">
            아래 막대에서 파랑은 조문에 적힌 기한이고 주황은 제가 설명을 위해 둔 가정입니다. 건축허가 처리에 3개월, 공사에 24개월, 시운전에 3개월이 걸린다는 값은 실제 공기가 아니라 일정이 어떻게 맞물리는지 보이기 위한 숫자입니다.
          </p>
        </div>
        <CalendarViz />
        <CalculationWalkthrough
          title="계산 장부 · T에서 거꾸로 센 100MW 센터"
          question="전기 사용 예정일 T에 맞추려면 공급 요청과 평가서 제출, 착공은 늦어도 언제여야 하나요?"
          scope="기한은 조문 값(요청 3년 전, 기술검토 90일, 평가서 통보 3개월, 인허가 3개월 전 제출), 인허가 처리·공사·시운전은 설명용 가정입니다. 한 번에 통과하고 변전소 여유가 있다고 가정합니다."
          conclusion="조문 기한을 가정과 이어 붙이면 공급 요청부터 사용까지 36개월이 모두 쓰여서 남는 여유가 0이고, 어느 칸이든 한 달 밀리면 사용 예정일도 한 달 밀립니다."
          steps={[
            {
              label: "공급 요청 시한",
              expression: "100MW = 100,000kW → 10만kW 이상 30만kW 미만 → 사용 예정일 3년 전",
              result: "T − 36개월",
              reason: "시행령 제5조의5 제5호 다목입니다. 이 시한까지 요청하지 않으면 한전이 공급을 거부할 정당한 사유가 됩니다.",
            },
            {
              label: "한전 기술검토",
              expression: "접수 뒤 90일 안 ≈ 3개월 → T − 36 + 3",
              result: "T − 33개월",
              reason: "평가서는 이 회신을 받은 뒤에 낼 수 있어서 상한까지 걸린다고 두었습니다. 실제로는 더 빠를 수도 늦을 수도 있습니다.",
            },
            {
              label: "평가서 심의와 통보",
              expression: "제출 T − 33, 접수 뒤 3개월 안 통보 → T − 33 + 3",
              result: "T − 30개월",
              reason: "인허가 신청 3개월 전까지 내야 하는 평가서는 상한까지 걸려도 통보와 함께 인허가 신청 자격이 생기도록 맞물려 있습니다(해석).",
            },
            {
              label: "착공까지",
              expression: "인허가 처리 3개월(가정) → T − 30 + 3",
              result: "T − 27개월",
              reason: "건축허가 같은 인허가 처리 기간은 사업마다 달라서 가정으로 두었습니다.",
            },
            {
              label: "공사와 시운전",
              expression: "공사 24개월(가정) + 시운전 3개월(가정) = 27개월",
              result: "T − 27 + 27 = T",
              reason: "요청에서 사용까지 36개월 가운데 3 + 3 + 3 + 24 + 3으로 남는 여유가 0입니다. 어느 칸이든 한 달 밀리면 사용 예정일도 한 달 밀립니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            여유가 0이라는 점이 핵심입니다. 법정 시한은 가장 늦게 시작해도 되는 날이지 권장 시작일이 아니어서, 시한에 맞춰 출발하면 첫 심의에서 보완 요구를 받는 순간부터 센터 개시일이 밀립니다. 이의신청까지 가면 통보를 받은 날부터 30일 안에 신청하고 장관이 60일 안에 답하되 30일까지 늘릴 수 있어(시행령 제29조) 최대 120일이 더 듭니다.
          </p>
          <p className="leading-7">
            통보서가 나온 뒤에도 시계는 따로 돌아갑니다. 통보서는 발급일부터 1년이라 위 가정에서는 T−30에 받아 T−18까지 사용 신청을 내야 하고, 개선필요사항을 통보받은 뒤 3년 안에 착공하지 않으면 평가서를 바꿔 다시 내야 합니다(시행령 제30조 제1항).
          </p>
          <p className="leading-7">
            이 달력은 변전소에 여유가 있어서 한 번에 통과하는 경우의 가장 빠른 길입니다. 한전의 공식 표준 공기는 찾지 못했고, 선로나 변전소를 새로 지어야 하는 경우는 이 막대 어디에도 들어 있지 않습니다. 평가서 통보에서 3개월이 걸린다는 말과 실제 건물이 3개월 만에 통과한다는 말은 다른 이야기입니다.
          </p>
        </div>
      </section>

      <section id="load-rate" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 점수가 높아도 변압기가 넘치면 떨어진다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            평가는 100점 만점의 점수표처럼 보이지만 점수 앞에 거르는 관문이 있습니다. 고시는 기술 항목 55점과 비기술 항목 45점을 더해 100점으로 두고, 데이터센터는 수도권 75점, 비수도권 70점을 넘어야 통과로 칩니다. 수요를 끌어오려고 지정한 분산에너지 특화지역은 기술 항목만 보고 28점이 기준입니다(고시 별표 2).
          </p>
          <p className="leading-7">
            점수와 상관없이 떨어지는 조건은 고시 제6조 제4항에 있습니다. 평소 설비 부하율이 100% 이상이거나, 고장 때 150% 이상이거나(100~150%라면 선로 개폐 같은 조치로도 100% 밑으로 못 내릴 때), 고장 때 공급 변전소의 154/22.9kV 변압기가 100% 이상이거나, 345/154kV 변압기가 120% 이상이면 통과하지 못한 것으로 봅니다.
          </p>
          <p className="leading-7">
            이 관문을 사업자에게 불리하게 만드는 것이 같은 조 제2항입니다. 부하율을 계산할 때 신청한 계약전력만큼 전기를 다 쓴다고 가정하기 때문에, 처음엔 절반만 쓸 계획이어도 계약전력을 넉넉히 적은 만큼 부하율이 올라갑니다.
          </p>
        </div>
        <ShortExplainer spec={GRID_LOAD_RATE_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 신청한 MW가 변압기를 채우는 몫"
          question="이미 70MW를 쓰는 변전소에 40MW를 신청하면 변압기 한 대가 고장 날 때 부하율은 얼마인가요?"
          scope="설명용 가정입니다. 같은 변압기 2대, 한 대가 100MW에 해당(실제는 MVA와 역률을 따로 봅니다), 기존 부하 70MW, 신청 계약전력 40MW. 고시의 탈락 기준(고장 때 154/22.9kV 변압기 100% 이상) 하나만 본 것입니다."
          conclusion="신청한 계약전력은 전부 쓴다고 계산하므로 한 대가 고장 나면 부하율이 110%가 되어, 같은 변전소에서는 신청 규모를 줄여야 변압기 한 조건을 넘길 수 있습니다."
          steps={[
            {
              label: "신청 전 평소",
              expression: "70MW ÷ 2대 = 35MW → 35 ÷ 100",
              result: "35%",
              reason: "평소에는 두 대가 나눠 들어서 한참 여유가 있어 보입니다.",
            },
            {
              label: "신청 뒤 평소",
              expression: "(70 + 40)MW ÷ 2대 = 55MW → 55 ÷ 100",
              result: "55%",
              reason: "계약전력 40MW를 전부 쓴다고 보는 것이 고시의 계산입니다. 실제 사용이 20MW여도 같은 값입니다.",
            },
            {
              label: "한 대 고장",
              expression: "(70 + 40)MW ÷ 1대 = 110MW → 110 ÷ 100",
              result: "110%",
              reason: "100% 이상이라 이 가정에서는 점수와 상관없이 통과하지 못합니다.",
            },
            {
              label: "신청을 줄이면",
              expression: "100 − 70 = 30MW 미만이어야 → 20MW 신청이면 (70 + 20) ÷ 100",
              result: "90%",
              reason: "이 한 조건을 넘는 신청의 상한이 30MW 아래라는 뜻입니다. 선로 과부하와 점수 항목은 따로 봐야 합니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 분명해지는 것은 신청 규모가 곧 탈락선과 맞닿아 있다는 점입니다. 사업자가 나중에 쓸 것까지 미리 넉넉히 신청할수록 평가는 불리해지고, 그렇다고 줄여서 신청하면 추가 용량은 다시 평가를 받아야 합니다(시행령 제25조 제2호: 평가 뒤 추가로 10MW 이상을 쓰려는 경우).
          </p>
          <p className="leading-7">
            그래서 조금씩 늘려 가려는 계획은 처음부터 두 번의 평가를 전제로 세워야 하고, 두 번째 평가 때는 첫 번째 사용분이 이미 부하에 들어가 있습니다. 이것이 서버를 조금씩 채우는 센터가 설계 용량을 한꺼번에 확보하려는 이유 가운데 하나로 읽힙니다.
          </p>
        </div>
      </section>
    </>
  );
}
