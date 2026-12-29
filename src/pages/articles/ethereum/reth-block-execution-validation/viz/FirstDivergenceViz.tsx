import SceneShell from "./SceneShell";

/**
 * 본문 대응: #baseline — final block hash 하나만 저장하면 첫 차이를 찾기 어렵다.
 * 거래 다섯 개의 가스 사용량(가정): base 10·10·40·20·10, candidate는 3번째만 45.
 * 누적 가스: base 10·20·60·80·90, candidate 10·20·65·85·95 → 3번째부터 끝까지 다르다.
 */
const BASE_GAS = [10, 10, 40, 20, 10] as const;
const CAND_GAS = [10, 10, 45, 20, 10] as const;
const cumulative = (gas: readonly number[]) => gas.map((_, index) => gas.slice(0, index + 1).reduce<number>((sum, value) => sum + value, 0));
const BASE_CUM = cumulative(BASE_GAS);
const CAND_CUM = cumulative(CAND_GAS);
const FIRST_DIFF = BASE_CUM.findIndex((value, index) => value !== CAND_CUM[index]);

const SCENES = [
  { label: "요약값만 저장", summary: "H_base ≠ H_cand", note: "두 실행 결과의 해시만 남겼다고 하자. 해시가 다르면 차이가 있는 줄은 알아도 다섯 거래 중 어느 거래부터 달랐는지는 알기 어렵다. 같은 입력 블록의 해시는 양쪽에서 같다." },
  { label: "거래별 영수증", summary: "누적 가스를 나란히 비교", note: "거래마다 영수증을 꺼낸다. 성공 여부와 그 거래까지 쓴 가스의 합계를 나란히 놓는다. 가스 수치는 설명을 위한 예다." },
  { label: "첫 차이", summary: `${FIRST_DIFF + 1}번째 거래 · ${BASE_CUM[FIRST_DIFF]}와 ${CAND_CUM[FIRST_DIFF]}`, note: `첫 두 거래까지 같다가 ${FIRST_DIFF + 1}번째에서 갈린다. 4번째와 5번째도 5씩 차이가 나는 이유는 누적 값에 앞의 차이가 포함됐기 때문이다.` },
  { label: "함께 기록", summary: "실험 번호로 자료 묶기", note: `${FIRST_DIFF + 1}번째 거래의 영수증과 같은 실험 번호를 붙인 블록 자료를 꺼낸다. BundleAccount에 남긴 계정의 변경 전후 값과 포크별 요청, 검증 항목을 두 프로그램에서 대조한다.` },
] as const;

const EVIDENCE = ["거래 3 · 영수증과 누적 가스", "블록 · 계정의 변경 전후 값", "블록 · 포크별 요청", "블록 · 검증 항목"] as const;

export default function FirstDivergenceViz() {
  return (
    <SceneShell
      eyebrow="정상 기준선 · 무엇을 저장할까"
      title="영수증을 나란히 놓으면 처음 달라진 거래를 찾을 수 있다"
      description="다섯 거래 가운데 새 프로그램만 세 번째 거래에서 가스를 더 썼다고 하자. 칸 안은 그 거래까지 쓴 가스 합계다."
      note="거래 수와 가스 사용량은 원리를 설명하려고 정한 수치다. 실제로 측정한 값은 없다."
      ariaLabel="최종 해시만 저장할 때와 거래별 누적 가스를 저장할 때 첫 차이를 찾는 과정 비교"
      scenes={SCENES}
      render={(active) => {
        const showRows = active >= 1;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[4.5rem_repeat(5,minmax(0,1fr))_minmax(0,1.4fr)] gap-1 text-center text-[10px] sm:text-xs">
              <span />
              {BASE_GAS.map((_, index) => (
                <span key={index} className={`font-bold ${active >= 2 && index === FIRST_DIFF ? "text-red-700 dark:text-red-400" : "text-muted-foreground"}`}>거래 {index + 1}</span>
              ))}
              <span className="font-bold text-muted-foreground">최종 해시</span>

              {[
                { who: "base", cum: BASE_CUM, hash: "H_base" },
                { who: "candidate", cum: CAND_CUM, hash: "H_cand" },
              ].map((row) => (
                <div key={row.who} className="contents">
                  <span className="self-center text-left font-mono text-[10px] font-bold sm:text-xs">{row.who}</span>
                  {row.cum.map((value, index) => {
                    const differs = value !== BASE_CUM[index];
                    const first = index === FIRST_DIFF;
                    const tone = !showRows
                      ? "border-dashed border-border text-muted-foreground/40"
                      : active >= 2 && first
                        ? "border-red-600 font-bold text-red-700 dark:text-red-400"
                        : active >= 2 && differs
                          ? "border-amber-500 text-amber-700 dark:text-amber-400"
                          : active >= 2 && index < FIRST_DIFF
                            ? "border-emerald-600"
                            : "border-border";
                    return (
                      <span key={index} className={`rounded border px-0.5 py-2 font-mono ${tone}`}>
                        {showRows ? value : "?"}
                      </span>
                    );
                  })}
                  <span className="rounded border border-red-600 px-0.5 py-2 font-mono font-bold text-red-700 dark:text-red-400">{row.hash}</span>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1 text-center text-[10px] leading-4 sm:text-xs">
              <span className={`rounded border px-1 py-1.5 ${active >= 2 ? "border-emerald-600" : "border-dashed border-border text-muted-foreground/40"}`}>같음 · 거래 1–2</span>
              <span className={`rounded border px-1 py-1.5 ${active >= 2 ? "border-red-600 font-bold" : "border-dashed border-border text-muted-foreground/40"}`}>첫 차이 · 거래 3</span>
              <span className={`rounded border px-1 py-1.5 ${active >= 2 ? "border-amber-500" : "border-dashed border-border text-muted-foreground/40"}`}>물려받은 차이 · 4–5</span>
            </div>

            <div className={`mt-3 rounded border p-2 ${active === 3 ? "border-blue-600" : "border-dashed border-border"}`}>
              <p className={`font-mono text-[10px] font-bold sm:text-xs ${active === 3 ? "text-blue-700 dark:text-blue-400" : "text-muted-foreground/50"}`}>같은 실험 번호 · ${FIRST_DIFF + 1}번째 거래의 차이부터 확인</p>
              <div className="mt-1.5 grid grid-cols-2 gap-1 sm:grid-cols-4">
                {EVIDENCE.map((item) => (
                  <span key={item} className={`rounded border px-1 py-1 text-center text-[10px] leading-4 sm:text-xs ${active === 3 ? "border-border" : "border-dashed border-border/50 text-muted-foreground/40"}`}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
