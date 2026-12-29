import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #proposal-build — optimistic payload height가 101이면 ID 재사용, 다르면 FCU(H100, attributes)로 새 build.
 * Build delay 뒤 getPayloadV3(id101) → P101 + blob commitments + 이전 height vote messages → unsigned tx 하나 → C101.
 * 시간: 0.15 + 0.40 + 0.20 + 0.05 = 0.80초(설명용 가정) < 10초(고정 abci.go context 한도).
 */
const SEGMENTS = [
  { name: "FCU", sec: 0.15, color: "#2563eb" },
  { name: "build delay", sec: 0.4, color: "#64748b" },
  { name: "getPayload", sec: 0.2, color: "#059669" },
  { name: "encode", sec: 0.05, color: "#d97706" },
] as const;
const TOTAL = SEGMENTS.reduce<number>((sum, seg) => sum + seg.sec, 0);
const LIMIT = 10;

type Step = "check" | "reuse" | "fcu" | "delay" | "get" | "encode";

const SCENES = [
  {
    label: "Height 101인가?",
    summary: "기준점 H100 · A100",
    lit: ["check"] as readonly Step[],
    note: "제안자는 keeper의 실행 head H100과 지금 블록 header의 AppHash A100을 읽는다. 다음 제안자라고 미리 보고 시작해 둔 optimistic payload가 있으면, 그 높이가 101인지부터 본다.",
  },
  {
    label: "같으면 ID 재사용",
    summary: "optimistic hit → FCU 생략",
    lit: ["check", "reuse", "delay", "get"] as readonly Step[],
    note: "높이가 101이면 미리 받아 둔 payload ID를 그대로 쓴다. 이 경로도 build를 시작한 때부터 잰 build delay가 아직 남았으면 마저 기다리며, 이미 지났으면 바로 getPayloadV3를 부른다.",
  },
  {
    label: "다르면 새 build",
    summary: "FCU(H100, attributes) → id101",
    lit: ["check", "fcu", "delay", "get"] as readonly Step[],
    note: "높이가 다르면 forkchoiceUpdatedV3에 H100과 payload 속성을 보내 새 build를 시작하고 id101을 받는다. 설정한 build delay를 기다린 뒤 getPayloadV3(id101)로 P101을 받는다.",
  },
  {
    label: "거래 하나로 포장",
    summary: "P101 + blob commitments + votes → C101",
    lit: ["get", "encode"] as readonly Step[],
    note: "P101과 blob commitment, 이전 높이의 vote 메시지를 서명 없는 Cosmos 거래 하나로 인코딩해 제안 C101에 넣는다. id101은 실행 클라이언트의 로컬 캐시에 속한 표식이라 재시작이나 만료 뒤까지 남는 영수증이 아니다.",
  },
  {
    label: "새 build 한 번의 시간",
    summary: "0.15+0.40+0.20+0.05 = 0.80초 < 10초",
    lit: ["fcu", "delay", "get", "encode"] as readonly Step[],
    note: "네 시간은 설명용 가정이며 측정값이 아니다. 10초 막대에서 0.80초는 8%를 차지한다. 그러나 평균 한 번만 보고 충분하다고 할 수는 없고, 재시도가 context를 다 쓰면 빈 제안 경로로 갈 수 있으므로 cold build·optimistic hit·unknown payload·timeout을 따로 봐야 한다.",
  },
] as const;

function Box({ on, title, body, dashed = false }: { on: boolean; title: string; body: string; dashed?: boolean }) {
  return (
    <div
      className={`min-w-0 rounded-lg border px-2 py-1.5 text-[10px] leading-4 transition-colors sm:px-2.5 sm:py-2 sm:leading-5 duration-300 motion-reduce:transition-none sm:text-xs ${
        on ? "border-[#2563eb] bg-background text-foreground" : "border-border text-muted-foreground/60"
      } ${dashed ? "border-dashed" : ""}`}
    >
      <p className="break-all font-mono font-semibold">{title}</p>
      <p className="break-keep">{body}</p>
    </div>
  );
}

function TimeBar({ max, label }: { max: number; label: string }) {
  const starts = SEGMENTS.map((_, i) => SEGMENTS.slice(0, i).reduce<number>((sum, seg) => sum + seg.sec, 0));
  return (
    <div className="min-w-0">
      <p className="text-[11px] text-muted-foreground sm:text-xs">{label}</p>
      <div className="relative mt-1 h-4 rounded-sm bg-muted/50">
        {SEGMENTS.map((seg, i) => (
          <div
            key={seg.name}
            className="absolute top-0 h-full"
            style={{ left: `${(starts[i] / max) * 100}%`, width: `${(seg.sec / max) * 100}%`, backgroundColor: seg.color }}
          />
        ))}
      </div>
      <div className="mt-0.5 flex justify-between font-mono text-[10px] text-muted-foreground sm:text-[11px]">
        <span>0</span>
        <span>{max}초</span>
      </div>
    </div>
  );
}

export default function PrepareBuildViz() {
  return (
    <SceneShell
      eyebrow="PrepareProposal · height 101"
      title="P101은 ID를 다시 쓰거나 새로 만들어 거래 하나에 담는다"
      description="파란 테두리가 그 장면에서 지나는 곳이다. optimistic payload는 다음 제안자라고 미리 보고 일찍 시작해 둔 build이고, payload ID는 실행 클라이언트가 그 build를 다시 찾는 로컬 표식이다."
      ariaLabel="PrepareProposal에서 payload ID를 다시 쓰는 갈래와 새 build 갈래, 포장, 시간 합계"
      scenes={SCENES}
      render={(active) => {
        const lit = new Set<Step>(SCENES[active].lit);
        return (
          <div className="min-w-0">
            <Box on={lit.has("check")} title="optimistic payload height = 101?" body="keeper head H100 · header AppHash A100 기준" />
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              <div className="grid min-w-0 content-start gap-2">
                <p className="text-[11px] font-semibold text-muted-foreground sm:text-xs">예 · optimistic hit</p>
                <Box on={lit.has("reuse")} title="기존 ID 재사용" body="FCU를 다시 보내지 않음" />
              </div>
              <div className="grid min-w-0 content-start gap-2">
                <p className="text-[11px] font-semibold text-muted-foreground sm:text-xs">아니오 · 새 build</p>
                <Box on={lit.has("fcu")} title="forkchoiceUpdatedV3" body="H100 + payload attributes → id101" />
              </div>
              <div className="hidden min-w-0 content-start gap-2 sm:grid">
                <p className="text-xs font-semibold text-muted-foreground">두 경로가 만나는 곳</p>
                <Box on={lit.has("delay")} title="build delay" body="build 시작부터 설정 시간까지" />
                <Box on={lit.has("get")} title="getPayloadV3(id101)" body="P101 envelope · blob commitments 수신" />
                <Box on={lit.has("encode")} title="unsigned tx 1개 → C101" body="P101 + blob commitments + 이전 height votes" />
              </div>
            </div>
            <div className="mt-2 grid gap-2 sm:hidden">
              <Box on={lit.has("delay")} title="build delay" body="build 시작부터 설정 시간까지" />
              <Box on={lit.has("get")} title="getPayloadV3(id101)" body="P101 envelope · blob commitments 수신" />
              <Box on={lit.has("encode")} title="unsigned tx 1개 → C101" body="P101 + blob commitments + 이전 height votes" />
            </div>
            <StableSceneStack
              active={active === 4 ? 1 : 0}
              className="mt-3"
              scenes={[
                <p key="wait" className="rounded-lg border border-dashed border-border px-3 py-2 text-[11px] leading-5 text-muted-foreground sm:text-xs">
                  마지막 장면에서 새 build 한 번의 시간을 10초 한도와 비교한다. 네 시간은 설명용 가정이다.
                </p>,
                <div key="time" className="grid gap-2 sm:grid-cols-2 sm:gap-x-6">
                  <TimeBar max={LIMIT} label={`10초 context 한도 안의 ${TOTAL.toFixed(2)}초 (가정)`} />
                  <TimeBar max={1} label="같은 0.80초를 0–1초 축으로 확대" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted-foreground sm:col-span-2 sm:text-[11px]">
                    {SEGMENTS.map((seg) => (
                      <span key={seg.name} className="inline-flex items-center gap-1">
                        <span className="inline-block h-2 w-2 rounded-sm" style={{ backgroundColor: seg.color }} />
                        {seg.name} {seg.sec.toFixed(2)}
                      </span>
                    ))}
                  </div>
                </div>,
              ]}
            />
          </div>
        );
      }}
    />
  );
}
