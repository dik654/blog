import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["조건 고정", "기준 조회", "저장 중 조회", "체인과 이력", "격리와 복원", "도입 판단"] as const;
const NOTES = [
  "v2.8.1의 소스와 실행 파일, 저장 버전 V1 또는 V2, 이력을 정리한 지점과 부분 저장 설정, 시험용 체인과 장비 조건을 한 실행 번호에 기록한다.",
  "최신 상태와 메모리의 해시, 과거 해시, 대기 상태를 조회한다. 기준 구현에서 계정과 저장 칸, 루트와 증명, 정상적인 값 부재와 이력 정리 오류를 각각 기록한다.",
  "블록을 메모리에서 디스크로 옮기기 직전과 도중, 직후에 같은 구간과 해시를 지정해 조회한다. 두 곳 어디에서도 읽지 못하는 구간이 생기면 실패다.",
  "기준 체인이 바뀐 뒤에는 번호에 해당하는 새 해시로 찾는다. 예전 해시를 직접 요청하면 지원 범위에 따라 값이나 오류가 나온다. 이력을 정리한 지점 앞뒤도 시험한다.",
  "다른 시점의 값이 섞이거나 잘못된 None이 돌아오면 시험 대상에서 요청 처리를 멈춘다. 두 곳의 진행 지점과 원자료를 보존한다. 이전 프로그램과 사본으로 복원하거나 재구성한 뒤 모든 조회 결과를 대조한다.",
  "정확성과 재시작, 복구를 확인한 실행끼리 지연 시간과 CPU, 입출력과 캐시 비용을 비교한다. 측정 전에는 제안 단계다.",
] as const;

function Cell({ title, body, tone = "plain" }: { title: string; body: string; tone?: "plain" | "active" | "warn" }) {
  const style = tone === "active" ? "border-primary text-primary" : tone === "warn" ? "border-amber-500/70 text-amber-700 dark:text-amber-300" : "border-border";
  return <div className={`min-w-0 border bg-background p-1.5 sm:p-3 ${style}`}><strong className="block break-keep text-xs">{title}</strong><span className="mt-2 block break-keep [overflow-wrap:anywhere] text-[10px] leading-4 text-muted-foreground">{body}</span></div>;
}

export default function RethProviderValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6800, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame eyebrow="상태 조회 변경 시험" title="자료를 옮기고 체인이 바뀔 때 같은 요청을 반복한다" description="두 곳에 나뉜 자료를 읽는 도중에 값이 달라지지 않는지, 오류도 기준 구현과 같은지 살핀다." note="블록 범위는 시험용 예시다. 대상 환경의 성능과 복구 시간은 아직 측정하지 않았다." canvasClassName="px-2 py-2 sm:p-5">
      <div id={scenes.playbackId} data-viz-live-only data-reth-provider-validation-scene={active} tabIndex={0} role="group" aria-label="Reth에서 자료 이동과 체인 변경, 이력 정리 도중에 조회 결과를 대조하고 복구하는 과정" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">{SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}</div>
        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[22rem] border border-min-w-0 border bg-background p-1.5 sm:p-3 sm:min-h-[18rem] sm:p-5">
              {step === 0 ? <div className="grid min-h-[15rem] content-center gap-2 sm:grid-cols-3">{[["실행 파일", "v2.8.1과 커밋, 기능 설정"], ["저장 조건", "V2와 이력 정리, 부분 저장"], ["시험 자료", "해시와 루트, 계정과 저장 칸"]].map(([a,b]) => <Cell key={a} title={a} body={b} tone="active" />)}</div> : null}
              {step === 1 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[["최신", "메모리의 끝"], ["메모리", "H1000"], ["과거", "H900"], ["대기", "한 블록 더"]].map(([a,b]) => <Cell key={a} title={a} body={b} tone="active" />)}</div><p className="border-y border-border py-3 text-center text-xs font-bold">값과 상태 루트, 증명과 오류 종류를 기준으로 남긴다.</p></div> : null}
              {step === 2 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid grid-cols-3 gap-2"><Cell title="직전" body="메모리 996~1,000 · 디스크 995" /><Cell title="도중" body="메모리 999~1,000 · 디스크 998" tone="active" /><Cell title="직후" body="메모리는 비고 디스크에 1,000까지 기록" /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center"><strong className="border border-border p-3 text-xs">같은 H1000 조회</strong><span className="font-black text-primary">→</span><strong className="border border-primary p-3 text-xs">같은 값과 루트</strong></div></div> : null}
              {step === 3 ? <div className="grid min-h-[15rem] content-center gap-4"><div className="grid gap-3 sm:grid-cols-2"><Cell title="체인 변경" body="번호 1,000은 새 해시로 확인하고 예전 해시는 별도 조회" tone="warn" /><Cell title="이력 정리" body="보관하지 않은 이력이 필요하면 StateAtBlockPruned" tone="warn" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">다른 갈래를 읽거나 필요한 이력의 부재를 정상적인 None으로 답하면 기각한다.</p></div> : null}
              {step === 4 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-5">{[["발견", "불일치"], ["격리", "중단"], ["보존", "진행 지점"], ["복구", "복원"], ["재진입", "전체 대조"]].map(([a,b], index) => <Cell key={a} title={a} body={b} tone={index === 0 ? "warn" : index === 4 ? "active" : "plain"} />)}</div><p className="text-center text-xs text-muted-foreground">변경 범위에 따라 이전 실행 파일과 보관한 사본을 쓰거나 검증한 체인에서 다시 만든다.</p></div> : null}
              {step === 5 ? <div className="grid min-h-[15rem] content-center gap-3"><div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">{[["정합성", "값과 루트, 오류"], ["복구", "재시작과 복구"], ["비용", "CPU와 입출력, 캐시"], ["서비스", "조회 p95·p99"]].map(([a,b]) => <Cell key={a} title={a} body={b} />)}</div><div className="grid grid-cols-3 gap-px bg-border p-px"><Cell title="상태" body="제안" /><Cell title="채택" body="시험과 목표 모두 충족" tone="active" /><Cell title="기각" body="다른 시점 혼합 1건" tone="warn" /></div></div> : null}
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
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["조건", "기준", "이동", "오류", "복구", "판단"]} playLabel="상태 조회 시험 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
