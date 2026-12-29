import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "설정 입력",
  "값 정리",
  "사전 검사",
  "저장소 연결",
  "부품 조립",
  "서비스 시작",
  "준비 판정",
] as const;

const NOTES = [
  "같은 포트라도 기본값과 설정 파일, 명령줄에 적은 값이 다를 수 있다. 이 예는 세 값의 우선순위를 가정한다.",
  "어떤 입력을 우선했는지 최종값과 함께 기록한다. 실제 우선순위와 기본값은 실행할 판본의 도움말과 설정 형식에서 확인한다.",
  "체인 식별자와 데이터 경로, JWT 파일과 포트를 확인한다. 입력을 읽었어도 파일 접근 권한과 포트 사용 가능 여부는 따로 살핀다.",
  "Reth v2.8.1에서 NodeCommand는 NodeConfig와 데이터베이스 핸들을 NodeBuilder에 넘긴다. 기존 데이터의 체인이나 형식이 맞지 않으면 공개 서비스를 열기 전에 중단한다.",
  "NodeBuilder는 노드 형식과 핵심 부품, 부가 기능을 차례로 정한다. 필요한 형식이나 부품이 빠지면 이 단계에서 노드를 시작하는 메서드를 쓸 수 없다.",
  "컴파일에 성공해도 저장소를 열거나 P2P, Engine API, RPC 소켓을 연결할 때 실패할 수 있다. 실제 작업이 시작되는지도 살핀다.",
  "프로세스가 살아 있고 NodeHandle을 받았어도 동기화와 요청 처리가 정상인지 따로 확인한다.",
] as const;

const STEPS = [
  ["입력", "명령행 · 파일 · 기본값"],
  ["설정", "NodeConfig · 값의 출처"],
  ["검사", "체인 · 경로 · JWT · 포트"],
  ["저장소", "DB 핸들과 체인 확인"],
  ["조립", "형식 · 핵심 부품 · 부가 기능"],
  ["시작", "P2P · Engine · RPC · 작업"],
  ["판정", "NodeHandle · 서비스 상태"],
] as const;

const RECEIPTS = [
  ["후보", "기본값 8545 · 파일 9545 · CLI 10545"],
  ["선택", "http.port=10545 · source=cli"],
  ["검사", "chain=mainnet · JWT 있음 · 포트 사용 가능"],
  ["연결", "데이터 경로와 DB 핸들"],
  ["조립", "노드 형식 → 부품 → 부가 기능"],
  ["실행", "P2P와 두 API 작업 시작"],
  ["상태", "프로세스 시작 ≠ 서비스 준비 ≠ 동기화 완료"],
] as const;

export default function ContextViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4600, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="한 번의 실행 · 입력 → 조립 → 준비"
      title="reth node에서 설정을 고른 뒤 부품과 서비스를 준비한다"
      description="포트 설정이 NodeConfig를 거쳐 실행 중인 서비스에 쓰일 때까지 따라간다. 재생을 누르면 시작하고 마지막 장면에서 멈춘다."
      note="8545와 9545, 10545는 우선순위를 알아보는 예다. 실제 기본값과 입력을 합치는 방식은 사용할 Reth 판본에서 확인한다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-cli-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth CLI 입력이 노드 준비 상태가 되는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid gap-3 px-1 py-2 lg:grid-cols-[11.5rem_minmax(0,1fr)]">
          <aside className="grid min-w-0 grid-cols-3 gap-px bg-border p-px lg:block lg:border lg:bg-background lg:p-3" aria-label="Reth를 시작할 때 단계별로 맡는 일">
            <div className="min-w-0 bg-background px-2 py-2.5 lg:p-0">
              <p className="text-[9px] font-black text-primary lg:text-[10px]">CLI</p>
              <p className="mt-1 break-keep text-[10px] font-bold leading-4 lg:text-xs lg:leading-5">입력 해석 · NodeConfig</p>
            </div>
            <div className="my-3 hidden border-t border-dashed border-border lg:block" />
            <div className="min-w-0 bg-background px-2 py-2.5 lg:p-0">
              <p className="text-[9px] font-black text-primary lg:text-[10px]">NodeBuilder</p>
              <p className="mt-1 break-keep text-[10px] font-bold leading-4 lg:text-xs lg:leading-5">호환 부품 조립</p>
            </div>
            <div className="my-3 hidden border-t border-dashed border-border lg:block" />
            <div className="min-w-0 bg-background px-2 py-2.5 lg:p-0">
              <p className="text-[9px] font-black text-primary lg:text-[10px]">런타임</p>
              <p className="mt-1 break-keep text-[10px] font-bold leading-4 lg:text-xs lg:leading-5">저장소 · 소켓 · 서비스 상태</p>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="grid grid-cols-4 gap-px bg-border p-px lg:grid-cols-7" aria-label="Reth 노드 시작 단계">
              {STEPS.map(([label, detail], index) => {
                const passed = index < active;
                const current = index === active;
                return (
                  <div key={label} className={`min-w-0 bg-background px-2 py-2 sm:py-3 ${current ? "text-foreground" : "text-muted-foreground"}`}>
                    <span className={`mb-2 block h-1 w-8 ${current ? "bg-primary" : passed ? "bg-primary/35" : "bg-border"}`} />
                    <strong className="block break-keep text-xs">{label}</strong>
                    <span className="mt-1 hidden break-keep text-[10px] leading-4 sm:block">{detail}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] gap-px bg-border p-px">
              <div className="min-w-0 bg-background px-3 py-3">
                <p className="text-[10px] font-bold text-muted-foreground">현재 장면</p>
                <p className="mt-1 break-keep text-sm font-black">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</p>
              </div>
              <div className="min-w-0 bg-background px-3 py-3">
                <p className="text-[10px] font-bold text-muted-foreground">이 단계에 남길 증거</p>
                <p className="mt-1 break-words font-mono text-xs font-bold leading-5">{RECEIPTS[active][0]} · {RECEIPTS[active][1]}</p>
              </div>
            </div>
          </div>
        </div>

        <p data-scene-note className="mx-1 mt-2 min-h-20 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6">
          {NOTES[active]}
        </p>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["입력", "설정", "검사", "DB", "조립", "시작", "판정"]}
          playLabel="노드 시작 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
