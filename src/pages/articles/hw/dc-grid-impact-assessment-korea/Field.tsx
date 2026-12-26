import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GRID_HOARDING_SHORT, GRID_PASS_RATE_SHORT, GRID_SUPPLY_REFUSAL_SHORT, GRID_WHERE_10MW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(where-10mw) → 6(pass-rate) → 7(supply-refusal) → 8(hoarding). 법령 값은 2026-12-25 국가법령정보센터 원문, 보도 값은 그렇게 표시. */
export default function Field() {
  return (
    <>
      <section id="where-10mw" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 10MW라는 숫자는 법이 아니라 시행령에 있다</h2>
        <ShortExplainer spec={GRID_WHERE_10MW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            법을 펴 보면 &quot;10MW&quot;가 보이지 않는다. 분산에너지 활성화 특별법 제23조는 장관이 지정·고시한 대상 지역에서 &quot;대통령령으로 정하는 일정 규모 이상의 전기&quot;를 쓰려는 사업자가 평가를 해야 한다고만 하고, 그 규모를 시행령 제25조가 10메가와트 이상으로 못 박았다.
          </p>
          <p className="leading-7">
            숫자가 시행령에 있으니 개정이 법보다 가볍고, 규모가 바뀌어도 법 이름이나 조문 번호는 그대로일 수 있다. 읽는 자리를 층으로 나누면 아래와 같다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">층</th>
                <th className="py-2 pr-3">조문</th>
                <th className="py-2">담긴 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">법</td>
                <td className="py-2 pr-3">제23조·제24조</td>
                <td className="py-2">평가 의무, 평가서 제출·검토, 심의, 접수 뒤 3개월 안 통보. 첨단산업 유치 등은 대통령령으로 제외 가능</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시행령</td>
                <td className="py-2 pr-3">제25조</td>
                <td className="py-2">10MW 이상(10MW 미만이던 곳이 늘려 10MW 이상이 되는 경우 포함), 평가 뒤 추가로 10MW 이상</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시행령</td>
                <td className="py-2 pr-3">제26조</td>
                <td className="py-2">제외 대상: 국가첨단전략산업, 그 위원회가 제외로 의결한 사업, 국토계획법상 기반시설 설치·운영, 장관이 고시한 사업</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시행령</td>
                <td className="py-2 pr-3">제28조·제30조</td>
                <td className="py-2">평가서는 인허가 신청 3개월 전까지, 개선필요사항 통보 뒤 3년 안 미착공이거나 용량이 30% 또는 10MW 늘면 변경</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시행령 부칙</td>
                <td className="py-2 pr-3">제3조</td>
                <td className="py-2">시행(2024년 6월 14일) 당시 이미 전기를 쓰던 사업자는 그 뒤 늘리는 양이 10MW 이상일 때부터 대상</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">고시</td>
                <td className="py-2 pr-3">제3조, 별표 1~2</td>
                <td className="py-2">대상 지역은 전국, 평가 항목과 배점, 통과 점수</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표에서 AI 센터에 중요한 줄은 첫째가 증설이다. 8MW로 시작해 12MW로 늘리면 처음에는 평가가 없었어도 증설로 10MW를 넘는 시점에 대상이 되므로, 작게 시작해 평가를 피하는 길은 막혀 있다. 둘째는 제외 대상인데, 국가첨단전략산업이나 기반시설 설치·운영 사업은 시행령 제26조가 평가에서 뺀다.
          </p>
          <p className="leading-7">
            데이터센터가 이 제외 대상에 드는지는 조문에 이름이 없고, 제26조 제4호가 말하는 장관 고시도 이번에 찾지 못했다. 고시 제2조가 데이터센터를 정의하고 통과 점수를 따로 두었다는 사실에 비춰 평가를 받는 쪽이 원칙이라는 데까지만 확인했다.
          </p>
          <p className="leading-7">
            이름과 날짜도 짚어 둔다. 운영 고시는 「전력계통영향평가 제도 운영에 관한 규정」(기후에너지환경부고시 제2026-284호)이며 2026년 11월에 제정되어 발령한 날부터 시행된다. 국가법령정보센터 서지는 11월 15일, 고시문 본문은 11월 16일로 하루 다르게 적고 있어 이 글은 &quot;2026년 11월&quot;로만 쓴다.
          </p>
          <p className="leading-7">
            2025년 10월 1일의 정부조직 개편으로 담당 부처가 산업통상자원부에서 기후에너지환경부로 바뀌었다. 그 전 자료를 읽을 때는 같은 제도를 다른 부처 이름으로 부른 것으로 알면 된다.
          </p>
        </div>
      </section>

      <section id="pass-rate" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 통과율이 엇갈리는 까닭, 분모</h2>
        <ShortExplainer spec={GRID_PASS_RATE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            통과율을 찾아보면 1.7%도 나오고 33%도 나와 어느 쪽이 틀렸는지 묻게 된다. 두 숫자는 서로 다른 것을 나눈 값이라 둘 다 맞을 수 있으므로, 숫자를 만나면 분모가 신청한 건수인지 통과한 건수인지부터 확인해야 한다.
          </p>
          <p className="leading-7">
            산업부는 2025년 8월 14일 &quot;수도권 데이터센터를 사실상 금지한다는 내용은 전혀 사실과 다름&quot;이라는 설명자료에서 &quot;금년 8월까지 전력계통영향평가를 통과한 27건 중 수도권 통과 비중은 33%(데이터센터 기준 42%)&quot;라고 썼다(원문을 열어 확인). 분모가 통과한 27건이니 수도권 사업이 약 아홉 건이라는 뜻이다.
          </p>
          <p className="leading-7">
            같은 해 7월의 보도는 2024년 8월부터 2025년 6월 20일까지 신청 374건 가운데 20건(5.3%)이 통과했고 수도권 통과율은 1.7%(4건)라고 전했다. 분모가 신청한 건이고 기간도 다른 데다 언론을 거친 값이어서 이번에 원문을 확인하지 못했다(보도 기준).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 결과에서 두 숫자가 나오는 법"
          question="통과한 사업의 셋 중 하나가 수도권인데도 수도권 신청의 통과율은 3%에 그칠 수 있을까?"
          scope="설명용 가정이다. 수도권 신청 100건, 비수도권 신청 100건, 수도권 통과 3건, 비수도권 통과 6건. 실제 건수와 무관하다."
          conclusion="같은 결과가 통과한 건을 분모로 하면 수도권 33%, 신청한 건을 분모로 하면 3%가 되므로, 분모를 확인하지 않으면 두 숫자가 정반대 이야기를 한다."
          steps={[
            {
              label: "통과한 사업의 구성",
              expression: "수도권 3 ÷ (3 + 6)",
              result: "33%",
              reason: "분모가 통과한 건이면 수도권이 세 건 중 한 건처럼 보인다. 정부 설명자료의 33%가 이 모양이다.",
            },
            {
              label: "수도권 신청의 통과율",
              expression: "수도권 통과 3 ÷ 수도권 신청 100",
              result: "3%",
              reason: "분모가 신청한 건이면 같은 결과가 3%다. 신청이 수도권에 몰릴수록 두 숫자의 거리는 벌어진다.",
            },
            {
              label: "비수도권 신청의 통과율",
              expression: "비수도권 통과 6 ÷ 비수도권 신청 100",
              result: "6%",
              reason: "통과 사업의 구성비에서는 수도권이 낮아 보이는 데 그치지만, 신청 대비로 보면 수도권이 더 불리하다는 그림이 같은 자료에서 함께 나온다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            분모가 하나 더 있다. 2023년 3월 산업부 문서는 2029년까지 한전에 사용 예정을 알려 온 수도권 데이터센터 601곳 가운데 전력을 제때 받을 수 있는 곳이 40곳(6.7%), 비수도권은 131곳 중 64곳(48.9%)이라고 추정했다(원문 확인). 평가제가 생기기 전의 사전 추정이고 신청이 실제 건설로 이어지는지 따지지 않은 값이므로 위 숫자들과 이어 붙이면 안 된다.
          </p>
          <p className="leading-7">
            그래서 통과율을 옮겨 적을 때는 무엇을 무엇으로 나눴는지, 어느 기간인지, 누가 낸 값인지를 함께 적는다. 이 글은 정부 설명자료는 정부의 값으로, 신문 보도는 보도 기준으로 구분하고 하나의 숫자로 합치지 않는다.
          </p>
        </div>
      </section>

      <section id="supply-refusal" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 한전이 전기를 못 주겠다고 할 수 있는 근거</h2>
        <ShortExplainer spec={GRID_SUPPLY_REFUSAL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전기사업법 제14조에 따르면 전기판매사업자는 대통령령으로 정하는 정당한 사유 없이 전기 공급을 거부할 수 없다. 뒤집어 읽으면 정당한 사유의 목록이 곧 한전의 거부권이며, 그 목록이 시행령 제5조의5다.
          </p>
          <p className="leading-7">
            큰 센터에 해당하는 것은 두 호다. 제5호는 대량 사용자가 정해진 시기까지 미리 요청하지 않은 경우로, 5천kW 이상 1만kW 미만(일반업무시설은 2천kW부터)은 사용 예정일 1년 전, 1만kW 이상 10만kW 미만은 2년 전, 10만kW 이상 30만kW 미만은 3년 전, 30만kW 이상은 4년 전이다. 곧 10MW는 2년, 100MW는 3년, 300MW는 4년이다.
          </p>
          <p className="leading-7">
            제5호의2는 제5호의 대량 사용자에게 공급하면 전기 품질 유지 기준이나 전력계통 신뢰도 유지 기준을 지키기 어려운 경우다. 요청 시기를 지켰어도 계통이 받쳐 주지 못하면 거절할 수 있다는 뜻이며, 2023년 3월 21일 개정(대통령령 제33338호)으로 생겨 시행 이후 공급을 요청하는 경우부터 적용된다(부칙 제2조).
          </p>
          <p className="leading-7">
            이 조항이 생기기 전에는 어땠을까? 2023년 3월 산업부 문서는 한전이 전기사업법상 공급 의무 때문에 계통에 부담이 되어도 거부하지 못했고, 사용자들은 계속 계통 보강을 요구했으며, 큰 용량을 선점한 지역의 땅값이 오르고 뒤에 오는 수요자가 막힌다는 논란이 있었다고 적었다.
          </p>
          <p className="leading-7">
            다만 제5호의2를 근거로 몇 건을 거절했는지는 공개 통계를 찾지 못했다. 10MW 이상은 2024년 8월 시범운영 이후 평가가 먼저 걸리니 이 조항이 홀로 쓰이는 범위는 평가 대상이 아닌 5~10MW 구간 정도로 좁아졌으리라 짐작하지만, 조문을 읽고 세운 해석일 뿐이다.
          </p>
          <p className="leading-7">
            평가와 거부 조항은 같은 문제를 두 번 거르는 장치다. 평가는 변전소에 자리가 있는지를 점수와 부하율로 미리 따지고, 거부 조항은 자리가 없을 때 한전이 &quot;못 준다&quot;고 말할 법적 근거가 된다. 전기 인입의 설비 이야기는 <Link to="/cs/gpu/dc-power-intake-path">앞 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="hoarding" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 자리만 잡아 두는 신청과 그 대응</h2>
        <ShortExplainer spec={GRID_HOARDING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            변전소 여유가 한정된 자원이다 보니 일단 신청해 자리를 잡아 두려는 수요가 생긴다. 보도에 따르면 한전은 2023년 7월부터 데이터센터 전기공급 실태 특별감사를 했고, 2020년 1월부터 2023년 2월까지 접수된 전기사용예정통지 1,001건 중 678건이 실수요가 아닌 것으로 분류됐다고 한다. 678 ÷ 1,001은 67.7%다(보도 기준이며 감사보고서 원문은 열지 못했다).
          </p>
          <p className="leading-7">
            같은 보도는 예정통지를 받을 때 토지·건축물 소유자 동의를 확인하지 않은 점을 허점으로 짚었다. 한전이 소유자 동의 확인과 장기 미사용 용량 회수를 도입하기로 했다는 대응도 함께 보도됐으나, 약관 조문에 실제로 들어갔는지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            원문으로 확인되는 대응은 평가 제도 안에 있다. 통보서는 받은 사람에게만 인정되어 제3자에게 넘길 수 없고, 유효기간이 1년이며, 신청 내용이 통보서와 다르면 무효가 되어 다시 신청해야 한다(고시 제24조). 통보 뒤 3년 안에 착공하지 않거나 용량이 30% 또는 10MW 이상 늘면 평가서를 바꿔 다시 내야 하고(시행령 제30조), 사업 추진 안정성 5점은 사업비 책정과 자기자본 비율, 신용등급으로 재무 능력을 따진다(고시 제11조).
          </p>
          <p className="leading-7">
            이 규칙들은 진짜 사업자의 일정도 함께 조인다. 부지와 전력을 따로 확보하다가 사업자가 바뀌면 통보서를 그대로 쓸 수 없는 것으로 읽히는데, 법 제28조 제2항은 계통영향사업자가 바뀌면 이행의무가 새 사업자에게 승계된다고도 적어, 두 조문이 실제로 어떻게 함께 적용되는지는 원문만으로 단정하지 못한다.
          </p>
        </div>
      </section>
    </>
  );
}
