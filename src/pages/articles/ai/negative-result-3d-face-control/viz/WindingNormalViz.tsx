import SceneFigure from "../../shared/SceneFigure";
import { BLUE, GREEN, INK, MUTE, RED } from "../../shared/figure-colors";

/**
 * 본문 대응: winding-bug 계산 장부. a = (0,0,0), b = (1,0,0), c = (0,1,0), 카메라 방향 v = (0,0,1)(가정).
 * a-b-c의 법선 (0,0,1)·v = +1 앞면, a-c-b의 법선 (0,0,−1)·v = −1 뒷면(컬링).
 */
const SCENES = [
  { label: "a → b → c", summary: "n = (0,0,1) · v = +1", note: "정점이 반시계로 감기면 외적이 카메라 쪽(+z)을 향해 내적이 +1이고 앞면으로 그려집니다. 점 표시가 화면에서 나오는 방향입니다." },
  { label: "a → c → b", summary: "n = (0,0,−1) · v = −1", note: "같은 세 점을 시계로 감으면 외적 부호만 뒤집혀 내적이 −1이 되고, 화면으로 들어가는 방향(×)이라 뒷면으로 버려집니다." },
  { label: "메쉬 전체", summary: "양수인 면 0개", note: "앞쪽 면 수천 개(가정)의 내적이 모두 음수면 형태가 아니라 감김 순서가 뒤집힌 것입니다. 정점 순서의 두 인덱스를 맞바꿉니다." },
] as const;

function Tri({ pts, color, cw, scale = 1, ox = 0, oy = 0 }: { pts: [number, number][]; color: string; cw: boolean; scale?: number; ox?: number; oy?: number }) {
  const p = pts.map(([x, y]) => `${ox + x * scale},${oy + y * scale}`).join(" ");
  const cx = ox + (pts[0][0] + pts[1][0] + pts[2][0]) / 3 * scale;
  const cy = oy + (pts[0][1] + pts[1][1] + pts[2][1]) / 3 * scale;
  const r = 7 * scale;
  return (
    <g>
      <polygon points={p} fill={color} opacity={0.18} stroke={color} strokeWidth={1.25} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={1.25} />
      {cw ? (
        <>
          <line x1={cx - r * 0.6} y1={cy - r * 0.6} x2={cx + r * 0.6} y2={cy + r * 0.6} stroke={color} strokeWidth={1.25} />
          <line x1={cx - r * 0.6} y1={cy + r * 0.6} x2={cx + r * 0.6} y2={cy - r * 0.6} stroke={color} strokeWidth={1.25} />
        </>
      ) : (
        <circle cx={cx} cy={cy} r={r * 0.25} fill={color} />
      )}
    </g>
  );
}

export default function WindingNormalViz() {
  // 화면 좌표(y 아래): a는 왼쪽 아래, b는 오른쪽 아래, c는 왼쪽 위.
  const A: [number, number] = [0, 90];
  const B: [number, number] = [90, 90];
  const C: [number, number] = [0, 0];
  const labelPos = (pt: [number, number], dx: number, dy: number) => ({ x: 70 + pt[0] + dx, y: 40 + pt[1] + dy });
  return (
    <SceneFigure
      eyebrow="감김 순서와 법선"
      title="정점을 감는 방향이 뒤집히면 같은 삼각형이 뒷면이 됩니다"
      description="점은 화면에서 카메라 쪽으로 나오는 법선, ×는 화면 안쪽으로 들어가는 법선입니다. 좌표와 카메라 방향은 본문의 설명용 가정입니다."
      ariaLabel="정점 순서에 따른 삼각형 법선 방향과 앞면 판정"
      scenes={SCENES}
      render={(a) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[a].label}>
          {a < 2 && (
            <>
              <Tri pts={[A, B, C]} color={a === 0 ? GREEN : RED} cw={a === 1} ox={70} oy={40} />
              <text x={labelPos(A, -14, 16).x} y={labelPos(A, -14, 16).y} fontSize={12} fill={INK}>a</text>
              <text x={labelPos(B, 6, 16).x} y={labelPos(B, 6, 16).y} fontSize={12} fill={INK}>b</text>
              <text x={labelPos(C, -14, 4).x} y={labelPos(C, -14, 4).y} fontSize={12} fill={INK}>c</text>
              <text x={210} y={74} fontSize={12} fill={a === 0 ? GREEN : RED}>{a === 0 ? "앞면: 그려짐" : "뒷면: 컬링"}</text>
              <text x={210} y={96} fontSize={12} fill={INK}>{a === 0 ? "감김 a→b→c, 반시계" : "감김 a→c→b, 시계"}</text>
            </>
          )}
          {a === 2 && (
            <>
              {[0, 1, 2, 3, 4].map((i) => (
                <Tri key={i} pts={[[0, 36], [36, 36], [0, 0]]} color={RED} cw scale={1} ox={30 + i * 62} oy={50} />
              ))}
              <line x1={30} y1={110} x2={330} y2={110} stroke={MUTE} strokeWidth={1} />
              <text x={180} y={134} textAnchor="middle" fontSize={12} fill={RED}>내적이 양수인 면 0개</text>
              <text x={180} y={156} textAnchor="middle" fontSize={12} fill={BLUE}>두 인덱스를 맞바꿔 감김을 고침</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
