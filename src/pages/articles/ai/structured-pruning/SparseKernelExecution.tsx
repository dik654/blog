import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KERNEL_FLOW } from "./viz/section-flows.shorts";

export default function SparseKernelExecution() {
  return (
    <section id="sparse-kernel-execution" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">
        구조적 sparsity는 kernel이 알아볼 때 빨라진다
      </h2>
      <div className="not-prose my-8"><ShortExplainer spec={KERNEL_FLOW} /></div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          저장은 줄었는데 latency는 그대로일 때가 있다. shape를 줄이거나 N:M pattern을 맞췄어도 그 결과를 계산에서 실제로 건너뛸 kernel이 없는 경우다. NVIDIA Ampere Sparse Tensor Core는 정확히 2:4 pattern만 알아보고 2배 math throughput을 내며, pattern이 다르거나 GPU가 다르면 같은 mask라도 이 2배는 나오지 않는다.
        </p>
        <p>
          아무 자리의 weight나 지우는 unstructured sparsity는 대개 이 조건을 채우지 못한다. 90%를 지워 sparse해져도 남은 값의 위치가 불규칙하면 표준 dense GEMM kernel은 0을 건너뛰지 않고 원래 크기 그대로 곱하기 때문에, value·index로 저장 공간은 줄어도 wall-clock speedup은 거의 없는 경우가 많다.
        </p>
        <p>
          거꾸로 channel을 지우면 dense kernel이 받는 행렬의 shape가 작아져 곱과 합의 양이 준다. 그래도 wall-clock latency가 같은 비율로 줄지는 않는데, 너무 작은 shape, 정렬 조건, memory traffic, launch 비용 때문에 GPU 활용률이 낮아질 수 있어서다. N:M 같은 semi-structured pattern은 둘의 중간에 있어, shape를 그대로 두는 대신 kernel이 local pattern을 알아봐야 계산을 건너뛸 수 있다.
        </p>
      </div>
      <TermBreakdown
        title="Sparsity pattern과 kernel 조건"
        description="Density가 같아도 pattern과 kernel 지원 여부에 따라 실제 속도가 갈린다."
        items={[
          {
            term: "Unstructured (random) sparsity",
            description: "임의 위치의 개별 weight를 지운다.",
            example: "90% sparse여도 위치가 불규칙하면 표준 dense GEMM은 skip하지 못한다.",
            boundary: "저장은 value+index로 줄어도 연산량과 latency는 그대로인 경우가 많다.",
          },
          {
            term: "Structured (shape) sparsity",
            description: "연결된 dimension을 통째로 지워 tensor shape부터 줄인다.",
            example: "위의 shape propagation처럼 input·output을 각각 .75 남기면 arithmetic이 .5625로 준다.",
            boundary: "계산량은 줄지만, latency 이득은 정렬·occupancy·launch 비용까지 넣어 재야 한다.",
          },
          {
            term: "Semi-structured (N:M) sparsity",
            description: "Shape는 그대로 두고 local group pattern만 제한한다.",
            example: "Ampere Sparse Tensor Core는 2:4 pattern에서 2배 math throughput을 낸다.",
            boundary: "GPU와 kernel이 2:4를 지원하고, 실제로 그 tactic을 골라야 이 배수가 나온다.",
          },
        ]}
      />
      <div id="paper-ampere-sparse-tensor-core" className="not-prose mt-6 scroll-mt-24">
        <CitationBlock
          source="Accelerating Sparse Deep Neural Networks"
          citeKey={4}
          href="https://arxiv.org/abs/2104.08378"
        >
          <strong>문제:</strong> Sparse weight가 실제 GPU 연산 감소로 이어지려면 무엇이 필요한지. <strong>기여:</strong> NVIDIA Ampere
          Tensor Core가 2:4 structured sparsity pattern을 인식해 dense
          대비 2배 math throughput을 내는 workflow와 정확도 유지 방법을
          제시. <strong>전제:</strong> 논문의 Ampere 세대 GPU·2:4 pattern
          조건. <strong>근거 범위:</strong> 해당 세대 Tensor Core의 sparse
          matmul 실험. <strong>과장 금지:</strong> 임의 pattern의 unstructured sparsity에도 같은 2배가 붙는다는 뜻은 아니다.
        </CitationBlock>
      </div>
    </section>
  );
}
