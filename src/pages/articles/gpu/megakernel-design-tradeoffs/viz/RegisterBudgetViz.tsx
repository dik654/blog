import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #resource-sharing — register 예산이 task 별 최대값으로 고정되고(128),
 * 그 값이 SM register file 65,536 을 warp 몇 개로 자르는지(16 vs 51), 이어 붙이면 합이 되는지(288 > 255).
 * 4,096 = 128×32, 1,280 = 40×32, 65,536÷4,096 = 16, 65,536÷1,280 = 51.2 → 51.
 */
const SCENES = [
  { label: "작업별 요구량", summary: "max(128, 96, 40) = 128", note: "작업마다 분기하고 값이 살아 있는 시간이 겹치지 않으면 가장 큰 요구량으로 잡을 수 있다. 점선까지는 쓰지 않아도 잡아 둔다. 정규화도 스레드당 128개씩 차지한다." },
  { label: "스레드당 128개", summary: "65,536 ÷ 4,096 = warp 16", note: "한 워프의 스레드가 32개라서 레지스터를 4,096개씩 쓴다. SM의 레지스터 65,536개에 16워프가 들어간다. 이렇게 동시에 상주하는 워프가 최대치에서 차지하는 비율이 점유율이다." },
  { label: "스레드당 40개", summary: "65,536 ÷ 1,280 ≈ warp 51", note: "정규화를 따로 실행하면 워프당 1,280개씩 써서 51워프가 들어가고 256개가 남는다. 같은 커널에 묶으면 정규화도 16워프까지만 들어간다. 다른 제약은 생략했다." },
  { label: "값을 함께 보관하면", summary: "96 + 64 + 128 = 288 > 255", note: "앞 결과가 레지스터에 계속 남아 있으면 필요한 수를 더한다. 96개와 64개를 합친 160개는 한도 안에 든다. 셋째 단계에 128개가 더 필요하면 255개를 33개 넘어 일부를 밖에 저장할 수 있다." },
] as const;

const NEEDS = [
  { name: "GEMM", need: 128, color: "#2563eb" },
  { name: "어텐션", need: 96, color: "#7c3aed" },
  { name: "정규화", need: 40, color: "#059669" },
] as const;

const STAGES = [
  { label: "96", need: 96, color: "#7c3aed" },
  { label: "64", need: 64, color: "#0891b2" },
  { label: "128", need: 128, color: "#2563eb" },
] as const;

const AXIS = 300;
const LIMIT = 255;
const FILE = 65536;

function Strip({ label, unit, count, color, dim }: { label: string; unit: number; count: number; color: string; dim?: boolean }) {
  return (
    <div className={dim ? "opacity-40" : ""}>
      <p className="mb-1 text-xs font-semibold">{label}</p>
      <div className="flex h-8 overflow-hidden rounded-sm border border-border">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} className="h-full border-r border-background" style={{ width: `${(unit / FILE) * 100}%`, backgroundColor: `${color}55` }} />
        ))}
      </div>
    </div>
  );
}

export default function RegisterBudgetViz() {
  const stageStarts = STAGES.map((_, index) => STAGES.slice(0, index).reduce<number>((sum, stage) => sum + stage.need, 0));
  return (
    <SceneShell
      eyebrow="레지스터 배정"
      title="스레드당 40개를 쓰는 작업에 왜 128개를 잡을까"
      description="128개, 96개, 40개, 64개는 계산 예시다. SM에는 레지스터가 65,536개 있다고 가정한다."
      ariaLabel="작업별 요구량과 최댓값, 한 SM에 들어가는 워프 수, 여러 단계를 이었을 때의 레지스터 합계"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={[
            <div key="needs" className="space-y-3">
              {NEEDS.map((row) => (
                <div key={row.name} className="grid grid-cols-[4.25rem_minmax(0,1fr)_2rem] items-center gap-2 text-xs">
                  <span className="font-semibold">{row.name}</span>
                  <div className="relative h-6 rounded-sm border border-dashed border-border" style={{ width: "100%" }}>
                    <div className="h-full rounded-sm" style={{ width: `${(row.need / 128) * 100}%`, backgroundColor: `${row.color}55` }} />
                  </div>
                  <span className="text-right font-mono">{row.need}</span>
                </div>
              ))}
              <p className="text-xs leading-5 text-muted-foreground">점선은 스레드마다 잡아 둔 128개를 뜻한다.</p>
            </div>,
            <div key="w128" className="space-y-3">
              <Strip label="스레드당 128개 → 16워프" unit={4096} count={16} color="#2563eb" />
              <Strip label="스레드당 40개" unit={1280} count={51} color="#059669" dim />
            </div>,
            <div key="w40" className="space-y-3">
              <Strip label="스레드당 128개 → 16워프" unit={4096} count={16} color="#2563eb" dim />
              <Strip label="스레드당 40개 → 51워프" unit={1280} count={51} color="#059669" />
            </div>,
            <div key="sum">
              <div className="relative h-8 rounded-sm bg-muted/40">
                {STAGES.map((stage, index) => (
                  <span
                    key={stage.label}
                    className="absolute inset-y-0 flex items-center justify-center border-r border-background font-mono text-xs font-bold"
                    style={{ left: `${(stageStarts[index] / AXIS) * 100}%`, width: `${(stage.need / AXIS) * 100}%`, backgroundColor: `${stage.color}40` }}
                  >
                    {stage.label}
                  </span>
                ))}
                <div className="absolute inset-y-0 border-y border-r border-dashed" style={{ left: `${(LIMIT / AXIS) * 100}%`, width: `${((288 - LIMIT) / AXIS) * 100}%`, borderColor: "#dc2626", backgroundColor: "#dc262633" }} />
                <div className="absolute -inset-y-1 w-px" style={{ left: `${(LIMIT / AXIS) * 100}%`, backgroundColor: "#dc2626" }} />
              </div>
              <div className="relative mt-2 h-5 text-xs">
                <span className="absolute font-mono" style={{ left: `${(160 / AXIS) * 100}%`, transform: "translateX(-50%)" }}>160</span>
                <span className="absolute whitespace-nowrap font-mono font-bold" style={{ left: `${(LIMIT / AXIS) * 100}%`, transform: "translateX(-50%)", color: "#dc2626" }}>상한 255</span>
              </div>
              <p className="mt-1 text-right font-mono text-xs font-bold">스레드당 288개로 한도보다 33개 많다</p>
            </div>,
          ]}
        />
      )}
    />
  );
}
