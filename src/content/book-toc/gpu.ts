import type { CategoryBook } from "./types";

// 서버 간 통신과 클러스터·데이터센터를 다루는 48편의 자리는 AI 2권에 그대로 둔다.
// 이 책의 45편은 각 분류의 공개 읽기 순서를 따라 본문에 한 번씩만 놓는다.
export const GPU_BOOK: CategoryBook = {
  category: "gpu",
  title: "하드웨어와 GPU",
  description: "한 작업에 필요한 서버를 고르고 GPU에 계산을 맡긴다. 결과가 나올 때까지 걸리는 시간을 나눠 본 뒤, 계산을 옮겨도 같은 답이 나오는지 확인한다.",
  relatedChapters: [
    {
      book: "ai",
      volume: "inference",
      chapters: [
        "inside-server",
        "device-memory-path",
        "between-servers",
        "before-delivery",
        "requirements-to-bom",
        "scheduler-storage-node",
        "facility-and-acceptance",
        "node-failures",
        "datacenter-build",
        "datacenter-korea",
        "datacenter-operations",
      ],
    },
  ],
  goals: [
    { goal: "가속기와 서버 부품을 고르고 싶다", volume: "server" },
    { goal: "커널이 기다리는 원인을 찾고 계산 시간을 줄이고 싶다", volume: "execution" },
    { goal: "계산 결과를 검증하고 전용 회로가 값을 재사용하는 방식을 알고 싶다", volume: "applications" },
  ],
  volumes: [
    {
      id: "server",
      title: "서버 구성",
      question: "계산 한 번에 쓸 장비가 실제 작업까지 감당할까?",
      howToRead: [
        "먼저 같은 요청을 처리할 때 모델과 문맥이 차지하는 자리를 더한다. 여러 장을 이어야 한다면 서버 안에서 각 장치가 쓸 연결선도 센다.",
        "하루 동안 돌아가는 작업을 기준으로 주메모리에 남을 자료와 저장장치에서 읽을 자료를 나눈다.",
      ],
      guides: [
        { kind: "article", route: "gpu/hw-gpu-comparison", label: "24 GB 카드에 22 GB를 올린 뒤 남는 자리" },
      ],
      parts: [
        {
          id: "parts",
          title: "장비 선택",
          summary: "작업이 요구하는 용량과 대역폭을 적고, 후보 장비가 그 조건을 동시에 만족하는지 확인한다.",
          chapters: [
            {
              id: "server-gpu",
              title: "서버와 GPU",
              opening: "practice",
              summary: "한 장에 담을 수 있는 모델 크기를 구한다. 여러 장이 필요하면 CPU가 제공하는 연결 통로까지 확인한다.",
              source: {
                kind: "list",
                main: [
                  "hw-gpu-comparison",
                  "ai-accelerator-vendor-comparison",
                  "hw-server-vs-desktop",
                  "server-cpu-lineup-comparison",
                ],
              },
            },
            {
              id: "memory-storage",
              title: "메모리와 저장",
              requires: ["server-gpu"],
              summary: "실행 중인 작업이 쓸 메모리와 다시 읽을 저장 공간을 따로 계산하고, 장착할 수 있는 드라이브를 고른다.",
              source: {
                kind: "list",
                main: [
                  "hw-memory",
                  "hw-nvme-storage",
                  "hw-storage-comparison",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "execution",
      title: "GPU 실행",
      question: "GPU에 일을 보낸 뒤 결과를 받기까지 어디에서 시간이 들까?",
      howToRead: [
        "CPU가 계산을 맡긴 때부터 결과를 돌려받을 때까지 시간을 잰다. 배열 한 칸을 골라 누가 어느 주소를 읽는지 따라간다.",
        "명령을 낼 수 없었던 순간을 찾는다. 그 이유를 확인한 뒤 행렬곱에서 나눠 맡을 일과 함께 쓸 데이터를 정한다.",
      ],
      guides: [
        { kind: "article", route: "gpu/cuda-basics", label: "배열 덧셈 한 번의 입력과 출력" },
      ],
      parts: [
        {
          id: "launch",
          title: "실행과 배치",
          summary: "배열 덧셈을 맡기고 시간을 잰다. 계산할 원소 번호와 칩에서 함께 실행할 묶음을 구별한다.",
          chapters: [
            {
              id: "submit-measure",
              title: "제출과 측정",
              opening: "practice",
              summary: "입력 준비부터 결과 확인까지 시간을 나누고, GPU 계산을 두 배로 빠르게 했을 때 전체 시간이 얼마나 줄지 구한다.",
              source: {
                kind: "list",
                main: [
                  "cuda-basics",
                  "cuda-perf-analysis",
                ],
              },
            },
            {
              id: "execution-units",
              title: "일을 나누는 단위",
              requires: ["submit-measure"],
              summary: "원소 번호를 좌표와 주소로 바꾼다. 같은 일을 NVIDIA와 AMD 장치가 몇 개씩 묶어 처리하는지 비교한다.",
              source: {
                kind: "list",
                main: [
                  "cuda-thread-hierarchy",
                  "cuda-shared-memory",
                  "gpu-architecture",
                  "amd-gpu-execution-and-hip",
                ],
              },
            },
          ],
        },
        {
          id: "diagnosis",
          title: "지연 진단",
          summary: "일이 줄을 서 있어도 다음 명령을 낼 수 없는 순간이 있다. 메모리 요청과 명령 사이의 의존 관계를 따라간다.",
          chapters: [
            {
              id: "issue-memory",
              title: "명령과 메모리",
              requires: ["execution-units"],
              summary: "준비된 일이 사라지는 순간부터 저장장치에 도달하는 요청까지 살핀다. 서로 기다릴 필요가 없는 일은 겹쳐 본다.",
              source: {
                kind: "list",
                main: [
                  "sm-warp-scheduling-and-issue",
                  "gpu-memory-hierarchy-and-roofline",
                  "hbm-stack-and-memory-requests",
                  "cuda-sync-streams",
                ],
              },
            },
            {
              id: "wait-reasons",
              title: "대기 원인",
              requires: ["issue-memory"],
              summary: "값을 보관할 자리와 협업에 필요한 인원을 구한다. 대기 표본을 실제로 실행한 명령과 대조한다.",
              source: {
                kind: "list",
                main: [
                  "cuda-register-pressure",
                  "gpu-arch-hopper",
                  "warp-stall-reasons-and-issue-utilization",
                  "cuda-compilation-and-isa-analysis",
                ],
              },
            },
          ],
        },
        {
          id: "kernels",
          title: "행렬과 커널",
          summary: "행렬곱에서 출력 한 칸을 만들 때 읽은 값을 어디까지 다시 쓰고, 어느 작업까지 한 번에 실행할지 정한다.",
          chapters: [
            {
              id: "gemm-tiles",
              title: "행렬곱 분담",
              requires: ["wait-reasons"],
              summary: "출력 한 칸의 곱셈과 덧셈을 작은 직사각형 단위로 묶는다. 여러 조각을 나눠 맡고 다음 입력을 미리 가져온다.",
              source: {
                kind: "list",
                main: [
                  "cuda-matrix-multiply",
                  "cutlass-gemm-hierarchy-and-cute-layouts",
                  "cutlass-collectives-and-tile-schedulers",
                  "warp-specialization-and-async-pipelines",
                ],
              },
            },
            {
              id: "move-data",
              title: "데이터 이동",
              requires: ["gemm-tiles"],
              summary: "중간값을 다시 읽지 않으면 줄어드는 바이트 수를 계산한다. 묶음에 들어맞지 않는 끝부분까지 검사한다.",
              source: {
                kind: "list",
                main: [
                  "cuda-kernel-fusion",
                  "gpu-data-movement-optimization",
                  "triton-kernel-programming-and-compiler",
                ],
              },
            },
            {
              id: "kernel-lifetime",
              title: "커널의 수명",
              requires: ["move-data"],
              summary: "작업을 기다리는 커널을 남겨 둘지, 여러 계산을 한꺼번에 돌릴지 비교한다. 유체 계산에서는 질량 보존도 확인한다.",
              source: {
                kind: "list",
                main: [
                  "cuda-persistent-kernels",
                  "megakernel-design-tradeoffs",
                  "cfd-finite-volume-gpu",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "applications",
      title: "응용과 전용 회로",
      question: "어떤 계산을 GPU에 맡기고 어떤 값은 회로 안에 남겨 둘까?",
      howToRead: [
        "증명을 만드는 프로그램이 어떤 자료를 넘기고 어디에서 완료를 기다리는지 확인한다. CPU가 낸 기준값과 GPU가 낸 값을 같은 순서로 대조한다.",
        "전용 회로의 예에서는 행렬곱 한 칸을 다시 계산한다. 곱할 수와 중간 합 중 무엇이 제자리에 남는지 표시한다.",
      ],
      guides: [
        { kind: "article", route: "gpu/msm-ntt", label: "증명에 필요한 두 작업의 입력과 결과" },
      ],
      parts: [
        {
          id: "proof-check",
          title: "증명과 검증",
          summary: "정상적인 증명 한 건에 필요한 자료를 준비하고 실행 결과를 확인한다. 전체 시간에는 자료를 옮기고 검증하는 시간도 들어간다.",
          chapters: [
            {
              id: "proof-work",
              title: "작업 분담",
              opening: "practice",
              summary: "증명 프로그램의 입력과 결과를 살피고, GPU가 맡은 구간의 출력이 기준값과 같은지 확인한다.",
              source: {
                kind: "list",
                main: [
                  "msm-ntt",
                  "filecoin-gpu-proofs",
                  "ec-gpu-ops",
                  "msm-gpu-impl",
                ],
              },
            },
            {
              id: "proof-data",
              title: "자료 전달",
              requires: ["proof-work"],
              summary: "출력의 순서와 다음 작업의 입력 형식이 맞는지, 장치가 작업을 끝낸 뒤 결과를 읽었는지 살핀다.",
              source: {
                kind: "list",
                main: [
                  "ntt-gpu-impl",
                  "gpu-proof-pipeline",
                  "icicle-framework",
                  "poseidon-gpu",
                ],
              },
            },
            {
              id: "proof-result",
              title: "결과 확인",
              requires: ["proof-data"],
              summary: "같은 입력과 실행 환경에서 검증까지 마친 결과를 비교한다. 문제가 생기면 처음에 준비한 입력으로 돌아간다.",
              source: {
                kind: "list",
                main: [
                  "poly-ops-gpu",
                  "kzg-gpu",
                  "ec-gpu-gen",
                  "rapidsnark-gpu",
                  "gpu-witness-gen",
                ],
              },
            },
          ],
        },
        {
          id: "array",
          title: "전용 회로",
          summary: "행렬곱을 계산하는 작은 회로 하나를 살핀다. 같은 답을 내면서도 제자리에 남기는 값은 다르게 정할 수 있다.",
          chapters: [
            {
              id: "pe-mac",
              title: "곱하고 더하는 회로",
              opening: "practice",
              summary: "Gemmini의 연산기 한 칸을 따라가며 중간 합을 붙들어 둘 때와 가중치를 붙들어 둘 때를 비교한다.",
              source: {
                kind: "list",
                main: [
                  "gemmini-pe-mac-dataflow",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
