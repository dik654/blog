import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import BillStackViz from "./viz/BillStackViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 dc-power-usage-billing.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 네 시간 시험이 1년 치 청구서에 남았습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            8월 둘째 주 목요일 오후 3시, 새로 들인 GPU 서버를 한꺼번에 최대로 돌리는 출고 시험을 네 시간 했다고 해 봅시다(가정). 그 네 시간 동안 더 쓴 전기는 2만 원어치입니다. 그런데 이 방의 청구서는 다음 해 7월분까지 매달 33만 원씩 늘어납니다.
          </p>
          <p className="leading-7">
            전기요금이 쓴 양만으로 정해지지 않기 때문입니다. 계량기는 한 달 동안 쓴 양과 함께 가장 많이 쓴 순간도 적고, 어떤 달의 그 순간은 1년 가까이 청구서에 남습니다.
          </p>
          <p className="leading-7">
            청구서에 아예 보이지 않는 쪽도 있습니다. 2024년 7월 10일 미국 동부에서 송전선 고장이 82초 동안 여섯 번 반복되자, 데이터센터들이 전압이 떨어진 것을 보고 스스로 자체 배터리와 발전기 쪽으로 넘어갔습니다. 계통에서는 약 1,500MW의 부하가 한꺼번에 사라졌습니다.
          </p>
          <p className="leading-7">
            이 글은 데이터센터가 전기를 어디서 재고 무엇에 돈을 내는지, 그리고 GPU 부하가 왜 청구서 밖에서 문제를 만드는지를 서버 10대짜리 방 하나로 따라갑니다. 전기가 건물에 들어오는 길과 이중화는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#black-box">데이터센터 전기 인입 경로</Link>에서 다뤘습니다.
          </p>
          <p className="leading-7">
            우선은 청구서에 숫자가 두 갈래로 찍힌다는 것만 기억하면 됩니다. 그 두 숫자를 누가 어디서 재는지부터 그려 봅니다.
          </p>
        </div>
        <ContentBoundary article="dc-power-usage-billing" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 계량기는 한 달에 두 숫자만 적습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 청구서는 단순합니다. 건물 입구에 전력회사의 거래용 계량기가 있고, 이 계량기가 한 달 동안 쓴 전기의 양과 15분씩 평균 낸 전력 가운데 가장 큰 값을 적습니다. 요금은 이 두 숫자에 단가를 곱해 나옵니다.
          </p>
          <p className="leading-7">
            건물 안에는 전기를 재는 자리가 훨씬 많습니다. 위에서부터 차례로 적으면 다음과 같고, 아래로 갈수록 잘게 보지만 무엇을 빼고 보는지도 달라집니다.
          </p>
          <ol>
            <li>건물 입구의 거래용 계량기: 청구서의 기준이고 15분 평균으로 봅니다.</li>
            <li>변압기와 배터리 장치, 분전반의 계측: 설비를 돌리는 데 씁니다.</li>
            <li>랙 앞 콘센트 줄의 계측: 고객 과금과 차단기 여유를 봅니다.</li>
            <li>서버 관리 칩이 추정한 전원 입력: 서버별 전력과 상한에 씁니다.</li>
            <li>GPU 보드의 센서: 작업별 GPU 전력을 봅니다.</li>
          </ol>
          <p className="leading-7">
            두 가지 질문이 여기서 갈립니다. 하나는 돈입니다. 같은 서버 전력을 어느 자리에서 재느냐에 따라 효율 지표가 달라지고, 15분 평균 하나가 1년 요금을 바꿉니다.
          </p>
          <p className="leading-7">
            다른 하나는 설비입니다. 수천 개 GPU가 같은 박자로 전력을 올렸다 내리면 1초 안팎의 출렁임이 생기는데, 15분 평균 계량기에는 거의 보이지 않지만 발전기와 배터리 장치는 그대로 받습니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 두 질문이면 충분합니다. 다음 절에서 서버 10대짜리 방의 한 달 청구서를 직접 계산해 두 숫자가 각각 얼마를 만드는지 봅니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 서버 10대 방의 한 달 전기요금은 약 1,555만 원입니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            GPU 8장짜리 서버 10대를 한 방에 두고 한 달 내내 학습을 돌리면(가정), 전력회사에서 직접 전기를 받는 센터는 얼마를 낼까요?
          </p>
        </div>
        <BillStackViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            먼저 쓴 양입니다. 서버 한 대의 명판 최대는 10.2kW이지만 학습 중 평균을 8kW로 두면 서버 10대는 80kW입니다. 냉방과 변환 손실을 더한 건물 전체는 그 1.4배인 112kW이고(가정), 한 달 730시간이면 81,760kWh가 됩니다.
          </p>
          <p className="leading-7">
            단가는 2026년 12월 11일에 한전ON 요금표에서 읽은 산업용(을) 고압A, 기본요금이 높고 사용량 단가가 낮은 셋째 선택지입니다. 계절과 시간대별 단가를 24시간 평탄 부하로 평균하면 연평균 139.2원이고, 여기에 기후환경 9원과 연료비조정 5원을 더해 kWh당 153.2원입니다.
          </p>
          <p className="leading-7">
            가장 많이 쓴 15분의 평균이 130kW였다면(가정) 그 값에 kW당 9,810원이 붙습니다. 두 몫을 더한 뒤 부가세 10%와 전력산업기반기금 2.7%를 얹습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 달 청구서"
          question="서버 10대 방이 한 달에 내는 전기요금과 kWh당 실효 단가는 얼마인가요?"
          scope="한전 직수전, 산업용(을) 고압A 선택III, 2026-12-11 현행 단가로 한 달만 셉니다. 서버 평균 전력과 PUE, 15분 최대는 가정입니다."
          steps={[
            {
              label: "건물 전체 평균 전력",
              expression: "8kW × 10대 = 80kW, 80kW × 1.4",
              result: "112kW",
              reason: "서버만 80kW를 쓰고, 냉방과 변환 손실이 그 0.4배만큼 더 붙는다고 둡니다(PUE 1.4).",
            },
            {
              label: "한 달 사용량",
              expression: "112kW × 730시간",
              result: "81,760kWh",
              reason: "1년 8,760시간을 12로 나눈 730시간 동안 쉬지 않고 돌린다고 봅니다.",
            },
            {
              label: "사용량 요금",
              expression: "81,760kWh × 153.2원",
              result: "12,525,632원",
              reason: "연평균 전력량 단가 139.2원에 기후환경 9원, 연료비조정 상한 5원을 더한 단가입니다.",
            },
            {
              label: "최대치 요금",
              expression: "130kW × 9,810원",
              result: "1,275,300원",
              reason: "가장 많이 쓴 15분의 평균에 kW당 단가를 곱합니다. 사용량 요금의 10분의 1이 안 됩니다.",
            },
            {
              label: "세금과 기금을 더한 청구액",
              expression: "13,800,932원 × 1.127",
              result: "약 1,555만 원",
              reason: "부가세 10%와 전력산업기반기금 2.7%가 같은 전기요금에 붙으므로 1.127을 곱합니다.",
            },
            {
              label: "kWh당 실효 단가",
              expression: "15,553,650원 ÷ 81,760kWh",
              result: "약 190원",
              reason: "요금표의 시간대 단가 어느 것도 아닌, 실제로 1kWh에 낸 돈입니다.",
            },
          ]}
          conclusion="이 방은 한 달에 약 1,555만 원, kWh당 약 190원을 냅니다. 사용량 요금이 90% 넘게 차지하고 최대치 요금은 10%가 안 됩니다."
          caveats={[
            "서버 평균 8kW, PUE 1.4, 15분 최대 130kW는 계산을 보이려고 정한 값입니다(가정).",
            "기후환경요금 9원은 2023년 1월 인상과 이후 동결을 전한 보도로 확인한 값이고 한전 공고 원문은 열지 못했습니다. 단가는 자주 바뀌므로 계약 전 요금표를 다시 봅니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            결과만 보면 최대치 요금은 작습니다. 하지만 GPU가 놀아도 이 몫은 그대로 나가고, 1절의 시험처럼 하루의 15분이 이 몫을 열두 달 동안 키울 수 있습니다. 작다고 넘길 수 없는 이유가 거기 있습니다.
          </p>
          <p className="leading-7">
            이제 숫자 세 개가 생겼습니다. kWh당 153.2원, kW당 9,810원, 실효 190원입니다. 다음 절은 전력회사가 왜 두 갈래로 받는지, 그리고 112kW라는 건물 전력을 어디서 재야 하는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
