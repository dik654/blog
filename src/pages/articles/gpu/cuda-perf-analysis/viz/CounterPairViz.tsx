import SceneShell from "./SceneShell";

/**
 * 본문 대응: #counter-correlation — 같은 DRAM 수치라도 함께 놓는 counter에 따라 가설이 갈린다.
 * A: DRAM 89% + L2 hit 20% → 재사용 부족. B: DRAM 똑같이 높음 + L2 hit 85% → 첫 fetch·write 확인.
 * C: DRAM 20% + long scoreboard → latency를 숨기지 못했을 수 있음.
 */
type Row = { name: string; value: number | null; text: string };

const SCENES = [
  {
    label: "DRAM 처리량만 볼 때",
    summary: "DRAM 89% → HBM이 바쁘다",
    rows: [
      { name: "DRAM 처리량", value: 89, text: "89%" },
      { name: "L2 적중률", value: null, text: "아직 안 봄" },
      { name: "long scoreboard", value: null, text: "아직 안 봄" },
    ],
    hypothesis: "HBM이 바쁘다는 점만 알 수 있다.",
    next: "다른 지표를 더 살펴본다.",
    note: "DRAM 처리량은 HBM이 얼마나 바쁜지 보여 준다. 왜 바쁜지는 다른 지표와 함께 봐야 알 수 있다.",
  },
  {
    label: "L2 적중률 20%를 함께 볼 때",
    summary: "데이터를 충분히 다시 쓰지 못했을 수 있다",
    rows: [
      { name: "DRAM 처리량", value: 89, text: "89%" },
      { name: "L2 적중률", value: 20, text: "20%" },
      { name: "long scoreboard", value: null, text: "–" },
    ],
    hypothesis: "L2의 많은 요청이 HBM까지 가므로 재사용이 부족할 수 있다.",
    next: "타일 안에서 값을 다시 써 본다.",
    note: "요청량의 20%만 L2에서 찾으면 나머지 80%가 HBM으로 간다고 어림한다. 타일 안에서 같은 데이터를 여러 번 쓰도록 바꾸고 전송량이 줄어드는지 살핀다.",
  },
  {
    label: "DRAM은 같고 L2 적중률이 85%일 때",
    summary: "처음 읽는 양과 쓰는 양을 확인한다",
    rows: [
      { name: "DRAM 처리량", value: 89, text: "앞과 같음" },
      { name: "L2 적중률", value: 85, text: "85%" },
      { name: "long scoreboard", value: null, text: "–" },
    ],
    hypothesis: "대부분을 L2에서 찾는데도 HBM이 바쁘다.",
    next: "처음 읽는 양이나 쓰기 전송량이 큰지 확인한다.",
    note: "DRAM 처리량이 같아도 적중률이 85%라면 앞과 같은 변경을 바로 적용하기 어렵다. 처음 가져오는 양이 많거나 쓰기가 잦은지 확인한다.",
  },
  {
    label: "DRAM 20%에 long scoreboard가 두드러질 때",
    summary: "대역폭이 원인이 아닐 수 있다",
    rows: [
      { name: "DRAM 처리량", value: 20, text: "20%" },
      { name: "L2 적중률", value: null, text: "–" },
      { name: "long scoreboard", value: null, text: "두드러짐" },
    ],
    hypothesis: "메모리 응답을 기다리는 동안 다른 작업을 하지 못했을 수 있다.",
    next: "실행 가능한 워프와 서로 독립적으로 응답을 기다리는 요청을 확인한다.",
    note: "DRAM 처리량이 20%인데 long scoreboard 대기가 많다면 응답을 기다리는 시간이 문제일 수 있다. 연관성만으로 원인을 확정할 수 없다. 한 가지를 바꾼 뒤 실제 시간과 지표가 함께 예상대로 바뀌는지 본다.",
  },
] as const satisfies readonly { label: string; summary: string; rows: readonly Row[]; hypothesis: string; next: string; note: string }[];

function CounterRow({ row }: { row: Row }) {
  const known = row.value !== null;
  const badge = !known && row.text !== "–" && row.text !== "아직 안 봄";
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_4.5rem] items-center gap-2 text-[11px] sm:grid-cols-[9rem_minmax(0,1fr)_7.5rem] sm:text-sm">
      <span className="font-mono text-muted-foreground">{row.name}</span>
      <div className="h-4 min-w-0 rounded-sm bg-muted/40">
        {known ? <div className="h-full rounded-sm" style={{ width: `${row.value}%`, backgroundColor: "#2563eb" }} /> : null}
        {badge ? <div className="h-full w-full rounded-sm border border-dashed" style={{ borderColor: "#d97706" }} /> : null}
      </div>
      <span className={`text-right font-mono ${known || badge ? "font-bold" : "text-muted-foreground"}`}>{row.text}</span>
    </div>
  );
}

export default function CounterPairViz() {
  return (
    <SceneShell
      eyebrow="지표 두 개를 함께 읽기"
      title="같은 DRAM 사용률이라도 L2 적중률에 따라 살펴볼 것이 다르다"
      description="막대는 지표별 백분율이다. long scoreboard는 워프가 전역 메모리 등에서 값을 읽은 결과를 기다리는 경우를 포함한다. 이 예에서는 두드러진다는 설명만 있고 수치는 없어 점선으로 표시했다."
      ariaLabel="DRAM 사용률과 L2 적중률, long scoreboard 대기를 함께 볼 때 원인 후보가 달라지는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <div className="space-y-2">
              {scene.rows.map((row) => <CounterRow key={row.name} row={row} />)}
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch">
              <div className="flex min-h-[4.5rem] flex-col justify-center rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#7c3aed" }}>
                <span className="text-[11px] font-bold" style={{ color: "#7c3aed" }}>가설</span>
                <span className="break-keep leading-6">{scene.hypothesis}</span>
              </div>
              <span aria-hidden className="hidden self-center text-center text-primary sm:block">→</span>
              <div className="flex min-h-[4.5rem] flex-col justify-center rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#0f766e" }}>
                <span className="text-[11px] font-bold" style={{ color: "#0f766e" }}>다음에 볼 것</span>
                <span className="break-keep leading-6">{scene.next}</span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
