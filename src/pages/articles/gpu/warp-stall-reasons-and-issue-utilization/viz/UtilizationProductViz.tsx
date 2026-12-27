import SceneShell from "./SceneShell";

/**
 * 본문 대응: #sm-utilization — 50% × 80% = 40%, 98% × 40% = 39.2%.
 * 셋째 층 SM throughput 은 글의 곱셈 예에 값이 없으므로 크기를 주지 않는다.
 */
const CASES = [
  { active: 50, issue: 80 },
  { active: 98, issue: 40 },
  { active: 50, issue: 80 },
] as const;

const SCENES = [
  { label: "SM이 절반만 활동", summary: "50% × 80% = 40%", note: "SM이 활동한 시간 중 80%에서 명령을 냈다. SM의 활동 비율 50%를 곱하면 전체 시간 중 명령을 낸 비율은 40%다." },
  { label: "SM 활동 중 발행 부족", summary: "98% × 40% = 39.2%", note: "전체 비율은 앞 장면과 비슷하다. 이번에는 SM에 워프가 있어도 명령을 자주 내지 못했다. 대기 표본을 살필 차례다." },
  { label: "SM 처리량", summary: "실측값 없음", note: "SM 처리량은 실행 파이프가 최대 처리량에 얼마나 가까운지 보여 준다. 앞의 두 비율을 곱해도 이 값은 알 수 없어 점선으로 비워 두었다." },
] as const;

const LEFT = 0;
const WIDTH = 356;
const px = (percent: number) => (percent / 100) * WIDTH;

function Row({ y, label, value, percent, color, dashed = false }: { y: number; label: string; value: string; percent: number; color: string; dashed?: boolean }) {
  return (
    <g>
      <text x={LEFT} y={y - 5} fontSize={12} fill="currentColor">{label}</text>
      <text x={LEFT + WIDTH} y={y - 5} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">{value}</text>
      <rect x={LEFT} y={y} width={WIDTH} height={16} fill="none" stroke={dashed ? color : "#94a3b8"} strokeOpacity={dashed ? 1 : 0.4} strokeWidth={1} strokeDasharray={dashed ? "3 3" : undefined} />
      {!dashed && <rect x={LEFT} y={y} width={px(percent)} height={16} fill={color} fillOpacity={0.45} stroke={color} strokeWidth={1} className="transition-[width] duration-300 motion-reduce:transition-none" />}
    </g>
  );
}

export default function UtilizationProductViz() {
  return (
    <SceneShell
      eyebrow="이용률의 층"
      title="SM 활동 비율에 발행률을 곱하면 전체 클록 중 명령을 낸 비율이 나온다"
      description="막대 전체가 커널 실행 시간이다. SM이 활동한 클록과 명령을 낸 클록을 따로 모아 왼쪽부터 채웠다."
      ariaLabel="SM 활동 비율과 발행률을 곱해 전체 클록 중 명령을 낸 비율을 구하는 예"
      scenes={SCENES}
      render={(active) => {
        const item = CASES[active];
        const product = (item.active * item.issue) / 100;
        return (
          <svg viewBox="0 0 360 188" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <Row y={22} label="전체" value="100%" percent={100} color="#94a3b8" />
            <Row y={68} label="SM 활동" value={`${item.active}%`} percent={item.active} color="#64748b" />
            <Row y={114} label={`그중 발행률 ${item.issue}%`} value={`전체의 ${product}%`} percent={product} color="#2563eb" />
            {active === 2 && (
              <Row y={160} label="SM 처리량" value="값 없음" percent={0} color="#d97706" dashed />
            )}
          </svg>
        );
      }}
    />
  );
}
