import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DCK_ULSAN_SHORT, DCK_HAENAM_SHORT, DCK_DONGHAE_SHORT } from "./viz/heads.shorts";
import { STATUS_SHORT } from "./viz/status.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(ulsan) → 4(haenam) → 5(saemangeum) → 6(donghae). 숫자는 ../dc-korea-project-status-2026.tsx 머리 주석의 공유 숫자. */
export default function Cases() {
  return (
    <>
      <section id="ulsan" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 울산: 기공식을 한 뒤에 남은 숙제는 확장분의 계통 심사</h2>
        <ShortExplainer spec={DCK_ULSAN_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            SK텔레콤의 2025년 8월 29일 보도자료에 따르면 SK와 AWS는 2025년 6월에 울산 AI 데이터센터 건설 계약을 맺었고, 8월 29일 기공식에서 울산시와 GW급 클러스터로 넓히는 양해각서를 따로 체결했다. 냉각은 공랭과 수랭을 섞고 SK에코플랜트의 폐열 재활용 설비를 쓴다고 적혀 있다.
          </p>
          <p className="leading-7">
            눈여겨볼 것은 이 보도자료에 MW도 투자액도 없다는 점이다. 있는 숫자는 랙 한 대의 전력으로, 사업자는 AI 센터가 랙당 20~40kW를 쓰고 일반 센터는 5~10kW라고 설명했다(사업자 주장). 매체가 쓴 MW 숫자는 이번에 원문을 열지 못해 쓰지 않는다.
          </p>
          <p className="leading-7">
            그다음 장면은 2026년 12월 9일 관계부처 합동 보도자료다. 정부는 &quot;현장 대기&quot; 사업 묶음 16조 4천억 원 안에 울산 미포산단의 약 7조 원짜리 AI 데이터센터를 넣고, 사전 협의로 전력계통영향평가를 서둘러 진행하겠다고 했다.
          </p>
          <p className="leading-7">
            같은 자료의 각주는 건축허가를 비롯한 인허가를 평가서를 제출한 뒤에야 신청할 수 있다고 적었다. 보도자료가 사업자 이름을 밝히지 않아 이 사업이 위의 SK 사업의 확장분인지는 확인하지 못했고, 다만 기공식을 마친 사업이 있는 곳에서도 새 용량은 평가라는 관문을 다시 지나야 한다는 구조는 읽힌다.
          </p>
        </div>
        <div className="my-6 rounded-lg border border-border p-4">
          <p className="text-base font-bold">울산 장면의 확인 표시</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">기공식 2025-08-29, 건설 계약 2025-06, GW급 확장 MOU: 사업자 보도자료(사업자 주장).</li>
            <li className="list-disc">평가 사전 협의로 신속 처리, 인허가는 평가서 제출 뒤 신청: 관계부처 합동 보도자료 2026-12-09(공식 발표).</li>
            <li className="list-disc">MW와 가동 시점: 사업자 보도자료에는 없고 이번에 확인하지 못함.</li>
          </ul>
        </div>
      </section>

      <section id="haenam" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 해남: 착공식 날에도 전기는 신청서만 낸 상태였다</h2>
        <ShortExplainer spec={DCK_HAENAM_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2026년 8월 3일 과학기술정보통신부는 전남 해남 솔라시도 데이터센터 파크에서 국가 AI 컴퓨팅 센터 착공식을 열었다. 정부 보도자료는 2028년까지 첨단 AI 반도체 1.5만 장 규모를 갖춘다고 적었고, 삼성SDS의 자료는 총사업비를 2조 5천억 원, 준공 목표를 2028년으로 적었다.
          </p>
          <p className="leading-7">
            전력은 지디넷코리아의 같은 날 기사에서 확인된다. 이 기사에 따르면 수전 용량이 40MW이고 한전에 전기 사용 신청이 끝난 상태이며 용수 인입 관로는 앞으로 공사할 계획이다(보도 기준, 정부 보도자료에는 MW가 없다).
          </p>
          <p className="leading-7">
            그 결과가 2027년 일정에 나타난다. 같은 기사에 따르면 센터가 완공되기 전까지 일부 컴퓨팅 자원은 삼성SDS의 기존 데이터센터에서 먼저 제공하는데, 해남 센터가 서는 날과 서비스가 시작되는 날이 다른 이유가 건물과 전기 일정에 있다는 뜻이다.
          </p>
          <p className="leading-7">
            이 사례에서 쓸 만한 표시는 하나다. 착공식 기사에서 전기가 &quot;신청했다&quot;와 &quot;승인받았다&quot;는 다른 문장이라는 점이고, 한전이나 심사 쪽 답을 공개 자료에서 찾지 못했기 때문에 신청 이후의 상태는 이 글에서 단정하지 않는다.
          </p>
        </div>
      </section>

      <section id="saemangeum" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 새만금: 열 달 사이 100MW가 165MW가 된 서류</h2>
        <ShortExplainer spec={STATUS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            위 그림은 새만금 사업 하나가 2026년에 지난 서류를 날짜순으로 놓은 것이다. 앞의 네 칸은 날짜가 있지만 전기와 가동 칸은 자료에 적힌 것이 없어 비어 있고, 이 빈칸이 곧 기사만 읽어서는 알 수 없는 부분이다.
          </p>
          <p className="leading-7">
            새만금개발청의 2026년 12월 18일 보도자료는 현대차그룹 AI 데이터센터의 투자협약을 알리면서 이 사업이 2월의 약 9조 원 규모 양해각서에서 이어진 것이라고 적었다. 1차분은 165MW이고 2월에 발표한 100MW의 약 1.7배라고 한다.
          </p>
          <p className="leading-7">
            투자 내역은 건물이 약 2조 6,750억 원, GPU 같은 AI 인프라가 약 2조 2,040억 원이고, 입주 고객의 투자까지 합치면 약 10조 원이 될 것으로 전망한다고 했으며 착공은 이듬해 3월로 적혀 있다.
          </p>
          <p className="leading-7">
            닷새 뒤인 12월 23일 건축허가 보도자료가 나왔다. 대지 14만 503㎡, 연면적 10만 6,661㎡, 투자 약 10조 원으로 협약과 같은 숫자가 반복되었지만, 이 자료에는 전기를 어떻게 받는지에 관한 문장이 없었다.
          </p>
          <p className="leading-7">
            그래서 이 사례에서 확인되는 사건은 서류 세 장(2월 양해각서, 12월 18일 협약, 12월 23일 허가)과 예정된 착공 한 건이다. 아래 계산은 기사 제목의 &quot;10조&quot;가 건물과 GPU에 모두 들어가는 돈이 아니라는 점을 숫자로 확인한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 새만금 10조 원 중 보도자료가 항목으로 밝힌 몫"
          question="약 10조 원 가운데 건물과 GPU로 밝혀진 돈은 얼마이고, 나머지는 무엇으로 읽어야 할까?"
          scope="새만금개발청 2026-12-18 보도자료의 값(건물 약 2조 6,750억, GPU 등 약 2조 2,040억, 입주 고객 포함 약 10조)을 조 원 단위로 옮겼다. 나머지의 구성은 자료에 없어 해석으로만 표시한다."
          conclusion="항목으로 밝혀진 돈은 약 4.9조 원이고 약 5.1조 원은 자료가 구성을 밝히지 않았으며, 입주 고객의 투자로 읽히지만 확인된 사실은 아니다."
          steps={[
            {
              label: "항목이 밝힌 합",
              expression: "2.675 + 2.204",
              result: "4.879조 원",
              reason: "건물 약 2조 6,750억에 GPU 등 약 2조 2,040억을 더했다. 이 둘은 사업 시행 법인의 투자로 적혀 있다.",
            },
            {
              label: "전체와의 차이",
              expression: "10 − 4.879",
              result: "약 5.1조 원",
              reason: "전체 10조는 입주 고객 투자를 포함한다고 적혀 있으므로 이 차이가 입주 쪽 투자일 것으로 읽힌다(해석, 자료는 구성을 밝히지 않음).",
            },
            {
              label: "MW의 변화",
              expression: "165 ÷ 100",
              result: "1.65배",
              reason: "보도자료의 표현은 약 1.7배다. 이 MW가 수전 용량인지 IT 부하인지는 자료에 구분이 없다.",
            },
          ]}
        />
      </section>

      <section id="donghae" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 동해와 메가프로젝트: GW라는 숫자를 합치지 않는 이유</h2>
        <ShortExplainer spec={DCK_DONGHAE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2026년 11월 28일 강원 동해 북평제2일반산업단지에서 GS그룹이 AI 데이터센터 착공식을 열었다. 코리아중앙데일리는 계획이 2.4GW이고 1.2GW씩 두 구간이며, 첫 구간은 15조 원, 첫 100MW 건물은 2028년 2분기, 나머지는 2029년까지 순차 가동이라고 전했다.
          </p>
          <p className="leading-7">
            같은 기사는 GS가 착공 전에 계통영향평가를 마치고 건축허가도 받았다고 적었는데, 이는 회사 측 설명을 옮긴 것이어서 평가 결과 문서는 이번에 확인하지 못했다. 첫 구간은 산단 안 약 26만 4,500㎡에 700MW, 인접한 땅에 500MW라는 구성이라 두 부지가 한 번에 열리지도 않는다.
          </p>
          <p className="leading-7">
            이 사업은 2026년 6월 29일 정부의 3대 메가프로젝트 국민보고회에서 SK 5GW, GS 2.4GW, 네이버 1GW의 합 8.4GW로 소개되었고, SK의 5GW가 2035년까지 15GW로 늘면 합계 18.4GW가 된다고 했다. 3사의 투자는 유치분을 포함해 약 550조 원으로 적혔다.
          </p>
          <p className="leading-7">
            숫자가 크니 계획 전체를 비교하고 싶어지지만, 아래 계산처럼 첫 건물과 계획의 비율을 보면 현재 확정에 가까운 부분은 한 줌이다. 계획 GW를 현재의 공급으로 읽거나 서로 더해 &quot;전국 용량&quot;으로 쓰지 않는 이유다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 동해 계획에서 첫 건물이 차지하는 몫"
          question="2.4GW 계획에서 2028년 2분기에 첫 가동하는 100MW는 얼마나 될까?"
          scope="코리아중앙데일리 2026-11-29 기사의 값(계획 2.4GW, 첫 100MW 2028년 2분기)과 정부 국민보고회 자료의 GW 합계를 썼다. MW가 수전인지 IT 부하인지는 구분이 없다."
          conclusion="첫 건물 100MW는 계획 2,400MW의 약 4.2%이고, 정부가 소개한 8.4GW와 18.4GW도 각 사 계획의 합일 뿐 이미 가동 중인 용량이 아니다."
          steps={[
            {
              label: "단위 맞추기",
              expression: "2.4GW = 2,400MW",
              result: "2,400MW",
              reason: "1GW는 1,000MW다. 첫 건물의 숫자가 MW라서 계획도 MW로 맞춘다.",
            },
            {
              label: "첫 건물의 몫",
              expression: "100 ÷ 2,400",
              result: "약 4.2%",
              reason: "나머지 95% 남짓은 2029년까지 순차로 열리는 첫 구간의 뒷부분이거나 두 번째 구간으로 남은 몫이다.",
            },
            {
              label: "메가프로젝트 합",
              expression: "5 + 2.4 + 1 = 8.4, 15 + 2.4 + 1 = 18.4",
              result: "8.4GW, 18.4GW",
              reason: "숫자는 맞지만 사업자별 계획의 합이라서 가동 용량이나 평가를 통과한 용량과는 다른 종류의 숫자다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            평가 통과 용량이나 부지 계약 같은 확정 사실은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가 글</Link>에서 서류별로 확인할 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
