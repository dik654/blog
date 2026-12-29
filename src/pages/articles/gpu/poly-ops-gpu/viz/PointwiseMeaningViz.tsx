import SceneShell from "./SceneShell";

/**
 * 본문 대응: #form-domain — 같은 칸별 곱셈이 coefficient form과 evaluation form에서 다른 뜻을 갖는다.
 * f=1+2X(본문), h=3+X(가정). 정수로 단순화했고 평가점 0·1·2도 가정이다(실제 kernel은 ω-domain 점).
 * f·h = 3+7X+2X² → 0·1·2에서 3·12·25.
 * 계수끼리 곱: (1,2,0)×(3,1,0) = (3,2,0) = 3+2X ≠ f·h.
 * 같은 점 평가끼리 곱: (1,3,5)×(3,4,5) = (3,12,25) = f·h의 값.
 * 다른 점(h는 1·2·3): (1,3,5)×(4,5,6) = (4,15,30) ≠ (3,12,25).
 */
interface Row {
  name: string;
  tags: readonly string[];
  values: readonly number[];
}

interface Scene {
  label: string;
  summary: string;
  note: string;
  f: Row;
  h: Row;
  target: Row;
  ok: boolean;
}

const COEFF_TAGS = ["X⁰", "X¹", "X²"] as const;
const POINTS_A = ["x=0", "x=1", "x=2"] as const;
const POINTS_B = ["x=1", "x=2", "x=3"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "계수끼리 곱하면",
    summary: "(3, 2, 0) = 3+2X ≠ f·h",
    note: "두 배열에서 같은 칸의 계수끼리 곱하면 (3, 2, 0)이 나온다. 다항식으로는 3+2X다. 실제 곱인 3+7X+2X²의 계수 (3, 7, 2)를 얻으려면 차수의 합이 같은 항의 곱을 모두 더해야 한다.",
    f: { name: "f 계수", tags: COEFF_TAGS, values: [1, 2, 0] },
    h: { name: "h 계수", tags: COEFF_TAGS, values: [3, 1, 0] },
    target: { name: "f·h 계수", tags: COEFF_TAGS, values: [3, 7, 2] },
    ok: false,
  },
  {
    label: "같은 지점의 값끼리 곱하면",
    summary: "(3, 12, 25) = f·h의 값",
    note: "두 식에 각각 0, 1, 2를 넣고 같은 지점의 값끼리 곱하면 (3, 12, 25)다. 곱한 식에 세 수를 직접 넣어도 똑같다. 곱이 2차라 세 지점의 값에서 계수 (3, 7, 2)를 구할 수 있다.",
    f: { name: "f 값", tags: POINTS_A, values: [1, 3, 5] },
    h: { name: "h 값", tags: POINTS_A, values: [3, 4, 5] },
    target: { name: "f·h 값", tags: POINTS_A, values: [3, 12, 25] },
    ok: true,
  },
  {
    label: "다른 지점의 값끼리 곱하면",
    summary: "(4, 15, 30) ≠ (3, 12, 25)",
    note: "h에는 1, 2, 3을 넣었다고 하자. 길이와 자료형이 같아도 첫 칸을 곱한 값은 f(0)×h(1)=4다. 원하는 f(0)×h(0)=3과 다르다. 지점 집합이나 코셋이 다르면 그대로 곱할 수 없다.",
    f: { name: "f 값", tags: POINTS_A, values: [1, 3, 5] },
    h: { name: "h 값", tags: POINTS_B, values: [4, 5, 6] },
    target: { name: "f·h 값", tags: POINTS_A, values: [3, 12, 25] },
    ok: false,
  },
];

function Cells({ row, mismatchTags, emphasis }: { row: Row; mismatchTags?: boolean; emphasis?: "ok" | "bad" }) {
  const border = emphasis === "ok" ? "border-emerald-600" : emphasis === "bad" ? "border-red-600" : "border-border";
  return (
    <div className="grid grid-cols-[4.5rem_repeat(3,minmax(0,1fr))] items-center gap-2">
      <span className="text-xs font-semibold text-muted-foreground">{row.name}</span>
      {row.values.map((value, index) => (
        <span key={index} className={`rounded-md border bg-background px-1 py-1.5 text-center ${border}`}>
          <span className="block font-mono text-sm font-bold">{value}</span>
          <span className={`block text-xs ${mismatchTags ? "font-semibold text-red-700 dark:text-red-400" : "text-muted-foreground"}`}>{row.tags[index]}</span>
        </span>
      ))}
    </div>
  );
}

export default function PointwiseMeaningViz() {
  return (
    <SceneShell
      eyebrow="같은 곱셈, 다른 뜻"
      title="한 칸에 무엇이 들었는지에 따라 곱의 뜻이 달라진다"
      description="f=1+2X에 h=3+X를 곱한다. h와 정수 계산, 세 지점 0, 1, 2는 설명을 위한 가정이다. 실제 커널은 유한체에서 단위근의 거듭제곱을 쓴다. 칸 아래에 각 값의 뜻을 적었다."
      ariaLabel="계수 표현과 평가 표현에서 칸별 곱셈 결과 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const product: Row = {
          name: "칸별 곱",
          tags: scene.f.tags.map((tag, index) => (tag === scene.h.tags[index] ? tag : "점 다름")),
          values: scene.f.values.map((value, index) => value * scene.h.values[index]),
        };
        return (
          <div className="min-w-0 space-y-2">
            <Cells row={scene.f} />
            <Cells row={scene.h} mismatchTags={active === 2} />
            <div className="border-t border-border pt-2">
              <Cells row={product} emphasis={scene.ok ? "ok" : "bad"} />
            </div>
            <Cells row={scene.target} />
            <p className={`pt-1 text-center text-sm font-bold ${scene.ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}>
              {scene.ok ? "칸별 곱 = 실제 곱 f·h" : "칸별 곱 ≠ 실제 곱 f·h"}
            </p>
          </div>
        );
      }}
    />
  );
}
