import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import OverflowSplitViz from "./viz/OverflowSplitViz";

export default function MultiGpuVramStrategies() {
  return (
    <section id="multi-gpu-vram-strategies" className="scroll-mt-20 space-y-7">
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h2>바닥이 한 장을 넘으면: 나누기, 내리기, 큰 메모리</h2>
      </div>
      <OverflowSplitViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          known floor가 device 하나의 usable capacity를 넘으면 길이 셋으로 갈린다. weight를 두 GPU에 나눠 담는 2-way 구성, 일부를 CPU host memory로 내리는 offloading, 그리고 GPU와 host가 처음부터 큰 주소 공간을 함께 쓰는 unified/large memory다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="two-way-gpu-configuration" className="scroll-mt-20">
          2-way 구성: 지분은 줄고 통신이 는다
        </h3>
        <p className="leading-8">
          BF16 51.75GiB는 48GiB 카드 한 장에 안 들어가지만, tensor parallel degree 2로 나누면 장당 weight 지분이 약 25.9GiB가 되어 여유가 생긴다. 나누는 방법 자체는{" "}
          <Link to="/cs/ai/tensor-and-pipeline-parallel-inference#tensor-parallel">tensor parallel linear sharding 글</Link>에서 다룬다.
        </p>
        <p className="leading-8">
          지분이 여유롭다고 통신까지 사라지지는 않는다. layer마다 attention 뒤와 MLP 뒤에 all-reduce가 두 번 더 붙고, 이 비용은 TP degree를 올려도 layer 수만큼 남는 고정 비율이다.
        </p>

        <h3 id="cpu-gpu-offloading" className="scroll-mt-20">
          CPU/GPU offloading: weight 일부를 host에
        </h3>
        <p className="leading-8">
          offloading은 일부 layer의 weight를 host RAM에 두었다가 필요할 때만 PCIe로 옮기는 방법이다. 48GiB 카드에서 44GiB만 안전하게 쓴다면 51.75GiB 가운데 약 15%인 7.75GiB 정도를 host로 내려야 나머지가 들어간다.
        </p>
        <p className="leading-8">
          대신 host에 내린 layer는 decode 때마다 그 byte를 PCIe로 다시 옮겨야 해서, 대역폭이 모자라면 offload한 비율만큼 step 시간이 늘 수 있다.
        </p>

        <h3 id="unified-large-memory" className="scroll-mt-20">
          Unified/large memory: 상주 문제를 건너뛰기
        </h3>
        <p className="leading-8">
          GPU와 host가 처음부터 하나의 큰 주소 공간을 함께 쓰는 아키텍처를 unified/large memory라고 한다. 수백 GiB급 usable capacity가 있으면 이 글의 BF16 known floor 전체를 나누지 않고 담을 수 있다.
        </p>
        <p className="leading-8">
          문제는 이런 아키텍처가 discrete GPU HBM보다 대역폭이 낮은 경우가 많다는 점이다. capacity 문제를 없앤 대신 bandwidth 여유를 다시 확인해야 한다.
        </p>
      </div>

      <TermBreakdown
        title="known floor를 넘었을 때의 세 대응을 비교한다"
        items={[
          {
            term: "2-way GPU 구성",
            description: "weight를 두 GPU에 나눠 담는 tensor parallel 배분",
            example: "BF16 51.75GiB가 장당 약 25.9GiB로 줄어든다.",
            boundary: "layer마다 all-reduce 두 번의 통신 비용이 degree와 상관없이 남는다.",
          },
          {
            term: "CPU/GPU offloading",
            description: "일부 weight를 host RAM에 두고 필요할 때 PCIe로 옮긴다.",
            example: "48GiB 카드라면 약 7.75GiB(15%)만 내려도 나머지가 들어간다.",
            boundary: "offload한 만큼 decode마다 PCIe 전송이 붙어 step 시간이 늘 수 있다.",
          },
          {
            term: "Unified/large memory",
            description: "GPU와 host가 하나의 큰 주소 공간을 함께 쓰는 아키텍처",
            example: "수백 GiB급 capacity면 BF16 known floor 전체가 나누지 않고 들어간다.",
            boundary: "discrete GPU보다 대역폭이 낮은 경우가 흔해 따로 확인해야 한다.",
          },
        ]}
      />
    </section>
  );
}
