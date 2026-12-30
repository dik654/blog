import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import PrecisionGateViz from "./viz/PrecisionGateViz";
import { AIOPS_BOXES_SHORT, AIOPS_OVERVIEW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 aiops-incident-automation.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 장애를 줄이려고 들인 AI가 장애 알림을 끊었다</h2>
        <div className="mb-6">
          <ShortExplainer spec={AIOPS_OVERVIEW_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            국내 한 인프라팀은 AI 코딩 에이전트에게 운영 작업을 맡겨 왔다. 어느 날 에이전트가 감시 서비스와 업무용 메신저를 잇는 설정 API를 한 번 불렀는데, 그 호출이 메신저 쪽 인증을 무효로 만드는 바람에 회사 전체의 장애 알림이 3일 동안 오지 않았다(경험담).
          </p>
          <p className="leading-7">
            그 부작용은 공식 문서에 없었다. 팀이 규칙 문서에 그 API를 절대 쓰지 말라고 적었는데도 3개월 뒤 같은 호출이 또 나왔으며, 세션이 길어지면서 처음에 넣은 규칙이 에이전트가 보는 범위 밖으로 밀려난 탓이었다.
          </p>
          <p className="leading-7">
            장애를 빨리 끝내려고 들인 도구가 왜 알림을 끊었을까? 알림이 울려서 닫힐 때까지의 길을 칸으로 나눈 뒤, 칸마다 AI에게 무엇을 맡기고 무엇을 사람과 코드에 남기는지 그 이유까지 따져 보자.
          </p>
          <p className="leading-7">
            깨울 기준과 알림 피로 같은 온콜 일반론은{" "}
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#symptom-cause">오류 예산과 깨우는 기준</Link>에서, 모델을 띄우는 서버의 내부 구조는{" "}
            <Link to="/cs/ai/vllm-serving#latency-accounting">모델 서빙의 지연 분해</Link>에서 다루므로, 여기서는 AI가 들어와서 달라지는 운영 판단만 본다.
          </p>
          <p className="leading-7">
            지금은 AI가 틀린 말을 한 것보다 AI가 손댈 수 있었던 범위가 더 큰 문제였다는 점만 들고 가면 충분하다. 그 범위가 어디서 정해지는지는 알림이 지나는 길을 먼저 그려야 보인다.
          </p>
        </div>
        <ContentBoundary article="aiops-incident-automation" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 알림 한 건이 닫히기까지의 다섯 칸</h2>
        <div className="mb-6">
          <ShortExplainer spec={AIOPS_BOXES_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 장애 대응은 다섯 칸이다. 알림이 울리면 누구의 일인지 찾아 원인을 좁히고, 무언가를 되돌리거나 바꾼 다음 끝났는지 판단해 닫는다.
          </p>
          <ol>
            <li>알림이 울린다</li>
            <li>담당자를 찾는다</li>
            <li>원인을 좁힌다</li>
            <li>조치한다</li>
            <li>닫아도 되는지 판단한다</li>
          </ol>
          <p className="leading-7">
            AI가 가장 먼저 들어오는 칸은 셋째다. 로그와 지표를 읽고 원인 후보를 글로 정리하는 일은 사람에게 가장 오래 걸리면서도 틀렸다고 바로 피해가 나지는 않는다.
          </p>
          <p className="leading-7">
            그런데 AI가 실패하는 방식은 칸마다 다르다. 둘째 칸이 비어 있으면 AI가 쓴 요약은 갈 곳이 없다. 셋째 칸에서는 그럴듯한 틀린 원인이, 넷째 칸에서는 되돌릴 수 없는 조치가 문제이고, 다섯째 칸에서는 조용해진 것을 고친 것으로 착각하는 일이 생긴다.
          </p>
          <p className="leading-7">
            큰 그림은 이 다섯 칸으로 충분하다. 이제 셋째 칸 하나에 숫자를 넣고, AI가 매번 말할 때와 덜 말할 때 무엇이 달라지는지 세어 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 열에 여덟이 맞는 요약인데도 하루 네 번은 헤맨다</h2>
        <PrecisionGateViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            하루 20건 오는 에러 알림마다 AI가 원인 요약을 붙이고, 그 요약이 열에 여덟은 맞는다고 해 보자(가정). 담당자들은 그 요약을 계속 읽을까?
          </p>
          <p className="leading-7">
            하루 20건은 하루 약 8억 요청을 처리하는 한 배달 서비스가 공개한 에러 알림 평균이다. 여기에 80% 적중을 가정하면 맞는 요약이 16건이고 틀린 요약이 4건이어서, 하루 네 번은 담당자가 AI가 가리킨 엉뚱한 곳부터 보게 된다.
          </p>
          <p className="leading-7">
            한 장애 대응 도구 회사는 이 상황을 두고, 쓸모 있는 말이 80%여도 틀린 20%가 신뢰를 깎는다고 적었다. 틀린 요약을 따라가다 시간을 버린 사람은 다음부터 요약을 건너뛰게 되고, 그러면 맞는 16건도 읽히지 않는다(해석).
          </p>
          <p className="leading-7">
            그래서 신뢰도가 낮을 때는 말하지 않게 한다. 임계를 걸어 12건에만 말하고 그중 11건이 맞았다면(가정) 말한 것의 적중률은 약 92%로 오르는데, 그 대신 나머지 8건은 AI 도움 없이 사람이 처음부터 봐야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="신뢰도가 낮은 요약을 보류하면 틀린 안내가 몇 건 줄어들까?"
          question="하루 알림 20건에 AI 요약을 모두 붙일 때와 신뢰도 임계를 걸 때, 틀린 요약과 사람 몫은 몇 건일까?"
          scope="하루 에러 알림 20건만 센다. 적중률 80%와 임계 뒤 12건 발언, 11건 적중은 계산을 위한 가정이다."
          steps={[
            {
              label: "모두 말할 때 맞는 요약",
              expression: "20건 × 0.8",
              result: "16건",
              reason: "AI가 알림마다 원인을 말하고 열에 여덟이 맞는다고 둔 값이다.",
            },
            {
              label: "모두 말할 때 틀린 요약",
              expression: "20건 − 16건",
              result: "4건",
              reason: "하루 네 번은 담당자가 틀린 곳부터 보게 되며, 신뢰를 깎는 것이 바로 이 4건이다.",
            },
            {
              label: "임계를 건 뒤 말하는 건수",
              expression: "신뢰도 임계 통과",
              result: "12건",
              reason: "조사 결과의 신뢰도가 정한 선을 넘은 알림에만 요약을 붙인다(가정).",
            },
            {
              label: "말한 것의 적중률",
              expression: "11건 ÷ 12건",
              result: "약 92%",
              reason: "틀린 요약이 4건에서 1건으로 줄어 요약을 다시 믿을 만해진다.",
            },
            {
              label: "사람이 처음부터 보는 알림",
              expression: "20건 − 12건",
              result: "8건",
              reason: "말하지 않은 알림인데, 그 안에는 AI가 맞혔을 5건도 섞여 있다.",
            },
          ]}
          conclusion="임계를 걸면 하루 틀린 요약은 4건에서 1건으로 줄고, 대가로 8건은 사람이 요약 없이 본다. 도움을 주는 범위를 줄여 말한 것의 신뢰를 사는 셈이다."
          caveats={[
            "80% 적중, 12건 발언, 11건 적중은 가정이다. 국내에서 장애 분석 AI의 오탐률을 숫자로 공개한 곳은 찾지 못했다.",
            "임계를 어디에 둘지는 과거 장애로 만든 평가셋에서 정한다. 그 평가셋이 부풀어 있으면 임계도 틀린다(8절).",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            손에 쥔 숫자는 하루 20건, 다 말하면 틀리는 4건, 덜 말할 때 사람이 맡는 8건 이렇게 셋이다. 그런데 이 계산은 요약이 맞은 알림을 받을 담당자가 정해져 있고 신뢰도가 믿을 만하게 나온다는 두 전제 위에 서 있다. 그 두 전제는 어떻게 만들까?
          </p>
        </div>
      </section>
    </>
  );
}
