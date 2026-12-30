import ContentBoundary from "@/components/articles/content-boundary";
import PathFlowViz from "./viz/PathFlowViz";

/** ../network/NetworkRouteIntro의 interconnect 도입부 평서체 사본이다. 그림을 문단 앞에 둔다. */
export default function RouteIntro() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">먼저 한 GPU의 buffer가 node 밖으로 나가는 길</p>
        <h2 className="text-3xl font-bold tracking-tight">GPU 버퍼가 실제로 어느 장치를 거치는지 확인한다</h2>
      </header>
      <PathFlowViz />
      <p className="text-lg leading-8 text-foreground/90">
        GPU 메모리에서 같은 노드의 다른 GPU나 HCA까지 데이터가 어느 길로 가는지 살핀다. 장치 쌍에 따라 스위치 안에서 끝날 수도 있고 루트 컴플렉스나 NUMA 경계까지 지날 수도 있다. 경로를 그린 뒤 구간별 대역폭 상한과 노드 밖으로 나가는 지점을 표시한다.
      </p>
      <ContentBoundary article="gpu-interconnects" />
    </section>
  );
}
