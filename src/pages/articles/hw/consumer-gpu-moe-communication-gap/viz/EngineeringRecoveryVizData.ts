/** EngineeringRecovery Viz — 색상 상수 + step 정의
 * 본문 spec: PCIe raw bandwidth는 상수. 남은 레버는 두 갈래 —
 *   (byte) 바이트 수 자체를 줄인다: A) Expert 배치, C) Quantization
 *   (time) 통신 위치를 바꾸거나 연산과 겹친다: B) TP·PP·EP A/B, D) Batching
 */

export const C = {
  pcie: "#64748b", // PCIe 상수 — 소프트웨어로 못 바꿈 (슬레이트)
  byte: "#f59e0b", // 바이트 수 줄이기 그룹 (앰버)
  time: "#06b6d4", // 시간 숨기기 그룹 (시안)
  expertA: "#f59e0b", // A) Expert 배치
  quantC: "#fb923c", // C) Quantization
  ppB: "#0891b2", // B) TP·PP·EP 비교
  batchD: "#3b82f6", // D) Batching
  warn: "#ef4444", // 위험/트레이드오프 경고 (버블, VRAM)
  ok: "#10b981", // 개선/성공 표시
} as const;

export const STEPS = [
  {
    label: "PCIe의 대역폭이 고정돼 있을 때 쓸 수 있는 두 방법",
    body: "소프트웨어로는 PCIe의 물리적인 대역폭을 바꿀 수 없다. 링크로 보낼 데이터의 바이트 수를 줄이거나(A·C), 데이터를 옮기는 동안 계산도 해서 대기 시간을 줄인다(B·D).",
  },
  {
    label: "A) 전문가를 모은다",
    body: "자주 함께 쓰는 전문가를 한 GPU에 두면 그 조합의 통신이 사라진다. 공유 전문가를 복제하면 해당 dispatch·combine도 없어진다. 경계가 하나인 PCIe 2-way에서 NVSwitch보다 효과가 크다.",
  },
  {
    label: "B) TP·PP·EP의 통신 위치를 비교한다",
    body: "TP는 층 안에서, PP는 단계 사이에서 통신한다. PP로 통신을 줄여도 빈 구간이 생겨 첫 토큰이 늦어질 수 있고 EP도 남을 수 있다. 같은 작업으로 TTFT·TPOT·p99를 비교한다.",
  },
  {
    label: "C) 정밀도를 낮춰 활성값의 전송량을 줄인다",
    body: "BF16 활성값을 FP8로 보내면 원소당 바이트 수가 이론상 절반으로 줄어든다. 가중치만 INT4로 줄여도 EP 통신에서 보내는 활성값의 크기는 그대로다. 두 정밀도는 따로 확인한다.",
  },
  {
    label: "D) 배치 처리로 통신과 연산을 겹친다",
    body: "배치를 키우면 연산량과 all-to-all 전송량이 함께 늘어난다. 큰 메시지를 더 효율적으로 보내고 통신을 연산과 더 많이 겹칠 수도 있다. 집합 통신 시간과 TTFT, 메모리 사용량을 다시 잰다.",
  },
  {
    label: "상한은 그대로이고 효과는 병목의 크기에 비례한다",
    body: "네 기법 모두 PCIe 대역폭의 상한은 바꾸지 못한다. 다른 GPU로 가는 토큰 수, 활성값의 바이트 수, 대기 시간을 줄이는 방법이다. 실제 작업의 실행 기록에서 효과를 확인한다.",
  },
];
