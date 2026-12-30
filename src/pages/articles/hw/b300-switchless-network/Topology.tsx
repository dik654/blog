import ExplainedFormula from "@/components/ui/explained-formula";
import TopologyViz from "./viz/TopologyViz";

const examples = [
  [
    "2 nodes",
    "8 cables / pair",
    "8 ports/node",
    "6.4 Tb/s nominal per direction",
  ],
  [
    "4 nodes",
    "2 cables / pair",
    "6 ports/node, 12 cables total",
    "1.6 Tb/s per pair",
  ],
  [
    "8 nodes",
    "1 cable / pair",
    "7 ports/node, 28 cables total",
    "0.8 Tb/s per pair",
  ],
] as const;

export default function Topology() {
  return (
    <section id="topology" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        노드 8대를 모두 직접 연결하는 데 케이블 28개가 필요한 이유
      </h2>
        <div className="not-prose my-6">
          <TopologyViz />
        </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          N개 노드를 full mesh로 잇고 노드 쌍마다 800G 물리 케이블 c개를
          놓으면 전체 케이블은 c·N(N−1)/2개, 노드당 포트는 c·(N−1)개다.
          DGX B300의 물리 OSFP는 8개뿐이라 c·(N−1)≤8을 넘길 수 없다.
        </p>
        <ExplainedFormula
          question="노드가 늘면 케이블 수와 노드당 포트 수가 얼마나 늘어날까?"
          idea={
            <p>
              Full mesh의 node pair 수는 조합 N choose 2다. Pair마다 cable c개를 놓으니 전체 cable 수에는 c를 곱하고, 한 node는 나머지
              N−1개 node마다 port c개를 쓴다.
            </p>
          }
          formula={String.raw`\begin{aligned}
            E_{\mathrm{cable}} &= c\binom{N}{2}
              = \frac{cN(N-1)}{2} \\
            P_{\mathrm{node}} &= c(N-1) \le 8
          \end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned} E_{\mathrm{cable}} &= \underbrace{c}_{\text{pair당 cable}}\underbrace{\binom{N}{2}}_{\text{node pair 수}} = \frac{cN(N-1)}{2} \\ P_{\mathrm{node}} &= \underbrace{c(N-1)}_{\text{node당 사용 port}} \underbrace{\le 8}_{\text{OSFP port 8개}} \end{aligned}`} mobileFormula={String.raw`\begin{gathered}E_{\mathrm{cable}} = \underbrace{c}_{\substack{\text{pair당}\\[2pt]\text{cable}}}\;\underbrace{\binom{N}{2}}_{\substack{\text{node pair}\\[2pt]\text{수}}}\\[8pt]= \frac{cN(N-1)}{2}\\[11pt]P_{\mathrm{node}} = \underbrace{c(N-1)}_{\substack{\text{node당 사용}\\[2pt]\text{port}}}\;\underbrace{\le 8}_{\substack{\text{OSFP port}\\[2pt]\text{8개}}}\end{gathered}`}
          operations={[
          { expression: String.raw`c\binom{N}{2}`, annotation: ["full mesh의 node pair 수 N choose 2에", "pair마다 놓는 cable c개를 곱한다", "node 수의 제곱에 가깝게 늘어난다"] },
          { expression: String.raw`c(N-1) \le 8`, annotation: ["한 node는 나머지 N−1개 node마다 port c개", "node당 OSFP port는 8개를 넘지 못해", "8 node면 c=1, peer당 800G 한 개가 상한"] },
        ]}
          terms={[
            { symbol: "N", name: "node count", description: "Full mesh에 참여하는 DGX B300 node 수다." },
            { symbol: "c", name: "cables per pair", description: "모든 node pair에 똑같이 배정하는 physical 800G cable 수다." },
            { symbol: "E_{\\mathrm{cable}}", name: "total cable edges", description: "Cluster 전체에 필요한 physical cable 수다." },
            { symbol: "P_{\\mathrm{node}}", name: "ports per node", description: "각 node가 peer 연결에 쓰는 physical OSFP port 수다." },
          ]}
          assumptions={[
            "모든 node pair를 직접 잇는 균일한 full mesh다.",
            "physical cable 하나는 node pair 하나만 잇고, DGX당 쓸 수 있는 ConnectX-8 OSFP는 여덟 개다.",
            "관리·storage용 BlueField-3 port는 이 예산에 넣지 않는다.",
          ]}
          interpretation="Cable 총수는 node 수의 제곱에 가깝게 늘고, node당 port는 선형으로 늘어난다. node가 여덟이면 c=1만 가능해 peer당 physical 800G 한 개가 상한이다."
        />
        <div
          data-viz="switchless-fullmesh-budget-ledger"
          className="not-prose my-6 overflow-hidden rounded-lg border border-border/70"
        >
          <div className="hidden grid-cols-[6rem_1fr_1.3fr_1fr] gap-4 border-b bg-muted/25 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
            <span>규모</span><span>pair 구성</span><span>물리량</span><span>nominal rate</span>
          </div>
          <div className="divide-y divide-border/70">
            {examples.map(([scale, pair, physical, rate]) => (
              <article key={scale} className="grid min-w-0 gap-3 px-4 py-4 md:grid-cols-[6rem_1fr_1.3fr_1fr] md:gap-4">
                {[
                  ["규모", scale, "font-semibold"],
                  ["pair 구성", pair, "text-muted-foreground"],
                  ["물리량", physical, "text-muted-foreground"],
                  ["nominal rate", rate, "text-muted-foreground"],
                ].map(([label, value, tone]) => (
                  <div key={label} className="min-w-0">
                    <span className="text-[11px] font-semibold text-muted-foreground md:hidden">{label}</span>
                    <p className={`break-words text-sm ${tone}`}>{value}</p>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </div>
        <p className="leading-7">
          800G OSFP direct cable 하나가 split된 400G logical link 두 개를 같은 peer에
          낸다고 가정한 nominal 수치다. Protocol overhead, collective
          topology, PCIe·GPU affinity, 양방향 traffic 때문에 application bandwidth와는
          다르다. 2노드·8케이블과 4노드·12케이블 fixture는 8노드·28케이블
          full mesh에 그대로 옮기지 못한다.
        </p>
      </div>
    </section>
  );
}
