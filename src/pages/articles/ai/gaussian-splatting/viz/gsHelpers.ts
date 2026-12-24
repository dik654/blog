import type { Group } from "three";
import type { Three, Vec3 } from "@/components/viz/Scene3DCanvas";

/**
 * 반투명 타원체 조각의 공용 부품입니다. 학습된 장면이 아니라 값을 손으로 정한 설명용 조각입니다.
 * 1 단위 = 0.4m(K=2.5)로 그립니다. 타원체의 반지름이 1 퍼짐(σ)입니다.
 */
export const K = 2.5;
export const COLORS = { red: "#dc2626", green: "#16a34a", blue: "#2563eb", amber: "#d97706", gray: "#64748b" } as const;

export interface Piece {
  at: Vec3;
  /** 세 축의 퍼짐(미터) */
  s: Vec3;
  /** z축 둘레 회전(라디안). 화면 앞쪽에서 본 타원이 기운다. */
  rotZ?: number;
  color: string;
  opacity?: number;
  /** 지정하면 renderOrder로 쓴다(정렬을 끄는 장면). 없으면 three가 중심 거리순으로 그린다. */
  order?: number;
}

/** 결정적 난수(mulberry32). 새로 고쳐도 같은 장면이 나옵니다. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function addPiece(THREE: Three, root: Group, piece: Piece) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 20, 14),
    new THREE.MeshBasicMaterial({
      color: piece.color,
      transparent: true,
      opacity: piece.opacity ?? 0.4,
      depthWrite: false,
    }),
  );
  mesh.scale.set(piece.s[0] * K, piece.s[1] * K, piece.s[2] * K);
  mesh.position.set(piece.at[0] * K, piece.at[1] * K, piece.at[2] * K);
  mesh.rotation.z = piece.rotZ ?? 0;
  if (piece.order !== undefined) mesh.renderOrder = piece.order;
  root.add(mesh);
}

export function addPolyline(THREE: Three, root: Group, points: readonly Vec3[], color: string, opacity = 1) {
  root.add(
    new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(...p))),
      new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }),
    ),
  );
}
