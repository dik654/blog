import type { Group } from "three";
import Scene3DCanvas, { type Scene3DLabel, type Three, type Vec3 } from "@/components/viz/Scene3DCanvas";
import SceneShell, { type ShellScene } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/SceneShell";
import { addBall, addLine, addRod } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/threeParts";

/**
 * 본문 대응: #same-ray(같은 광선 위의 점들) · #error(간격 B와 오차 범위).
 * 좌표: 카메라는 z=3에서 −z 방향을 보고, 점의 깊이 t는 카메라에서 −z로 잰 거리(그림 단위)입니다.
 * 광선 방향 (0.1, −0.04, −1)은 본문 숫자 예 (0.5, −0.2, 5)m의 X/Z=0.1, Y/Z=−0.04와 같고, 그림 1칸 = 2m입니다(깊이 2.5칸 = 5m).
 * 영상 평면은 깊이 0.6칸에 그렸고 반폭 0.384, 반높이 0.216은 f=1000px, 1280×720에서 (640/1000, 360/1000)×0.6입니다.
 * 간격 B(1.5칸, 0.375칸)와 오차 각 0.008rad은 보이게 하려고 키운 값이며 본문의 B=0.2m, 1px 오차(약 0.001rad)가 아닙니다.
 * 오차 막대는 두 광선이 각각 ±ε 어긋났을 때 만나는 깊이의 범위 B/(2·tan(θ±ε)), θ = atan(B/2 ÷ 깊이 6칸)입니다.
 */
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GRAY = "#64748b";
const RED = "#dc2626";
const CAM_Z = 3;
const DIR: Vec3 = [0.1, -0.04, -1];
const PLANE = 0.6;
const HW = 0.384;
const HH = 0.216;
const TARGET_DEPTH = 6;
const EPS = 0.008;

/** 장면 중심을 화면 중심으로 옮기는 z 이동량입니다. 라벨은 root 밖이라 같은 값을 직접 더합니다. */
const RAY_SHIFT = -0.2;
const along = (t: number): Vec3 => [DIR[0] * t, DIR[1] * t, CAM_Z + DIR[2] * t];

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

function errorRange(baseline: number) {
  const theta = Math.atan(baseline / 2 / TARGET_DEPTH);
  return [baseline / 2 / Math.tan(theta + EPS), baseline / 2 / Math.tan(theta - EPS)] as const;
}

/* ───── 같은 광선 위의 점들 ───── */
const RAY_SCENES: readonly (ShellScene & { near: boolean; far: boolean })[] = [
  { label: "깊이 5m", summary: "픽셀 (740, 320)", near: true, far: false, note: "카메라에서 나간 광선 위의 파란 공이 깊이 5m, 영상 평면의 점은 픽셀 (740, 320)입니다." },
  { label: "깊이 10m", summary: "같은 픽셀", near: false, far: true, note: "같은 광선 위에서 두 배 먼 곳의 두 배 큰 공도 영상 평면에서는 정확히 같은 점입니다." },
  { label: "둘 다", summary: "구별 불가", near: true, far: true, note: "공이 두 개여도 평면에는 점 하나뿐입니다. 사진만으로는 어느 쪽인지 알 수 없습니다." },
];

function buildRay(THREE: Three, root: Group, scene: (typeof RAY_SCENES)[number]) {
  const c: Vec3 = [0, 0, CAM_Z];
  // 장면 중심(z≈0.2)을 화면 중심에 두어 물체가 구석에 몰리지 않게 합니다.
  root.position.set(0, 0, RAY_SHIFT);
  frustum(THREE, root, c, GRAY);
  addRod(THREE, root, c, along(5.6), GRAY, 0.018, 0.6);
  addBall(THREE, root, along(PLANE), RED, 0.07);
  // 공의 반지름은 깊이에 비례(0.07×깊이)해야 영상 평면에서 같은 크기로 찍힙니다.
  if (scene.near) addBall(THREE, root, along(2.5), BLUE, 0.175);
  if (scene.far) addBall(THREE, root, along(5), AMBER, 0.35);
  return {};
}

function rayLabels(scene: (typeof RAY_SCENES)[number]): readonly Scene3DLabel[] {
  // 옆에서 보면 z가 가로축입니다. 카메라·영상 평면의 점은 위/아래로 갈라 놓고, 두 공 라벨은 가로로 멀리 떨어뜨립니다.
  const out: Scene3DLabel[] = [{ text: "카메라", at: [0, 0.85, CAM_Z + 0.3 + RAY_SHIFT] }, { text: "영상 평면의 점", at: [0, -0.8, CAM_Z - PLANE - 0.3 + RAY_SHIFT], tone: "accent" }];
  if (scene.near) out.push({ text: "5m · 작은 공", at: [along(2.5)[0], along(2.5)[1] + 0.8, along(2.5)[2] + RAY_SHIFT] });
  if (scene.far) out.push({ text: "10m · 큰 공", at: [along(5)[0], along(5)[1] + 1.0, along(5)[2] + RAY_SHIFT] });
  return out;
}

function RayFallback({ scene }: { scene: (typeof RAY_SCENES)[number] }) {
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label="한 광선 위의 점들이 영상 평면의 같은 점으로 가는 위에서 본 그림">
      <polygon points="20,100 120,40 120,160" fill="none" stroke={GRAY} strokeWidth="1" />
      <line x1="20" y1="100" x2="320" y2="100" stroke={GRAY} strokeWidth="1.25" />
      <circle cx="120" cy="100" r="4" fill={RED} />
      {scene.near && <circle cx="170" cy="100" r="7" fill={BLUE} />}
      {scene.far && <circle cx="270" cy="100" r="14" fill={AMBER} fillOpacity="0.8" />}
      <text x="20" y="130" fontSize="14" fill="currentColor">카메라</text>
      <text x="96" y="30" fontSize="14" fill="currentColor">영상 평면</text>
      {scene.near && <text x="140" y="80" fontSize="14" fill="currentColor">5m</text>}
      {scene.far && <text x="250" y="70" fontSize="14" fill="currentColor">10m</text>}
    </svg>
  );
}

export function SameRayScene() {
  return (
    <SceneShell
      eyebrow="3D 그림"
      title="같은 광선 위의 점들"
      description="가로로 끌면 돌아갑니다. 깊이만 다른 두 공이 영상 평면의 같은 점으로 들어옵니다."
      ariaLabel="한 광선 위에 놓인 깊이가 다른 두 공과 영상 평면의 점 하나를 보는 3차원 그림"
      scenes={RAY_SCENES}
      render={(active) => {
        const scene = RAY_SCENES[active];
        return (
          <Scene3DCanvas
            sceneKey={active}
            ariaLabel={`3D 그림: ${scene.label}, ${scene.summary}`}
            labels={rayLabels(scene)}
            build={(three, root) => buildRay(three, root, scene)}
            fallback={<RayFallback scene={scene} />}
            azimuth={-1.2}
            elevation={0.3}
            distance={6.6}
            className="h-[280px] sm:h-[340px]"
          />
        );
      }}
    />
  );
}

/* ───── 두 카메라와 오차 범위 ───── */
interface BaselineScene extends ShellScene {
  baseline: number;
  showError: boolean;
}

const BASE_SCENES: readonly BaselineScene[] = [
  { label: "두 광선", summary: "점 하나에서 만남", baseline: 1.5, showError: false, note: "두 카메라에서 같은 점을 향한 광선이 한 점에서 만납니다. 이 교점이 삼각측량의 답입니다." },
  { label: "넓은 간격", summary: "오차 범위 짧음", baseline: 1.5, showError: true, note: "각 광선이 같은 각도로 조금 어긋나도 만나는 깊이는 호박색 막대만큼만 흔들립니다. 간격은 깊이의 4분의 1입니다." },
  { label: "좁은 간격", summary: "오차 범위 4배 이상", baseline: 0.375, showError: true, note: "간격을 4분의 1로 줄이면 광선이 거의 나란해지고 같은 각도 오차에도 막대가 4배 넘게 늘어납니다." },
];

/** 카메라(z=3)부터 가장 먼 끝(점 또는 오차 막대 끝)까지의 중심을 화면 중심으로 옮기는 z 이동량입니다. */
function baseShift(scene: BaselineScene) {
  const farZ = scene.showError ? CAM_Z - errorRange(scene.baseline)[1] : CAM_Z - TARGET_DEPTH;
  return -(CAM_Z + Math.min(farZ, CAM_Z - TARGET_DEPTH)) / 2;
}

function buildBaseline(THREE: Three, root: Group, scene: BaselineScene) {
  const left: Vec3 = [-scene.baseline / 2, 0, CAM_Z];
  const right: Vec3 = [scene.baseline / 2, 0, CAM_Z];
  const target: Vec3 = [0, 0, CAM_Z - TARGET_DEPTH];
  root.position.set(0, 0, baseShift(scene));
  frustum(THREE, root, left, GRAY);
  frustum(THREE, root, right, GRAY);
  addRod(THREE, root, left, target, BLUE, 0.03);
  addRod(THREE, root, right, target, BLUE, 0.03);
  addBall(THREE, root, target, RED, 0.1);
  if (scene.showError) {
    const [near, far] = errorRange(scene.baseline);
    addRod(THREE, root, [0, 0, CAM_Z - near], [0, 0, CAM_Z - far], AMBER, 0.07);
  }
  return {};
}

function baseLabels(scene: BaselineScene): readonly Scene3DLabel[] {
  // 위에서 본 배치입니다: 깊이(z)가 가로축, 카메라 간격(x)이 세로축입니다. 카메라 라벨은 간격 바깥쪽 위·아래로 나눕니다.
  const dz = baseShift(scene);
  const out: Scene3DLabel[] = [
    { text: "왼쪽 카메라", at: [-scene.baseline / 2 - 0.55, 0, CAM_Z + 0.2 + dz] },
    { text: "오른쪽 카메라", at: [scene.baseline / 2 + 0.55, 0, CAM_Z + 0.2 + dz] },
    { text: "점", at: [0.6, 0, CAM_Z - TARGET_DEPTH - 0.1 + dz], tone: "accent" },
  ];
  if (scene.showError) {
    const [near, far] = errorRange(scene.baseline);
    out.push({ text: `오차 범위 길이 ${(far - near).toFixed(1)}칸`, at: [-0.9, 0, CAM_Z - (near + far) / 2 + dz], tone: "accent" });
  }
  return out;
}

function BaselineFallback({ scene }: { scene: BaselineScene }) {
  const u = 22;
  const camY = 190;
  const x0 = 170;
  const px = (x: number) => x0 + x * u * 2;
  const py = (depth: number) => camY - depth * u * 0.55;
  const [near, far] = errorRange(scene.baseline);
  return (
    <svg viewBox="0 0 340 210" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label={`위에서 본 두 카메라와 점: 간격 ${scene.baseline}`}>
      <line x1={px(-scene.baseline / 2)} y1={camY} x2={px(0)} y2={py(TARGET_DEPTH)} stroke={BLUE} strokeWidth="1.25" />
      <line x1={px(scene.baseline / 2)} y1={camY} x2={px(0)} y2={py(TARGET_DEPTH)} stroke={BLUE} strokeWidth="1.25" />
      <circle cx={px(-scene.baseline / 2)} cy={camY} r="5" fill={GRAY} />
      <circle cx={px(scene.baseline / 2)} cy={camY} r="5" fill={GRAY} />
      <circle cx={px(0)} cy={py(TARGET_DEPTH)} r="5" fill={RED} />
      {scene.showError && <line x1={px(0)} y1={py(near)} x2={px(0)} y2={py(far)} stroke={AMBER} strokeWidth="1.25" />}
      <text x="8" y="20" fontSize="14" fill="currentColor">{scene.showError ? "호박색 막대 = 오차 범위" : "두 광선의 교점"}</text>
    </svg>
  );
}

export function BaselineScene() {
  return (
    <SceneShell
      eyebrow="3D 그림"
      title="두 카메라와 오차 범위"
      description="가로로 끌면 돌아갑니다. 간격과 오차 각은 보이도록 키운 값입니다(본문 숫자는 B=0.2m, 1px 오차)."
      ariaLabel="두 카메라에서 한 점으로 가는 광선과 카메라 간격에 따른 깊이 오차 범위를 보는 3차원 그림"
      scenes={BASE_SCENES}
      render={(active) => {
        const scene = BASE_SCENES[active];
        return (
          <Scene3DCanvas
            sceneKey={active}
            ariaLabel={`3D 그림: ${scene.label}, ${scene.summary}`}
            labels={baseLabels(scene)}
            build={(three, root) => buildBaseline(three, root, scene)}
            fallback={<BaselineFallback scene={scene} />}
            azimuth={-1.57}
            elevation={1.2}
            distance={8}
            className="h-[260px] sm:h-[340px]"
          />
        );
      }}
    />
  );
}
