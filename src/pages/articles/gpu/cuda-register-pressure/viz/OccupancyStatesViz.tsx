import SceneShell from "./SceneShell";

/**
 * 본문 대응: #residency — 하드웨어 최대 64 warps ⊃ theoretical 48 ⊃ active ⊃ eligible.
 * 64·48은 37 registers·128-thread 사례. active 32와 eligible 12는 그림을 위한 가정이다.
 */
const BLOCK_SLOTS = 16;
const BLOCK_WARPS = 4;
const THEORETICAL_BLOCKS = 12;
const ACTIVE_BY_BLOCK = [4, 4, 4, 3, 3, 3, 2, 2, 2, 2, 2, 1] as const;
const ELIGIBLE_BY_BLOCK = [2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0] as const;
const ACTIVE_TOTAL = ACTIVE_BY_BLOCK.reduce<number>((sum, count) => sum + count, 0);
const ELIGIBLE_TOTAL = ELIGIBLE_BY_BLOCK.reduce<number>((sum, count) => sum + count, 0);

const SCENES = [
  { label: "하드웨어 최대치", summary: "분모는 64워프", note: "이 장치는 최대 64워프를 동시에 둘 수 있다. 네 칸이 한 묶음으로 128스레드 블록 하나에 해당한다. 열여섯 묶음이면 64칸이다." },
  { label: "Theoretical occupancy", summary: "48/64 = 75%", note: "자원 한도에서 계산한 최대 배치 비율이다. 레지스터 37개를 쓰는 128스레드 사례에서는 12블록, 48워프를 배치할 수 있다. 실제 실행 중에 관측한 값과 구별한다." },
  { label: "Active warp", summary: `${ACTIVE_TOTAL}/64 = ${(ACTIVE_TOTAL / 64) * 100}% (가정)`, note: `일찍 끝난 워프가 빠져 ${ACTIVE_TOTAL}개가 남았다고 하자. 이 수를 같은 64와 비교하면 실측 점유율을 구할 수 있다. 수집 구간과 분모에 쓰는 주기는 프로파일러의 지표 정의를 따른다.` },
  { label: "Eligible warp", summary: `${ELIGIBLE_TOTAL}개만 명령 가능 (가정)`, note: `지금 명령을 낼 수 있는 워프의 수다. 나머지 활성 워프는 다음 입력을 기다린다고 가정했다. 배치한 워프가 많아도 준비된 워프가 적으면 명령을 발행하지 못하는 때가 생긴다.` },
] as const;

function seatMark(scene: number, block: number, warp: number) {
  if (scene === 0 || block >= THEORETICAL_BLOCKS) return "empty";
  if (scene === 1) return "placed";
  const activeCount = (ACTIVE_BY_BLOCK as readonly number[])[block];
  if (warp >= activeCount) return "placed";
  if (scene === 2) return "active";
  return warp < (ELIGIBLE_BY_BLOCK as readonly number[])[block] ? "eligible" : "active";
}

const SEAT = {
  empty: { className: "border-border bg-background", glyph: "" },
  placed: { className: "border-primary/60 border-dashed", glyph: "○" },
  active: { className: "border-primary bg-primary/20", glyph: "●" },
  eligible: { className: "border-primary bg-primary/50 font-bold", glyph: "▶" },
} as const;

export default function OccupancyStatesViz() {
  return (
    <SceneShell
      eyebrow="네 가지 수"
      title="최대 자리 수와 실제로 명령을 낼 수 있는 워프 수를 비교한다"
      description="작은 칸 하나가 워프 하나다. 다음 장면은 앞 장면의 칸 중 조건에 맞는 것만 고른다."
      note="64와 48은 등급 7.0 사례다. 활성 워프 32개와 준비된 워프 12개는 임의로 정했다. 칸의 위치는 설명용이고 프로파일러의 출력과 무관하다."
      ariaLabel="워프 수의 하드웨어 최대치와 이론상 상한, 활성 워프와 명령 발행이 가능한 워프의 비교"
      scenes={SCENES}
      render={(active) => (
        <div>
          <div className="grid grid-cols-8 gap-1.5 sm:gap-3">
            {Array.from({ length: BLOCK_SLOTS }, (_, block) => (
              <div key={block} className="grid grid-cols-2 gap-[2px]">
                {Array.from({ length: BLOCK_WARPS }, (_, warp) => {
                  const seat = SEAT[seatMark(active, block, warp)];
                  return (
                    <span key={warp} className={`flex h-4 items-center justify-center border text-[9px] leading-none sm:h-6 sm:text-[11px] ${seat.className}`}>
                      {seat.glyph}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">빈칸은 미사용 · ○ 배치됨(종료 포함) · ● 활성 · ▶ 발행 가능</p>
        </div>
      )}
    />
  );
}
