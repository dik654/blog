import Scene3DCanvas, { type Scene3DLabel, type Vec3 } from "@/components/viz/Scene3DCanvas";
import SceneShell from "./SceneShell";
import { COLORS, K, addPiece, addPolyline } from "./gsHelpers";

/**
 * 본문 대응: #project — 카메라(초점 거리 1000px)에서 깊이 D인 원반(σ = 0.30, 0.10, 0.02m)이 영상 평면에 낳는 타원.
 * 화면 퍼짐 = f·σ/D: D=5m → 60 × 20px, D=10m → 30 × 10px, D=2.5m → 120 × 40px.
 * 그림 길이: 깊이 1m = 0.3 단위, 영상 평면은 꼭짓점에서 0.5 단위. 그래서 화면 퍼짐(단위) = σ × K × 0.5 / (D × 0.3)는 D에 반비례한다.
 */
interface Scene {
  label: string;
  depth: number;
  px: string;
  note: string;
}

const SCENES: readonly Scene[] = [
  { label: "5m", depth: 5, px: "60 × 20 px", note: "깊이 5m에서 원반의 퍼짐 0.30m와 0.10m가 f·σ/D = 1000 × 0.30 / 5 = 60px, 20px의 타원이 됩니다." },
  { label: "10m", depth: 10, px: "30 × 10 px", note: "두 배 멀리 보내면 같은 타원이 절반 크기입니다. 넓이는 4분의 1이라 덮는 픽셀이 확 줄어듭니다." },
  { label: "2.5m", depth: 2.5, px: "120 × 40 px", note: "가까이 오면 타원이 두 배로 커져 넓이가 4배입니다. 가까운 조각이 타일과 정렬 비용을 더 많이 쓰는 이유입니다." },
];

const APEX: Vec3 = [-1.6, 0, 0];
const PLANE = 0.5;

function ellipse(cx: number, a: number, b: number): Vec3[] {
  return Array.from({ length: 49 }, (_, i) => {
    const t = (i / 48) * Math.PI * 2;
    return [cx, b * Math.sin(t), a * Math.cos(t)] as Vec3;
  });
}

function labelsFor(scene: Scene): readonly Scene3DLabel[] {
  return [
    // 카메라는 왼쪽 아래, 영상 평면은 위, 깊이는 맨 아래로 세 단에 나눠 놓아 2.5m에서도 서로 겹치지 않습니다.
    { text: "카메라", at: [APEX[0] - 0.1, -0.4, 0] },
    { text: `영상 평면 ${scene.px}`, at: [APEX[0] + PLANE + 0.4, 1.25, 0], tone: "accent" },
    { text: `깊이 ${scene.depth}m`, at: [APEX[0] + scene.depth * 0.3, -1.05, 0] },
  ];
}

function Fallback({ scene }: { scene: Scene }) {
  const dx = 40 + scene.depth * 0.3 * 70;
  const rx = Math.min(60, (60 * 5) / scene.depth / 2.4);
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label={`깊이 ${scene.depth}m의 원반이 영상 평면에 ${scene.px} 타원을 낳는 옆모습`}>
      <circle cx={40} cy={100} r={4} fill={COLORS.gray} />
      <line x1={40 + PLANE * 70} x2={40 + PLANE * 70} y1={30} y2={170} stroke={COLORS.gray} strokeWidth={1} />
      <ellipse cx={40 + PLANE * 70} cy={100} rx={4} ry={Math.min(60, rx)} fill={COLORS.amber} fillOpacity={0.5} stroke={COLORS.amber} />
      <ellipse cx={dx} cy={100} rx={4} ry={Math.min(75, 28 * (5 / scene.depth) * 1.2)} fill={COLORS.blue} fillOpacity={0.4} stroke={COLORS.blue} />
      <line x1={40} y1={100} x2={dx} y2={100 - Math.min(75, 28 * (5 / scene.depth) * 1.2)} stroke={COLORS.gray} strokeDasharray="3 3" />
      <line x1={40} y1={100} x2={dx} y2={100 + Math.min(75, 28 * (5 / scene.depth) * 1.2)} stroke={COLORS.gray} strokeDasharray="3 3" />
      <text x={170} y={192} textAnchor="middle" fontSize={13} fill={COLORS.gray}>{`깊이 ${scene.depth}m · 영상 평면 ${scene.px}`}</text>
    </svg>
  );
}

export default function ProjectViz() {
  return (
    <SceneShell
      eyebrow="3D · 던져 붙이기"
      title="같은 조각이 멀어지면 화면 타원이 작아집니다"
      description="왼쪽 꼭짓점이 카메라이고 가운데 얇은 틀이 영상 평면입니다. 오른쪽 파란 원반이 3D 조각입니다."
      note="초점 거리 1000px와 원반의 퍼짐은 설명용 가정입니다. 그림의 거리 배율은 깊이 1m를 0.3 단위로 줄였습니다."
      ariaLabel="3D 원반이 영상 평면에 타원으로 투영되는 모습"
      scenes={SCENES.map((s) => ({ label: s.label, summary: s.px, note: s.note }))}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div data-viz-live-only>
            <Scene3DCanvas
              sceneKey={active}
              ariaLabel={`깊이 ${scene.depth}m: 화면 타원 ${scene.px}`}
              labels={labelsFor(scene)}
              azimuth={-0.9}
              elevation={0.35}
              distance={4.5}
              className="h-[250px] sm:h-[280px]"
              build={(THREE, root) => {
                const x = APEX[0] + scene.depth * 0.3;
                const a = 0.3 * K;
                const b = 0.1 * K;
                // 원반은 카메라를 마주 보게 y-z 평면에 놓는다(x축이 얇은 축).
                addPiece(THREE, root, { at: [x / K, 0, 0], s: [0.02, 0.1, 0.3], color: COLORS.blue, opacity: 0.45 });
                const px = (PLANE * a) / (scene.depth * 0.3);
                const py = (PLANE * b) / (scene.depth * 0.3);
                addPolyline(THREE, root, ellipse(APEX[0] + PLANE, px, py), COLORS.amber);
                const plane = APEX[0] + PLANE;
                addPolyline(THREE, root, [[plane, -0.7, -0.9], [plane, -0.7, 0.9], [plane, 0.7, 0.9], [plane, 0.7, -0.9], [plane, -0.7, -0.9]], COLORS.gray, 0.7);
                const ends: Vec3[] = [[x, 0, a], [x, 0, -a], [x, b, 0], [x, -b, 0]];
                ends.forEach((e) => addPolyline(THREE, root, [APEX, e], COLORS.gray, 0.6));
                return {};
              }}
              fallback={<Fallback scene={scene} />}
            />
          </div>
        );
      }}
    />
  );
}
