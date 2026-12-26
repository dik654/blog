/**
 * 이 글 전용 사례와 현장 드릴 데이터다. ../hardwareTeachCases.ts의 rdma, ../hardwareFieldLabs.ts의 rdmaFieldLab을
 * 평서체로 옮긴 것이며 원본 파일은 다른 글도 함께 써서 고치지 않았다.
 */
import type { EngineeringDepthData } from "../../cloud/EngineeringDepthBlocks";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

export const rdmaTeachCase: HardwareTeachCase = {
  incidentTitle: "포트는 ACTIVE였는데 두 node의 memory transfer는 시작되지 않았다",
  incident: [
    "(가정) 두 network adapter의 link 상태는 모두 ACTIVE였다. 그런데 한쪽이 고른 주소 종류가 다른 쪽 설정과 달라 연결이 만들어지지 않았고, 상위 library는 느린 socket 경로로 물러났다.",
    "Remote memory access는 ‘CPU를 쓰지 않는 빠른 network’라는 한 문장으로 끝나지 않는다. CPU가 memory 범위와 권한, queue를 준비해 두면 adapter가 그 계약 안에서 data를 옮긴 뒤 완료를 알리는 경로이기 때문이다.",
  ],
  pathTitle: "memory를 등록하고 열쇠와 주소, 줄과 완료 위치부터 맞춘다",
  path: [
    "보내고 받을 memory의 범위를 고정하고 접근 권한을 나타내는 값을 만든다. 두 endpoint가 주소와 route를 합의하고 나면 작업을 queue에 넣고 adapter가 남긴 완료 기록을 읽는다.",
    "Loss와 congestion 정책은 host 바깥의 fabric까지 맞아야 한다. 그래서 port가 켜진 것, verbs transfer가 성공한 것, GPU collective가 그 경로를 고른 것은 세 단계로 나눠 본다.",
  ],
  numberTitle: "Link 400Gb/s와 payload 0Gb/s가 동시에 관측될 수 있다",
  numbers: [
    "(가정) 물리 link는 400Gb/s로 올라왔는데 주소가 어긋나 첫 요청이 연결 전에 실패하면 application payload는 0이다. nominal rate(표기 속도)를 정상의 증거로 쓰지 않는 까닭이다.",
    "다음 본문에서는 등록된 memory, key, queue pair, completion, GID와 RoCEv2에 이름을 붙이고, 명령 출력에서 실패 경계를 찾는다.",
  ],
  steps: [
    { role: "Memory 범위와 접근 권한을 등록한다", result: "Adapter가 접근해도 되는 주소와 그 수명을 고정한다." },
    { role: "두 끝의 주소와 작업 줄을 연결한다", result: "같은 network mode·route에서 send/read/write를 제출한다." },
    { role: "Adapter의 완료와 오류를 읽는다", result: "Payload 결과와 retry·congestion·fallback을 확인한다." },
  ],
  whyParts: [
    "Data movement에서 CPU copy를 줄여도 CPU의 control 책임은 사라지지 않는다. 등록과 key, queue의 수명, 오류 복구는 여전히 host software의 몫이다.",
    "Host 두 대의 설정이 맞아도 fabric의 loss·congestion 정책이 다르면 tail과 pause가 커질 수 있으니, endpoint와 switch의 증거를 함께 봐야 한다.",
  ],
  terms: [
    { role: "NIC가 직접 접근하도록 고정한 memory", name: "Memory registration·MR key", boundary: "Key의 권한이나 수명이 틀리면 link 상태와 무관하게 실패한다." },
    { role: "작업을 제출하고 완료를 받는 쌍", name: "Queue Pair·Completion Queue", boundary: "Queue가 만들어졌다고 해서 peer 연결과 payload 성공까지 된 것은 아니다." },
    { role: "Ethernet 위에서 동작하는 RDMA 방식", name: "RoCEv2·GID", boundary: "Port ACTIVE와 올바른 GID·route·loss policy는 따로 확인한다." },
  ],
  next: "2-node verbs가 같은 device·port·주소로 통과한 뒤에야 NCCL transport와 application 성능으로 올라간다.",
};

const checkedAt = "2026-10-08";

export const rdmaFieldLab: EngineeringDepthData = {
  ledgers: [{
    section: "mechanism",
    title: "RDMA 경로를 link·GID·route·verbs·application으로 여는 원장",
    question: "NIC가 ACTIVE인 것과 두 GPU node 사이 RDMA가 동작하는 것을 구분하는가?",
    columns: ["층", "실물에서 확인할 것", "증거", "판정"],
    rows: [["device", "HCA·port·firmware·link", "rdma/ibv", "device 준비"], ["address", "GID·RoCE version·VLAN·route", "show_gids/ip", "peer 선택"], ["fabric", "PFC/ECN·loss·counter", "switch/NIC telemetry", "무손실 동작"], ["transfer", "verbs bandwidth·latency·error", "perftest", "NCCL 전 단계 승인"]],
    conclusion: "RDMA는 NIC 기능 하나로 끝나지 않고, host와 fabric의 주소·queue·loss 정책이 끝까지 맞아야 하는 경로다.",
  }],
  evidence: [{
    section: "source",
    eyebrow: "실물 확인",
    title: "NCCL에 앞서 두 host의 verbs 경로를 따로 검증한다",
    question: "socket fallback을 collective 성공으로 잘못 승인하지 않을 수 있는가?",
    body: "server와 client에서 같은 device·port·GID index를 기록한다. `ib_write_bw`는 한쪽을 server로 먼저 띄운 다음 소유한 peer에서 실행한다.",
    language: "shell",
    command: "rdma link show\nibv_devinfo -v\nshow_gids\n# peer A: ib_write_bw -d <dev> -i <port> --report_gbits\n# peer B: ib_write_bw -d <dev> -i <port> --report_gbits <peer-ip>",
    normal: { label: "정상 판독 · 예시 출력", output: "(예시 출력 — 실측 아님)\nmlx5_0/1 ACTIVE\nGID index=3 RoCE v2\n0 failures, bandwidth within accepted baseline", reading: "verbs path가 통과했으면 NCCL transport log에서 같은 HCA를 선택했는지 확인한다." },
    failure: { label: "실패 판독 · 예시 출력", output: "(예시 출력 — 실측 아님)\nport ACTIVE\nCouldn't connect to <peer>\nGID index mismatch: local v1, peer v2", reading: "cable보다 GID·VLAN·route·firewall·RoCE mode를 먼저 대조한다. port ACTIVE만으로 fabric을 승인하지 않는다." },
  }],
  sources: [
    { label: "rdma-core", href: "https://github.com/linux-rdma/rdma-core", claim: "RDMA userspace library와 rdma/ibverbs 진단 도구의 upstream 구현을 확인했다.", checkedAt },
    { label: "NVIDIA MLNX_OFED performance", href: "https://docs.nvidia.com/networking/display/mlnxofedv24070610/performance+tests", claim: "perftest로 RDMA bandwidth·latency를 검증하는 명령과 조건을 확인했다.", checkedAt },
    { label: "NVIDIA RoCE", href: "https://docs.nvidia.com/networking/display/enterprisecloudsnvdi25g2/rdma+over+converged+ethernet+(roce)", claim: "RoCE addressing·lossless fabric·congestion control의 구성 요소를 확인했다.", checkedAt },
    { label: "Linux RDMA statistics", href: "https://man7.org/linux/man-pages/man8/rdma-statistic.8.html", claim: "RDMA resource와 counter 조회 방법을 확인했다.", checkedAt },
    { label: "Meta Engineering · RoCE networks for AI training", href: "https://engineering.fb.com/wp-content/uploads/2024/08/sigcomm24-final246.pdf", claim: "대규모 AI training fabric에서 congestion·failure·traffic engineering을 함께 다루는 운영 연구를 참고했다. 개별 장비의 지원 사양은 vendor 문서로 판단한다.", checkedAt },
    { label: "NVIDIA NCCL environment variables", href: "https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html", claim: "transport 선택과 debug log를 읽는 환경 변수 및 production 주의사항을 확인했다.", checkedAt },
  ],
};
