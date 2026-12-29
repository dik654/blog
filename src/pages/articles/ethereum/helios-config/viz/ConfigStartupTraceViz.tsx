import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "전체 시작",
  "설정 병합",
  "빌더 구성",
  "기준 선택",
  "동기화 확인",
  "준비 판정",
  "실패와 복구",
] as const;

const NOTES = [
  "run-17에서 기본 설정과 TOML, CLI를 합쳐 체크포인트를 고른다. 합의 동기화와 첫 블록 확보를 거쳐 실제 요청을 맡길지 정한다. 구현에서 확인한 동작과 운영 제안을 다른 색으로 표시했다.",
  "헬리오스 0.12.0의 Config::from_file은 기본값과 TOML, CLI 차례로 설정을 합친다. 예시 포트 8545와 9545, 10545 중 10545가 남는다. 고른 값과 출처를 함께 적는 일은 운영 제안이다.",
  "빌더가 접속점과 체크포인트, 데이터 디렉터리와 수신 주소를 받아 합의 클라이언트와 실행 제공자를 만든다. rpc_address가 있으면 로컬 JSON-RPC도 시작한다. 소켓이 열려도 동기화는 끝나지 않았을 수 있다.",
  "지정한 체크포인트가 없으면 FileDB에서 정확히 32바이트를 읽는다. 거기서 얻지 못하면 네트워크 기본값을 쓴다. 이 순서만으로는 해당 체인에서 믿을 수 있는 값인지 알 수 없다.",
  "합의 클라이언트는 체크포인트 나이와 초기 머클 증명을 확인한다. 갱신 자료와 첫 실행 블록도 가져온다. strict_checkpoint_age=false에서 허용 나이 이상이면 경고 뒤 검증을 이어 간다.",
  "내장 wait_synced는 합의 상태와 첫 최신 블록, 확정 블록이 있으면 그 블록까지 기다린다. CLI에서는 포트가 먼저 열릴 수 있다. 배포 플랫폼이 eth_syncing=false와 대표 조회 성공까지 요구하는 것은 [A] 운영 제안이다.",
  "첫 동기화가 실패하면 설정에 따라 외부 조회를 시도한다. 0.12.0 문서는 이 목록의 위험을 경고한다. 자동 외부 조회를 끄고 이전 설정과 실행 파일, 체크포인트 백업으로 되돌리는 것이 운영 제안이다. 대상 환경의 수치는 [M] 미측정이다.",
] as const;

const STEPS = [
  ["CONFIG", "Base · TOML · CLI"],
  ["BUILD", "합의와 실행, RPC"],
  ["ANCHOR", "직접 지정, 파일, 기본값"],
  ["SYNC", "초기화, 갱신, 블록"],
  ["SERVE", "소켓, 동기화, 준비"],
] as const;

type StepState = "waiting" | "active" | "done" | "failed";

function getState(active: number, index: number): StepState {
  if (active === 6 && index >= 3) return "failed";
  const mapped = Math.min(Math.max(active - 1, 0), 4);
  if (active === 0 || index > mapped) return "waiting";
  if (index === mapped) return "active";
  return "done";
}

const STATE_LABEL: Record<StepState, string> = {
  waiting: "대기",
  active: "변경 중",
  done: "기록됨",
  failed: "중단",
};

function Step({
  active,
  index,
  code,
  detail,
}: {
  active: number;
  index: number;
  code: string;
  detail: string;
}) {
  const state = getState(active, index);
  return (
    <div
      className={`min-w-0 border px-2.5 py-3 sm:px-3 ${
        state === "active"
          ? "border-primary bg-primary/[0.055]"
          : state === "failed"
            ? "border-destructive/70 bg-destructive/[0.035]"
            : state === "done"
              ? "border-foreground/25 bg-background"
              : "border-border bg-background"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-black text-muted-foreground">
          {String(index + 1).padStart(2, "0")} · {code}
        </span>
        <span
          className={`font-mono text-xs font-bold ${
            state === "failed"
              ? "text-destructive"
              : state === "active"
                ? "text-primary"
                : "text-muted-foreground"
          }`}
        >
          {STATE_LABEL[state]}
        </span>
      </div>
      <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-[11px] leading-4 sm:text-xs sm:leading-5">
        {detail}
      </strong>
    </div>
  );
}

function Receipt({ active }: { active: number }) {
  const rows = [
    ["config.port", active >= 1 ? "10545 · CLI" : "후보 8545 / 9545 / 10545"],
    ["checkpoint", active >= 3 ? "C17 · 직접 지정" : "미선택"],
    ["rpc.socket", active >= 2 ? "listening" : "closed"],
    ["consensus", active === 6 ? "error" : active >= 4 ? "synced" : active >= 2 ? "syncing" : "대기"],
    ["service.ready", active === 6 ? "false · rollback" : active >= 5 ? "true · [A] gate" : "false"],
  ] as const;

  return (
    <div className="grid gap-px bg-border p-px text-xs">
      {rows.map(([name, value]) => (
        <div key={name} className="grid grid-cols-[7rem_minmax(0,1fr)] bg-background px-3 py-2 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
          <span className="font-mono font-bold text-muted-foreground">{name}</span>
          <span className={`break-keep [overflow-wrap:anywhere] font-bold ${value.includes("error") || value.includes("rollback") ? "text-destructive" : "text-foreground"}`}>
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ConfigStartupTraceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7200, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="Helios 0.12.0 · run-17"
      title="포트 10545가 정해진 뒤에도 검증할 일이 남는다"
      description="run-17의 최종 설정과 체크포인트, 동기화와 서비스 준비 상태를 따라간다. [O]는 구현에서 확인한 동작, [A]는 운영 제안이다."
      note="8545와 9545, 10545와 C17은 설명용 값이다. 대상 환경의 시작 시간과 오류율, 복구 시간은 아직 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-helios-config-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Helios 설정 입력이 운영 준비 상태가 되는 일곱 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</strong>
          <span className="font-mono text-xs text-muted-foreground">run-17 · {active + 1}/{SCENES.length}</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {STEPS.map(([code, detail], index) => (
            <Step key={code} active={active} index={index} code={code} detail={detail} />
          ))}
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)]">
          <Receipt active={active} />
          <div className="grid gap-px bg-border p-px text-xs">
            <div className="bg-background px-3 py-3">
              <p className="font-mono text-xs font-black text-primary">[O] CURRENT 0.12.0</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] font-bold leading-5">
                소켓이 열려도 동기화는 진행 중일 수 있다.
              </p>
            </div>
            <div className="bg-background px-3 py-3">
              <p className="font-mono text-xs font-black text-primary">[A] PLATFORM GATE</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] font-bold leading-5">
                검증된 블록으로 대표 조회를 마쳐야 요청을 보낸다.
              </p>
            </div>
          </div>
        </div>

        <p data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:text-sm sm:leading-6">
          {NOTES[active]}
        </p>

        <AnimatedSceneControls
          labels={SCENES}
          controlLabels={["전체", "병합", "구성", "기준", "동기화", "준비", "복구"]}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="시작 과정 재생"
        />
      </div>

      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
