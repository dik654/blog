export const C = { formula: "#6366f1", pcie: "#6366f1", alert: "#ef4444", bridge: "#f59e0b", nvswitch: "#10b981", h100: "#8b5cf6" };
export const STEPS = [
  { label: "PCIe Gen4 x16 — 한 방향 raw rate", body: "16GT/s × 16 lane × 128/130 ÷ 8 ≈ 31.5GB/s.\n두 방향을 더하면 약 63GB/s, NVIDIA A100 페이지는 64GB/s로 적는다." },
  { label: "P2P가 안 되면 host 경로일 수 있다", body: "CUDA가 P2P 불가로 보고하면 NCCL은 P2P transport를 쓰지 않는다.\nGPU↔GPU collective가 host memory를 거치면 raw slot rate보다 낮아진다." },
  { label: "A100 PCIe — 두 장짜리 NVLink bridge", body: "NVIDIA A100 페이지는 PCIe 모델의 NVLink bridge를 600GB/s, GPU 두 장까지로 적는다.\n3장 이상 fabric은 아니다." },
  { label: "A100 SXM — 600GB/s NVLink", body: "SXM 모델의 NVLink 명목 수치는 600GB/s다.\nApplication goodput은 collective별로 다시 잰다." },
  { label: "H100 SXM — 900GB/s NVLink", body: "NVIDIA H100 페이지의 SXM 수치다. PCIe Gen5는 128GB/s로 적는다.\n동시 모든 pair의 독점 대역폭을 뜻하지 않는다." },
  { label: "9.4배·14.1배는 인터페이스 숫자 비율", body: "600÷64≈9.4, 900÷64≈14.1.\n이 값은 tokens/s나 p99 개선 배수가 아니다." },
  { label: "최종 답은 topo와 nvbandwidth가 낸다", body: "topo -p2p로 direct access를 확인하고 nvbandwidth로 pair별 실제 경로를 잰다.\n그 뒤 NCCL collective와 serving trace를 연결한다." },
] as const;
