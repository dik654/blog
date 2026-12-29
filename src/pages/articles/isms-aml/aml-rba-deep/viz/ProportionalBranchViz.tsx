import SceneShell from "./SceneShell";

/**
 * 본문 대응: #proportional-controls — 위험 평가 결과에 따라 통제 강도가 세 갈래로 나뉜다.
 * 높은 위험 → EDD·senior approval·더 촘촘한 monitoring.
 * 낮은 위험이 신뢰할 만하게 확립된 경우에만 → 법과 정책이 허용하는 간소화.
 * 확인하지 않은 위험(unknown) → 낮음으로 두지 않고 자료 보완·제한·review.
 * 어느 갈래든 법으로 요구되는 실제소유자 확인·STR 의무는 residual score가 낮아도 생략하지 않는다.
 */
type BranchId = "high" | "low" | "unknown" | "floor";

const SCENES = [
  {
    label: "세 가지 경우",
    summary: "위험에 맞게 확인한다",
    on: ["high", "low", "unknown", "floor"],
    note: "위험이 높을 때와 낮다는 근거가 충분할 때, 아직 판단할 수 없을 때의 확인 방법을 비교한다. 위험이 보통이면 기본 절차를 따른다.",
  },
  {
    label: "높은 위험",
    summary: "통제 강화",
    on: ["high", "floor"],
    note: "고객확인을 강화하고 상급자 승인과 추가 거래 점검이 필요한지 살핀다.",
  },
  {
    label: "낮다는 근거가 충분한 경우",
    summary: "허용 범위만 간소화",
    on: ["low", "floor"],
    note: "위험이 낮다고 판단할 자료가 충분하면 법령과 정책이 허용하는 범위에서만 절차를 줄일 수 있다.",
  },
  {
    label: "확인하지 않은 위험",
    summary: "미확인으로 표시한다",
    on: ["unknown", "floor"],
    note: "아직 확인하지 못한 정보를 낮은 위험으로 채우지 않는다. 필요한 자료를 요청하고 다시 검토할 담당자를 정한다.",
  },
] as const satisfies readonly { label: string; summary: string; on: readonly BranchId[]; note: string }[];

const BRANCHES: Record<Exclude<BranchId, "floor">, { tag: string; title: string; body: string }> = {
  high: { tag: "위험 높음", title: "통제 강화", body: "강화된 고객확인, 추가 승인과 거래 점검" },
  low: { tag: "낮다는 근거 충분", title: "간소화 검토", body: "법과 정책이 허용하는 범위의 간소화 조치만" },
  unknown: { tag: "아직 확인하지 않음", title: "낮음으로 두지 않음", body: "자료 보완과 필요한 제한 검토" },
};

function Branch({ id, active }: { id: Exclude<BranchId, "floor">; active: boolean }) {
  const branch = BRANCHES[id];
  return (
    <div
      className={`min-w-0 rounded-lg border px-3 py-2 transition-opacity duration-300 motion-reduce:transition-none sm:p-3 ${
        id === "unknown" ? "border-dashed" : ""
      } ${active ? "border-primary bg-primary/5 opacity-100" : "border-border bg-background opacity-45"}`}
    >
      <p className={`break-keep text-[11px] font-bold leading-4 ${active ? "text-primary" : "text-muted-foreground"}`}>{branch.tag}</p>
      <p className="mt-1 break-keep text-sm font-semibold leading-5 sm:mt-2">{branch.title}</p>
      <p className="mt-1 hidden break-keep text-xs leading-5 text-muted-foreground sm:block">{branch.body}</p>
    </div>
  );
}

export default function ProportionalBranchViz() {
  return (
    <SceneShell
      eyebrow="위험에 비례한 조치"
      title="위험이 낮은 경우와 아직 모르는 경우를 구별한다"
      description="서로 다른 세 상황을 비교한다. 법에서 요구하는 조치는 공통으로 지켜야 한다."
      ariaLabel="위험이 높거나 낮은 경우와 아직 평가하지 못한 경우의 확인 절차"
      scenes={SCENES}
      render={(active) => {
        const on = new Set<BranchId>(SCENES[active].on);
        return (
          <div className="min-w-0 space-y-2 sm:space-y-3">
            <div className="rounded-lg border border-border bg-background px-3 py-1.5 text-center text-sm font-semibold">
              위험 평가 결과 <span className="text-xs text-muted-foreground">↓ 세 갈래</span>
            </div>
            <div className="grid min-w-0 gap-2 sm:grid-cols-3">
              <Branch id="high" active={on.has("high")} />
              <Branch id="low" active={on.has("low")} />
              <Branch id="unknown" active={on.has("unknown")} />
            </div>
            <div
              className={`rounded-lg border px-3 py-2 transition-opacity duration-300 motion-reduce:transition-none ${
                on.has("floor") ? "border-amber-600 bg-amber-500/5 opacity-100" : "border-border opacity-55"
              }`}
            >
              <p className={`text-[11px] font-bold ${on.has("floor") ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground"}`}>
                공통으로 지킬 의무
              </p>
              <p className="mt-1 break-keep text-sm leading-5">
                남은 위험이 작아도 법에 따른 실제소유자 확인과 의심거래보고 의무는 지켜야 한다.
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
