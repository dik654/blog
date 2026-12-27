import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import PipelineViz from "./viz/PipelineViz";

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">앞에서 거를수록 왜 비용이 적게 들까?</h2>
      <PipelineViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          웹 앞단에서 요청 하나를 막았다고 하자. 앞단 서비스를 쓰면 "알아서 막아 준다"는 느낌은 들어도 어디서 무엇을 걸렀는지는 잘 보이지 않는다. 같은 트래픽이라도 더 앞에서 더 적은
          정보로 판단해 버릴수록 처리 비용이 적게 든다.
        </p>

        <p className="leading-7">
          그래서 방어를 여러 층으로 나눈다. 맨 앞에서는 패킷을 커널에 올리기도 전에 버린다. 그다음에는 연결을 맺으며 얻은 정보로 판단하고 마지막에는 요청 내용까지 읽는다. 뒤로 갈수록
          정확하지만 한 건당 비용이 커지니 값싼 층에서 최대한 걸러 내는 게 목표다.
        </p>

        <p className="leading-7">
          층마다 무엇을 보고 어디까지 판단할 수 있을까? 잘못 판단하면 어떤 대가를 치를까? 특정 회사의 제품 한 가지에 한정하지 않고 공개된 설계 문서에서 확인할 수 있는 구조를 따라가
          보자.
        </p>

        <ContentBoundary article="edge-request-defense-pipeline" />

        <p className="leading-7">
          패킷 층과 요청 층에서는 트래픽을 얼마나 감당할 수 있는지부터 따진다. 이어서 클라이언트를 식별하고 오리진을 보호할 때는 누구를 통과시킬지가 문제다. 마지막으로 오탐 비용을 따져
          판단 순서를 정한다.
        </p>

        <p className="leading-7">
          TLS 핸드셰이크가 무엇을 주고받는지는{" "}
          <Link to="/cs/p2p/tls-fundamentals#handshake">TLS 1.3 기초</Link>에서, 요청 수를 제한하는 알고리즘은{" "}
          <Link to="/cs/ai/rate-limiting-and-reliability-patterns">레이트 리밋과 신뢰성 패턴</Link>에서 설명한다. 두 요소가 엣지 방어의 어느 층에 놓이는지 보면 각각 어떤 판단에 쓰이는지 알 수 있다.
        </p>
      </div>
    </section>
  );
}
