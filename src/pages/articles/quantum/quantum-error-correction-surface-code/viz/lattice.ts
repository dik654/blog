/**
 * 본문 대응: lattice(체스판 위의 데이터 큐비트와 검사 큐비트).
 * 회전 표면 부호의 배치 계산. 데이터는 d×d, 검사는 d²−1개(칸 안쪽 (d−1)², 가장자리 2(d−1)).
 * 칸 (r,c)는 데이터 (r,c),(r,c+1),(r+1,c),(r+1,c+1)을 둘러싸고, (r+c)가 짝수면 X형, 홀수면 Z형이다.
 * 가장자리에는 위·아래에 X형, 왼쪽·오른쪽에 Z형 반쪽 칸만 둔다(서로 교환되도록 고른 배치).
 */
export type CheckKind = "X" | "Z";

export interface Check {
  r: number;
  c: number;
  kind: CheckKind;
  /** 이 검사가 둘러싼 데이터 큐비트 좌표(칸 안쪽 4개, 가장자리 2개) */
  data: readonly (readonly [number, number])[];
  edge: "top" | "bottom" | "left" | "right" | null;
}

export function buildChecks(d: number): Check[] {
  const out: Check[] = [];
  const kindOf = (r: number, c: number): CheckKind => ((r + c) % 2 === 0 ? "X" : "Z");
  for (let r = 0; r < d - 1; r += 1) {
    for (let c = 0; c < d - 1; c += 1) {
      out.push({ r, c, kind: kindOf(r, c), edge: null, data: [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]] });
    }
  }
  for (let c = 0; c < d - 1; c += 1) {
    if (kindOf(-1, c) === "X") out.push({ r: -1, c, kind: "X", edge: "top", data: [[0, c], [0, c + 1]] });
    if (kindOf(d - 1, c) === "X") out.push({ r: d - 1, c, kind: "X", edge: "bottom", data: [[d - 1, c], [d - 1, c + 1]] });
  }
  for (let r = 0; r < d - 1; r += 1) {
    if (kindOf(r, -1) === "Z") out.push({ r, c: -1, kind: "Z", edge: "left", data: [[r, 0], [r + 1, 0]] });
    if (kindOf(r, d - 1) === "Z") out.push({ r, c: d - 1, kind: "Z", edge: "right", data: [[r, d - 1], [r + 1, d - 1]] });
  }
  return out;
}

/** 오류 맵: 키 "r,c", 값은 그 큐비트에 난 오류 종류 집합(X와 Z 둘 다 가능). */
export type ErrorMap = Record<string, { x: boolean; z: boolean }>;

/** X 오류는 Z형 검사를, Z 오류는 X형 검사를 켠다. 둘러싼 데이터 중 해당 오류의 개수가 홀수면 켜진다. */
export function litChecks(checks: readonly Check[], errors: ErrorMap): Check[] {
  return checks.filter((check) => {
    const hits = check.data.filter(([r, c]) => {
      const e = errors[`${r},${c}`];
      if (!e) return false;
      return check.kind === "Z" ? e.x : e.z;
    }).length;
    return hits % 2 === 1;
  });
}
