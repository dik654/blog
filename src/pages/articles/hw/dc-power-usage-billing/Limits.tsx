import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(130kW·160kW·150kW, 80kW·PUE 1.4, 30원)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이 계산이 답하지 못하는 것과 다른 청구 구조</h2>
        <div className="mb-6"><ShortExplainer spec={LIMITS} /></div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            지금까지는 한전에서 직접 전기를 받는 센터를 계산했다. 남의 센터에 랙을 빌려 들어가면 전기요금을 한전이 아니라 운영사에 내고 청구 구조도 전혀 다르다. 그리고 앞의 숫자 가운데 일부는 확인한 값이 아니라 가정이다.
          </p>
        </div>

        <ProgressiveDetail
          title="코로케이션에 들어가면 전기는 어떻게 낼까?"
          preview="회로 용량 정액, 약정 kW, 실사용 계량 세 가지가 있고, 국내 소규모 상품은 랙 크기에 기본 암페어를 묶어 판다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              A·B 회로 차단기 용량에 kW 단가를 붙이는 정액, 약정 kW에 월액을 정하고 넘으면 벌칙 단가를 붙이는 방식, 실제 kWh에 냉방 몫까지 곱해 받는 계량 방식이 있다. 같은 랙이라면 청구 kW가 클수록 운영사에 유리하므로, 회로 정액이 가장 운영사 쪽이다.
            </p>
            <p className="leading-7">
              회로 정액에는 함정이 하나 더 있다. A·B 두 회로를 받아도 한쪽이 끊기면 남은 쪽이 전체를 들어야 해서 평소 한 회로는 정격의 40% 안팎까지만 쓴다(
              <Link to="/cs/gpu/dc-power-intake-path#small-case">피드당 40% 한도</Link>). 차단기 용량만큼 돈을 내도 실제로 쓸 수 있는 전력은 그보다 훨씬 작다.
            </p>
            <p className="leading-7">
              국내 소규모 상품은 쿼터 2.5A, 하프 5A, 풀 10A처럼 랙 크기에 기본 전력을 묶는다. 카페24는 풀랙을 월 108만 원(VAT·회선 별도)에 팔고 GPU 서버 입고는 받지 않는다고 밝혔다. 220V로 가정하면 풀랙 10A는 약 2.2kW라 kW당 월 약 49만 원이 된다.
            </p>
            <p className="leading-7">
              도매는 다른 시장이다. CBRE 보고서(2026-07)는 수도권 1MW 이상 상면 임대료가 2019년 kW당 월 약 14만 원에서 2025년 약 25만 원이 됐다고 적는다. 이 값은 전력량요금을 따로 받는 약정 용량 임대료라, 전기가 포함된 소매 값과 바로 견줄 수 없다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="서버와 GPU가 보고하는 전력은 왜 그대로 믿지 않을까?"
          preview="GPU 센서는 시간의 일부만 보고, 전원부 보고값은 안전을 위해 높게 나온다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Yang 외(2024)는 A100과 H100의 GPU 센서가 100ms마다 25ms만 평균 낸다고 밝혔다. 시간의 75%가 비어 있는 탓에 짧은 작업의 에너지는 최대 70%까지 틀렸으며, 오차는 ±5W가 아니라 전력에 비례하는 약 ±5%라는 것이다. 평균 오차를 5% 수준까지 줄인 것은 32회 이상 반복하는 등의 절차였다.
            </p>
            <p className="leading-7">
              Meta는 랙 전원부가 보고하는 전력이 안전 마진 때문에 일관되게 높게 나온다고 보고, 여러 랙을 묶는 상위 분전반 센서로 보정했다. 청구서와 PUE 분모에 계량기와 PDU 값을 쓰고 GPU 센서를 상대 비교에만 쓰는 이유다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="2026년 시간대 개편은 데이터센터에 이득일까?"
          preview="24시간 평탄 부하에서는 낮 최대부하 인하와 경부하 인상이 거의 상쇄된다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              2026년 4월 16일 개편은 태양광으로 낮 공급이 늘어 수요 꼭대기가 저녁으로 밀린 것을 반영한 것이다. 여름·봄·가을 최대부하를 15~21시로 옮기고, 최대부하 단가를 내리고, 경부하 단가를 5.1원 올렸다.
            </p>
            <p className="leading-7">
              정부는 평탄 부하 기업의 절감을 kWh당 약 1.0원으로 추산했지만, 현행 단가로 주말 할인을 빼고 다시 계산하면 연평균 139.5원에서 139.2원으로 약 0.3원이다. 어느 쪽이든 시간대를 옮길 여지가 없는 데이터센터에는 거의 이득이 없다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 숫자들에도 경계가 있다. 서버 평균 8kW, PUE 1.4, 15분 최대 130kW와 160kW, 계약전력 150kW, GPU 상한 140W는 모두 계산을 위한 가정이다. 단가는 2026년 12월 11일 한전ON 화면 기준이고 요금표는 자주 바뀐다.
          </p>
          <p className="leading-7">
            확인의 깊이도 항목마다 다르다. 기후환경요금 9원은 정부 발표 보도와 이후 동결 보도로 확인했을 뿐 한전 공고 원문은 열지 못했다. 산업용 평균 판매단가가 몇 년 사이 크게 올랐다는 보도 수치는 원자료를 열지 못해 여기서 쓰지 않았다.
          </p>
          <p className="leading-7">
            발전기 쪽 숫자는 벤더 시험이다. Vertiv 백서는 실제 GPU가 아니라 부하 뱅크로 실측 파형을 재현했고, 자기 제품의 평활 기능을 보이려는 시험이라 그 시험대 조건의 값이다. NERC 기록은 계통 연계점에서 잰 것이라 발전기 단독 운전의 응답을 직접 보여 주지 않는다.
          </p>
          <p className="leading-7">
            GPU 부하를 디젤 발전기에 물려 잰 독립 시험은 공개본을 찾지 못했다. 그런 시험은 준공 시운전의 일부로 계약 문서에 남고, 공개할 동기가 있는 쪽은 해법을 파는 벤더뿐이라 공개본이 벤더 시험에 몰린다.
          </p>
          <p className="leading-7">
            고르는 기준은 처음의 두 갈래로 돌아간다. 돈은 언제 최대를 찍는지가 정하므로 시험과 증설을 래칫 창 밖에 두고, 설비는 15분 평균에 보이지 않는 출렁임을 받으므로 평활과 상한을 전력 용량 기준으로 정한다.
          </p>
          <p className="leading-7">
            명판 전력과 실제 지속 부하를 구분해 회로를 잡는 방법은{" "}
            <Link to="/cs/gpu/datacenter-site-readiness#power-sizing">데이터센터 현장 준비</Link>에, 서버 입력 전력이 그대로 방의 열이 되는 관계는{" "}
            <Link to="/cs/gpu/hw-power-cooling#power-heat">서버 전력·냉각</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            6절의 번인을 같은 8월 13일 23시부터 네 시간 했다면 요금적용전력은 몇 kW가 되고, 계약전력 초과는 어떻게 판정될까? (답: 6절, 7절)
          </p>
          <p className="leading-7">
            3절의 방에서 PUE를 UPS 출력 기준으로 재다가 서버 입력 기준으로 바꾸면 PUE 숫자와 한 달 청구서는 각각 어떻게 될까? (답: 4절, 5절)
          </p>
          <p className="leading-7">
            GPU 상한을 560W로 내렸더니 처리량이 3% 떨어졌다면, GPU 한 장의 한 시간 가치가 얼마를 넘을 때 손해일까? (답: 8절)
          </p>
        </div>
      </section>
    </>
  );
}
