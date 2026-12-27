import { motion } from "framer-motion";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "같은 좌표",
  "모두 비교",
  "구역 선택",
  "짧은 코드",
  "결과 반환",
] as const;

const NOTES = [
  "검색어 q-17과 문서 100만 개를 같은 임베딩 모델로 768차원 좌표에 놓는다. 모델이 다르면 좌표계가 달라 거리를 비교할 수 없다.",
  "정확 검색은 q-17을 문서 벡터 100만 개와 모두 비교한다. 고른 거리 기준에서는 가장 가까운 문서를 놓치지 않지만, 요청마다 비교량이 크다.",
  "IVF는 구역 1,000개의 중심부터 비교하고 가까운 10개만 연다. 평균을 가정하면 전체 비교가 11,000회로 줄지만, 열지 않은 구역의 정답은 놓칠 수 있다.",
  "PQ는 768차원 벡터를 96차원 조각 8개로 나눠 조각마다 1바이트 중심 번호로 바꾼다. 벡터 하나가 3,072바이트에서 8바이트가 되는 대신 거리는 근삿값이 된다.",
  "IVF가 doc-104의 구역을 열었고 PQ로 거리를 근사한 뒤에도 1위가 유지됐다. 그래서 doc-104가 상위 k개 결과에 들어간다.",
] as const;

const QUERY = { x: 154, y: 91 };
const CLUSTERS = [
  [46, 42], [146, 40], [253, 36],
  [52, 147], [168, 134], [253, 141],
] as const;
const OFFSETS = [[-18, 0], [-10, -16], [12, 14]] as const;
const CODES = [214, 71, 8, 199, 33, 250, 5, 122] as const;
const RANKING = [["doc-104", "0.08"], ["doc-882", "0.13"], ["doc-031", "0.21"]] as const;

function VectorSpace({ scene, reducedMotion }: { scene: number; reducedMotion: boolean }) {
  if (scene === 0) {
    return (
      <div className="grid gap-1 text-center text-sm leading-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="border-b border-border pb-2">
            <strong className="block">q-17</strong>
            <span className="break-keep text-muted-foreground">배터리 충전 오류</span>
          </div>
          <div className="border-b border-border pb-2">
            <strong className="block">문서 100만 개</strong>
            <span className="text-muted-foreground">doc-104 포함</span>
          </div>
          <span aria-hidden="true" className="text-primary">↘</span>
          <span aria-hidden="true" className="text-primary">↙</span>
        </div>
        <div className="border border-primary/60 bg-primary/5 py-2">
          <strong className="block">Encoder v3</strong>
          같은 가중치와 전처리를 쓴다
        </div>
        <span aria-hidden="true" className="text-primary">↓</span>
        <strong>같은 768차원 좌표계</strong>
        <div className="grid grid-cols-2 gap-3 text-primary">
          <span>q ∈ ℝ⁷⁶⁸</span><span>dᵢ ∈ ℝ⁷⁶⁸</span>
        </div>
      </div>
    );
  }

  if (scene === 1 || scene === 2) {
    const ivf = scene === 2;
    return (
      <div className="text-center text-sm leading-5">
        <div className="flex flex-wrap justify-center gap-x-5">
          <strong>◆ q-17</strong>
          <strong className="text-emerald-700 dark:text-emerald-400">◎ doc-104</strong>
        </div>
        <svg
          viewBox="0 0 300 190" className="mx-auto block h-auto w-full max-w-[21rem]" role="img"
          aria-label={ivf ? "q-17에 가까운 두 구역을 연다. 아래쪽 구역에 doc-104가 있다." : "모든 문서를 q-17과 비교하면 doc-104가 가장 가깝다."}
        >
          {CLUSTERS.map(([cx, cy], group) => {
            const selected = group === 1 || group === 4;
            const compared = !ivf || selected;
            return (
              <g key={group}>
                {ivf && (
                  <>
                    <circle cx={cx} cy={cy} r={29} className={selected ? "fill-primary/5 stroke-primary" : "fill-none stroke-border"} strokeDasharray="4 4" />
                    {selected && (
                      <motion.line
                        initial={reducedMotion ? false : { pathLength: 0 }} animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6 }} x1={QUERY.x} y1={QUERY.y} x2={cx} y2={cy}
                        className="stroke-primary" strokeWidth={1.25}
                      />
                    )}
                    <rect x={cx - 3.5} y={cy - 3.5} width={7} height={7} className={selected ? "fill-primary" : "fill-muted-foreground"} />
                  </>
                )}
                {OFFSETS.map(([dx, dy], i) => {
                  const answer = group === 4 && i === 1;
                  const x = cx + dx;
                  const y = cy + dy;
                  return (
                    <g key={i}>
                      {!ivf && (
                        <motion.line
                          initial={reducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: group * 0.08 }}
                          x1={QUERY.x} y1={QUERY.y} x2={x} y2={y}
                          className={answer ? "stroke-emerald-600" : "stroke-muted-foreground/50"}
                        />
                      )}
                      {answer && <circle cx={x} cy={y} r={8} strokeWidth={1.25} className="fill-background stroke-emerald-600" />}
                      <circle cx={x} cy={y} r={4} className={answer ? "fill-emerald-600" : compared ? "fill-primary" : "fill-muted stroke-border"} />
                    </g>
                  );
                })}
              </g>
            );
          })}
          <path transform={`translate(${QUERY.x} ${QUERY.y})`} d="M-7 0 0 -8 7 0 0 8Z" className="fill-foreground" />
        </svg>
        <div className="break-keep text-muted-foreground">
          {ivf ? "그림은 6개 중 2개, 계산은 1,000개 중 10개 구역을 연다. ■는 구역의 중심이다." : "점 하나가 문서 하나다. 실제로는 100만 개를 모두 비교한다."}
        </div>
      </div>
    );
  }

  if (scene === 3) {
    return (
      <div className="grid gap-3 text-center text-sm leading-5">
        <strong>doc-104 · 768 × float32</strong>
        <div>96차원씩 8조각으로 나눈다.<br />조각마다 384B를 중심 번호 1B로 바꾼다.</div>
        <ol className="grid grid-cols-4 gap-2" aria-label="여덟 조각에서 가장 가까운 중심 번호">
          {CODES.map((code, i) => (
            <motion.li
              key={code} className="border border-primary/50 bg-primary/5 py-2 font-mono text-base font-bold"
              initial={reducedMotion ? false : { opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.08 }}
            >
              {code}
            </motion.li>
          ))}
        </ol>
        <strong>3,072B → 8B · 원본의 384분의 1</strong>
      </div>
    );
  }

  return (
    <div className="text-sm leading-5">
      <div className="mb-2 text-center font-bold">후보를 근사 거리순으로 세운다</div>
      <ol className="divide-y divide-border">
        {RANKING.map(([id, distance], i) => (
          <motion.li
            key={id} initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.15 }}
            className={`flex flex-wrap justify-between gap-1 py-2 tabular-nums ${i === 0 ? "font-bold text-emerald-700 dark:text-emerald-400" : ""}`}
          >
            <span>{i + 1}위 · {id}</span><span>근사 거리 {distance}</span>
          </motion.li>
        ))}
      </ol>
      <div className="border-y border-primary/60 bg-primary/5 py-2 text-center font-bold">top-k에 doc-104를 담아 돌려준다</div>
      <div className="mt-2 break-keep text-muted-foreground">닫힌 구역의 정답을 찾으려면 더 넓게 검색해야 한다. PQ가 바꾼 순위는 원본 벡터로 다시 확인한다.</div>
    </div>
  );
}

const METRICS = [
  ["좌표", "(0.6, 0.8)", "(1.2, 1.6)"],
  ["길이 ‖d‖", "1", "2"],
  ["내적 q·d", "0.6", "1.2"],
  ["코사인", "0.6", "0.6"],
  ["거리 L2²", "0.8", "3.4"],
] as const;

export function VectorMetricEquivalenceViz() {
  return (
    <VizFrame
      eyebrow="거리 기준"
      title="방향이 같아도 정규화하지 않으면 내적 순위는 길이를 따른다"
      description="q=(1, 0)에서 doc-A와 doc-B는 방향이 같다. 표의 값부터 견줘 본 뒤, 정규화하면 무엇이 같아지는지 확인해 보자."
      note="설명용 계산일 뿐 실제 임베딩 품질이나 검색 성능을 잰 값이 아니다."
      canvasClassName="p-3 sm:p-6"
    >
      <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-center">
        <svg viewBox="0 0 246 218" className="mx-auto block h-auto w-full max-w-[21rem]" role="img" aria-label="원점에서 출발한 doc-B는 doc-A와 방향이 같고 길이는 두 배다. 검색어 q의 길이는 1이다.">
          <defs>
            <marker id="metric-arrow-a" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" className="fill-primary" /></marker>
            <marker id="metric-arrow-b" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" className="fill-amber-600" /></marker>
          </defs>
          <path d="M24 184H234M24 184V10" className="stroke-border" />
          <path d="M24 184H124" className="stroke-primary" strokeWidth="1.2" markerEnd="url(#metric-arrow-a)" />
          <text x="98" y="207" className="fill-foreground text-base font-bold">q=(1, 0)</text>
          <path d="M24 184L144 24" className="stroke-amber-600" strokeWidth="1.2" markerEnd="url(#metric-arrow-b)" />
          <text x="153" y="31" className="fill-amber-700 text-base font-bold dark:fill-amber-400">doc-B</text>
          <path d="M24 184L84 104" className="stroke-primary" strokeWidth="1.2" markerEnd="url(#metric-arrow-a)" />
          <text x="96" y="110" className="fill-primary text-base font-bold">doc-A</text>
          <path d="M60 184A36 36 0 0 0 45.6 155.2" className="fill-none stroke-muted-foreground" strokeDasharray="3 3" />
          <text x="67" y="165" className="fill-muted-foreground text-base">같은 각도</text>
        </svg>
        <div className="min-w-0">
          <table className="w-full border-collapse text-center text-sm tabular-nums">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 text-left">기준</th>
                <th scope="col" className="text-primary">doc-A</th>
                <th scope="col" className="text-amber-700 dark:text-amber-400">doc-B</th>
              </tr>
            </thead>
            <tbody>
              {METRICS.map(([label, a, b]) => (
                <tr key={label} className="border-b border-border/70">
                  <th scope="row" className="py-2 text-left font-medium">{label}</th>
                  <td>{a}</td><td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 border-l border-primary pl-3 text-sm leading-6">내적은 더 긴 doc-B를 1등에 올리지만 코사인은 두 문서를 동률로 본다. 두 문서를 길이 1로 정규화하면 내적도 둘 다 0.6이 된다.</p>
        </div>
      </div>
    </VizFrame>
  );
}

export default function VectorSearchAndAnnIndexesViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6500, { loop: false, autoPlay: false });
  const scene = scenes.active;

  // 동작 줄이기에서도 그림과 수동 이동은 유지한다. 재생과 진입 효과만 끈다.
  return (
    <VizFrame
      documentFlow
      eyebrow="q-17 검색 추적"
      title="문서 100만 개에서 doc-104를 찾는 과정"
      description="아래 숫자는 동작을 설명하려고 둔 가정이다. 장면을 넘기면서 같은 요청 하나를 끝까지 따라가 보자."
      note="문서 100만 개와 d=768, IVF nlist=1,000, nprobe=10, PQ m=8, k=256을 가정한다."
      canvasClassName="p-3 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="q-17 벡터 검색의 다섯 단계"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="grid shrink-0 flex-1 items-center gap-3 lg:grid-cols-[minmax(0,1fr)_14rem]">
          <div className="min-w-0 py-1"><VectorSpace scene={scene} reducedMotion={scenes.reducedMotion} /></div>
          <div className="min-w-0 border-l border-primary/50 pl-3">
            <p className="font-mono text-sm font-bold text-primary">{String(scene + 1).padStart(2, "0")} / {SCENES.length}</p>
            <h4 className="mt-1 break-keep text-base font-bold">{SCENES[scene]}</h4>
            <p className="mt-2 break-keep text-sm leading-6 text-muted-foreground">{NOTES[scene]}</p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
