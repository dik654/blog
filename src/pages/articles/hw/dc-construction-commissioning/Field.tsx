import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEAD_HEAD_SHORT } from "./viz/lead.shorts";
import { SKID_HEAD_SHORT } from "./viz/skid.shorts";
import { BOUNDARY_HEAD_SHORT } from "./viz/boundary.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(longlead) → 5(modular) → 6(boundary). 납기의 주 단위 수치와 프리팹 업체의 단축률은 확인하지 못해 쓰지 않았다. */
export default function Field() {
  return (
    <>
      <section id="longlead" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 오래 걸리는 부품, 알려진 것과 모르는 것</h2>
        <ShortExplainer spec={LEAD_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            변압기, 발전기, 스위치기어, 냉동기가 늦게 온다는 말은 업계 보고서마다 나오지만, 그것이 몇 주인지 적은 곳은 이번에 열어 본 자료에 없었다. 한 부동산 서비스 업체의 북미 보고서는 변압기와 스위치기어와 발전기의 긴 납기를 납품 일정의 큰 장애로 꼽으면서도 구체적인 숫자는 주지 않는다.
          </p>
          <p className="leading-7">
            숫자가 있는 것은 공급이 모자란 정도다. 한 시장 분석 업체는 2025년 미국에서 전력용 변압기 공급이 수요보다 30%, 배전용이 10% 모자라고, 2019년 이후 수요가 각각 116%와 41% 늘었다고 추정했다. 같은 업체는 이 제약이 2030년대까지 이어질 것으로 보면서도 납기 자체는 "늘고 있다"고만 적는다.
          </p>
          <p className="leading-7">
            그래서 납기를 계산에 넣을 때는 가정이라고 밝히고 범위로 쓴다. 3절의 24개월은 이 글이 가정한 값이니, 독자가 자기 사업에 쓰려면 제작사에게 받은 견적서의 납기로 바꿔야 한다. 전기를 받는 일정에서 계통 연결 대기가 평균 4년을 넘는다는 부동산 서비스 업체의 서술(주요 시장 기준)도 있어, 장비와 계통 중 어느 것이 줄기인지는 부지마다 다르다.
          </p>
        </div>
      </section>

      <section id="modular" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 공장에서 만들어 오면 줄어드는 것</h2>
        <ShortExplainer spec={SKID_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전기실을 공장에서 조립해 시험까지 끝낸 덩어리(스키드)로 가져오면 현장에서는 놓고 잇기만 하면 된다. 현장 공사와 공장 제작을 겹쳐 돌릴 수 있고, 시운전 1단계를 공장에서 이미 끝내는 셈이라 현장 일정이 줄어든다.
          </p>
          <p className="leading-7">
            공개된 공기 사례는 엔비디아가 발표한 것 하나다. 한 업체가 GPU 10만 개 규모의 시설을 122일에 지었고 첫 랙 반입에서 학습 시작까지 19일이 걸렸다고 2024년 10월에 밝혔다(공급자의 발표다). 발표문은 기존 건물을 썼는지 새로 지었는지 밝히지 않아서, 이 숫자를 건물 공사 기간으로 읽어도 되는지는 알 수 없다.
          </p>
          <p className="leading-7">
            프리팹 업체가 말하는 공기 단축률은 이번에 열어 본 자료에서 확인하지 못해 쓰지 않았다. 같은 설계를 여러 곳에 동시에 짓는 방식은 설계와 인허가의 반복 비용을 줄이지만, 한국의 인허가가 지역마다 얽혀 있다는 점은 별개로 봐야 한다.
          </p>
        </div>
      </section>

      <section id="boundary" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 건물 시운전이 끝나는 자리, IT 인수가 시작하는 자리</h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            시운전 5단계가 끝나면 건물의 전기와 냉각이 약속한 대로 도는 것은 확인된다. 그러나 그 위에 올라갈 GPU 서버와 네트워크와 소프트웨어가 약속한 성능을 내는지는 다른 시험의 몫이다.
          </p>
          <p className="leading-7">
            건물 쪽 통합 시험이 정전과 냉각 정지 같은 시설의 고장 장면을 본다면, IT 쪽 인수 시험은 서버 번인과 통신 성능과 운영 인수를 본다. 앞의 것은 <Link to="/cs/gpu/ai-infrastructure-commissioning-acceptance#names">AI 인프라 구축·검수</Link>가 다루는 공장·현장·성능·운영 인수와 짝을 이루며, 번인과 불량률은 <Link to="/cs/gpu/dc-rack-floor-practice">랙 실무</Link>에서 숫자로 계산했다.
          </p>
          <p className="leading-7">
            그래서 센터를 고르는 사람은 "시운전을 했나"가 아니라 "5단계 통합 시험 기록이 있고, 부하는 설계 몇 퍼센트까지 걸었나"를 물어야 한다. 질문을 계약서 점검표로 옮긴 것은 <Link to="/cs/gpu/dc-colocation-due-diligence-ai#checklist">AI 랙을 넣을 센터를 고를 때 물을 것</Link>에 있다.
          </p>
        </div>
        <ProgressiveDetail
          title="통합 시험을 설계 부하의 몇 퍼센트로 하는지는 어디에 적혀 있을까?"
          preview="이번에 열어 본 자료는 설계 부하까지 올린다고만 적고 퍼센트 구간은 주지 않는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              시운전 업체 한 곳의 설명은 저항·유도 부하 뱅크로 설계 전력까지 단계적으로 올렸다가 내린다고만 할 뿐, 구간별 시간이나 합격 기준은 쓰지 않았다. 실제 프로젝트에서는 시운전 계획서가 이를 정하니, 센터 쪽에 그 계획서에서 통합 시험을 다룬 장을 달라고 요청하는 것이 정확한 방법이다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
