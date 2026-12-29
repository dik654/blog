import UpdateSceneShell from "./UpdateSceneShell";

/**
 * 본문 대응: #best-update — is_better_update의 비교 순서.
 * 2/3 경계: N=512에서 3p ≥ 1,024 → 342는 이상, 341은 미달(본문 수치).
 * 두 후보 A·B의 나머지 값은 비교 순서를 보이려는 가정이다.
 */

interface Rung {
  name: string;
  a: string;
  b: string;
}

interface Scene {
  label: string;
  summary: string;
  note: string;
  rungs: readonly Rung[];
  decide: number;
  winner: "A" | "B" | "";
}

const RUNG_NAMES = [
  "2/3 이상 여부",
  "둘 다 미달 → 참여 수",
  "해당 기간의 다음 위원회",
  "확정 기록 유무",
  "같은 기간에 확정",
  "참여 수",
  "서명 대상 슬롯이 오래된 쪽",
  "서명 슬롯이 이른 쪽",
] as const;

const DASH = "—";

function rungs(values: readonly (readonly [string, string])[]): readonly Rung[] {
  return RUNG_NAMES.map((name, i) => ({ name, a: values[i]?.[0] ?? DASH, b: values[i]?.[1] ?? DASH }));
}

const SAME = ["같음", "같음"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "비교 순서",
    summary: "처음 값이 다른 칸에서 결정한다",
    note: "검증을 통과한 자료 두 건을 위에서부터 비교한다. 값이 처음 달라지는 칸에서 후보가 정해진다. 둘째 칸은 두 후보 모두 2/3에 못 미칠 때만 쓴다.",
    rungs: rungs([]),
    decide: -1,
    winner: "",
  },
  {
    label: "2/3에서 갈린다",
    summary: "342와 341 중 A, 슬롯은 B가 더 높다",
    note: "A는 342/512로 3×342=1,026≥1,024라 2/3 이상이다. B는 341/512로 1,023<1,024라 미달이다. B의 서명 대상 슬롯 8,200이 A의 8,192보다 크다고 가정해도 첫 칸에서 A를 고른다.",
    rungs: rungs([["342 이상", "341 미달"]]),
    decide: 0,
    winner: "A",
  },
  {
    label: "둘 다 미달한다",
    summary: "300과 320 중 B",
    note: "둘 다 2/3 아래인 300칸과 320칸으로 가정하면 참여 수가 많은 쪽이 앞선다. 둘째 칸에서 B로 정해진다.",
    rungs: rungs([["300 미달", "320 미달"], ["300", "320"]]),
    decide: 1,
    winner: "B",
  },
  {
    label: "서명 대상 슬롯",
    summary: "8,192와 8,200 중 더 오래된 A",
    note: "두 후보가 2/3 이상이고 다음 위원회와 확정 기록, 참여 수도 같다고 가정하자. 더 오래된 서명 대상 슬롯 8,192를 가진 A가 남는다. 같은 품질의 후보가 자주 바뀌지 않게 하는 규칙이다.",
    rungs: rungs([["342 이상", "342 이상"], [DASH, DASH], SAME, SAME, SAME, ["342", "342"], ["8,192", "8,200"]]),
    decide: 6,
    winner: "A",
  },
  {
    label: "서명 슬롯",
    summary: "8,193과 8,194 중 더 이른 A",
    note: "서명 대상 슬롯까지 8,192로 같다면 서명 슬롯이 더 이른 8,193의 A를 고른다. 이 규칙은 경량 클라이언트가 보관할 후보를 정한다. 전체 노드가 정식 체인을 고르는 문제는 별개다.",
    rungs: rungs([["342 이상", "342 이상"], [DASH, DASH], SAME, SAME, SAME, ["342", "342"], ["8,192", "8,192"], ["8,193", "8,194"]]),
    decide: 7,
    winner: "A",
  },
];

const GRID = "grid grid-cols-[1.1rem_minmax(0,1fr)_3.9rem_3.9rem] items-center gap-x-1.5 sm:grid-cols-[1.4rem_minmax(0,1fr)_6rem_6rem] sm:gap-x-2";

function Ladder({ scene }: { scene: Scene }) {
  return (
    <div className="min-w-0" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
      <div className={`${GRID} px-1.5 pb-1 text-[11px] font-bold text-muted-foreground`}>
        <span />
        <span>기준 (위부터)</span>
        <span className="text-center">후보 A</span>
        <span className="text-center">후보 B</span>
      </div>
      <div className="space-y-1">
        {scene.rungs.map((rung, i) => {
          const decided = i === scene.decide;
          const after = scene.decide >= 0 && i > scene.decide;
          const skippedSecond = i === 1 && scene.decide > 1;
          const muted = after || skippedSecond;
          return (
            <div
              key={rung.name}
              className={`${GRID} min-h-[1.85rem] rounded-md border px-1.5 ${
                decided ? "border-primary bg-primary/[0.06]" : "border-border bg-background"
              } ${muted ? "opacity-45" : ""}`}
            >
              <span className="text-center font-mono text-[11px] text-muted-foreground">{i + 1}</span>
              <span className="min-w-0 break-keep [overflow-wrap:anywhere] text-xs leading-4">
                {rung.name}
                {after && <span className="ml-1 text-xs text-muted-foreground">(안 봄)</span>}
                {skippedSecond && <span className="ml-1 text-xs text-muted-foreground">(건너뜀)</span>}
              </span>
              {(["a", "b"] as const).map((side) => {
                const win = decided && scene.winner === (side === "a" ? "A" : "B");
                return (
                  <span
                    key={side}
                    className={`rounded-sm py-0.5 text-center font-mono text-[11px] leading-4 ${
                      win ? "border border-primary font-black text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {after ? DASH : rung[side]}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function BestUpdateLadderViz() {
  return (
    <UpdateSceneShell
      eyebrow="후보를 남기는 순서"
      title="위에서부터 비교해 처음 값이 다른 칸에서 후보가 정해진다"
      description="512칸에서 참여 수가 342와 341이면 2/3 기준으로 결과가 갈린다. 나머지 참여 수와 슬롯은 비교를 위해 가정했다. 테두리는 남길 후보, 흐린 칸은 건너뛴 기준이다."
      ariaLabel="검증한 자료 두 건을 2/3 참여부터 서명 슬롯까지 차례로 비교하는 순서"
      scenes={SCENES}
      render={(active) => <Ladder scene={SCENES[active]} />}
    />
  );
}
