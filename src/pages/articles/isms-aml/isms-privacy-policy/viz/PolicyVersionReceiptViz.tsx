import SceneShell from "./SceneShell";

/**
 * 본문 대응: #notice-consent-boundary 셋째 문단 — 방침 변경은 diff·effective date·영향받는 flow를 공개하고
 * 필요한 경우 새 동의·통지를 한다. 단순 typo와 새로운 광고 목적은 같은 변경이 아니며,
 * 과거 receipt를 새 purpose에 소급하지 않는다. 버전 번호와 목적 구성은 설명용 가정이다.
 */
type Purpose = "analytics" | "ads";

const SCENES = [
  {
    label: "1판 · 이용 분석",
    summary: "분석 동의 기록",
    version: 0,
    ads: "none",
    note: "이 이용자는 첫 화면에서 이용 분석을 허용했다. 어떤 목적에 동의했는지 당시의 화면과 시각을 함께 기록한다.",
  },
  {
    label: "2판 · 오자 수정",
    summary: "이용 목적은 같다",
    version: 1,
    ads: "none",
    note: "두 번째 판에서는 오자만 고쳤다. 달라진 문구와 시행일을 알린다. 이용 목적과 실제 처리 방식은 그대로다.",
  },
  {
    label: "3판 · 광고 추가",
    summary: "광고 선택은 비어 있다",
    version: 2,
    ads: "blocked",
    note: "세 번째 판에 처음으로 광고가 등장한다. 이전 분석 동의의 범위에 광고는 들어 있지 않다. 이 쇼핑몰은 새로 허용한 경우에만 광고 처리를 시작한다.",
  },
  {
    label: "3판 · 허용한 경우",
    summary: "광고 동의 기록",
    version: 2,
    ads: "granted",
    note: "여기서는 광고를 새로 허용한 경우를 보자. 선택 기록에 세 번째 판의 광고 항목이 생긴다. 이후 철회하면 이 목적의 처리가 멈춰야 한다.",
  },
] as const satisfies readonly {
  label: string;
  summary: string;
  version: number;
  ads: "none" | "blocked" | "granted";
  note: string;
}[];

const VERSIONS = [
  { tag: "1판", title: "분석 선택", purposes: ["analytics"] },
  { tag: "2판", title: "오자 수정", purposes: ["analytics"] },
  { tag: "3판", title: "광고 추가", purposes: ["analytics", "ads"] },
] as const satisfies readonly { tag: string; title: string; purposes: readonly Purpose[] }[];

const PURPOSE_LABEL: Record<Purpose, string> = { analytics: "이용 분석", ads: "맞춤형 광고" };

export default function PolicyVersionReceiptViz() {
  return (
    <SceneShell
      eyebrow="방침과 동의 기록"
      title="분석을 허용한 사람이 광고까지 허용했을까?"
      description="윗줄에서 처리방침이 어떻게 바뀌었는지 보고 아랫줄에서 한 사람의 선택을 따라간다. 이번에는 세 번째 판에서 광고도 허용한 경우를 가정한다."
      ariaLabel="분석을 허용한 첫 번째 판, 오자를 고친 두 번째 판, 광고가 추가돼 별도로 선택하는 세 번째 판"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 grid-cols-3 gap-2">
              {VERSIONS.map((version, index) => {
                const current = index === scene.version;
                const reached = index <= scene.version;
                return (
                  <div
                    key={version.tag}
                    className={`min-w-0 rounded-lg border p-2 transition-opacity duration-300 motion-reduce:transition-none sm:p-3 ${
                      current ? "border-primary bg-primary/5" : "border-border bg-background"
                    } ${reached ? "opacity-100" : "opacity-35"}`}
                  >
                    <p className={`text-[11px] font-bold ${current ? "text-primary" : "text-muted-foreground"}`}>
                      {version.tag}
                      {current ? " · 현재" : ""}
                    </p>
                    <p className="mt-1 break-keep text-xs font-semibold leading-4 sm:text-sm sm:leading-5">{version.title}</p>
                    <ul className="mt-1.5 space-y-0.5">
                      {version.purposes.map((purpose) => (
                        <li key={purpose} className="break-keep text-[11px] leading-4 text-muted-foreground sm:text-xs">
                          · {PURPOSE_LABEL[purpose]}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <p className="text-center text-xs font-semibold text-muted-foreground">↓ 한 이용자의 선택 ↓</p>
            <div className="grid min-w-0 grid-cols-2 gap-2">
              <div className="min-w-0 rounded-lg border border-border bg-background p-2.5 sm:p-3">
                <p className="text-[11px] font-bold text-muted-foreground">이용 분석</p>
                <p className="mt-1 break-keep text-sm font-semibold">○ 1판에서 허용</p>
                <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">분석에만 적용</p>
              </div>
              <div
                className={`min-w-0 rounded-lg border p-2.5 sm:p-3 ${
                  scene.ads === "blocked"
                    ? "border-red-600 bg-red-50 dark:bg-red-950/40"
                    : scene.ads === "granted"
                      ? "border-primary bg-primary/5"
                      : "border-dashed border-border/60 bg-background"
                }`}
              >
                <p className="text-[11px] font-bold text-muted-foreground">맞춤형 광고</p>
                <p
                  className={`mt-1 break-keep text-sm font-semibold ${
                    scene.ads === "blocked" ? "text-red-700 dark:text-red-300" : scene.ads === "none" ? "text-muted-foreground" : ""
                  }`}
                >
                  {scene.ads === "none" ? "– 아직 없는 목적" : scene.ads === "blocked" ? "✕ 이전 동의로 처리 불가" : "○ 3판에서 허용"}
                </p>
                <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">
                  {scene.ads === "none" ? "방침에 이 목적이 없음" : scene.ads === "blocked" ? "허용하기 전까지 중단" : "3판의 기록을 따로 남김"}
                </p>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
