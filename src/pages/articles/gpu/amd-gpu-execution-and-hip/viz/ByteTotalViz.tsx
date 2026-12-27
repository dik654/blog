import CellRow, { type CellTone } from "./CellRow";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case — 원소 4바이트 64개 배열 두 개를 더한다(가정).
 * 64 × 4 = 256바이트, 256 × 2 = 512바이트 읽기, 512 + 256 = 768바이트, 세로 한 줄마다 덧셈 1번 → 64번.
 */
const ROWS = ["입력 A", "입력 B", "결과"] as const;

const SCENES = [
  { label: "배열 하나", summary: "64 × 4 = 256바이트", shown: [true, false, false], note: "칸마다 4바이트 원소가 하나씩 들어간다. 64칸을 채우면 입력 A 하나만으로 256바이트다." },
  { label: "두 입력 읽기", summary: "256 × 2 = 512바이트", shown: [true, true, false], note: "입력 B도 같은 크기라 읽을 데이터가 모두 512바이트다." },
  { label: "결과 쓰기", summary: "512 + 256 = 768바이트", shown: [true, true, true], note: "결과 배열에 256바이트를 쓰면 읽고 쓴 유효 데이터가 모두 768바이트다." },
  { label: "덧셈 세기", summary: "세로 한 줄 = 덧셈 1번 → 64번", shown: [true, true, true], note: "A와 B에서 같은 번호의 원소를 더해 그 번호에 결과를 쓴다. 세로줄 64개 중 37번에 표시했다." },
] as const;

const BYTES = [256, 256, 256];

export default function ByteTotalViz() {
  return (
    <SceneShell
      eyebrow="데이터 양 세기"
      title="768바이트와 덧셈 64번은 어디서 나올까?"
      description="모든 띠에서 같은 위치의 칸은 같은 번호다. 번호는 0~63이다. 원소의 크기와 개수는 예시로 정했다."
      ariaLabel="입력 두 개와 결과 하나의 칸을 세어 768바이트와 덧셈 64번을 얻는 과정"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        const shownRows: readonly boolean[] = scene.shown;
        const total = shownRows.reduce((sum, shown, row) => sum + (shown ? BYTES[row] : 0), 0);
        return (
          <div className="min-w-0 space-y-2">
            {ROWS.map((name, row) => {
              const tone = (id: number): CellTone => {
                if (!scene.shown[row]) return "off";
                if (index === 3 && id === 37) return "hot";
                return row === 2 ? "soft" : "on";
              };
              return (
                <div key={name} className="grid grid-cols-[3.25rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-xs">
                  <span className="font-semibold">{name}</span>
                  <CellRow count={64} tone={tone} />
                  <span className="text-right font-mono">{scene.shown[row] ? BYTES[row] : ""}</span>
                </div>
              );
            })}
            <div className="grid grid-cols-[3.25rem_minmax(0,1fr)_2.5rem] items-center gap-2 border-t border-border pt-2 text-xs font-bold">
              <span>합계</span>
              <span className="text-muted-foreground">{index === 3 ? "37번 줄 = A[37] + B[37]" : "바이트"}</span>
              <span className="text-right font-mono">{total}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
