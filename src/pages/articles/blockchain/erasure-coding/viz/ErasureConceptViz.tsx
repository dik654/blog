import VizFrame from "@/components/viz/VizFrame";

type Mode = "overview" | "reed-solomon" | "two-dimensional" | "comparison";

const FLOW = [
  ["원본", "원본 조각 k개와 각 위치를 기록한다.", "원본 해시값"],
  [
    "부호화",
    "유한체와 생성 규칙에 따라 조각 n개를 만든다.",
    "부호 설정",
  ],
  ["소실", "위치를 아는 빈칸이 최대 n-k개 생긴다.", "누락 번호"],
  ["복원", "독립적인 조각을 충분히 모아 원본을 복원한다.", "복원 기록"],
] as const;

const RS_POINTS = [
  [0, 2, "소실"],
  [1, 5, "남음"],
  [2, 1, "소실"],
  [3, 4, "남음"],
] as const;

const SCHEMES = [
  ["리드·솔로몬(RS)", "정확히 k개", "밀집 행렬을 쓰는 유한체 연산", "크기가 고정된 묶음·MDS"],
  ["RaptorQ", "충분히 많은 조각", "희소 행렬과 XOR 중심", "수신량이 달라지는 전송"],
  [
    "LDPC",
    "설정에 따라 k개에 근접",
    "희소 그래프에서 반복 연산",
    "큰 묶음과 정해진 전송 환경",
  ],
] as const;

function Ledger({
  rows,
}: {
  rows: readonly (readonly [string, string, string])[];
}) {
  return (
    <ol className="grid min-w-0 gap-4 lg:grid-cols-4">
      {rows.map(([label, detail, receipt], index) => (
        <li key={label} className="min-w-0 border-t border-border pt-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="min-w-0 break-words text-sm font-bold leading-5 text-foreground">
              {label}
            </p>
          </div>
          <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
            {detail}
          </p>
          <p className="mt-3 break-words border-l border-primary/50 pl-3 text-xs leading-5 text-foreground/75">
            receipt · {receipt}
          </p>
        </li>
      ))}
    </ol>
  );
}

function OverviewCanvas() {
  return <Ledger rows={FLOW} />;
}

function ReedSolomonCanvas() {
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="min-w-0 border-t border-border pt-4">
        <p className="font-mono text-xs font-bold text-primary">
          GF(7) · p(x)=2+3x
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          서로 다른 x에서 얻은 두 점이면 1차 다항식을 복원할 수 있다.
          덧셈과 곱셈, 나눗셈은 모두 7로 나눈 나머지를 쓰는 유한체에서 계산한다.
        </p>
      </div>
      <ol className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4">
        {RS_POINTS.map(([x, y, role]) => (
          <li key={x} className="min-w-0 border-t border-border pt-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
              {role}
            </p>
            <p className="mt-2 font-mono text-lg font-semibold text-foreground">
              ({x}, {y})
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              위치 {x}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TwoDimensionalCanvas() {
  const cells = Array.from({ length: 64 }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;
    const original = row < 4 && col < 4;
    const rowParity = row < 4 && col >= 4;
    const sample = [5, 18, 35, 60].includes(index);
    return { index, original, rowParity, sample };
  });
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-center">
      <div
        role="img"
        className="mx-auto grid aspect-square w-full max-w-[18rem] grid-cols-8 gap-1 max-sm:max-w-[min(18rem,32svh)]"
        aria-label="4×4 원본을 8×8로 늘린 격자"
      >
        {cells.map(({ index, original, rowParity, sample }) => (
          <span
            key={index}
            className={`aspect-square border ${sample ? "border-primary bg-primary/15" : "border-border"} ${original ? "bg-foreground/10" : rowParity ? "bg-muted" : "bg-muted/45"}`}
            title={
              sample ? "표본으로 고른 칸" : original ? "원본 칸" : "복구 칸"
            }
          />
        ))}
      </div>
      <div className="min-w-0 space-y-3 text-sm leading-6 text-muted-foreground">
        <p>
          <strong className="text-foreground">4×4 원본</strong>을 행 방향으로
          4×8까지, 다시 열 방향으로 8×8까지 늘린다.
        </p>
        <p>
          <strong className="text-foreground">회색 농도</strong>로 원본, 행을 늘린 부분,
          복구 칸까지 포함해 열을 늘린 부분을 구분한다.
        </p>
        <p>
          <strong className="text-foreground">테두리가 진한 칸</strong>은 경량
          클라이언트가 고른 표본 예시다. 받은 값이 커밋먼트와 일치하고 표본을 고를 때의
          가정도 맞아야 응답 기록을 가용성의 근거로 쓸 수 있다.
        </p>
      </div>
    </div>
  );
}

function ComparisonCanvas() {
  return (
    <div className="grid min-w-0 gap-4 lg:grid-cols-3">
      {SCHEMES.map(([name, recovery, work, fit], index) => (
        <article key={name} className="min-w-0 border-t border-border pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[10px] font-bold text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="break-words text-sm font-bold text-foreground">
              {name}
            </h3>
          </div>
          <dl className="mt-3 grid gap-2 text-xs leading-5">
            <div>
              <dt className="font-semibold text-foreground">복원</dt>
              <dd className="text-muted-foreground">{recovery}</dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">계산</dt>
              <dd className="text-muted-foreground">{work}</dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">적합</dt>
              <dd className="text-muted-foreground">{fit}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}

const META = {
  overview: {
    eyebrow: "복원을 위한 추가 조각",
    title:
      "독립적인 조각이 몇 개 남으면 복원할 수 있을까",
    description:
      "같은 (n,k) 설정에서 원본과 복구 조각, 빈칸의 위치, 복호 결과를 확인한다.",
    note: "아무 k개로 복원하려면 MDS 부호를 쓰고 각 조각을 정확히 구분해야 한다. 위치를 모르는 오류와 위치를 아는 소실은 다르게 센다.",
    canvas: <OverviewCanvas />,
  },
  "reed-solomon": {
    eyebrow: "유한체에서 계산한 조각의 값",
    title:
      "리드·솔로몬 부호는 k개의 값으로 만든 다항식을 n곳에서 계산한다",
    description:
      "차수가 k-1 이하인 다항식의 값을 구하고 그 값에서 원본을 복원한다. GF(7) 예시로 보간과 나눗셈을 살펴본다.",
    note: "실제 구현에서는 원본을 그대로 포함하는 생성 행렬과 유한체, 값을 담는 방식이 설정에 따라 다르다. 이더리움 PeerDAS에 GF(2^8) 패킷 부호의 규칙을 그대로 적용할 수 없다.",
    canvas: <ReedSolomonCanvas />,
  },
  "two-dimensional": {
    eyebrow: "두 방향으로 늘린 격자와 표본",
    title:
      "복원할 때는 행과 열을 쓰고, 표본을 검사할 때는 일부 칸만 요청한다",
    description:
      "4×4 원본에서 8×8 격자를 만든 뒤 표본으로 고른 칸을 표시했다.",
    note: "셀레스티아는 두 방향으로, 이더리움 PeerDAS는 행을 따라 한 방향으로 늘린다. 구체적인 설정은 각 프로토콜에서 확인한다.",
    canvas: <TwoDimensionalCanvas />,
  },
  comparison: {
    eyebrow: "복원 조건과 전송 환경, 복호기",
    title:
      "RS와 RaptorQ, LDPC는 복원에 필요한 조각 수가 다르다",
    description:
      "정해진 개수로 복원하는 MDS 부호, 필요할 때 조각을 더 보내는 방식, 희소 그래프에서 계산을 반복하는 방식을 비교한다.",
    note: "계산량만으로 구현을 고르기는 어렵다. 같은 시험 자료에서 조각과 블록 크기, 소실 패턴, SIMD 사용 여부, 메모리와 손상 조건을 맞춰 측정한다.",
    canvas: <ComparisonCanvas />,
  },
} as const;

export default function ErasureConceptViz({ mode }: { mode: Mode }) {
  const meta = META[mode];
  return (
    <VizFrame
      eyebrow={meta.eyebrow}
      title={meta.title}
      description={meta.description}
      note={meta.note}
    >
      {meta.canvas}
    </VizFrame>
  );
}
