import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COLL_OVERVIEW_SHORT } from "./viz/overview.shorts";

export default function Intro() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">먼저 rank 하나가 collective에 내놓는 buffer를 본다</p>
        <h2 className="text-3xl font-bold tracking-tight">GPU collective network는 rank 계약과 실제 경로를 함께 잰다</h2>
      </header>
      <ShortExplainer spec={COLL_OVERVIEW_SHORT} />
      <p className="text-lg leading-8 text-foreground/90">
        All-reduce를 큰 data 하나를 옮기는 일로 보면 놓치는 것이 많다. 모든 rank가 같은 operation·count·datatype·순서로
        들어와야 하고, node 안의 NVLink와 node 밖의 HCA·fabric까지 지나야 끝나기 때문이다. 마지막에는 algbw·busbw와 wire
        counter를 따로 읽는다.
      </p>
      <ContentBoundary article="gpu-collective-network" />
    </section>
  );
}
