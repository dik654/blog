import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "입력 고정",
  "첫 상태 계산",
  "초기값 변경",
  "경계 직전",
  "경계 도달",
  "판단 공유",
] as const;

const NOTES = [
  "번호가 777인 두 설정에서 모두 앨리스의 초기 잔액을 100으로 두고 규칙 변경 시각을 1,000으로 정했다. 모두 설명용 예다.",
  "초기 계정 전체에서 상태 루트 R₁₀₀을 구한다. 이 값을 첫 블록의 머리글에 넣어 제네시스 해시 G₁₀₀을 얻는다. 여기서는 실제 계산값을 기호로 적었다.",
  "둘째 설정에서 앨리스의 잔액만 101로 바꾼다. 상태 루트와 첫 블록 해시가 모두 달라졌다. 체인 번호 777은 그대로다.",
  "첫 설정으로 돌아간다. 후보 블록의 시각이 999라면 규칙을 바꾸는 시각 1,000에 아직 이르지 않았으므로 이전 규칙을 적용한다.",
  "후보 블록의 시각이 1,000이면 조건을 만족한다. 같은 거래를 담아도 새 머리글 필드와 실행 규칙을 적용한다.",
  "검증기와 EVM, 페이로드 빌더에서 같은 체인 명세와 블록 조건으로 판단한다. 이웃과의 호환성을 확인할 때도 같은 일정을 쓴다. 한 곳이라도 다르면 노드 안에서 판단이 갈린다.",
] as const;

const STEPS = [
  ["입력", "번호 · 초기 계정 · 변경 시각"],
  ["첫 블록", "상태 루트 · 제네시스 해시"],
  ["차이", "100 → 101"],
  ["이전", "t=999"],
  ["전환", "t=1,000"],
  ["공유", "네 경로의 같은 판단"],
] as const;

const SNAPSHOTS = [
  { balance: "100", root: "계산 전", genesis: "계산 전", time: "—", rule: "선택 전", result: "입력 세 값 고정" },
  { balance: "100", root: "R₁₀₀", genesis: "G₁₀₀", time: "—", rule: "선택 전", result: "첫 상태와 블록 확인" },
  { balance: "101", root: "R₁₀₁ ≠ R₁₀₀", genesis: "G₁₀₁ ≠ G₁₀₀", time: "—", rule: "선택 전", result: "같은 번호 · 다른 체인" },
  { balance: "100", root: "R₁₀₀", genesis: "G₁₀₀", time: "999", rule: "이전 규칙", result: "999 ≥ 1,000은 거짓" },
  { balance: "100", root: "R₁₀₀", genesis: "G₁₀₀", time: "1,000", rule: "새 규칙", result: "1,000 ≥ 1,000은 참" },
  { balance: "100", root: "R₁₀₀", genesis: "G₁₀₀", time: "1,000", rule: "새 규칙", result: "검증 · 실행 · 제작 · 연결이 일치" },
] as const;

const CONSUMERS = ["블록 검사", "EVM 실행", "후보 블록 제작", "피어 호환성"] as const;

export default function ContextViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const active = scenes.active;
  const snapshot = SNAPSHOTS[active];

  return (
    <VizFrame
      eyebrow="한 설정의 생애 · 초기 상태 → 규칙 선택"
      title="같은 체인 번호에 다른 잔액을 넣어 본다"
      description="설명용 체인 777에서 앨리스의 잔액과 블록에 적힌 시각을 바꿔 본다. 재생을 누르면 시작해 마지막 장면에서 멈춘다."
      note="체인 번호 777과 잔액 100, 101 및 변경 시각 1,000은 가정이다. R₁₀₀과 G₁₀₀은 실제 해시에 붙인 설명용 기호다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-chainspec-scene={active}
        tabIndex={0}
        role="group"
        aria-label="같은 체인 번호에서 초기 상태와 규칙 변경 시점이 판단을 바꾸는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px" aria-label="설명용 입력">
          <div className="min-w-0 bg-background px-2 py-2.5 sm:px-3">
            <p className="text-[9px] font-bold text-muted-foreground">체인 번호</p>
            <p className="mt-1 font-mono text-sm font-black">777</p>
          </div>
          <div className="min-w-0 bg-background px-2 py-2.5 sm:px-3">
            <p className="text-[9px] font-bold text-muted-foreground">앨리스 잔액</p>
            <p className={`mt-1 font-mono text-sm font-black ${active === 2 ? "text-primary" : ""}`}>{snapshot.balance}</p>
          </div>
          <div className="min-w-0 bg-background px-2 py-2.5 sm:px-3">
            <p className="text-[9px] font-bold text-muted-foreground">규칙 변경 시각</p>
            <p className="mt-1 font-mono text-sm font-black">1,000</p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6" aria-label="체인 규칙을 고르는 여섯 단계">
          {STEPS.map(([label, detail], index) => {
            const passed = index < active;
            const current = index === active;
            return (
              <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${current ? "text-foreground" : "text-muted-foreground"}`}>
                <span className={`mb-2 block h-1 w-7 ${current ? "bg-primary" : passed ? "bg-primary/35" : "bg-border"}`} />
                <strong className="block break-keep text-xs">{label}</strong>
                <span className="mt-1 hidden break-keep text-[10px] leading-4 sm:block">{detail}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px lg:grid-cols-5" aria-label="현재 장면의 계산 결과">
          {[
            ["상태 루트", snapshot.root],
            ["첫 블록 해시", snapshot.genesis],
            ["후보 시각", snapshot.time],
            ["선택한 규칙", snapshot.rule],
            ["판정", snapshot.result],
          ].map(([label, value], index) => (
            <div key={label} className={`min-w-0 bg-background px-3 py-3 ${index === 4 ? "col-span-2 lg:col-span-1" : ""}`}>
              <p className="text-[9px] font-bold text-muted-foreground">{label}</p>
              <p className="mt-1 break-keep text-xs font-black leading-5">{value}</p>
            </div>
          ))}
        </div>

        <div className={`mt-3 grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4 ${active === 5 ? "opacity-100" : "opacity-45"}`} aria-label="같은 규칙을 소비하는 네 경로">
          {CONSUMERS.map((consumer) => (
            <div key={consumer} className="min-w-0 bg-background px-2 py-2.5 text-center">
              <strong className="block break-keep text-[10px] leading-4 sm:text-xs">{consumer}</strong>
              <span className="mt-1 block text-[9px] font-bold text-primary">{active === 5 ? "새 규칙" : "판정 대기"}</span>
            </div>
          ))}
        </div>

        <p data-scene-note className="mt-3 min-h-20 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">
          {NOTES[active]}
        </p>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["입력", "첫 상태", "변경", "999", "1,000", "공유"]}
          playLabel="체인 규칙 선택 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
