import { SequenceTrace } from "./SceneShell";

const steps = [
  {
    label: "첫 단어", summary: "임베딩 e(x₁)",
    from: "Thank", to: "h₁, C₁", result: "첫 토큰을 읽은 인코더 상태",
    note: "인코더는 Thank를 숫자 벡터로 바꾼다. 그 벡터와 직전 상태로 은닉 상태와 셀 상태를 갱신한다.",
  },
  {
    label: "마지막 단어", summary: "임베딩 e(x₂)",
    from: "you와 h₁, C₁", to: "h₂, C₂", result: "원문을 끝까지 읽은 요약 q(X)",
    note: "you를 읽으면 두 상태가 다시 바뀐다. 인코더는 위치마다 상태를 만들지만 이 구조에서는 마지막 상태 한 쌍만 디코더에 넘긴다.",
  },
  {
    label: "초깃값", summary: "고정된 크기의 요약",
    from: "마지막 hₛ, Cₛ", to: "처음 s₀, m₀", result: "필요하면 두 상태의 크기를 바꾼다",
    note: "은닉 상태와 셀 상태를 각각 디코더에 맞춘다. 마지막 토큰 뒤에 빈칸을 채웠더라도 실제로는 you를 읽은 위치의 값을 쓴다.",
  },
  {
    label: "쓰기 시작", summary: "첫 토큰 고르기",
    from: "SOS와 s₀, m₀", to: "고마워", result: "여기서부터 디코더가 이어 쓴다",
    note: "디코더는 시작 토큰 SOS를 받고 첫 번역 토큰을 고른다. 원문에서 필요한 위치를 직접 다시 읽을 길은 없다.",
  },
] as const;

export default function StateHandoffViz() {
  return (
    <SequenceTrace
      eyebrow="인코더에서 디코더로"
      title="Thank와 you를 읽은 두 상태가 번역의 출발점이 된다"
      description="한 방향으로 읽는 LSTM을 쓴다. h는 은닉 상태이고 C는 셀 상태다. you가 원문의 마지막 토큰이다(가정)."
      captions={["입력", "결과"]}
      steps={steps}
    />
  );
}
