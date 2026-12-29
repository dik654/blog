import SceneShell from "./SceneShell";

/**
 * 본문 대응: #autobahn — "장애가 끝난 뒤 합의는 길어진 각 lane 전체를 다시 제안하지 않고 최신 tip을 가리킬 수 있습니다.
 * 다만 누락된 payload를 실제로 받는 SYNC 비용은 사라지지 않습니다."
 * 장애 전 cut [A7, B5, C8, D6]은 위 AutobahnLaneCutViz의 값이다.
 * 장애 중 lane마다 car 3개가 더 붙는 것(→ A10, B8, C11, D9)과 C9~C11이 빠진 복제본은 설명용 가정이다.
 */
const LANES = ["A", "B", "C", "D"] as const;
const OLD_TIP = [7, 5, 8, 6] as const;
const GROWTH = 3;
const FIRST = 4;
const LAST = 11;
const CAR_W = 34;
const LEFT = 30;
const ROW_H = 30;
const TOP = 26;
const cx = (car: number) => LEFT + (car - FIRST) * (CAR_W + 4);
const rowY = (lane: number) => TOP + lane * ROW_H;

const SCENES = [
  {
    label: "장애 전 목록",
    summary: "cut s = [A7, B5, C8, D6]",
    grown: false,
    newCut: false,
    sync: false,
    note: "주 노드가 각 차선의 최신 인증 끝점을 모아 목록을 제안했고 합의로 확정했다. 끝점마다 앞선 기록을 다시 받을 수 있다는 근거가 있어 목록에는 네 위치만 넣는다.",
  },
  {
    label: "주 노드 정지",
    summary: "합의는 멈추고 차선은 자람",
    grown: true,
    newCut: false,
    sync: false,
    note: "주 노드가 멈춘 뒤에도 차선에서 거래를 계속 퍼뜨릴 수 있다. 여기서는 차선마다 자동차가 3개씩 더 붙었다고 가정한다. 그동안 목록을 제안할 주 노드가 없어 복제본들이 Timeout 2f+1개로 TC를 만든다.",
  },
  {
    label: "새 끝점 목록 하나",
    summary: "목록 s+1 = [A10, B8, C11, D9] · 자동차 12개를 끝점 네 개로",
    grown: true,
    newCut: true,
    sync: false,
    note: "A10·B8·C11·D9가 인증받았다고 가정하자. 다음 주 노드는 밀린 자동차 12개를 일일이 다시 제안할 필요 없이 네 차선의 최신 인증 끝점만 담은 목록을 제안한다. 이전 뷰에 확정됐을 가능성이 있는 목록이 있으면 먼저 TC 규칙에 따라 그 목록을 보존한다.",
  },
  {
    label: "SYNC는 남음",
    summary: "C9~C11이 없는 복제본은 먼저 받아야 실행 (가정)",
    grown: true,
    newCut: true,
    sync: true,
    note: "CommitQC가 끝점을 가리켜도 기록이 부족한 복제본은 빠진 원문을 받아야 여러 차선의 거래를 엮어 실행할 수 있다. 합의 메시지가 짧아져도 동기화에 필요한 바이트 수는 줄지 않는다.",
  },
] as const;

function cutPath(tips: readonly number[]) {
  return tips
    .map((tip, lane) => {
      const x = cx(tip) + CAR_W + 2;
      return `${lane === 0 ? "M" : "L"} ${x} ${rowY(lane) - 3} L ${x} ${rowY(lane) + ROW_H - 7}`;
    })
    .join(" ");
}

export default function AutobahnBacklogCutViz() {
  return (
    <SceneShell
      eyebrow="Autobahn에서 장애 뒤에 밀린 작업"
      title="밀린 자동차는 각 차선의 끝점만으로 가리킬 수 있다"
      description="한 줄은 복제본 한 곳의 차선이다. 한 칸이 자동차 하나로 그 복제본이 제안한 데이터를 담는다. 세로로 꺾이는 선은 각 차선의 어느 자동차까지 순서에 넣을지 정하는 끝점 목록(cut)을 나타낸다. A4보다 앞선 자동차는 생략했다."
      ariaLabel="장애 동안 자란 네 차선의 끝점을 한 목록에 담고 빠진 기록을 따로 동기화하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const newTips = OLD_TIP.map((tip) => tip + GROWTH);
        return (
          <svg viewBox="0 0 360 158" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {LANES.map((lane, laneIndex) => {
              const tip = scene.grown ? newTips[laneIndex] : OLD_TIP[laneIndex];
              const cars = Array.from({ length: LAST - FIRST + 1 }, (_, offset) => FIRST + offset).filter((car) => car <= tip);
              return (
                <g key={lane}>
                  <text x={8} y={rowY(laneIndex) + 15} fontSize={11} fontWeight={700} fill="#334155">
                    {lane}
                  </text>
                  {cars.map((car) => {
                    const backlog = car > OLD_TIP[laneIndex];
                    const missing = scene.sync && lane === "C" && backlog;
                    return (
                      <g key={car}>
                        <rect
                          x={cx(car)}
                          y={rowY(laneIndex)}
                          width={CAR_W}
                          height={ROW_H - 10}
                          rx={4}
                          fill={missing ? "#fef3c7" : backlog ? "#ede9fe" : "#f1f5f9"}
                          stroke={missing ? "#d97706" : backlog ? "#7c3aed" : "#94a3b8"}
                          strokeWidth={missing ? 1.25 : 1}
                          strokeDasharray={missing ? "3 2" : undefined}
                        />
                        <text x={cx(car) + CAR_W / 2} y={rowY(laneIndex) + 14} textAnchor="middle" fontSize={10} fill="#0f172a">
                          {lane}
                          {car}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
            <path d={cutPath(OLD_TIP)} fill="none" stroke="#2563eb" strokeWidth={1.25} strokeDasharray={scene.newCut ? "4 3" : undefined} opacity={scene.newCut ? 0.6 : 1} />
            {scene.newCut && <path d={cutPath(newTips)} fill="none" stroke="#16a34a" strokeWidth={1.25} />}
            <text x={8} y={16} fontSize={11} fill="#2563eb">
              파랑: cut s
            </text>
            {scene.newCut && (
              <text x={86} y={16} fontSize={11} fill="#16a34a">
                초록: cut s+1
              </text>
            )}
            {scene.grown && (
              <text x={180} y={16} fontSize={11} fill="#7c3aed">
                보라: 장애 중 붙은 car
              </text>
            )}
            {scene.sync && (
              <text x={8} y={154} fontSize={11} fill="#b45309">
                주황 점선: 이 복제본에 아직 없는 C9~C11 (가정) → SYNC
              </text>
            )}
          </svg>
        );
      }}
    />
  );
}
