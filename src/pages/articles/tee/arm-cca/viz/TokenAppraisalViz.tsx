import SceneShell from "./SceneShell";

/**
 * 본문 대응: #measurement-attestation — Realm token과 platform token은 서로 다른 signer·claim을 가지며,
 * challenge binding이 없거나 reference policy가 낡으면 서명이 맞아도 key를 지급할 수 없다.
 * TOKEN 단계(두 token의 challenge·public-key binding을 함께 appraisal)와 실패 표의 "Token challenge mismatch → key release 0회"를 따른다.
 * 다섯 검사는 본문의 CHECK 목록과 문장을 나눈 것이며, 각 장면에서 무엇이 어긋나는지는 설명용 가정이다.
 */
type State = "pass" | "fail";

const CHECKS = [
  "렐름 토큰의 서명과 발급자, 알고리즘",
  "플랫폼 토큰의 서명과 발급자, 알고리즘",
  "이번 요청의 확인값과 일치하는지 검사",
  "두 토큰이 확인값과 공개키로 연결됐는지 검사",
  "측정값과 RMM, 플랫폼 TCB가 기준 정책에 맞는지 확인",
] as const;

const SCENES = [
  {
    label: "모두 통과",
    summary: "키 지급",
    states: ["pass", "pass", "pass", "pass", "pass"],
    released: true,
    note: "두 토큰의 서명이 각각 유효하고 이번 요청의 확인값이 들어 있다. 확인값과 공개키로 두 토큰이 이어지고 측정값과 TCB에 관한 내용도 현재 기준 정책을 만족해야 키를 준다.",
  },
  {
    label: "요청의 확인값 불일치",
    summary: "서명 유효 · 키 지급 0회",
    states: ["pass", "pass", "fail", "pass", "pass"],
    released: false,
    note: "서명이 유효해도 이번 요청의 확인값과 다르면 최신성 조건을 통과하지 못한다. 본문 실패 시험의 조건대로 키 지급은 0회다.",
  },
  {
    label: "두 토큰의 연결 누락",
    summary: "서명 유효 · 지급 불가",
    states: ["pass", "pass", "pass", "fail", "pass"],
    released: false,
    note: "렐름 토큰과 플랫폼 토큰은 서명자와 증명하는 내용이 다르다. 확인값과 공개키로 두 토큰이 연결되지 않으면 두 서명이 모두 맞아도 키를 줄 수 없다.",
  },
  {
    label: "낡은 기준 정책",
    summary: "서명 유효 · 지급 불가",
    states: ["pass", "pass", "pass", "pass", "fail"],
    released: false,
    note: "이번 요청에 맞는 두 토큰이 서로 연결됐더라도 비교할 기준 정책이 낡았으면 키를 줄 수 없다.",
  },
] as const satisfies readonly {
  label: string;
  summary: string;
  states: readonly State[];
  released: boolean;
  note: string;
}[];

const TOKENS = [
  { name: "렐름 토큰", claims: "렐름 초기 측정값과 확장 측정값, 개별 설정" },
  { name: "플랫폼 토큰", claims: "RMM과 플랫폼 TCB 정보" },
] as const;

export default function TokenAppraisalViz() {
  return (
    <SceneShell
      eyebrow="CCA 토큰 평가"
      title="서명이 맞아도 다섯 검사 중 하나에 실패하면 키를 받지 못한다"
      description="위의 두 토큰은 서로 다른 주체가 서명하며 증명하는 내용도 다르다. 본문의 확인 1~4와 토큰 단계에서 다룬 항목을 다섯 줄로 표시했다. 확인 4의 발급자와 알고리즘은 각 토큰의 서명 검사에 포함했다. 실패 장면마다 조건 하나만 바꾼 예다."
      ariaLabel="렐름과 플랫폼 토큰의 서명과 요청 확인값, 두 토큰의 연결, 기준 정책에 따른 키 지급 여부 네 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 gap-2 sm:grid-cols-2">
              {TOKENS.map((token) => (
                <div key={token.name} className="min-w-0 rounded-lg border border-border bg-background p-3">
                  <p className="text-sm font-bold">{token.name}</p>
                  <p className="mt-1 [overflow-wrap:anywhere] text-xs leading-5 text-muted-foreground">{token.claims}</p>
                </div>
              ))}
            </div>
            <ol className="min-w-0 rounded-lg border border-border bg-background">
              {CHECKS.map((check, index) => {
                const pass = scene.states[index] === "pass";
                return (
                  <li key={check} className="flex min-w-0 items-start gap-2 border-t border-border/60 px-3 py-2 text-sm first:border-t-0">
                    <span className="w-4 shrink-0 font-mono font-bold" style={{ color: pass ? "#15803d" : "#b91c1c" }}>{pass ? "✓" : "✕"}</span>
                    <span className={`min-w-0 [overflow-wrap:anywhere] ${pass ? "" : "font-bold"}`} style={pass ? undefined : { color: "#b91c1c" }}>{check}</span>
                  </li>
                );
              })}
            </ol>
            <div className="rounded-lg border px-3 py-2 text-sm font-bold" style={{ borderColor: scene.released ? "#16a34a" : "#dc2626", color: scene.released ? "#15803d" : "#b91c1c" }}>
              {scene.released ? "✓ 키 지급" : "✕ 키 지급 0회 · 서명 유효"}
            </div>
          </div>
        );
      }}
    />
  );
}
