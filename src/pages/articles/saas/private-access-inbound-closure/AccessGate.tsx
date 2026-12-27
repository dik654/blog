import { Link } from "react-router-dom";
import GateViz from "./viz/GateViz";

export default function AccessGate() {
  return (
    <section id="access-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">받는 포트를 닫은 뒤에도 무엇을 확인할까?</h2>
      <GateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          연결 방향을 뒤집으면 인터넷에서 직접 두드릴 표면이 사라진다. 다만 그렇게 만든 통로가 넓은 범위에 닿거나 통로를 지난 요청을 내부에서 왔다는 이유만으로 통과시키면 결과는 이전과
          크게 다르지 않다.
        </p>

        <p className="leading-7">
          밖에서 직접 닿는 지점이 남아 있을까? 통로가 닿는 범위는 자원 단위로 좁혔을까? 그 안에서 요청마다 다시 판정할까? 세 번째가 빠지면 앞의 두 조치로 범위는 줄어도 어떤 요청을
          통과시킬지는 바뀌지 않는다.
        </p>

        <p className="leading-7">
          운영할 때는 한 가지를 더 확인한다. 방향을 뒤집으면 신뢰할 대상이 방화벽 규칙에서 커넥터와 그 자격 증명으로 바뀐다. 자격 증명을 어디에 두고 언제 교체하는지 답하지 못한다면
          없앤 위험만큼 새 위험이 생긴 셈이다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          사설 접근을 설계할 때는 연결 방향을 바꿔 외부에 드러난 표면을 없앤다. 또 자원별로 권한을 좁히고 요청마다 통과 여부를 판단한다. 앞의 일만 하면 문 없는 넓은 방이 되고 뒤의
          일만 하면 잘 지키고 있어도 두드릴 수 있는 문이 남는다.
        </p>

        <p className="leading-7">
          인용한 제품 구조는 각 사업자가 공개 문서에서 밝힌 범위에 한정된다. 다른 제품에 같은 이름의 기능이 있어도 성질이 같다고 주장할 수는 없다. 자격 증명의 수명이나 판정에 쓸
          신호에 어떤 값을 적용할지도 여기서는 권고하지 않는다.
        </p>

        <p className="leading-7">
          SaaS에서 요청은 오리진에 닿기 전에{" "}
          <Link to="/cs/saas/edge-request-defense-pipeline">방어 계층</Link>을 거친다. 고장 앞에서 트래픽을 옮기는{" "}
          <Link to="/cs/saas/anycast-delivery-continuity">무중단 전달</Link>과 바깥에서 안쪽 자원에 닿게 하는 사설 접근도 같은 질문으로 이어진다. 무엇을 열어 두고 무엇을 닫아 둘까?
        </p>
      </div>
    </section>
  );
}
