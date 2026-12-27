import SceneShell from "./SceneShell";

/**
 * 본문 대응: #floating-options — Floating Point 문서 §2.3의 예. A=1+2⁻²³, B=−(1+2⁻²²).
 * A×A = 1+2⁻²²+2⁻⁴⁶. 단정도는 1 뒤로 소수 23자리까지 담으므로 2⁻⁴⁶은 곱을 먼저 반올림하면 사라진다.
 */
const HEAD = ["1", "2⁻²²", "2⁻²³", "⋯", "2⁻⁴⁶"];
type Row = { name: string; digits: string[]; strong?: boolean; lost?: boolean };

const SCENES: readonly { label: string; summary: string; note: string; rows: readonly Row[] }[] = [
  {
    label: "정확한 곱",
    summary: "1 + 2⁻²² + 2⁻⁴⁶",
    note: "A × A를 전개하면 세 항이 나온다. 1 근처에서 단정도로 담을 수 있는 소수 부분은 이진수 23자리다. 맨 끝 항 2⁻⁴⁶은 이 경계를 벗어난다.",
    rows: [
      { name: "A×A", digits: ["1", "1", "0", "", "1"], strong: true },
      { name: "B", digits: ["", "", "", "", ""] },
      { name: "결과", digits: ["", "", "", "", ""] },
    ],
  },
  {
    label: "곱을 먼저 반올림",
    summary: "최종값 0",
    note: "곱을 먼저 단정도로 반올림하면 2⁻⁴⁶이 사라진다. 남은 1 + 2⁻²²에 B를 더하면 서로 지워져 0이 된다. 반올림을 두 번 하는 경로다.",
    rows: [
      { name: "반올림한 곱", digits: ["1", "1", "0", "", "✕"], lost: true },
      { name: "B", digits: ["−1", "−1", "0", "", ""] },
      { name: "결과", digits: ["0", "0", "0", "", "0"], strong: true },
    ],
  },
  {
    label: "더한 뒤 한 번 반올림",
    summary: "최종값 2⁻⁴⁶",
    note: "FMA는 정확한 곱에 B를 더한 뒤 한 번 반올림한다. 큰 항이 먼저 지워지고 2⁻⁴⁶만 남는다. 이 값은 단독으로 표현할 수 있다. 다른 커널의 결과는 따로 확인해야 한다.",
    rows: [
      { name: "정확한 곱", digits: ["1", "1", "0", "", "1"] },
      { name: "B", digits: ["−1", "−1", "0", "", ""] },
      { name: "결과", digits: ["0", "0", "0", "", "1"], strong: true },
    ],
  },
];

export default function FmaRoundingViz() {
  return (
    <SceneShell
      eyebrow="반올림 횟수"
      title="곱을 먼저 반올림하면 맨 끝 항이 사라진다"
      description="A = 1 + 2⁻²³, B = −(1 + 2⁻²²)일 때 A × A + B를 계산한다. 한 칸이 이진수 한 자리다. 2⁻²³ 오른쪽 진한 선은 1 근처에서 단정도로 담을 수 있는 경계다. 가운데 몇 자리는 줄여 표시했다."
      ariaLabel="A 곱하기 A 더하기 B를 두 번 반올림하면 0, 한 번 반올림하면 2의 마이너스 46승이 되는 자릿수 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 overflow-x-auto">
            <div className="grid min-w-[17rem] grid-cols-[4.75rem_repeat(3,minmax(0,1fr))_1.25rem_minmax(0,1fr)] gap-1 text-center font-mono text-xs">
              <span />
              {HEAD.map((head, index) => (
                <span key={head} className={`py-1 text-muted-foreground ${index === 2 ? "border-r border-foreground/70" : ""}`}>{head}</span>
              ))}
              {scene.rows.map((row) => (
                <div key={row.name} className="contents">
                  <span className={`self-center text-left font-sans leading-4 break-keep ${row.strong ? "font-bold" : "text-muted-foreground"}`}>{row.name}</span>
                  {row.digits.map((digit, index) => {
                    if (index === 3) return <span key={index} className="self-center text-muted-foreground">⋯</span>;
                    const crossed = row.lost && index === 4;
                    return (
                      <span
                        key={index}
                        className={`flex h-9 items-center justify-center rounded border ${index === 2 ? "border-r-foreground/70" : ""} ${
                          crossed ? "border-dashed border-red-600 font-bold text-red-700 dark:text-red-400" : digit && digit !== "0" ? "border-primary bg-primary/10 font-bold" : "border-border bg-background"
                        }`}
                      >
                        {digit}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
