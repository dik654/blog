import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "첫 값 기록",
  "수정과 삭제",
  "정렬 파일 생성",
  "시점별 읽기",
  "안전하게 합치기",
  "밀린 일 제한",
] as const;

const NOTES = [
  "Put(A, 7)에 41번을 붙였다. 정렬 파일에 옮기기 전에 복구할 수 있도록 WAL에 적는다. 바로 읽고 쓸 수 있게 메모리 표에도 넣는다.",
  "Put(A, 9)@52와 Delete(A)@60을 새로 추가한다. 같은 키 A에 순번과 값의 종류가 다른 항목 세 개가 남는다.",
  "메모리 표가 차면 새 항목을 받지 않는다. 그때까지 모은 항목을 정렬해 L0의 파일에 옮긴다. 이 파일은 그대로 두고 다음 변경은 새 기록으로 남긴다.",
  "스냅숏 55는 55 이하 중 가장 최근인 A@52=9를 읽는다. 스냅숏 61은 A@60의 삭제 표시를 보고 값이 없다고 답한다.",
  "스냅숏 55를 보존하려고 파일을 합칠 때 A@60과 A@52를 남긴다. A@41과 더 오래된 A@12는 열려 있는 다른 스냅숏에서도 필요하지 않을 때만 지운다.",
  "입력이 80MB/s이고 처리량이 60MB/s이면 초당 20MB씩 밀린다. 남은 한도가 1,000MB라면 약 50초 뒤에 쓰기를 늦추거나 멈춰 읽기와 공간 비용이 더 커지는 일을 막는다.",
] as const;

const ENTRIES = [
  { sequence: 60, value: "삭제", introduced: 1, dropped: false },
  { sequence: 52, value: "9", introduced: 1, dropped: false },
  { sequence: 41, value: "7", introduced: 0, dropped: true },
  { sequence: 12, value: "2", introduced: 2, dropped: true },
] as const;

const SNAPSHOTS = [
  {
    label: "스냅숏 55",
    rule: "순번 55 이하 중 최댓값",
    result: "A = 9",
    selected: 52,
  },
  {
    label: "스냅숏 61",
    rule: "순번 61 이하 중 최댓값",
    result: "없음",
    selected: 60,
  },
] as const;

export default function LsmLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6000, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="키 하나를 쓰고 읽고 합치기"
      title="A의 값을 7에서 9로 바꾸고 지웠다. 두 시점의 답은 어떻게 다를까?"
      description="여섯 장면에서 키 A를 따라간다. 재생을 누르면 시작해 마지막 장면에서 멈춘다."
      note="순번 41·52·60과 A@12, 80·60MB/s, 1,000MB는 설명을 위한 가정이다. 실제 록스디비에서 한도나 성능을 측정해 얻은 값과 구분한다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-lsm-scene={active}
        tabIndex={0}
        role="group"
        aria-label="키 A를 변경하고 시점별로 읽은 뒤 파일을 합치는 과정과 쓰기가 지연되는 경우"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="LSM의 여섯 상태">
          {SCENES.map((label, index) => (
            <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}>
              <span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} />
              <span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span>
              <strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <section className="min-w-0 bg-background p-3 sm:p-4" aria-label="키 A의 내부 항목">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold text-muted-foreground">같은 사용자 키 A</p>
              <p className="font-mono text-[9px] text-muted-foreground">큰 순번부터</p>
            </div>
            <div className="mt-3 grid gap-px bg-border p-px">
              {ENTRIES.map((entry) => {
                const visible = active >= entry.introduced;
                const compactedAway = active >= 4 && entry.dropped;
                return (
                  <div
                    key={entry.sequence}
                    className={`grid grid-cols-[3.5rem_minmax(0,1fr)_4rem] items-center gap-2 bg-background px-3 py-2.5 transition-opacity ${visible ? "opacity-100" : "opacity-20"}`}
                  >
                    <strong className="font-mono text-xs">A@{entry.sequence}</strong>
                    <span className={`break-keep text-xs ${entry.value === "삭제" ? "font-bold text-rose-600 dark:text-rose-300" : "text-muted-foreground"}`}>
                      {entry.value === "삭제" ? "삭제 표시" : `값 ${entry.value}`}
                    </span>
                    <span className="text-right text-[9px] font-bold text-muted-foreground">
                      {compactedAway ? "제거 가능" : active >= 2 ? "파일" : "표"}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="min-h-64 min-w-0 bg-background p-3 sm:p-4" aria-label="현재 저장 상태와 읽기 결과">
            {active <= 2 ? (
              <div className="grid gap-px bg-border p-px">
                <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 bg-background px-3 py-3">
                  <strong className="text-xs">WAL</strong>
                  <span className="break-keep text-xs leading-5 text-muted-foreground">
                    {active === 0 ? "A@41 기록" : active === 1 ? "A@41·52·60 기록" : "파일로 옮긴 뒤 회수 조건 확인"}
                  </span>
                </div>
                <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 bg-background px-3 py-3">
                  <strong className="text-xs">Memtable</strong>
                  <span className="break-keep text-xs leading-5 text-muted-foreground">
                    {active < 2 ? "쓰기와 최신 읽기에 참여" : "동결한 뒤 새 표로 교체"}
                  </span>
                </div>
                <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 bg-background px-3 py-3">
                  <strong className="text-xs">L0 SST</strong>
                  <span className="break-keep text-xs leading-5 text-muted-foreground">
                    {active < 2 ? "아직 없음" : "A@60·52·41이 정렬 파일에 고정"}
                  </span>
                </div>
              </div>
            ) : null}

            {active === 3 ? (
              <div className="grid gap-px bg-border p-px">
                {SNAPSHOTS.map((snapshot) => (
                  <div key={snapshot.label} className="bg-background px-3 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <strong className="text-xs">{snapshot.label}</strong>
                      <span className="font-mono text-[10px] font-bold text-primary">A@{snapshot.selected}</span>
                    </div>
                    <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{snapshot.rule}</p>
                    <p className="mt-2 text-sm font-black">{snapshot.result}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {active === 4 ? (
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-muted-foreground">L0 + L1 다중 병합</p>
                <div className="grid grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] items-center gap-2">
                  <div className="border-y border-border py-3 text-center text-xs font-bold">60 · 52 · 41 · 12</div>
                  <span className="text-center text-muted-foreground" aria-hidden>→</span>
                  <div className="border-y border-primary py-3 text-center text-xs font-black text-primary">60 · 52</div>
                </div>
                <p className="break-keep text-xs leading-5 text-muted-foreground">스냅숏 55와 현재의 읽기에 필요한 두 항목을 남긴다. 더 오래된 스냅숏이 열려 있다면 지울 수 있는 항목이 달라진다.</p>
              </div>
            ) : null}

            {active === 5 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-px bg-border p-px text-center">
                  <div className="bg-background px-2 py-3"><span className="block text-[9px] text-muted-foreground">입력</span><strong className="mt-1 block text-sm">80 MB/s</strong></div>
                  <div className="bg-background px-2 py-3"><span className="block text-[9px] text-muted-foreground">처리</span><strong className="mt-1 block text-sm">60 MB/s</strong></div>
                  <div className="bg-background px-2 py-3"><span className="block text-[9px] text-muted-foreground">증가</span><strong className="mt-1 block text-sm text-rose-600 dark:text-rose-300">+20 MB/s</strong></div>
                </div>
                <div className="border-y border-border py-4 text-center">
                  <p className="font-mono text-xs">1,000 MB ÷ 20 MB/s = 50 s</p>
                  <p className="mt-2 text-sm font-black">한도 도달 → 쓰기 지연 또는 중단</p>
                </div>
              </div>
            ) : null}
          </section>
        </div>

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
          controlLabels={["기록", "변경", "저장", "읽기", "병합", "압력"]}
          playLabel="LSM 내부 과정 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
