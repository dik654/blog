import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { GPU_SCORE_WEIGHT_SHORT } from "./viz/weights.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: bin-packing-scoring. 설정 필드와 점수식은 쿠버네티스 Resource Bin Packing 문서, 두 노드의 사용량과 가중치는 설명용 가정이다. */
export default function Packing() {
  return (
    <section id="bin-packing-scoring" data-teach-level="A" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 많이 찬 노드를 선호하게 점수를 바꿉니다</h2>
      <div className={PROSE}>
        <p className="leading-7">
          해법은 스케줄러의 점수 방향을 뒤집는 것입니다. 쿠버네티스 문서는 이를 꽉 채워 넣기(bin packing)라 부르고, NodeResourcesFit 플러그인의 점수 전략 둘을 줍니다. MostAllocated는 이미 많이 쓰는 노드에, RequestedToCapacityRatio는 설정한 곡선대로 점수를 줍니다.
        </p>
        <p className="leading-7">
          MostAllocated는 설정이 짧습니다. scoringStrategy 아래에 type을 MostAllocated로 두고 점수에 반영할 자원과 가중치(weight)를 적습니다. 문서에 따르면 노드 점수는 이 자원들의 사용률을 가중 평균한 값이고, 점수가 가장 높은 노드가 뽑힙니다. 목적은 가장 한가한 노드를 비워 줄이기 쉽게 하는 것입니다.
        </p>
        <p className="leading-7">
          RequestedToCapacityRatio는 사용률마다 점수를 정하는 shape를 직접 씁니다. 문서의 예는 사용률 0일 때 0점, 100일 때 10점인 직선이고, 이것이 꽉 채워 넣기입니다. 점수를 뒤집어 0일 때 10점, 100일 때 0점으로 쓰면 가장 덜 쓴 노드를 선호하는 모양이 됩니다.
        </p>
        <p className="leading-7">
          가중치가 필요한 이유가 있습니다. 문서는 resources 목록의 기본값이 cpu와 memory이고, 확장 자원만 적으면 CPU와 메모리는 이 플러그인의 점수에 들어가지 않는다고 설명합니다. GPU 이름을 목록에 넣고 weight를 키워야 GPU 사용률이 점수를 좌우합니다. 같은 shape가 목록의 모든 자원에 적용된다는 점도 같이 적혀 있습니다.
        </p>
        <ShortExplainer spec={GPU_SCORE_WEIGHT_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 가중치가 노드 선택을 뒤집는 경우"
          question="GPU 2장, CPU 8코어를 요청하는 파드를 두 노드 중 어디에 둘까요?"
          scope="문서의 점수식(요청과 사용분을 더해 용량으로 나눈 사용률, 0~100을 0~10점으로 나누는 직선 shape, 가중 평균)을 따른 손계산입니다. 두 노드의 사용량은 설명용 가정이고 점수는 반올림하지 않고 소수로 두었습니다."
          steps={[
            { label: "노드 A", expression: "GPU 사용 4/8, CPU 사용 8/64", result: "GPU는 절반, CPU는 한가함", reason: "GPU를 이미 많이 쓰는 노드입니다." },
            { label: "노드 B", expression: "GPU 사용 0/8, CPU 사용 40/64", result: "GPU는 비어 있고 CPU는 붐빔", reason: "다른 파드가 CPU를 많이 쓰는 노드입니다." },
            { label: "A의 사용률", expression: "GPU (4+2)/8, CPU (8+8)/64", result: "75%, 25%", reason: "요청을 더한 사용률로 점수를 매깁니다." },
            { label: "B의 사용률", expression: "GPU (0+2)/8, CPU (40+8)/64", result: "25%, 75%", reason: "A와 정반대의 모양입니다." },
            { label: "자원별 점수", expression: "사용률 ÷ 10, 소수로 둠", result: "A: 7.5와 2.5, B: 2.5와 7.5", reason: "직선 shape라서 사용률이 높을수록 점수가 높습니다." },
            { label: "가중치 같을 때", expression: "A (7.5+2.5)/2, B (2.5+7.5)/2", result: "둘 다 5.0", reason: "GPU와 CPU의 영향이 같아 동점이 됩니다." },
            { label: "GPU 가중치 3일 때", expression: "A (7.5×3 + 2.5×1)/4, B (2.5×3 + 7.5×1)/4", result: "A 6.25, B 3.75", reason: "GPU를 3배 중시하면 GPU가 찬 노드 A가 이깁니다." },
          ]}
          conclusion="CPU 쪽 사정이 GPU 배치를 흔드는 것을 막으려면 GPU 가중치를 크게 둡니다. 가중치가 같으면 이 예에서는 동점입니다."
          caveats={["문서의 예는 점수를 정수로 내림해 보여 주지만 반올림 규칙은 명시하지 않아, 여기서는 소수 그대로 비교했습니다.", "문서의 예시는 확장 자원 이름 intel.com/foo를 쓰며 GPU 예시는 없습니다. GPU에 같은 방식이 적용된다는 것은 이 글의 적용입니다."]}
        />
        <h3 className="mt-8 text-xl font-semibold">꽉 채우면 무엇을 잃나</h3>
        <p className="leading-7">
          첫 장의 그림에서 모으면 노드 두 대가 8장씩 찹니다. 이제 8장짜리 파드가 들어갈 빈 노드가 둘 남지만, 찬 노드 하나가 죽으면 그 안의 파드 4개를 한꺼번에 잃습니다. 퍼뜨렸을 때는 2개였습니다.
        </p>
        <p className="leading-7">
          그래서 이 선택은 요청의 크기 분포에 달려 있습니다. 파드 대부분이 1~2장이고 가끔 8장이 오는 클러스터에서는 모으는 편이 낫고, 모든 파드가 작고 가용성이 중요하면 퍼뜨리는 편이 낫습니다. 노드 하나의 고장을 어떻게 받는지는 <a href="/cs/gpu/gpu-node-failure-triage-and-ettr">GPU 노드 고장 분류와 ETTR</a>에서 봅니다.
        </p>
      </div>
    </section>
  );
}
