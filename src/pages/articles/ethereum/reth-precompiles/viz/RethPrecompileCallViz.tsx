import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["호출 입력", "규칙 선택", "주소 조회", "비용 계산", "가스 판정", "SHA-256", "결과 반환"] as const;
const NOTES = [
  "CALL-02는 0x02에 abc를 나타내는 3바이트와 가스 100을 보낸다. 설명을 위해 정한 값이다.",
  "Reth는 블록 헤더와 ChainSpec으로 EVM이 쓸 규칙의 식별자를 고른다. 이 예는 프라하의 내장 함수 목록을 쓴다.",
  "revm은 코드 주소 0x02를 현재 목록에서 찾는다. 이 주소에 등록된 함수는 SHA-256이다.",
  "라이브러리를 부르기 전에 가스 비용을 구한다. 입력이 3바이트이므로 60 + 12×ceil(3/32) = 72가 된다.",
  "100은 72보다 크므로 실행한다. 71만 넘겼다면 라이브러리를 호출하기 전에 가스 부족을 나타내는 PrecompileOOG로 끝난다.",
  "라이브러리가 abc를 SHA-256으로 해시해 32바이트를 돌려준다. 같은 규칙과 입력에서는 어느 라이브러리를 쓰든 같은 값이 나와야 한다.",
  "revm이 성공 상태와 결과, 남은 가스 28을 InterpreterResult에 담아 돌려준다. 28은 이번 호출에 배정한 100에서 쓰고 남은 양이다.",
] as const;

const STAGES = [
  { title: "호출 범위", role: "주소와 입력, 가스", value: ["0x02 · abc · 100", "CALL-02"] },
  { title: "함수 목록", role: "규칙별 주소 목록", value: ["Prague", "0x02 → SHA-256"] },
  { title: "가스 검사", role: "비용 계산·실행 판정", value: ["60 + 12×1", "100 ≥ 72"] },
  { title: "라이브러리", role: "해시 계산", value: ["SHA-256(abc)", "ba7816…15ad"] },
  { title: "인터프리터", role: "상태와 출력, 남은 가스", value: ["반환 · 32바이트", "가스 28"] },
] as const;

function Stage({ index, active }: { index: number; active: number }) {
  const stage = STAGES[index];
  const reachedAt = [0, 1, 3, 5, 6] as const;
  const reached = active >= reachedAt[index];
  const current =
    (index === 0 && active === 0) ||
    (index === 1 && active >= 1 && active <= 2) ||
    (index === 2 && active >= 3 && active <= 4) ||
    (index === 3 && active === 5) ||
    (index === 4 && active === 6);

  return (
    <div className={`relative min-w-0 border bg-background p-3 sm:p-4 ${current ? "border-primary" : reached ? "border-primary/35" : "border-border"}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
        <span className={`h-2 w-2 rounded-full ${current ? "bg-primary" : reached ? "bg-primary/35" : "bg-border"}`} aria-hidden />
      </div>
      <strong className="mt-2 block break-keep text-xs leading-5">{stage.title}</strong>
      <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{stage.role}</span>
      <div className="mt-3 min-h-12 border-t border-border pt-2 font-mono text-[9px] leading-4">
        <span className="block break-all">{reached ? stage.value[0] : "—"}</span>
        <span className={`block break-all ${current ? "font-bold text-primary" : "text-muted-foreground"}`}>{reached ? stage.value[1] : "대기"}</span>
      </div>
    </div>
  );
}

export default function RethPrecompileCallViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10500, { loop: false });
  const active = scenes.active;
  const activeStage = active === 0 ? 0 : active <= 2 ? 1 : active <= 4 ? 2 : active === 5 ? 3 : 4;
  const mobileStage = STAGES[activeStage];
  return (
    <VizFrame
      eyebrow="내장 함수 호출"
      title="주소와 가스를 확인한 뒤 SHA-256을 실행한다"
      description="CALL-02가 받은 주소와 입력, 가스가 어떤 결과로 이어지는지 살펴본다."
      note="100−72=28은 이 호출 안의 계산이다. CALL 명령 자체의 비용은 따로 든다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-precompiles-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth에서 0x02로 호출한 SHA-256을 처리하는 일곱 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="lg:hidden">
          <div className="grid grid-cols-5 gap-px bg-border p-px" aria-label="내장 함수 호출 순서">
            {(["CALL", "REGISTRY", "GAS", "CRYPTO", "RESULT"] as const).map((label, index) => (
              <div key={label} className={`min-w-0 bg-background px-1 py-2 text-center ${index === activeStage ? "text-primary" : index < activeStage ? "text-foreground" : "text-muted-foreground"}`}>
                <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                <strong className="mt-1 block truncate text-[7px] leading-3">{label}</strong>
              </div>
            ))}
          </div>
          <div className="mt-2 border border-primary bg-background p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <strong className="block text-sm">{mobileStage.title}</strong>
                <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground">{mobileStage.role}</span>
              </div>
              <span className="font-mono text-[9px] font-black text-primary">{String(activeStage + 1).padStart(2, "0")}</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px font-mono text-[9px] leading-4">
              <span className="min-w-0 break-all bg-background p-2">{mobileStage.value[0]}</span>
              <strong className="min-w-0 break-all bg-background p-2 text-primary">{mobileStage.value[1]}</strong>
            </div>
          </div>
        </div>
        <div className="hidden gap-2 lg:grid lg:grid-cols-[1fr_1fr_1fr_1fr_1fr] lg:items-stretch">
          {STAGES.map((stage, index) => <Stage key={stage.title} index={index} active={active} />)}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <div key={step} className="mt-3 grid gap-px bg-border p-px sm:grid-cols-[0.8fr_1.2fr]">
              <div className="bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">현재 장면</span>
                <strong className="mt-1 block break-keep text-sm">{SCENES[step]}</strong>
              </div>
              <div className="bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">CALL-02의 현재 값</span>
                <strong className="mt-1 block break-keep text-sm text-primary">
                  {step === 0 && "입력 3바이트 · 가스 100"}
                  {step === 1 && "규칙 식별자 → 프라하 목록"}
                  {step === 2 && "0x02 → SHA-256"}
                  {step === 3 && "비용 72"}
                  {step === 4 && "100 ≥ 72 · 실행"}
                  {step === 5 && "출력 ba7816…15ad"}
                  {step === 6 && "반환 · 32바이트 · 가스 28"}
                </strong>
              </div>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => {
            const content = NOTES[step];
            return step === active
              ? <p key={step} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["입력", "규칙", "조회", "계산", "판정", "해시", "반환"]}
          playLabel="호출 순서 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
