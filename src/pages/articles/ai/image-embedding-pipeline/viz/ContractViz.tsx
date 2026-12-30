import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import WideSvgViewport from "@/components/viz/WideSvgViewport";

/** 본문 대응: PipelineContract.tsx — 지문 불일치가 만드는 조용한 고장 */
const SCENES = ["색인 지문", "질의 지문 일치", "전처리만 변경", "백본 변경"] as const;
const NOTES = [
  "벡터마다 백본·전처리·풀링·정규화를 지문처럼 함께 저장한다.",
  "질의 경로가 같은 지문을 쓰면 두 벡터는 같은 공간에 있다.",
  "전처리만 바뀌면 원본이 남아 있는 한 다시 계산해 부분 재색인이 가능하다.",
  "백본이 바뀌면 전량 재계산이다. 차원이 같아도 섞어 쓰면 조용히 망가진다.",
] as const;

const OKC = "#10b981";
const WARN = "#f59e0b";
const BAD = "#ef4444";
const MUTED = "#94a3b8";

const FIELDS = ["백본·체크포인트", "전처리 설정", "풀링 방식", "정규화 여부"];

function CompactContract({ step, mismatch }: { step: number; mismatch: number }) {
  return (
    <div className="space-y-1">
      <div className="grid grid-cols-[1fr_3rem_3rem] items-center text-center text-xs text-muted-foreground">
        <span className="text-left">확인할 설정</span><span>색인</span><span>질의</span>
      </div>
      {FIELDS.map((name, i) => (
        <div key={name} className="grid grid-cols-[1fr_3rem_3rem] items-center border-t border-border py-1 text-center">
          <span className="break-keep text-left">{name}</span>
          <svg viewBox="0 0 48 20" role="img" aria-label={name + " 기준값"} className="h-5 w-full">
            {Array.from({ length: 5 }, (_, k) => (
              <rect key={k} x={7 + 7 * k} y={3} width={5} height={14} fill={OKC} fillOpacity={((i + 2) * (k + 3)) % 7 < 3 ? 0.3 : 1} />
            ))}
          </svg>
          <span className={i === mismatch ? "font-bold underline underline-offset-2" : "text-muted-foreground"}>
            {!step ? "–" : i === mismatch ? "다름" : "같음"}
          </span>
        </div>
      ))}
      <p className="pt-2 text-center font-bold">{["색인에 네 설정을 기록", "모든 설정이 일치", "바뀐 항목을 다시 계산", "모든 벡터를 다시 계산"][step]}</p>
    </div>
  );
}

export default function ContractViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false, autoPlay: false });
  const step = scenes.active;
  const mismatch = step === 2 ? 1 : step === 3 ? 0 : -1;
  return (
    <VizFrame
      eyebrow="파이프라인 지문"
      title="색인과 질의에 같은 설정을 썼는지 확인한다"
      description="색인 경로와 질의 경로의 네 항목을 나란히 놓고 비교한다."
      note="설정이 달라도 계산은 끝날 수 있다. 두 경로의 설정을 따로 비교한다."
    >
      <div
        id={scenes.playbackId}
        data-viz-id="image-pipeline-contract"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="임베딩 파이프라인 지문 비교"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-[23rem] flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <WideSvgViewport compact={<CompactContract step={step} mismatch={mismatch} />}>
          <svg viewBox="0 0 480 200" className="mobile-readable-svg w-full max-w-none sm:max-w-2xl">
            <text x={24} y={30} fontSize={9} fontWeight={700} fill={MUTED}>
              색인 경로
            </text>
            <text x={268} y={30} fontSize={9} fontWeight={700} fill={MUTED}>
              질의 경로
            </text>
            {FIELDS.map((f, i) => {
              const y = 42 + i * 30;
              const bad = mismatch === i;
              return (
                <g key={f}>
                  <rect x={24} y={y} width={200} height={22} fill={OKC} fillOpacity={0.1} stroke={OKC} strokeWidth={1} />
                  <text x={34} y={y + 15} fontSize={9} fill={OKC}>
                    {f}
                  </text>
                  {step >= 1 && (
                    <g>
                      <rect
                        x={268}
                        y={y}
                        width={188}
                        height={22}
                        fill={bad ? BAD : OKC}
                        fillOpacity={0.1}
                        stroke={bad ? BAD : OKC}
                        strokeWidth={bad ? 1.25 : 1}
                      />
                      <text x={278} y={y + 15} fontSize={9} fill={bad ? BAD : OKC}>
                        {bad ? `${f} · 다름` : f}
                      </text>
                      <line x1={224} y1={y + 11} x2={268} y2={y + 11} stroke={bad ? BAD : OKC} strokeWidth={1} />
                    </g>
                  )}
                </g>
              );
            })}
            {step >= 2 && (
              <text x={24} y={182} fontSize={9} fontWeight={700} fill={step === 2 ? WARN : BAD}>
                {step === 2
                  ? "원본이 있으면 해당 항목만 다시 계산해 부분 재색인"
                  : "전량 재계산 · 두 벌 운영 여부를 미리 정해야 함"}
              </text>
            )}
            {step === 1 && (
              <text x={24} y={182} fontSize={9} fontWeight={700} fill={OKC}>
                네 항목이 모두 같아야 비교가 성립한다
              </text>
            )}
          </svg>
          </WideSvgViewport>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} active={step} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
