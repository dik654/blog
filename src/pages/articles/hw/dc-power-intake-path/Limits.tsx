import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(30A 랙, 0.167초, 5분·15분)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 끄는 범위의 설계와 숫자의 경계</h2>
        <div className="mb-6"><ShortExplainer spec={LIMITS} /></div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이중화는 켜 두는 쪽만의 이야기가 아니다. 불이 나면 소방은 물을 쓰기 전에 전기를 끊으라고 하는데, 어디까지 끊을지 바로 답하지 못하면 건물 전체를 끄게 된다. 판교에서는 선별 차단을 못 해 사태가 커졌고, 정부는 현장 진입 없이 구역별로 원격 차단할 수 있게 하라고 요구했다.
          </p>
          <p className="leading-7">
            반대 방향의 실패도 있다. 2021년 OVHcloud 스트라스부르 화재에서는 발화 뒤 약 2시간 43분이 지나서야 전력이 차단됐고, 소방은 전력실 문 주변에서 1m가 넘는 전기 아크를 봤다. 전기를 끊을 수 있어야 소방이 들어갈 수 있다. 발화 원인은 공식 조사 보고서도 확정하지 않았다.
          </p>
          <p className="leading-7">
            끊었다고 꺼진 것도 아니다. UPS 배터리, 원격으로 기동하는 발전기, 이중 수전의 반대편 회선, UPS 안의 직류 콘덴서처럼 스스로 에너지를 품은 장비가 많아서, 상위 차단기 하나를 내렸다고 작업 지점이 죽지는 않는다.
          </p>
          <p className="leading-7">
            2025년 국정자원 화재에 대해 경찰은 작업자들이 UPS 주전원과 1번 랙 전원만 끄고 나머지 랙의 배터리 제어함 전원은 내리지 않았다고 결론지었다. 배터리 충전량은 업계 지침인 30% 이하가 아니라 약 80%였고, 경찰은 이것이 불을 키웠다고 봤다.
          </p>
          <p className="leading-7">
            그래서 잠금과 표지로 에너지를 막는 절차(LOTO)는 랙 단위로 걸고, 남은 에너지를 빼고, 실제로 죽었는지 시험하는 데까지가 한 단위다. 같은 사고에서는 사다리를 가지러 간 작업자 2명이 절차 설명을 놓친 것도 확인됐다. 작업 전 설명에 누가 있었는지 세는 일은 형식이 아니다.
          </p>
          <p className="leading-7">
            이 모두가 가리키는 것은 차단 범위 지도다. 구역마다 어느 차단기를 내리면 어디까지 꺼지고 그 뒤에도 에너지가 남는 곳이 어디인지를 최신 계통도와 함께 두어야, 소방이 묻는 순간 답할 수 있다.
          </p>
        </div>

        <ProgressiveDetail
          title="전기를 새로 받는 데 왜 몇 년이 걸릴까?"
          preview="계통 승인과 장비 납기가 함께 리드타임을 정한다. 건물을 다 지어도 전기가 절반만 올 수 있다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              10MW 이상을 새로 쓰거나 늘리려면 분산에너지 활성화 특별법에 따른 전력계통영향평가를 통과해야 한다. 보도에 따르면 평촌의 한 센터는 90MW 수전 용량으로 지었지만 45MW만 계약했고, 추가 45MW가 분과위원회를 통과하지 못해 반쪽 가동을 했다.
            </p>
            <p className="leading-7">
              통과율은 집계 방식에 따라 다르게 보인다. 언론은 신청 대비 수도권 통과율을 1.7%로, 정부는 통과한 27건 가운데 수도권 비중을 33%로 냈다. 분모가 신청 건수냐 통과 건수냐가 달라서 두 숫자는 함께 맞을 수 있다.
            </p>
            <p className="leading-7">
              승인을 받고도 장비가 늦을 수 있다. 미국의 한 서버 제조 현장 경험담은 변압기와 스위치기어 같은 자재 납기가 평소 16~20주에서 최대 32주까지 늘었다고 적었다. 전기 확보의 리드타임은 계통 승인과 장비 납기를 합친 것이다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="UPS를 효율 모드로 돌리면 무엇을 내줄까?"
          preview="효율은 몇 %포인트 오르지만 바이패스에서 인버터로 넘어가는 순간이 생기고, 발전기가 서버 부하를 직접 본다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              에코 모드는 평소 바이패스로 전기를 흘리다 문제가 생기면 인버터로 넘긴다. 2013년 자료는 효율이 더블 컨버전의 92~96%에서 98~99%로 오른다고 추정하면서, 전환 시간이 서버 전원의 견딤 시간보다 짧고 한전 전력 품질이 좋아야 한다는 조건을 붙였다.
            </p>
            <p className="leading-7">
              발전기 쪽에도 함정이 있다. 바이패스 상태에서는 UPS가 발전기와 서버 사이를 막아 주지 않아, 진상 역률이 된 서버 부하를 발전기가 그대로 받는다. 8절의 로드뱅크 함정과 뿌리가 같다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="납축과 리튬이온 배터리는 무엇이 다를까?"
          preview="리튬이온은 작고 오래 가고 빨리 차지만, 셀마다 온도와 전압을 감시해야 한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              Schneider의 백서 WP231은 리튬이온의 수명을 10~15년, 납축을 4~6년으로 비교하고 완전 충전 시간을 30분~1시간 대 6~12시간으로 적는다. 정전이 연달아 오면 납축은 덜 찬 상태로 두 번째 정전을 맞는다는 6절의 위험이 이 차이에서 나온다.
            </p>
            <p className="leading-7">
              대가는 열폭주다. 관리가 잘못된 리튬이온은 셀 하나의 발열이 옆 셀로 번지며 멈추지 않는 상태에 더 쉽게 들어가므로, 셀 단위로 온도와 전압과 충전량을 감시하는 배터리 관리 시스템이 필요하다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 숫자들에도 경계가 있다. 3절의 40%는 서버 전원이 부하를 반씩 나눠 든다는 전제와 단상 랙 합계 위에 서 있고, 6절의 3초, 8초, 10분은 한 운영자가 공개한 자기 센터의 기준이며, 5분과 15분 설계는 계산을 위한 가정이다.
          </p>
          <p className="leading-7">
            장애 통계도 법칙은 아니다. Uptime Institute의 2025년 조사에서 전원 문제는 주요 장애 원인의 54%였고, 전원 장애의 원인으로는 UPS 42%, 전환 스위치 36%, 발전기 28%가 꼽혔다. 복수 응답 조사이므로 우리 센터의 고장 확률로 읽지 않는다.
          </p>
          <p className="leading-7">
            전기만 센 것도 한계다. 냉방이 UPS에 물려 있지 않으면 발전기 전환이 늦어지는 동안 전기는 남아도 서버실 온도가 먼저 한계에 닿을 수 있다. 실제로 발전기 전환이 실패하고 공조가 상용 전원에만 물려 있어 서버실이 과열됐다는 경험담도 있다.
          </p>
          <p className="leading-7">
            고르는 기준은 처음 질문으로 돌아간다. 칸마다 이것이 죽으면 무엇까지 같이 죽는지 묻고, 같이 죽는 자리가 보이면 회선을 다른 변전소로, 배터리 장치를 다른 구획으로, 서버 코드를 다른 PDU로 나눈다. 한쪽을 잃은 뒤의 전류와 시간은 평소 화면이 아니라 계산과 실부하 시험으로 확인한다.
          </p>
          <p className="leading-7">
            랙 한 대의 A/B 여유를 회로 설계 단계에서 계산하는 방법은{" "}
            <Link to="/cs/gpu/hw-power-cooling#rack-power">서버 전력·냉각</Link>에, 각 경로가 전체 부하를 혼자 감당해야 한다는 설치 전 기준은{" "}
            <Link to="/cs/gpu/datacenter-site-readiness#redundancy">데이터센터 현장 준비</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 랙에 서버를 더해 평소 A·B 랙 PDU가 14A씩이 되었다. 오늘 B쪽 정비를 해도 될까? 해도 되든 안 되든, 남은 A줄은 정격의 몇 %를 받게 될까? (답: 3절, 8절)
          </p>
          <p className="leading-7">
            두 회선을 서로 다른 변전소에서 받도록 바꾸면 6절의 정전 장면에서 무엇이 달라지고 무엇이 그대로일까? (답: 4절, 6절)
          </p>
          <p className="leading-7">
            분기마다 무부하로만 발전기를 돌려 법정 점검을 통과해 온 센터라면, 6절의 배터리 계산은 어떤 가정부터 약해질까? (답: 8절)
          </p>
        </div>
      </section>
    </>
  );
}
