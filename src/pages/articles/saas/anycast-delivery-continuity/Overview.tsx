import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ContinuityViz from "./viz/ContinuityViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">서버가 멈춰도 요청이 끊기지 않으려면</h2>
      <ContinuityViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          큰 서비스일수록 매일 어딘가에서 서버가 멈추거나 회선이 끊긴다. 그래도 사용자의 요청이 실패하기 전에 트래픽이 다른 곳으로 옮겨 가면 서비스는 이어진다. "무중단"이라고 해서
          장비가 고장 나지 않는다고 보장할 수는 없다.
        </p>

        <p className="leading-7">
          그래서 설계할 때는 고장을 감지하고 트래픽을 옮기는 데 얼마나 걸리는지부터 따진다. 이 시간이 요청 하나의 수명보다 짧으면 사용자는 아무것도 못 느낀다. 길면 그만큼이 그대로 장애
          시간이 된다.
        </p>

        <p className="leading-7">
          인터넷 경로가 지점을 고르면 그 안에서 분배기가 서버를 고른다. 이미 맺은 연결을 유지할 수 있는지는 분배기가 연결 상태를 어떻게 처리하느냐에 달렸다. 이렇게 세 층에서 트래픽이
          옮겨 가는 속도와 연결이 끊기는 양상이 다르다.
        </p>

        <ContentBoundary article="anycast-delivery-continuity" />

        <p className="leading-7">
          옮길 곳과 방법을 정했다면 무엇을 고장으로 볼지 판정하고 트래픽을 미리 빼는 절차도 필요하다. 그래도 모든 지점이 같은 변경을 동시에 받으면 어떻게 될까? 앞의 세 층을 아무리
          갖춰도 막지 못하는 실패가 여기서 생긴다.
        </p>

        <p className="leading-7">
          중복 구성과 장애 조치의 일반 개념은{" "}
          <Link to="/cs/ai/rate-limiting-and-reliability-patterns">레이트 리밋과 신뢰성 패턴</Link>에서 살펴볼 수 있다. 여러 지역에 흩어진 엣지에 이 원리를 적용하면 트래픽이 옮겨 갈 지점과 기존 연결의 상태까지 따져야 한다.
        </p>
      </div>
    </section>
  );
}
