import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["목표와 출발점", "처리 순서", "범위 계산", "결과와 진도 저장", "다음 단계", "되돌리기"] as const;
const NOTES = [
  "99번까지 저장한 노드가 100번부터 250번까지를 채운다. 남은 151개 블록을 한 번에 처리하기 어려워 단계별로 범위를 나눠 처리한다고 하자.",
  "먼저 입력을 모으고 거래를 실행해 상태 루트를 확인한다. 그런 다음 색인을 만들고 오래된 자료를 정리한다. 뒤 단계는 앞 단계가 저장한 자료를 쓴다.",
  "99번까지 마쳤고 목표가 250번이다. 64개씩 끊으면 100번부터 163번까지, 164번부터 227번까지, 마지막으로 228번부터 250번까지다.",
  "처리한 결과와 163이라는 진행 지점을 같은 트랜잭션에 적고 한꺼번에 확정한다. 메모리에서만 계산한 번호를 저장 지점으로 쓸 수는 없다.",
  "최대 블록 번호를 따로 정하지 않으면 앞 단계가 저장한 지점이 다음 단계의 목표가 된다. 본문을 227번까지 받았어도 보낸 사람은 180번까지만 확인했을 수 있다.",
  "공통 조상 140번으로 돌아갈 때는 뒤 단계부터 결과와 진행 지점을 되돌린다. 그림에서는 조회와 보관을 생략했다. 실제로는 Finish부터 거꾸로 처리한다. 복구를 마치면 새 갈래에서 다시 시작한다.",
] as const;

function Cell({ title, body, active = false, warn = false }: { title: string; body: string; active?: boolean; warn?: boolean }) {
  const tone = active ? "border-primary text-primary" : warn ? "border-amber-500/70 text-amber-700 dark:text-amber-300" : "border-border";
  return <div className={`min-w-0 border bg-background p-3 ${tone}`}><strong className="block break-keep text-xs">{title}</strong><span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground">{body}</span></div>;
}

export default function RethPipelineViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7200, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame eyebrow="99번부터 250번까지" title="단계마다 처리한 결과와 진행 지점을 함께 저장한다" description="한 단계에서 저장한 블록 번호가 다음 단계의 목표가 되는 경우와 기준 체인이 바뀌어 되돌리는 경우를 살펴본다." note="99와 250, 64는 설명을 위한 값이다. 단계의 순서와 실행, 진행 지점 저장, 확정과 복구 순서는 Reth v2.8.1에서 확인했다." canvasClassName="px-2 py-2 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only data-reth-pipeline-scene={active} tabIndex={0} role="group" aria-label="과거 블록을 묶음 단위로 처리하고 진행 지점을 저장한 뒤 필요하면 역순으로 되돌린다." onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">{SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}</div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[22rem] border border-border bg-background p-3 sm:min-h-[18rem] sm:p-5">
              {step === 0 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"><Cell title="저장 지점" body="마지막으로 저장한 99번" active /><span className="font-black text-primary">→</span><Cell title="동기화 목표" body="목표는 250번" active /></div><p className="border-y border-border py-3 text-center text-xs font-bold">다음은 100번 · 남은 범위 100…250</p></div> : null}
              {step === 1 ? <div className="grid min-h-[15rem] content-center gap-2"><div className="grid grid-cols-2 gap-2 lg:grid-cols-4"><Cell title="입력 확보" body="ERA1? → Headers → Bodies" active /><Cell title="거래 실행" body="Senders → Execution → sender prune" /><Cell title="상태 루트 계산" body="Merkle unwind → account/storage hashing → Merkle execute" /><Cell title="조회와 보관" body="Tx lookup → history → prune → finish" /></div><p className="border-y border-primary/40 py-3 text-center text-xs font-bold text-primary">최대 번호가 따로 없으면 앞 단계의 진도가 다음 단계의 목표다</p></div> : null}
              {step === 2 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-3 gap-2"><Cell title="첫 묶음" body="100..163 · 64개" active /><Cell title="둘째 묶음" body="164..227 · 64개" /><Cell title="셋째 묶음" body="228..250 · 23개" /></div><div className="border-y border-border py-3 text-center font-mono text-xs">start = 99 + 1 · end = min(250, 99 + 64) = 163</div></div> : null}
              {step === 3 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]"><Cell title="실행" body="100…163 결과 기록" /><span className="hidden self-center font-black text-primary sm:block">→</span><Cell title="진도 기록" body="163번" active /><span className="hidden self-center font-black text-primary sm:block">→</span><Cell title="확정" body="같은 트랜잭션" active /></div><p className="border-y border-border py-3 text-center text-xs font-bold">확정 전 종료 → 결과와 진행 지점 모두 미공개</p></div> : null}
              {step === 4 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Cell title="Headers" body="250번까지" /><Cell title="Bodies" body="227번까지" active /><Cell title="Senders" body="목표 227 · 현재 180" /><Cell title="Execution" body="목표 180 · 현재 163" /></div><p className="border-y border-primary/40 py-3 text-center text-xs font-bold text-primary">각 단계는 앞 단계에서 확보한 자료를 쓴다</p></div> : null}
              {step === 5 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-2 gap-2 sm:grid-cols-5"><Cell title="Merkle" body="250 → 140" warn /><Cell title="Execution" body="250 → 140" warn /><Cell title="Senders" body="250 → 140" /><Cell title="Bodies" body="250 → 140" /><Cell title="Headers" body="250 → 140" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">뒤에서부터 복구 지점을 저장하고 새 갈래를 실행한다</p></div> : null}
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
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["출발", "순서", "범위", "저장", "전달", "복구"]} playLabel="동기화 과정 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
