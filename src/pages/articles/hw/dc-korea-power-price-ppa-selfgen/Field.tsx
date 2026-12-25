import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { SELFGEN_SHORT } from "./viz/price.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(special-zone) → 7(selfgen) → 8(nonrenewable). 조문은 국가법령정보센터 본문, 지정 현황은 기사·보도자료를 연 날짜순. */
export default function Field() {
  return (
    <>
      <section id="special-zone" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 분산특구에서만 열린 직접 거래</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            재생에너지가 아닌 전기를 시장 밖에서 사용자에게 직접 파는 길은 구역전기사업(발전설비 35MW 이하), 송전제약 지역의 신규 시설 공급, 분산에너지 활성화 특별법 제43조의 세 곳입니다. 이 가운데 제43조는 분산에너지특화지역(분산특구) 안에 발전설비를 둔 분산에너지사업자가 전기사업법에도 불구하고 시장을 거치지 않고 특구 안 사용자에게 직접 전기를 공급할 수 있게 하고, 요금과 조건을 개별 협의로 정하게 하는 조문입니다.
          </p>
          <p className="leading-7">
            특구 안에서 전기가 모자라거나 남으면 시장이나 한전과 거래할 수 있고(제2항), 한전은 정당한 사유 없이 거부할 수 없습니다(제3항). 이렇게 직접 거래한 전기는 REC 발급 대상이 아닙니다(제6항). 제44조는 특구 안 사용자가 분산에너지사업자와 한전 양쪽에서 받을 수 있게 하되 구역전기사업자에게 받는 사용자는 이 선택에서 뺍니다.
          </p>
          <p className="leading-7">
            발전설비의 크기에는 한계가 있습니다. 시행령 제2조는 분산에너지의 범위를 전기사업용 발전설비 용량 40MW 이하, 집단에너지 발전설비 500MW 이하 등으로 정하고, 중소형 원자력은 모듈당 500MW 이하로서 건설·운영 허가를 받은 사업만 해당합니다(시행령 제3조). 그래서 40MW 센터를 40MW 이하 발전소 한 곳으로 채우려는 구상은 용량에서 이미 빠듯합니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">지정 시점</th>
                <th className="py-2 pr-3">지정된 곳</th>
                <th className="py-2 pr-3">데이터센터와의 관계(기사 기준)</th>
                <th className="py-2">근거</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">2025-11-05 제36차 에너지위원회</td>
                <td className="py-2 pr-3">전남, 제주, 부산(강서), 경기(의왕). 울산·충남·경북은 보류</td>
                <td className="py-2 pr-3">전남은 태양광 밀집 지역 해남·영암에 데이터센터를 유치해 지역 내 생산·소비를 잇겠다는 계획, 부산은 대규모 ESS로 산단·항만·데이터센터의 요금 절감 모델</td>
                <td className="py-2">머니투데이 2025-11(수정 11-10)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2025-12-25 발표, 제37차 재심의</td>
                <td className="py-2 pr-3">경북, 울산, 충남</td>
                <td className="py-2 pr-3">울산은 열병합 300MW를 바탕으로 AI 데이터센터 유치를 추진한다고 소개. 기사에는 울산의 공급 방식이 직접 공급이라는 명시가 없음</td>
                <td className="py-2">헤럴드경제 2025-12-25</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2026-12-22 제39차 에너지위원회</td>
                <td className="py-2 pr-3">8개 시도 14곳(아파트형 2, 주택마을형 6, 산단형 2, 바이오자원형 1, 기타 3)</td>
                <td className="py-2 pr-3">보도자료 사업 내용은 주택·마을·공공시설·소규모 산단에 태양광+ESS 전기를 직접 공급하는 것이고 데이터센터에 직접 공급하는 사업은 나오지 않음</td>
                <td className="py-2">기후에너지환경부 보도자료 본문 확인</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            지정과 실제 공급은 다른 단계입니다. 특구로 지정된 곳에서 데이터센터가 직접 거래 전기를 받기 시작했다는 자료는 찾지 못했고, 2026년 2월에는 지역 발전사가 데이터센터 사업자에게 직접 공급하는 방안을 추진 중이라는 보도가 있었지만(한국경제, 이번에 열지 않음) 계약이 체결됐는지는 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            분산특구에는 지역별 전기요금의 근거도 얹혀 있습니다. 분산에너지법 제45조는 전기판매사업자가 기본공급약관을 만들 때 송전·배전 비용 등을 고려해 요금을 달리 정할 수 있다고 하고, 앞 절의 지역요금제도 같은 법에 근거해 설계됐다고 보도자료가 밝혔는데, 특구 지정과 지역요금은 같은 법의 다른 조문이라 지도가 서로 다릅니다.
          </p>
        </div>
      </section>

      <section id="selfgen" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 발전소 옆에 지으면: 겸업 금지와 시장 거래 의무</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            발전소 옆에 센터를 지으면 선로가 짧아지고 송전망 부담도 줄 것 같은데, 전기를 직접 받으려면 법이 열어 둔 몇 개의 칸 중 하나에 들어가야 합니다. 먼저 원칙이 어떻게 생겼는지부터 그림으로 따라가 봅니다.
          </p>
        </div>
        <ShortExplainer spec={SELFGEN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            원칙은 이렇습니다. 발전사업자와 전기판매사업자는 전력시장에서 거래해야 하고(제31조 제1항), 전기사업을 하려는 사람은 종류별로 허가를 받아야 하며 같은 사람에게 두 종류 이상은 허가하지 않습니다(제7조, 다만 대통령령이 정한 경우는 예외입니다). 그래서 발전소가 옆 센터에 직접 파는 순간 전기사업이 되고, 발전과 판매를 한 곳이 겸하기 어려워집니다.
          </p>
          <p className="leading-7">
            센터가 직접 발전기를 두는 길은 다릅니다. 전기사업용도 일반용도 아닌 전기설비를 자가용전기설비라 하고(제2조 제19호), 자기가 쓰려고 두는 것 자체는 전기사업이 아니거든요. 막힌 곳은 남는 전기를 파는 쪽으로, 자가용설비를 둔 사람은 만든 전력을 시장에서 거래할 수 없고(제31조 제2항) 시행령 제19조 제2항의 예외만 허용됩니다.
          </p>
          <p className="leading-7">
            그 예외는 둘입니다. 태양광 설비를 둔 사람이 자기가 쓰고 남은 전력을 거래하는 경우, 그리고 태양광이 아닌 설비를 둔 사람이 연간 총생산량의 30% 미만의 범위에서 거래하는 경우예요. 그러니 가스터빈이나 연료전지로 센터를 돌리는 구상에서는 남는 전기를 시장에 팔 수 있는 몫이 이 30%의 천장 아래로 묶입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">길</th>
                <th className="py-2 pr-3">근거</th>
                <th className="py-2 pr-3">조건</th>
                <th className="py-2">센터에게 걸리는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">시장 경유(원칙)</td>
                <td className="py-2 pr-3">전기사업법 제31조 제1항</td>
                <td className="py-2 pr-3">발전·판매사업자는 시장 거래</td>
                <td className="py-2">옆에 있어도 전기는 시장과 한전을 거쳐 옴</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">자가용설비</td>
                <td className="py-2 pr-3">제2조 제19호, 제31조 제2항, 시행령 제19조 제2항</td>
                <td className="py-2 pr-3">남는 전기는 태양광 잉여 또는 연 생산 30% 미만</td>
                <td className="py-2">자기 부지의 설비 용량과 연료 조달이 센터 몫</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">구역전기사업</td>
                <td className="py-2 pr-3">제2조 제11호, 시행령 제1조의2, 제7조 허가기준</td>
                <td className="py-2 pr-3">발전설비 35MW 이하, 구역 수요의 50% 이상 공급 능력, 부족·잉여분만 시장 거래</td>
                <td className="py-2">35MW 상한이 센터 규모보다 작을 수 있음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">재생에너지 직접 공급</td>
                <td className="py-2 pr-3">제16조의5 제1항</td>
                <td className="py-2 pr-3">재생에너지로 만든 전기, 개별 계약, REC 없음</td>
                <td className="py-2">앞 절의 시간표 문제</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">송전제약 지역 공급</td>
                <td className="py-2 pr-3">제16조의5 제2항, 제2조 제12호의14</td>
                <td className="py-2 pr-3">송전제약으로 최적 활용이 어려운 지역의 발전설비, 인접 지역의 신규 시설</td>
                <td className="py-2">세부는 장관 고시에 위임, 고시와 사례를 찾지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">분산특구</td>
                <td className="py-2 pr-3">분산에너지법 제43조</td>
                <td className="py-2 pr-3">특구 지정, 40MW 이하 등 분산에너지 범위</td>
                <td className="py-2">앞 절의 지정 현황</td>
              </tr>
            </tbody>
          </table>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 구역전기 35MW와 자가용 30%"
          question="구역전기 35MW 발전설비로 평균 32MW 센터의 연 사용량을 얼마나 댈 수 있고, 자가용설비의 판매 한도는 얼마인가요?"
          scope="(가정) 구역전기 설비 가용률 90%(정비·고장 때문에 연 평균 90%만 발전), 센터는 평균 32MW(연 280.32GWh)입니다. 자가용설비의 연 생산량 100GWh는 한도 계산을 보이려는 설명용 값입니다."
          conclusion="35MW로는 가용률 90%일 때 연 약 275.9GWh를 내서 센터 사용량의 98.4%를 대는데, 계약 40MW를 모두 보장하려면 부족하고 모자란 몫은 시장에서 사야 합니다. 자가용설비는 연 100GWh를 만들어도 30GWh 미만만 팔 수 있습니다."
          steps={[
            {
              label: "구역전기 연 발전량",
              expression: "35MW × 8,760시간 × 0.9",
              result: "275,940MWh (약 275.9GWh)",
              reason: "발전설비 상한 35MW를 한 해 풀로 돌려도 가용률 90%이면 이만큼입니다.",
            },
            {
              label: "센터 사용량 대비",
              expression: "275.9GWh ÷ 280.32GWh",
              result: "약 98.4%",
              reason: "평균 부하는 거의 맞지만 피크 36MW나 계약 40MW는 35MW 설비 하나로 넘지 못합니다.",
            },
            {
              label: "허가 때 요구되는 공급 능력(법 문언)",
              expression: "32MW × 50%",
              result: "16MW 이상",
              reason: "법은 공급구역 전력수요의 50% 이상에 해당하는 공급 능력을 갖추라고 하고, 구체 기준은 대통령령에 있어 이 값은 문언을 단순 적용한 것입니다.",
            },
            {
              label: "자가용설비의 판매 한도",
              expression: "100GWh × 30%",
              result: "30GWh 미만",
              reason: "태양광 외 설비가 연 총생산량의 30% 미만만 시장에서 거래할 수 있다는 조건입니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            자가 발전을 해도 한전 계통에 연결해 백업을 받으려면 계약전력이 필요하고, 그 계약전력이 10MW 이상이면 전력계통영향평가 대상이 된다고 조문에서 읽힙니다(해석). 평가에서 자가 발전이 어떻게 점수에 반영되는지는 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">앞선 글</Link>이 다루는 범위와 겹치므로 여기서는 이 연결만 짚습니다. 자가 발전 고객에게 한전이 보완 공급할 때의 요금 조건은 이번에 확인하지 못했습니다.
          </p>
        </div>
      </section>

      <section id="nonrenewable" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. LNG·원전 직접거래를 열어야 하나</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            24시간 평탄한 부하를 가진 센터에게 재생에너지 직접 PPA가 어렵다면 LNG 발전소나 원전과 직접 계약하면 되지 않느냐는 질문이 나옵니다. 현재 법에서 재생에너지 밖의 직접 거래가 가능한 곳은 구역전기사업(35MW 이하), 분산특구 안(제43조), 송전제약 지역의 신규 시설(제16조의5 제2항)이고, 제2항은 발전설비의 종류를 재생에너지로 한정하지 않았다는 점이 조문에서 읽힙니다.
          </p>
          <p className="leading-7">
            이 논쟁을 다룬 자료로 2026년 9월 3일 한국경제에 실린 기고문을 열었습니다. 한국사회책임투자포럼의 이사가 쓴 글인데, 업계가 AI 데이터센터와 반도체 공장의 안정적 전력을 위해 원전이나 LNG 직접 PPA, 또는 LNG 자가 발전 지원을 원하고 삼성전자와 SK하이닉스가 RE100에 가입했다는 점을 열자는 쪽의 사정으로 소개하되 이 주장을 깊게 다루지는 않았습니다.
          </p>
          <p className="leading-7">
            신중한 쪽의 근거는 기고문에서 더 구체적으로 나옵니다. 아래 표는 기고문이 주장하는 내용을 옮긴 것이어서 이 글이 검증한 값이 아니고, 숫자(원전 1기 1~1.4GW, 정비 30~60일, LNG 대기 용량요금 기수당 연 약 천억 원)도 필자의 설명을 다른 자료로 대조하지 못한 채 옮겼습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">쟁점</th>
                <th className="py-2 pr-3">열자는 쪽의 사정</th>
                <th className="py-2">신중한 쪽의 근거(기고문 기준)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">24시간 공급</td>
                <td className="py-2 pr-3">재생에너지만으로 안정적 전력을 확보하기 어렵다</td>
                <td className="py-2">원전이 예기치 않게 멈추거나 정비에 들어가면 PPA 구매자는 백업 전력에 기대야 하고, 그 비용을 구매자가 안 내면 한전이나 다른 소비자에게 간다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">비용 분담</td>
                <td className="py-2 pr-3">발전소 인접 입지는 송전망 부담을 줄인다</td>
                <td className="py-2">싼 전원을 대기업이 먼저 가져가면 중소기업과 국민이 더 비싼 몫을 질 수 있다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">선택적 이용</td>
                <td className="py-2 pr-3">RE100 같은 글로벌 요구가 커지고 있다</td>
                <td className="py-2">가스값이 쌀 때만 자가 발전하고 비쌀 때는 한전에 기대면 &quot;이익은 사유화하고 손실은 사회화&quot;된다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">계약의 성격</td>
                <td className="py-2 pr-3">직접 PPA로 공급 안정성을 높이고 싶다</td>
                <td className="py-2">PPA는 재무적·법적 정산 계약이지 물리적 계통 안정 수단이 아니고 안정은 계통 운영자의 예비력에 달려 있다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            기고문은 입법 사실도 두 가지 전합니다. 2026년 7월 27일 한 국회의원이 원전 직접 PPA를 허용하는 전기사업법 개정안을 발의했는데 기고문은 그 뒤 처리 결과를 쓰지 않았고, 2026년 5월에 통과한 AI 데이터센터 특별법의 초안에 있던 LNG 발전소와의 직접 PPA 조항은 최종본에서 빠졌다고 합니다. 뒤의 것은 정책브리핑의 통과 소식에서 확인되지 않았고 법 조문으로도 대조하지 못했어요.
          </p>
          <p className="leading-7">
            이 쟁점은 어느 한쪽이 맞다고 정리할 수 있는 종류가 아닙니다. 열자는 쪽은 부하의 모양을, 신중한 쪽은 비용을 누가 지는지를 묻고 있어서 같은 사실을 놓고도 서로 다른 변수를 보고, 어느 쪽 계산이든 센터 한 곳의 전기료가 아니라 한전과 다른 소비자까지 포함한 장부로 봐야 결론이 납니다.
          </p>
        </div>
      </section>
    </>
  );
}
