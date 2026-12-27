import SceneShell from "./SceneShell";

/**
 * 본문 대응: #limits — 다음 주소가 직전 값에 의존하면 통로를 채우지 못할 수 있습니다.
 * 격자 전체가 가정입니다. 통로 8줄(또는 16줄), 시간 12칸, 요청에서 값까지 3칸.
 * 앞서 주소를 아는 경우: t=3~11의 9칸 × 8줄 = 72개. 의존하는 경우: t=3, 6, 9의 3개.
 */
const COLS = 12;
const LANES = 16;
const LATENCY = 3;
const CHASE_TIMES = [3, 6, 9] as readonly number[];
const SCENES = [
  { label: "주소를 미리 아는 경우", summary: "8줄 × 9칸 = 72개(가정)", lanes: 8, chase: false, note: "앞서 읽은 값에 상관없이 주소를 알면 다음 요청을 바로 보낼 수 있다. 첫 값이 올 때까지 기다리는 세 칸은 같지만 그 뒤로 통로가 찬다." },
  { label: "앞서 읽은 값이 다음 주소", summary: "한 줄에서 3개(가정)", lanes: 8, chase: true, note: "포인터를 따라갈 때는 앞서 읽은 값이 다음 주소가 된다. 값이 돌아와야 다음 요청을 보내므로 나머지 칸은 비어 있을 수 있다." },
  { label: "통로를 두 배로 늘린 경우", summary: "여전히 3개(가정)", lanes: 16, chase: true, note: "폭을 16줄로 넓혀도 매번 값 하나를 기다리므로 비는 칸만 늘어난다. 이런 작업에서는 응답 지연이 속도를 제한할 수 있다." },
] as const;

const X0 = 34;
const Y0 = 24;
const CELL_W = 26;
const CELL_H = 8;
const TIMES = Array.from({ length: COLS }, (_, index) => index);
const LANE_IDS = Array.from({ length: LANES }, (_, index) => index);

export default function PointerChaseViz() {
  return (
    <SceneShell
      eyebrow="응답 대기"
      title="다음 주소를 모르면 통로가 넓어도 기다린다"
      description="가로 한 줄이 통로 하나이고 한 칸이 시간 한 단위다. 통로 수와 시간 칸 수, 요청부터 응답까지 걸리는 세 칸은 모두 그림의 가정이다."
      ariaLabel="주소를 미리 아는 경우와 앞서 읽은 값에 따라 주소가 정해지는 경우에 통로가 차는 정도"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const filled = (lane: number, time: number) => {
          if (lane >= scene.lanes) return false;
          if (scene.chase) return lane === 0 && CHASE_TIMES.includes(time);
          return time >= LATENCY;
        };
        return (
          <svg viewBox="0 0 360 196" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={X0} y={15} fontSize={12} fontWeight={700} fill="#64748b">시간 →</text>
            <text x={X0 - 6} y={Y0 + 7} textAnchor="end" fontSize={12} fill="#64748b">통로</text>
            {LANE_IDS.map((lane) => TIMES.map((time) => {
              const exists = lane < scene.lanes;
              const on = filled(lane, time);
              return (
                <rect
                  key={`${lane}-${time}`}
                  x={X0 + time * CELL_W}
                  y={Y0 + lane * CELL_H}
                  width={CELL_W - 2}
                  height={CELL_H - 1.5}
                  fill={on ? "#2563eb" : exists ? "#94a3b8" : "none"}
                  fillOpacity={on ? 0.85 : exists ? 0.2 : 0}
                  stroke={exists ? "none" : "#94a3b8"}
                  strokeOpacity={0.35}
                  strokeWidth={0.5}
                />
              );
            }))}
                        <text x={X0} y={Y0 + LANES * CELL_H + 18} fontSize={12} fill="#64748b">진한 칸 = 돌아온 값 · 요청 → 값 = 3칸(가정)</text>
            {scene.lanes === 8 && <text x={X0} y={Y0 + LANES * CELL_H + 36} fontSize={12} fill="#64748b">테두리만 있는 줄 = 아직 없는 통로</text>}
          </svg>
        );
      }}
    />
  );
}
