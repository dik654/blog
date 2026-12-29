import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["원본 보존", "파일에 복사", "색인 복사", "V2 전환", "단계별 재시작", "채택 판단"] as const;
const NOTES = [
  "V1의 MDBX와 기존 정적 파일, RocksDB 디렉터리를 같은 시점에 보존한다. 체인의 끝 블록 번호와 해시, 실행 파일과 설정도 같은 실행 번호로 남긴다. 대조하거나 되돌릴 때 이 묶음을 쓴다.",
  "계정과 저장 공간의 변경 내역을 복사한다. 다음으로 영수증을 정적 파일에 옮기는 경우를 보자. 구간별 블록 범위와 검사합, 중단한 시점을 기록한다.",
  "거래 해시로 번호를 찾는 색인과 계정 및 저장 공간의 이력 색인을 RocksDB로 옮긴다. 묶음을 쓰는 도중에 멈춘 뒤 색인과 MDBX의 처리 지점이 어떻게 맞춰지는지 확인한다.",
  "자료를 옮긴 뒤에 저장 설정을 V2로 바꾼다. MDBX에서 예전 표를 비우고 공간을 정리한다. 노드를 다시 시작해 남은 자료를 만든다.",
  "각 단계의 직전과 중간, 직후에 시험용 프로그램을 종료한다. 다시 시작하면 정상 완료나 안전한 재개, 이유가 명확한 실패 중 하나여야 한다. 서로 다른 시점의 자료를 섞어 보여 주면 기각한다.",
  "같은 체인에서 조회 결과와 상태 루트, 이력을 대조한다. 재시작과 복구까지 확인한 경우에만 시간과 공간, 조회 시간을 비교한다. 측정 전에는 제안 단계다.",
] as const;

const Phase = ({ title, state, tone = "plain" }: { title: string; state: string; tone?: "plain" | "active" | "done" | "warn" }) => {
  const style = tone === "active" ? "border-primary text-primary" : tone === "warn" ? "border-amber-500/70 text-amber-700 dark:text-amber-300" : tone === "done" ? "border-primary/40" : "border-border text-muted-foreground";
  return <div className={`border bg-background p-3 ${style}`}><strong className="block break-words text-xs">{title}</strong><span className="mt-2 block break-keep text-[10px] leading-4">{state}</span></div>;
};

export default function RethStorageMigrationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6800, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame eyebrow="V1에서 V2로 옮기는 시험" title="어느 단계에서 멈춰도 같은 체인으로 돌아오는지 확인한다" description="복사와 버전 변경, 표 정리와 재구성 단계마다 복구 방법을 확인한다." note="진행 상황은 시험 방법을 설명하는 예다. 대상 환경의 시간과 용량, 복구 결과는 아직 측정하지 않았다." canvasClassName="px-2 py-2 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only data-reth-migration-scene={active} tabIndex={0} role="group" aria-label="Reth의 저장 방식을 V1에서 V2로 옮기고 단계별 중단과 복구를 확인하는 과정" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">{SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}</div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[20rem] border border-border bg-background p-3 sm:min-h-[17rem] sm:p-5">
              {step === 0 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid gap-3 sm:grid-cols-2"><Phase title="V1 대조 자료" state="MDBX 사본과 끝 번호, 해시와 조회 요약값" tone="active" /><Phase title="복구용 묶음" state="실행 파일과 설정, 세 저장소" tone="active" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">자료는 사본에서만 옮긴다. 원본은 읽기 전용으로 보존한다.</p></div> : null}
              {step === 1 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Phase title="계정 변경 내역" state="정적 파일에 구간 복사" tone="done" /><Phase title="저장 공간 변경 내역" state="정적 파일에 구간 복사" tone="active" /><Phase title="영수증" state="다음 단계" /><Phase title="StorageSettings" state="아직 V1" /></div><p className="text-center text-xs text-muted-foreground">블록 범위와 행 수, 검사합과 중단 지점 기록</p></div> : null}
              {step === 2 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr]"><Phase title="원본 MDBX" state="거래 해시와 이력 표" tone="done" /><span className="hidden self-center font-black text-primary sm:block">묶어서 →</span><div className="grid gap-2"><Phase title="RocksDB" state="거래 해시와 번호" tone="done" /><Phase title="RocksDB" state="계정과 저장 공간 이력" tone="active" /></div></div><p className="border-y border-border py-3 text-center text-xs font-bold">RocksDB의 색인과 MDBX의 단계별 처리 지점을 대조한다.</p></div> : null}
              {step === 3 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4"><Phase title="01 · 설정" state="V1 → V2" tone="done" /><Phase title="02 · 비우기" state="옮긴 뒤 정리할 표" tone="active" /><Phase title="03 · 압축" state="MDBX 공간 정리" /><Phase title="04 · 재구성" state="남은 자료 생성" /></div><p className="border-y border-primary/50 py-3 text-center text-xs font-bold text-primary">복사 뒤에 버전을 바꾼다. 표를 정리한 뒤에는 사본이 있어야 그대로 복원할 수 있다.</p></div> : null}
              {step === 4 ? <div className="grid min-h-[14rem] content-center gap-4"><div className="grid grid-cols-3 gap-2"><Phase title="직전 종료" state="같은 단계에서 시작할 수 있는지 확인" tone="done" /><Phase title="도중 종료" state="안전한 재개 또는 명시적인 실패" tone="warn" /><Phase title="직후 종료" state="다음 단계로 갈 수 있는지 확인" tone="done" /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center"><strong className="border border-amber-500/70 p-3 text-xs">다른 시점이 섞임</strong><span className="font-black text-primary">→</span><strong className="border border-primary p-3 text-xs">요청 중단과 사본 보존, 복구</strong></div></div> : null}
              {step === 5 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">{[["정합성", "끝과 루트, 행"], ["복구", "재시작과 복원"], ["비용", "시간과 공간"], ["서비스", "조회 p99와 중단"]].map(([a,b]) => <div key={a} className="bg-background p-3"><span className="text-[9px] text-muted-foreground">{a}</span><strong className="mt-1 block text-xs">{b}</strong></div>)}</div><div className="grid grid-cols-3 gap-px bg-border p-px"><Phase title="판정" state="제안" /><Phase title="채택" state="모든 시험과 목표 충족" tone="active" /><Phase title="되돌리기" state="같은 시점의 사본" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">한 실행 번호로 기록표와 원자료, 대조 결과와 복구 내역을 연결한다.</p></div> : null}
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
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["보존", "파일", "색인", "전환", "재시작", "판단"]} playLabel="Reth의 저장 방식 변경 시험 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
