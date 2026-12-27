import CellRow, { type CellTone } from "./CellRow";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #source — i = y×width + x와 i < width×height 검사가 축별 검사와 달라지는 자리.
 * 숫자는 본문의 64×1, 1024×1024, block 16뿐입니다. 비정렬 폭은 본문에 값이 없어 width·k 기호로 적고,
 * 칸 수는 설명용입니다. (width+k, 0)과 (k, 1)은 모두 i = width + k입니다.
 */
const WIDTH_CELLS = 37;
const RUN_CELLS = 48;
const TOTAL_CELLS = 74;
const K = 3;
const OUTSIDE = WIDTH_CELLS + K;

interface Scene {
  label: string;
  summary: string;
  note: string;
  kind: "single" | "grid";
  run: number;
  a?: boolean;
  b?: boolean;
  axis?: boolean;
}

const SCENES: readonly Scene[] = [
  { label: "64×1", summary: "0 × 64 + 37 = 37", kind: "single", run: 64, note: "너비 64, 높이 1, 블록 크기 64 × 1에서 37번은 x = 37, y = 0이다. 두 좌표를 한 줄의 번호로 바꾼 값 i도 37이다. 너비 밖으로 나가는 칸은 없다." },
  { label: "줄이 둘이면", summary: "1 × width + k = width + k", kind: "grid", run: WIDTH_CELLS, b: true, note: "둘째 줄의 x = k는 윗줄의 칸을 모두 지난 뒤 k칸 더 가면 나온다. 여기서 k는 너비보다 작은 x 좌표다." },
  { label: "너비가 안 맞으면", summary: "x = width + k, y = 0", kind: "grid", run: RUN_CELLS, a: true, note: "배열 너비가 블록 너비의 배수가 아니면 마지막 블록에 너비 밖의 회색 칸이 생길 수 있다. 여기서 i = width + k는 두 줄의 원소 수보다 작아 원본 검사를 통과한다." },
  { label: "같은 칸으로 모임", summary: "(width + k, 0)과 (k, 1) → 같은 i", kind: "grid", run: RUN_CELLS, a: true, b: true, note: "폭 밖의 작업과 둘째 줄의 작업이 같은 출력 칸을 가리킨다. 이 예에서는 i가 같으면 더할 값도 같지만 두 작업이 한 칸에 동시에 쓰는 상황은 피해야 한다." },
  { label: "축별로 검사하면", summary: "x ≥ width → 제외", kind: "grid", run: RUN_CELLS, a: true, b: true, axis: true, note: "x < width와 y < height를 각각 확인하면 폭 밖의 작업이 제외돼 그 칸에는 (k, 1)만 쓴다. 크기를 바꿀 때는 두 축의 경계와 커널 실행 범위를 함께 검증한다." },
];

function gridTone(scene: Scene, row: number) {
  return (x: number): CellTone => {
    if (x >= RUN_CELLS) return "off";
    if (row === 0 && x === OUTSIDE && scene.a) return scene.axis ? "bad" : "hot";
    if (row === 1 && x === K && scene.b) return "hot";
    if (x >= WIDTH_CELLS) return scene.run === RUN_CELLS ? "dim" : "off";
    return "on";
  };
}

export default function BoundsCheckViz() {
  return (
    <SceneShell
      eyebrow="2차원 번호와 경계"
      title="원소 번호만 검사하면 두 좌표가 같은 칸을 가리킬 수 있을까?"
      description="칸 하나가 작업 하나다. 두 줄의 칸 수는 설명을 위한 예다. 회색 칸은 마지막 블록에서 너비를 벗어난 작업이다."
      ariaLabel="원소 번호만 검사했을 때와 두 축을 따로 검사했을 때의 차이"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        if (scene.kind === "single") {
          return (
            <div className="space-y-1">
              <p className="text-xs font-semibold">y=0 · x 0–63</p>
              <CellRow count={64} tone={(x) => (x === 37 ? "hot" : "on")} height="h-7" />
              <p className="pt-2 font-mono text-xs">a[37] = b[37] + c[37]</p>
            </div>
          );
        }
        return (
          <div className="min-w-0 space-y-1">
            <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-1 font-mono text-xs">
              <span />
              <div className="relative h-4 text-muted-foreground">
                <span className="absolute left-0">x=0</span>
                <span className="absolute -translate-x-1/2" style={{ left: `${(WIDTH_CELLS / RUN_CELLS) * 100}%` }}>width</span>
              </div>
              <span>y=0</span>
              <CellRow count={RUN_CELLS} tone={gridTone(scene, 0)} height="h-6" />
              <span>y=1</span>
              <CellRow count={RUN_CELLS} tone={gridTone(scene, 1)} height="h-6" />
            </div>
            <p className="pt-2 text-xs font-semibold">1차원 출력 배열 a · width×height칸</p>
            <CellRow count={TOTAL_CELLS} tone={(i) => (i === OUTSIDE && (scene.a || scene.b) ? "hot" : "soft")} height="h-5" />
            <p className="pt-1 font-mono text-xs font-bold">
              {scene.axis ? "x<width && y<height → (k, 1)만" : scene.a && scene.b ? "a[width + k] ← 두 작업" : scene.a ? "a[width + k] ← (width + k, 0)" : "a[width + k] ← (k, 1)"}
            </p>
          </div>
        );
      }}
    />
  );
}
