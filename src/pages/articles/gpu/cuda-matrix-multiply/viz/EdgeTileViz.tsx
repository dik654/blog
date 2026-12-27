import StepSceneShell from "./StepSceneShell";

/**
 * 본문 대응: #tiled 경계 문단 — 10×10(M=N=K=10)을 T=4 tile로 나누면 ceil(10/4)=3, block 3×3=9개가 12×12를 덮는다.
 * 모서리 블록(row 8~11, col 8~11)은 K stage 3번(k 0~3, 4~7, 8~11)을 돈다.
 * 범위 밖 load는 0으로 채우고(k=10,11 · row/col 10,11), store는 row<10 && col<10인 2×2=4칸만 한다.
 * 어느 block을 보여 줄지는 경계를 보이려는 선택이다.
 */
const SIZE = 10;
const T = 4;
const BLOCKS = Math.ceil(SIZE / T);
const PADDED = BLOCKS * T;
const B0 = (BLOCKS - 1) * T;

type Mode = { kind: "blocks" } | { kind: "stage"; k0: number } | { kind: "store" };

const countValid = (start: number) => Array.from({ length: T }, (_, i) => start + i).filter((index) => index < SIZE).length;
const EDGE_VALID = countValid(B0);

const SCENES = [
  {
    label: "블록 나누기",
    summary: `10 ÷ 4를 올려 ${BLOCKS}, 총 ${BLOCKS * BLOCKS}블록`,
    mode: { kind: "blocks" } as Mode,
    note: `10×10을 4×4로 나누면 가로세로 ${BLOCKS}개씩, ${PADDED}×${PADDED}칸이 필요하다. 회색 점선으로 그린 10번과 11번은 행렬 밖이다. 오른쪽 아래 블록 하나를 따라가 보자.`,
  },
  {
    label: "K stage 1 · k=0~3",
    summary: `A 유효 ${EDGE_VALID * countValid(0)}/16 · B 유효 ${countValid(0) * EDGE_VALID}/16`,
    mode: { kind: "stage", k0: 0 } as Mode,
    note: "모서리 블록은 A의 8~11번 행과 B의 8~11번 열을 맡는다. 10번과 11번은 행렬 밖이다. 읽기 전에 범위를 확인하고 없는 값은 공유 메모리에 0을 채운다.",
  },
  {
    label: "K stage 2 · k=4~7",
    summary: `A 유효 ${EDGE_VALID * countValid(4)}/16 · B 유효 ${countValid(4) * EDGE_VALID}/16`,
    mode: { kind: "stage", k0: 4 } as Mode,
    note: "K 방향으로 다음 조각을 가져와 같은 자리에 담는다. 현재 조각을 모두 읽도록 두 번째 동기화 지점에서 기다렸다가 교체한다.",
  },
  {
    label: "K stage 3 · k=8~11",
    summary: `A 유효 ${EDGE_VALID * countValid(8)}/16 · B 유효 ${countValid(8) * EDGE_VALID}/16`,
    mode: { kind: "stage", k0: 8 } as Mode,
    note: "마지막 조각에서는 k가 10과 11일 때도 0을 넣는다. 0을 곱해 더하면 유효한 결과는 바뀌지 않는다. 이때도 블록의 모든 스레드가 동기화에 참여한다.",
  },
  {
    label: "store guard",
    summary: `16칸 중 ${EDGE_VALID * EDGE_VALID}칸만 기록`,
    mode: { kind: "store" } as Mode,
    note: "16개 스레드가 함께 계산하고 기다린다. 결과는 행과 열 번호가 모두 10 미만인 네 칸에만 쓴다. 블록 전체를 건너뛰면 이 네 칸을 잃는다.",
  },
] as const;

const BLUE = "#2563eb";
const AMBER = "#d97706";
const GREEN = "#059669";
const RED = "#dc2626";
const GRAY = "#94a3b8";
const VIOLET = "#7c3aed";

type Look = { color: string | null; dashed: boolean; mark: string };

function Matrix({ title, look }: { title: string; look: (row: number, col: number) => Look }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-center text-[11px] font-bold text-muted-foreground sm:text-xs">{title}</p>
      <div className="mx-auto grid max-w-[11rem] grid-cols-3 gap-[3px]">
        {Array.from({ length: BLOCKS * BLOCKS }, (_, block) => {
          const blockRow = Math.floor(block / BLOCKS);
          const blockCol = block % BLOCKS;
          return (
            <div key={block} className="grid grid-cols-4 gap-px">
              {Array.from({ length: T * T }, (_, cell) => {
                const row = blockRow * T + Math.floor(cell / T);
                const col = blockCol * T + (cell % T);
                const { color, dashed, mark } = look(row, col);
                const outside = row >= SIZE || col >= SIZE;
                return (
                  <span
                    key={cell}
                    className="flex aspect-square items-center justify-center font-mono text-[7px] font-bold leading-none sm:text-[8px]"
                    style={{
                      borderWidth: 1,
                      borderStyle: dashed || outside ? "dashed" : "solid",
                      borderColor: color ?? (outside ? GRAY : `${GRAY}80`),
                      backgroundColor: color ? `${color}30` : "transparent",
                      color: color ?? GRAY,
                    }}
                  >
                    {mark}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const inBlock = (index: number) => index >= B0 && index < B0 + T;

export default function EdgeTileViz() {
  return (
    <StepSceneShell
      eyebrow="끝이 남는 행렬"
      title="10×10을 4×4로 나누면 모서리에 빈칸이 생긴다"
      description="한 칸은 원소 하나다. 12×12 중 점선으로 표시한 10번과 11번은 행렬 밖이다. 이번에 읽어 온 A와 B는 파랑과 주황으로 구분했다. 보라색은 읽기 대신 0을 넣은 자리다."
      ariaLabel="10×10을 4×4씩 나눠 모서리에 0을 채우고 결과를 쓸 곳을 확인하는 과정"
      scenes={SCENES}
      render={(active) => {
        const mode = SCENES[active].mode;
        const none: Look = { color: null, dashed: false, mark: "" };
        const stageLook = (inRange: boolean, valid: boolean, color: string): Look =>
          !inRange ? none : valid ? { color, dashed: false, mark: "" } : { color: VIOLET, dashed: true, mark: "0" };
        const aLook = (row: number, col: number): Look => {
          if (mode.kind !== "stage") return none;
          const inRange = inBlock(row) && col >= mode.k0 && col < mode.k0 + T;
          return stageLook(inRange, row < SIZE && col < SIZE, BLUE);
        };
        const bLook = (row: number, col: number): Look => {
          if (mode.kind !== "stage") return none;
          const inRange = row >= mode.k0 && row < mode.k0 + T && inBlock(col);
          return stageLook(inRange, row < SIZE && col < SIZE, AMBER);
        };
        const cLook = (row: number, col: number): Look => {
          if (!inBlock(row) || !inBlock(col)) return none;
          if (mode.kind === "store") return row < SIZE && col < SIZE ? { color: GREEN, dashed: false, mark: "" } : { color: RED, dashed: true, mark: "×" };
          return { color: GREEN, dashed: false, mark: "" };
        };
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
              <Matrix title="A의 행과 순번 k" look={aLook} />
              <Matrix title="B의 순번 k와 열" look={bLook} />
              <div className="col-span-2 mx-auto w-1/2 min-w-0 sm:col-span-1 sm:w-full">
                <Matrix title="C · block 3×3" look={cLook} />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground sm:text-xs">
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 border align-middle" style={{ borderColor: GREEN, backgroundColor: `${GREEN}30` }} />
                모서리 블록
              </span>
              <span>
                <span className="mr-1 inline-block h-2.5 w-2.5 border border-dashed align-middle" style={{ borderColor: GRAY }} />
                행렬 밖
              </span>
              <span>0 = zero-fill</span>
              <span>× 표시 칸은 쓰지 않음</span>
            </div>
          </div>
        );
      }}
    />
  );
}
