export const C = { formula: "#6366f1", pcie: "#6366f1", alert: "#ef4444", bridge: "#f59e0b", nvswitch: "#10b981", h100: "#8b5cf6" };
export const STEPS = [
  { label: "PCIe Gen4 x16의 한 방향 전송률을 구한다", body: "16GT/s × 16 lane × 128/130 ÷ 8 ≈ 31.5GB/s.\n양방향을 합치면 약 63GB/s다. NVIDIA는 A100 제품 페이지에 64GB/s로 표시한다." },
  { label: "P2P가 안 되면 호스트 메모리를 거칠 수 있다", body: "CUDA가 P2P 불가로 보고하면 NCCL은 P2P를 쓰지 않는다.\nGPU↔GPU 집합 통신이 호스트 메모리를 거치면 슬롯의 명목 속도보다 느려진다." },
  { label: "A100 PCIe는 NVLink로 두 장을 잇는다", body: "NVIDIA A100 사양상 PCIe용 NVLink 브리지는 600GB/s로 GPU 두 장까지 잇는다.\n이 브리지로 3장 이상을 연결할 수는 없다." },
  { label: "A100 SXM의 NVLink 명목 대역폭은 600GB/s다", body: "SXM 모델의 NVLink 사양은 600GB/s다.\n응용 프로그램의 실효 전송률(goodput)은 집합 통신 연산별로 다시 잰다." },
  { label: "H100 SXM의 NVLink 명목 대역폭은 900GB/s다", body: "NVIDIA H100의 SXM 사양이다. PCIe Gen5는 128GB/s다.\n모든 GPU 쌍이 동시에 이 대역폭을 각각 독점할 수는 없다." },
  { label: "9.4배와 14.1배는 인터페이스 사양을 비교한 값이다", body: "600÷64≈9.4, 900÷64≈14.1.\n이 비율만으로는 tokens/s나 p99가 얼마나 개선될지 알 수 없다." },
  { label: "topo와 nvbandwidth로 실제 경로를 확인한다", body: "topo -p2p로 직접 접근이 가능한지 확인하고 nvbandwidth로 GPU 쌍마다 실제 경로의 전송 속도를 잰다.\n그 뒤 NCCL 집합 통신 결과와 서빙 기록을 함께 본다." },
] as const;
