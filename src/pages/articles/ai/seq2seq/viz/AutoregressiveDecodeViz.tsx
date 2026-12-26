import { SequenceTrace } from "./SceneShell";

const steps = [
  {
    label: "첫 선택", summary: "t=1",
    from: "<SOS>", to: "고마워", result: "지금까지 1개 · 고마워",
    note: "시작 토큰으로 첫 확률 분포를 구한다. ‘고마워’를 골랐다면 이 토큰의 로그 확률이 첫 누적 점수가 된다.",
  },
  {
    label: "이어 쓰기", summary: "t=2",
    from: "고마워", to: "요", result: "‘고마워요’ · 지금까지 2개",
    note: "‘고마워’를 받은 디코더가 ‘요’를 고른다. 탐욕 탐색은 한 후보만 남긴다. 빔 탐색에서는 누적 점수가 높은 접두사를 여러 개 남긴다.",
  },
  {
    label: "종료", summary: "t=3",
    from: "요", to: "<EOS>", result: "‘고마워요’ · 번역 완성",
    note: "EOS를 고르면 끝난다. 미리 정한 최대 길이에 이르러도 생성을 멈춘다. 탐색 방법을 비교할 때는 번역 품질과 응답 시간, 길이에 따른 편향도 살핀다.",
  },
] as const;

export default function AutoregressiveDecodeViz() {
  return (
    <SequenceTrace
      eyebrow="자기회귀 생성"
      title="방금 고른 토큰이 다음 입력이 된다"
      description="디코더가 ‘고마워요’를 쓰는 경우다(가정). 매번 고른 토큰의 로그 확률을 이전 점수에 더한다."
      captions={["디코더 입력", "선택한 토큰"]}
      steps={steps}
    />
  );
}
