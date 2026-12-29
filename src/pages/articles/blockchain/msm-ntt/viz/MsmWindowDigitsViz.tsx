import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #workload-contract — b=8, w=2이면 scalar마다 J=⌈8/2⌉=4 digits.
 * 예시 scalar 179(가정) = 10110011₂ → window j=3..0 digit 2,3,0,3.
 * 3·1 + 0·4 + 3·16 + 2·64 = 179. window 0에서 digit 1~3만 bucket을 쓴다.
 */
const BITS = [1, 0, 1, 1, 0, 0, 1, 1] as const;
/** 왼쪽(큰 자리)부터 window j=3,2,1,0 */
const WINDOWS = [
  { j: 3, digit: 2, place: 64 },
  { j: 2, digit: 3, place: 16 },
  { j: 1, digit: 0, place: 4 },
  { j: 0, digit: 3, place: 1 },
] as const;
const RECON = WINDOWS.reduce<number>((sum, w) => sum + w.digit * w.place, 0);

/** window 0에서 읽은 digit. P0이 위의 179이고 나머지는 가정. */
const POINTS = [
  { name: "P0", digit: 3 },
  { name: "P1", digit: 1 },
  { name: "P2", digit: 0 },
  { name: "P3", digit: 3 },
] as const;
const BUCKETS = [1, 2, 3] as const;

const SCENES = [
  {
    label: "스칼라 하나를 8비트로 쓴다",
    summary: "s₀ = 179 = 10110011₂",
    note: "8비트면 0과 1을 쓰는 칸이 여덟 개다. 179는 그림에 맞춰 고른 예다. 실제로 쓰는 스칼라는 훨씬 길다.",
  },
  {
    label: "두 비트씩 나눈다",
    summary: "J = ⌈8/2⌉ = 4개",
    note: "두 칸씩 묶으면 윈도 네 개가 생긴다. 한 자리의 값은 0부터 3까지다. 179를 나누면 왼쪽부터 2, 3, 0, 3이다.",
  },
  {
    label: "자리값을 곱해 되돌리기",
    summary: `3·1 + 0·4 + 3·16 + 2·64 = ${RECON}`,
    note: "j번째 윈도의 가중치는 2의 jw제곱이다. 두 비트씩 자르면 오른쪽부터 1, 4, 16, 64다. 각 자릿값에 가중치를 곱해 더하면 179가 된다.",
  },
  {
    label: "같은 자릿값끼리 모은다",
    summary: "첫 자리 · B3 = P0 + P3",
    note: "같은 자리에서 읽은 값이 같은 점은 한 통에 넣는다. 0은 더할 필요가 없으므로 통은 1번부터 3번까지 세 개면 된다. P1, P2, P3에 곱할 수의 자릿값은 예시다.",
  },
] as const;

function BitRow({ grouped, focusJ }: { grouped: boolean; focusJ?: number }) {
  return (
    <div className={`grid grid-cols-4 ${grouped ? "gap-3" : "gap-1"}`}>
      {WINDOWS.map((w, wi) => (
        <div
          key={w.j}
          className={`grid grid-cols-2 gap-1 rounded-lg p-1 ${grouped ? "border border-[#2563eb]/60" : "border border-transparent"} ${focusJ !== undefined && focusJ !== w.j ? "opacity-30" : ""}`}
        >
          {[0, 1].map((k) => (
            <span
              key={k}
              className="grid h-9 place-items-center rounded-md border border-border bg-background font-mono text-sm font-bold"
            >
              {BITS[wi * 2 + k]}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function DigitRow({ withPlace }: { withPlace: boolean }) {
  return (
    <div className="grid grid-cols-4 gap-3 text-center">
      {WINDOWS.map((w) => (
        <div key={w.j} className="min-w-0">
          <p className="text-xs text-muted-foreground">윈도 {w.j}</p>
          <p className="font-mono text-base font-bold text-[#2563eb]">
            d = {w.digit}
          </p>
          {withPlace ? (
            <p className="mt-1 break-words font-mono text-xs">
              {w.digit}×{w.place} = <strong>{w.digit * w.place}</strong>
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function BucketPanel() {
  return (
    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div className="space-y-1">
        <p className="text-xs text-muted-foreground">
          첫 자리에서 읽은 값(P0에 곱할 수는 179)
        </p>
        <div className="grid grid-cols-2 gap-1">
          {POINTS.map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-1 font-mono text-xs"
            >
              <span>{p.name}</span>
              <span
                className={
                  p.digit === 0
                    ? "text-muted-foreground"
                    : "font-bold text-[#2563eb]"
                }
              >
                d = {p.digit}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-muted-foreground">통 번호 1~3</p>
        {BUCKETS.map((b) => {
          const members = POINTS.filter((p) => p.digit === b).map(
            (p) => p.name,
          );
          return (
            <div
              key={b}
              className="flex items-center justify-between gap-2 rounded-md border border-[#2563eb]/50 px-3 py-1 font-mono text-xs"
            >
              <span className="font-bold">B{b}</span>
              <span className="min-w-0 break-words text-right">
                {members.length > 0 ? members.join(" + ") : "비어 있음"}
              </span>
            </div>
          );
        })}
        <p className="pt-1 text-xs text-muted-foreground">
          P2는 값이 0이라 넣지 않는다.
        </p>
      </div>
    </div>
  );
}

export default function MsmWindowDigitsViz() {
  return (
    <SceneShell
      eyebrow="윈도 분할"
      title="스칼라 179를 두 비트씩 네 조각으로 나눈다"
      description="8비트를 2비트씩 자르는 예다. 한 칸은 한 비트, 파란 테두리 하나는 윈도 하나다."
      ariaLabel="8비트로 쓴 179를 두 비트씩 네 조각으로 나누고 같은 자릿값을 가진 점을 모으는 순서"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={SCENES.map((scene, index) => (
            <div key={scene.label} className="space-y-4">
              <BitRow
                grouped={index >= 1}
                focusJ={index === 3 ? 0 : undefined}
              />
              {index >= 1 && index <= 2 ? (
                <DigitRow withPlace={index === 2} />
              ) : null}
              {index === 3 ? <BucketPanel /> : null}
            </div>
          ))}
        />
      )}
    />
  );
}
