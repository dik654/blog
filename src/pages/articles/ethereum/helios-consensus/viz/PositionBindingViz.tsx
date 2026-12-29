import type { ReactNode } from "react";
import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #overview "참여 비트는 사람 수가 아니라 512칸인 sync committee 목록의 position을 센다".
 * 512칸 중 8칸만 떼어 낸 가정 예시이다. v3은 position 0·2, v9는 position 1·5에 들어 있다.
 * set bit = position 0,1,3,4,5,7 → p = 6, 참여 validator는 v3·v9·v5·v1·v2 다섯 명.
 */
const VALIDATORS: readonly string[] = ["v3", "v9", "v3", "v5", "v1", "v9", "v6", "v2"];
const BITS: readonly number[] = [1, 1, 0, 1, 1, 1, 0, 1];
/** 중복을 지운 목록(첫 등장만 남김): v3, v9, v5, v1, v6, v2 */
const DEDUPED: readonly string[] = ["v3", "v9", "v5", "v1", "v6", "v2"];
const DUPLICATED = new Set(["v3", "v9"]);

const SCENES = [
  {
    label: "위원회 속 자리",
    summary: "8칸에 검증인 6명",
    note: "512칸 중 8칸을 확대해 보자. 동기화 위원회에는 같은 검증인이 여러 번 뽑힐 수 있다. v3은 0·2번에, v9는 1·5번에 들어 있다.",
  },
  {
    label: "비트로 칸을 센다",
    summary: "p = 6 (검증인은 5명)",
    note: "명단의 칸마다 참여 비트 하나가 있다. 0·1·3·4·5·7번 칸의 값이 1이므로 p는 6이다. v9는 1번과 5번에서 각각 한 번씩 센다.",
  },
  {
    label: "공개 키도 같은 칸에서 고른다",
    summary: "PK_A = 6개 항의 합",
    note: "비트가 1인 칸마다 같은 자리에 있는 공개 키를 더한다. v9의 키도 두 번 들어간다. i번째 비트와 i번째 키가 한 쌍이다.",
  },
  {
    label: "중복을 지우면 칸이 밀린다",
    summary: "비트 8개와 키 6개",
    note: "중복을 지우면 목록이 6칸으로 줄어 2번부터 키가 밀린다. 값이 1인 3번 비트는 v5 대신 v1과 짝을 이루고 6·7번에는 키가 없다. 그래서 중복을 유지한다.",
  },
] as const;

function Cell({ top, bottom, tone }: { top: string; bottom: string; tone: "on" | "off" | "warn" | "plain" | "empty" }) {
  const cls =
    tone === "on"
      ? "border-primary bg-primary/[0.08]"
      : tone === "warn"
        ? "border-red-600 bg-red-600/[0.06]"
        : tone === "empty"
          ? "border-dashed border-border/60"
          : tone === "off"
            ? "border-border bg-muted/30 text-muted-foreground"
            : "border-border bg-background";
  return (
    <div className={`min-w-0 rounded-md border px-0.5 py-1.5 text-center ${cls}`}>
      <span className="block whitespace-nowrap font-mono text-xs font-bold leading-4 tracking-tighter sm:text-xs sm:tracking-normal">{top}</span>
      <span className="block font-mono text-xs leading-4 text-muted-foreground">{bottom}</span>
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-1.5 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
      <span className="break-keep [overflow-wrap:anywhere] text-[11px] font-semibold leading-4 text-muted-foreground sm:text-xs">{label}</span>
      <div className="grid grid-cols-8 gap-1">{children}</div>
    </div>
  );
}

export default function PositionBindingViz() {
  return (
    <HeliosSceneShell
      eyebrow="명단의 칸과 검증인"
      title="참여 비트는 위원회에서 참여한 칸을 센다"
      description="512칸 중 8칸을 가정했다. v3과 v9처럼 같은 검증인이 두 칸에 들어갈 수 있다. 칸마다 참여 비트와 공개 키가 한 쌍이다. PK9는 v9의 공개 키, PK_A는 집계 공개 키다."
      note="검증인 이름과 위치, 비트 값은 예시다. 512칸 중 342칸 이상이 참여하면 2/3 기준에 이른다."
      ariaLabel="8칸에서 참여 비트와 공개 키를 짝짓는 네 장면"
      scenes={SCENES}
      render={(active) => (
        <div className="space-y-2">
          <Row label="position">
            {VALIDATORS.map((v, i) => (
              <Cell key={i} top={String(i)} bottom={v} tone={active === 0 && DUPLICATED.has(v) ? "warn" : "plain"} />
            ))}
          </Row>
          <Row label="참여 비트">
            {BITS.map((b, i) => (
              <Cell
                key={i}
                top={active >= 1 ? String(b) : "·"}
                bottom={active >= 1 ? (b ? "셈" : "") : ""}
                tone={active >= 1 ? (b ? "on" : "off") : "empty"}
              />
            ))}
          </Row>
          <Row label={active === 3 ? "중복 제거 후" : "공개 키"}>
            {VALIDATORS.map((v, i) => {
              if (active < 2) return <Cell key={i} top="·" bottom="" tone="empty" />;
              if (active === 2) {
                return <Cell key={i} top={`PK${v.slice(1)}`} bottom={BITS[i] ? "더함" : "뺌"} tone={BITS[i] ? "on" : "off"} />;
              }
              const key = i < DEDUPED.length ? DEDUPED[i] : undefined;
              if (key === undefined) return <Cell key={i} top="—" bottom="없음" tone="warn" />;
              const wrong = key !== v;
              return <Cell key={i} top={`PK${key.slice(1)}`} bottom={wrong ? "밀림" : "같음"} tone={wrong ? "warn" : "plain"} />;
            })}
          </Row>
          <div className="mt-3 grid min-h-[3.25rem] grid-cols-1 gap-1 border-t border-border pt-2 font-mono text-xs leading-5 sm:text-sm">
            <span>p = {active >= 1 ? "1+1+1+1+1+1 = 6칸" : "?"}</span>
            <span className="text-muted-foreground">
              {active === 2
                ? "PK_A = PK3 + PK9 + PK5 + PK1 + PK9 + PK2"
                : active === 3
                  ? "비트 8개와 키 6개 → 2번 칸부터 짝이 어긋남"
                  : active === 1
                    ? "참여 검증인 v3·v9·v5·v1·v2 = 5명"
                    : "v3: 0·2번 칸, v9: 1·5번 칸"}
            </span>
          </div>
        </div>
      )}
    />
  );
}
