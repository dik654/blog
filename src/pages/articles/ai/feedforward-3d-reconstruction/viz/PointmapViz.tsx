import type { Group } from "three";
import Scene3DCanvas, { type Scene3DLabel, type Three, type Vec3 } from "@/components/viz/Scene3DCanvas";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #pointmap — 사진 A와 B의 점 지도가 한 좌표계에서 맞물리는 모습. 점 위치는 설명용으로 만든 값이고 모델 출력이 아니다.
 * 장면: 벽 앞의 작은 상자(어긋남을 눈에 띄게 하려는 표시)와 뒷벽(z=5, 가로 -2.5~2.5, 세로 -1~1)과 바닥(y=-1, z=2~5)을 0.5m 격자로 표본. 사진 B 카메라는 A보다 오른쪽 1m(x=1)에 있다.
 * A는 격자 점 그대로, B는 반 칸(0.25m) 어긋난 점을 보고 시야가 오른쪽으로 1m 밀려 있다.
 * "B 자기 기준" 장면은 B의 점에서 카메라 위치 1m를 뺀 값이라 A와 겹치지 않는다(각 사진이 자기 카메라를 원점으로 적을 때).
 * 신뢰도 장면은 가장자리(카메라 중심에서 가로로 1.75m 넘게 벗어난 점)를 낮은 신뢰도로 보고 흐리게 둔다. 값은 가정이다.
 */
interface Scene {
  label: string;
  summary: string;
  note: string;
  alignB: boolean;
  showB: boolean;
  hideLow: boolean;
}

const SCENES: readonly Scene[] = [
  { label: "사진 A", summary: "A 기준 점 지도", note: "사진 A의 점 지도는 A 카메라가 원점인 좌표로 적힙니다. 파란 점이 사진 A가 본 벽과 바닥입니다.", alignB: false, showB: false, hideLow: false },
  { label: "B 자기 기준", summary: "겹치지 않음", note: "사진 B도 자기 카메라를 원점으로 적으면 같은 벽이 1m 어긋난 곳에 놓입니다. 두 점 지도를 곧바로 포개면 맞지 않습니다.", alignB: false, showB: true, hideLow: false },
  { label: "A 기준 통일", summary: "맞물림", note: "두 번째 사진의 점 지도도 첫 사진의 카메라 좌표로 적게 하면 두 점 구름이 맞물립니다. B 카메라가 오른쪽 1m에 있다는 상대 포즈가 그 안에 들어 있습니다.", alignB: true, showB: true, hideLow: false },
  { label: "신뢰도", summary: "낮은 점 숨김", note: "망은 점마다 신뢰도도 냅니다. 가장자리처럼 믿기 어려운 점을 흐리게 하거나 걸러 내고 믿을 만한 점만 쓸 수 있습니다.", alignB: true, showB: true, hideLow: true },
];

const A_CAM: Vec3 = [0, 0, 0];
const B_CAM: Vec3 = [1, 0, 0];

function surface(offset: number): Vec3[] {
  const out: Vec3[] = [];
  for (let x = -2.5; x <= 2.5 + 1e-9; x += 0.5) for (let y = -1; y <= 1 + 1e-9; y += 0.5) out.push([x + offset, y, 5]);
  for (let x = -2.5; x <= 2.5 + 1e-9; x += 0.5) for (let z = 2; z < 5; z += 0.5) out.push([x + offset, -1, z]);
  // 두 사진의 어긋남이 눈에 띄도록 벽 앞에 작은 상자(점 12개)를 둔다.
  for (const x of [1.5, 2]) for (const y of [-1, -0.5, 0]) for (const z of [4, 4.5]) out.push([x + offset, y, z]);
  return out;
}

const SC = 0.55;
const place = (p: Vec3): Vec3 => [(p[0] - 0.5) * SC, p[1] * SC, (p[2] - 3) * SC];
const A_POINTS = surface(0);
// B는 반 칸 어긋난 표본이고, B 카메라 시야 창(오른쪽으로 1m 이동한 범위)만 본다.
const B_WORLD = surface(0.25 + 0).filter((p) => p[0] >= -1.5 && p[0] <= 3.5);

function bPoints(scene: Scene): Vec3[] {
  return scene.alignB ? B_WORLD : B_WORLD.map((p) => [p[0] - B_CAM[0], p[1], p[2]] as Vec3);
}

function frustum(THREE: Three, cam: Vec3, color: string, root: Group) {
  const c = place(cam);
  const z = 0.9 * SC;
  const corners: Vec3[] = [[-0.6, 0.4, 1], [0.6, 0.4, 1], [0.6, -0.4, 1], [-0.6, -0.4, 1]].map((q) => [c[0] + q[0] * SC, c[1] + q[1] * SC, c[2] + z * q[2]]);
  const pts: Vec3[] = [];
  corners.forEach((q) => pts.push(c, q));
  [0, 1, 2, 3, 0].forEach((i) => pts.push(corners[i]));
  const g = new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(...p)));
  root.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color })));
}

function labelsFor(scene: Scene): readonly Scene3DLabel[] {
  // 두 카메라 라벨을 같은 높이의 왼쪽·오른쪽으로 갈라 서로, 그리고 프러스텀과 겹치지 않게 합니다.
  const out: Scene3DLabel[] = [{ text: "카메라 A", at: [place(A_CAM)[0] - 1.0, 0.8, place(A_CAM)[2]] }];
  if (scene.showB) out.push({ text: scene.alignB ? "카메라 B (오른쪽 1m)" : "카메라 B (자기 원점)", at: [place(scene.alignB ? B_CAM : A_CAM)[0] + 1.5, 0.8, place(A_CAM)[2]], tone: "accent" });
  return out;
}

function Fallback({ scene }: { scene: Scene }) {
  const sx = (x: number) => 170 + (x - 0.5) * 32;
  const sy = (z: number) => 170 - z * 26;
  const a = A_POINTS.filter((p) => p[1] === 0 || p[1] === -1);
  const b = bPoints(scene).filter((p) => p[1] === 0 || p[1] === -1);
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label={`${scene.label}: 위에서 본 점 구름과 두 카메라`}>
      {a.map((p, i) => <circle key={`a${i}`} cx={sx(p[0])} cy={sy(p[2])} r={2.4} fill="#2563eb" />)}
      {scene.showB && b.map((p, i) => <circle key={`b${i}`} cx={sx(p[0])} cy={sy(p[2])} r={2.4} fill="#d97706" opacity={scene.hideLow && Math.abs(p[0] - 1) > 1.75 ? 0.15 : 1} />)}
      <circle cx={sx(0)} cy={sy(0)} r={4} fill="#64748b" />
      <text x={sx(0)} y={sy(0) - 8} textAnchor="middle" fontSize={13} fill="#64748b">카메라 A</text>
      {scene.showB && <circle cx={sx(scene.alignB ? 1 : 0)} cy={sy(0)} r={4} fill="#d97706" />}
      {scene.showB && <text x={sx(scene.alignB ? 1 : 0) + 8} y={sy(0) + 16} fontSize={13} fill="#d97706">카메라 B</text>}
      <text x={170} y={194} textAnchor="middle" fontSize={13} fill="#64748b">위에서 본 모습 · {scene.summary}</text>
    </svg>
  );
}

export default function PointmapViz() {
  return (
    <SceneShell
      eyebrow="3D · 점 지도"
      title="두 사진의 점 지도가 한 좌표계에서 맞물립니다"
      description="파란 점은 사진 A, 주황 점은 사진 B가 본 벽과 바닥입니다. 그림을 가로로 끌어 돌려 보세요."
      note="점의 위치는 설명용으로 만든 값이고 모델이 낸 출력이 아닙니다. 카메라 B가 A보다 오른쪽 1m라는 값도 가정입니다."
      ariaLabel="두 사진의 점 지도를 한 카메라 좌표계에 맞춰 놓는 3D 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const b = bPoints(scene);
        return (
          <div data-viz-live-only>
            <Scene3DCanvas
              sceneKey={active}
              ariaLabel={`${scene.label}: ${scene.summary}`}
              labels={labelsFor(scene)}
              azimuth={-0.7}
              elevation={0.5}
              distance={4.6}
              className="h-[240px] sm:h-[300px]"
              build={(THREE, root) => {
                const add = (pts: Vec3[], color: string, opacity: number, size: number) => {
                  const g = new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(...place(p))));
                  root.add(new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: opacity < 1, opacity })));
                };
                add(A_POINTS, "#2563eb", 1, 0.12);
                if (scene.showB) {
                  const lowB = scene.hideLow ? b.filter((p) => Math.abs(p[0] - B_CAM[0]) > 1.75) : [];
                  const highB = scene.hideLow ? b.filter((p) => Math.abs(p[0] - B_CAM[0]) <= 1.75) : b;
                  add(highB, "#d97706", 1, 0.12);
                  if (lowB.length) add(lowB, "#94a3b8", 0.35, 0.08);
                }
                frustum(THREE, A_CAM, "#2563eb", root);
                if (scene.showB) frustum(THREE, scene.alignB ? B_CAM : A_CAM, "#d97706", root);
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
