import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ContextViz from "./viz/ContextViz";
import CapacityBudgetViz from "./viz/CapacityBudgetViz";

const axes = [
  [
    "용량",
    "최대 작업 데이터와 운영체제, 캐시, 동시 작업, 성장 여유",
    "GB · GiB",
  ],
  ["대역폭", "실제 전송률 × 채널당 전송 폭 × 활성 채널 수", "GB/s"],
  ["지연", "대기 시간과 행 접근, 전송, NUMA 이동 시간의 합", "ns"],
  [
    "신뢰성",
    "고친 오류와 고치지 못한 오류의 감지, 격리와 복구",
    "건수와 증가율",
  ],
] as const;

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        CPU가 보낸 메모리 요청은 어디를 거쳐 돌아올까?
      </h2>
      <ContextViz />
      <p className="mb-10 border-l-2 border-primary pl-4 text-lg font-semibold leading-8 text-foreground">
        서버의 메모리는 작업할 데이터를 모두 담고 채널을 고르게 써서 제때 공급할 수 있어야 한다. 오류가 난 위치를 찾아 문제가 있는 부분을 분리할 수 있는지도 살핀다.
      </p>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          프로그램이 자주 쓰는 데이터를 CPU 캐시에서 찾을 수 없다고 하자. 요청은 메모리 제어기와 채널을 거쳐 메모리 모듈(DIMM)로 간다. 모듈 안에서 함께 동작하는 칩의 묶음인 랭크와 그 안의 저장 구역인 DRAM 뱅크를 거쳐 데이터를 읽는다. 이 경로를 따라가면 용량과 대역폭, 지연 시간과 오류 보호를 따로 살펴야 하는 이유가 보인다.
        </p>
        <p>
          필요한 용량을 채운 뒤 모든 채널을 활용할 수 있도록 모듈을 꽂았는지, 실제 전송률은 몇 MT/s인지 확인한다. CPU가 가까운 메모리를 쓰도록 배치했는지와 오류에 대응하는 절차도 같은 시험에서 확인한다. 슬롯 수와 오류 정정 기능(ECC) 표시만으로는 네 조건을 판단하기 어렵다.
        </p>
      </div>
      <p className="my-6 leading-8">여기서는 CPU에 연결한 DIMM과 메모리 채널을 다룬다. GPU 옆에 쌓은 메모리는 <Link to="/cs/gpu/hbm-stack-and-memory-requests#picture">HBM의 층과 넓은 연결</Link>에서 살펴본다. 두 경우 모두 용량과 대역폭, 응답 지연을 나눠 보지만 DIMM의 채널 폭을 HBM 계산에 그대로 쓸 수는 없다.</p>
      <ContentBoundary article="hw-memory" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="memory-workload-capacity-path" className="scroll-mt-24">
          <h3>작업을 실행하며 확인할 네 가지 값</h3>
          <div className="not-prose my-6 overflow-hidden rounded-lg border border-border/70">
            <div className="hidden grid-cols-[0.7fr_1.6fr_0.7fr] gap-3 border-b bg-muted/30 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
              <span>항목</span>
              <span>확인할 값</span>
              <span>단위</span>
            </div>
            <div className="divide-y divide-border/70">
              {axes.map(([axis, boundary, unit]) => (
                <article
                  key={axis}
                  className="grid min-w-0 gap-2 px-4 py-4 text-sm md:grid-cols-[0.7fr_1.6fr_0.7fr] md:gap-3"
                >
                  <strong>{axis}</strong>
                  <p className="break-words">{boundary}</p>
                  <p className="font-mono text-muted-foreground">{unit}</p>
                </article>
              ))}
            </div>
          </div>
          <p>
            자주 쓰는 데이터가 실제 메모리 용량을 넘으면 운영체제가 메모리 페이지를 회수하고 저장 장치를 읽거나 쓰기 시작한다. 이때는 메모리 속도만 조절해서 해결하기 어렵다. 용량이 충분해도 한 채널만 채우거나 다른 NUMA 노드의 메모리를 읽는다면 코어가 데이터를 기다릴 수 있다.</p>
        <p>프로세스가 실제 메모리에 올려 둔 양의 최댓값(최대 RSS)과 페이지 폴트 수를 작업 단계별로 기록한다. 같은 노드와 다른 노드에서 읽는 대역폭, 접근 지연의 중앙값(p50)과 99백분위수(p99)도 함께 잰다.
          </p>
          <CapacityBudgetViz />
          <p>
            최대 RSS 180 GiB, 운영체제와 캐시 24 GiB, 다른 동시 작업의 몫 32 GiB를 더하면 236 GiB다. 성장 여유 20%를 더하면 283.2 GiB가 필요하다. 256 GiB로 프로그램 하나는 실행할 수 있어도 작업이 겹치면 메모리가 부족해질 수 있다. 제조사가 지원하는 다음 용량으로 올리거나 동시에 실행할 작업 수를 제한한다.
          </p>
        </div>
        <div id="paper-amd-memory-population" className="scroll-mt-24">
          <CitationBlock
            source="AMD EPYC 9005 Memory Population Recommendations"
            citeKey={1}
            type="paper"
            href="https://www.amd.com/content/dam/amd/en/documents/epyc-technical-docs/user-guides/58463_amd-epyc-9005-ug-memory-population-recommendations.pdf"
          >
            2026-11-02에 확인한 이 세대의 안내서는 메모리 제어기(UMC) 12개와 채널 구성, 채널당 모듈을 하나(1DPC) 또는 둘(2DPC) 꽂을 때의 균형 배치를 설명한다. 9005를 최신 세대라고 가정하지 않는다. CPU나 보드가 달라지면 해당 장비 설명서와 펌웨어 버전을 함께 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
