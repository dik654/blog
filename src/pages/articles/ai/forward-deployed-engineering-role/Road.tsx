import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { FDE_GRAVEL_HIGHWAY_SHORT } from "./viz/road.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(road) → 4(why-now) → 5(numbers). 숫자는 ../forward-deployed-engineering-role.tsx 머리 주석. */
export default function Road() {
  return (
    <>
      <section id="road" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 현장에서 푼 것이 제품이 되는 길</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            맥그루는 이 직무의 핵심을 비유 하나로 말합니다. 현장 엔지니어가 제품이 가야 할 곳까지 자갈길을 내면, 제품과 엔지니어링 팀이 그 길을 보고 다음 고객 다섯이나 열 곳에도 통하도록 일반화해 포장된 고속도로로 바꾼다는 것입니다. 한 바퀴가 어떻게 도는지 먼저 그림으로 보겠습니다.
          </p>
        </div>
        <ShortExplainer spec={FDE_GRAVEL_HIGHWAY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 가장 중요한 것은 임시 해결에서 제품팀으로 가는 선입니다. 선이 이어져 있으면 현장 일은 제품의 재료가 되고 끊겨 있으면 고객마다 따로 만든 길만 쌓입니다. 앞에서 본 세 번째 구분선, 곧 현장에서 배운 것이 제품으로 돌아가는지가 이 선을 가리킵니다.
          </p>
          <p className="leading-7">
            일반화한다는 것이 무엇인지는 가네시가 쓴 구분이 쓸모 있습니다. 그는 현장 엔지니어의 일을 명사와 동사를 모으는 것이라고 말합니다. 한 회사 안에서 같은 대상을 영업은 고객, 운영은 거래처, 재무는 청구 주체, 개발은 조직 식별자 열 이름으로 부르는데, 이 이름들 사이의 번역이 바뀔 때마다 연동이 깨집니다.
          </p>
          <p className="leading-7">
            데이터 모델에서 한 이름으로 정하자 연동이 덜 깨졌고 사용자들도 그 말을 따라 쓰게 되었다는 것이 그의 경험입니다. 맥그루도 Palantir의 온톨로지를 고객마다 다른 특수한 정보를 담는 틀로 설명하면서, 아래의 데이터 구조는 객체와 속성과 연결로 아주 일반적으로 두었다고 말합니다.
          </p>
          <p className="leading-7">
            맥그루는 고객마다 다른 이 정보를 담는 온톨로지를 현장팀이 정의한다고 말합니다. 앞의 다온부품유통 예라면 "지연"이 약속 대비인지 공급사 확약 대비인지부터 정해야 하는 일이 그런 정의이고, 이를 표와 키로 풀어 쓴 것이 <Link to="/cs/ai/late-order-ontology-walkthrough">납기 지연 주문 예제</Link>와 <Link to="/cs/ai/ontology-design-from-decisions">결정에서 거꾸로 설계하기</Link>입니다.
          </p>
          <p className="leading-7">
            선이 실제로 이어진 사례를 두 군데 회사 글에서 읽을 수 있습니다. 방산 신생 기업 Vannevar Labs는 2024-08의 블로그에서, 2023년 초 첫 FDE가 유럽의 한 고객이 지나가듯 말한 쓰지 않는 지리 데이터를 받아 48시간 만에 지도 앱 시제품을 만들었고, 고객이 이어서 비용을 대 이 시제품이 핵심 제품이 되었다고 씁니다.
          </p>
          <p className="leading-7">
            같은 글은 시제품 14개를 만들어 2개를 접고 3개를 오래 가는 제품팀으로 옮겼다고 적고(기간을 1년과 15개월로 섞어 씁니다), 6개월 안에 계약이나 제품이나 폐기 중 하나로 결판을 낸다는 원칙도 밝힙니다. 회사가 자기 프로그램을 설명한 글입니다.
          </p>
          <p className="leading-7">
            제품 분석 도구 회사 PostHog의 현장팀 한 사람은 2026-12-10 글에서 더 작은 단위를 보입니다. 고객이 아이폰 앱에서 로그인한 사용자가 앱을 다시 켜기 전까지 잘못된 기능 플래그를 본다고 물었고, 원인은 앱이 시작할 때 플래그를 한 번 읽는데 그때까지 개발 도구가 로그인 사용자의 값을 받지 못한 것이었습니다.
          </p>
          <p className="leading-7">
            이것을 공용 저장소에 질문, 참조, 교훈, 절차서, 에이전트 스킬 순으로 올렸고 같은 경합이 제품 수정(초기화 직후 식별 호출 때의 경합 수정)으로 이어졌다고 합니다. 이것도 회사가 자기 방식을 알리는 글이라 수치(두 번째 고객의 감사가 3배 빨랐다는 한 번의 비교)는 한 번의 경험으로만 받습니다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 선이 실제로는 약하다는 증거도 있습니다"
          preview="운영 코드를 쓰는 열일곱 명 중 코드가 제품으로 돌아간다고 답한 사람은 네 명이었습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              앞에서 본 24명 설문에서 운영 코드를 쓴다는 17명에게 그 코드가 어디로 가는지 물었더니, 핵심 제품에 합쳐진다는 응답이 4명, 고객 전용 해법이나 연동에 남는다는 응답이 9명, 둘 다라는 응답이 나머지였습니다.
            </p>
            <p className="leading-7">
              응답이 24명뿐이라 비율을 시장 전체로 늘려 읽으면 안 되지만, 원래 정의가 말하는 환류를 하는 사람이 소수일 수 있다는 단서로는 충분합니다. 오로스도 2026년 갱신에서 대부분의 회사에서 현장 엔지니어가 플랫폼에 기여하는 일이 드물어졌다고 고쳐 썼습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="why-now" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. AI 회사들이 이 직무를 늘리는 이유</h2>
        <div className={PROSE}>
          <p className="leading-7">
            맥그루가 드는 이유는 에이전트 제품에는 바꿔 쓸 기존 제품이 없다는 점입니다. 고객이 무엇을 시킬지부터 정해야 하고 그 발견을 고객마다 해야 하니 현장에 사람을 보내는 일이 곧 제품 발견이 됩니다. 이는 당사자의 견해입니다.
          </p>
          <p className="leading-7">
            투자자 쪽의 설명도 있습니다. 투자사 a16z의 2025-06 글은 에이전트를 들이는 일을 신입 직원을 들이는 일에 견줘 지도와 관리가 필요하고 내부 시스템을 읽고 쓸 권한이 있어야 한다고 보며, 그 일을 맡는 사람이 FDE로 불리기도 한다고 씁니다. 구현에 사람이 들어가면 초기 이익률이 낮아진다는 점도 적고, 예로 ServiceNow와 Workday의 상장 당시 총이익률이 각각 63.2%와 54.1%였다고 듭니다.
          </p>
          <p className="leading-7">
            현장에서 어디서 막히는지는 KDnuggets 글(2026-10)이 정리합니다. 시범 사업이 노트북에서는 잘 돌다가 멈추는 곳은 대개 모델이 아니라는 것이 이 글의 진단입니다.
          </p>
          <p className="leading-7">
            필요한 데이터가 낡은 창고에 있는데 열어 줄 권한을 가진 사람이 프로젝트에 없거나, 고객 과제에서 좋은 출력이 무엇인지 합의가 없어 시연을 본 사람마다 마지막으로 본 답으로 판단하거나, 담당자가 불분명하고 규정 심사가 줄 서 있을 때 멈춥니다. 연구가 아니라 현장에서만 풀리는 공학 문제라서 모델을 파는 회사가 사람을 보낸다는 설명입니다.
          </p>
          <p className="leading-7">
            규모를 보여 주는 보도도 있습니다. 같은 글은 OpenAI가 2026-05-11에 19개 투자자에게서 40억 달러 넘게 받아 FDE를 중심으로 한 배포 전문 회사를 세웠고, Anthropic은 그보다 일주일 먼저 투자·금융사들과 기업용 서비스 회사를 발표했다고 전합니다. 이 숫자들은 모두 이 매체가 정리한 2차 보도이고 원 발표문은 열지 못했습니다.
          </p>
        </div>
      </section>

      <section id="numbers" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 직무에 붙은 숫자를 읽는 법</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이 직무를 말하는 글에는 증가율과 비율이 많이 나오는데 분모가 무엇인지 모르면 크기가 오해됩니다. 두 가지를 손으로 풀어 봅니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="공고 증가율 읽기 (KDnuggets 소개, Indeed 자료 재인용)"
          question="'2025-01 대비 5,230% 높다'와 '1년 전 대비 729% 높다'는 두 값이 같이 맞으려면 중간은 어떤 모양이어야 하나?"
          scope="두 값은 KDnuggets(2026-10)가 Indeed 자료를 인용해 적은 것이고 원 자료는 열지 못했습니다. 아래는 두 값이 서로 어긋나지 않는지만 확인하는 계산입니다."
          steps={[
            { label: "2026-04 수준(2025-01을 1로)", expression: "1 + 52.30", result: "53.3배", reason: "퍼센트로 '높다'는 말은 1에 증가분을 더한 배수입니다." },
            { label: "1년 전 대비 배수", expression: "1 + 7.29", result: "8.29배", reason: "2026-04는 2025-04의 8.29배입니다." },
            { label: "2025-04 수준(2025-01을 1로)", expression: "53.3 ÷ 8.29", result: "약 6.4배", reason: "2025-01에서 2025-04까지 이미 6배 넘게 늘었다는 뜻입니다." },
          ]}
          conclusion="시작점인 2025-01의 공고가 거의 없었기 때문에 배수가 크게 나옵니다. 큰 배수는 시장이 크다는 뜻이 아니라 분모가 작았다는 뜻일 수 있고, 분모가 작았다는 점만큼은 이 숫자들 안에서 확인됩니다."
          caveats={["증가분 중 새 수요와 직함만 바뀐 공고가 얼마씩인지는 이 숫자들로 가를 수 없습니다."]}
        />
        <CalculationWalkthrough
          title="설문 응답을 비율로 바꿀 때 (24명, 작은 표본)"
          question="운영 코드를 쓰는 17명 중 4명은 제품에 합쳐지고 9명은 고객 전용에 남는다면 나머지는 몇 명이고 비율은?"
          scope="FDE Hub 설문(2026-10, 응답 24명)의 값입니다. 저자도 24명으로는 중앙값이나 비율을 내지 않겠다고 밝혔고, 아래 비율은 원문이 내지 않은 것을 이 글이 계산한 것입니다."
          steps={[
            { label: "둘 다에 해당하는 사람", expression: "17 − 4 − 9", result: "4명", reason: "합쳐진다는 4명과 고객 전용이라는 9명을 뺀 나머지가 '둘 다'입니다." },
            { label: "제품에 합쳐지는 비율", expression: "4 ÷ 17", result: "23.5%", reason: "17명을 분모로 합니다." },
            { label: "고객 전용에 남는 비율", expression: "9 ÷ 17", result: "52.9%", reason: "과반이지만 한 사람이 한 칸이라 오차가 큽니다." },
          ]}
          conclusion="17명이 분모라 응답 한 명이 바뀌면 비율이 약 6%p(1 ÷ 17) 움직입니다. 그래서 비율은 크기를 짐작하는 데만 쓰고 두 칸의 순위를 가르는 데는 쓰지 않습니다."
          caveats={["응답자 대부분이 북미의 AI 제품 회사에서 일합니다. 모집이 구독자와 지인 중심이라 같은 이름의 모든 일을 대표하지 않습니다."]}
        />
      </section>
    </>
  );
}
