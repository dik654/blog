import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { SPREAD_VS_PACK_SHORT } from "./viz/spread.shorts";
import { FRAG_OVERVIEW_SHORT } from "./viz/overview.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview, why-fragments. 노드 4대·노드당 8 GPU·2 GPU짜리 파드 8개는 모두 설명용 가정이다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 빈 GPU가 16장인데 8장짜리 파드가 Pending이다</h2>
        <ShortExplainer spec={FRAG_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 노드 4대(노드당 8장)에 2장짜리 파드 8개를 올렸다고 해 보자(설명용 가정). 쓰는 GPU는 16장이고 남은 GPU도 16장이다. 그런데 8장을 한 번에 달라는 파드가 들어오자 스케줄러는 자리가 없다며 Pending으로 둔다. 합계는 충분한데 왜 안 들어갈까?
          </p>
          <p className="leading-7">
            이런 상황을 조각남(fragmentation)이라 부른다. 조각이 생기는 이유, 쿠버네티스 스케줄러가 많이 찬 노드를 선호하도록 바꾸는 설정, 줄일 때 다시 조각나지 않게 하는 순서를 손으로 따라가 본다. 근거는 쿠버네티스 공식 문서의 두 쪽이다.
          </p>
          <p className="leading-7">
            스케줄러가 노드를 거르고(Filter) 점수를 매겨(Score) 고르는 순서는 <Link to="/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready">Pod에서 노드까지</Link>에서, GPU 작업을 어느 스케줄러에 맡길지는 <Link to="/cs/gpu/kubernetes-vs-slurm-gpu-scheduling">Kubernetes와 Slurm</Link>에서 다룬다.
          </p>
        </div>
        <ContentBoundary article="gpu-fragmentation-bin-packing-and-scale-in" />
      </section>

      <section id="why-fragments" data-teach-level="A" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 합계가 아니라 노드마다 따로 들어맞아야 한다</h2>
        <ShortExplainer spec={SPREAD_VS_PACK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            파드 하나는 노드 하나 안에서만 돈다. 그래서 요청이 들어맞는지는 클러스터의 빈 GPU 합계가 아니라 노드 하나의 빈 GPU로 판단한다. 노드 4대가 각각 4장씩 비어 있으면 합계는 16장이어도 한 노드가 줄 수 있는 최대는 4장이다.
          </p>
          <p className="leading-7">
            조각을 만드는 주범은 스케줄러의 기본 점수 방식이다. 쿠버네티스 문서에 따르면 NodeResourcesFit의 점수 전략은 기본이 LeastAllocated이고, 자원을 덜 쓴 노드에 높은 점수를 주므로 새 파드는 늘 가장 한가한 노드로 간다.
          </p>
          <p className="leading-7">
            CPU와 메모리만 다룰 때는 이것이 좋은 기본값이다. 한 노드에 몰려서 죽는 일이 줄고 부하가 고르게 퍼진다. 그러나 GPU처럼 여러 장을 한 번에 붙여 받는 자원에서는 고르게 퍼진다는 말이 곧 모든 노드에 작은 구멍이 난다는 뜻이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 합계는 16장, 들어갈 노드는 0대"
          question="노드 4대에 2 GPU 파드 8개가 한가한 노드 순으로 퍼지면 8 GPU 파드는 들어갈까?"
          scope="노드 4대, 노드당 GPU 8장, 모든 점수가 같을 때 번갈아 배치된다는 가정이다. 실제 배치 순서와 동점 처리는 클러스터마다 다르다."
          steps={[
            { label: "전체 GPU", expression: "4대 × 8장", result: "32장", reason: "노드당 8장으로 센다." },
            { label: "쓰는 GPU", expression: "2 GPU × 8개", result: "16장", reason: "파드 8개가 각각 2장을 쓴다." },
            { label: "남은 GPU 합계", expression: "32 − 16", result: "16장", reason: "합계만 보면 8장짜리 요청을 두 번 받을 수 있어 보인다." },
            { label: "노드마다 쓰는 GPU", expression: "8개 ÷ 4대 × 2장", result: "4장씩", reason: "한가한 노드를 고르면 파드가 번갈아 퍼져 노드마다 2개씩 놓인다." },
            { label: "노드마다 남은 GPU", expression: "8 − 4", result: "4장씩", reason: "남은 16장이 4장 조각 네 개로 나뉘었다." },
            { label: "8 GPU 요청", expression: "최대 4장 < 8장", result: "들어갈 노드 0대", reason: "노드 하나가 8장을 비워 두고 있어야 파드가 시작한다." },
          ]}
          conclusion="합계는 충분하지만 가장 빈 노드도 4장뿐이라 8 GPU 파드는 Pending으로 남는다."
          caveats={["GPU 개수는 정수로만 나뉘고 파드가 여러 노드의 GPU를 합칠 수 없다는 가정이다.", "여러 파드가 함께 시작해야 하는 작업은 이 글이 다루지 않으며 Kubernetes와 Slurm 글에 있다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            위 그림의 마지막 장면에서는 장단이 한꺼번에 보인다. 퍼뜨리면 한 노드가 죽을 때 잃는 파드가 적고, 모으면 큰 요청이 들어갈 빈 노드가 남는다. 둘은 같은 선택의 양면이어서 어느 쪽이 맞는지는 클러스터에 어떤 요청이 오느냐가 정한다.
          </p>
        </div>
      </section>
    </>
  );
}
