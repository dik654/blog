import SceneFigure from "../../shared/SceneFigure";
import { AMBER, BLUE, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: skeleton-ambiguity. 2차원 관절 좌표는 깊이를 담지 않아 앞에서 본 몸과 뒤에서 본 몸이 비슷한 좌표를 만들고 좌우 라벨의 차이만 남는다.
 * 본문이 가설로 둔 설명이며 이 글이 연 자료가 직접 다루지는 않는다. 관절 위치는 모양 예시다.
 */
const SCENES = [
  { label: "앞에서", summary: "점과 좌우 이름표", note: "앞에서 본 몸의 관절 점입니다. 몸의 왼쪽(L)은 화면 오른쪽에 놓입니다." },
  { label: "뒤에서", summary: "점 위치는 같음", note: "뒤에서 본 몸은 점이 거의 같은 자리에 찍힙니다. 달라지는 것은 좌우 이름표뿐이고 몸의 왼쪽(L)이 화면 왼쪽으로 옵니다." },
  { label: "깊이 없음", summary: "z 축이 비어 있음", note: "2차원 좌표에는 앞뒤 깊이가 없어 두 점 묶음을 구분할 단서가 이름표뿐입니다. 후면 요청이 정면으로 나오는 원인 후보가 됩니다(가설)." },
] as const;

function Body({ cx, front, color }: { cx: number; front: boolean; color: string }) {
  const joints = [
    { x: cx, y: 48, r: 9, tag: "" },
    { x: cx - 28, y: 78, r: 5, tag: front ? "R" : "L" },
    { x: cx + 28, y: 78, r: 5, tag: front ? "L" : "R" },
    { x: cx - 16, y: 130, r: 5, tag: "" },
    { x: cx + 16, y: 130, r: 5, tag: "" },
  ];
  return (
    <g>
      <polyline fill="none" stroke={color} strokeWidth={1.25} points={`${cx - 28},78 ${cx + 28},78`} />
      <polyline fill="none" stroke={color} strokeWidth={1.25} points={`${cx},57 ${cx},104`} />
      <polyline fill="none" stroke={color} strokeWidth={1.25} points={`${cx - 16},130 ${cx + 16},130`} />
      {joints.map((j, i) => (
        <g key={i}>
          <circle cx={j.x} cy={j.y} r={j.r} fill={color} opacity={0.8} />
          {j.tag && <text x={j.x + (j.x < cx ? -10 : 10)} y={j.y + 4} textAnchor={j.x < cx ? "end" : "start"} fontSize={12} fill={color}>{j.tag}</text>}
        </g>
      ))}
      {front && <polyline fill="none" stroke={color} strokeWidth={1.25} points={`${cx - 4},44 ${cx},52 ${cx + 4},44`} />}
    </g>
  );
}

export default function SkeletonDepthViz() {
  return (
    <SceneFigure
      eyebrow="관절 좌표의 모호함"
      title="앞에서 본 몸과 뒤에서 본 몸은 2차원 점으로는 거의 같습니다"
      description="L은 몸의 왼쪽, R은 몸의 오른쪽입니다. 점의 위치는 모양을 보이는 예시이며 어떤 추정기의 출력도 아닙니다."
      ariaLabel="앞과 뒤에서 본 몸의 2차원 관절 점 비교"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          <Body cx={90} front color={BLUE} />
          <text x={90} y={165} textAnchor="middle" fontSize={12} fill={BLUE}>앞에서</text>
          {a >= 1 && (
            <>
              <Body cx={270} front={false} color={AMBER} />
              <text x={270} y={165} textAnchor="middle" fontSize={12} fill={AMBER}>뒤에서</text>
              <text x={180} y={82} textAnchor="middle" fontSize={16} fill={INK}>≈</text>
            </>
          )}
          {a === 2 && (
            <>
              <line x1={164} y1={150} x2={196} y2={150} stroke={RED} strokeWidth={1.25} strokeDasharray="4 3" />
              <text x={180} y={118} textAnchor="middle" fontSize={12} fill={RED}>깊이 z</text>
              <text x={180} y={134} textAnchor="middle" fontSize={11} fill={MUTE}>좌표에 없음</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
