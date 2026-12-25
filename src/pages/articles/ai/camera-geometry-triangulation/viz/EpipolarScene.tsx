import type { Group } from "three";
import Scene3DCanvas, { type Scene3DLabel, type Three, type Vec3 } from "@/components/viz/Scene3DCanvas";
import SceneShell, { type ShellScene } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/SceneShell";
import { addBall, addLine, addRod } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/threeParts";

/**
 * 본문 대응: #epipolar(왼쪽 픽셀 하나의 광선이 오른쪽 사진에서 같은 높이의 가로줄이 된다).
 * 좌표: 두 카메라는 z=3에서 −z를 보고 x=∓0.75에 나란히 있으며(간격 2.4칸), 영상 평면은 깊이 0.6칸입니다.
 * 왼쪽 광선은 깊이 1칸마다 (+0.15, −0.06)씩 벗어납니다. 후보 점은 깊이 3·5·8칸입니다.
 * 간격과 각도는 보이게 키운 값이며 본문의 B=0.2m, 1280×720 숫자가 아닙니다.
 */
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GRAY = "#64748b";
const RED = "#dc2626";
const CAM_Z = 3;
const HALF = 1.2;
// 사진 평면을 본문 숫자(깊이 0.6칸)보다 크게 키워(깊이 1.4칸, 같은 화각) 오른쪽 사진의 점과 줄이 보이게 합니다.
const PLANE = 1.4;
const HW = 0.896;
const HH = 0.504;
/** 장면 중심(z≈−1.3)을 화면 중심으로 옮기는 z 이동량. 라벨은 root 밖이라 직접 더합니다. */
const SHIFT = 1.0;
const SLOPE: readonly [number, number] = [0.15, -0.06];
const DEPTHS = [3, 5, 8] as const;

const L: Vec3 = [-HALF, 0, CAM_Z];
const R: Vec3 = [HALF, 0, CAM_Z];
const onRay = (t: number): Vec3 => [L[0] + SLOPE[0] * t, SLOPE[1] * t, CAM_Z - t];
/** 오른쪽 카메라가 깊이 t의 점을 찍는 영상 평면 위의 점 */
const onRight = (t: number): Vec3 => {
  const p = onRay(t);
  return [R[0] + ((p[0] - R[0]) * PLANE) / t, (p[1] * PLANE) / t, CAM_Z - PLANE];
};

function frustum(THREE: Three, root: Group, c: Vec3, color: string) {
  const z = c[2] - PLANE;
  const k: Vec3[] = [
    [c[0] - HW, c[1] - HH, z],
    [c[0] + HW, c[1] - HH, z],
    [c[0] + HW, c[1] + HH, z],
    [c[0] - HW, c[1] + HH, z],
  ];
  addLine(THREE, root, [...k, k[0]], color);
  k.forEach((corner) => addLine(THREE, root, [c, corner], color, 0.45));
}

interface EpiScene extends ShellScene {
  candidates: boolean;
  projected: boolean;
}

const SCENES: readonly EpiScene[] = [
  { label: "왼쪽 광선", summary: "깊이를 모름", candidates: false, projected: false, note: "왼쪽 사진의 픽셀 하나는 카메라에서 나가는 광선 하나입니다. 점이 이 광선 위 어디에 있는지는 사진이 말해 주지 않습니다." },
  { label: "후보 점", summary: "광선 위 셋", candidates: true, projected: false, note: "깊이가 다른 세 후보 점이 모두 왼쪽 사진에서는 같은 픽셀입니다." },
  { label: "오른쪽 사진", summary: "같은 높이의 줄", candidates: true, projected: true, note: "후보 점을 오른쪽 카메라로 찍으면 평면 위 같은 높이의 줄 위에 가로로 늘어섭니다. 대응점은 이 줄 위에서만 찾으면 됩니다." },
];

function build(THREE: Three, root: Group, scene: EpiScene) {
  root.position.set(0, 0, SHIFT);
  frustum(THREE, root, L, GRAY);
  frustum(THREE, root, R, GRAY);
  addRod(THREE, root, L, onRay(8.6), BLUE, 0.03, 0.7);
  addBall(THREE, root, onRay(PLANE), RED, 0.08);
  if (scene.candidates) {
    DEPTHS.forEach((t) => addBall(THREE, root, onRay(t), AMBER, 0.16));
  }
  if (scene.projected) {
    DEPTHS.forEach((t) => {
      addRod(THREE, root, onRay(t), R, GRAY, 0.015, 0.5);
      addBall(THREE, root, onRight(t), RED, 0.12);
    });
    // 같은 높이의 줄: 오른쪽 평면의 가로 전체(사진 가장자리까지)
    const rowY = onRight(DEPTHS[0])[1];
    addRod(THREE, root, [R[0] - HW, rowY, CAM_Z - PLANE], [R[0] + HW, rowY, CAM_Z - PLANE], AMBER, 0.045);
  }
  return {};
}

function labels(scene: EpiScene): readonly Scene3DLabel[] {
  const out: Scene3DLabel[] = [
    { text: "왼쪽 카메라", at: [L[0] - 0.4, -0.2, CAM_Z + SHIFT + 0.6] },
    { text: "오른쪽 카메라", at: [R[0] + 0.4, -0.2, CAM_Z + SHIFT + 0.6] },
  ];
  if (scene.candidates) out.push({ text: "후보 점", at: [onRay(8)[0] + 1.0, onRay(8)[1] + 0.3, onRay(8)[2] + SHIFT], tone: "accent" });
  if (scene.projected) out.push({ text: "같은 높이의 줄", at: [R[0] + HW + 0.9, onRight(DEPTHS[0])[1], CAM_Z - PLANE + SHIFT], tone: "accent" });
  return out;
}

function Fallback({ scene }: { scene: EpiScene }) {
  const lineY = 100;
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label="왼쪽 픽셀의 광선과 오른쪽 사진의 같은 높이 줄을 위에서 본 그림">
      <rect x="20" y="40" width="130" height="120" fill="none" stroke={GRAY} strokeWidth="1" />
      <rect x="190" y="40" width="130" height="120" fill="none" stroke={GRAY} strokeWidth="1" />
      <text x="24" y="32" fontSize="14" fill="currentColor">왼쪽 사진</text>
      <text x="194" y="32" fontSize="14" fill="currentColor">오른쪽 사진</text>
      <circle cx="70" cy={lineY} r="4" fill={RED} />
      {scene.projected && <line x1="190" y1={lineY} x2="320" y2={lineY} stroke={AMBER} strokeWidth="1.25" />}
      {scene.projected && [220, 255, 290].map((x) => <circle key={x} cx={x} cy={lineY} r="4" fill={RED} />)}
      {!scene.projected && <text x="194" y="104" fontSize="14" fill="currentColor">아직 모름</text>}
    </svg>
  );
}

export default function EpipolarScene() {
  return (
    <SceneShell
      eyebrow="3D 그림"
      title="왼쪽 픽셀 하나가 오른쪽 사진에 그리는 줄"
      description="가로로 끌면 돌아갑니다. 간격과 각도는 보이도록 키운 값이고, 두 카메라는 나란합니다."
      ariaLabel="왼쪽 카메라의 광선 위 후보 점들이 오른쪽 카메라 영상 평면에서 한 줄 위에 놓이는 3차원 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <Scene3DCanvas
            sceneKey={active}
            ariaLabel={`3D 그림: ${scene.label}, ${scene.summary}`}
            labels={labels(scene)}
            build={(three, root) => build(three, root, scene)}
            fallback={<Fallback scene={scene} />}
            azimuth={-0.25}
            elevation={0.85}
            distance={8}
            className="h-[340px]"
          />
        );
      }}
    />
  );
}
