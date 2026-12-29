import SceneShell from "./SceneShell";

/**
 * 본문 대응: #backend-dispatch — I_{p,f} = R_{p,f}[d].
 * 행 = primitive·field/curve로 정해지는 dispatcher, 열 = active device type.
 * 본문 예: BN254 NTT dispatcher에는 CUDA 구현이 등록됨.
 * BLS12-381 MSM의 CUDA 칸이 비어 있는 것은 "설치 ≠ 등록"을 보이려는 가정이다.
 */
const DISPATCHERS = ["BN254 · NTT", "BLS12-381 · MSM"] as const;
const DEVICES = ["CPU", "CUDA"] as const;

const OK = "#16a34a";
const MISS = "#d97706";
const ACCENT = "#2563eb";

const SCENES = [
  {
    label: "행은 연산별 등록표, 열은 장치 종류",
    summary: "CUDA를 설치해도 빈칸이 있을 수 있다",
    row: -1,
    note: "연산과 유한체 또는 곡선에 따라 등록표가 달라진다. 장치별 구현을 불러오면 그 구현이 지원하는 칸만 채워진다. 여기서는 차이를 보이려고 BLS12-381의 MSM에 해당하는 CUDA 칸을 비웠다.",
  },
  {
    label: "BN254의 NTT를 요청한다",
    summary: "NTT 행과 CUDA 열에서 함수를 찾는다",
    row: 0,
    note: "먼저 BN254의 NTT에 해당하는 행을 고른다. 현재 장치가 CUDA이므로 CUDA 열을 본다. 이 칸에 등록한 NTT 함수를 호출한다.",
  },
  {
    label: "BLS12-381의 MSM을 요청한다",
    summary: "CUDA 열의 새 행은 비어 있다",
    row: 1,
    note: "현재 장치는 같아도 행이 다르다. 이 예에서는 CUDA 칸이 비어서 지원하지 않는다는 오류가 난다. CPU에 맡기려면 호출하는 쪽에서 전환을 기록한다.",
  },
] as const;

/** [dispatcher][device] 등록 여부. CPU 칸은 이 예에서 조회하지 않으므로 null */
const REGISTERED: readonly (readonly (boolean | null)[])[] = [
  [null, true],
  [null, false],
];

export default function DispatcherGridViz() {
  return (
    <SceneShell
      eyebrow="두 단계 조회"
      title="같은 CUDA라도 요청마다 확인할 칸이 다르다"
      description="연산과 유한체 또는 곡선으로 행을 고른다. 현재 장치가 CUDA라서 이 예에서는 CPU 열을 조회하지 않는다."
      ariaLabel="요청에 맞는 등록표를 고른 뒤 현재 장치의 종류로 함수를 찾는 순서"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2 text-xs sm:text-sm">
              <span className="text-muted-foreground">연산 ↓ 장치 →</span>
              {DEVICES.map((d) => (
                <span
                  key={d}
                  className="rounded-md border px-2 py-1 text-center font-semibold"
                  style={{ borderColor: d === "CUDA" && scene.row >= 0 ? ACCENT : "#94a3b8" }}
                >
                  {d}
                  {d === "CUDA" ? " (사용 중)" : ""}
                </span>
              ))}
              {DISPATCHERS.map((name, r) => (
                <div key={name} className="contents">
                  <span
                    className="flex items-center rounded-md border px-2 py-2 font-semibold"
                    style={{ borderColor: scene.row === r ? ACCENT : "#94a3b8", borderWidth: scene.row === r ? 1.25 : 1 }}
                  >
                    {name}
                  </span>
                  {DEVICES.map((d, c) => {
                    const reg = REGISTERED[r][c];
                    const hit = scene.row === r && d === "CUDA";
                    const color = reg === null ? "#94a3b8" : reg ? OK : MISS;
                    const text = reg === null ? "조회 안 함" : reg ? "구현 등록됨" : "비어 있음 (가정)";
                    return (
                      <span
                        key={d}
                        className={`flex min-h-[2.75rem] items-center justify-center rounded-md border px-1 py-2 text-center leading-5 ${reg === false ? "border-dashed" : ""}`}
                        style={{ borderColor: hit ? color : "#94a3b880", borderWidth: hit ? 1.25 : 1, color: reg === null ? "#94a3b8" : color, opacity: scene.row >= 0 && !hit ? 0.5 : 1 }}
                      >
                        {text}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="mt-4 grid min-h-[3.5rem] grid-cols-1 gap-2 text-xs sm:text-sm">
              {scene.row === -1 && (
                <p className="rounded-md border border-dashed px-3 py-2 text-muted-foreground" style={{ borderColor: "#94a3b8" }}>
                  연산과 유한체로 행을 고르고 현재 장치의 열을 읽는다.
                </p>
              )}
              {scene.row === 0 && (
                <p className="rounded-md border px-3 py-2" style={{ borderColor: OK, color: OK }}>
                  CUDA의 NTT 함수를 실행하고 스트림의 작업이 끝나면 결과를 검증한다.
                </p>
              )}
              {scene.row === 1 && (
                <p className="rounded-md border border-dashed px-3 py-2" style={{ borderColor: MISS, color: MISS }}>
                  지원하지 않는다는 오류를 낸다. CPU로 자동 전환하지 않는다.
                </p>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
