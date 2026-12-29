import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["거래 도착", "검증", "서브풀", "후보 선택", "새 블록", "재분류"] as const;
const NOTES = [
  "RPC나 P2P로 Alice의 T7과 T8, Bob의 T4가 들어왔다. 서명한 거래를 대기열에서 받더라도 기준 체인의 블록에는 아직 포함되지 않았다.",
  "우선 거래 자체와 포크, 크기와 가스 조건을 본다. 다음으로 보낸 사람의 최신 순번과 잔액, 바이트코드를 읽는다. 규칙 위반과 조회 오류는 원인이 달라도 둘 다 대기열에 넣지 않는다.",
  "Alice의 다음 순번은 7이다. T7의 한도 40 gwei는 기본 수수료 42 gwei에 못 미쳐 BaseFee에서 기다린다. T8은 T7 때문에 Queued에 들어간다. 조건을 갖춘 Bob의 T4는 Pending이다.",
  "기본 수수료가 40 gwei 이하로 내려가면 T7이 후보가 될 수 있다. 먼저 Alice의 T7과 Bob의 T4가 실제로 낼 팁을 비교한다. T8은 T7을 내보낸 뒤에야 후보가 된다.",
  "새 기준 블록에 T7이 들어가면 대기열에서 뺀다. Alice의 순번과 잔액, 다음 기본 수수료와 블롭 수수료에 맞춰 T8을 다시 분류한다. 수수료가 바뀌면 실행 가능 여부도 달라진다.",
  "기준 체인이 바뀌면 새 갈래의 계정 상태와 포함된 거래를 먼저 반영한다. 이전 갈래에만 있던 T7은 현재 상태에서 다시 검사한다. 블롭 거래라면 첨부 자료도 확인한다.",
] as const;

function Cell({ title, body, tone = "plain" }: { title: string; body: string; tone?: "plain" | "active" | "warn" }) {
  const style = tone === "active" ? "border-primary text-primary" : tone === "warn" ? "border-amber-500/70 text-amber-700 dark:text-amber-300" : "border-border";
  return <div className={`min-w-0 border bg-background p-3 ${style}`}><strong className="block break-keep text-xs">{title}</strong><span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground">{body}</span></div>;
}

export default function RethTxpoolLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7600, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="Alice의 T7과 T8, Bob의 T4"
      title="거래를 검사하고 후보를 고른 뒤 체인이 바뀌면 다시 분류한다"
      description="지금은 기다려야 하는 T7이 언제 후보가 되고 블록에 실린 뒤에는 어떻게 되는지 따라간다."
      note="순번 7과 기본 수수료가 42 gwei에서 40 gwei 이하로 내리는 상황은 설명을 위한 예다. 분류 규칙과 처리 순서는 Reth v2.8.1에서 확인했다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-txpool-scene={active}
        tabIndex={0}
        role="group"
        aria-label="거래를 검사해 대기 위치를 정하고 블록 후보로 보낸 뒤 체인이 바뀌면 다시 검사한다."
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">
          {SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}
        </div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[22rem] border border-border bg-background p-3 sm:min-h-[18rem] sm:p-5">
              {step === 0 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-3 gap-2"><Cell title="Alice · T7" body="순번 7 · 한도 40" tone="active" /><Cell title="Alice · T8" body="순번 8 · T7 다음" /><Cell title="Bob · T4" body="순번 4 · 다른 사람" /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"><Cell title="RPC · P2P" body="서명한 거래 접수" /><span className="font-black text-primary">→</span><Cell title="TXPOOL" body="아직 블록에 들지 않음" tone="warn" /></div></div> : null}
              {step === 1 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid gap-2 sm:grid-cols-2"><Cell title="거래 자체" body="종류와 포크, 크기, 가스, 수수료, 체인" /><Cell title="계정 상태" body="순번과 잔액, 코드와 블롭" /></div><div className="grid grid-cols-3 gap-2"><Cell title="VALID" body="조건과 함께 분류" tone="active" /><Cell title="INVALID" body="거래 규칙 위반" tone="warn" /><Cell title="ERROR" body="상태 조회 실패" tone="warn" /></div></div> : null}
              {step === 2 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Cell title="PENDING" body="Bob의 T4 · 실행 가능" tone="active" /><Cell title="BASEFEE" body="T7 · 40 < 42" tone="warn" /><Cell title="QUEUED" body="T8 · 앞 거래 대기" /><Cell title="BLOB" body="수수료나 앞 거래 대기" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">통과한 거래도 기다릴 수 있다. 그 이유는 비트로 남긴다.</p></div> : null}
              {step === 3 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"><Cell title="맨 앞 거래" body="기본 수수료 ≤ 40 · Alice T7과 Bob T4" tone="active" /><span className="font-black text-primary">→</span><Cell title="우선순위" body="실제 팁 비교" /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"><Cell title="T7 내보내기" body="블록을 구성할 후보" /><span className="font-black text-primary">→</span><Cell title="T8 차례" body="Alice의 순번 8" tone="active" /></div></div> : null}
              {step === 4 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-3 gap-2"><Cell title="블록 포함" body="대기열에서 T7 제거" /><Cell title="계정" body="Alice 순번 7 → 8" tone="active" /><Cell title="다음 블록" body="두 수수료 갱신" /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3"><Cell title="이전 T8" body="T7 다음" /><span className="font-black text-primary">→</span><Cell title="이후 T8" body="첫 후보로 재검사" tone="active" /></div></div> : null}
              {step === 5 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-2"><Cell title="새 갈래" body="새로 포함된 거래와 계정부터 반영" tone="active" /><Cell title="빠진 T7" body="예전 판정 대신 재검사" tone="warn" /></div><div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2"><Cell title="복원" body="거래와 첨부 자료" /><span className="font-black text-primary">→</span><Cell title="재검증" body="외부 거래처럼" /><span className="font-black text-primary">→</span><Cell title="재분류" body="현재 순번과 수수료, 잔액" tone="active" /></div></div> : null}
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
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["접수", "검증", "분류", "선택", "새 블록", "재분류"]} playLabel="거래 생명주기 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
