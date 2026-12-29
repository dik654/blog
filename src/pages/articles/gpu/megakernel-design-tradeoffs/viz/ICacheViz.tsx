import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #code-footprint — 같은 축 위의 cache 용량과 code 크기, task 전환 순서.
 * 12 KiB ÷ 16 B = 768, 128 KiB ÷ 16 B = 8,192 (Volta V100 측정값).
 * "수천 instruction" 의 대표값 2,000 과 operator 10 × 2,000 = 20,000, task 열은 그림용 가정이다.
 */
const SCENES = [
  { label: "캐시 두 곳", summary: "768 · 8,192 instruction", note: "볼타 V100에서 명령어 한 개는 16바이트다. 스케줄러당 L0는 약 12KiB라서 약 768개, SM당 L1은 128KiB라서 약 8,192개가 들어간다. 호퍼에는 이 수치를 그대로 쓸 수 없다." },
  { label: "반복을 풀면", summary: "2,000개가 768개를 넘는다", note: "행렬 곱셈의 반복을 풀어 명령어가 수천 개가 되면 L0에 다 들어가지 않는다. 그림에서는 2,000개로 가정한다." },
  { label: "연산 열 개", summary: "2,000개씩 10묶음이면 8,192개를 넘는다", note: "같은 크기의 연산 열 개를 한 커널에 모으면 L1도 넘는다. 작업이 바뀔 때 필요한 코드가 캐시 밖에 있을 수 있다." },
  { label: "전환 횟수", summary: "11번에서 1번으로 줄인다", note: "캐시에 없던 명령어를 L1에서 채울 때 수십 클록, L2에서 채울 때 수백 클록이 걸린다고 하자. 한 SM에 같은 종류를 연달아 놓으면 다시 읽을 일이 줄어든다." },
] as const;

const AXIS = 20000;

function Row({ label, value, shown, color, dashed }: { label: string; value: number; shown: boolean; color: string; dashed?: boolean }) {
  return (
    <div className={`grid grid-cols-[5.75rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs ${shown ? "" : "invisible"}`}>
      <span className="font-semibold leading-4">{label}</span>
      <div className="h-5 min-w-0 rounded-sm bg-muted/40">
        <div className={`h-full rounded-sm border ${dashed ? "border-dashed" : ""}`} style={{ width: `${(value / AXIS) * 100}%`, borderColor: color, backgroundColor: `${color}40` }} />
      </div>
      <span className="text-right font-mono">{value.toLocaleString("en-US")}</span>
    </div>
  );
}

const MIXED = ["G", "A", "G", "A", "G", "A", "G", "A", "G", "A", "G", "A"] as const;
const GROUPED = ["G", "G", "G", "G", "G", "G", "A", "A", "A", "A", "A", "A"] as const;

function Sequence({ title, tasks }: { title: string; tasks: readonly string[] }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold">{title}</p>
      <div className="grid grid-cols-12 gap-0.5">
        {tasks.map((task, index) => {
          const switched = index > 0 && tasks[index - 1] !== task;
          return (
            <span
              key={index}
              className={`flex h-7 items-center justify-center rounded-sm border text-xs font-bold ${switched ? "border-l-2" : ""}`}
              style={{
                borderColor: "#94a3b8",
                borderLeftColor: switched ? "#dc2626" : "#94a3b8",
                backgroundColor: task === "G" ? "#2563eb26" : "#05966926",
              }}
            >
              {task}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function ICacheViz() {
  return (
    <SceneShell
      eyebrow="명령어 캐시"
      title="연산 열 개를 모으면 캐시에 얼마나 들어갈까"
      description="막대의 단위는 명령어 개수다. 축의 끝은 항상 20,000개다. 가장 가까운 캐시가 L0이고 그다음이 L1이다."
      ariaLabel="명령어 캐시 용량과 반복문 하나, 연산 열 개의 코드 크기, 작업 순서에 따른 전환 횟수"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack
          active={active === 3 ? 1 : 0}
          scenes={[
            <div key="sizes" className="space-y-2.5">
              <Row label="L0" value={768} shown color="#2563eb" />
              <Row label="L1" value={8192} shown color="#7c3aed" />
              <Row label="반복문 1개" value={2000} shown={active >= 1} color="#d97706" dashed />
              <Row label="연산 10개" value={20000} shown={active >= 2} color="#dc2626" dashed />
            </div>,
            <div key="order" className="space-y-3">
              <Sequence title="번갈아 배치 · 전환 11번" tasks={MIXED} />
              <Sequence title="같은 종류끼리 · 전환 1번" tasks={GROUPED} />
              <p className="text-xs leading-5 text-muted-foreground">G는 행렬 곱셈, A는 어텐션이다. 왼쪽의 붉은 선에서 작업이 바뀐다.</p>
            </div>,
          ]}
        />
      )}
    />
  );
}
