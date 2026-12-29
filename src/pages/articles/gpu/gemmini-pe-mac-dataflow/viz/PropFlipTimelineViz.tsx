import SceneShell from "./SceneShell";

/**
 * 본문 대응: #double-buffer — OS에서 prop=0이면 c1 누적·c2 out_c 쪽, prop=1이면 반대.
 * last_s = 직전 유효 사이클의 prop, flip = (last_s ≠ prop), shift_offset = flip ? shift : 0.
 * 사이클 열은 설명용 가정: 모든 사이클 유효, 구간 길이 2(= C₀₀의 reduction 항 2개), t0은 직전 구간.
 * 값: c1 = 11(미리 적재) → 21 → 42, 경계에서 out_c = 42 >> shift (PE.scala: c1 >> shift_offset).
 */
const COLS = ["t0", "t1", "t2", "t3", "t4", "t5"] as const;

const ROWS = [
  { name: "prop", cells: ["1", "0", "0", "1", "1", "0"] },
  { name: "last_s", cells: ["·", "1", "0", "0", "1", "1"] },
  { name: "flip", cells: ["·", "1", "0", "1", "0", "1"] },
  { name: "shift_offset", cells: ["·", "shift", "0", "shift", "0", "shift"] },
  { name: "누적하는 칸", cells: ["c2", "c1", "c1", "c2", "c2", "c1"] },
  { name: "out_c 쪽 칸", cells: ["c1", "c2", "c2", "c1", "c1", "c2"] },
  { name: "C₀₀ 값", cells: ["c1←11", "c1=21", "c1=42", "42\n≫shift", "", ""] },
] as const;

const SCENES = [
  {
    label: "t1 · 구간 시작",
    summary: "flip=1 · c1 = 21",
    note: "prop이 1에서 0으로 바뀌었다. last_s=1과 달라서 flip=1이다. c2에 남은 직전 구간의 값은 shift만큼 오른쪽으로 옮겨 보낸다. c1에서는 미리 받은 11에 2×5를 더해 21을 얻는다.",
  },
  {
    label: "t2 · 같은 구간",
    summary: "flip=0 · c1 = 42",
    note: "prop은 그대로 0이다. last_s에도 t1의 0이 들어 있어 flip과 shift_offset은 모두 0이다. 같은 c1에서 21에 3×7을 더해 42를 얻는다.",
  },
  {
    label: "t3 · 다음 경계",
    summary: "flip=1 · out_c = 42≫shift",
    note: "prop이 1로 바뀌어 flip이 켜진다. c1의 값 42를 shift만큼 오른쪽으로 옮겨 out_c로 보낸다. c2에서는 다음 출력을 계산한다.",
  },
  {
    label: "t4 · 구간 유지",
    summary: "flip=0 · shift_offset=0",
    note: "prop과 last_s가 모두 1이다. flip은 꺼지고 같은 구간의 나머지 사이클 동안 shift_offset은 0이다.",
  },
  {
    label: "t5 · 다시 교대",
    summary: "flip=1 · t1과 같은 역할",
    note: "prop이 다시 0이 되면서 flip이 켜진다. c1은 누적을 맡고 c2는 out_c에 연결된다. 구간이 바뀐 첫 유효 사이클에만 flip이 켜진다.",
  },
] as const;

export default function PropFlipTimelineViz() {
  return (
    <SceneShell
      eyebrow="prop · last_s · flip"
      title="prop이 바뀔 때만 flip이 켜진다"
      description="한 열이 한 사이클이다. 모든 사이클이 유효하고 한 구간은 두 사이클이라고 가정한다. t0은 직전 구간이다. 현재 prop과 직전 유효 사이클에 저장한 last_s가 다르면 flip은 1이다. 가운데점은 표시하지 않은 값이다."
      ariaLabel="OS에서 prop, last_s, flip, shift_offset과 c1·c2 역할이 사이클마다 어떻게 바뀌는지"
      scenes={SCENES}
      render={(active) => {
        const col = active + 1;
        return (
          <div className="grid min-w-0 grid-cols-[4.6rem_repeat(6,minmax(0,1fr))] text-center font-mono text-[10px] [overflow-wrap:anywhere] leading-4 sm:grid-cols-[6.5rem_repeat(6,minmax(0,1fr))] sm:text-xs sm:leading-5">
            <div />
            {COLS.map((name, index) => (
              <div key={name} className={`border-b border-border py-1 font-bold ${index === col ? "text-primary" : "text-muted-foreground"}`}>
                {name}
              </div>
            ))}
            {ROWS.map((row) => (
              <div key={row.name} className="contents">
                <div className="flex items-center border-b border-border/60 py-1.5 pr-1 text-left font-sans font-semibold text-foreground">{row.name}</div>
                {row.cells.map((cell, index) => {
                  const current = index === col;
                  const past = index < col;
                  const flipOn = row.name === "flip" && cell === "1";
                  return (
                    <div
                      key={index}
                      className={`flex min-w-0 items-center justify-center whitespace-pre-line border-b border-border/60 px-0.5 py-1.5 ${current ? "bg-primary/10 font-bold text-foreground" : past ? "text-foreground/80" : "text-muted-foreground/50"} ${flipOn && (current || past) ? "text-red-700 dark:text-red-400" : ""}`}
                    >
                      {cell}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
