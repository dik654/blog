import FusionSceneShell from "./FusionSceneShell";

/**
 * 본문 대응: #release-gate 끝 — fusion은 kernel 사이 HBM traffic과 GPU 실행 시간을, CUDA graph는 짧은 kernel을
 * 낼 때마다 드는 CPU launch 제출 비용을 줄인다. 둘은 함께 적용할 수 있고 graph는 fusion 뒤 남은 제출 비용을 줄인다.
 * 위 줄 = CPU가 낸 제출, 아래 줄 = GPU에서 실행되는 kernel(파랑)과 kernel 사이 HBM 중간값 왕복(주황).
 * kernel 6개, 이웃 두 개씩 합쳐 3개가 되는 구성과 칸 폭은 가정. 시간 눈금이 아니다.
 */
const SCENES = [
  {
    label: "짧은 커널 여섯 개를 따로 실행한다",
    summary: "제출 6회 · 커널 6개 · 중간값 왕복 5회",
    note: "CPU가 커널마다 실행 요청을 한 번씩 보낸다. 이 예에서는 각 커널이 끝날 때 중간값을 HBM에 쓰고 다음 커널이 다시 읽는다.",
    fused: false,
    graph: false,
  },
  {
    label: "커널을 둘씩 묶으면 중간값 왕복이 줄어든다",
    summary: "제출 3회 · 커널 3개 · 중간값 왕복 2회",
    note: "이웃한 두 커널을 합치면 둘 사이에서 중간값을 주고받는 일이 사라진다. 남은 커널 세 개는 CPU가 하나씩 실행을 요청한다.",
    fused: true,
    graph: false,
  },
  {
    label: "그래프를 재생하면 CPU는 한 번만 요청한다",
    summary: "제출 1회 · 커널 6개 · 중간값 왕복 5회",
    note: "실행할 그래프를 한 번 준비해 두면 재생 요청 한 번에 커널 여섯 개가 실행된다. 커널 수와 HBM 왕복 횟수는 그대로다.",
    fused: false,
    graph: true,
  },
  {
    label: "커널을 합친 뒤 그래프로 묶어 실행한다",
    summary: "제출 1회 · 커널 3개 · 중간값 왕복 2회",
    note: "커널을 합쳐 GPU가 중간값을 주고받는 횟수를 줄인다. 남은 세 커널을 그래프로 묶으면 CPU도 실행을 한 번만 요청하면 된다.",
    fused: true,
    graph: true,
  },
] as const;

const W = 340;
const H = 148;
const X0 = 70;
const CPU_Y = 30;
const GPU_Y = 92;
const KW = 30;
const HW = 10;

export default function GraphVsFusionViz() {
  return (
    <FusionSceneShell
      eyebrow="커널 융합과 CUDA 그래프"
      title="커널을 합치면 중간값 왕복이 줄고 그래프를 쓰면 실행 요청이 줄어든다"
      description="위는 CPU가 실행을 요청하는 횟수다. 아래는 GPU에서 실행하는 커널을 파란색으로, 중간값이 HBM을 오가는 구간을 주황색으로 표시했다. 예시로 커널 여섯 개를 그렸다. 칸의 폭은 실행 시간과 무관하다."
      ariaLabel="커널을 합칠 때와 CUDA 그래프를 쓸 때 달라지는 GPU 실행과 CPU 요청 횟수"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const kernels = scene.fused ? 3 : 6;
        const kernelW = scene.fused ? KW * 2 : KW;
        const gpuParts = Array.from({ length: kernels * 2 - 1 }, (_, part) => part);
        const partX = (part: number) => X0 + Math.floor((part + 1) / 2) * kernelW + Math.floor(part / 2) * HW;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={6} y={CPU_Y + 4} fontSize={13} fontWeight={700} fill="#334155">CPU 제출</text>
            <text x={6} y={GPU_Y + 4} fontSize={13} fontWeight={700} fill="#334155">GPU 실행</text>
            <line x1={X0} x2={334} y1={CPU_Y + 14} y2={CPU_Y + 14} stroke="#e2e8f0" strokeWidth={1} />
            <line x1={X0} x2={334} y1={GPU_Y + 18} y2={GPU_Y + 18} stroke="#e2e8f0" strokeWidth={1} />
            {scene.graph ? (
              <g>
                <rect x={X0} y={CPU_Y - 10} width={86} height={20} rx={4} fill="#ede9fe" stroke="#7c3aed" strokeWidth={1} />
                <text x={X0 + 43} y={CPU_Y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="#5b21b6">그래프 재생</text>
              </g>
            ) : (
              Array.from({ length: kernels }, (_, index) => (
                <g key={index}>
                  <rect x={X0 + index * 32} y={CPU_Y - 10} width={26} height={20} rx={4} fill="#f1f5f9" stroke="#475569" strokeWidth={1} />
                  <text x={X0 + index * 32 + 13} y={CPU_Y + 4} textAnchor="middle" fontSize={13} fill="#334155">L{index + 1}</text>
                </g>
              ))
            )}
            {gpuParts.map((part) => {
              const isKernel = part % 2 === 0;
              const x = partX(part);
              return isKernel ? (
                <g key={part}>
                  <rect x={x} y={GPU_Y - 12} width={kernelW} height={24} rx={4} fill="#dbeafe" stroke="#2563eb" strokeWidth={1} />
                  <text x={x + kernelW / 2} y={GPU_Y + 4} textAnchor="middle" fontSize={13} fill="#1e3a8a">{scene.fused ? `K${part + 1}+${part + 2}` : `K${part / 2 + 1}`}</text>
                </g>
              ) : (
                <rect key={part} x={x} y={GPU_Y - 8} width={HW} height={16} rx={2} fill="#fde68a" stroke="#b45309" strokeWidth={1} />
              );
            })}
            <text x={6} y={136} fontSize={13} fill="#64748b">
              {scene.fused ? "파란 두 칸을 합치면 사이의 주황 칸이 사라진다" : "주황 칸은 중간값을 HBM에 쓰고 다시 읽는 구간이다"}
            </text>
          </svg>
        );
      }}
    />
  );
}
