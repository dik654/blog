import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: precheck(5절). 한 건의 토큰 길이 지표(가정): 중앙 약 600, 평균 650, 95% 분위수 1,100, 최대 1,350. max_length 후보는 TRL 기본 1,024, 1,100, 1,400.
 * 분포 모양은 자료가 없어 그리지 않고, 지표 위치와 잘리는 쪽(줄의 뒤 = 답)만 보인다.
 */
const W = 460;
const H = 200;
const X0 = 24;
const X1 = 436;
const MAX = 1500;
const x = (t: number) => X0 + (t / MAX) * (X1 - X0);

interface Scene extends ShellScene {
  cut?: number;
  cutLabel?: string;
}

const SCENES: readonly Scene[] = [
  { label: "길이 지표", summary: "650 · 1,350", note: "한 건의 길이는 중앙 600, 평균 650, 95% 분위수 1,100, 최대 1,350입니다(모두 가정). 평균이 아니라 오른쪽 끝이 제한을 정합니다.", },
  { label: "기본값 1,024", summary: "5%보다 많이 잘림", note: "TRL 기본 max_length 1,024는 95% 분위수 1,100보다 짧아서 5%가 넘는 줄이 잘립니다. 잘리는 것은 줄의 뒤쪽이고, 그 자리가 답입니다.", cut: 1024, cutLabel: "1,024" },
  { label: "1,100에 맞춤", summary: "위 5%의 답이 사라짐", note: "95% 분위수에 맞추면 긴 5%의 줄은 답과 끝 표지를 잃습니다. 모델은 그 줄로 끝맺음을 배우지 못합니다.", cut: 1100, cutLabel: "1,100" },
  { label: "1,400", summary: "최대 1,350이 모두 들어옴", note: "최대값보다 조금 큰 1,400이면 어느 줄도 잘리지 않습니다. 이보다 긴 줄이 나오면 자르지 않고 파일에서 뺍니다.", cut: 1400, cutLabel: "1,400" },
];

const MARKS = [
  { t: 600, name: "중앙", dy: 0 },
  { t: 650, name: "평균", dy: 14 },
  { t: 1100, name: "95%", dy: 0 },
  { t: 1350, name: "최대", dy: 0 },
];

export default function LengthCutViz() {
  return (
    <SceneShell
      eyebrow="길이 제한"
      title="max_length를 어디에 두면 줄의 끝(답)이 잘리는지"
      description="가로는 한 건의 토큰 길이, 세로 선은 길이 지표와 제한 후보입니다. 지표는 가정이고 분포 모양은 그리지 않았습니다."
      note="가정 값이며 실제 자료의 분포가 아닙니다."
      ariaLabel="길이 제한 장면 선택"
      scenes={SCENES}
      render={(active) => {
        const sc = SCENES[active];
        const cutX = sc.cut ? x(sc.cut) : null;
        const overlong = sc.cut !== undefined && sc.cut < 1350;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="토큰 길이 지표와 max_length 제한선" className="h-auto w-full">
            <line x1={X0} x2={X1} y1={110} y2={110} stroke="currentColor" strokeOpacity={0.4} strokeWidth={1} />
            {[0, 500, 1000, 1500].map((t) => (
              <g key={t}>
                <line x1={x(t)} x2={x(t)} y1={106} y2={114} stroke="currentColor" strokeOpacity={0.4} strokeWidth={1} />
                <text x={x(t)} y={128} textAnchor="middle" fontSize={9} fill="currentColor" fillOpacity={0.7}>
                  {t.toLocaleString("en-US")}
                </text>
              </g>
            ))}
            <text x={X1} y={142} textAnchor="end" fontSize={9} fill="currentColor" fillOpacity={0.7}>
              토큰
            </text>
            {MARKS.map((m) => (
              <g key={m.name}>
                <line x1={x(m.t)} x2={x(m.t)} y1={86} y2={110} stroke="#2563eb" strokeWidth={1.25} />
                <circle cx={x(m.t)} cy={110} r={3} fill="#2563eb" />
                <text x={x(m.t)} y={80 - m.dy} textAnchor="middle" fontSize={11} fill="currentColor">
                  {m.name} {m.t.toLocaleString("en-US")}
                </text>
              </g>
            ))}
            {cutX !== null && (
              <g>
                <rect x={cutX} y={36} width={X1 - cutX} height={64} fill="#dc2626" fillOpacity={overlong ? 0.16 : 0.05} />
                <line x1={cutX} x2={cutX} y1={30} y2={150} stroke="#dc2626" strokeWidth={1.25} strokeDasharray="4 3" />
                <text x={cutX - 4} y={160} textAnchor="end" fontSize={11} fill="currentColor">
                  max_length {sc.cutLabel}
                </text>
                <text x={cutX + 6} y={52} fontSize={11} fill="currentColor">
                  {overlong ? "잘림" : "여유"}
                </text>
              </g>
            )}
            <g>
              <rect x={X0} y={170} width={x(1230) - X0} height={14} fill="#64748b" fillOpacity={0.25} />
              <rect x={x(1230)} y={170} width={x(1350) - x(1230)} height={14} fill="#16a34a" fillOpacity={0.4} />
              <text x={X0 + 4} y={181} fontSize={9} fill="currentColor">
                system · 근거 · 질문
              </text>
              <text x={x(1230) + 3} y={181} fontSize={9} fill="currentColor">
                답·끝
              </text>
            </g>
          </svg>
        );
      }}
    />
  );
}
