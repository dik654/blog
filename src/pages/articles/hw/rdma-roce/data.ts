/**
 * 이 글 전용 사례와 현장 드릴 데이터다. ../hardwareTeachCases.ts의 rdma, ../hardwareFieldLabs.ts의 rdmaFieldLab을
 * 평서체로 옮긴 것이며 원본 파일은 다른 글도 함께 써서 고치지 않았다.
 */
import type { EngineeringDepthData } from "../../cloud/EngineeringDepthBlocks";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

export const rdmaTeachCase: HardwareTeachCase = {
  incidentTitle: "포트는 ACTIVE였지만 두 노드 사이의 메모리 전송이 시작되지 않았다",
  incident: [
    "두 네트워크 어댑터의 링크 상태가 모두 ACTIVE였다(가정). 한쪽에서 고른 주소 종류가 상대 쪽 설정과 달라 연결되지 않았다. 상위 라이브러리는 더 느린 소켓 경로로 전환했다.",
    "원격 메모리 접근에서도 CPU가 메모리 범위와 접근 권한, 큐를 준비한다. 어댑터는 정해진 범위에서 데이터를 옮긴 뒤 완료를 알린다.",
  ],
  pathTitle: "메모리를 등록하고 키와 주소, 작업 큐와 완료 큐를 확인한다",
  path: [
    "데이터를 주고받을 메모리 범위를 고정하고 접근 권한을 나타내는 값을 만든다. 양쪽에서 주소와 경로를 맞춘 뒤 작업을 큐에 넣고 어댑터가 남긴 완료 기록을 읽는다.",
    "손실과 혼잡을 처리하는 정책은 호스트 밖의 통신망까지 맞아야 한다. 포트가 켜졌는지, verbs 전송이 성공했는지, GPU 집단 통신이 그 경로를 선택했는지 세 단계로 나눠 본다.",
  ],
  numberTitle: "링크 속도가 400Gb/s여도 실제 데이터 전송률은 0Gb/s일 수 있다",
  numbers: [
    "물리 링크가 400Gb/s로 연결돼도 주소가 어긋나 첫 요청이 연결 전에 실패하면 애플리케이션이 전송한 데이터는 0이다(가정). 표기 속도만으로 정상 동작을 판단하기 어려운 이유다.",
    "이어서 등록한 메모리와 키, 큐 쌍, 완료 기록, GID와 RoCEv2의 역할을 살펴보고 명령 출력에서 처음 실패한 지점을 찾는다.",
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
    title: "RDMA 링크부터 GID·경로·verbs·애플리케이션까지 확인하는 표",
    question: "NIC가 ACTIVE인 상태와 GPU 노드 두 대 사이에서 RDMA가 동작하는 상태를 구분하는가?",
    columns: ["층", "실물에서 확인할 것", "증거", "판정"],
    rows: [["device", "HCA·port·firmware·link", "rdma/ibv", "device 준비"], ["address", "GID·RoCE version·VLAN·route", "show_gids/ip", "peer 선택"], ["fabric", "PFC/ECN·loss·counter", "switch/NIC telemetry", "무손실 동작"], ["transfer", "verbs bandwidth·latency·error", "perftest", "NCCL 전 단계 승인"]],
    conclusion: "RDMA는 NIC 기능 하나로 끝나지 않고, host와 fabric의 주소·queue·loss 정책이 끝까지 맞아야 하는 경로다.",
  }],
  evidence: [{
    section: "source",
    eyebrow: "실물 확인",
    title: "NCCL을 실행하기 전에 두 호스트 사이의 verbs 경로를 따로 검증한다",
    question: "소켓 전송으로 전환된 결과를 집단 통신 시험 통과로 잘못 판정하지는 않을까?",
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
