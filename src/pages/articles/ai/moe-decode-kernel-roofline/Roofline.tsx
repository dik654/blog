import { BandwidthLaneViz } from "@/components/articles/calculation-structure-gallery";
import {
  GLM_B300_DERIVED,
  GLM_B300_EXPLAINER_ASSUMPTIONS as M,
  GLM_B300_SOURCE_LINKS,
} from "@/content/moe-decode-kernel-roofline";
import ExplainedFormula from "@/components/ui/explained-formula";
import RooflineShapeViz from "./viz/RooflineShapeViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROOFLINE_HEAD_SHORT } from "./viz/sections.shorts";

const ms = (value: number) => value.toFixed(2);

export default function Roofline() {
  return (
    <section id="roofline" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        가중치를 읽는 데 필요한 데이터 이동량부터 계산한다
      </h2>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div className="not-prose my-6">
          <ShortExplainer spec={ROOFLINE_HEAD_SHORT} />
        </div>
        <div className="not-prose my-6">
          <RooflineShapeViz />
        </div>
        <p className="leading-7">
          GPU 연산이 느린지 메모리 이동이 느린지 가리려면 두 양을 같은 시간 단위로 바꿔야 한다. Roofline model은 연산량을 이동한 byte로 나눈
          <strong> arithmetic intensity</strong>를 사용해, peak FLOPS와 memory
          bandwidth 중 어느 쪽이 먼저 상한을 만드는지 보여준다.
        </p>
        <div id="paper-roofline" className="scroll-mt-24">
          <ExplainedFormula
            question="이 kernel의 처리 성능은 연산 장치와 HBM 가운데 어디에서 막힐까?"
            idea={
              <p>
                계산 한 번에 옮길 byte가 많으면 bandwidth가 먼저 한계가 되고, 같은 byte를 여러 번 다시 써서 계산량이 많아지면 peak compute가 먼저 한계가 된다.
              </p>
            }
            formula={String.raw`\begin{aligned}
I&=\frac{F}{Q}\\
P_{\mathrm{attainable}}&\le\min\!\left(P_{\mathrm{peak}},\ I\,B_{\mathrm{mem}}\right)
\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
I&=\frac{\underbrace{F}_{\text{수행한 FLOP}}}{\underbrace{Q}_{\text{옮긴 byte}}}\\
P_{\mathrm{attainable}}&\le\min\!\left(\underbrace{P_{\mathrm{peak}}}_{\text{연산 장치 상한}},\ \underbrace{I\,B_{\mathrm{mem}}}_{\text{HBM이 주는 상한}}\right)
\end{aligned}`}
            mobileFormula={String.raw`\begin{gathered}I=\frac{\underbrace{F}_{\text{수행한 FLOP}}}{\underbrace{Q}_{\text{옮긴 byte}}}\\[9pt]P_{\mathrm{attainable}}\le\min\!\Big(\\[8pt]\underbrace{P_{\mathrm{peak}}}_{\substack{\text{연산 장치}\\[2pt]\text{상한}}},\ \underbrace{I\,B_{\mathrm{mem}}}_{\substack{\text{HBM이 주는}\\[2pt]\text{상한}}}\Big)\end{gathered}`}
            operations={[
              { expression: String.raw`\frac{F}{Q}`, annotation: ["kernel이 옮긴 byte마다 수행한 연산량","단위 FLOP/byte, byte 재사용이 클수록 큼"] },
              { expression: String.raw`P_{\mathrm{peak}}`, annotation: ["실제 dtype·shape에서 낼 수 있는","연산 장치의 FLOP/s 상한"] },
              { expression: String.raw`I\,B_{\mathrm{mem}}`, annotation: ["FLOP/byte × byte/s = HBM 쪽 FLOP/s","min에서 이쪽이 작으면 memory-bound"] },
            ]}
            terms={[
              { symbol: "I", name: "arithmetic intensity", description: "이동한 byte마다 수행한 연산량이며 단위는 FLOP/byte다." },
              { symbol: "F", name: "연산량", description: "관측 구간의 부동소수점 연산 수이며 단위는 FLOP이다." },
              { symbol: "Q", name: "memory traffic", description: "같은 구간에서 memory hierarchy를 오간 데이터량이며 단위는 byte다." },
              { symbol: "B_{\\mathrm{mem}}", name: "실효 bandwidth", description: "그 memory path가 지속한 전송률이며 단위는 byte/s다." },
              { symbol: "P_{\\mathrm{peak}}", name: "compute 상한", description: "그 dtype과 shape에서 가능한 연산 성능이며 단위는 FLOP/s다." },
            ]}
            assumptions={[
              "F와 Q는 같은 kernel·같은 관측 경계를 쓴다.",
              "Peak 사양 대신 실제 dtype·shape에서 지속 가능한 bandwidth와 compute도 함께 잰다.",
              "Roofline은 성능 상한을 설명하며 실제 latency를 저절로 예측해 주지 않는다.",
            ]}
            interpretation="I가 낮아 I·Bmem이 더 작으면 memory-bound다. 이때는 FLOPS를 더 높이기보다 byte 수를 줄이거나 같은 byte를 다시 쓰는 편이 곧바로 효과를 낸다."
          />
        </div>
        <p className="leading-7">
          GPU 8장에 tensor parallel(TP8)로 나눠 batch 1을 돌린다고 하고, rank당
          token step의 weight traffic을 {M.trafficAssumptionGbPerRank}GB로
          가정한다. 설명용 값이며 정밀도와 활성 expert 구성에 따라 달라진다.
          이 가정이 맞다면 HBM streaming만 놓고 본 하한은 나눗셈 한 번으로 나온다.
        </p>
        <ExplainedFormula
          question="rank당 weight traffic과 실효 HBM bandwidth로 한 token step의 최소 시간을 어떻게 검산할까?"
          idea={
            <p>
              옮길 데이터량을 초당 옮길 수 있는 양으로 나누면 HBM 항에 드는 시간이 나온다. 다른 kernel·collective·launch 시간은 여기에 들어 있지 않다.
            </p>
          }
          formula={String.raw`t_{\mathrm{HBM}}\ge\frac{Q_{\mathrm{rank}}}{B_{\mathrm{eff}}}`}
          annotatedFormula={String.raw`t_{\mathrm{HBM}}\ge\frac{\underbrace{Q_{\mathrm{rank}}}_{\text{rank당 weight byte}}}{\underbrace{B_{\mathrm{eff}}}_{\text{실효 HBM 대역폭}}}`}
          operations={[
            { expression: String.raw`Q_{\mathrm{rank}}`, annotation: ["한 token step에 rank 하나가 읽는","weight traffic, 이 글의 가정 6.65GB"] },
            { expression: String.raw`B_{\mathrm{eff}}`, annotation: ["peak 8TB/s면 6.65GB에 약 0.83ms","실효 4.8TB/s면 약 1.39ms","HBM 항의 하한일 뿐 전체 forward 아님"] },
          ]}
          terms={[
            { symbol: "t_{\\mathrm{HBM}}", name: "HBM 시간 하한", description: "한 rank가 weight를 streaming하는 데 필요한 조건부 시간이며 단위는 초다." },
            { symbol: "Q_{\\mathrm{rank}}", name: "rank traffic", description: "Token step당 그 rank가 읽는 weight traffic이며 단위는 byte다." },
            { symbol: "B_{\\mathrm{eff}}", name: "실효 HBM bandwidth", description: "그 접근 pattern에서 실제로 지속한 전송률이며 단위는 byte/s다." },
          ]}
          assumptions={[
            "TP layout·활성 expert·weight precision이 같아 Qrank 추정이 맞다.",
            "GB와 TB는 여기서 decimal 단위로 맞춰 계산한다.",
            "Weight가 cache에 남는 정도와 다른 traffic의 간섭은 따로 잰다.",
          ]}
          interpretation={`이 글의 가정에서는 6.65GB ÷ 8TB/s = ${ms(GLM_B300_DERIVED.peakFloorMs)}ms이고, 실효 4.8TB/s를 쓰면 ${ms(GLM_B300_DERIVED.practicalFloorMs)}ms다. 실제 forward 전체 시간과 같은 값은 아니다.`}
        />
        <div className="not-prose my-6 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <p className="text-xs text-muted-foreground">peak 8 TB/s 가정</p>
            <strong className="mt-2 block text-2xl">
              {ms(GLM_B300_DERIVED.peakFloorMs)} ms
            </strong>
            <p className="mt-2 font-mono text-xs">6.65 GB ÷ 8,000 GB/s</p>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <p className="text-xs text-muted-foreground">peak의 60% 가정</p>
            <strong className="mt-2 block text-2xl">
              {ms(GLM_B300_DERIVED.practicalFloorMs)} ms
            </strong>
            <p className="mt-2 font-mono text-xs">6.65 GB ÷ 4,800 GB/s</p>
          </div>
        </div>
        <p className="leading-7">
          이 값은 전체 forward latency의 물리 법칙이 아니라{" "}
          <strong>traffic 추정과 달성 bandwidth에 조건부인 HBM 항</strong>이다.
          collective, attention, routing, launch, sampling, synchronization은
          따로 더해지므로, 재서 얻은 forward 시간을 물리 한계라고 불러서는 안 된다. 견줄 대상은 약 {ms(GLM_B300_DERIVED.peakFloorMs)}ms의 이상적
          HBM 항과 약 {ms(GLM_B300_DERIVED.practicalFloorMs)}ms의 60% 가정이다.
        </p>
        <p className="rounded-xl border-l-4 border-sky-400 bg-sky-500/5 p-4 text-sm leading-6">
          <strong>계산 전제:</strong> B300 8장, TP8, batch 1 decode를 가정한
          설명용 계산이다. 실제 측정에는 precision·clock·power limit·prompt와
          output 길이를 함께 적어야 한다.
        </p>
        <p className="text-sm leading-6 text-muted-foreground">
          원 논문은 architecture별 성능 한계를 빠르게 찾는 visual model로 이 관계를 제안했다. 여기서는 그 아이디어를 batch-1 decode의 weight
          streaming 항에 적용했을 뿐, GLM-5.2 전체 forward가 단일 memory
          kernel이라는 뜻은 아니다. {" "}
          <a
            href={GLM_B300_SOURCE_LINKS.roofline.href}
            target="_blank"
            rel="noreferrer"
          >
            Roofline 원 논문
          </a>
        </p>
      </div>
    <BandwidthLaneViz />
</section>
  );
}
