import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import FlakyMultiplyViz from "./viz/FlakyMultiplyViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CICD_SIX_SHORT, CICD_SYMPTOM_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 devops-cicd-pipeline-operations.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 코드를 한 줄도 안 바꿨는데 비밀값이 로그에 찍혔다</h2>
        <div className="mb-6">
          <ShortExplainer spec={CICD_SYMPTOM_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2025년 3월 14일부터 이틀 동안, 2만 3천 개가 넘는 저장소가 빌드 중에 부르던 남의 단계 하나가 악성 코드로 바뀌었다. 저장소 주인들은 아무것도 바꾸지 않았는데, 그 코드는 빌드 기계의 메모리를 긁어 비밀값을 찾고 빌드 기록에 그대로 찍었다.
          </p>
          <p className="leading-7">
            기록이 공개된 저장소에서는 비밀값도 그대로 공개됐다. 빌드 기록에는 비밀값을 별표로 가려 주는 장치가 있었지만 소용이 없었다. 악성 코드가 값을 두 번 인코딩해 찍었고, 가리는 장치는 원래 문자열과 정확히 같은 것만 알아보기 때문이다.
          </p>
          <p className="leading-7">
            같은 길에는 날마다 겪는 작은 사고도 있다. 어제 통과한 테스트가 아무 변경 없이 오늘 빨간불이 됐다가, 누군가 다시 돌리기를 누르면 초록불이 된다. 빨라지라고 붙인, 지난번 결과를 되살리는 장치가 빌드를 오히려 늦추기도 한다.
          </p>
          <p className="leading-7">
            그래서 커밋이 배포할 수 있는 꾸러미가 되기까지의 길을 운영하는 눈으로 따라가 보자. 칸마다 내가 쓰지 않은 것이 어디서 끼어드는지, 그리고 그 칸의 관행이 왜 그 모양인지를 묻게 된다.
          </p>
          <p className="leading-7">
            꾸러미를 내보낸 뒤 일부 사용자에게만 먼저 보내며 지켜보는 일은{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#staged-rollout">단계적 롤아웃</Link>에서 다뤘다. 여기서 보는 것은 그 앞, 내보낼 꾸러미를 만드는 쪽이다.
          </p>
          <p className="leading-7">
            지금은 내가 바꾸지 않은 것이 내 결과를 바꾼다는 한 문장만 들고 가도 된다. 어느 칸에서 끼어드는지는 길을 먼저 그려야 보이기 때문이다.
          </p>
        </div>
        <ContentBoundary article="devops-cicd-pipeline-operations" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 커밋은 빌려 쓴 기계에서 여섯 칸을 지나 꾸러미가 된다</h2>
        <div className="mb-6">
          <ShortExplainer spec={CICD_SIX_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 길은 단순하다. 코드를 올리면 빌드를 대신 돌려 주는 기계가 깨끗한 상태로 켜지고, 그 기계가 코드를 받아 남이 만든 라이브러리를 내려받은 뒤 빌드와 테스트를 거쳐 꾸러미를 만들어 저장소에 올린다.
          </p>
          <ol>
            <li>코드를 받는다</li>
            <li>의존 라이브러리를 받거나 지난번 것을 되살린다</li>
            <li>빌드한다</li>
            <li>테스트를 여러 기계에 나눠 돌린다</li>
            <li>꾸러미를 만들어 올린다</li>
            <li>클라우드에 배포할 열쇠를 받는다</li>
          </ol>
          <p className="leading-7">
            여섯 칸 모두에 내가 쓰지 않은 것이 끼어 있다. 빌려 쓴 기계와 남이 만든 단계, 공용 저장소의 라이브러리와 이미지, 클라우드에 들어갈 열쇠가 그것이다. 그래서 앞 칸 하나가 오염되면 뒤 칸은 모두 그 결과를 믿고 이어 간다.
          </p>
          <p className="leading-7">
            시간도 같은 길에서 샌다. 매번 새 기계에서 시작하니 지난번 결과를 되살리는 데 시간이 들고, 테스트가 늘수록 가끔 깨지는 테스트 하나가 끼어들 확률도 커진다.
          </p>
          <p className="leading-7">
            큰 흐름은 이것으로 충분하다. 그런데 가끔은 어떻게 거의 항상이 될까? 넷째 칸인 테스트에 숫자를 넣어 세어 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 0.1%씩 흔들리는 테스트 1,000개면 PR 셋 중 둘이 빨갛다</h2>
        <FlakyMultiplyViz />
        <div className={`${PROSE} my-6`}>
          <p className="text-lg leading-8">
            테스트 1,000개가 저마다 0.1% 확률로 코드와 무관하게 실패한다면(가정), PR 하나가 적어도 한 번 빨간불을 볼 확률은 얼마일까?
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            테스트 하나가 통과할 확률은 99.9%이고, 초록불은 1,000개가 모두 통과해야 켜지므로 99.9%를 1,000번 곱한다. 곱이 약 36.8%라서 적어도 하나가 깨질 확률은 약 63.2%다. 개별 테스트는 거의 안 깨지는데 PR은 셋 중 둘이 빨간 셈이다.
          </p>
          <p className="leading-7">
            이 계산은 한 CI 업체가 2,020만 건의 CI 작업을 분석한 글에 나온 것이고, 식은 직접 다시 셌다. 실제 조직도 같은 구조를 겪는다. 구글은 2016년에 전체 테스트 실행의 약 1.5%가 이런 흔들리는 결과를 냈다고 밝혔다.
          </p>
          <p className="leading-7">
            먼저 떠오르는 처방은 다시 돌리기다. 작업 전체를 한 번 더 돌리면 두 번 다 빨갈 확률은 약 40%로 줄지만, 여전히 PR 다섯 중 둘이 막히고 CI 시간은 두 배가 된다.
          </p>
          <p className="leading-7">
            실패한 테스트만 한 번 더 돌리면 확률은 약 0.1%까지 떨어지는데, 대신 진짜 버그도 같이 지운다. 다섯 번에 한 번 깨지는 진짜 버그라면 재시도 뒤에도 깨질 확률은 4%뿐이고 나머지 96%는 초록불로 지나간다.
          </p>
        </div>
        <CalculationWalkthrough
          title="결과가 일정하지 않은 테스트가 늘어날 때의 계산"
          question="0.1%씩 흔들리는 테스트 1,000개가 있는 PR은 얼마나 자주 빨간불을 볼까?"
          scope="테스트마다 독립적으로 0.1% 확률로 코드와 무관하게 실패한다고 가정한다. 진짜 버그는 따로 하나만 센다."
          steps={[
            {
              label: "테스트 하나가 통과",
              expression: "1 − 0.001",
              result: "99.9%",
              reason: "흔들리는 확률 0.1%를 뺀 나머지다.",
            },
            {
              label: "1,000개가 모두 통과",
              expression: "0.999^1000",
              result: "약 36.8%",
              reason: "초록불은 모든 테스트가 통과해야 켜지므로 통과 확률을 개수만큼 곱한다.",
            },
            {
              label: "적어도 하나가 실패",
              expression: "1 − 0.368",
              result: "약 63.2%",
              reason: "PR이 빨간불을 볼 확률이며, 개별 확률 0.1%보다 600배 넘게 크다.",
            },
            {
              label: "작업 전체를 한 번 더 돌림",
              expression: "0.632 × 0.632",
              result: "약 40.0%",
              reason: "두 번 모두 빨간불이어야 막히므로 곱한다. CI 시간은 두 배가 된다.",
            },
            {
              label: "실패한 테스트만 한 번 더",
              expression: "0.001 × 0.001 = 0.000001, 1,000개에 적용",
              result: "약 0.1%",
              reason: "테스트 하나가 두 번 연속 흔들릴 확률이 아주 작아져 PR은 거의 통과한다.",
            },
            {
              label: "20%로 깨지는 진짜 버그가 남을 확률",
              expression: "0.2 × 0.2",
              result: "4%",
              reason: "재시도는 진짜 버그도 같이 덮으니 96%는 초록불로 지나간다.",
            },
          ]}
          conclusion="흔들리는 테스트의 영향은 개수가 아니라 곱셈으로 커진다. 재시도는 빨간불을 줄이지만 같은 비율로 진짜 버그의 신호도 지운다."
          caveats={[
            "0.1%와 1,000개, 20% 버그는 계산을 보이려고 정한 값이다(가정).",
            "실제로는 몇몇 테스트가 실패 대부분을 낸다. Microsoft 연구에서 flaky 테스트 176개인 프로젝트가 1,453개인 프로젝트보다 빌드 피해가 훨씬 컸다(35.7% 대 0.4%).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 큰 조직은 흔들리는 테스트를 없애야 할 예외가 아니라 늘 있는 것으로 보고 관리한다. 구글이 밝힌 이유는 새로 생기는 속도와 고치는 속도가 비슷해 0으로 줄지 않는다는 것이었다.
          </p>
          <p className="leading-7">
            이제 손에 숫자 하나가 생겼다. 1,000개에 63.2%다. 같은 곱셈과 시간 낭비는 캐시와 테스트 나누기 칸에서 어떻게 나타날까? 칸마다의 관행이 왜 그 모양인지도 함께 따져 보자.
          </p>
        </div>
      </section>
    </>
  );
}
