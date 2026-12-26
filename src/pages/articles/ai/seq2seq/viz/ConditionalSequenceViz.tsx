import { SequenceTrace } from "./SceneShell";

const steps = [
  {
    label: "원문 읽기", summary: "입력 X의 길이 S",
    from: "Thank you", to: "인코더의 요약", result: "x₁ … xₛ → Eθ(X)",
    note: "먼저 입력의 토큰을 차례로 읽는다. 인코더의 요약은 지금부터 번역을 쓸 때마다 참고할 조건이 된다.",
  },
  {
    label: "첫 토큰", summary: "원문을 보고 고른다",
    from: "원문과 시작 기호", to: "고마워", result: "P(고마워 | X)",
    note: "원문을 읽고 시작 기호를 받은 디코더는 다음에 올 토큰마다 확률을 매긴다. 여기서는 ‘고마워’를 고른다.",
  },
  {
    label: "끝낼지 결정", summary: "직전 선택도 조건에 포함",
    from: "원문과 ‘고마워’", to: "종료 토큰 EOS", result: "P(EOS | 고마워, X)",
    note: "디코더는 이미 주어졌거나 생성한 앞부분을 조건으로 쓴다. ‘고마워’ 뒤에 ‘요’를 붙일 수도 있지만 여기서는 EOS를 고른다.",
  },
  {
    label: "번역 완성", summary: "길이 T도 선택에 따라 바뀐다",
    from: "두 선택의 확률", to: "두 확률의 곱", result: "P(Y | X) = P(고마워, EOS | X)",
    note: "출력은 ‘고마워’ 한 토큰이고 그 뒤에 EOS가 붙는다. 두 확률을 곱하면 이 번역을 여기서 끝낼 확률까지 반영된다. 입력과 출력의 길이를 맞출 필요는 없다.",
  },
] as const;

export default function ConditionalSequenceViz() {
  return (
    <SequenceTrace
      eyebrow="조건부확률과 번역"
      title="두 토큰으로 읽고 한 토큰으로 답할 수 있을까?"
      description="Thank와 you는 두 토큰, ‘고마워’는 한 토큰으로 센다(가정). 문장을 끝내는 EOS도 모델이 고른다."
      captions={["이미 아는 것", "새로 얻는 것"]}
      steps={steps}
    />
  );
}
