import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: steps(7절). 학습 1,200건 ÷ 실효 배치 16 = 75스텝/에폭, 3에폭 225스텝, 예열 15스텝, 검증·저장 15스텝마다 15번.
 * 학습률은 15스텝까지 선형으로 1e-4에 오르고 이후 코사인으로 내려가는 모양만 보인 가상 곡선이며, 10스텝째 값 6.7e-05는 본문과 같다.
 */
const W = 460;
const H = 214;
const X0 = 24;
const X1 = 440;
const TOTAL = 225;
const x = (s: number) => X0 + (s / TOTAL) * (X1 - X0);
const LR_TOP = 76;
const LR_BOT = 132;
const lr = (s: number) => (s <= 15 ? s / 15 : 0.5 * (1 + Math.cos((Math.PI * (s - 15)) / (TOTAL - 15))));
const y = (v: number) => LR_BOT - v * (LR_BOT - LR_TOP);
const CURVE = Array.from({ length: 226 }, (_, s) => `${x(s).toFixed(1)},${y(lr(s)).toFixed(1)}`).join(" ");
const EVALS = Array.from({ length: 15 }, (_, i) => (i + 1) * 15);

interface Scene extends ShellScene {
  show: 0 | 1 | 2 | 3;
}

const SCENES: readonly Scene[] = [
  { label: "225스텝", summary: "75 × 3", note: "학습 1,200건을 한 스텝에 16건씩 쓰면 75스텝에 자료를 한 바퀴 돌고, 3바퀴면 225스텝입니다. 곡선에서 에폭이 바뀌는 자리는 75, 150입니다.", show: 0 },
  { label: "예열 15", summary: "7%", note: "처음 15스텝은 학습률이 0에서 1e-4까지 올라가고, 그 뒤로 코사인을 따라 내려갑니다. 모양만 보이려고 그린 가상 곡선입니다.", show: 1 },
  { label: "검증 15번", summary: "15스텝마다", note: "검증과 저장이 15, 30, ..., 225스텝에서 일어나 모두 15번입니다. 에폭 하나 안에 다섯 번이 들어가므로 에폭 중간에도 검증 손실이 찍힙니다.", show: 2 },
  { label: "10스텝째", summary: "6.7e-05 · 0.13", note: "첫 로그가 찍히는 10스텝은 예열 15 중 10번째라 학습률이 1e-4의 15분의 10이고, 에폭은 10 ÷ 75 = 0.13입니다. 로그가 이와 다르면 설정이 의도와 다르게 들어간 것입니다.", show: 3 },
];

export default function StepTimelineViz() {
  return (
    <SceneShell
      eyebrow="225스텝 시간표"
      title="예열, 에폭, 검증이 스텝 위 어디에 놓이는지"
      description="가로는 스텝(0~225), 위 막대는 에폭 셋, 아래 선은 학습률의 모양입니다. 값은 본문 계산과 같고 곡선은 가상입니다."
      note="설명용 가정과 계산이며 실행해서 얻은 값이 아닙니다."
      ariaLabel="학습 스텝 시간표 장면 선택"
      scenes={SCENES}
      render={(active) => {
        const sc = SCENES[active];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="225스텝 위의 예열, 에폭, 검증 위치" className="h-auto w-full">
            {[0, 1, 2].map((e) => (
              <g key={e}>
                <rect x={x(e * 75) + 1} y={20} width={x(75) - x(0) - 2} height={26} fill="#2563eb" fillOpacity={0.12 + e * 0.07} stroke="#2563eb" strokeWidth={1} />
                <text x={(x(e * 75) + x((e + 1) * 75)) / 2} y={37} textAnchor="middle" fontSize={11} fill="currentColor">
                  에폭 {e + 1} · {e * 75}~{(e + 1) * 75}
                </text>
              </g>
            ))}
            {sc.show >= 1 && (
              <>
                <rect x={x(0)} y={LR_TOP - 8} width={x(15) - x(0)} height={LR_BOT - LR_TOP + 16} fill="#f59e0b" fillOpacity={0.2} />
                <text x={x(15) + 4} y={LR_TOP - 12} fontSize={11} fill="currentColor">
                  예열 15스텝
                </text>
                <polyline points={CURVE} fill="none" stroke="#2563eb" strokeWidth={1.25} />
                <text x={X0} y={LR_BOT + 16} fontSize={9} fill="currentColor" fillOpacity={0.7}>
                  학습률 0
                </text>
                <text x={x(15) + 4} y={y(1) + 12} fontSize={9} fill="currentColor" fillOpacity={0.7}>
                  1e-4
                </text>
              </>
            )}
            {sc.show === 2 &&
              EVALS.map((s) => (
                <g key={s}>
                  <line x1={x(s)} x2={x(s)} y1={150} y2={166} stroke="#16a34a" strokeWidth={1.25} />
                  <circle cx={x(s)} cy={170} r={3} fill="#16a34a" />
                </g>
              ))}
            {sc.show === 2 && (
              <text x={X0} y={194} fontSize={11} fill="currentColor">
                초록 점 = 검증·저장(15번)
              </text>
            )}
            {sc.show === 3 && (
              <g>
                <line x1={x(10)} x2={x(10)} y1={50} y2={LR_BOT + 6} stroke="#dc2626" strokeWidth={1.25} strokeDasharray="3 3" />
                <circle cx={x(10)} cy={y(lr(10))} r={4} fill="#dc2626" />
                <text x={x(10) + 8} y={158} fontSize={11} fill="currentColor">
                  10스텝: 학습률 6.7e-05, 에폭 0.13
                </text>
              </g>
            )}
            <line x1={X0} x2={X1} y1={H - 12} y2={H - 12} stroke="currentColor" strokeOpacity={0.3} strokeWidth={1} />
            {[0, 75, 150, 225].map((s) => (
              <text key={s} x={x(s)} y={H - 1} textAnchor={s === 0 ? "start" : s === 225 ? "end" : "middle"} fontSize={9} fill="currentColor" fillOpacity={0.7}>
                {s}
              </text>
            ))}
          </svg>
        );
      }}
    />
  );
}
