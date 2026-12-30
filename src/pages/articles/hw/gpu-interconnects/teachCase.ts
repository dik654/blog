import type { HardwareTeachCase } from "../HardwareTeachOpening";

/** hardwareTeachCases.interconnect의 평서체 사본. 이 글(gpu-interconnects)만 쓴다. */
export const interconnectCase: HardwareTeachCase = {
  incidentTitle: "GPU 여덟 개 중 한 쌍만 다섯 배 느렸다",
  incident: [
    "GPU 8장이 있는 노드에서 장치 간 복사는 대부분 정상이었지만 GPU 4와 5 사이만 지연이 다섯 배였다(가정). 두 장치가 직접 연결됐다고 생각했는데 실제로는 데이터가 호스트 쪽으로 멀리 돌아갔다.",
    "장치가 빠른 링크를 지원해도 특정 GPU 쌍이 그 길을 쓴다고 단정할 수 없다. 버퍼 하나가 출발 장치에서 상대 GPU나 네트워크 어댑터에 도착하기까지 어떤 장치를 거치는지 확인한다.",
  ],
  pathTitle: "버퍼 하나를 옮길 때 장치 안과 보드 안, 호스트 밖을 구분한다",
  path: [
    "같은 가속기 묶음 안에서 옮길 때와 호스트의 확장 통로를 지날 때는 경로가 다르다. 상대가 다른 노드에 있으면 네트워크 어댑터와 통신망까지 거친다.",
    "스케줄러가 물리 경로와 맞지 않게 랭크를 배치하면 가장 먼 장치 쌍 때문에 집단 통신 전체가 기다릴 수 있다. 연결 가능 여부와 실제 선택한 경로, 측정한 대역폭을 따로 확인한다.",
  ],
  numberTitle: "일곱 쌍이 20µs에 끝나도 한 쌍이 100µs 걸리면 동기화 지점에서 기다린다",
  numbers: [
    "(가정) 동시에 끝나야 하는 여덟 전송(GPU 한 쌍마다 전송 하나) 가운데 일곱 개가 20µs, 하나가 100µs라면, 해당 단계는 약 100µs보다 빨리 끝날 수 없다.",
    "장치 쌍의 평균 지연 30µs만 보면 이 병목을 놓친다. 이어서 PCIe, NVLink·NVSwitch, NUMA와 GPU–NIC 사이의 물리적 거리(locality)를 살펴본다.",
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
    { role: "GPU와 network adapter의 물리적 가까움", name: "GPU–NIC locality", boundary: "두 장치가 가까워도 실제로 GPUDirect 경로를 쓰는지, RDMA 설정과 집합 통신이 제대로 작동하는지는 따로 확인한다." },
  ],
  next: "Topology matrix와 pairwise transfer를 대조한 다음, rank 배치와 node 밖 collective 결과까지 잇는다.",
};
