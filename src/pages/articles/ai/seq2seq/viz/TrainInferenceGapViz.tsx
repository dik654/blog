import SceneShell from "./SceneShell";

const SCENES = [
  {
    label: "첫 선택", summary: "같은 SOS에서 출발",
    note: "정답 접두사는 정답에서 지금까지 쓴 부분이다. 디코더가 첫 토큰으로 ‘감사’를 고르더라도 학습할 때 채점할 정답은 ‘고마워’다.",
  },
  {
    label: "다음 입력", summary: "정답과 예측이 갈린다",
    note: "교사 강요(teacher forcing)로 학습할 때는 직전 정답 ‘고마워’를 입력한다. 실제 번역에서는 방금 고른 ‘감사’를 입력하므로 다음 조건이 달라진다.",
  },
  {
    label: "그다음 계산", summary: "다른 말로도 이어 쓸 수 있다",
    note: "학습할 때는 정답을 따라가며 각 토큰의 음의 로그 우도(NLL)를 구한다. 실제 번역에서는 탐욕 탐색이나 빔 탐색으로 후보를 고르거나 확률에 따라 뽑는다. 정답과 다르게 시작했다고 오류가 계속 쌓인다고 볼 수는 없다.",
  },
] as const;

const rows = [
  ["시작 기호", "SOS", "SOS"],
  ["두 번째 입력", "고마워", "감사"],
  ["다음 토큰", "‘요’를 채점", "‘해요’를 선택"],
] as const;

export default function TrainInferenceGapViz() {
  return (
    <SceneShell
      eyebrow="학습과 실제 번역"
      title="첫 선택이 ‘감사’라면 두 번째 입력도 ‘감사’일까?"
      description="정답은 ‘고마워요’이고 모델은 ‘감사’를 먼저 골랐다고 하자(가정). 두 열을 위에서 아래로 읽는다."
      ariaLabel="학습에서는 직전 정답을 넣고 실제 번역에서는 직접 고른 토큰을 넣을 때의 차이"
      scenes={SCENES}
      render={(active) => (
        <div className="grid min-w-0 grid-cols-2 gap-2 text-center text-sm">
          <strong>학습</strong><strong>실제 번역</strong>
          {rows.map(([label, gold, predicted], i) => (
            <div key={label} className="contents">
              <span className="col-span-2 text-muted-foreground">{i > 0 && "↓ "}{label}</span>
              {[gold, predicted].map((value, j) => (
                <div key={j} className={`rounded-md border px-1 py-2 ${i === active ? "border-primary bg-primary/5 font-bold text-primary" : "border-border"}`}>{value}</div>
              ))}
            </div>
          ))}
        </div>
      )}
    />
  );
}
