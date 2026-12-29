import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #persistence "Fallback의 실제 조건".
 * 어떤 fallback을 쓰는지 → health=true인 서비스만 질의 → 가장 최근 에포크만 남김 → 가장 자주 나온 루트.
 * 서비스 S1~S5, epoch 100·101, root R1·R2는 모두 설명용 가정이다.
 * 계산: S3 제외(health=false, 질의하지 않으므로 응답 없음) → S4는 epoch 100이라 제외 → 남은 S1·S2·S5에서 R1 2회, R2 1회 → R1.
 */
type Service = { id: string; healthy: boolean; epoch: number | null; root: "R1" | "R2" | null };

const SERVICES: readonly Service[] = [
  { id: "S1", healthy: true, epoch: 101, root: "R1" },
  { id: "S2", healthy: true, epoch: 101, root: "R2" },
  { id: "S3", healthy: false, epoch: null, root: null },
  { id: "S4", healthy: true, epoch: 100, root: "R2" },
  { id: "S5", healthy: true, epoch: 101, root: "R1" },
];

const MAX_EPOCH = SERVICES.filter((s) => s.healthy).reduce<number>((max, s) => Math.max(max, s.epoch ?? 0), 0);
const FINAL = SERVICES.filter((s) => s.healthy && s.epoch === MAX_EPOCH);
const COUNT_R1 = FINAL.filter((s) => s.root === "R1").length;
const COUNT_R2 = FINAL.filter((s) => s.root === "R2").length;

const SCENES = [
  {
    label: "어느 출처를 쓸까?",
    summary: "첫 동기화 실패 뒤의 선택",
    note: "첫 동기화가 실패하면 load_external_fallback=true일 때 외부 목록을 먼저 쓴다. 그렇지 않고 단일 fallback URL이 있으면 그 주소를 쓴다. 여기서는 외부 목록 경로를 살펴본다.",
  },
  {
    label: "health=true인 서비스만",
    summary: "5곳 중 4곳에 질의",
    note: "외부 목록에서 상태가 정상(health=true)인 서비스에만 묻는다. S3은 health가 false라서 요청을 보내지 않았으므로 셀 응답도 없다.",
  },
  {
    label: "가장 최근 에포크만",
    summary: `epoch ${MAX_EPOCH} → ${FINAL.length}곳`,
    note: `받은 응답 중 가장 최근 에포크는 ${MAX_EPOCH}다. 더 오래된 에포크 100을 보낸 S4는 루트 값과 무관하게 제외한다.`,
  },
  {
    label: "가장 자주 나온 루트",
    summary: `R1 ${COUNT_R1}회 · R2 ${COUNT_R2}회 → R1`,
    note: `남은 ${FINAL.length}곳 중 R1은 ${COUNT_R1}번, R2는 ${COUNT_R2}번 나왔다. 가장 자주 나온 R1을 고른다. 같은 값을 낸 서비스 수만 센 결과다.`,
  },
  {
    label: "많이 나와도 신뢰를 보장하지 않는다",
    summary: "가용성에 관한 단서",
    note: "공식 문서와 주석은 외부 서비스가 체크포인트를 조작할 수 있다고 경고한다. 응답 수는 가용성에 관한 단서다. 합의가 보장한 신뢰 기준은 따로 확인해야 한다.",
  },
] as const;

function serviceState(active: number, s: Service): { label: string; tone: "in" | "out" | "plain" } {
  if (active < 1) return { label: "", tone: "plain" };
  if (!s.healthy) return { label: "health false · 질의 안 함", tone: "out" };
  if (active >= 2 && s.epoch !== MAX_EPOCH) return { label: "옛 epoch", tone: "out" };
  if (active >= 3) return { label: `${s.root} 1표`, tone: "in" };
  return { label: "질의", tone: "in" };
}

export default function FallbackPluralityViz() {
  return (
    <HeliosSceneShell
      eyebrow="External checkpoint fallback"
      title="가장 최근 에포크에서 가장 자주 나온 루트를 고른다"
      description="한 칸이 외부 체크포인트 서비스 하나다. 서비스 다섯 곳과 에포크, 루트 값은 가정이다. 거르는 순서는 구현을 따른다."
      note="R1과 R2는 서로 다른 32바이트 루트를 줄인 이름이다. 공식 문서와 코드 주석은 이 서비스들을 그대로 신뢰하지 말라고 경고한다."
      ariaLabel="대체 출처를 결정하고 응답에 가장 많이 나타난 루트를 고르는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        if (active === 0) {
          return (
            <ol className="space-y-1.5 text-xs leading-5 sm:text-sm">
              <li className="rounded-md border border-dashed border-border px-3 py-2 text-muted-foreground">
                첫 동기화에 실패한 경우
              </li>
              {[
                ["load_external_fallback = true", "외부 목록 (다음 장면들)", true],
                ["그렇지 않고 fallback URL 있음", "그 단일 URL", false],
              ].map(([cond, result, highlight]) => (
                <li
                  key={String(cond)}
                  className={`grid gap-1 rounded-md border px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${highlight ? "border-primary bg-primary/[0.06]" : "border-border"}`}
                >
                  <span className="break-keep font-mono">{String(cond)}</span>
                  <span className="break-keep">→ {String(result)}</span>
                </li>
              ))}
            </ol>
          );
        }
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-5 gap-1.5">
              {SERVICES.map((s) => {
                const st = serviceState(active, s);
                return (
                  <div
                    key={s.id}
                    className={`min-w-0 rounded-md border px-1 py-2 text-center ${
                      st.tone === "out"
                        ? "border-dashed border-border text-muted-foreground opacity-60"
                        : st.tone === "in"
                          ? "border-primary bg-primary/[0.06]"
                          : "border-border"
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold">{s.id}</span>
                    <span className="block font-mono text-xs leading-4 sm:text-[11px]">{s.epoch === null ? "ep —" : `ep ${s.epoch}`}</span>
                    <span className="block font-mono text-xs leading-4 sm:text-[11px]">{s.root ?? "—"}</span>
                    <span className="mt-1 block min-h-[2rem] break-keep text-xs leading-4">{st.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-[2.5rem_minmax(0,1fr)_2rem] items-center gap-x-2 gap-y-1.5 font-mono text-xs">
              {(["R1", "R2"] as const).map((root) => {
                const count = root === "R1" ? COUNT_R1 : COUNT_R2;
                const show = active >= 3;
                return (
                  <div key={root} className="contents">
                    <span className="font-bold">{root}</span>
                    <span className="grid h-4 grid-cols-5 gap-0.5">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={`rounded-[2px] ${show && i < count ? (root === "R1" ? "bg-primary" : "bg-slate-400") : "bg-muted/40"}`} />
                      ))}
                    </span>
                    <span className="text-right">{show ? count : "·"}</span>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 min-h-[1.25rem] break-keep text-xs text-muted-foreground sm:text-sm">
              {active === 4 ? "이 계산은 같은 값을 낸 서비스 수만 센다. 그 수만으로는 루트를 신뢰할 수 없다." : active === 3 ? "R1을 선택" : "응답 수는 04 장면에서 센다"}
            </p>
          </div>
        );
      }}
    />
  );
}
