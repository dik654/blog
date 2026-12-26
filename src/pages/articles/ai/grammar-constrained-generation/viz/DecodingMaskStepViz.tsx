import SceneShell from "./SceneShell";

/**
 * 본문 대응: #grammar-constrained-decoding — 사후 판정과 decoding-time 제약의 차이.
 * 본문 예: prefix [0 다음 후보는 ]나 , 정도로 줄고 나머지 alphabet symbol은 지운다.
 * 모델 선호 순서와 고른 symbol은 설명용 가정이다.
 */
const CANDIDATES = [
  { sym: "1", keep: false },
  { sym: "]", keep: true },
  { sym: ",", keep: true },
  { sym: "[", keep: false },
  { sym: "0", keep: false },
] as const;

const SCENES = [
  {
    label: "생성 후 검사",
    summary: "][ → 거부",
    note: "모델이 ][를 출력했다고 하자(가정). 다 쓴 뒤에 검사한다면 첫 기호부터 잘못됐어도 출력이 끝나야 문법에 맞지 않는다는 것을 알게 된다.",
  },
  {
    label: "생성 중 검사",
    summary: "[0 뒤에 ] 또는 쉼표",
    note: "[0 뒤에는 닫는 괄호나 쉼표만 올 수 있다. 숫자 0과 1, 여는 괄호는 뒤에 무엇을 더 붙여도 규칙에 맞지 않으므로 미리 뺀다.",
  },
  {
    label: "확률 순서 비교",
    summary: "2위와 3위만 남음",
    note: "모델이 1에 가장 높은 확률을 줬다고 하자(가정). 1이 빠져도 닫는 괄호가 쉼표보다 앞선다는 점은 그대로다. 제약 샘플링에서는 이 두 후보 중 하나를 뽑는다.",
  },
  {
    label: "접두사 갱신",
    summary: "[0 + ] = [0]",
    note: "닫는 괄호를 뽑으면(가정) 앞에서 통과한 [0]이 완성된다. 생성을 계속하는 동안에는 매번 새 접두사에서 다음 기호를 고르기 전에 같은 검사를 거친다.",
  },
] as const;

function Sym({ text, tone }: { text: string; tone: "plain" | "keep" | "drop" | "bad" }) {
  const toneClass = {
    plain: "border-border text-foreground",
    keep: "border-primary text-primary",
    drop: "border-dashed border-border text-muted-foreground/60 line-through",
    bad: "border-red-600 text-red-700 dark:text-red-400",
  }[tone];
  return (
    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-md border font-mono text-sm font-bold ${toneClass}`}>
      {text}
    </span>
  );
}

export default function DecodingMaskStepViz() {
  return (
    <SceneShell
      eyebrow="검사 시점 비교"
      title="1이 가장 유력해도 [0 뒤에는 쓸 수 없다"
      description="한 칸에 기호 하나를 그렸다. 실선은 남은 후보, 취소선은 뺀 후보다. 모델의 선호 순서와 뽑힌 기호는 설명용 예시다(가정)."
      ariaLabel="생성 후 검사와 접두사 [0에서 다음 기호를 미리 거르는 과정"
      scenes={SCENES}
      render={(active) => {
        if (active === 0) {
          return (
            <div className="grid min-h-[13rem] content-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="text-sm text-muted-foreground">모델 출력 전체</span>
                <Sym text="]" tone="plain" />
                <Sym text="[" tone="plain" />
                <span className="px-1 text-muted-foreground" aria-hidden>
                  →
                </span>
                <span className="rounded-md border border-border px-3 py-2 text-sm">L에 속할까?</span>
                <span className="px-1 text-muted-foreground" aria-hidden>
                  →
                </span>
                <span className="rounded-md border border-red-600 px-3 py-2 text-sm font-bold text-red-700 dark:text-red-400">거부</span>
              </div>
              <p className="text-center text-sm text-muted-foreground">생성을 마친 뒤 한 번 검사</p>
            </div>
          );
        }
        const showRank = active >= 2;
        const picked = active === 3;
        return (
          <div className="grid min-h-[13rem] content-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-muted-foreground">현재 접두사</span>
              <Sym text="[" tone="plain" />
              <Sym text="0" tone="plain" />
              {picked && <Sym text="]" tone="keep" />}
              {!picked && <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-dashed border-primary font-mono text-sm text-primary">?</span>}
            </div>
            <div className="mx-auto w-full max-w-md">
              <p className="mb-2 text-sm text-muted-foreground">
                {picked ? "[0 뒤에서 검사한 후보" : "다음 기호 후보"}{showRank ? " · 왼쪽부터 모델 선호 순서(가정)" : ""}
              </p>
              <ol className="grid grid-cols-5 gap-2">
                {CANDIDATES.map((candidate, index) => (
                  <li key={candidate.sym} className="flex flex-col items-center gap-1">
                    <Sym
                      text={candidate.sym}
                      tone={candidate.keep ? (picked && candidate.sym !== "]" ? "plain" : "keep") : "drop"}
                    />
                    <span className="font-mono text-sm text-muted-foreground">{showRank ? `${index + 1}위` : " "}</span>
                    <span className={`text-sm ${candidate.keep ? "font-bold text-primary" : "text-muted-foreground"}`}>
                      {candidate.keep ? (picked ? (candidate.sym === "]" ? "뽑힘" : "미선택") : "남음") : "지움"}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {showRank ? "닫는 괄호가 쉼표보다 앞선 순서를 유지한다." : "기호를 고르기 직전에 매번 검사"}
            </p>
          </div>
        );
      }}
    />
  );
}
