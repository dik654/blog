import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ReachViz from "./viz/ReachViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">사내 도구를 인터넷에 열지 않고 쓰려면</h2>
      <ReachViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          바깥에서 사내 도구나 데이터베이스, 관리 화면을 써야 하는데 인터넷에 그대로 공개할 수는 없다. 가장 쉬운 답은 포트를 열고 주소를 제한하는 일이다. 그러면 열린 입구 하나가
          생기고 그 입구를 통과한 뒤에는 넓은 내부가 기다린다.
        </p>

        <p className="leading-7">
          밖에서 직접 두드릴 입구 자체를 없앨 방법은 없을까? 안쪽에서 바깥으로 먼저 연결을 걸어 두거나 바깥쪽 네트워크 안에 그 자원만 대신하는 주소를 두면 된다. 어느 쪽이든 인터넷에서
          직접 연결을 받을 포트가 필요 없다.
        </p>

        <p className="leading-7">
          다음 질문은 "무엇을 주느냐"다. 전통적인 사설망에 접속하면 그 안의 모든 주소에 닿을 수 있어서 계정 하나를 빼앗겨도 그 범위 전체가 노출된다. 필요한 자원을 하나씩만 허용할
          수도 있다. 사고가 났을 때 피해 범위를 가르는 차이다.
        </p>

        <ContentBoundary article="private-access-inbound-closure" />

        <p className="leading-7">
          안쪽에서 바깥으로 먼저 붙는 커넥터와 소비자 네트워크 안에 두는 사설 엔드포인트를 비교해 보자. 닿을 범위를 좁힌 뒤에는 접근을 허락할 기준도 정해야 한다. 네트워크 위치에 기대던
          판단을 요청마다 다시 내릴 때 무엇을 점검해야 할까?
        </p>

        <p className="leading-7">
          연결 방향을 뒤집는 방법은{" "}
          <Link to="/cs/saas/edge-request-defense-pipeline#origin-protection">엣지 요청 방어</Link>에서 오리진을
          보호할 때 썼다. 이제는 사람과 내부 자원 사이에서 같은 방법을 쓴다. 인증과 인가의 차이는{" "}
          <Link to="/cs/isms-aml/isms-auth-management#overview">계정·인증 관리</Link>에서 확인할 수 있다.
        </p>
      </div>
    </section>
  );
}
