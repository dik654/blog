import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(cases) → 6(small-sites) → 7(decentralization). 사례는 기사를 연 날짜순, 연도 충돌은 2024년 기사 원문으로 확정. */
export default function Field() {
  return (
    <>
      <section id="cases" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 지연된 사례를 날짜순으로</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            사례를 모으면 비슷한 이야기가 여러 번 반복됩니다. 허가 뒤에 주민이 알게 되고, 시가 보완을 요구하고, 사업자가 불복하고, 법적 판단은 대체로 사업자 쪽으로 나는데 갈등은 남죠. 아래 표에는 기사를 직접 연 것만 넣었고 상태는 그 기사가 쓰인 날 기준입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">사례</th>
                <th className="py-2 pr-3">날짜순 경과</th>
                <th className="py-2 pr-3">상태(기사 기준)</th>
                <th className="py-2">근거</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">고양 덕이동</td>
                <td className="py-2 pr-3">2023-03 건축허가 → 2024-06-12 착공신고 → 08-28 반려 → 심판 인용 → 10-30 보도 시점 시가 허가</td>
                <td className="py-2 pr-3">시가 허가하며 사업자에게 착공을 미루고 주민과 소통하라고 요청. 실제 착공은 확인하지 못함</td>
                <td className="py-2">세계일보 2024-09-02, 경기일보 2024-10-30</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">김포 구래동</td>
                <td className="py-2 pr-3">2024-05 착공신고 → 07 반려 → 10-21 행정심판 청구 인용(보도)</td>
                <td className="py-2 pr-3">시는 인용 결정을 통보받고 내부 검토 뒤 대응 방안을 마련하겠다고 밝힘. 주민 대책위는 반발</td>
                <td className="py-2">세계일보 2024-09-02, 파이낸셜뉴스 2024-10-27</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">서울 금천구 독산동</td>
                <td className="py-2 pr-3">2025-09 정부 측정 → 2025-10 주민이 건립 사실을 알게 됨 → 2026-10-16 구청 앞 시위</td>
                <td className="py-2 pr-3">시행사의 업무방해 금지 가처분은 1심에서 주민 쪽, 서울시 행정심판은 구청 쪽, 주민은 구청 상대 행정소송 진행(날짜 미상)</td>
                <td className="py-2">주간경향 2026-10-26</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">서울 영등포구 양평동</td>
                <td className="py-2 pr-3">2026-10 기사 시점</td>
                <td className="py-2 pr-3">폐건물 부지와 빌라 사이 약 1m, 구청이 건립 신청을 검토 중</td>
                <td className="py-2">주간경향 2026-10-26</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">전남 무안 오룡지구</td>
                <td className="py-2 pr-3">200MW 계획이 알려짐 → 주민설명회 무산 → 군의회 불허 결의안(날짜 미상)</td>
                <td className="py-2 pr-3">지방 입지도 반대가 없지 않음. 건축 허가 여부는 확인하지 못함</td>
                <td className="py-2">주간경향 2026-10-26</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            숫자로 본 전체 그림은 흐릿합니다. 세빌스코리아 보고서를 인용한 보도에 따르면 수도권에서 데이터센터 용도로 인허가를 받은 33건(2024년 4월 기준) 가운데 절반 이상이 지연되거나 어려움을 겪고 있고 원인은 운영사업자를 구하기 어려운 것과 주민 민원이라고 합니다(2024년 9월 세계일보, 보고서 원문은 열지 못함). 지연의 원인이 민원 하나가 아니라는 점이 이 문장에서 읽을 수 있는 전부입니다.
          </p>
          <p className="leading-7">
            그래서 이 표를 &quot;주민 때문에 막힌 사업 목록&quot;으로 읽으면 틀립니다. 김포와 고양은 막혔다기보다 두어 달 늦춰진 뒤 법적 판단으로 풀렸고, 독산동은 시행사와 구청, 주민이 각자 소송을 하는 중이며, 무안은 설명회조차 열리지 못한 단계라 걸린 문제가 저마다 다릅니다.
          </p>
          <p className="leading-7">
            이 가운데 가장 눈에 띄는 것은 갈등이 시작되는 시점입니다. 독산동 주민은 건립 사실을 뒤늦게 알았다고 전해지고, 구청은 과거에는 반발이 없어서 이번에도 없을 줄 알았다고 말했다고 합니다(주간경향). 서류가 정한 절차와 주민이 정보를 받는 시점이 어긋나 있다는 뜻으로 읽히지만, 이는 이 글의 해석이고 구청의 입장 전문은 열지 못했습니다.
          </p>
        </div>
      </section>

      <section id="small-sites" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 주택가의 4.98MW라는 새 쟁점</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            최근에 갈등이 붙는 곳은 대형 단지보다 주택가의 작은 센터로 옮겨 가는 모습입니다. 독산동 센터는 보도된 수전 용량이 4.98MW이고 아파트에서 약 90m 떨어져 있으며, 공사장 반경 300m 안에 1천 가구 넘는 아파트와 어린이집 세 곳, 초·중학교가 있다고 합니다(2026년 10월 주간경향).
          </p>
          <p className="leading-7">
            4.98MW가 눈에 걸리는 까닭은 10MW 기준과 가깝기 때문입니다. 10MW 이상의 전기를 받으려면 전력계통영향평가를 받아야 하고(<Link to="/cs/gpu/dc-grid-impact-assessment-korea">앞선 글</Link>) 그 아래는 이 심사를 거치지 않는데, 용량이 일부러 기준 아래로 맞춰졌는지는 자료로 알 수 없으니 우연이라고도 의도라고도 말하지 않겠습니다.
          </p>
          <p className="leading-7">
            작은 센터라고 해서 주민이 겪는 일이 작은 것은 아닙니다. 그래서 4.98MW가 실제로 어느 정도의 시설인지 아래에서 손으로 짚어 보는데, 수전 용량은 전기를 받는 입구의 크기일 뿐 서버가 쓰는 IT 부하는 그보다 작다는 점은 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">센터를 고를 때 물을 것</Link>에서 다룹니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 4.98MW는 어느 크기의 시설인가"
          question="수전 4.98MW 센터는 10MW 기준의 몇 %이고, 서버 랙으로는 대략 몇 대일까요?"
          scope="4.98MW는 독산동 센터의 보도된 수전 용량입니다. PUE 1.4와 랙당 10kW는 설명용 (가정)이며 그 센터의 실제 값이 아닙니다. 전기를 받는 입구가 전부 쓰인다고 가정한 상한입니다."
          conclusion="10MW 기준의 절반에 가까운 규모이고, 가정을 따르면 IT 부하 3.56MW에 랙 356대 안팎이라 작지만 건물 하나가 아파트 옆에 서는 크기입니다."
          steps={[
            {
              label: "10MW 기준과의 비율",
              expression: "4.98 ÷ 10 = 0.498",
              result: "49.8%",
              reason: "계통영향평가 대상선의 절반 바로 아래라서, 기준보다 얼마나 작은지를 한눈에 보입니다.",
            },
            {
              label: "(가정) 전력이 IT 부하로 가는 몫",
              expression: "PUE 1.4 → IT = 4.98 ÷ 1.4",
              result: "약 3.56MW",
              reason: "PUE는 건물 전체 전력을 IT 전력으로 나눈 값이라서, 전체에서 냉각·변환 손실을 빼면 서버 쪽이 남습니다.",
            },
            {
              label: "(가정) 랙 수",
              expression: "3,560kW ÷ 10kW/랙",
              result: "약 356랙",
              reason: "랙당 10kW는 전통 센터에서 흔한 값보다 높은 편입니다. AI 랙이라면 같은 전기로 들어가는 랙 수는 훨씬 줄어듭니다.",
            },
            {
              label: "전기가 열이 되는 양",
              expression: "4,980kW ÷ 1.5kW/대",
              result: "약 3,300대",
              reason: "수전을 전부 열로 본 상한이고, 가정용 전기히터 1.5kW 3,300대가 한꺼번에 켜진 것과 같은 열을 건물 밖으로 내보내야 합니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            2026년 6월 9일 공포된 인공지능 데이터센터 산업 진흥에 관한 특별법에는 주민 의견 수렴의 기준·절차, 지역 기여 사업, 전자파 측정 장비 운영 지침의 근거가 들어갔다고 보도됐습니다(주간경향 2026-10-26 요약). 이 법은 2027년 3월 10일에 시행되고 하위 법령이 아직 나오지 않았으며, 법 조문 가운데 제18조(인허가 일괄 처리)와 제19조(비수도권 평가 면제)만 원문으로 확인했습니다.
          </p>
          <p className="leading-7">
            그러니 주민 의견 수렴이 구체적으로 어떤 모양이 될지는 지금 알 수 없습니다. 인허가를 한 창구로 모아 기한을 정하는 것이 빠른 처리를 뜻한다면 주민이 목소리를 낼 시간이 줄어든다는 우려도, 주민 의견 수렴이 절차에 들어오면 갈등이 앞당겨 풀린다는 기대도 가능한데, 어느 쪽인지는 시행령과 실제 운영을 본 뒤에 판단할 일입니다.
          </p>
        </div>
      </section>

      <section id="decentralization" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 지방으로 가면 풀리나: 양쪽 근거</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            수도권에서 막히면 지방으로 가면 되지 않느냐는 질문에는 정부도 업계도 답이 갈립니다. 전기를 구하기는 지방이 쉽다는 근거가 분명한 반면, 지방으로 옮겼을 때 고객 수요와 주민 반대가 어떻게 달라지는지는 공개된 근거가 얇습니다.
          </p>
          <p className="leading-7">
            전기 쪽 근거부터 보면, 2023년 3월 산업통상자원부 문서는 수도권 신청 601곳 중 제때 공급이 가능한 곳을 40곳(6.7%), 비수도권 131곳 중 64곳(48.9%)으로 추정했습니다. 신청 수를 합치면 732곳이고 그 가운데 수도권 몫은 601을 732로 나눈 82.1%라서, 신청의 대부분이 수도권에 몰렸다는 사실도 같은 문서의 숫자에서 나옵니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">쟁점</th>
                <th className="py-2 pr-3">지방으로 갈 이유가 된다는 쪽</th>
                <th className="py-2">그래도 어렵다는 쪽</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">전기를 받을 수 있나</td>
                <td className="py-2 pr-3">2023년 정부 문서의 추정으로 제때 공급 가능 비율이 수도권 6.7% 대 비수도권 48.9%</td>
                <td className="py-2">지방도 변전소·송전선 여유가 있는 곳만 가능. 이 비율은 2023년 시점의 추정이며 이후 갱신치는 찾지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">전기요금</td>
                <td className="py-2 pr-3">2027-04-01 시행 예정인 산업용 지역요금제는 비수도권만 최대 16.4원/kWh 인하(석탄발전 폐지 지역은 17.4원)</td>
                <td className="py-2">서울과 경기 남부 대부분은 현행 유지라 수도권에 불이익은 없음. 인하만으로 입지가 바뀌는지는 공개 분석을 찾지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">평가·인허가</td>
                <td className="py-2 pr-3">2027-03-10 시행 예정인 특별법은 비수도권 평가 면제와 특구를 둠. 면제 용량은 시행령에 위임</td>
                <td className="py-2">면제 용량이 비어 있어 효과를 판단할 수 없음. 수도권은 일괄 처리 기한만 얻음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">주민 반대</td>
                <td className="py-2 pr-3">산단·간척지 입지는 주거지와 멀어 부딪힐 일이 적다는 추정(공개 근거는 열지 못함)</td>
                <td className="py-2">무안에서 주민설명회가 무산되고 군의회가 불허 결의안을 채택(주간경향)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">수요가 따라오나</td>
                <td className="py-2 pr-3">자체 수요를 가진 사업자나 학습·공공용은 위치에 덜 민감하다는 주장(근거 자료는 열지 못함)</td>
                <td className="py-2">신청의 82.1%가 수도권이었다는 2023년 문서의 숫자. 이후 변화는 찾지 못함</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            지역요금제는 보도자료 원문을 직접 확인했습니다. 기후에너지환경부는 2026년 12월 22일 국무회의에 &quot;산업용 지역요금제 추진계획&quot;을 보고한다고 발표했고, 2027년 4월 1일 시행을 예정하며, 전국 228개 시군구(제주 제외)를 11개 지역으로 나눠 kWh당 최대 17.4원(석탄발전폐지지역 지정 시)까지 내린다고 했습니다. 어느 지역도 오르지 않게 설계해서 서울과 경기 남부 대부분은 현행 그대로입니다.
          </p>
          <p className="leading-7">
            그래서 요금은 수도권을 불리하게 만드는 장치가 아니라 비수도권에 당근을 더하는 장치입니다. 이 인하가 센터 한 곳의 전기료에서 얼마가 되는지는 <Link to="/cs/gpu/dc-korea-power-price-ppa-selfgen">전기요금 글</Link>에서 40MW 센터로 계산하고, 입지가 정말 옮겨 가는지는 착공과 가동이 쌓인 뒤에야 보일 일이라 발표된 사업의 진척은 여기서 판단하지 않습니다.
          </p>
        </div>
      </section>
    </>
  );
}
