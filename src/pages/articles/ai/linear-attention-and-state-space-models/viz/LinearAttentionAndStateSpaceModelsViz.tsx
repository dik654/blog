import { useId } from "react";
import SceneShell from "./SceneShell";

const SCENES = [
  {
    label: "기록 추가",
    summary: "토큰당 512바이트",
    note: "토큰이 하나 늘 때마다 어텐션은 키와 값 한 쌍을 남긴다. 차원이 128이고 원소마다 2바이트면 한 쌍은 2 × 128 × 2 = 512바이트다. 토큰 5개면 2,560바이트다.",
  },
  {
    label: "상태 갱신",
    summary: "128 × 128칸 유지",
    note: "선형 어텐션은 새 키와 값으로 표 하나를 만들어 기존 상태에 더한다. 칸마다 4바이트를 쓰면 128 × 128 × 4 = 65,536바이트다. 정규화 벡터를 빼고 비교하면 토큰이 128개일 때 두 저장량이 같다.",
  },
  {
    label: "저장량 비교",
    summary: "65,536개 토큰",
    note: "한 칸은 64 KiB다. 키와 값은 65,536 × 512바이트로 32 MiB를 차지하고, 상태 행렬은 64 KiB에 머문다. 이 예에서 저장량의 비는 512배다.",
  },
  {
    label: "혼합 구조",
    summary: "8층 중 한 층만 어텐션",
    note: "한 층에만 키와 값을 남기면 이 층에서는 각 토큰을 다시 조회할 수 있다. 나머지 일곱 층의 상태가 7 × 64 KiB를 쓰므로 합계는 32 MiB와 448 KiB다. 여덟 층 모두 어텐션이면 256 MiB다.",
  },
] as const;

function GrowingRecord({ update }: { update: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <p className="font-bold">키와 값</p>
        <div className="mt-2 flex h-20 items-end gap-1 border-b border-border" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n} className={update ? "w-full bg-muted-foreground/40" : "w-full bg-primary"} style={{ height: `${n * 20}%` }} />
          ))}
        </div>
        <p className="mt-2">토큰 1~5개</p>
      </div>
      <div>
        <p className="font-bold">상태 행렬</p>
        <div className="mt-2 grid h-20 grid-cols-8 gap-0.5" aria-hidden="true">
          {Array.from({ length: 32 }, (_, i) => <span key={i} className={update ? "bg-primary" : "bg-muted-foreground/40"} />)}
        </div>
        <p className="mt-2">같은 칸 갱신</p>
      </div>
    </div>
  );
}

function MemoryGrid() {
  const pattern = useId();
  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      {["키와 값", "상태 행렬"].map((name, i) => (
        <div key={name}>
          <p className="font-bold">{name}</p>
          <svg className="mt-2 h-20 w-full text-primary" viewBox="0 0 128 64" role="img"
            aria-label={i ? "한 칸, 64 KiB" : "32열 16행을 모두 채운 512칸, 32 MiB"}>
            {!i && (
              <defs>
                <pattern id={pattern} width="4" height="4" patternUnits="userSpaceOnUse">
                  <rect width="3" height="3" fill="currentColor" />
                </pattern>
              </defs>
            )}
            <rect width="128" height="64" fill="currentColor" opacity="0.06" />
            {i ? <rect width="3" height="3" fill="currentColor" /> : <rect width="128" height="64" fill={`url(#${pattern})`} />}
          </svg>
          <p className="mt-2">{i ? "1칸 · 64 KiB" : "512칸 · 32 MiB"}</p>
        </div>
      ))}
    </div>
  );
}

function LayerRecord() {
  return (
    <div className="space-y-4 text-sm">
      {["여덟 층 모두 어텐션", "한 층만 어텐션"].map((label, row) => (
        <div key={label}>
          <p className="font-bold">{label}</p>
          <div className="mt-1 grid grid-cols-8 gap-1 text-center text-xs">
            {Array.from({ length: 8 }, (_, i) => row === 0 || !i
              ? <span key={i} className="border border-primary bg-primary/10 py-2">KV</span>
              : <span key={i} className="border border-border py-2">상태</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LinearAttentionAndStateSpaceModelsViz() {
  return (
    <SceneShell
      eyebrow="어텐션과 선형 어텐션"
      title="토큰이 늘면 어느 쪽이 커질까?"
      description="입력 하나와 헤드 하나에서 FP16 키·값과 FP32 상태 행렬을 비교한다. 정규화 벡터는 계산에서 뺐다. 첫 두 그림은 기록의 모양을 보여 준다. 셋째 그림에서 같은 단위로 크기를 비교한다."
      ariaLabel="토큰별 키와 값, 고정된 상태 행렬의 저장량 비교"
      scenes={SCENES}
      vizName="linear-attention-state-space"
      render={(active) => active < 2 ? <GrowingRecord update={active === 1} /> : active === 2 ? <MemoryGrid /> : <LayerRecord />}
    />
  );
}
