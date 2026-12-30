import { B300_SWITCHLESS_MEASUREMENT as M, B300_SWITCHLESS_SOURCE_LINKS } from "@/content/b300-switchless-network";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import MeasurementViz from "./viz/MeasurementViz";

export default function Measurement() {
  return (
    <section id="measurement" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        2노드에서 측정한 busbw를 16×400Gb/s의 합산 속도와 비교한다
      </h2>
        <div className="not-prose my-6">
          <MeasurementViz />
        </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          두 노드 사이에 물리 케이블 여덟 개를 연결하고 각 포트를 둘로 나누면
          400Gb/s 논리 링크가 16개 생긴다. 이 링크를 모두 쓰는 조건에서
          nccl-tests의 all-reduce 결과를 한 방향의 합산 선로 속도와 비교한다.
          노드 쌍마다 케이블을 하나씩 쓰는 8노드 구성은 따로 측정한다.
        </p>
        <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">노드 수</p>
            <strong className="mt-1 block">{M.nodes}</strong>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">논리 링크 수와 링크당 속도</p>
            <strong className="mt-1 block">
              {M.logicalLinks} × {M.lineRateGbpsPerLink}Gb/s
            </strong>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-xs text-muted-foreground">한 방향 합산 선로 속도</p>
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
              논리 링크 16개의 표시 속도를 더한 뒤 초당 비트를 초당 바이트로 환산한다.
              같은 단위로 표시한 all-reduce의 busbw를 이 값으로 나눈다.
              이 비율만으로 선로에 실제로 흐른 데이터의 양을 알 수는 없다.
            </p>
          }
          formula={String.raw`\begin{aligned}
            R_{\mathrm{line}} &= \frac{16\times400\ \mathrm{Gb/s}}{8}
              =800\ \mathrm{GB/s} \\
            \rho_{\mathrm{bus}} &= \frac{B_{\mathrm{bus}}}{R_{\mathrm{line}}}
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned} R_{\mathrm{line}} &= \frac{\underbrace{16\times400\ \mathrm{Gb/s}}_{\text{16 link nominal 합}}}{\underbrace{8}_{\text{bit를 byte로}}} =800\ \mathrm{GB/s} \\ \rho_{\mathrm{bus}} &= \frac{\underbrace{B_{\mathrm{bus}}}_{\text{직접 잰 busbw}}}{\underbrace{R_{\mathrm{line}}}_{\text{line rate 기준}}} \end{aligned}`} mobileFormula={String.raw`\begin{gathered}R_{\mathrm{line}} = \frac{\underbrace{16\times400\ \mathrm{Gb/s}}_{\text{16 link nominal 합}}}{\underbrace{8}_{\text{bit를 byte로}}}\\[8pt]=800\ \mathrm{GB/s}\\[12pt]\rho_{\mathrm{bus}} = \frac{\underbrace{B_{\mathrm{bus}}}_{\text{직접 잰 busbw}}}{\underbrace{R_{\mathrm{line}}}_{\text{line rate 기준}}}\end{gathered}`}
          operations={[
          { expression: String.raw`\frac{16\times400\ \mathrm{Gb/s}}{8}`, annotation: ["논리 링크 16개의 표시 속도를 더하고", "8로 나눠 초당 바이트로 환산한다", "6400 Gb/s → 800 GB/s"] },
          { expression: String.raw`\frac{B_{\mathrm{bus}}}{R_{\mathrm{line}}}`, annotation: ["all-reduce의 busbw를 합산 속도로 나눈다", "가정한 값이 700GB/s이면 700÷800 = 0.875", "이 비율은 실제 선로 이용률과 다르다"] },
        ]}
          terms={[
            { symbol: "R_{\\mathrm{line}}", name: "합산 선로 속도", description: "한 방향의 400Gb/s 논리 링크 16개를 합산해 십진 단위인 GB/s로 환산한 값이다." },
            { symbol: "B_{\\mathrm{bus}}", name: "nccl-tests의 busbw", description: "자기 환경에서 all_reduce_perf를 실행해 얻은 버스 대역폭이다. 위의 700GB/s는 계산용 가정이다." },
            { symbol: "\\rho_{\\mathrm{bus}}", name: "검산용 비율", description: "측정한 busbw를 합산 선로 속도로 나눈 값으로 단위가 없다." },
          ]}
          assumptions={[
            "두 노드 사이의 400Gb/s 논리 링크 16개가 모두 활성 상태이고 같은 시험에 쓰인다.",
            "GB/s는 십진 단위로 쓰고 같은 방향의 링크만 합산한다.",
            "NCCL 빌드와 랭크 배치, 메시지 크기 범위, 반복 횟수, 알고리즘과 프로토콜, GDR 상태를 고정하고 기록한다.",
          ]}
          interpretation="이 비율은 측정한 busbw를 선로 속도와 비교하는 검산값이다. 애플리케이션 데이터가 실제로 선로를 얼마나 썼는지 확인하려면 같은 구간의 포트 카운터와 연산 시간을 함께 본다."
        />
        <p className="leading-7">
          한 방향의 합산 선로 속도는 16×400Gb/s = 6,400Gb/s, 곧 800GB/s다.
          자기 환경에서 <code>all_reduce_perf</code>를 실행해 얻은 busbw를
          800GB/s로 나눠 기록한다. <strong>{M.warning}</strong> 결과를 재현하려면
          메시지 크기와 반복 횟수, NCCL 빌드, GPUDirect RDMA 사용 여부,
          단방향과 양방향 중 어느 조건으로 측정했는지도 남긴다.
        </p>
        <p className="leading-7">
          8노드를 모두 직접 연결하면 노드 쌍마다 물리 케이블 하나(800Gb/s),
          곧 논리 링크 두 개(각각 400Gb/s)를 쓴다. 2노드 시험 결과로 노드 쌍의
          대역폭이나 전체 all-reduce 성능을 추정할 수 없다. All-gather, all-to-all,
          reduce-scatter는 데이터가 오가는 방식이 달라 각각 따로 잰다.
        </p>
        <div id="paper-switchless-measurement" className="scroll-mt-24">
          <CitationBlock source={B300_SWITCHLESS_SOURCE_LINKS.ncclTests.label} citeKey={6} href={B300_SWITCHLESS_SOURCE_LINKS.ncclTests.href}>
            nccl-tests는 algbw=S/t와 집단 연산별 busbw 보정식을 정의한다.
            오프로딩이나 계층형 알고리즘을 쓰면 busbw와 실제 선로의 전송률이 다를 수 있다.
            두 수치의 차이는{" "}
            <a href="/cs/gpu/gpu-collective-network#nccl-bandwidth-boundary">GPU 집단 통신의 대역폭 계산과 실제 전송량 비교</a>에서
            자세히 설명한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
