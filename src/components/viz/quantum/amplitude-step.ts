/** 진폭 표 그림(AmplitudeStepViz)의 데이터 형식. 값은 모두 손계산으로 맞춘 설명용 값입니다. */
export interface AmplitudeStage {
  /** 단계 버튼 이름(짧게) */
  label: string;
  /** 차트 위에 쓰는 한 줄: 이 단계에서 일어난 일 */
  op: string;
  /** 칸마다의 진폭(실수). cells와 같은 길이 */
  values: readonly number[];
  /** 차트 아래 설명. 이 단계에서 칸이 어떻게 바뀌었는지 */
  note: string;
}

export interface AmplitudeVariant {
  id: string;
  /** 탭 이름 */
  label: string;
  stages: readonly AmplitudeStage[];
}

/** 진폭을 화면 글자로: 소수 둘째 자리까지, 0은 "0", 음수는 −. */
export function formatAmplitude(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  if (rounded === 0) return "0";
  const text = Math.abs(rounded).toString();
  return rounded < 0 ? `−${text}` : text;
}
