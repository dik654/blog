import { Link } from "react-router-dom";
import GateViz from "./viz/GateViz";

export default function TradeoffGate() {
  return (
    <section id="tradeoff-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">경로마다 달라지는 차단 기준</h2>
      <GateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          사이트 전체에 같은 강도를 적용하기 쉽지만 오탐 한 건에 드는 비용은 경로마다 다르다. 결제 페이지에서 정상 사용자를 막으면 매출을 잃는다. 공개 문서에서 자동화를 통과시키면
          대역폭만 조금 더 쓴다. 같은 임계를 쓸 이유가 없다.
        </p>

        <p className="leading-7">
          그래서 경로부터 나눈다. 로그인과 결제는 남용이 곧 피해로 이어지고, 검색과 목록은 자원을 많이 쓴다. 정적 문서처럼 열어 둬도 되는 경로까지 구분하고 각각 다른 강도를 적용한다.
        </p>

        <p className="leading-7">
          차단이나 확인 절차에 실제로 누가 걸리는지 관측하지 않으면 임계가 맞는지 알 수 없다. 확인 절차를 통과한 비율과 이탈률, 문의 건수를 함께 보면 오탐에 얼마나 큰 비용이 드는지
          드러난다.
        </p>

        <p className="leading-7">
          마지막으로 앞단을 거치지 않는 경로가 남았는지 살핀다. 원 서버가 직접 열려 있거나 공개 API가 다른 도메인에 노출됐을 수도 있다. 내부 관리 도구가 인터넷에 붙어 있어도 앞단의
          규칙이 닿지 않는다. 방어 강도를 높이기 전에 이런 우회로가 없는지부터 확인한다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          어떤 제품을 쓰든 설정을 설명하려면 어디서 무엇을 거르는지부터 짚어야 한다. 값싼 층에서 최대한 걸러 내고 비싼 층에는 애매한 요청만 넘긴다. 방어 강도를 정할 때는 각 경로의
          오탐 단가를 따진다.
        </p>

        <p className="leading-7">
          사업자의 세부 구현은 공개한 범위까지만 확인할 수 있다. 내부 모델이나 비공개 신호까지 안다고 주장할 수는 없다. 여러 층에 걸쳐 웹 요청을 방어하는 일반적인 구조를 살펴봤지만
          모든 제품이 같은 이름과 순서를 쓰지는 않는다.
        </p>

        <p className="leading-7">
          같은 주소를 여러 지점에서 광고하면 트래픽을 분산하는 데 그치지 않는다. 다음으로 한 지점이 멈춰도 요청을 계속 전달하는 데 이 구조를 어떻게 쓰는지 살펴보자.{" "}
          <Link to="/cs/p2p/tls-fundamentals">TLS 기초</Link>를 함께 보면 연결을 맺을 때 얻는 신호를 더 정확히 읽을 수 있다.
        </p>
      </div>
    </section>
  );
}
