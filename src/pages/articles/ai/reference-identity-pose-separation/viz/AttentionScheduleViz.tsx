import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, GREEN, INK, MUTE } from "../../shared/figure-colors";

/**
 * 본문 대응: attention-injection(schedule-start). 정체성 어텐션 주입을 디노이징 어느 구간에 켜는지의 실험 격자.
 * "앞부분에서 큰 구조가 정해진다"는 설명은 본문이 가설로 둔 것이라 그림도 가설 표시로 그린다. 구간의 폭은 모양 예시다.
 */
const SCENES = [
  { label: "경로", summary: "노이즈 → 이미지", note: "디노이징은 완전한 노이즈에서 이미지로 가는 한 줄입니다. 정체성 주입을 이 줄의 어느 구간에 켤지가 두 번째 손잡이입니다." },
  { label: "앞에만", summary: "구조가 정해지는 구간(가설)", note: "앞부분에서 큰 구조가 정해진다면 이 구간에 정체성을 걸 때 자세가 더 묶일 수 있습니다. 확인되지 않은 가설입니다." },
  { label: "뒤에만", summary: "자세를 푸는 방향(가설)", note: "뒤에서 켜는 쪽은 자세를 푸는 방향일 수 있습니다. 한 방향이 실패해도 반대 방향을 훑기 전에는 방법을 접지 않습니다." },
] as const;

const X0 = 90;
const W = 240;
const ROWS = [
  { name: "앞에만", from: 0, to: 0.4, color: AMBER },
  { name: "뒤에만", from: 0.6, to: 1, color: GREEN },
  { name: "전체", from: 0, to: 1, color: BLUE },
] as const;

export default function AttentionScheduleViz() {
  return (
    <SceneFigure
      eyebrow="적용 구간 훑기"
      title="정체성 주입을 켜는 구간을 앞과 뒤 양쪽으로 훑습니다"
      description="가로는 디노이징 진행, 색 막대가 정체성을 켜는 구간입니다. 구간의 폭은 설계를 보이는 예시입니다."
      ariaLabel="정체성 주입을 디노이징 앞부분과 뒷부분에 켜는 실험 구간"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <text x={X0} y={26} fontSize={12} fill={INK}>노이즈</text>
          <text x={X0 + W} y={26} textAnchor="end" fontSize={12} fill={INK}>이미지</text>
          <line x1={X0} y1={36} x2={X0 + W} y2={36} stroke={MUTE} strokeWidth={1} />
          {a === 1 && <rect x={X0} y={36} width={W * 0.4} height={120} fill={AMBER} opacity={0.08} />}
          {ROWS.map((r, i) => {
            const shown = r.name === "전체" || (r.name === "앞에만" && a >= 1) || (r.name === "뒤에만" && a === 2);
            return (
              <g key={r.name} opacity={shown ? 1 : 0}>
                <text x={X0 - 8} y={70 + i * 36 + 5} textAnchor="end" fontSize={12} fill={r.color}>{r.name}</text>
                <rect x={X0 + r.from * W} y={70 + i * 36 - 9} width={(r.to - r.from) * W} height={18} fill={r.color} opacity={0.75} />
              </g>
            );
          })}
        </svg>
      )}
    />
  );
}
