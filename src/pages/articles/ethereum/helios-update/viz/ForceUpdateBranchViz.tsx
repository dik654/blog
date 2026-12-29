import UpdateSceneShell from "./UpdateSceneShell";

/**
 * 본문 대응: #force-update — finalized header가 sync-committee period 하나보다 오래 멈췄고
 * best_valid_update가 남아 있으면 force_update가 quorum 검사 없이 그 후보를 적용할 수 있다.
 * 후보의 finalized header가 더 새롭지 않으면 attested header를 finalized 자리에 쓴다.
 * 시간축은 길이를 재지 않는 개념도이며 slot 수를 적지 않는다.
 */

type Path = "wait" | "none" | "newer" | "attested";

interface Scene {
  label: string;
  summary: string;
  note: string;
  stalledPast: boolean;
  hasCandidate: boolean | null;
  path: Path;
}

const SCENES: readonly Scene[] = [
  {
    label: "한 기간 이내",
    summary: "장기 정체 예외에 해당하지 않는다",
    note: "확정 헤더가 멈춘 시간이 동기화 위원회 한 기간을 넘지 않았다. 이때는 정체가 길어졌을 때의 예외에 해당하지 않는다.",
    stalledPast: false,
    hasCandidate: null,
    path: "wait",
  },
  {
    label: "후보가 없으면",
    summary: "적용할 대상이 없다",
    note: "한 기간보다 오래 멈췄어도 best_valid_update가 비어 있으면 적용할 후보가 없다.",
    stalledPast: true,
    hasCandidate: false,
    path: "none",
  },
  {
    label: "후보의 확정 헤더가 더 최근이면",
    summary: "정족수를 보장하지 않는다",
    note: "한 기간보다 오래 멈췄고 best_valid_update가 남아 있다. 후보의 확정 헤더가 더 최근이면 그 헤더가 확정 자리에 남을 수 있다. 통상적인 정족수는 보장되지 않는다.",
    stalledPast: true,
    hasCandidate: true,
    path: "newer",
  },
  {
    label: "더 최근이 아니면",
    summary: "서명 대상 헤더가 확정 자리에 남을 수 있다",
    note: "후보의 확정 헤더가 더 최근이 아니라면 서명 대상 헤더가 확정 자리에 남을 수도 있다. 장기 정체 예외의 결과를 통상적인 2/3 확정으로 해석하면 안 된다.",
    stalledPast: true,
    hasCandidate: true,
    path: "attested",
  },
];

function Box({
  title,
  detail,
  state,
}: {
  title: string;
  detail: string;
  state: "idle" | "on" | "warn" | "off";
}) {
  const border =
    state === "on" ? "border-primary bg-primary/[0.06]" : state === "warn" ? "border-amber-600 bg-amber-500/[0.07]" : "border-border bg-background";
  return (
    <div className={`min-w-0 rounded-md border px-2.5 py-2 ${border} ${state === "off" ? "opacity-45" : ""}`}>
      <p className="break-keep [overflow-wrap:anywhere] text-xs font-bold leading-5">{title}</p>
      <p className="mt-0.5 break-keep [overflow-wrap:anywhere] text-[11px] leading-4 text-muted-foreground">{detail}</p>
    </div>
  );
}

function Timeline({ past }: { past: boolean }) {
  return (
    <svg viewBox="0 0 340 64" className="mx-auto h-auto w-full max-w-[420px]" role="presentation">
      <line x1={14} x2={326} y1={30} y2={30} stroke="#cbd5e1" strokeWidth={1} />
      <circle cx={30} cy={30} r={5} fill="#64748b" />
      <text x={14} y={54} textAnchor="start" fontSize={12} fill="#475569">확정 정체</text>
      <line x1={210} x2={210} y1={14} y2={46} stroke="#d97706" strokeWidth={1} strokeDasharray="3 3" />
      <text x={210} y={10} textAnchor="middle" fontSize={12} fill="#b45309">한 기간 경과</text>
      <rect x={30} y={27} width={past ? 260 : 120} height={6} rx={3} fill={past ? "#d97706" : "#2563eb"} />
      <circle cx={past ? 290 : 150} cy={30} r={6} fill="#ffffff" stroke={past ? "#d97706" : "#2563eb"} strokeWidth={1.25} />
      <text x={past ? 290 : 150} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={past ? "#b45309" : "#2563eb"}>
        지금
      </text>
    </svg>
  );
}

function Diagram({ scene }: { scene: Scene }) {
  const forceOn = scene.path === "newer" || scene.path === "attested";
  return (
    <div className="min-w-0" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
      <p className="mb-1 text-[11px] text-muted-foreground">시간축에는 순서만 표시했다.</p>
      <Timeline past={scene.stalledPast} />
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Box
          title="① 한 기간보다 오래 멈췄나?"
          detail={scene.stalledPast ? "예 → 다음 조건" : "아니요 → 예외에 해당하지 않음"}
          state={scene.stalledPast ? "warn" : "on"}
        />
        <Box
          title="② best_valid_update가 남았나?"
          detail={scene.hasCandidate === null ? "판단하지 않음" : scene.hasCandidate ? "예 → 예외 조건에 해당" : "아니요 → 적용할 후보 없음"}
          state={scene.hasCandidate === null ? "off" : scene.hasCandidate ? "warn" : "on"}
        />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Box
          title="후보의 확정 슬롯이 더 최근"
          detail="해당 확정 헤더 · 정족수 보장 없음"
          state={scene.path === "newer" ? "warn" : forceOn ? "idle" : "off"}
        />
        <Box
          title="더 새롭지 않음"
          detail="서명 대상 헤더 · 정족수 보장 없음"
          state={scene.path === "attested" ? "warn" : forceOn ? "idle" : "off"}
        />
      </div>
      <p className="mt-3 break-keep [overflow-wrap:anywhere] text-[11px] font-bold" style={{ color: forceOn ? "#b45309" : "#475569" }}>
        {forceOn ? "정체가 풀려도 일반 2/3 확정과 보장이 다르다" : scene.path === "wait" ? "장기 정체에 해당하지 않는다" : "장기 정체 예외를 적용할 수 없다"}
      </p>
    </div>
  );
}

export default function ForceUpdateBranchViz() {
  return (
    <UpdateSceneShell
      eyebrow="장기 정체 예외"
      title="확정 기록이 오래 멈출 때의 결과는 어떻게 다를까?"
      description="주황색은 두 조건에 해당해도 통상 2/3 기준보다 약한 보장만 있다는 뜻이다. 유효한 자료의 검열 가능성이 없어야 한다는 경고를 함께 읽는다."
      ariaLabel="확정 헤더의 정체 시간과 후보 유무에 따른 예외의 의미"
      scenes={SCENES}
      render={(active) => <Diagram scene={SCENES[active]} />}
    />
  );
}
