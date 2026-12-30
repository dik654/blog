import SceneShell from "./ExplainSceneShell";

/**
 * 본문 대응: #verification — relay 응답을 받은 클라이언트가 고정한 chain info로 거치는 순서.
 * expected round 비교 → scheme별 message 재구성 → BLS 검증 → SHA-256(signature)와 randomness 비교.
 * 응답 사례 다섯 개는 설명용이며, 각 사례가 어느 단계에서 멈추는지만 보인다.
 */
type GateState = "pass" | "fail" | "computed" | "stop";

const GATES = [
  { title: "① 회차 비교", detail: "42회차가 맞나?" },
  { title: "② 메시지 구성", detail: "" },
  { title: "③ BLS 검증", detail: "공동 공개 키" },
  { title: "④ 난수 확인", detail: "서명의 SHA-256" },
] as const;

const STATE_TEXT: Record<GateState, string> = {
  pass: "✓ 통과",
  fail: "✕ 불일치",
  computed: "＝ 직접 계산",
  stop: "– 진행 안 함",
};

const STATE_COLOR: Record<GateState, string> = {
  pass: "#166534",
  fail: "#b91c1c",
  computed: "#1d4ed8",
  stop: "#475569",
};

const SCENES = [
  {
    label: "정상 응답 · 독립형",
    summary: "네 단계 통과 → 비콘 확인",
    response: ["42회차", "서명 σ₄₂", "난수 포함"],
    message: "42회차 번호로 구성",
    gates: ["pass", "pass", "pass", "pass"],
    verdict: "사용 가능",
    note: "독립형(unchained)은 회차 번호만으로 메시지를 만든다. 미리 정한 공개 키로 서명을 확인한다. 직접 계산한 SHA-256(σ₄₂)가 받은 난수와 같으면 이 값을 쓴다.",
  },
  {
    label: "회차가 다른 응답",
    summary: "예정 42 ≠ 수신 41",
    response: ["41회차", "서명 σ₄₁", "난수 포함"],
    message: "회차가 달라 중단",
    gates: ["fail", "stop", "stop", "stop"],
    verdict: "사용 안 함",
    note: "41회차 비콘이 그 자체로 유효해도 앱이 약속한 42회차와 다르다. 첫 단계에서 멈춘다. 이 응답으로는 서명 검증을 시작하지 않는다.",
  },
  {
    label: "정상 응답 · 연결형",
    summary: "메시지에 직전 서명 포함",
    response: ["42회차", "서명 σ₄₂", "난수 포함"],
    message: "직전 서명 σ₄₁과 42회차",
    gates: ["pass", "pass", "pass", "pass"],
    verdict: "사용 가능",
    note: "연결형(chained)은 직전 서명도 메시지에 넣는다. 같은 BLS를 써도 독립형과 메시지가 다르다. 서명이 속하는 군(G1 또는 G2)도 다를 수 있어 ②에서 체인이 정한 방식을 따른다.",
  },
  {
    label: "난수만 다른 응답",
    summary: "서명은 유효 · H(σ) ≠ 받은 난수",
    response: ["42회차", "서명 σ₄₂", "다른 난수"],
    message: "42회차 번호로 구성",
    gates: ["pass", "pass", "pass", "fail"],
    verdict: "사용 안 함",
    note: "서명이 유효해도 중계 서버가 보낸 난수를 따로 확인한다. SHA-256(σ₄₂)와 다르면 이 서명에서 나온 값으로 볼 수 없어 응답을 쓰지 않는다.",
  },
  {
    label: "난수를 생략한 V2 응답",
    summary: "난수를 SHA-256(σ₄₂)로 계산",
    response: ["42회차", "서명 σ₄₂", "난수 생략"],
    message: "42회차 번호로 구성",
    gates: ["pass", "pass", "pass", "computed"],
    verdict: "사용 가능",
    note: "V2 응답은 난수 항목(randomness)을 생략할 수 있다. 서명이 같으면 그 해시도 같다. 클라이언트는 검증을 마친 서명으로 SHA-256(σ₄₂)를 계산해 같은 난수를 얻는다.",
  },
] as const;

export default function BeaconVerifyGateViz() {
  return (
    <SceneShell
      eyebrow="중계 서버의 응답 · 클라이언트 검증"
      title="어느 응답을 추첨에 쓸 수 있을까?"
      description="미리 정한 회차부터 난수까지 ①에서 ④ 순서로 확인한다. 한 단계라도 어긋나면 그 자리에서 멈춘다. ②에는 서명 방식에 맞게 다시 만든 메시지가 보인다."
      note="42회차와 다섯 가지 응답은 예시다. 실제로는 신뢰할 수 있는 체인 정보에서 체인 해시, 공개 키, 서명 방식, 시작 시각과 주기를 미리 확인한다."
      ariaLabel="relay 응답 다섯 사례가 round 비교, message 재구성, BLS 검증, randomness 확인 중 어디서 멈추는지"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const gates = scene.gates as readonly GateState[];
        const accepted = scene.verdict === "사용 가능";
        return (
          <div className="min-w-0 space-y-3">
            <p className="break-keep rounded-md border border-border px-3 py-2 text-sm leading-5">
              <span className="font-bold">미리 고정 · </span>
              체인 해시 · 공개 키 · 서명 방식 · 시작 시각 · 주기 · 42회차
            </p>
            <div className="flex min-w-0 flex-col items-stretch gap-2 sm:flex-row">
              <p className="min-w-0 flex-1 break-keep rounded-md border border-dashed border-border px-3 py-2 text-sm leading-5">
                <span className="font-bold">중계 서버의 응답 · </span>
                <span className="font-mono">{scene.response.join(" · ")}</span>
              </p>
              <p className="flex shrink-0 items-center rounded-md border px-3 py-2 text-sm font-bold" style={{ borderColor: accepted ? "#166534" : "#b91c1c", color: accepted ? "#166534" : "#b91c1c" }}>
                {accepted ? "✓ " : "✕ "}
                {scene.verdict}
              </p>
            </div>
            <ol className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {GATES.map((gate, index) => {
                const state = gates[index];
                const detail = index === 1 ? scene.message : gate.detail;
                return (
                  <li key={gate.title} className="min-w-0 rounded-md border p-2.5" style={{ borderColor: STATE_COLOR[state] }}>
                    <p className="text-sm font-bold">{gate.title}</p>
                    <p className={`mt-0.5 break-keep text-sm leading-5 text-muted-foreground ${index === 1 ? "" : "hidden sm:block"}`}>{detail}</p>
                    <p className="mt-1.5 text-sm font-bold" style={{ color: STATE_COLOR[state] }}>{STATE_TEXT[state]}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      }}
    />
  );
}
