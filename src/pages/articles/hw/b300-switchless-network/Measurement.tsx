import { B300_SWITCHLESS_MEASUREMENT as M, B300_SWITCHLESS_SOURCE_LINKS } from "@/content/b300-switchless-network";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import MeasurementViz from "./viz/MeasurementViz";

export default function Measurement() {
  return (
    <section id="measurement" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        측정값은 16×400Gb/s 상한과 나란히 놓고 읽습니다
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          이 절은 결과를 보여 주는 대신 자기 환경의 측정값을 어떻게 해석할지
          정합니다. 두 노드 사이에 물리 케이블 여덟 개를 모두 몰아 넣으면 split된
          논리 링크 16개가 한 번에 쓰이고, pair당 물리 케이블 하나만 쓰는 8노드 full
          mesh는 그 경우와 다른 fixture입니다.
        </p>
        <div className="not-prose my-6">
          <MeasurementViz />
        </div>
        <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">nodes</p>
            <strong className="mt-1 block">{M.nodes}</strong>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">logical links</p>
            <strong className="mt-1 block">
              {M.logicalLinks} × {M.lineRateGbpsPerLink}G
            </strong>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">nominal aggregate</p>
            <strong className="mt-1 block">
              {M.aggregateLineRateGbPerSec} GB/s
            </strong>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
            <p className="text-xs text-muted-foreground">nccl-tests busbw</p>
            <strong className="mt-1 block">자기 환경에서 측정</strong>
          </div>
        </div>
        <ExplainedFormula
          question="측정한 busbw를 16×400Gb/s 상한과 비교할 때 무엇을 계산하는가?"
          idea={
            <p>
              먼저 16개 logical link의 nominal line rate를 bit에서 byte로 바꿉니다.
              그다음 자기 환경에서 얻은 all-reduce busbw를 이 숫자로 나눈 비율을
              보되, busbw가 실제 wire payload counter는 아니라는 경계를 유지합니다.
            </p>
          }
          formula={String.raw`\begin{aligned}
            R_{\mathrm{line}} &= \frac{16\times400\ \mathrm{Gb/s}}{8}
              =800\ \mathrm{GB/s} \\
            \rho_{\mathrm{bus}} &= \frac{B_{\mathrm{bus}}}{R_{\mathrm{line}}}
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned} R_{\mathrm{line}} &= \frac{\underbrace{16\times400\ \mathrm{Gb/s}}_{\text{16 link nominal 합}}}{\underbrace{8}_{\text{bit를 byte로}}} =800\ \mathrm{GB/s} \\ \rho_{\mathrm{bus}} &= \frac{\underbrace{B_{\mathrm{bus}}}_{\text{직접 잰 busbw}}}{\underbrace{R_{\mathrm{line}}}_{\text{line rate 기준}}} \end{aligned}`}
          operations={[
          { expression: String.raw`\frac{16\times400\ \mathrm{Gb/s}}{8}`, annotation: ["16개 logical link nominal rate 합을", "8로 나눠 byte 단위로 바꾼 상한", "6400 Gb/s → 800 GB/s"] },
          { expression: String.raw`\frac{B_{\mathrm{bus}}}{R_{\mathrm{line}}}`, annotation: ["all-reduce busbw를 이 상한으로 나눔", "예: 설명용 가정 B_bus=700이면 0.875", "wire payload 비율은 아닙니다"] },
        ]}
          terms={[
            { symbol: "R_{\\mathrm{line}}", name: "nominal aggregate line rate", description: "한 방향의 16개 400Gb/s logical link를 decimal GB/s로 더한 값입니다." },
            { symbol: "B_{\\mathrm{bus}}", name: "measured nccl-tests busbw", description: "자기 환경에서 all_reduce_perf를 돌려 얻는 bus bandwidth이며 이 글은 값을 제시하지 않습니다." },
            { symbol: "\\rho_{\\mathrm{bus}}", name: "sanity-check ratio", description: "측정한 busbw를 nominal aggregate line rate와 비교한 차원 없는 비율입니다." },
          ]}
          assumptions={[
            "두 node 사이 16개 logical 400G link가 모두 active이고 같은 test에 사용됩니다.",
            "GB/s는 decimal 단위이며 동일 방향의 aggregate와 비교합니다.",
            "NCCL build·rank placement·message range·iteration·algorithm/protocol·GDR 상태를 기록에 고정합니다.",
          ]}
          interpretation="비율은 구성이 상한에 얼마나 가까운지 가늠하는 검산값입니다. NIC wire에서 application payload가 그 비율로 흘렀다는 뜻은 아니므로 port counter와 operation time을 함께 봐야 합니다."
        />
        <p className="leading-7">
          nominal 16×400Gb/s는 6,400Gb/s, 즉 800GB/s입니다. 결과 칸은 비워 두며,
          자기 환경에서 `all_reduce_perf`를 돌려 얻은 bus bandwidth를 이 상한으로
          나눠 비율을 적습니다. <strong>{M.warning}</strong> message size,
          iteration, NCCL build, GPU Direct RDMA, duplex 방향을 함께 보존해야
          재현 가능한 결과가 됩니다.
        </p>
        <p className="leading-7">
          8노드 full mesh는 pair마다 800G 물리 케이블 하나, 즉 두 400G 논리
          링크만 가집니다. 따라서 2노드 fixture의 숫자에서 pair bandwidth나 전체
          all-reduce를 외삽하지 않습니다. All-gather, all-to-all,
          reduce-scatter도 traffic pattern이 달라 각각 측정합니다.
        </p>
        <div id="paper-switchless-measurement" className="scroll-mt-24">
          <CitationBlock source={B300_SWITCHLESS_SOURCE_LINKS.ncclTests.label} citeKey={6} href={B300_SWITCHLESS_SOURCE_LINKS.ncclTests.href}>
            nccl-tests는 algbw=S/t와 collective별 busbw 보정식을 정의한다. 이
            문서는 busbw의 계산 기준을 제공하지만 offload·계층형 algorithm의
            실제 wire traffic과 동일하다고 보장하지 않는다. 일반 이론은{" "}
            <a href="/cs/gpu/gpu-collective-network#nccl-bandwidth-boundary">GPU collective network 정본 글</a>에서
            자세히 설명한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
