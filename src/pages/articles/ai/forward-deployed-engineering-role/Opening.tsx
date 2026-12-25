import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(origin) → 0(duties). 숫자는 ../forward-deployed-engineering-role.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 47쪽짜리 요구서가 질문 하나로 줄어든 월요일</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            한 물류 회사의 운영 부사장이 대시보드 요구서를 47쪽으로 써서 보냈다고 합니다. 지표가 14개였고 세부 조회와 알림까지 붙어 있었으며 개발 견적은 석 달이었습니다. 데이터 회사 출신 엔지니어 비누 가네시가 강연에서 전한 일화입니다(강연을 요약한 페이지로 읽었고 영상 원문은 열지 못했습니다. 석 달 견적과 넉 달의 범위 조율이 같은 페이지 안에서 엇갈려 적혀 있어 기간은 대략으로만 받아들입니다).
          </p>
          <p className="leading-7">
            그러다 한 엔지니어가 그 회사에 들러 "이 정보를 받으면 월요일 아침에 제일 먼저 뭘 하세요?" 하고 물었습니다. 답은 늦는 트럭이 있는지 보고, 있으면 배차 담당에게 전화한다는 것이었죠. 필요한 건 대시보드가 아니라 늦는 트럭이 생겼다는 신호였고, 발표자는 슬랙 알림 하나를 네 시간 만에 만들어 일을 끝냈다고 말합니다(본인의 말이라 검증할 수 없습니다).
          </p>
          <p className="leading-7">
            같은 꼴의 일을 부품 유통사 다온부품유통에서 겪는다고 해 봅시다(회사와 공급사 이름, 인물, 숫자는 모두 지어낸 것이고 실제 업체와 무관합니다). 2027년 1월 5일 월요일에 구매팀장의 요청서가 도착했는데 제목이 "납기 현황 대시보드, 지표 12개"입니다. 현장 엔지니어는 견적을 쓰기 전에 구매 담당자 옆에 앉아 아침 40분을 지켜봅니다. 담당자는 ERP에서 미출고 주문을, 구매 시스템에서 미입고 발주를 내려받아 엑셀에서 품번으로 맞춰 보고 있습니다.
          </p>
          <p className="leading-7">
            주문 SO-1042의 두 번째 줄은 고객에게 1월 15일까지 주기로 한 건인데 걸려 있는 발주 7731은 1월 28일에 들어옵니다. 입고 뒤 출하까지 2일이 걸린다고 가정하면 고객 도착은 1월 30일이라 15일이 늦습니다. 담당자가 진짜로 하고 싶은 일은 이 지연을 구경하는 게 아니라 아직 늦지 않았을 때 다른 공급사에 발주를 내는 것입니다.
          </p>
          <p className="leading-7">
            승인된 대체 공급사 마루씰은 리드타임이 7일이니 오늘 시키면 1월 12일에 들어오고 1월 14일에 도착해 약속을 지킵니다. 기존 공급사 청솔정밀의 단가가 15,000원, 마루씰이 18,500원이라 40개를 옮기면 추가 비용은 40 × (18,500 − 15,000) = 140,000원입니다. 요청서의 지표 12개 중 이 결정에 쓰이는 숫자는 서넛뿐이고, 그래서 현장 엔지니어의 첫 일은 화면을 만드는 게 아니라 이 결정을 찾아내는 것입니다.
          </p>
          <p className="leading-7">
            이런 일을 하는 직무를 현장 배치 엔지니어(forward deployed engineer, 줄여서 FDE)라고 부릅니다. 고객 현장에 들어가 고객의 문제를 운영에서 돌아가는 코드로 풀고, 풀면서 알게 된 것을 제품 쪽으로 돌려보내는 일입니다. 이름이 어디서 왔는지부터 보고, 공고가 이 직무의 책임을 어떻게 적는지, 비슷한 직무와 어디서 갈리는지를 차례로 짚겠습니다. 실제 현장에서 이런 장면이 어떻게 흘러갔는지는 바로 다음 글인 <Link to="/cs/ai/forward-deployed-field-cases">현장 사례집</Link>에 모았습니다.
          </p>
        </div>
        <ContentBoundary article="forward-deployed-engineering-role" />
      </section>

      <section id="origin" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 이름은 어디서 왔을까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 직무는 Palantir가 2010년대 초에 만들었고 회사 안에서는 델타(Delta)라고 불렀다고 알려져 있습니다. 2015년에 입사한 전직 엔지니어 나빌 쿠레시의 회고(2024-10, 한 사람의 경험)를 보면 엔지니어는 둘로 나뉘어 있었는데, 고객과 일하는 쪽이 FDE이고 핵심 제품을 만들며 고객을 거의 만나지 않는 쪽이 제품 개발(PD)이었다고 합니다. FDE는 고객 사무실에서 주 3~4일 일하는 것이 기대였습니다.
          </p>
          <p className="leading-7">
            그의 설명에서 눈에 띄는 것은 두 쪽이 일을 나누는 방식입니다. FDE가 고객 현장에서 수작업으로 때우던 일을 PD가 도구로 만들었고, 데이터 수집 도구와 시각화 도구와 앱 제작기가 그렇게 나와 지금의 Foundry 제품군이 되었다는 것입니다. 같은 글은 이 제품이 회사 매출의 절반을 넘고 총이익률이 80%대라고 적는데, 이 수치는 글쓴이의 서술이라 방향만 취합니다.
          </p>
          <p className="leading-7">
            회사 안쪽의 증언은 하나 더 있습니다. 초기 경영진이던 밥 맥그루는 2025년 대담에서, 고객 현장에 간 엔지니어가 제품과 고객 사이의 틈을 메우는 일을 제품 발견(product discovery)으로 보게 된 경위를 말합니다(제3자가 올린 자동 받아쓰기 대본으로 읽었습니다). 같은 대담에서 현장팀은 분석가와 계정 담당으로 이루어진 에코(Echo)와 소프트웨어 엔지니어로 이루어진 델타로 나뉘었다고 합니다.
          </p>
          <p className="leading-7">
            이 팀 이름은 지금도 살아 있습니다. 2026-12-25에 Palantir 채용 게시판의 공고 315건을 팀 분류로 세어 보니 Dev 97건, Delta 57건, Echo 26건이었습니다. 공고 수가 곧 인원은 아니지만 세 갈래 구분이 지금도 쓰인다는 증거는 됩니다.
          </p>
          <p className="leading-7">
            Palantir 공식 블로그의 직무 설명 글 두 편은 접속이 막혀(403) 열지 못했고, 그 글에 있다는 "Dev는 한 기능을 여러 고객에게, Delta는 한 고객에게 여러 기능을"이라는 대비는 전언으로만 남깁니다.
          </p>
          <p className="leading-7">
            회사 쪽 설명도 하나 붙여 둡니다. Palantir 상업 부문 총괄인 테드 마브리는 2024-09의 글에서 직원이 주방의 일부인 프랑스 식당의 웨이터에 비유해, 전달하는 쪽이 제품의 일부여야 한다고 말합니다. 직무의 정당화를 회사가 직접 쓴 글이니 이 직무가 옳다는 증거로 읽기보다 회사가 스스로 이 직무를 어떻게 설명하는지의 예로 읽는 편이 맞습니다.
          </p>
        </div>
      </section>

      <section id="duties" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 공고가 적어 둔 책임을 직무 기술서로 읽기</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            회사마다 이름을 붙이는 방식이 다르니 같은 이름의 공고 세 개를 나란히 놓고 겹치는 부분을 봅니다. Palantir와 OpenAI는 각 회사의 채용 게시판 원문 데이터를, Anthropic은 채용 페이지를 2026-12-25에 직접 열어 읽었습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">공고</th>
                <th className="py-2 pr-3">책임으로 적은 일</th>
                <th className="py-2 pr-3">성공을 재는 말</th>
                <th className="py-2">출장</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">Palantir (Forward Deployed AI Engineer)</td>
                <td className="py-2 pr-3">고객과 직접 일하며 생성형 AI 전략과 구현을 맡고, 흐름을 끝에서 끝까지 만들어 운영에 올림. 소규모 팀으로 위험이 큰 프로젝트의 납품을 책임짐</td>
                <td className="py-2 pr-3">"학술 벤치마크가 아니라 실제 사업 문제를 푼다". 현장에서 배운 것을 제품군으로 돌려줄 기회를 언급</td>
                <td className="py-2">최대 25%</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">OpenAI (Forward Deployed Engineer, 더블린, 2026-11-23 게시)</td>
                <td className="py-2 pr-3">발견, 기술 범위 정하기, 시스템 설계, 구축, 운영 배포까지 소유. 고객 팀과 붙어서 일하고 필요하면 직접 코드를 씀. 되풀이되는 방식은 도구·절차서·부품으로 굳힘</td>
                <td className="py-2 pr-3">운영 채택, 측정되는 업무 영향, 제품과 모델 로드맵을 바꾸는 평가 기반 피드백</td>
                <td className="py-2">최대 50%</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic (Forward Deployed Engineer)</td>
                <td className="py-2 pr-3">고객 시스템 안에서 자사 모델로 운영 응용을 만듦. 산출물로 MCP 서버, 하위 에이전트, 에이전트 스킬을 예로 듦. 반복되는 배포 방식을 정리해 제품·엔지니어링 팀에 돌려줌</td>
                <td className="py-2 pr-3">공고에 숫자 척도는 없고 고객 요구 충족과 반복 패턴의 환류가 책임 목록에 있음</td>
                <td className="py-2">약 25%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 겹치는 부분이 세 가지입니다. 고객 환경 안에서 실제로 돌아가는 코드를 쓴다는 것, 시연이 아니라 운영에서 쓰이는지(채택, 업무 영향)를 성공으로 본다는 것, 현장에서 배운 것을 제품 쪽에 돌려준다는 것입니다. 이 세 가지가 다음 절에서 인접 직무와 갈리는 기준이 됩니다.
          </p>
          <p className="leading-7">
            공고는 회사가 그린 이상형이지 한 주의 실제 모습이 아닙니다. 책임 목록에 "소유한다"가 반복되는 것은 사실이지만, 실제로 얼마나 소유하는지는 고객과 팀에 따라 크게 다릅니다. 공개된 일과 기록에서 본 한 주는 사례집의 한 주 절에서 따로 다루고, 한 프로젝트를 주 단위로 쪼갠 일정은 <Link to="/cs/ai/field-project-twelve-weeks">12주 글</Link>에서 이어집니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="요구서에서 결정 하나로 (가정, 다온부품유통)"
          question="지표 12개 요청서에서 이 결정에 필요한 값은 무엇이고 대체 발주를 내면 약속을 지키나?"
          scope="회사·날짜·수량·단가는 모두 설명용 가정입니다. 출하 2일은 가정한 고정값입니다."
          steps={[
            { label: "발주 7731 입고 뒤 고객 도착", expression: "1월 28일 + 2일", result: "1월 30일", reason: "기존 공급사 청솔정밀의 입고 예정일에 출하 2일을 더합니다." },
            { label: "약속 납기 대비 지연", expression: "1월 30일 − 1월 15일", result: "15일 지연", reason: "SO-1042의 두 번째 줄은 이대로면 약속을 못 지킵니다." },
            { label: "대체 발주 후 도착", expression: "1월 5일 + 7일 + 2일", result: "1월 14일", reason: "마루씰의 리드타임 7일에 출하 2일을 더합니다. 1월 15일 안이라 맞춥니다." },
            { label: "추가 비용", expression: "40 × (18,500 − 15,000)", result: "140,000원", reason: "단가 차이 3,500원에 수량 40개를 곱합니다." },
          ]}
          conclusion="결정에 필요한 값은 지연 일수, 걸린 발주, 승인된 대체 공급사의 리드타임, 비용 차이 넷이고, 이 넷이 한 화면에 모이면 구매 담당자는 그 자리에서 발주를 낼 수 있습니다."
          caveats={["대체 발주가 늘 가능한 것은 아닙니다. 승인 여부, 최소 주문 수량, 부분 입고 같은 예외는 12주 글과 사례집에서 다룹니다."]}
        />
      </section>
    </>
  );
}
