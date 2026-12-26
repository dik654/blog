import ContentBoundary from "@/components/articles/content-boundary";
import PathFlowViz from "./viz/PathFlowViz";

/** ../network/NetworkRouteIntro의 interconnect 도입부 평서체 사본이다. 그림을 문단 앞에 둔다. */
export default function RouteIntro() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">먼저 한 GPU의 buffer가 node 밖으로 나가는 길</p>
        <h2 className="text-3xl font-bold tracking-tight">GPU interconnect는 PCIe·NVLink라는 이름보다 실제 장치 쌍의 경로다</h2>
      </header>
      <PathFlowViz />
      <p className="text-lg leading-8 text-foreground/90">
        GPU memory에서 출발한 byte가 같은 node의 peer GPU나 HCA에 닿으려면 switch·root complex·NUMA 경계를 지나야 한다. 그래서 한 구간씩 먼저 그려 놓고, 그 위에 raw bandwidth와 topology, node-local/network 경계를 차례로 얹는다.
      </p>
      <ContentBoundary article="gpu-interconnects" />
    </section>
  );
}
