export const C = { capacity: "#f59e0b", bandwidth: "#6366f1", solved: "#10b981", alert: "#ef4444", moe: "#8b5cf6", neutral: "#64748b" };
export const STEPS = [
  { label: "(가정) 채널당 칩 1개 → 2개", body: "같은 칩을 두 배로 싣는 구성(clamshell)은 용량을 두 배로 만든다.\n버스 폭은 그대로라 명목 대역폭은 변하지 않는다." },
  { label: "두 장의 32GB(가정)는 하나의 64GB가 아니다", body: "각 GPU가 자기 32GB를 가진다.\n모델을 나누면 activation이나 토큰이 GPU 경계를 넘어야 한다." },
  { label: "CUDA P2P가 안 되는 카드는 host를 거친다", body: "슬롯 raw rate는 상한일 뿐이다.\nP2P가 안 되면 GPU 간 collective가 host memory를 거칠 수 있어 pair별 측정이 필요하다." },
  { label: "EP는 라우팅 의존 dispatch·combine을 더한다", body: "인기 expert rank로 payload가 몰리면 straggler가 된다.\nMoE가 항상 dense보다 느리다는 뜻은 아니며 p95·p99로 비교한다." },
  { label: "결론은 라이선스 → 용량 → 경로 → SLO 순서로 낸다", body: "상용 서빙이면 GeForce 라이선스가 그 용도를 허락하는지부터 확인한다.\n그다음 용량이 큰 한 장으로 통신을 없앨 수 있는지 보고, 통신이 남으면 실제 path와 target request profile을 측정한다." },
] as const;
