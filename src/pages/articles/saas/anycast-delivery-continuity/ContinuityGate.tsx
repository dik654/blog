import { Link } from "react-router-dom";
import GateViz from "./viz/GateViz";

export default function ContinuityGate() {
  return (
    <section id="continuity-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">무중단을 판단하려면 어느 시간을 재야 할까?</h2>
      <GateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          구성도만으로 무중단 여부를 판정할 수는 없다. 지점 수나 서버 대수로는 얼마나 중복했는지만 알 수 있다. 사용자는 고장이 나서 트래픽이 옮겨 갈 때까지 기다린다. 그 시간을 재지
          않으면 중복 구성이 효과가 있다는 주장에 그친다.
        </p>

        <p className="leading-7">
          층별로 따져 보자. 지점 하나를 빼면 캐치먼트가 어디로 옮겨 가고 그쪽에는 여유가 있을까? 서버 한 대를 빼도 기존 연결이 살아남을까? 건강 검사로 실제 고장을 몇 초 만에
          알아챌까?
        </p>

        <p className="leading-7">
          가장 자주 놓치는 건 세 번째 질문이다. 설정 파일에 적힌 검사 주기와 실패 판정 횟수로 감지 시간을 구해 장애 시간으로 환산해 본 적이 없는 경우가 많다. 5초마다 검사해서 3회 연속 실패할 때 판정하고 검사 응답이 즉시 온다고 가정하면 감지에 최대 15초가 걸린다. 그 15초 동안은 계속 실패 응답이 나간다.
        </p>

        <p className="leading-7">
          마지막으로 변경 절차를 확인한다. 설정이든 코드든 한 번에 전역으로 퍼지는 경로가 하나라도 남아 있으면 그 앞에서 모든 중복이 무력해진다. 이때 점검할 곳은 장비가 아니라 배포
          파이프라인이다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          결국 세 시간을 함께 재야 한다. 고장을 감지하는 데 얼마나 걸리고 트래픽을 옮기는 데 얼마나 걸릴까? 나쁜 변경은 얼마나 빨리 되돌릴 수 있을까? 하나라도 길면 나머지를 줄여도
          사용자가 겪는 장애 시간은 좀처럼 줄지 않는다.
        </p>

        <p className="leading-7">
          인용한 측정값은 루트 DNS 배치에서 얻었으므로 상용 CDN에 그대로 적용할 수 없다. 부하 분산기 구조도 해당 사업자의 공개 설명에 한정된다. 다른 제품까지 같은 방식을 쓴다고
          주장할 수 없으며 구체적인 검사 주기나 단계별 비율도 권고하지 않는다.
        </p>

        <p className="leading-7">
          지금까지는 외부 요청을 받을 서버를 골랐다. 인터넷에 공개하지 않은 안쪽 자원까지 닿아야 한다면 어떨까? 앞서 원 서버를 보호할 때 쓴{" "}
          <Link to="/cs/saas/edge-request-defense-pipeline#origin-protection">역방향 터널</Link>을 사설 접근 전반에 어떻게 적용하는지 살펴보자.
        </p>
      </div>
    </section>
  );
}
