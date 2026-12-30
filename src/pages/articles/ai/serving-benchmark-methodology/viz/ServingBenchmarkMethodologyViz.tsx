import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * Offered load λ 를 올리면서 throughput 과 평균 latency 가 어떻게 갈라지는지를
 * M/M/1(μ = 10 req/s) 로 그린다. 한 mechanism: throughput 은 λ 를 따라가다 μ 에서 포화하고,
 * latency 는 1/(μ−λ) 로 그 전에 먼저 꺾여 오른다. 장면마다 곡선이 현재 λ 까지만 그려진다.
 */
const MU = 10;
const SCENES = ["λ = 2 (ρ 0.2)", "λ = 5 (ρ 0.5)", "λ = 8 (ρ 0.8)", "λ = 9.5 (ρ 0.95)"] as const;
const SCENE_LAMBDA = [2, 5, 8, 9.5] as const;

const LAMBDAS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 8.5, 9, 9.25, 9.5, 9.75] as const;

const NOTES = [
  "Utilization 20 %에서는 도착했을 때 서버가 놀고 있기 쉬워 체류 시간 0.125 s가 service time 0.1 s와 거의 같다. Throughput은 λ 그대로 2 req/s다.",
  "λ = 5에서 체류 시간은 1/(10−5) = 0.2 s, service time의 두 배이니 절반이 기다림인 셈이다. Throughput은 여전히 λ를 따라 5 req/s다.",
  "λ = 8에서 체류 시간은 0.5 s이고 그중 queueing delay 0.4 s가 service time의 네 배다. Throughput은 8 req/s로 아직 오르는데 latency 곡선은 벌써 꺾이기 시작했다.",
  "λ = 9.5에서 평균 체류 시간은 2.0초다. 평균 요청 수 L = λW = 19개 중 0.95개는 처리 중이고 18.05개는 기다린다. 처리량은 초당 9.5개다. λ가 10 이상이면 정상 상태가 없다.",
] as const;

interface Point {
  lambda: number;
  throughput: number | null;
  latency: number | null;
}

function buildData(activeLambda: number): Point[] {
  return LAMBDAS.map((lambda) => {
    const visible = lambda <= activeLambda;
    return {
      lambda,
      throughput: visible ? lambda : null,
      latency: visible ? 1 / (MU - lambda) : null,
    };
  });
}

export default function ServingBenchmarkMethodologyViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3000);
  const activeLambda = SCENE_LAMBDA[scenes.active];
  const data = buildData(activeLambda);
  const rho = activeLambda / MU;
  const wait = 1 / (MU - activeLambda);
  const queueing = wait - 1 / MU;
  const inSystem = activeLambda * wait;

  return (
    <VizFrame
      eyebrow="Utilization–latency curve"
      title="Throughput은 μ에서 포화하고 latency는 그 전에 꺾여 오른다"
      description="μ = 10 req/s인 M/M/1 서버에 offered load λ를 올린다. 파란 선은 처리한 throughput(왼쪽 축), 주황 선은 평균 체류 시간 W = 1/(μ−λ)(오른쪽 축)다. 장면마다 곡선이 현재 λ까지 그려진다."
      note="M/M/1은 직관용 model이다. 실제 LLM serving은 batch가 μ를 바꾸고 service time이 출력 길이를 따르므로, 곡선의 무릎 위치는 λ sweep으로 실측해야 한다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="Offered load 에 따른 throughput 과 latency 곡선"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex shrink-0 flex-col justify-center">
          <h4 className="text-base font-bold">{SCENES[scenes.active]}</h4>

          <div className="mt-3 h-44 min-w-0 w-full shrink-0">
            <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 280, height: 176 }}>
              <LineChart data={data} margin={{ top: 8, right: 8, bottom: 4, left: -8 }}>
                <CartesianGrid stroke="#9ca3af" strokeOpacity={0.25} strokeDasharray="2 4" />
                <XAxis
                  dataKey="lambda"
                  type="number"
                  domain={[0, 10]}
                  ticks={[0, 2, 4, 6, 8, 10]}
                  tick={{ fill: "#6b7280", fontSize: 10 }}
                  stroke="#9ca3af"
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  domain={[0, 10]}
                  ticks={[0, 5, 10]}
                  tick={{ fill: "#2563eb", fontSize: 10 }}
                  stroke="#9ca3af"
                  tickLine={false}
                  width={28}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 4]}
                  ticks={[0, 1, 2, 3, 4]}
                  tick={{ fill: "#d97706", fontSize: 10 }}
                  stroke="#9ca3af"
                  tickLine={false}
                  width={28}
                />
                <Tooltip
                  isAnimationActive={false}
                  formatter={(value, name) =>
                    name === "latency"
                      ? [`${Number(value).toFixed(2)} s`, "W (s)"]
                      : [`${Number(value).toFixed(1)} req/s`, "throughput"]
                  }
                  labelFormatter={(label) => `λ = ${label} req/s`}
                  contentStyle={{ fontSize: 11, padding: "4px 8px" }}
                />
                <ReferenceLine yAxisId="left" y={MU} stroke="#6b7280" strokeDasharray="4 4" strokeWidth={1} />
                <ReferenceLine yAxisId="left" x={activeLambda} stroke="#6b7280" strokeWidth={1} />
                <Line
                  yAxisId="left"
                  type="linear"
                  dataKey="throughput"
                  stroke="#2563eb"
                  strokeWidth={1.25}
                  dot={false}
                  isAnimationActive={false}
                  connectNulls={false}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="latency"
                  stroke="#d97706"
                  strokeWidth={1.25}
                  dot={false}
                  isAnimationActive={false}
                  connectNulls={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-1 flex justify-between text-[10px] font-bold text-muted-foreground">
            <span style={{ color: "#2563eb" }}>throughput (req/s)</span>
            <span>offered load λ (req/s) · 점선 = μ</span>
            <span style={{ color: "#d97706" }}>W (s)</span>
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs sm:grid-cols-4">
            <div>
              <dt className="text-muted-foreground">ρ = λ/μ</dt>
              <dd className="font-bold text-foreground">{rho.toFixed(2)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Service 1/μ</dt>
              <dd className="font-bold text-foreground">0.10 s</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Queueing ρ/(μ−λ)</dt>
              <dd className="font-bold text-foreground">{queueing.toFixed(3)} s</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">L = λW</dt>
              <dd className="font-bold text-foreground">{inSystem.toFixed(1)} 개</dd>
            </div>
          </dl>

          <p className="mt-3 min-h-[12rem] border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground min-[390px]:min-h-[10rem] sm:min-h-[3.5rem]">
            {NOTES[scenes.active]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <ol className="static-reading-only mt-4 space-y-3 text-sm leading-6">
          {SCENES.map((label, index) => (
            <li key={label}>
              <strong>{index + 1}. {label}</strong>
              <span className="mt-1 block text-muted-foreground">{NOTES[index]}</span>
            </li>
          ))}
        </ol>
      </div>
    </VizFrame>
  );
}
