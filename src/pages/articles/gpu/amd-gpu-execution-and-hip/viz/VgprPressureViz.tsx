import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mechanism — VGPR 사용량이 커지면 상주 wave가 줄거나 scratch로 spill될 수 있고, LDS를 많이 쓰는 block도 상주를 제한한다.
 * 칸 수는 관계를 보이려는 설명용입니다. 실제 register 수가 본문에 없으므로 숫자를 적지 않습니다.
 */
const POOL = 12;

const SCENES = [
  { label: "값을 적게 쓰면", summary: "여러 묶음이 함께 머문다", perWave: 2, spill: 0, lds: 0, note: "웨이브프런트마다 쓰는 VGPR이 적으면 한정된 레지스터 공간에 여러 묶음의 값을 함께 보관할 수 있다." },
  { label: "임시 배열을 더하면", summary: "덧셈 64번 · 동시 실행 감소", perWave: 4, spill: 0, lds: 0, note: "묶음마다 더 많은 칸이 필요해 동시에 머물 수 있는 웨이브프런트가 줄어든다. 덧셈 수가 같아도 더 느려질 수 있다." },
  { label: "칸이 모자라면", summary: "전용 임시 메모리로 스필", perWave: 12, spill: 4, lds: 0, note: "레지스터에 다 담지 못한 값은 레지스터 밖의 전용 임시 메모리(private scratch)에 옮길 수 있다. 이를 스필이라고 한다." },
  { label: "LDS를 많이 쓰면", summary: "블록 수에 제약이 생긴다", perWave: 0, spill: 0, lds: 4, note: "LDS는 VGPR과 다른 자원이다. 한 블록에서 LDS를 많이 써도 동시에 머물 수 있는 블록 수가 줄 수 있다. 칸 수는 설명을 위한 예다." },
] as const;

const COLORS = ["bg-primary/70", "bg-primary/35"];

function Pool({ name, groupSize, spill = 0 }: { name: string; groupSize: number; spill?: number }) {
  const cells = Array.from({ length: POOL }, (_, id) => id);
  return (
    <div className="min-w-0">
      <p className="mb-1 text-xs font-semibold">{name}</p>
      <div className="grid grid-cols-12 gap-px border border-muted-foreground/60 p-px">
        {cells.map((id) => {
          const wave = groupSize ? Math.floor(id / groupSize) : -1;
          return (
            <span key={id} className={`flex h-8 items-center justify-center text-xs font-bold ${wave < 0 ? "" : COLORS[wave % 2]}`}>
              {groupSize && id % groupSize === 0 ? <span className="rounded bg-background px-0.5 text-[11px] leading-4">{wave + 1}</span> : null}
            </span>
          );
        })}
      </div>
      <div className="mt-2 flex min-h-8 items-center gap-1 text-xs">
        {spill > 0 && (
          <>
            <span className="font-semibold text-red-700 dark:text-red-400">scratch</span>
            {Array.from({ length: spill }, (_, id) => (
              <span key={id} className="h-6 w-6 rounded-sm border border-dashed border-red-600" />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default function VgprPressureViz() {
  return (
    <SceneShell
      eyebrow="상주 자원"
      title="임시 값이 늘면 왜 더 적은 묶음이 머물까?"
      description="띠가 VGPR 저장소다. 같은 번호의 칸들이 웨이브프런트 하나에 속한다. 칸 수는 예시다."
      ariaLabel="웨이브프런트마다 쓰는 VGPR이 늘 때 동시 실행과 스필에 미치는 영향과 LDS 용량의 제약"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return scene.lds ? (
          <div className="space-y-2">
            <Pool name="VGPR" groupSize={2} />
            <Pool name="LDS · 같은 숫자가 블록 하나" groupSize={scene.lds} />
          </div>
        ) : (
          <div className="space-y-2">
            <Pool name="VGPR" groupSize={scene.perWave} spill={scene.spill} />
            <div className="min-h-[5.25rem]" aria-hidden />
          </div>
        );
      }}
    />
  );
}
