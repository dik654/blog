/**
 * 블로흐 구 계산. 상태는 단위 벡터 (x, y, z)이고 북극 z=1이 |0⟩, 남극이 |1⟩, 앞(+x)이 (|0⟩+|1⟩)÷√2, 뒤(−x)가 (|0⟩−|1⟩)÷√2,
 * 옆(+y)이 (|0⟩+i|1⟩)÷√2입니다. 게이트는 구 위의 회전이고 Rodrigues 공식으로 돌립니다.
 */
export type BlochVec = readonly [number, number, number];
export type GateKey = "X" | "Z" | "H" | "S" | "T";

export interface BlochGate {
  key: GateKey;
  /** 버튼과 설명에 쓰는 글 */
  label: string;
  axis: BlochVec;
  /** 라디안 */
  angle: number;
  /** 한 줄 설명 */
  note: string;
}

const SQRT_HALF = Math.SQRT1_2;

export const BLOCH_GATES: Record<GateKey, BlochGate> = {
  X: { key: "X", label: "X", axis: [1, 0, 0], angle: Math.PI, note: "앞뒤 축을 중심으로 반 바퀴: 북극과 남극이 맞바뀝니다." },
  Z: { key: "Z", label: "Z", axis: [0, 0, 1], angle: Math.PI, note: "북남 축을 중심으로 반 바퀴: 적도 위의 앞뒤 점이 맞바뀝니다." },
  H: { key: "H", label: "H", axis: [SQRT_HALF, 0, SQRT_HALF], angle: Math.PI, note: "앞뒤 축과 북남 축의 한가운데 비스듬한 축을 중심으로 반 바퀴: 북극이 앞으로, 앞이 북극으로 갑니다." },
  S: { key: "S", label: "S", axis: [0, 0, 1], angle: Math.PI / 2, note: "북남 축을 중심으로 90도: 적도 위에서 앞이 옆으로 돕니다." },
  T: { key: "T", label: "T", axis: [0, 0, 1], angle: Math.PI / 4, note: "북남 축을 중심으로 45도: 적도 위에서 8분의 1바퀴만 돕니다." },
};

export interface BlochPreset {
  key: string;
  label: string;
  vec: BlochVec;
}

export const BLOCH_PRESETS: Record<string, BlochPreset> = {
  zero: { key: "zero", label: "북극 |0⟩", vec: [0, 0, 1] },
  one: { key: "one", label: "남극 |1⟩", vec: [0, 0, -1] },
  plus: { key: "plus", label: "적도 앞", vec: [1, 0, 0] },
  minus: { key: "minus", label: "적도 뒤", vec: [-1, 0, 0] },
  side: { key: "side", label: "적도 옆", vec: [0, 1, 0] },
  tilt: { key: "tilt", label: "θ=60도", vec: [Math.sin(Math.PI / 3), 0, Math.cos(Math.PI / 3)] },
};

/** v를 단위 축 axis 둘레로 angle만큼 돌립니다(Rodrigues). */
export function rotate(v: BlochVec, axis: BlochVec, angle: number): BlochVec {
  const [kx, ky, kz] = axis;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dot = kx * v[0] + ky * v[1] + kz * v[2];
  const cross: BlochVec = [ky * v[2] - kz * v[1], kz * v[0] - kx * v[2], kx * v[1] - ky * v[0]];
  return [
    v[0] * cos + cross[0] * sin + kx * dot * (1 - cos),
    v[1] * cos + cross[1] * sin + ky * dot * (1 - cos),
    v[2] * cos + cross[2] * sin + kz * dot * (1 - cos),
  ];
}

export function applyGate(v: BlochVec, gate: BlochGate): BlochVec {
  return clean(rotate(v, gate.axis, gate.angle));
}

function clean(v: BlochVec): BlochVec {
  return [0, 1, 2].map((i) => (Math.abs(v[i]) < 1e-9 ? 0 : v[i])) as unknown as BlochVec;
}

/** 방향 axis(단위 벡터)로 잴 때 +쪽 결과가 나올 확률 (1 + v·axis) ÷ 2 */
export function probabilityAlong(v: BlochVec, axis: "x" | "y" | "z"): number {
  const component = axis === "x" ? v[0] : axis === "y" ? v[1] : v[2];
  return (1 + component) / 2;
}
