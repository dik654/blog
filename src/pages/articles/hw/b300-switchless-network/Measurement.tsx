import { B300_SWITCHLESS_MEASUREMENT as M, B300_SWITCHLESS_SOURCE_LINKS } from "@/content/b300-switchless-network";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import MeasurementViz from "./viz/MeasurementViz";

export default function Measurement() {
  return (
    <section id="measurement" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        측정값은 16×400Gb/s 상한과 나란히 놓고 읽는다
      </h2>
        <div className="not-prose my-6">
          <MeasurementViz />
        </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          이 절은 결과를 보여 주는 대신, 자기 환경에서 잰 값을 어떻게 해석할지
          정한다. 두 노드 사이에 물리 케이블 여덟 개를 모두 몰아 넣으면 split된
          논리 링크 16개가 한꺼번에 쓰이는데, pair당 물리 케이블 하나만 쓰는 8노드 full
          mesh는 이 경우와 다른 fixture다.
        </p>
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
              먼저 16개 logical link의 nominal line rate를 bit에서 byte로 바꾼다.
              그다음 자기 환경에서 얻은 all-reduce busbw를 이 숫자로 나눈 비율을
              보되, busbw가 실제 wire payload counter는 아니라는 경계를 지킨다.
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
          { expression: String.raw`\frac{B_{\mathrm{bus}}}{R_{\mathrm{line}}}`, annotation: ["all-reduce busbw를 이 상한으로 나눔", "예: 설명용 가정 B_bus=700이면 0.875", "wire payload 비율은 아니다"] },
        ]}
          terms={[
            { symbol: "R_{\\mathrm{line}}", name: "nominal aggregate line rate", description: "한 방향의 400Gb/s logical link 16개를 decimal GB/s로 더한 값이다." },
            { symbol: "B_{\\mathrm{bus}}", name: "measured nccl-tests busbw", description: "자기 환경에서 all_reduce_perf를 돌려 얻는 bus bandwidth이며, 이 글은 값을 제시하지 않는다." },
            { symbol: "\\rho_{\\mathrm{bus}}", name: "sanity-check ratio", description: "측정한 busbw를 nominal aggregate line rate와 견준 차원 없는 비율이다." },
          ]}
          assumptions={[
            "두 node 사이의 logical 400G link 16개가 모두 active이고 같은 test에 쓰인다.",
            "GB/s는 decimal 단위이며 같은 방향의 aggregate와 비교한다.",
            "NCCL build·rank placement·message range·iteration·algorithm/protocol·GDR 상태를 기록에 고정한다.",
          ]}
          interpretation="비율은 구성이 상한에 얼마나 가까운지 가늠하는 검산값이다. NIC wire에서 application payload가 그 비율로 흘렀다는 뜻은 아니므로 port counter와 operation time을 함께 봐야 한다."
        />
        <p className="leading-7">
          nominal 16×400Gb/s는 6,400Gb/s, 곧 800GB/s다. 결과 칸은 비워 두었으니
          자기 환경에서 `all_reduce_perf`를 돌려 얻은 bus bandwidth를 이 상한으로
          나눠 비율을 적으면 된다. <strong>{M.warning}</strong> message size,
          iteration, NCCL build, GPU Direct RDMA, duplex 방향을 함께 남겨야
          결과를 재현할 수 있다.
        </p>
        <p className="leading-7">
          8노드 full mesh는 pair마다 800G 물리 케이블 하나, 곧 400G 논리
          링크 두 개만 가진다. 따라서 2노드 fixture의 숫자로 pair bandwidth나 전체
          all-reduce를 외삽하지 않는다. All-gather, all-to-all,
          reduce-scatter도 traffic pattern이 달라 각각 따로 잰다.
        </p>
        <div id="paper-switchless-measurement" className="scroll-mt-24">
          <CitationBlock source={B300_SWITCHLESS_SOURCE_LINKS.ncclTests.label} citeKey={6} href={B300_SWITCHLESS_SOURCE_LINKS.ncclTests.href}>
            nccl-tests는 algbw=S/t와 collective별 busbw 보정식을 정의한다. 이
            문서는 busbw의 계산 기준을 줄 뿐, offload·계층형 algorithm의
            실제 wire traffic과 같다고 보장하지 않는다. 일반 이론은{" "}
            <a href="/cs/gpu/gpu-collective-network#nccl-bandwidth-boundary">GPU collective network 정본 글</a>에서
            자세히 설명한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
