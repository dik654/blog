import ShortExplainer from "@/components/viz/ShortExplainer";
import { PQ_GEMM_SHORT } from "./viz/pqgemm.shorts";
import { GLM_B300_SOURCE_LINKS } from "@/content/moe-decode-kernel-roofline";
import TmemSource from "./TmemSource";
import SplitKViz from "./viz/SplitKViz";
import TmemOverlapViz from "./viz/TmemOverlapViz";

export default function Kernel() {
  return (
    <section id="kernel" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Split-K·TMEM·PQ-GEMM은 서로 다른 직렬 구간을 줄인다
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="mt-0 mb-3 text-xl font-semibold">
          1. 작은 GEMM의 병렬성
        </h3>
        <div className="not-prose my-6">
          <SplitKViz />
        </div>
        <p className="leading-7">
          batch-1 gate/up projection처럼 output tile 수가 적으면 CTA가 적어 많은
          SM이 memory request를 내지 못한다. 이때 Split-K는 reduction 비용을
          추가하는 대신 K축을 여러 CTA로 나눠 occupancy와 memory-level
          parallelism을 늘린다. 항상 유리한 기법이 아니라 shape별로 split 수와
          reduction overhead를 튜닝해야 한다.
        </p>

        <h3 className="mt-8 mb-3 text-xl font-semibold">
          2. tcgen05와 TMEM pipeline
        </h3>
        <div className="not-prose my-6">
          <TmemOverlapViz />
        </div>
        <p className="leading-7">
          Blackwell의 tcgen05 MMA는 한 thread가 instruction을 issue하고 accumulator를 TMEM에 둔다. TMEM은 TMA와 다른 on-chip
          tensor memory다. accumulator를 register file 밖에 두면 register pressure를 줄이고 load·MMA·epilogue를 겹칠 여지가
          생기지만 barrier와 stage 설계가 자동으로 해결되는 것은 아니다.
        </p>
        <TmemSource />

        <h3 className="mt-8 mb-3 text-xl font-semibold">3. PQ-GEMM fusion</h3>
        <p className="leading-7">
          PQ-GEMM은 activation quantization과 GEMM을 같은 pipeline에 넣는
          구성을 가리키는 이 글의 약칭이다. 중간 activation의 HBM write/read와
          kernel launch를 줄이려는 시도다.
        </p>
        <div className="not-prose my-6">
          <ShortExplainer spec={PQ_GEMM_SHORT} />
        </div>
        <p className="leading-7">
          다만 fusion이 곧 빠르다는 뜻은 아니다. live activation quantization이
          weight load와 직렬로 묶이면 오히려 느려질 수 있어서, 1절의 Split-K처럼
          shape에 맞춘 병렬화를 함께 설계해야 한다. 이득 여부는 같은 shape에서
          융합 전후를 직접 재서 판단한다.
        </p>
        <p className="leading-7">
          DeepGEMM 같은 범용 library가 “구현할 수 없다”는 뜻은 아니다. 빠르게
          변하는 범용 kernel set과 특정 model·shape·SM에 고정한 bespoke kernel의
          최적화 범위가 다르다는 뜻으로 제한해서 읽어야 한다.
        </p>
        <div className="not-prose mt-5 flex flex-wrap gap-2 text-xs">
          {(["tcgen05", "ptx"] as const).map((key) => (
            <a
              key={key}
              href={GLM_B300_SOURCE_LINKS[key].href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border px-3 py-1.5 hover:border-primary/40"
            >
              {GLM_B300_SOURCE_LINKS[key].label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
