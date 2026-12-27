import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import AnycastViz from "./viz/AnycastViz";

export default function AnycastRouting() {
  return (
    <section id="anycast-routing" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">여러 지점이 같은 주소를 알리면 어디로 갈까?</h2>
      <AnycastViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          세계 여러 지점이 같은 IP 주소를 동시에 광고하는 방식을 애니캐스트라고 한다. 요청을 보내는 쪽은 주소 하나만 안다. 어느 지점이 받을지는 인터넷의 경로 선택에 달렸고 대개
          네트워크상 가장 가까운 지점에 도착한다.
        </p>

        <p className="leading-7">
          한 지점이 광고를 멈추면 그쪽으로 가던 경로가 사라진다. 이제 트래픽은 남은 지점 중 하나로 흘러간다. 이렇게 경로가 바뀌는 데 별도 장애 조치 절차는 필요 없다. 새 주소를 알려
          주거나 클라이언트가 재시도할 필요도 없다.
        </p>

        <p className="leading-7">
          한 지점이 실제로 받는 트래픽의 출처 집합을 캐치먼트라고 부른다. 지도에서 거리를 재서는 이 범위를 알 수 없다. 경로 정책이 정하기 때문이다. 한 지점을 빼면 그 캐치먼트가
          통째로 이웃 지점에 얹히니 이웃에 그만큼 여유 용량이 있어야 한다.
        </p>

        <p className="leading-7">
          이름을 조회할 때 다른 주소를 알려 주는 방식과 비교해 보자. 조회 결과가 캐시에 남아 있는 동안은 옛 주소로 계속 간다. 애니캐스트에서는 캐시와 무관하게 경로가 바뀌는 즉시
          트래픽도 옮겨 간다.
        </p>
      </div>

      <h3 id="catchment-flip" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        경로가 흔들리면 기존 연결은 어떻게 될까?
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          트래픽이 경로를 따라 옮겨 가는 성질 때문에 이미 맺은 연결이 끊길 수도 있다. 새 지점에는 그 연결의 상태가 없다. 받는 쪽은 모르는 연결이라 거절하고 보낸 쪽에서는 연결이
          끊긴다.
        </p>

        <p className="leading-7">
          실제로 얼마나 자주 일어날까? 약 9,000개 관측 지점에서 11개 애니캐스트 서비스를 살핀 연구를 보자. 관측 지점과 서비스 조합의 약 1%가 자주 다른 지점에 도달하는 불안정한
          상태였다. 연결 지향 프로토콜에서 실제로 지점이 갈린 경우는 훨씬 드물어 약 0.15%의 조합에서 관찰됐다.
        </p>

        <p className="leading-7">
          얼마나 오래 이어진 문제일까? 불안정한 조합의 80%는 일주일 넘게 그 상태가 이어졌다. 일부 관측 지점에서는 8개월 뒤에도 같은 서비스를 쓸 때 여전히 불안정했다.
          평균적으로는 안정적이어도 특정 사용자에게는 문제가 오래 남는다.
        </p>

        <p className="leading-7">
          애니캐스트만으로는 연결 안정성을 보장할 수 없다. 실무에서 짧은 요청을 기본으로 두는 이유다. 오래 유지할 연결이 필요하면 재연결에 드는 비용을 낮추거나 특정 지점에 고정할 수
          있는 주소를 별도로 둔다.
        </p>
      </div>

      <CitationBlock
        source="Lan Wei · John Heidemann — Does Anycast Hang Up on You (UDP and TCP)? (IEEE TNSM 15(2), 2018)"
        citeKey={1}
        href="https://ant.isi.edu/~johnh/PAPERS/Wei18a.pdf"
      >
        약 9,000개 관측 지점과 11개 루트 DNS 애니캐스트 서비스 조합을 측정했다. 약 1%가 불안정했고 연결 지향 프로토콜에서 약 0.15%의 조합에 지점 전환이 나타났다.
        불안정한 조합의 80%는 일주일 이상 지속됐다. 대상이 루트 DNS 배치라 상용 CDN에서도 같은 분포가 나온다고 볼 수 없다. 이 수치는 "드물지만 특정 위치에는 지속적으로
        나쁘다"는 성질을 보여 주는 근거로만 쓴다.
      </CitationBlock>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          애니캐스트는 엣지 방어에도 쓰인다. 여러 지점이 같은 주소를 광고해 트래픽이 한곳에 몰리지 않게 하는 방법은{" "}
          <Link to="/cs/saas/edge-request-defense-pipeline#packet-layer">엣지 요청 방어</Link>에서 살펴봤다.
        </p>
      </div>
    </section>
  );
}
