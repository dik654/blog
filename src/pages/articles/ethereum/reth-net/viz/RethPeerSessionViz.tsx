import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["후보", "인증", "Hello", "공통 버전", "Status", "자료 교환", "정리"] as const;
const NOTES = [
  "상대의 주소를 얻었다. 아직 접속할 후보일 뿐이다. 거래나 블록을 주고받을 자리도 잡지 않았다.",
  "TCP 위에서 ECIES를 쓰는 연결 절차를 거쳐 상대의 공개 키를 확인한다. 이 값이 연결의 기준 ID다.",
  "Hello에 적힌 ID가 먼저 확인한 ID와 같은지 살핀다. 다르면 UnexpectedHandshakeIdentity로 연결을 끝낸다.",
  "이쪽은 eth/69·67·66을, 상대는 eth/68·67·66을 알린다. 두 쪽에 다 있는 67과 66 중 더 높은 eth/67을 고른다.",
  "eth/67의 Status에서 최초 블록과 버전, 체인과 Fork ID를 확인한다. Established를 보낸 뒤 중복 연결과 빈자리를 살핀다.",
  "활성 세션을 연 뒤 거래 해시를 알린다. 처음 보는 거래만 요청한다. 거래 대기열에 넣기 전에는 별도 검사를 거친다.",
  "연결을 닫으면 해당 목록에서 세션을 지우고 자리와 진행 중인 요청을 정리한다. 종료 사유는 재시도나 상대를 평가할 때 참고한다.",
] as const;

const STAGES = [
  ["후보", "주소", "권한 없음"],
  ["ECIES", "공개 키", "상대 인증"],
  ["HELLO", "node ID", "ID 대조"],
  ["공통 규격", "eth/67", "형식 선택"],
  ["STATUS", "체인과 포크", "체인 대조"],
  ["자료 교환", "알림과 요청", "자료 전달"],
  ["종료", "이유 기록", "자리 반환"],
] as const;

const ACTIVE_VALUE = [
  ["203.0.113.20:30303", "candidate=1 · active=0"],
  ["peer public key", "상대 ID 확인"],
  ["Hello ID = ECIES ID", "ID 일치"],
  ["{67,66} → eth/67", "같이 쓰는 최고 버전"],
  ["genesis·67·chain·fork", "Established"],
  ["hash → request → bytes", "거래 대기열 검사"],
  ["Disconnected", "active=0 · 자리 반환"],
] as const;

function LifecycleRail({ active }: { active: number }) {
  return (
    <div className="grid grid-cols-7 gap-px bg-border p-px" aria-label="후보 주소가 활성 세션이 된 뒤 정리되는 전체 단계">
      {STAGES.map(([title], index) => (
        <div key={title} className={`min-w-0 bg-background px-0.5 py-2 text-center ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}>
          <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
          <strong className="mt-1 hidden break-keep text-[8px] leading-3 sm:block lg:text-[9px]">{title}</strong>
        </div>
      ))}
    </div>
  );
}

function PeerLane({ active }: { active: number }) {
  const [title, role, result] = STAGES[active];
  const [input] = ACTIVE_VALUE[active];
  const failed = active === 6;
  return (
    <section className="mt-2 grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,1fr)] items-stretch gap-1.5 sm:mt-3 sm:grid-cols-[minmax(0,1fr)_minmax(8.5rem,0.72fr)_minmax(0,1fr)] sm:gap-2" aria-label={`${title} 단계의 양쪽 피어 상태`}>
      <div className="min-w-0 border border-border bg-background p-2 sm:p-4">
        <span className="font-mono text-[9px] font-black text-muted-foreground">이쪽 Reth</span>
        <strong className="mt-1.5 block break-keep text-xs sm:mt-2 sm:text-sm">
          {active === 0 ? "주소 저장" : active < 3 ? "연결 검사 중" : active === 3 ? "eth/69·67·66" : active < 6 ? "eth/67" : "세션 제거"}
        </strong>
        <span className="mt-1.5 block break-keep text-[9px] leading-4 text-muted-foreground sm:mt-2 sm:text-[10px]">
          {active === 0 ? "접속 전" : active < 5 ? "연결 준비 중" : active === 5 ? "활성 세션" : "자리 반환"}
        </span>
      </div>

      <div className={`min-w-0 border bg-background p-2 text-center sm:p-4 ${failed ? "border-amber-500/70" : "border-primary"}`}>
        <span className="font-mono text-[9px] font-black text-primary">{title}</span>
        <strong className="mt-1.5 block break-keep text-xs sm:mt-2 sm:text-sm">{role}</strong>
        <span className="mt-2 block break-all border-t border-border pt-1.5 font-mono text-[9px] leading-4 text-muted-foreground sm:mt-3 sm:pt-2">{input}</span>
        <span className={`mt-1 block break-keep text-[10px] font-bold ${failed ? "text-amber-700 dark:text-amber-300" : "text-primary"}`}>{result}</span>
      </div>

      <div className="min-w-0 border border-border bg-background p-2 sm:p-4">
        <span className="font-mono text-[9px] font-black text-muted-foreground">이웃 노드</span>
        <strong className="mt-1.5 block break-keep text-xs sm:mt-2 sm:text-sm">
          {active === 0 ? "주소만 알려짐" : active < 3 ? "공개 키와 Hello 제시" : active === 3 ? "eth/68·67·66" : active < 6 ? "조건 일치" : "연결 종료"}
        </strong>
        <span className="mt-1.5 block break-keep text-[9px] leading-4 text-muted-foreground sm:mt-2 sm:text-[10px]">
          {active < 5 ? "자료 교환 전" : active === 5 ? "자료 교환 중" : "재접속은 별도 판단"}
        </span>
      </div>
    </section>
  );
}

export default function RethPeerSessionViz() {
  const scenes = useAnimatedScenes(SCENES.length, 10000, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="Reth가 이웃 노드와 연결할 때"
      title="주소를 찾은 뒤 상대와 메시지 규격, 체인을 확인한다"
      description="두 노드가 공통 버전 eth/67을 고르고 자료를 교환한 뒤 연결을 정리할 때까지 따라간다."
      note="주소를 얻는 일과 암호화한 통신 연결, 공통 버전 선택과 체인 정보 대조는 각각 따로 이뤄진다. 거래와 블록의 유효성은 그 뒤에 검사한다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-network-scene={active}
        tabIndex={0}
        role="group"
        aria-label="주소를 얻은 뒤 자료를 교환하고 연결을 정리하는 일곱 단계"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <LifecycleRail active={active} />
        <StableSceneStack active={active} scenes={SCENES.map((scene, index) => <PeerLane key={scene} active={index} />)} />

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => (
            <div key={step} className="mt-2 grid grid-cols-[0.72fr_1.28fr] gap-px bg-border p-px sm:mt-3">
              <div className="bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">현재 상태</span>
                <strong className="mt-1 block break-keep text-xs sm:text-sm">{SCENES[step]}</strong>
              </div>
              <div className="bg-background p-3">
                <span className="text-[10px] font-bold text-muted-foreground">처리 결과</span>
                <strong className="mt-1 block break-keep text-xs text-primary sm:text-sm">{ACTIVE_VALUE[step][1]}</strong>
              </div>
            </div>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={SCENES.map((_, step) => {
            const content = NOTES[step];
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-[4.5rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-[4.5rem] border-l-2 border-primary/50 pl-3 text-[11px] leading-[1.125rem] text-muted-foreground sm:mt-3 sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["후보", "ECIES", "Hello", "공통 버전", "Status", "자료", "정리"]}
          playLabel="세션 흐름 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
