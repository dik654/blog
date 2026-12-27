import SceneShell from "./SceneShell";

/**
 * 본문 대응: #stream-credit — stream 1의 최대 창 M = 256 KiB.
 * 256 = 읽은 양 + 아직 안 읽은 buffer B + 남은 창 R. 후보 U = (M − R) − B, 보내는 조건 U ≥ M/2 = 128.
 * 200 도착 → R 56, B 200 / 72 읽음 → U 72 / 64 더 → U 136 → update 후 R = 56 + 136 = 192. 자동 확대는 제외.
 */
const M = 256;
const HALF = M / 2;

const STATES = [
  { read: 0, buffered: 0, remain: 256 },
  { read: 0, buffered: 200, remain: 56 },
  { read: 72, buffered: 128, remain: 56 },
  { read: 136, buffered: 64, remain: 56 },
  { read: 0, buffered: 64, remain: 192 },
] as const;

const SCENES = [
  { label: "처음", summary: "남은 창 256 KiB", note: "처음에는 스트림마다 256 KiB의 수신 창이 있다. 상대가 그만큼 보낼 수 있다는 뜻이다. 아직 도착한 데이터는 없다." },
  { label: "200 KiB 도착", summary: "남은 창 56 · 후보 0", note: "200 KiB가 도착하면 창은 56 KiB 남는다. 200 KiB가 전부 버퍼에 있으므로 읽은 양도 돌려줄 양도 0이다." },
  { label: "72 KiB 읽음", summary: "후보 72 < 문턱 128", note: "72 KiB를 읽으면 버퍼에 128 KiB가 남는다. 후보 (256 − 56) − 128 = 72 KiB가 최대 창의 절반인 128 KiB보다 작아 아직 WINDOW_UPDATE를 보내지 않는다." },
  { label: "64 KiB 더 읽음", summary: "후보 136 ≥ 128 → UPDATE", note: "밥이 모두 136 KiB를 읽어 버퍼에 64 KiB가 남았다. 후보 (256 − 56) − 64 = 136 KiB가 기준을 넘어 WINDOW_UPDATE로 136 KiB를 알린다." },
  { label: "update 뒤", summary: "56 + 136 = 192 KiB", note: "앨리스가 더 보낼 수 있는 양이 56 + 136 = 192 KiB로 늘어난다. 버퍼의 64 KiB는 밥이 읽을 때까지 한도에 더하지 않는다." },
] as const;

const COLORS = { read: "#16a34a", buffered: "#d97706", remain: "#2563eb" };

function Segment({ value, color, label }: { value: number; color: string; label: string }) {
  if (value === 0) return null;
  return (
    <div
      className="flex h-full min-w-0 items-center justify-center overflow-hidden border-r border-background font-mono text-[11px] font-bold text-white"
      style={{ width: `${(value / M) * 100}%`, backgroundColor: color }}
      title={label}
    >
      {value}
    </div>
  );
}

function Ledger({ active }: { active: number }) {
  const state = STATES[active];
  const candidate = M - state.remain - state.buffered;
  const sends = active === 3;
  const shownCandidate = active === 4 ? 0 : candidate;
  return (
    <div className="min-w-0 text-sm">
      <p className="text-xs font-bold text-muted-foreground">stream 1의 최대 창 256 KiB를 셋으로 나눈 장부</p>
      <div className="mt-2 flex h-9 w-full overflow-hidden rounded-sm border border-border bg-muted/30">
        <Segment value={state.read} color={COLORS.read} label="읽음" />
        <Segment value={state.buffered} color={COLORS.buffered} label="buffer" />
        <Segment value={state.remain} color={COLORS.remain} label="남은 창" />
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <span><span className="mr-1 inline-block size-2.5 rounded-sm align-middle" style={{ backgroundColor: COLORS.read }} />읽었지만 credit 미반환</span>
        <span><span className="mr-1 inline-block size-2.5 rounded-sm align-middle" style={{ backgroundColor: COLORS.buffered }} />도착했으나 안 읽음 (B)</span>
        <span><span className="mr-1 inline-block size-2.5 rounded-sm align-middle" style={{ backgroundColor: COLORS.remain }} />남은 창 (R)</span>
      </div>

      <p className="mt-5 text-xs font-bold text-muted-foreground">돌려줄 후보 U = (256 − R) − B 와 절반 문턱</p>
      <div className="relative mt-2 h-7 w-full rounded-sm border border-border bg-muted/30">
        <div className="h-full rounded-sm" style={{ width: `${(shownCandidate / M) * 100}%`, backgroundColor: sends ? COLORS.read : "#94a3b8" }} />
        <div className="absolute inset-y-[-4px] w-px" style={{ left: `${(HALF / M) * 100}%`, backgroundColor: "#dc2626" }} />
      </div>
      <div className="relative mt-1 h-4 font-mono text-[11px]">
        <span className="absolute left-0">0</span>
        <span className="absolute -translate-x-1/2" style={{ left: `${(HALF / M) * 100}%`, color: "#dc2626" }}>128</span>
        <span className="absolute right-0">256</span>
      </div>
      <p className="mt-2 font-mono text-xs">
        {active === 4 ? "UPDATE를 보낸 뒤 남은 창을 다시 센다" : `U = (256 − ${state.remain}) − ${state.buffered} = ${candidate} KiB → ${sends ? "WINDOW_UPDATE 보냄" : "보내지 않음"}`}
      </p>
    </div>
  );
}

export default function WindowLedgerViz() {
  return (
    <SceneShell
      eyebrow="stream 1 credit 장부"
      title="최대 창의 절반 이상을 읽어야 한도를 늘린다"
      description="위 막대는 스트림 1의 최대 창 256 KiB이고, 아래는 갱신으로 돌려줄 양이다. 단위는 KiB다. 왕복 시간에 따른 자동 확대는 제외했다."
      ariaLabel="stream 1 receive window의 읽음, buffer, 남은 창과 WINDOW_UPDATE 문턱"
      scenes={SCENES}
      render={(active) => <Ledger active={active} />}
    />
  );
}
