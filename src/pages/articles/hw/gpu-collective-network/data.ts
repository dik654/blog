/**
 * 이 글 전용 사례와 현장 드릴 데이터다. ../hardwareTeachCases.ts의 collective, ../hardwareFieldLabs.ts의
 * collectiveFieldLab을 평서체로 옮긴 것이며 원본 파일은 다른 글도 함께 써서 고치지 않았다.
 */
import type { EngineeringDepthData } from "../../cloud/EngineeringDepthBlocks";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

export const collectiveTeachCase: HardwareTeachCase = {
  incidentTitle: "열다섯 rank는 도착했는데 하나가 달라 모두가 기다렸다",
  incident: [
    "(가정) 16개 process가 같은 합계 연산에 들어갔다. Rank 하나만 buffer 크기나 호출 순서가 달랐고, 나머지 열다섯 개는 완료를 기다리다가 timeout이 났다.",
    "여러 GPU의 공동 연산은 큰 파일 하나를 옮기는 일과 다르다. 모든 참여자가 같은 연산·개수·자료형·순서에 합의한 다음 node 안팎의 실제 경로를 지나 결과를 함께 받아야 끝난다.",
  ],
  pathTitle: "각자의 조각이 옮겨 다니며 합쳐진 뒤 다시 모두에게 돌아간다",
  path: [
    "한 process의 buffer는 이웃으로 건너가 부분 결과와 합쳐진다. 정해진 순서대로 이 과정을 되풀이하면 모든 참여자가 최종 결과를 손에 쥔다.",
    "Algorithm은 message 크기와 topology를 보고 길을 바꿀 수 있다. 그래서 가장 느린 rank, socket fallback, rail 하나의 오류가 전체 완료 시간을 정해 버리기도 한다.",
  ],
  numberTitle: "16개 중 하나가 2초 늦으면 완료도 적어도 2초 늦는다",
  numbers: [
    "(가정) 15개 rank가 0.2초에 단계 준비를 마치고 rank 13만 2.2초가 걸리면, 공동 단계는 2.2초 전에 끝날 수 없다. 평균 0.325초만 보면 사용자가 겪는 대기는 드러나지 않는다.",
    "다음 본문에서는 이 계약에 collective, rank, all-reduce, algorithm bandwidth와 bus bandwidth라는 이름을 붙인다.",
  ],
  steps: [
    { role: "모든 참여자가 같은 계약으로 들어온다", result: "연산·개수·자료형·호출 순서가 일치한다." },
    { role: "조각을 이웃과 주고받으며 합친다", result: "Topology와 message 크기에 맞는 경로로 부분 결과를 만든다." },
    { role: "최종 결과를 모두에게 돌려준다", result: "값이 맞는지, 가장 느린 rank가 언제 끝났는지 확인한다." },
  ],
  whyParts: [
    "참여자의 계약이 하나만 어긋나도 network 성능과 상관없이 전체가 멈출 수 있다. 정확성과 communicator 초기화를 bandwidth보다 먼저 보는 까닭이다.",
    "Algorithm이 바뀌면 payload가 link를 지나는 횟수도 달라진다. 따라서 application bandwidth와 물리 link 사용량은 같은 숫자로 읽을 수 없다.",
  ],
  terms: [
    { role: "공동 연산에 참여하는 process 번호", name: "Rank·communicator", boundary: "GPU 수와 rank 배치가 늘 일대일인 것은 아니다." },
    { role: "모든 입력을 합쳐 모두에게 돌려주는 연산", name: "All-reduce", boundary: "Point-to-point 전송의 bandwidth 공식을 그대로 쓸 수 없다." },
    { role: "GPU topology에 맞춰 collective를 실행하는 library", name: "NCCL", boundary: "Process launcher·scheduler나 fabric 설정 전체를 대신하지는 않는다." },
  ],
  next: "1→2→4→전체 node로 넓혀 가며 정확성, 실제 transport, rank별 시간, wire counter를 함께 승인한다.",
};

const checkedAt = "2026-10-08";

export const collectiveFieldLab: EngineeringDepthData = {
  ledgers: [{
    section: "mechanism",
    title: "collective를 2→4→전체 node로 확대하는 원장",
    question: "처음 실패한 규모와 rank, transport를 남겨 두고 원인을 좁히는가?",
    columns: ["층", "실물에서 확인할 것", "증거", "판정"],
    rows: [["1 node", "GPU/NVLink correctness", "DCGM·P2P", "scale-up 승인"], ["2 nodes", "RDMA와 rank 연결", "NCCL log·all-reduce", "첫 scale-out 승인"], ["4→전체", "rail·switch·contention", "size sweep·counter", "확장성"], ["application", "step time·checkpoint·error", "training trace", "업무 acceptance"]],
    conclusion: "NCCL test는 network의 종착점이 아니다. Application으로 올라가기 전에 collective path만 따로 떼어 보는 중간 acceptance다.",
  }],
  evidence: [{
    section: "source",
    eyebrow: "실물 확인",
    title: "bandwidth보다 transport와 정확성을 먼저 본다",
    question: "높은 숫자 하나에 그치지 않고 모든 rank가 의도한 RDMA path를 썼는지 확인하는가?",
    body: "rank마다 log를 다른 파일에 저장하고 message size sweep을 돌린다. debug override는 문제를 푼 뒤 production config에서 지운다.",
    language: "shell",
    command: "export NCCL_DEBUG=INFO\nexport NCCL_DEBUG_SUBSYS=INIT,NET,GRAPH\nexport NCCL_DEBUG_FILE=/var/tmp/nccl.%h.%p.log\nsrun -N2 --gpus-per-node=8 <nccl-tests> all_reduce_perf_mpi -b 8M -e 16G -f 2 -g 8",
    normal: { label: "정상 판독 · 예시 출력", output: "(예시 출력 — 실측 아님)\nNET/IB using mlx5_0...mlx5_7\nConnected all rings\nOut of bounds values=0\nbusbw within node-count baseline", reading: "correctness 0 error, transport, HCA, message size별 curve를 함께 승인한다." },
    failure: { label: "실패 판독 · 예시 출력", output: "(예시 출력 — 실측 아님)\nNET/IB no device found\nNET/Socket using bond0\nrank 13 timeout", reading: "느린 all-reduce라고만 적지 않는다. rank 13 host의 RDMA manifest와 GID, route, fabric counter부터 살핀다." },
  }],
  sources: [
    { label: "NVIDIA NCCL environment variables", href: "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html", claim: "transport 선택과 debug log를 읽는 환경 변수 및 production 주의사항을 확인했다.", checkedAt },
    { label: "NVIDIA nccl-tests", href: "https://github.com/NVIDIA/nccl-tests", claim: "collective correctness와 out-of-place bandwidth를 node/GPU 규모별로 측정하는 공식 test를 확인했다.", checkedAt },
    { label: "NVIDIA NCCL setup", href: "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/setup.html", claim: "NCCL이 process launcher가 아니며 network/plugin/shared memory 조건이 따로 필요함을 확인했다.", checkedAt },
    { label: "NVIDIA B300 deployment guide", href: "https://docs.nvidia.com/dgx-basepod/deployment-guides/dgx-basepod-b200/latest/b300/b300-nmc.html", claim: "Slurm 환경에서 B300 cluster의 NCCL all-reduce 검증 명령과 순서를 확인했다.", checkedAt },
    { label: "Clio Labs · Multi-node GPU training 장애 사례", href: "https://blog.cliolabs.dev/blog/debugging-multi-node-gpu-training/", claim: "collective 실패를 GPU 수치 하나로 보지 않고 launcher·interface·container·host 경계로 좁힌 현장 사례를 참고했다. 명령과 환경 변수의 정본은 NVIDIA 문서다.", checkedAt },
    { label: "rdma-core", href: "https://github.com/linux-rdma/rdma-core", claim: "RDMA userspace library와 rdma/ibverbs 진단 도구의 upstream 구현을 확인했다.", checkedAt },
  ],
};
