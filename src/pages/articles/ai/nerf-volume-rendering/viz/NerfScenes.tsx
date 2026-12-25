import type { Group } from "three";
import Scene3DCanvas, { type Scene3DLabel, type Three, type Vec3 } from "@/components/viz/Scene3DCanvas";
import SceneShell, { type ShellScene } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/SceneShell";
import { addBall, addLine, addRod } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/threeParts";

/**
 * 본문 대응: #one-ray(표본 4개의 밀도와 가중치) · #failures(떠다니는 조각).
 * 광선 그림: 표본 깊이 2.25/2.75/3.25/3.75m, σ = 0/0.4/3.0/5.0, 가중치 T·α = 0/0.181/0.636/0.168은 ../../nerf-volume-rendering.tsx의 손계산(설명용 가정)과 같다.
 * 좌표: 표본 깊이 d m는 z = 2(3 − d)(그림 1칸 = 0.5m)로 표본 사이를 벌려 라벨이 겹치지 않게 했고, 카메라는 첫 표본 앞 1칸에 두었습니다(카메라~첫 표본 구간은 줄인 것). 바깥 반투명 공의 반지름은 0.07·σ, 안쪽 단단한 공의 반지름은 0.07 + 0.36·가중치(눈에 보이게 한 값).
 * 떠다니는 조각 그림은 설명용으로 둔 장면이며 학습한 NeRF에서 뽑은 데이터가 아닙니다.
 */
const GRAY = "#64748b";
const SAMPLE_COLORS = ["#94a3b8", "#4f46e5", "#dc2626", "#16a34a"] as const;
const DEPTHS = [2.25, 2.75, 3.25, 3.75] as const;
const SIGMA = [0, 0.4, 3, 5] as const;
const WEIGHT = [0, 0.181, 0.636, 0.168] as const;
const zAt = (depth: number) => 2 * (3 - depth);
const CAM_Z = zAt(DEPTHS[0]) + 1.5;
/** 장면 중심을 화면 중심으로 옮기는 z 이동량. 라벨은 root 밖이라 직접 더합니다. */
const SHIFT = -(CAM_Z + zAt(4.4)) / 2;

interface RayScene extends ShellScene {
  mode: "samples" | "weights" | "both";
}

const RAY_SCENES: readonly RayScene[] = [
  { label: "표본 4개", summary: "광선 위 네 곳", mode: "samples", note: "카메라에서 나간 광선 위의 네 표본입니다. 아직 크기는 모두 같고, 망이 각 자리의 밀도와 색을 답합니다." },
  { label: "가중치", summary: "0 · 0.18 · 0.64 · 0.17", mode: "weights", note: "공의 크기를 가중치에 비례하게 바꿨습니다. 벽(빨강)이 가장 크고 안개(파랑)가 작고, 빈 공간은 점입니다." },
  { label: "밀도와 비교", summary: "σ 5인데 가중치 0.17", mode: "both", note: "바깥 반투명 공이 밀도, 안쪽 공이 가중치입니다. 뒤의 초록은 밀도가 가장 높아도 앞 벽에 가려 안쪽 공이 작습니다." },
];

function buildRay(THREE: Three, root: Group, scene: RayScene) {
  const cam: Vec3 = [0, 0, CAM_Z];
  root.position.set(0, 0, SHIFT);
  addBall(THREE, root, cam, GRAY, 0.16);
  addRod(THREE, root, cam, [0, 0, zAt(4.4)], GRAY, 0.025, 0.7);
  DEPTHS.forEach((depth, i) => {
    const at: Vec3 = [0, 0, zAt(depth)];
    if (scene.mode === "samples") {
      addBall(THREE, root, at, SAMPLE_COLORS[i], 0.16);
      return;
    }
    if (scene.mode === "both") {
      const outer = new THREE.Mesh(
        new THREE.SphereGeometry(Math.max(0.03, SIGMA[i] * 0.07), 24, 16),
        new THREE.MeshBasicMaterial({ color: SAMPLE_COLORS[i], transparent: true, opacity: 0.22, depthWrite: false }),
      );
      outer.position.set(...at);
      root.add(outer);
    }
    addBall(THREE, root, at, SAMPLE_COLORS[i], WEIGHT[i] === 0 ? 0.04 : 0.07 + 0.36 * WEIGHT[i]);
  });
  return {};
}

// 표본 사이가 좁아 라벨을 위·아래 두 단씩 계단으로 놓아 서로 겹치지 않게 합니다.
const LABEL_Y = [1.2, -1.2, 0.65, -0.65] as const;

function rayLabels(scene: RayScene): readonly Scene3DLabel[] {
  const names = ["빈 공간", "안개", "빨간 벽", "뒤의 초록"];
  const out: Scene3DLabel[] = [{ text: "카메라", at: [0, 0.7, CAM_Z + SHIFT] }];
  DEPTHS.forEach((depth, i) => {
    const text =
      scene.mode === "samples" ? `${names[i]}` : scene.mode === "weights" ? `${names[i]} ${WEIGHT[i]}` : `σ ${SIGMA[i]} · 가중치 ${WEIGHT[i]}`;
    out.push({ text, at: [0, LABEL_Y[i], zAt(depth) + SHIFT], tone: i === 2 ? "accent" : "default" });
  });
  return out;
}

function RayFallback({ scene }: { scene: RayScene }) {
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label="광선 위 표본 네 개의 밀도와 가중치를 옆에서 본 그림">
      <line x1="20" y1="100" x2="330" y2="100" stroke={GRAY} strokeWidth="1.25" />
      <circle cx="20" cy="100" r="6" fill={GRAY} />
      {DEPTHS.map((depth, i) => {
        const x = 80 + i * 75;
        const r = scene.mode === "samples" ? 12 : WEIGHT[i] === 0 ? 3 : 6 + 26 * WEIGHT[i];
        return (
          <g key={depth}>
            {scene.mode === "both" && SIGMA[i] > 0 && <circle cx={x} cy={100} r={5 + SIGMA[i] * 5} fill={SAMPLE_COLORS[i]} fillOpacity="0.22" />}
            <circle cx={x} cy={100} r={r} fill={SAMPLE_COLORS[i]} />
            <text x={x} y={170} fontSize="14" textAnchor="middle" fill="currentColor">
              {scene.mode === "samples" ? `${depth}m` : `${WEIGHT[i]}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function RayWeightsScene() {
  return (
    <SceneShell
      eyebrow="3D 그림"
      title="광선 위 표본의 밀도와 가중치"
      description="가로로 끌면 돌아갑니다. 표본 4개의 값은 본문의 손계산 표와 같습니다."
      ariaLabel="카메라에서 나간 광선 위 표본 네 개의 밀도와 가중치를 공 크기로 보이는 3차원 그림"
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
            azimuth={-1.45}
            elevation={0.25}
            distance={6.6}
            className="h-[260px] sm:h-[340px]"
          />
        );
      }}
    />
  );
}

/* ───── 떠다니는 조각 ───── */
interface FloaterScene extends ShellScene {
  azimuth: number;
}

const FLOATER_SCENES: readonly FloaterScene[] = [
  { label: "학습 카메라 쪽", summary: "벽 위의 얼룩", azimuth: 0, note: "학습에 쓴 사진들은 벽을 정면에서 찍었습니다. 이 시점에서는 호박색 덩어리가 벽의 얼룩처럼 보여 사진과 맞습니다." },
  { label: "옆에서 보기", summary: "공중에 떠 있음", azimuth: -1.2, note: "같은 장면을 옆에서 보면 덩어리가 벽에서 한참 떨어진 공중에 있습니다. 학습 사진에는 이 각도가 없었습니다." },
];

function buildFloater(THREE: Three, root: Group) {
  const wall = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 2.6),
    new THREE.MeshBasicMaterial({ color: GRAY, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }),
  );
  wall.position.set(0, 0, -1);
  root.add(wall);
  addLine(THREE, root, [[-2.5, -1.3, -1], [2.5, -1.3, -1], [2.5, 1.3, -1], [-2.5, 1.3, -1], [-2.5, -1.3, -1]], GRAY, 0.9);
  const blob = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 24, 16),
    new THREE.MeshBasicMaterial({ color: "#d97706", transparent: true, opacity: 0.55, depthWrite: false }),
  );
  blob.position.set(0.5, 0.2, 1.1);
  root.add(blob);
  [-1.8, 0, 1.8].forEach((x) => {
    addBall(THREE, root, [x, 0, 3.4], "#2563eb", 0.09);
    addLine(THREE, root, [[x, 0, 3.4], [x * 0.35, 0, -1]], "#2563eb", 0.35);
  });
  return {};
}

const FLOATER_LABELS: readonly Scene3DLabel[] = [
  { text: "벽", at: [-2.2, 1.1, -1] },
  { text: "떠다니는 조각", at: [0.5, 1.0, 1.1], tone: "accent" },
  { text: "학습 카메라 셋", at: [0, -0.5, 3.4] },
];

function FloaterFallback({ scene }: { scene: FloaterScene }) {
  const side = scene.azimuth !== 0;
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label="떠다니는 조각과 벽의 위치 관계를 보인 평면 그림">
      {side ? (
        <>
          <line x1="40" y1="40" x2="40" y2="170" stroke={GRAY} strokeWidth="1.25" />
          <circle cx="200" cy="100" r="16" fill="#d97706" fillOpacity="0.6" />
          <text x="48" y="30" fontSize="14" fill="currentColor">벽</text>
          <text x="150" y="150" fontSize="14" fill="currentColor">공중에 뜬 조각</text>
        </>
      ) : (
        <>
          <rect x="60" y="40" width="220" height="130" fill={GRAY} fillOpacity="0.2" stroke={GRAY} />
          <circle cx="200" cy="95" r="18" fill="#d97706" fillOpacity="0.6" />
          <text x="70" y="30" fontSize="14" fill="currentColor">벽 위의 얼룩처럼 보임</text>
        </>
      )}
    </svg>
  );
}

export function FloaterScene() {
  return (
    <SceneShell
      eyebrow="3D 그림"
      title="떠다니는 조각은 돌려 봐야 보입니다"
      description="가로로 끌어 돌려 보세요. 설명용으로 둔 장면이며 학습한 NeRF에서 뽑은 것이 아닙니다."
      ariaLabel="학습 카메라에서는 벽 위의 얼룩으로 보이지만 옆에서 보면 공중에 뜬 덩어리가 보이는 3차원 그림"
      scenes={FLOATER_SCENES}
      render={(active) => {
        const scene = FLOATER_SCENES[active];
        return (
          <Scene3DCanvas
            sceneKey={active}
            ariaLabel={`3D 그림: ${scene.label}, ${scene.summary}`}
            labels={FLOATER_LABELS}
            build={(three, root) => buildFloater(three, root)}
            fallback={<FloaterFallback scene={scene} />}
            azimuth={scene.azimuth}
            elevation={0.25}
            distance={7.6}
            className="h-[260px] sm:h-[340px]"
          />
        );
      }}
    />
  );
}
