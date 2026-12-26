import type { HardwareTeachCase } from "../HardwareTeachOpening";

/** hardwareTeachCases.interconnect의 평서체 사본. 이 글(gpu-interconnects)만 쓴다. */
export const interconnectCase: HardwareTeachCase = {
  incidentTitle: "GPU 여덟 개 중 한 쌍만 다섯 배 느렸다",
  incident: [
    "(가정) 8-GPU 노드에서 대부분의 peer copy는 정상인데 GPU 4와 5 사이만 지연이 다섯 배였다. 두 장치가 직접 연결됐다고 믿었지만, 실제 data는 host의 더 먼 경계를 돌아가고 있었다.",
    "장치 이름에 빠른 link가 적혀 있다고 해서 특정 pair가 그 길을 쓴다는 뜻은 아니다. 그러니 buffer 하나가 출발 장치에서 peer GPU나 network adapter에 닿기까지 지나가는 실제 topology를 들여다봐야 한다.",
  ],
  pathTitle: "Buffer 하나가 장치 안, 보드 안, host 밖의 경계를 지난다",
  path: [
    "같은 가속기 묶음 안에서 옮길 때와 host 확장 통로를 지날 때는 길이 다르다. 상대가 다른 node에 있으면 network adapter와 fabric 경로까지 더해진다.",
    "Scheduler의 rank 배치가 이 물리 경로와 어긋나면 가장 먼 pair 때문에 collective 전체가 기다리게 된다. 그래서 연결 가능성, 실제로 고른 경로, 측정한 bandwidth는 따로 확인한다.",
  ],
  numberTitle: "일곱 쌍이 20µs여도 한 쌍이 100µs면 barrier는 그 쌍을 기다린다",
  numbers: [
    "(가정) 동시에 끝나야 하는 여덟 전송(GPU 한 쌍마다 전송 하나) 가운데 일곱 개가 20µs, 하나가 100µs라면, 해당 단계는 약 100µs보다 빨리 끝날 수 없다.",
    "평균 pair latency 30µs에는 이 병목이 가려진다. 뒤의 본문에서는 경로에 PCIe, NVLink·NVSwitch, NUMA와 GPU–NIC locality라는 이름을 붙인다.",
  ],
  steps: [
    { role: "출발 장치에서 buffer를 읽는다", result: "Peer 접근이 되는지와 장치 안 연결을 확인한다." },
    { role: "보드와 host 경계를 건넌다", result: "Switch·root·socket과 가까운 network adapter를 지난다." },
    { role: "상대 장치에서 완료를 알린다", result: "Pair별 bandwidth·latency를 실제 rank 배치와 대조한다." },
  ],
  whyParts: [
    "같은 node에 있다고 모든 GPU pair의 길이가 같은 것은 아니다. Baseboard와 PCIe root, socket 경계를 몇 번 지나는지가 pair마다 다르기 때문이다.",
    "집단 작업은 가장 먼 pair와 느린 rank를 기다리기도 한다. 평균값이나 한 pair의 최고값 대신 topology 전체의 matrix를 봐야 하는 까닭이다.",
  ],
  terms: [
    { role: "Host 주변 장치를 잇는 계층형 통로", name: "PCIe topology", boundary: "세대별 peak와 특정 slot pair가 실제로 달성하는 경로는 다르다." },
    { role: "GPU끼리 직접 잇는 고속 경로", name: "NVLink·NVSwitch", boundary: "장착돼 있다는 것과 해당 process가 실제로 그 경로를 썼다는 것은 구분한다." },
    { role: "GPU와 network adapter의 물리적 가까움", name: "GPU–NIC locality·GPUDirect path", boundary: "가깝게 배치했다고 RDMA 설정과 collective 성공이 저절로 보장되지는 않는다." },
  ],
  next: "Topology matrix와 pairwise transfer를 대조한 다음, rank 배치와 node 밖 collective 결과까지 잇는다.",
};
