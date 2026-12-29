import SceneShell from "./SceneShell";

/**
 * 본문 대응: #memory-lifecycle — DELEGATE(정리 뒤 NS → Realm granule) → CREATE(RMI로 descriptor·translation·REC) → RUN(REC entry/RSI, shared buffer 검증)
 * 과 실패 표의 "Undelegated granule reuse", "Stale host mapping or DMA", EL3 + GPT가 access마다 현재 state를 확인한다는 actor 설명.
 * G1·G2 두 granule과 G2를 shared buffer로 쓰는 배치는 설명용 가정이다.
 */
type Tone = "ok" | "deny" | "info" | "none";

type Access = { text: string; tone: Tone };

type Granule = {
  world: "Normal world" | "Realm";
  prep: string;
  host: Access;
  realm: Access;
};

const NONE: Access = { text: "렐름 생성 전", tone: "none" };
const HOST_OK: Access = { text: "접근 가능", tone: "ok" };
const HOST_DENY: Access = { text: "GPC가 렐름 소유를 확인해 거부", tone: "deny" };

const G1_START: Granule = { world: "Normal world", prep: "호스트 주소 연결과 캐시, 장치 접근이 남아 있음", host: HOST_OK, realm: NONE };
const G1_DELEGATED: Granule = { world: "Realm", prep: "호스트 주소 연결과 캐시, 장치 접근 정리 완료", host: HOST_DENY, realm: NONE };
const G2_IDLE: Granule = { world: "Normal world", prep: "위임하지 않고 공유 버퍼로 쓸 곳으로 가정", host: HOST_OK, realm: NONE };

const SCENES = [
  {
    label: "시작",
    summary: "G1과 G2 모두 일반 영역",
    action: "호스트가 두 그래뉼을 자원으로 관리",
    result: { text: "렐름 생성 전", tone: "info" as Tone },
    g1: G1_START,
    g2: G2_IDLE,
    note: "그래뉼은 메모리를 영역별로 배정하는 단위다. 그래뉼 보호 표(GPT)에 각 단위가 어느 영역에 속하는지 기록한다. 이 예에서 렐름을 만들기 전 G1과 G2는 모두 일반 영역에 있고 호스트가 관리하며 읽을 수 있다.",
  },
  {
    label: "정리하기 전에 위임 요청",
    summary: "위임 거부 · G1은 일반 영역에 유지",
    action: "호스트 주소 연결과 DMA가 남은 채 G1 위임 요청",
    result: { text: "위임 거부", tone: "deny" as Tone },
    g1: { ...G1_START, prep: "호스트 주소 연결과 DMA가 남아 조건 미충족" },
    g2: G2_IDLE,
    note: "호스트의 주소 연결이나 장치의 직접 메모리 접근(DMA)이 남아 있으면 위임 조건과 시스템 메모리 관리 장치(SMMU)의 장치 정책을 통과하지 못한다. G1은 원래 영역에 남는다.",
  },
  {
    label: "정리를 마친 뒤 위임",
    summary: "G1을 렐름에 위임",
    action: "호스트 주소 연결과 캐시, 장치 접근을 정리한 뒤 G1 위임",
    result: { text: "G1은 렐름 소유", tone: "ok" as Tone },
    g1: G1_DELEGATED,
    g2: G2_IDLE,
    note: "정리가 끝나자 G1의 소유권을 렐름으로 넘겼다. 그래뉼 보호 검사(GPC)는 접근할 때마다 GPT의 현재 상태를 확인한다. 호스트가 자원을 관리하더라도 이제는 G1을 읽지 못한다.",
  },
  {
    label: "위임하지 않은 메모리에 연결 요청",
    summary: "G2 사용 요청 → 상태 전환 실패",
    action: "RMI로 렐름을 만들 때 위임하지 않은 G2 사용 요청",
    result: { text: "생성과 주소 연결 전에 실패", tone: "deny" as Tone },
    g1: G1_DELEGATED,
    g2: { ...G2_IDLE, prep: "위임 전이므로 렐름 전용으로 쓸 수 없음" },
    note: "렐름으로 소유권을 넘기지 않은 그래뉼을 전용으로 쓰려 하면 렐름을 만들거나 주소를 연결하기 전에 상태 전환에 실패한다.",
  },
  {
    label: "렐름 생성(RMI)",
    summary: "관리 정보와 주소 변환, REC 구성",
    action: "RMI로 렐름 관리 정보와 주소 변환, REC 구성",
    result: { text: "측정 대상 확정", tone: "ok" as Tone },
    g1: { ...G1_DELEGATED, realm: { text: "렐름 주소 변환에 사용", tone: "ok" as Tone } },
    g2: G2_IDLE,
    note: "호스트가 RMI로 렐름 생성을 요청한다. 렐름의 관리 정보와 주소 변환, 가상 CPU 실행 상태인 렐름 실행 컨텍스트(REC)를 구성하고 측정 대상을 확정한다. RMM이 이 과정과 2단계 주소 변환을 중재한다. G1은 이제 렐름이 쓰는 메모리다.",
  },
  {
    label: "실행 · REC 진입과 RSI 호출",
    summary: "G1 전용 · 공유 영역 G2의 값은 검증",
    action: "REC로 렐름 실행 · RSI로 호스트 서비스 요청",
    result: { text: "G2의 값을 외부 입력으로 보고 검사", tone: "info" as Tone },
    g1: { ...G1_DELEGATED, realm: { text: "전용으로 사용", tone: "ok" as Tone } },
    g2: { ...G2_IDLE, prep: "공유 버퍼로 가정", realm: { text: "값을 읽고 통신 규약에 맞는지 검사", tone: "info" as Tone } },
    note: "렐름 안에서 실행하는 일과 호스트 서비스를 요청하는 일을 구별한다. 공유 버퍼 G2는 호스트도 쓸 수 있다. 렐름은 G2의 내용이 통신 규약에 맞는지 확인한 뒤 사용한다. 전용 영역 G1에는 여전히 호스트가 접근할 수 없다.",
  },
] as const satisfies readonly {
  label: string;
  summary: string;
  action: string;
  result: Access;
  g1: Granule;
  g2: Granule;
  note: string;
}[];

const TONE: Record<Tone, { text: string; border: string; mark: string }> = {
  ok: { text: "#15803d", border: "#16a34a", mark: "✓" },
  deny: { text: "#b91c1c", border: "#dc2626", mark: "✕" },
  info: { text: "#b45309", border: "#d97706", mark: "!" },
  none: { text: "#94a3b8", border: "#cbd5e1", mark: "—" },
};

function AccessRow({ who, access }: { who: string; access: Access }) {
  const tone = TONE[access.tone];
  return (
    <div className="grid min-w-0 grid-cols-[3.25rem_minmax(0,1fr)] items-start gap-2 border-t border-border/60 py-2 text-xs leading-5">
      <span className="font-semibold text-muted-foreground">{who}</span>
      <span className="min-w-0 [overflow-wrap:anywhere] font-semibold" style={{ color: tone.text }}>
        <span className="mr-1 font-mono">{tone.mark}</span>
        {access.text}
      </span>
    </div>
  );
}

function GranuleCard({ name, granule }: { name: string; granule: Granule }) {
  const realm = granule.world === "Realm";
  return (
    <div className="min-w-0 rounded-lg border bg-background p-3" style={{ borderColor: realm ? "#7c3aed" : "#94a3b8" }}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
        <span className="font-mono text-sm font-bold">{name}</span>
        <span className="text-xs font-bold" style={{ color: realm ? "#6d28d9" : "#475569" }}>GPT · {realm ? "렐름" : "일반 영역"}</span>
      </div>
      <p className="mt-2 min-h-[2.5rem] [overflow-wrap:anywhere] text-xs leading-5 text-muted-foreground">{granule.prep}</p>
      <AccessRow who="호스트" access={granule.host} />
      <AccessRow who="렐름" access={granule.realm} />
    </div>
  );
}

export default function GranuleDelegateViz() {
  return (
    <SceneShell
      eyebrow="메모리 위임과 렐름 생성"
      title="기존 접근 경로를 정리한 뒤 메모리를 렐름에 넘긴다"
      description="같은 장치에 메모리 단위인 그래뉼 두 개가 있다고 가정한다. 위쪽은 이번 요청과 결과다. G1과 G2의 칸에는 GPT에 기록한 소유 영역과 호스트 및 렐름이 접근한 결과를 표시한다."
      ariaLabel="G1과 G2를 위임하고 렐름을 만들어 실행할 때 소유 영역과 접근 결과를 비교한 여섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const result = TONE[scene.result.tone];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,13rem)]">
              <div className="min-w-0 rounded-lg border border-border/70 bg-background px-3 py-2 text-sm">
                <span className="mr-2 text-xs font-bold text-muted-foreground">요청</span>
                <span className="[overflow-wrap:anywhere]">{scene.action}</span>
              </div>
              <div className="min-w-0 rounded-lg border bg-background px-3 py-2 text-sm font-bold" style={{ borderColor: result.border, color: result.text }}>
                <span className="mr-1 font-mono">{result.mark}</span>
                {scene.result.text}
              </div>
            </div>
            <div className="grid min-w-0 gap-2 sm:grid-cols-2 sm:gap-3">
              <GranuleCard name="G1" granule={scene.g1} />
              <GranuleCard name="G2" granule={scene.g2} />
            </div>
          </div>
        );
      }}
    />
  );
}
