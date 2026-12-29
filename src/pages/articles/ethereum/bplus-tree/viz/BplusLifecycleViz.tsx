import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "한 쪽에 담을 수 있는 양",
  "35를 찾는 경로",
  "35부터 62까지",
  "삽입으로 넘침",
  "둘로 나누고 연결",
  "삭제와 실패 경계",
] as const;

const NOTES = [
  "4,096바이트에서 관리용 96바이트를 뺀다. 경곗값과 자식 위치 한 쌍에 24바이트를 쓰면 최대 166쌍이다. 실제 분기 수는 키 길이와 항목의 위치 표, 채움 비율에 따라 달라진다.",
  "뿌리의 경곗값 [20,40]을 보면 35는 가운데 자식으로 간다. 내부 페이지에서 길을 고르고 잎에서 키나 기록 위치를 확인한다.",
  "뿌리에서 35를 담을 잎까지 내려간다. 그다음은 오른쪽 이웃으로 옮겨 가며 읽는다. 62까지 포함하고 그보다 큰 키에서 멈춘다.",
  "이번에는 네 칸짜리 잎 [10,20,30,40]에 25를 넣는다. 순서대로 놓으면 다섯 항목이라 한 잎에 들어가지 않는다.",
  "[10,20]과 [25,30,40]으로 나눈다. 부모에는 오른쪽 잎의 첫 키 25와 그 잎의 위치를 적는다. 부모가 넘치면 위로 올라가며 나눈다.",
  "삭제 뒤에는 이웃에서 빌리거나 합친 뒤 부모의 경계를 고친다. 부모 연결만 따라가는 모형에서 새 잎으로 가는 연결이 빠지면 그 잎에 도달할 수 없다.",
] as const;

const Leaf = ({
  label,
  values,
  active = false,
  danger = false,
}: {
  label: string;
  values: readonly number[];
  active?: boolean;
  danger?: boolean;
}) => (
  <div className={`min-w-0 border bg-background px-1 py-3 sm:px-2 ${danger ? "border-rose-500/70" : active ? "border-primary" : "border-border"}`}>
    <span className="block text-[9px] font-bold text-muted-foreground">{label}</span>
    <div className="mt-2 grid grid-flow-col auto-cols-fr gap-px bg-border p-px text-center font-mono text-[10px] font-bold sm:text-xs">
      {values.map((value) => (
        <span key={value} className={`bg-background py-2 ${active ? "text-primary" : ""}`}>{value}</span>
      ))}
    </div>
  </div>
);

export default function BplusLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6200, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="키를 하나 찾고 잎을 나누는 과정"
      title="한 쪽에 몇 개가 들어가고, 가득 차면 무엇을 고칠까?"
      description="35를 찾는 예와 25를 넣는 예로 페이지의 구성과 연결을 살펴본다."
      note="크기와 숫자는 원리를 보여 주기 위한 가정이다. PostgreSQL 등 실제 제품마다 페이지 형식과 동시 작업 처리, 삭제 규칙이 다르다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-bplus-scene={active}
        tabIndex={0}
        role="group"
        aria-label="B+ 트리의 한 쪽에 들어가는 양부터 단건 조회와 범위 탐색, 분할과 연결 누락까지의 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="B+ 트리의 여섯 단계">
          {SCENES.map((label, index) => (
            <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong>
            </div>
          ))}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[18rem] border border-border bg-background p-3 sm:min-h-[16rem] sm:p-5" aria-label="현재 B+ 트리 상태">
              {step === 0 ? (
                <div className="grid min-h-[13rem] content-center gap-4 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:items-center">
                  <div className="border-y border-border py-4">
                    <p className="text-[10px] font-bold text-muted-foreground">한 페이지 4,096B</p>
                    <div className="mt-3 flex h-6 border border-border" aria-hidden="true">
                      <div className="w-[2.34375%] bg-primary" />
                      <div className="flex-1 bg-muted" />
                    </div>
                    <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs font-bold">
                      <span className="text-primary">관리용 96B</span>
                      <span>경로 정보 4,000B</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="border-b border-border pb-3 font-mono text-sm font-black">⌊(4,096 − 96) ÷ 24⌋ = 166</div>
                    <div className="grid grid-cols-2 gap-px bg-border p-px text-center">
                      <div className="bg-background p-3"><span className="block text-[9px] text-muted-foreground">계산용 분기 수</span><strong className="mt-1 block text-xl">160</strong></div>
                      <div className="bg-background p-3"><span className="block text-[9px] text-muted-foreground">잎당 항목 수</span><strong className="mt-1 block text-xl">200</strong></div>
                    </div>
                    <p className="text-xs leading-5 text-muted-foreground">100만 항목 → 잎 5,000장 → 부모 32장 → 뿌리 1장</p>
                  </div>
                </div>
              ) : null}

              {step === 1 || step === 2 ? (
                <div className="grid min-h-[13rem] content-center gap-3 sm:gap-5">
                  <div className="mx-auto w-full max-w-sm border border-primary bg-background p-3 text-center">
                    <span className="text-[9px] font-bold text-muted-foreground">뿌리 · 경곗값</span>
                    <p className="mt-2 font-mono text-lg font-black">20 │ 40</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold text-muted-foreground">
                    <span>≤ 20</span><span className="text-primary">20 초과 40 이하</span><span>&gt; 40</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <Leaf label="잎 08" values={[4, 12, 20]} />
                    <Leaf label="잎 09" values={[21, 35, 39]} active />
                    <Leaf label="잎 10" values={[41, 52, 62, 70]} active={step === 2} />
                  </div>
                  <div className="border-y border-border py-3 text-center">
                    {step === 1 ? (
                      <p className="text-sm font-black">키 35 → 가운데 자식 → 잎 09에서 확인</p>
                    ) : (
                      <p className="text-sm font-black">35부터 읽기 → 이웃 10으로 이동 → 62까지 읽기</p>
                    )}
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid min-h-[13rem] grid-cols-1 content-center items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-5">
                  <Leaf label="삽입 전 · 용량 4" values={[10, 20, 30, 40]} />
                  <span className="text-center text-xl font-black text-primary">+ 25</span>
                  <Leaf label="정렬 뒤 · 초과" values={[10, 20, 25, 30, 40]} danger />
                  <p className="sm:col-span-3 border-y border-border py-3 text-center text-sm font-black">한 페이지를 넘었으므로 둘로 나눠야 한다.</p>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="grid min-h-[13rem] content-center gap-4 sm:gap-5">
                  <div className="mx-auto w-full max-w-sm border border-primary bg-background p-3 text-center">
                    <span className="text-[9px] font-bold text-muted-foreground">부모에서 새 잎으로 가는 길</span>
                    <p className="mt-2 font-mono text-lg font-black">… │ 25 │ …</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Leaf label="왼쪽 잎" values={[10, 20]} active />
                    <Leaf label="오른쪽 잎 · 경계 25" values={[25, 30, 40]} active />
                  </div>
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center text-xs font-bold text-muted-foreground">
                    <span>정렬 보존</span><span className="text-primary">오른쪽 →</span><span>같은 잎 깊이</span>
                  </div>
                </div>
              ) : null}

              {step === 5 ? (
                <>
                  <div className="grid min-h-[13rem] content-center gap-3 sm:hidden">
                    <div className="border border-border bg-background p-3">
                      <p className="text-[10px] font-bold text-primary">정상 복구 · 이웃과 함께 경계를 고침</p>
                      <div className="mt-3 grid grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] gap-2">
                        <div className="border border-rose-500/70 p-2 text-center">
                          <span className="block text-[9px] font-bold text-muted-foreground">부족한 쪽</span>
                          <strong className="mt-2 block border border-border py-2 font-mono text-xs">10</strong>
                        </div>
                        <div className="border border-border p-2 text-center">
                          <span className="block text-[9px] font-bold text-muted-foreground">이웃 쪽</span>
                          <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px font-mono text-xs font-bold">
                            {[20, 25, 30].map((value) => <span key={value} className="bg-background py-2">{value}</span>)}
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 border-t border-border pt-3 text-xs leading-5">이웃에서 빌리거나 합치고 부모의 경계도 고친다.</p>
                    </div>
                    <div className="border border-rose-500/70 bg-background p-3">
                      <p className="text-[10px] font-bold text-rose-600 dark:text-rose-300">실패 · 부모의 연결이 빠짐</p>
                      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-center">
                        <div className="border border-border px-2 py-3 font-mono text-xs">뿌리<br />25 없음</div>
                        <span className="font-black text-rose-600 dark:text-rose-300">×</span>
                        <div className="border border-rose-500/70 p-2">
                          <span className="block text-[9px] font-bold text-muted-foreground">새 잎</span>
                          <div className="mt-2 grid grid-cols-3 gap-px bg-border p-px font-mono text-xs font-bold">
                            {[25, 30, 40].map((value) => <span key={value} className="bg-background py-2">{value}</span>)}
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 border-t border-border pt-3 text-xs leading-5">새 잎을 저장했어도 뿌리에서 내려갈 길이 없으면 찾을 수 없다.</p>
                    </div>
                  </div>
                  <div className="hidden min-h-[13rem] grid-cols-2 content-center gap-px bg-border p-px sm:grid">
                    <div className="bg-background p-4">
                      <p className="text-[10px] font-bold text-primary">정상 삭제 복구</p>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <Leaf label="부족" values={[10]} danger />
                        <Leaf label="이웃" values={[20, 25, 30]} />
                      </div>
                      <p className="mt-4 border-t border-border pt-3 text-xs leading-5">이웃에서 빌리거나 합치고 부모의 경계도 고친다.</p>
                    </div>
                    <div className="bg-background p-4">
                      <p className="text-[10px] font-bold text-rose-600 dark:text-rose-300">길이 끊긴 페이지</p>
                      <div className="mt-4 border border-border p-3 text-center font-mono text-xs">뿌리 … 25 없음</div>
                      <p className="my-2 text-center text-rose-600 dark:text-rose-300">연결 끊김 ↓</p>
                      <Leaf label="새 잎 · 부모 연결 없음" values={[25, 30, 40]} danger />
                      <p className="mt-4 border-t border-border pt-3 text-xs leading-5">새 잎을 저장했어도 뿌리에서 내려갈 길이 없으면 찾을 수 없다.</p>
                    </div>
                  </div>
                </>
              ) : null}
            </section>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={NOTES.map((note, index) => (
            index === active
              ? <p key={index} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
              : <p key={index} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
          ))}
        />

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["예산", "조회", "범위", "넘침", "분할", "복구"]}
          playLabel="B+ 트리 내부 과정 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
