/**
 * RSA-2048 자원 추정 표(2026-12 기준, 2026-12-24 확인). 새 추정이 나오면 이 파일의 줄만 고친다.
 * 각 줄은 논문 초록 또는 본문에서 직접 읽은 값이고 "주장"은 저자 보고값이다. 열어 확인한 범위는 note에 적었다.
 */
export const ESTIMATE_ASOF = "2026-12";

export interface EstimateRow {
  when: string;
  physical: string;
  time: string;
  code: string;
  assumption: string;
  note: string;
}

export const ESTIMATE_ROWS: readonly EstimateRow[] = [
  { when: "2019", physical: "약 2,000만", time: "약 8시간", code: "표면 부호", assumption: "물리 10⁻³, 주기 1 µs, 반응 10 µs, 평면 이웃 연결", note: "초록" },
  { when: "2025-05", physical: "100만 미만(897,864)", time: "1주 미만(4.96일)", code: "표면 부호, 쉬는 큐비트는 묶어 저장, 매직 상태 재배", assumption: "2019와 같은 가정", note: "초록과 본문 앞 10만 자" },
  { when: "2026-02", physical: "10만 미만(주장)", time: "한 달(그림 설명)", code: "qLDPC", assumption: "물리 10⁻³, 주기 1 µs, 반응 10 µs. 실시간 디코더는 범위 밖", note: "초록과 본문 앞 10만 자" },
  { when: "2026-05", physical: "약 50만(주장)", time: "초록에 없음", code: "중성 원자 모듈식", assumption: "모듈 사이 벨 쌍 초당 10⁵개, 측정 1 ms", note: "초록만" },
  { when: "2026-11", physical: "100만 미만", time: "약 2.7일(논리 1,450개 회로)", code: "표면 부호 모형", assumption: "Toffoli를 줄인 회로. 초록은 Gidney의 표면 부호 모형이라고만 적고 오류율·주기는 적지 않음", note: "초록만" },
];
