import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["요청 고정", "상태 선택", "읽기 순서", "변경분 확인", "키별 조회", "결과 구분"] as const;
const NOTES = [
  "블록 1,000의 해시 H1000에서 계정 A와 저장 칸 K의 값을 찾는다. 메모리와 디스크에서 읽는 값, 그동안 바뀐 값은 같은 해시를 기준으로 한다.",
  "최신과 과거, 대기 중인 상태를 구분한다. H1000이 메모리에 남아 있으면 해당 블록의 상태를 쓴다. 없다면 디스크의 이력에서 찾아본다.",
  "범위를 읽을 때는 메모리에서 기준 체인의 끝을 먼저 정하고 디스크의 스냅숏을 연다. 반대로 하면 블록을 디스크로 옮기는 동안 빠진 구간이 생길 수 있다.",
  "H1000까지 실행한 결과를 디스크에서 읽은 값에 반영한다. 디스크에는 995까지만 있고 996부터 1,000까지 메모리에 남아 있어도 같은 블록을 기준으로 읽을 수 있다.",
  "계정 A의 잔액은 디스크의 10보다 실행 결과의 7을 우선한다. 저장 칸 K에 해당하는 변경 기록이 없으면 이력이나 같은 시점에 맞춘 디스크의 상태 표에서 5를 읽는다.",
  "A의 잔액 7과 K의 값 5는 H1000까지 실행한 뒤의 값이다. 이력을 이미 지웠거나 필요한 변경 내역이 빠진 경우는 오류로 알린다.",
] as const;

function Box({ label, value, detail, active = false }: { label: string; value: string; detail: string; active?: boolean }) {
  return <div className={`min-w-0 border bg-background p-3 ${active ? "border-primary" : "border-border"}`}><span className="text-[9px] font-bold text-muted-foreground">{label}</span><strong className={`mt-2 block break-keep [overflow-wrap:anywhere] text-sm ${active ? "text-primary" : ""}`}>{value}</strong><p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p></div>;
}

export default function RethProviderReadViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6800, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame eyebrow="H1000의 상태 조회" title="같은 블록에서 바뀐 값과 디스크에 남은 값을 읽는다" description="아직 모든 블록을 디스크에 쓰지 못했을 때 계정과 저장 칸을 같은 시점에서 읽는 과정을 따라간다." note="H1000과 995부터 1,000까지의 블록, 잔액은 예시다. 상태 선택과 읽기 순서는 Reth v2.8.1 소스에서 확인했다." canvasClassName="px-2 py-2 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only data-reth-provider-scene={active} tabIndex={0} role="group" aria-label="Reth에서 한 블록의 계정과 저장 칸을 메모리와 디스크에서 읽는 과정" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">{SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}</div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[22rem] border border-border bg-background p-3 sm:min-h-[18rem] sm:p-5">
              {step === 0 ? <div className="grid min-h-[15rem] content-center gap-3"><Box label="상태 조회" value="블록 해시 H1000" detail="계정 A와 저장 칸 K" active /><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{["번호 1,000", "해시 H1000", "계정 A", "저장 칸 K"].map((value) => <strong key={value} className="border border-border p-3 text-center text-xs">{value}</strong>)}</div></div> : null}
              {step === 1 ? <div className="grid min-h-[15rem] content-center gap-3 sm:grid-cols-3"><Box label="최신" value="기준 체인의 끝" detail="메모리 또는 디스크의 끝" /><Box label="지정한 블록" value="기준 체인 H1000" detail="메모리부터 찾고 이력을 확인" active /><Box label="대기 중" value="한 블록 더 실행" detail="없으면 최신 상태" /></div> : null}
              {step === 2 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center"><Box label="01 · 메모리" value="체인의 끝 고정" detail="996~1,000 보존" active /><span className="hidden font-black text-primary sm:block">→</span><Box label="02 · 디스크" value="읽는 시점 고정" detail="995까지 기록" active /></div><p className="border-y border-border py-3 text-center text-xs font-bold">메모리를 먼저 고정하면 디스크로 옮겨도 빈 구간이 없다.</p></div> : null}
              {step === 3 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr]"><Box label="디스크 범위" value="995까지" detail="읽기 전용 조회" /><span className="hidden self-center font-black text-primary sm:block">+</span><Box label="실행 중 변경분" value="996 → 1,000" detail="H1000에서 필요할 때 조회" active /></div><p className="border-y border-primary/50 py-3 text-center text-xs font-bold text-primary">블록 H1000을 실행한 뒤의 상태</p></div> : null}
              {step === 4 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid gap-3 sm:grid-cols-2"><Box label="계정 A" value="바뀐 잔액 7" detail="디스크의 10은 쓰지 않음" active /><Box label="저장 칸 K" value="변경 없음 → 5" detail="같은 시점의 자료로 조회" active /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center"><strong className="border border-border p-3 text-xs">실행 중 바뀐 기록이 있나?</strong><span className="font-black text-primary">→</span><strong className="border border-primary p-3 text-xs">있으면 그 값, 없으면 이력이나 상태 표</strong></div></div> : null}
              {step === 5 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-3 gap-px bg-border p-px"><Box label="기준 해시" value="H1000" detail="1,000 실행 뒤" active /><Box label="계정" value="A = 7" detail="실행 결과" active /><Box label="저장 칸" value="K = 5" detail="디스크에서 조회" active /></div><div className="grid grid-cols-2 gap-2"><Box label="값이 없는 경우" value="None 또는 0" detail="의미에 맞는 정상 결과" /><Box label="확인 불가" value="정리된 이력과 누락된 행" detail="오류로 구분" /></div></div> : null}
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
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["요청", "선택", "시점", "변경", "조회", "반환"]} playLabel="상태 조회 과정 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
