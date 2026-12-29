import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "파일 연결",
  "100번 읽기",
  "새 경로 준비",
  "101번 공개",
  "두 시점의 값",
  "R1 뒤 회수",
] as const;

const NOTES = [
  "mmap은 파일의 위치와 프로그램의 가상 주소를 연결한다. 42가 RAM에 없으면 페이지 폴트가 나서 저장 장치를 읽을 수 있다. 연결한 크기와 실제 메모리(RSS), 입출력은 따로 살핀다.",
  "R1은 메타데이터에서 100번과 뿌리 1을 고르고 읽기 작업 목록에 그 시점을 등록한다. 이후에는 같은 경로로 조회한다.",
  "101번은 R1이 보는 잎 42를 덮지 않는다. 잎 52와 가지 18, 뿌리 2를 새로 만들고 아직 공개하지 않는다.",
  "기록을 확정할 조건을 갖춘 뒤 메타데이터에 101번과 뿌리 2를 공개한다. 정전 뒤에도 남는지는 동기화 설정과 파일 시스템, 장치의 동작에 달려 있다.",
  "101번이 공개된 뒤에 시작한 R2는 뿌리 2에서 읽는다. 먼저 시작한 R1은 뿌리 1에서 계속 읽는다. 같은 파일에서 두 시점의 값을 각각 읽을 수 있다.",
  "R1이 볼 수 있는 페이지는 R1이 끝날 때까지 보존한다. 가장 먼저 읽기 시작한 쪽이 끝나면 그동안 경로에서 빠진 페이지 중 다시 쓸 수 있는 것이 생긴다.",
] as const;

const Page = ({
  id,
  label,
  state = "plain",
}: {
  id: string;
  label: string;
  state?: "plain" | "old" | "new" | "retired";
}) => {
  const tone = state === "new"
    ? "border-primary text-primary"
    : state === "retired"
      ? "border-dashed border-amber-500/70 text-amber-700 dark:text-amber-300"
      : state === "old"
        ? "border-foreground/45"
        : "border-border text-muted-foreground";

  return (
    <div className={`min-w-0 border bg-background px-0.5 py-2 sm:px-2 text-center ${tone}`}>
      <span className="block font-mono text-[9px] font-black">p{id}</span>
      <strong className="mt-1 block break-keep text-[10px] leading-4">{label}</strong>
    </div>
  );
};

const Path = ({ generation, current }: { generation: 100 | 101; current?: boolean }) => {
  const old = generation === 100;
  return (
    <div className={`border bg-background p-3 ${current ? "border-primary" : "border-border"}`}>
      <div className="flex items-center justify-between gap-2">
        <strong className="text-xs">txid {generation}</strong>
        <span className="text-[9px] font-bold text-muted-foreground">{old ? "기존 경로" : "새 경로"}</span>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1">
        <Page id={old ? "1" : "2"} label="뿌리" state={old ? "old" : "new"} />
        <span aria-hidden className="text-center text-xs text-muted-foreground">→</span>
        <Page id={old ? "8" : "18"} label="가지" state={old ? "old" : "new"} />
        <span aria-hidden className="text-center text-xs text-muted-foreground">→</span>
        <Page id={old ? "42" : "52"} label={old ? "A=old" : "A=new"} state={old ? "old" : "new"} />
      </div>
    </div>
  );
};

export default function MdbxGenerationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6800, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="키 A를 읽는 두 시점"
      title="R1은 그대로 읽고 R2는 새 뿌리에서 시작한다"
      description="A의 값을 한 번 바꾼다. 파일을 연결하고 바뀐 경로를 복사한 뒤 새 뿌리를 공개한다. 예전 페이지를 회수할 때도 살펴본다."
      note="페이지와 트랜잭션 번호는 예시에 붙인 이름이다. 실제 페이지 형식과 기록을 확정하는 절차는 libmdbx 판본과 동기화 설정에 따른다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-mdbx-generation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="MDBX가 파일을 읽고 바뀐 경로를 복사한 뒤 새 뿌리를 공개하고 예전 페이지를 회수하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="MDBX에서 새 세대로 넘어가는 여섯 단계">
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
            <section key={label} className="mt-3 min-h-[19rem] border border-border bg-background p-3 sm:min-h-[17rem] sm:p-5" aria-label="지금 읽고 쓰는 작업과 페이지의 상태">
              {step === 0 ? (
                <div className="grid min-h-[14rem] content-center gap-4 sm:grid-cols-[minmax(0,0.85fr)_auto_minmax(0,1.15fr)] sm:items-center">
                  <div className="border-y border-border py-4">
                    <p className="text-[9px] font-bold text-muted-foreground">파일 안의 위치</p>
                    <div className="mt-3 grid grid-cols-4 gap-px bg-border p-px">
                      {["meta", "p1", "p8", "p42"].map((page) => <span key={page} className="bg-background px-1 py-3 text-center font-mono text-[10px] font-bold">{page}</span>)}
                    </div>
                  </div>
                  <span className="hidden text-lg font-black text-primary sm:block">⇄</span>
                  <div className="border-y border-border py-4">
                    <p className="text-[9px] font-bold text-muted-foreground">프로그램의 가상 주소</p>
                    <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px text-center text-xs">
                      <div className="bg-background p-3"><strong className="block">주소 범위</strong><span className="mt-1 block text-[10px] text-muted-foreground">파일 위치와 연결</span></div>
                      <div className="bg-background p-3"><strong className="block">메모리 점유</strong><span className="mt-1 block text-[10px] text-muted-foreground">주로 읽은 부분</span></div>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">42가 메모리에 없으면 저장 장치를 읽을 수 있다.</p>
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div className="grid min-h-[14rem] content-center gap-3 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] sm:items-center">
                  <div className="border border-primary p-4 text-center">
                    <span className="text-[9px] font-bold text-muted-foreground">읽기 R1</span>
                    <strong className="mt-2 block text-xl">txid 100</strong>
                    <p className="mt-2 text-xs text-muted-foreground">읽는 시점을 등록</p>
                  </div>
                  <div className="space-y-3">
                    <div className="border-y border-border py-3 text-center"><span className="text-[9px] text-muted-foreground">선택한 정보</span><strong className="ml-2 font-mono text-sm">100번 · 뿌리 1</strong></div>
                    <Path generation={100} current />
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid min-h-[14rem] content-center gap-3 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-[9px] font-bold text-muted-foreground">R1이 계속 읽는 경로</p>
                    <Path generation={100} />
                  </div>
                  <div>
                    <p className="mb-2 text-[9px] font-bold text-primary">쓰기 101 · 공개 전</p>
                    <Path generation={101} current />
                  </div>
                  <p className="sm:col-span-2 border-y border-border py-3 text-center text-xs font-bold">잎 52, 가지 18, 뿌리 2 순서로 새로 만든다. 42는 덮지 않는다.</p>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid min-h-[14rem] content-center gap-4">
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-5">
                    <div className="border border-border p-3 text-center"><span className="text-[9px] text-muted-foreground">공개 전</span><strong className="mt-2 block font-mono text-sm">100번 · 뿌리 1</strong></div>
                    <span className="font-black text-primary">→</span>
                    <div className="border border-primary p-3 text-center"><span className="text-[9px] text-muted-foreground">공개 뒤</span><strong className="mt-2 block font-mono text-sm text-primary">101번 · 뿌리 2</strong></div>
                  </div>
                  <Path generation={101} current />
                  <div className="grid grid-cols-3 gap-px bg-border p-px text-center text-[10px] leading-4">
                    <div className="bg-background p-2">새 페이지</div><div className="bg-background p-2">시작점 공개</div><div className="bg-background p-2">장치에 보존</div>
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="grid min-h-[14rem] content-center gap-3 sm:grid-cols-2">
                  <div className="border border-border p-3">
                    <p className="text-[10px] font-bold">R1 · 먼저 시작</p>
                    <p className="mt-1 text-[9px] text-muted-foreground">100번 · 뿌리 1 유지</p>
                    <div className="mt-3"><Path generation={100} current /></div>
                  </div>
                  <div className="border border-primary p-3">
                    <p className="text-[10px] font-bold">R2 · 101번 공개 뒤에 시작</p>
                    <p className="mt-1 text-[9px] text-muted-foreground">101번 · 뿌리 2 선택</p>
                    <div className="mt-3"><Path generation={101} current /></div>
                  </div>
                </div>
              ) : null}

              {step === 5 ? (
                <div className="grid min-h-[14rem] content-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center">
                  <div className="border border-amber-500/70 p-3">
                    <p className="text-[10px] font-bold text-amber-700 dark:text-amber-300">R1이 읽는 동안</p>
                    <div className="mt-3 grid grid-cols-3 gap-2"><Page id="1" label="뿌리" state="retired" /><Page id="8" label="가지" state="retired" /><Page id="42" label="A=old" state="retired" /></div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">새 경로에서는 빠졌어도 R1이 볼 수 있어 다시 쓰지 않는다.</p>
                  </div>
                  <span className="hidden font-black text-primary sm:block">R1 종료 →</span>
                  <div className="border border-primary p-3">
                    <p className="text-[10px] font-bold text-primary">가장 오래된 읽기도 101번 이상</p>
                    <div className="mt-3 grid grid-cols-3 gap-2"><Page id="1" label="재사용 후보" state="new" /><Page id="8" label="재사용 후보" state="new" /><Page id="42" label="재사용 후보" state="new" /></div>
                    <p className="mt-3 text-xs leading-5 text-muted-foreground">회수할 수 있는 페이지를 다음 쓰기 작업에 돌려준다.</p>
                  </div>
                </div>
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
          controlLabels={["연결", "R1", "복사", "공개", "공존", "회수"]}
          playLabel="MDBX 세대 전환 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
