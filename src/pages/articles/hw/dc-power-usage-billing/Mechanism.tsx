import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import RatchetViz from "./viz/RatchetViz";
import { NAMES } from "./viz/sectionHeads.shorts";
import { WHY_TWO } from "./viz/whyTwo.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 방(평소 15분 최대 130kW)을 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 쓴 양과 최대치를 따로 받는 이유와 재는 자리</h2>
        <div className="mb-6"><ShortExplainer spec={WHY_TWO} /></div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전력회사가 파는 것은 두 가지다. 하나는 발전소가 태운 연료만큼의 전기이고, 다른 하나는 그 전기를 언제든 받을 수 있게 깔아 둔 변압기와 선로와 발전 설비다. 앞의 것은 쓴 양에 비례하지만, 뒤의 것은 고객이 가장 많이 쓰는 순간에 맞춰 깔아야 한다.
          </p>
          <p className="leading-7">
            그래서 최대치 요금은 아무 달의 최대가 아니라 냉난방으로 전국 수요가 치솟는 여름과 겨울 달의 최대를 본다. 설비를 그 계절의 꼭대기에 맞춰 깔았으니 그 꼭대기에서 1년 치 설비비를 거두는 것이고, 한 번 올라간 값이 열두 달 남는 것도 같은 이유다.
          </p>
          <p className="leading-7">
            같은 논리로 밤 10시부터 아침 8시 사이와 공휴일에 찍은 최대는 최대치 요금에 들어가지 않는다. 현행 요금표가 중간부하와 최대부하 시간대의 최대만 보게 하기 때문인데, 그 밖의 시간대 꼭대기는 설비를 더 깔게 만들지 않는다고 보는 것으로 읽힌다(해석).
          </p>
          <p className="leading-7">
            계약한 크기를 넘기면 벌칙이 배율로 붙는다. 계약전력은 전력회사가 고객 몫으로 깔아 준 설비의 크기라서, 넘겨 쓰는 쪽이 계약을 늘리는 쪽보다 비싸게 만든 구조다.
          </p>
          <p className="leading-7">
            데이터센터가 셋째 선택지를 고르는 이유도 여기서 나온다. 24시간 도는 방은 최대치에 비해 쓴 양이 아주 많아서, kW당 기본 단가를 더 내더라도 kWh 단가가 싼 쪽이 총액이 낮다. 3절의 방은 한 달 쓴 양을 최대치로 나누면 약 629시간이다.
          </p>
          <p className="leading-7">
            두 번째 질문은 재는 자리다. 건물 효율은 건물 전체 전력을 서버가 쓴 전력으로 나눈 값으로 말하는데, 서버 전력을 위쪽에서 잴수록 그 아래의 변압과 배선 손실이 서버 몫으로 잡혀 분모가 커지고 효율이 좋아 보인다.
          </p>
          <p className="leading-7">
            그래서 업계 지표는 서버 전력을 어느 칸에서 쟀는지를 단계로 나누고 함께 적게 한다. 같은 1.40이라도 배터리 장치 출구에서 잰 값과 서버 전원 입구에서 잰 값은 다른 건물을 말한다. 하루 중 가장 좋은 순간이 아니라 12개월 누적을 기준으로 삼는 것도 외기 온도에 따라 값이 크게 움직여서다.
          </p>
          <p className="leading-7">
            서버 부하가 낮을 때도 같은 지표가 나빠진다. 냉각 펌프와 팬, 배터리 장치의 무부하 손실 같은 고정분이 분모가 작아진 만큼 크게 보이기 때문이다. 신축 센터가 입주 초기 1~2년 동안 설계 값을 못 맞추는 일이 흔한 것도 이 때문이다.
          </p>
          <p className="leading-7">
            결국 요금은 설비를 누가 얼마나 차지했는지를, 효율 지표는 어디까지를 서버 몫으로 셌는지를 따진다. 구조는 이것으로 설명되니, 각 항목과 자리에 업계와 약관이 쓰는 이름을 붙여 보자.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 요금 항목과 측정 자리의 표준 이름</h2>
        <div className="mb-6"><ShortExplainer spec={NAMES} /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "전력량요금과 계시별 단가",
              description: "쓴 kWh에 계절과 시간대(경부하, 중간부하, 최대부하)별 단가를 곱한 몫이며, 3절의 사용량 요금이다.",
              example: "고압A 선택III 여름은 경/중/최대 115.1/163.2/216.6원이고, 24시간 평탄 부하의 연평균은 139.2원이다.",
              boundary: "산업용(을) 시간대는 2026년 4월 16일에 바뀌어 여름 최대부하가 15~21시다. 단가는 2026-12-11 한전ON 기준이다.",
            },
            {
              term: "최대수요전력",
              description: "약관 제2조가 정한 15분 단위 평균 전력으로, 3절의 '가장 많이 쓴 15분'이다.",
              example: "3절의 방에서는 130kW(가정)다.",
              boundary: "15분 평균이라 1초 안팎의 GPU 출렁임은 이 숫자에 거의 남지 않는다.",
            },
            {
              term: "기본요금과 요금적용전력(래칫)",
              description: "기본요금은 요금적용전력 kW에 kW당 단가를 곱한다. 요금적용전력은 직전 12개월 중 7·8·9·12·1·2월과 당월의 최대수요전력 가운데 가장 큰 값이다.",
              example: "130kW에 선택III 단가 9,810원을 곱하면 1,275,300원이다.",
              boundary: "중간·최대부하 시간대의 최대만 대상이고, 계약전력의 30%보다 작으면 30%를 쓴다.",
            },
            {
              term: "계약전력과 초과사용부가금",
              description: "고객이 계약한 전력의 상한과, 최대수요전력이 그 상한을 넘을 때 붙는 부가금이다(약관 제67조의3).",
              example: "6절의 방은 계약전력을 150kW로 둔다(가정).",
              boundary: "고압 고객은 초과 비율에 따라 기본요금 단가의 150~400%가 붙고 첫 달은 예고만 한다.",
            },
            {
              term: "선택요금 I·II·III",
              description: "기본요금과 전력량요금의 비율을 고르는 선택지다. 월 사용시간 200시간 이하는 I, 200~500시간은 II, 500시간 초과는 III가 유리하다.",
              example: "3절의 방은 81,760kWh를 130kW로 나눈 약 629시간이라 III이다.",
              boundary: "월 사용시간은 사용량을 최대수요로 나눈 값이라 부하율이 바뀌면 유리한 선택지도 바뀐다.",
            },
            {
              term: "역률 요금",
              description: "역률(유효전력 ÷ 피상전력)이 기준에 못 미치면 기본요금을 더 받고 넘으면 깎는 조항이다(약관 제41~43조).",
              example: "낮(09~23시)은 지상 역률 90%, 밤(23~09시)은 진상 역률 95%가 기준이고 1%당 기본요금의 0.2%다.",
              boundary: "서버 전원부의 역률 보정 회로 덕분에 부하가 있으면 대개 0.95 이상이라 평소에는 작다.",
            },
            {
              term: "기후환경요금, 연료비조정요금, 전력산업기반기금",
              description: "kWh마다 더하는 두 단가와 전기요금에 비율로 붙는 기금으로, 부가세 10%와 함께 청구액을 만든다.",
              example: "기후환경 9원, 연료비조정 +5원(상한), 기금 2.7%를 썼다.",
              boundary: "기금은 2023년 표의 3.7%가 아니라 현행 2.7%다. 기후환경 9원은 보도 기준이다.",
            },
            {
              term: "PUE와 측정 레벨(Level 1~3)",
              description: "PUE는 시설 전체 에너지를 IT 에너지로 나눈 값이다. The Green Grid 백서 WP49는 IT 에너지를 UPS 출력(L1), PDU 출력(L2), IT 장비 입력(L3) 가운데 어디서 쟀는지로 단계를 나눈다.",
              example: "3절의 방을 L3(서버 입력 80kW)로 재면 1.40, UPS 출력 83kW(가정)로 재면 약 1.35다.",
              boundary: "WP49는 12개월 누적 kWh를 기준으로 하니 겨울 새벽의 순간값과 비교하지 않는다.",
            },
            {
              term: "계측 층위(EPMS, DCIM, 랙 PDU, BMC, nvidia-smi)",
              description: "2절의 다섯 자리다. 설비 계측(EPMS), 분기회로와 랙 PDU 수집(DCIM), 서버 관리 칩(BMC), GPU 센서 조회 도구(nvidia-smi) 순으로 아래로 내려간다.",
              example: "청구서와 PUE 분모에는 거래용 계량기와 PDU 값을 쓰고, GPU 센서는 같은 카드 안의 상대 비교에 쓴다.",
              boundary: "DCIM 수집 주기는 분 단위라 GPU 출렁임보다 느리고, BMC와 PSU 보고값은 실제보다 높게 나오는 경향이 있다(9절).",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 사용량 요금은 전력량요금이고 최대치 요금은 기본요금이다. 기본요금을 정한 130kW가 요금적용전력이며, 그 값이 래칫으로 열두 달 남는다. 이 이름을 들고 1절의 시험을 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 8월 오후의 번인 한 번이 남기는 열두 달</h2>
        <div className="mb-6"><RatchetViz /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            3절의 방에 새 GPU 서버가 들어와, 8월 13일 목요일 15시부터 네 시간 동안 전부 최대로 돌리는 번인(burn-in, 출고 전 부하 시험)을 했다. 그동안 15분 최대수요가 평소 130kW에서 160kW로 올랐고(가정), 계약전력은 150kW다(가정).
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            먼저 계량기가 보는 것이다. 8월은 래칫 대상 달이고 평일 15시는 여름 최대부하 시간대라, 160kW가 8월의 요금적용전력이 된다. 이 값은 직전 12개월 창에 머무는 동안, 곧 다음 해 7월분까지 매달 기본요금을 정한다.
          </p>
          <p className="leading-7">
            번인 자체가 쓴 전기는 작다. 네 시간 동안 30kW를 더 썼으니 120kWh이고, 전력량요금으로는 2만 원 안팎이다. 그런데 같은 시험이 기본요금 쪽에서는 그 190배쯤 되는 돈을 만든다.
          </p>
          <p className="leading-7">
            계약전력도 넘었다. 160kW는 150kW보다 10kW, 6.7% 많아 초과 비율 20% 미만 구간이고 기본요금 단가의 150%가 붙는다. 다만 처음 넘은 달에는 청구를 예고만 하고 두 번째 달부터 청구한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 번인 한 번의 값"
          question="8월 평일 오후 네 시간 번인이 청구서에 더하는 돈은 얼마일까?"
          scope="3절의 방과 단가를 그대로 쓰고, 번인 때문에 늘어난 전력량요금, 기본요금, 초과사용부가금만 센다. 160kW와 150kW는 가정이다."
          steps={[
            {
              label: "번인이 더 쓴 전력량",
              expression: "30kW × 4시간 = 120kWh, 120kWh × 153.2원",
              result: "18,384원",
              reason: "평소보다 30kW를 네 시간 더 썼다. 부가세와 기금을 더해도 2만 원 남짓이다.",
            },
            {
              label: "한 달 기본요금 증가",
              expression: "30kW × 9,810원",
              result: "294,300원",
              reason: "요금적용전력이 130kW에서 160kW로 올라 30kW만큼 기본요금이 늘어난다.",
            },
            {
              label: "래칫이 남는 열두 달",
              expression: "294,300원 × 12개월",
              result: "3,531,600원",
              reason: "8월분부터 다음 해 7월분까지 직전 12개월 창 안에 8월의 160kW가 남는다.",
            },
            {
              label: "세금과 기금 포함",
              expression: "3,531,600원 × 1.127",
              result: "약 398만 원",
              reason: "한 달로 나누면 약 33만 원씩 열두 번이다.",
            },
            {
              label: "초과사용부가금(둘째 달부터)",
              expression: "10kW ÷ 150kW = 6.7%, 10kW × 9,810원 × 150%",
              result: "월 147,150원",
              reason: "초과 비율 20% 미만이라 150%다. 번인이 이번 한 번이면 예고로 끝나고, 다음 달에도 넘기면 청구된다.",
            },
          ]}
          conclusion="네 시간 시험이 쓴 전기는 2만 원어치지만 래칫으로 약 398만 원이 열두 달에 걸쳐 붙는다. 비싼 것은 전기가 아니라 시험을 한 시각이다."
          caveats={[
            "같은 번인을 22~08시나 공휴일에 하면 그 최대는 요금적용전력에 들어가지 않는다. 다만 계약전력 초과 판정이 경부하 시간대 최대까지 보는지는 약관 문구로 분명하지 않아 사전에 한전에 확인해야 한다.",
            "래칫 대상이 아닌 5월에 하면 5월분 한 달만 160kW가 적용되어 약 33만 원으로 끝난다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 현장에서는 번인과 부하 시험을 래칫 대상이 아닌 3~6월과 10~11월에 몰거나, 랙을 나눠 순서대로 돌려 15분 평균의 꼭대기를 낮춘다. 요금표 단서를 읽은 곳은 경부하 시간대로 옮기기도 한다.
          </p>
          <p className="leading-7">
            번인 피크가 운영 중 피크보다 높을 수 있다는 증언도 있다. 서버 제조 현장의 한 댓글은 공장 진단 패키지가 합성 부하로 GPU를 100% 돌린다고 적었다(경험담). 거꾸로 같은 글은 스위치 공장 시험이 암호화 기능을 켜지 않아 실사용의 약 60% 전력만 쓴다고 했다.
          </p>
          <p className="leading-7">
            열두 달을 따라가 보면 같은 kWh라도 언제 썼는지가 돈을 정한다. 래칫과 초과사용부가금, 역률 요금, PUE 단계가 원문에 어떻게 적혀 있는지도 확인해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
