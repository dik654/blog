import type { Group } from "three";
import Scene3DCanvas, { type Scene3DLabel, type Three } from "@/components/viz/Scene3DCanvas";
import SceneShell, { type ShellScene } from "@/pages/articles/ai/math-high-dimensional-geometry/viz/SceneShell";

/**
 * 본문 대응: #six-forms 아래 3D 그림. 같은 작은 방(탁자와 상자)을 점 구름, 메시, 가우시안으로 바꿔 그립니다.
 * 설명용 장면입니다. 점은 상자 겉면에서 고정 시드로 뽑은 값이고 학습한 결과가 아닙니다. 가우시안은 겉면 위에 얇은 타원체를 놓은 것으로
 * 반투명 겹침 순서는 three 기본 렌더 순서에 맡겼기 때문에 실제 알파 합성(NeRF 글의 식)과 같지 않습니다.
 */
interface Box {
  c: [number, number, number];
  s: [number, number, number];
  color: string;
}
const BOXES: readonly Box[] = [
  { c: [0, 0.35, 0], s: [2.4, 0.14, 1.4], color: "#a16207" },
  { c: [-1.05, -0.35, -0.55], s: [0.14, 1.26, 0.14], color: "#a16207" },
  { c: [1.05, -0.35, -0.55], s: [0.14, 1.26, 0.14], color: "#a16207" },
  { c: [-1.05, -0.35, 0.55], s: [0.14, 1.26, 0.14], color: "#a16207" },
  { c: [1.05, -0.35, 0.55], s: [0.14, 1.26, 0.14], color: "#a16207" },
  { c: [0.4, 0.78, 0.1], s: [0.7, 0.7, 0.7], color: "#2563eb" },
];

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 상자 겉면 위의 점과 그 점의 법선 축(0=x, 1=y, 2=z)을 고정 시드로 뽑습니다. */
function surfacePoints(box: Box, count: number, seed: number) {
  const random = rng(seed);
  const out: { p: [number, number, number]; axis: number }[] = [];
  const areas = [box.s[1] * box.s[2], box.s[0] * box.s[2], box.s[0] * box.s[1]];
  const total = areas.reduce((a, b) => a + b, 0);
  for (let i = 0; i < count; i++) {
    let r = random() * total;
    let axis = 0;
    while (axis < 2 && r > areas[axis]) {
      r -= areas[axis];
      axis++;
    }
    const sign = random() < 0.5 ? -1 : 1;
    const p: [number, number, number] = [0, 0, 0];
    for (let k = 0; k < 3; k++) p[k] = box.c[k] + (k === axis ? sign * box.s[k] / 2 : (random() - 0.5) * box.s[k]);
    out.push({ p, axis });
  }
  return out;
}

interface FormScene extends ShellScene {
  kind: "points" | "mesh" | "gauss";
}

const SCENES: readonly FormScene[] = [
  { label: "점 구름", summary: "점 사이가 비어 있음", kind: "points", note: "겉면의 점만 남았습니다. 멀리서는 탁자로 보이지만 가까이 가면 점 사이가 비어 구멍이 납니다." },
  { label: "메시", summary: "면이 섬", kind: "mesh", note: "같은 방이 면으로 채워졌고 모서리가 선명합니다. 대신 면이 아닌 것은 이 표현에 들어갈 자리가 없습니다." },
  { label: "가우시안", summary: "가장자리가 번짐", kind: "gauss", note: "반투명 타원체들이 겉면을 덮습니다. 모서리가 번지고 안이 비어 있어도 가까이 가면 색으로 이어져 보입니다." },
];

function build(THREE: Three, root: Group, scene: FormScene) {
  if (scene.kind === "mesh") {
    BOXES.forEach((box) => {
      const geometry = new THREE.BoxGeometry(...box.s);
      const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: box.color, transparent: true, opacity: 0.55 }));
      mesh.position.set(...box.c);
      root.add(mesh);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), new THREE.LineBasicMaterial({ color: "#0f172a" }));
      edges.position.set(...box.c);
      root.add(edges);
    });
    return {};
  }
  if (scene.kind === "points") {
    const positions: number[] = [];
    const colors: number[] = [];
    BOXES.forEach((box, index) => {
      const color = new THREE.Color(box.color);
      surfacePoints(box, index === 0 ? 260 : 90, 11 + index).forEach(({ p }) => {
        positions.push(...p);
        colors.push(color.r, color.g, color.b);
      });
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    root.add(new THREE.Points(geometry, new THREE.PointsMaterial({ size: 0.06, vertexColors: true })));
    return {};
  }
  BOXES.forEach((box, index) => {
    surfacePoints(box, index === 0 ? 70 : 28, 31 + index).forEach(({ p, axis }) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(1, 12, 8),
        new THREE.MeshBasicMaterial({ color: box.color, transparent: true, opacity: 0.32, depthWrite: false }),
      );
      const size: [number, number, number] = [0.22, 0.22, 0.22];
      size[axis] = 0.04;
      mesh.scale.set(...size);
      mesh.position.set(...p);
      root.add(mesh);
    });
  });
  return {};
}

const LABELS: readonly Scene3DLabel[] = [
  { text: "탁자", at: [-1.5, 0.75, 0.9] },
  { text: "상자", at: [0.4, 1.6, 0.1], tone: "accent" },
];

function Fallback({ scene }: { scene: FormScene }) {
  const dots = Array.from({ length: 36 }, (_, i) => ({ x: 70 + (i % 12) * 17, y: 70 + Math.floor(i / 12) * 4 }));
  return (
    <svg viewBox="0 0 340 200" className="mx-auto h-full w-full max-w-[420px]" role="img" aria-label={`같은 방을 ${scene.label}로 저장한 모습을 앞에서 본 그림`}>
      {scene.kind === "points" && dots.map((d, i) => <circle key={i} cx={d.x + (i % 3) * 3} cy={d.y} r="2.5" fill="#a16207" />)}
      {scene.kind === "mesh" && <rect x="60" y="66" width="220" height="14" fill="#a16207" fillOpacity="0.55" stroke="#0f172a" />}
      {scene.kind === "gauss" && Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={72 + i * 19} cy="73" rx="16" ry="6" fill="#a16207" fillOpacity="0.32" />)}
      <rect x="130" y="30" width="60" height="36" fill={scene.kind === "points" ? "none" : "#2563eb"} fillOpacity="0.5" stroke="#2563eb" strokeDasharray={scene.kind === "points" ? "3 5" : undefined} />
      <rect x="70" y="80" width="12" height="80" fill="#a16207" fillOpacity={scene.kind === "points" ? 0.25 : 0.55} />
      <rect x="258" y="80" width="12" height="80" fill="#a16207" fillOpacity={scene.kind === "points" ? 0.25 : 0.55} />
      <text x="20" y="190" fontSize="14" fill="currentColor">{scene.label}: {scene.summary}</text>
    </svg>
  );
}

export default function RepresentationScene() {
  return (
    <SceneShell
      eyebrow="3D 그림"
      title="같은 방을 세 방식으로 바꿔 보기"
      description="가로로 끌어 돌려 보세요. 설명용 장면이며 사진에서 복원한 결과가 아닙니다."
      ariaLabel="탁자와 상자로 이루어진 작은 방을 점 구름, 메시, 가우시안으로 바꿔 보는 3차원 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <Scene3DCanvas
            sceneKey={active}
            ariaLabel={`3D 그림: ${scene.label}, ${scene.summary}`}
            labels={LABELS}
            build={(three, root) => build(three, root, scene)}
            fallback={<Fallback scene={scene} />}
            azimuth={-0.6}
            elevation={0.3}
            distance={8.5}
            className="h-[260px] sm:h-[340px]"
          />
        );
      }}
    />
  );
}
