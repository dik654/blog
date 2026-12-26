import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RDMA_OVERVIEW_SHORT } from "./viz/overview.shorts";

export default function Intro() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20 space-y-7">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">먼저 등록한 memory 범위 하나와 NIC의 DMA를 본다</p>
        <h2 className="text-3xl font-bold tracking-tight">RDMA는 CPU를 없애지 않고 control과 반복 data movement를 나눈다</h2>
      </header>
      <ShortExplainer spec={RDMA_OVERVIEW_SHORT} />
      <p className="text-lg leading-8 text-foreground/90">
        CPU가 memory 범위와 권한, queue와 completion을 준비해 두면 NIC는 그 계약 안에서 payload를 DMA한다. 이 작은
        경계에서 출발해 key의 lifetime, RoCE GID, GPU direct path를 차례로 붙여 보자.
      </p>
      <ContentBoundary article="rdma-roce" />
    </section>
  );
}
