import SceneShell from "./SceneShell";

/**
 * 본문 대응: #derivation — S ⇒ array ⇒ [ value ] ⇒ [ 0 ].
 * 점선 칸 = nonterminal(아직 바뀌어야 함), 실선 칸 = terminal(출력에 남음).
 * 매 장면에서 바뀐 칸 하나만 강조하고, 아래에 지금까지 적용한 규칙을 순서대로 쌓는다.
 */
type Chip = { text: string; terminal: boolean; fresh: boolean };

const LINES: readonly (readonly Chip[])[] = [
  [{ text: "S", terminal: false, fresh: true }],
  [{ text: "array", terminal: false, fresh: true }],
  [
    { text: "[", terminal: true, fresh: true },
    { text: "value", terminal: false, fresh: true },
    { text: "]", terminal: true, fresh: true },
  ],
  [
    { text: "[", terminal: true, fresh: false },
    { text: "0", terminal: true, fresh: true },
    { text: "]", terminal: true, fresh: false },
  ],
];

const SCENES = [
  {
    label: "시작 기호",
    summary: "S",
    rule: "규칙을 적용하기 전",
    note: "점선으로 표시한 S는 다른 기호로 바꿔야 할 자리다. 이처럼 더 전개할 이름을 비단말 기호라 한다.",
  },
  {
    label: "배열 선택",
    summary: "S ⇒ array",
    rule: "S → array",
    note: "시작 기호 S를 배열을 뜻하는 array로 바꿨다. array도 비단말 기호라서 실제 출력에 남을 기호는 아직 하나도 없다.",
  },
  {
    label: "괄호와 값",
    summary: "array ⇒ [ value ]",
    rule: "array → [ value ]",
    note: "양쪽 괄호는 이대로 출력에 남는 단말 기호라 실선으로 그렸다. 가운데 점선 칸의 value만 한 번 더 바꾸면 된다.",
  },
  {
    label: "0으로 완성",
    summary: "[ value ] ⇒ [ 0 ]",
    rule: "value → 0",
    note: "value를 0으로 바꾸자 점선 칸이 사라졌다. 시작 기호에서 단말 기호만 남을 때까지 이어진 네 줄이 [0]의 유도 과정이다.",
  },
] as const;

function ChipBox({ chip, highlight }: { chip: Chip; highlight: boolean }) {
  return (
    <span
      className={`inline-flex min-w-[2.25rem] items-center justify-center rounded-md border px-2 py-1 font-mono text-sm font-bold ${
        chip.terminal ? "border-solid" : "border-dashed"
      } ${highlight ? "border-primary text-primary" : "border-border text-foreground"}`}
    >
      {chip.text}
    </span>
  );
}

export default function DerivationStepsViz() {
  return (
    <SceneShell
      eyebrow="문자열 하나의 유도 과정"
      title="S에서 출발해 [0]을 만드는 법"
      description="점선 칸은 다른 기호로 바뀌고 실선 칸은 출력에 그대로 남는다. 규칙을 한 번 적용할 때마다 바뀐 자리를 강조했다."
      ariaLabel="시작 기호 S에서 문자열 [0]까지 네 줄로 나타낸 유도 과정"
      scenes={SCENES}
      render={(active) => {
        const current = LINES[active];
        return (
          <div className="min-w-0">
            <div className="flex min-h-[4.5rem] flex-wrap items-center justify-center gap-2 rounded-lg border border-border px-3 py-4">
              {current.map((chip, index) => (
                <ChipBox key={`${chip.text}-${index}`} chip={chip} highlight={chip.fresh} />
              ))}
            </div>
            <p className="mt-2 text-center font-mono text-sm text-muted-foreground">{SCENES[active].rule}</p>
            <ol className="mt-4 space-y-1.5 border-l border-border pl-4">
              {LINES.map((line, row) => (
                <li
                  key={row}
                  className={`flex flex-wrap items-center gap-1.5 text-sm ${row > active ? "opacity-0" : row === active ? "" : "opacity-60"}`}
                  aria-hidden={row > active}
                >
                  <span className="w-5 font-mono text-muted-foreground">{row === 0 ? "" : "⇒"}</span>
                  {line.map((chip, index) => (
                    <span
                      key={`${row}-${index}`}
                      className={`rounded border px-1.5 font-mono ${chip.terminal ? "border-solid" : "border-dashed"} border-border`}
                    >
                      {chip.text}
                    </span>
                  ))}
                </li>
              ))}
            </ol>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span>
                <span className="mr-1 inline-block h-3 w-4 rounded-sm border border-dashed border-foreground/60 align-middle" />
                비단말 기호 · 더 바뀜
              </span>
              <span>
                <span className="mr-1 inline-block h-3 w-4 rounded-sm border border-solid border-foreground/60 align-middle" />
                단말 기호 · 출력에 남음
              </span>
              <span className="text-primary">강조 칸 · 이번에 생긴 기호</span>
            </div>
          </div>
        );
      }}
    />
  );
}
