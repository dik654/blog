import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #launch-and-autotune의 AlgorithmBlock — instance 하나가 C의 tile 하나를 맡습니다.
 * BM = BN = 128, BK = 32는 본문 값. M = N = 256, K = 70, (pid_m, pid_n) = (0, 1)은 그림을 위한 가정.
 * cdiv(256,128) = 2, cdiv(70,32) = 3, 마지막 iteration의 유효 K = 70 − 2·32 = 6.
 */
const M = 256;
const K = 70;
const BM = 128;
const BK = 32;
const S = 0.5;

const SCENES: readonly (ShellScene & { k: number | null; acc: number; store: boolean })[] = [
  { label: "담당 위치", summary: "(pid_m, pid_n) = (0, 1)", note: "pid로 C에서 맡을 타일을 찾고 128 × 128칸의 누산값을 비운다. M과 N이 256이라면 출력 타일은 2 × 2로 네 장이다. 인스턴스 네 개가 맡는다.", k: null, acc: 0, store: false },
  { label: "k = 0", summary: "128×32 · 32×128 → 128×128", note: "tl.dot으로 128 × 32칸의 A와 32 × 128칸의 B를 곱해 더한다. 곱의 크기는 출력 타일과 같은 128 × 128이다.", k: 0, acc: 1, store: false },
  { label: "k = 1", summary: "K 방향으로 32칸 이동", note: "주소 묶음을 K 방향으로 타일 하나의 깊이인 BK만큼 옮긴다. 같은 누산값에 다음 곱을 더한다.", k: 1, acc: 2, store: false },
  { label: "k = 2 · K의 끝", summary: "mask: offs_k < 70 − 64 = 6", note: "K가 70이면 세 번 돌고 마지막 타일에는 실제 값이 여섯 줄이다. 나머지 26줄은 읽지 않고 other=0.0으로 채운다.", k: 2, acc: 3, store: false },
  { label: "마무리와 저장", summary: "acc → float16 → C에 저장", note: "반복이 끝나면 누산값을 float16으로 바꾸고 c_mask로 경계를 걸러 C에 쓴다. 이때 편향을 더하거나 활성화 함수를 적용하면 별도 커널을 띄우지 않아도 된다.", k: null, acc: 3, store: true },
];

const A_X = 12;
const B_X = 64;
const C_X = 206;
const TOP = 34;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GREEN = "#16a34a";
const SLATE = "#64748b";

export default function MatmulTileViz() {
  return (
    <SceneShell
      eyebrow="인스턴스 하나의 행렬 곱셈"
      title="K 방향으로 타일을 옮기며 곱을 C 타일 한 장에 더한다"
      description="A는 M행 K열, B는 K행 N열, C는 M행 N열이다. 같은 축척이다. 여기서는 M과 N을 256, K를 70으로 두고 (0, 1)을 맡았다."
      note="타일의 높이와 너비는 128이고 깊이는 32다. 옅은 칸은 마스크로 걸러 0을 채운다."
      ariaLabel="인스턴스 하나가 K 방향으로 A와 B 타일을 읽으며 C의 타일을 채우는 순서"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const hasK = scene.k !== null;
        const k = scene.k ?? 0;
        const tail = hasK && k === 2;
        const valid = tail ? K - k * BK : BK;
        return (
          <svg viewBox="0 0 346 186" className="mx-auto block w-full max-w-[440px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={A_X} y={22} fontSize={13} fontWeight={700} fill="currentColor">A</text>
            <text x={B_X} y={22} fontSize={13} fontWeight={700} fill="currentColor">B</text>
            <text x={C_X} y={22} fontSize={13} fontWeight={700} fill="currentColor">C</text>

            <rect x={A_X} y={TOP} width={K * S} height={M * S} fill={SLATE} fillOpacity={0.08} stroke={SLATE} strokeWidth={1} />
            <rect x={B_X} y={TOP} width={M * S} height={K * S} fill={SLATE} fillOpacity={0.08} stroke={SLATE} strokeWidth={1} />
            <rect x={C_X} y={TOP} width={M * S} height={M * S} fill={SLATE} fillOpacity={0.08} stroke={SLATE} strokeWidth={1} />
            <line x1={C_X + (M * S) / 2} y1={TOP} x2={C_X + (M * S) / 2} y2={TOP + M * S} stroke={SLATE} strokeWidth={1} strokeDasharray="3 3" />
            <line x1={C_X} y1={TOP + (M * S) / 2} x2={C_X + M * S} y2={TOP + (M * S) / 2} stroke={SLATE} strokeWidth={1} strokeDasharray="3 3" />

            {hasK && (
              <>
                <rect x={A_X + k * BK * S} y={TOP} width={BK * S} height={BM * S} fill={BLUE} fillOpacity={tail ? 0.1 : 0.32} stroke={BLUE} strokeWidth={1} />
                <rect x={A_X + k * BK * S} y={TOP} width={valid * S} height={BM * S} fill={BLUE} fillOpacity={0.45} />
                <rect x={B_X + BM * S} y={TOP + k * BK * S} width={BM * S} height={BK * S} fill={AMBER} fillOpacity={tail ? 0.1 : 0.32} stroke={AMBER} strokeWidth={1} />
                <rect x={B_X + BM * S} y={TOP + k * BK * S} width={BM * S} height={valid * S} fill={AMBER} fillOpacity={0.5} />
              </>
            )}

            <rect x={C_X + BM * S} y={TOP} width={BM * S} height={BM * S} fill={GREEN} fillOpacity={0.12 + 0.16 * scene.acc} stroke={GREEN} strokeWidth={1.25} />
            <text x={C_X + BM * S + (BM * S) / 2} y={TOP + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor">
              {scene.store ? "저장" : "acc"}
            </text>
            <text x={C_X + BM * S + (BM * S) / 2} y={TOP + 44} textAnchor="middle" fontSize={11} fill="currentColor">
              {scene.store ? "float16" : `${scene.acc}번 더함`}
            </text>

            <text x={A_X + (K * S) / 2} y={TOP + M * S + 14} textAnchor="middle" fontSize={10} fill="currentColor">K →</text>
            <text x={B_X + (M * S) / 2} y={22} textAnchor="middle" fontSize={10} fill="currentColor">N →</text>
            <text x={B_X} y={TOP + K * S + 26} fontSize={10} fill="currentColor">↓ K</text>
            <text x={C_X + (M * S) / 2} y={22} textAnchor="middle" fontSize={10} fill="currentColor">N →</text>
            <text x={B_X} y={TOP + M * S + 14} fontSize={11} fill="currentColor">
              {hasK ? `유효한 줄 ${valid}/${BK}` : scene.store ? "세 번 반복 완료" : "아직 읽기 전"}
            </text>
          </svg>
        );
      }}
    />
  );
}
