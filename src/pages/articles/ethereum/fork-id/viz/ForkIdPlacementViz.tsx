import SceneShell from "./ForkIdSceneShell";

/**
 * 본문 대응: #validation 둘째 문단 — hash가 다를 때 원격 값이 로컬 과거 이력인지,
 * 로컬이 아는 future fork를 적용해 도달하는 값인지, 어느 쪽도 아닌지 가른다.
 * 본문 예시 schedule [5, 10]. 칸 = 그 높이 구간에서 광고하는 FORK_HASH.
 * G = CRC32(genesis), H₅ = fork 5까지, H₁₀ = fork 10까지 누산한 값.
 * 원격 next 7과 X는 설명용 가정값.
 */

const W = 360;
const H = 150;
const X0 = 24;
const STEP = 24;
const MAX_BLOCK = 13;
const LINE_Y = 80;
const SEG_TOP = 38;
const SEG_H = 24;
const bx = (block: number) => X0 + block * STEP;

const SEGMENTS = [
  { name: "G", from: 0, to: 5 },
  { name: "H₅", from: 5, to: 10 },
  { name: "H₁₀", from: 10, to: MAX_BLOCK },
] as const;

/** remoteSeg: -1 = 원격 없음, 0~2 = SEGMENTS 칸, 3 = 어느 칸에도 없는 값 */
const SCENES = [
  {
    label: "로컬이 계산해 둔 칸",
    summary: "로컬 head 12 · (H₁₀, 0)",
    localHead: 12,
    remoteSeg: -1,
    remoteNext: 0,
    local: "(H₁₀, 0)",
    remote: "아직 비교 전",
    verdict: "—",
    accept: null,
    note: "일정이 [5, 10]이면 첫 블록부터 각 지점까지 CRC32를 계산해 G, H₅, H₁₀ 세 값을 얻는다. 높이 12에서는 H₁₀을 쓰고, 남은 변경이 없으므로 next는 0이다. 이제 상대가 다른 값을 보낸 경우를 보자.",
  },
  {
    label: "원격이 과거 칸에 있음",
    summary: "(H₅, 10) → 받아들임",
    localHead: 12,
    remoteSeg: 1,
    remoteNext: 10,
    local: "(H₁₀, 0)",
    remote: "(H₅, 10)",
    verdict: "원격 동기화 중",
    accept: true,
    note: "상대가 보낸 H₅는 내 노드가 높이 5~9에서 쓰던 값이다. 상대가 알린 다음 번호 10도 당시의 다음 변경 지점과 같다. 아직 10에 이르지 않은 상대가 동기화 중이라고 보고 연결을 받아들인다.",
  },
  {
    label: "과거 칸이지만 next가 다름",
    summary: "(H₅, 7) → 거절",
    localHead: 12,
    remoteSeg: 1,
    remoteNext: 7,
    local: "(H₁₀, 0)",
    remote: "(H₅, 7)",
    verdict: "설명 불가",
    accept: false,
    note: "H₅ 다음에 오는 내 변경 지점은 10이다. 상대가 7을 알렸다고 가정하자. 7은 내 일정에 없고 높이 12 다음에 예정된 변경도 없다. 두 값에 맞는 위치를 찾을 수 없어 연결을 거절한다.",
  },
  {
    label: "원격이 미래 칸에 있음",
    summary: "(H₁₀, 0) → 받아들임",
    localHead: 9,
    remoteSeg: 2,
    remoteNext: 0,
    local: "(H₅, 10)",
    remote: "(H₁₀, 0)",
    verdict: "로컬 동기화 중",
    accept: true,
    note: "이번에는 내 높이가 9라 현재 값은 H₅다. 예정된 10을 반영하면 상대와 같은 H₁₀이 나온다. 내 쪽이 뒤처졌다고 보고 연결을 받아들인다.",
  },
  {
    label: "어느 칸에도 없음",
    summary: "(X, 0) → 거절",
    localHead: 12,
    remoteSeg: 3,
    remoteNext: 0,
    local: "(H₁₀, 0)",
    remote: "(X, 0)",
    verdict: "설정 불일치",
    accept: false,
    note: "X가 G, H₅, H₁₀ 모두와 다르다고 가정한다. 첫 블록이 다르면 처음부터 G와 다른 값이 나올 수 있다. 과거에 썼던 값 중에도 X가 없고 높이 12 이후의 변경 계획도 없어 연결을 거절한다.",
  },
] as const;

function Card({ title, value, tone }: { title: string; value: string; tone?: "accept" | "reject" }) {
  const color =
    tone === "accept"
      ? "text-green-700 dark:text-green-400"
      : tone === "reject"
        ? "text-red-700 dark:text-red-400"
        : "text-foreground";
  return (
    <div className="min-w-0 bg-background px-2 py-1.5 sm:px-3">
      <div className="text-xs font-semibold text-muted-foreground sm:text-[11px]">{title}</div>
      <div className={`mt-1 break-keep font-mono text-xs font-bold leading-5 sm:text-sm ${color}`}>{value}</div>
    </div>
  );
}

export default function ForkIdPlacementViz() {
  return (
    <SceneShell
      eyebrow="검사값이 다를 때"
      title="상대의 값은 내 이력 중 어디에 놓일까?"
      description="가로축은 블록 높이다. 각 구간에 내 노드가 알리는 FORK_HASH를 표시했다. G는 첫 블록의 해시만 넣은 CRC32이고 H₅와 H₁₀은 각각 5와 10까지 반영한 값이다. 일정 [5, 10]은 본문과 같다. 상대가 보낸 다음 번호 7과 X는 설명을 위해 가정했다."
      ariaLabel="내 변경 일정 위에 원격 Fork ID를 놓아 받아들일지 거절할지 정하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const headX = bx(scene.localHead);
        return (
          <div className="min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:items-center lg:gap-5">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="mx-auto h-auto w-full max-w-[350px]"
              role="img"
              aria-label={`${scene.label}: 로컬 ${scene.local}, 원격 ${scene.remote}, 판정 ${scene.verdict}`}
            >
              {SEGMENTS.map((segment, index) => {
                const future = segment.from > scene.localHead;
                const hit = scene.remoteSeg === index;
                return (
                  <g key={segment.name}>
                    <rect
                      x={bx(segment.from) + 1}
                      y={SEG_TOP}
                      width={bx(segment.to) - bx(segment.from) - 2}
                      height={SEG_H}
                      rx={4}
                      fill={hit ? "#fde68a" : future ? "#f8fafc" : "#e2e8f0"}
                      stroke={hit ? "#d97706" : "#94a3b8"}
                      strokeWidth={hit ? 1.25 : 1}
                      strokeDasharray={future ? "4 3" : undefined}
                    />
                    <text
                      x={(bx(segment.from) + bx(segment.to)) / 2}
                      y={SEG_TOP + 16}
                      textAnchor="middle"
                      fontSize={14}
                      fontWeight={700}
                      fill="#334155"
                    >
                      {segment.name}
                    </text>
                  </g>
                );
              })}
              {scene.localHead === 9 && (
                <text x={(bx(10) + bx(MAX_BLOCK)) / 2} y={SEG_TOP - 6} textAnchor="middle" fontSize={12} fill="#64748b">
                  알려진 미래
                </text>
              )}
              {scene.remoteSeg === 3 && (
                <text x={X0} y={20} fontSize={13} fontWeight={700} fill="#dc2626">
                  원격 X는 세 칸 어디에도 없음
                </text>
              )}
              {scene.remoteNext > 0 && (
                <g>
                  <line
                    x1={bx(scene.remoteNext)}
                    x2={bx(scene.remoteNext)}
                    y1={24}
                    y2={LINE_Y}
                    stroke="#d97706"
                    strokeWidth={1.25}
                    strokeDasharray="3 3"
                  />
                  <text x={bx(scene.remoteNext)} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill="#b45309">
                    원격 next {scene.remoteNext}
                  </text>
                </g>
              )}
              <line x1={X0} x2={bx(MAX_BLOCK)} y1={LINE_Y} y2={LINE_Y} stroke="#94a3b8" strokeWidth={1} />
              {[0, 5, 10].map((block) => (
                <g key={block}>
                  <line x1={bx(block)} x2={bx(block)} y1={LINE_Y - 4} y2={LINE_Y + 4} stroke="#64748b" strokeWidth={1} />
                  <text x={bx(block)} y={LINE_Y + 19} textAnchor="middle" fontSize={12} fill="#64748b">
                    {block === 0 ? "0" : `fork ${block}`}
                  </text>
                </g>
              ))}
              <path d={`M ${headX} ${LINE_Y + 24} l -6 10 h 12 z`} fill="#2563eb" />
              <text x={headX} y={LINE_Y + 54} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">
                로컬 head {scene.localHead}
              </text>
            </svg>
            <div className="mt-2 grid grid-cols-3 lg:mt-0 lg:grid-cols-1 gap-px bg-border p-px">
              <Card title="로컬 (hash, next)" value={scene.local} />
              <Card title="원격 (hash, next)" value={scene.remote} />
              <Card
                title="판정"
                value={scene.accept === null ? scene.verdict : scene.accept ? "받아들임" : "거절"}
                tone={scene.accept === null ? undefined : scene.accept ? "accept" : "reject"}
              />
            </div>
          </div>
        );
      }}
    />
  );
}
