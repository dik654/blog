import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["조건 고정", "기준 기록", "저장 중단", "오류와 복구", "격리와 대조", "판정"] as const;
const NOTES = [
  "실험 번호마다 Reth v2.8.1의 소스 해시, 단계 구성과 삭제 설정, 시험 블록, 데이터베이스 사본과 장비 조건을 함께 적는다.",
  "기존 구현이 오류 없이 끝났을 때 각 단계가 남긴 결과의 요약값과 진행 지점, 상태 루트와 끝난 시점을 기준으로 삼는다.",
  "실행 전, 값을 기록한 뒤 확정하기 전, 확정 직후에 각각 프로그램을 멈춘다. 다시 켰을 때 결과와 진행 지점이 어긋나면 실패다.",
  "본문이 빠진 블록과 잘못된 발신자, 상태 루트 불일치를 시험한다. 250번에서 140번으로 되돌리는 경우도 본다. 오류가 뒤 단계로 넘어가거나 예전 갈래의 결과가 남으면 실패다.",
  "불일치가 보이면 새 프로그램의 동기화를 중지하고 데이터베이스와 단계별 진행 지점, 로그를 보존한다. 기준 사본이나 이전 프로그램으로 되돌린 뒤 전 범위를 다시 대조한다.",
  "결과 일치와 재시작, 이전 판본 복구를 확인한 경우에만 초당 블록 수와 CPU, 입출력, 복구 목표 시간을 비교한다. 대상 환경에서 측정하기 전까지는 제안 단계다.",
] as const;

function Cell({ title, body, tone = "plain" }: { title: string; body: string; tone?: "plain" | "active" | "warn" }) {
  const style = tone === "active" ? "border-primary text-primary" : tone === "warn" ? "border-amber-500/70 text-amber-700 dark:text-amber-300" : "border-border";
  return <div className={`min-w-0 border bg-background p-3 ${style}`}><strong className="block break-keep text-xs">{title}</strong><span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground">{body}</span></div>;
}

export default function RethPipelineValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7200, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame eyebrow="처리 중단과 복구 시험" title="같은 입력으로 중단 시점을 달리해 결과를 대조한다" description="저장 중이나 되돌리던 중 프로그램이 끝나면 재시작 뒤 결과와 진행 지점, 상태 루트가 기준과 맞는지부터 살핀다." note="실험 순서를 설명한 그림이다. 대상 환경에서 얻은 성능과 복구 시간 측정값은 아직 없다." canvasClassName="px-2 py-2 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only data-reth-pipeline-validation-scene={active} tabIndex={0} role="group" aria-label="Reth가 결과를 저장하거나 되돌릴 때 프로그램을 멈추고 다시 켜서 결과를 대조한다." onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">{SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}</div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[22rem] border border-border bg-background p-3 sm:min-h-[18rem] sm:p-5">
              {step === 0 ? <div className="grid min-h-[15rem] content-center gap-2 sm:grid-cols-3"><Cell title="소스" body="v2.8.1 · d763342…" tone="active" /><Cell title="단계" body="구성과 한도, 삭제 설정" tone="active" /><Cell title="사본" body="100…250번과 저장 자료" tone="active" /></div> : null}
              {step === 1 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Cell title="출력" body="표와 파일의 요약값" /><Cell title="진도" body="단계별 마지막 블록" /><Cell title="검사" body="상태 루트와 영수증" /><Cell title="순서" body="오류와 저장 확정" /></div><p className="border-y border-primary/40 py-3 text-center text-xs font-bold text-primary">기존 구현에서 얻은 기준 기록</p></div> : null}
              {step === 2 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-3 gap-2"><Cell title="A · 실행 전" body="진도 99" /><Cell title="B · 확정 전" body="아직 미공개" tone="warn" /><Cell title="C · 확정 직후" body="결과와 진도 163" tone="active" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">두 값 모두 99 또는 둘 다 163이어야 한다</p></div> : null}
              {step === 3 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid gap-2 sm:grid-cols-2"><Cell title="잘못된 입력" body="본문 누락, 발신자 오류, 다른 루트" tone="warn" /><Cell title="복구 250 → 140" body="역순 복구와 새 갈래 실행" tone="warn" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">첫 오류에서 진도를 멈추고 복구 뒤 140번 이후의 예전 결과가 0건인지 확인한다</p></div> : null}
              {step === 4 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-5">{[["발견", "불일치"], ["격리", "동기화 중단"], ["보존", "자료와 로그"], ["복구", "이전 상태"], ["재개", "전부 일치"]].map(([a,b], index) => <Cell key={a} title={a} body={b} tone={index === 0 ? "warn" : index === 4 ? "active" : "plain"} />)}</div><p className="text-center text-xs text-muted-foreground">운영 장비는 그대로 두고 격리한 사본에서만 시험한다</p></div> : null}
              {step === 5 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4"><Cell title="정확성" body="결과와 진도, 루트" /><Cell title="복구" body="재시작과 복귀" /><Cell title="비용" body="blocks/s·CPU·I/O" /><Cell title="서비스" body="복구 시간과 지연" /></div><div className="grid grid-cols-3 gap-px bg-border p-px"><Cell title="상태" body="제안" /><Cell title="채택" body="모든 조건 충족" tone="active" /><Cell title="기각" body="범위 불일치 1건" tone="warn" /></div></div> : null}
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
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["조건", "기준", "중단", "오류", "복구", "판정"]} playLabel="중단과 복구 시험 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
