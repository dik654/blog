import type { Category } from "../types";
import { hwArticles } from "./articlesHw";

const gpu: Category = {
  slug: "gpu",
  name: "HW / GPU",
  description: "GPU 병렬처리, CUDA, 서버 하드웨어, 스토리지",
  subcategories: [
    {
      slug: "hw-basics",
      name: "Hardware Basics",
      description: "서버/워크스테이션 부품, 스토리지, 메모리",
      icon: "🔩",
      children: [
        {
          slug: "hw-compute",
          name: "Compute",
          description: "CPU, GPU, 서버 vs 데스크톱",
          icon: "⚙️",
        },
        {
          slug: "hw-storage",
          name: "Storage",
          description: "NVMe, M.2, U.2, SAS, 엔터프라이즈 SSD",
          icon: "💿",
        },
        {
          slug: "hw-memory",
          name: "Memory",
          description: "DDR4/DDR5, ECC, RDIMM",
          icon: "🧠",
        },
        {
          slug: "hw-device-io",
          name: "Device I/O",
          description: "장치가 메모리와 데이터를 주고받는 방식: 주소, PCIe, DMA, IOMMU, RDMA",
          icon: "🔗",
        },
        {
          slug: "hw-infra",
          name: "Infrastructure",
          description: "전력, 냉각, 네트워크, interconnect, 데이터센터 반입",
          icon: "🏗️",
        },
        {
          slug: "hw-ai-cluster",
          name: "AI Cluster Build",
          description: "B300 128 GPU 설계·호환성·스케줄러·스토리지·전력·검수, NCA-AIIO",
          icon: "🧱",
        },
        {
          slug: "hw-dc-ops",
          name: "Data Center Operations",
          description: "인수 뒤 운영: 수전·전력 요금·냉각·랙 앞 작업·장애 대응",
          icon: "🔌",
        },
        {
          slug: "hw-dc-build",
          name: "Data Center Build & Siting",
          description: "짓기 전: 입지·건축·수냉 요구·전력계통 인허가·한국 제도",
          icon: "🏗",
        },
      ],
    },
    {
      slug: "gpu-fundamentals",
      name: "GPU Fundamentals",
      description: "SIMT, 메모리 계층, CUDA 기초",
      icon: "🖥️",
    },
    {
      slug: "zk-acceleration",
      name: "ZK Acceleration",
      description: "MSM, NTT, 증명 GPU 가속 기법",
      icon: "⚡",
    },
    {
      slug: "accelerator-design",
      name: "Accelerator Design",
      description: "시스톨릭 어레이 RTL, Chisel, FPGA·ASIC 합성 흐름",
      icon: "🧮",
    },
  ],
  articles: [
    ...hwArticles,
    {
      slug: "gpu-architecture",
      title: "GPU 구조와 실행 원리",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "스레드 256개가 한 블록에서 워프 8개로 나뉜다" },
        { id: "memory-hierarchy", title: "워프가 읽고 쓰는 384바이트가 모두 HBM을 오갈까?" },
        { id: "warp", title: "워프 0이 기다리는 동안 어느 워프가 실행될까?" },
        { id: "optimization", title: "어느 구간을 줄여야 전체 실행 시간이 짧아질까?" },
      ],
      component: () => import("@/pages/articles/blockchain/gpu-architecture"),
    },
    {
      slug: "cuda-basics",
      title: "CUDA 실행 기초 · 배열 64칸을 더하고 시간을 재는 법",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1 · 배열의 한 칸을 더하려면 무엇을 옮겨야 할까?"
  },
  {
    "id": "black-box",
    "title": "2 · 계산을 요청한 뒤 언제 결과를 읽을 수 있을까?"
  },
  {
    "id": "case",
    "title": "3 · 64칸을 더할 때 512바이트를 읽고 256바이트를 쓴다"
  },
  {
    "id": "picture",
    "title": "4 · 37번 원소는 배열 시작점에서 148바이트 떨어져 있다"
  },
  {
    "id": "need",
    "title": "5 · 한 번만 읽을 입력도 가까운 곳에 옮겨 두면 유리할까?"
  },
  {
    "id": "names",
    "title": "6 · 작업 64개가 명령을 실행할 때는 32개씩 묶인다"
  },
  {
    "id": "mechanism",
    "title": "7 · 37번 스레드가 두 값을 읽고 더해 결과를 쓰는 과정"
  },
  {
    "id": "source",
    "title": "8 · 공식 예제 vectorAdd의 49행은 어떻게 37을 계산할까?"
  },
  {
    "id": "comparison",
    "title": "9 · 32개씩 묶는 규칙과 세대별 행렬 명령을 구분한다"
  },
  {
    "id": "limits",
    "title": "10 · 64개 덧셈으로는 큰 작업의 속도까지 알 수 없다"
  }
],
      component: () => import("@/pages/articles/blockchain/cuda-basics"),
    },
    {
      slug: "amd-gpu-execution-and-hip",
      title: "CUDA 덧셈 코드를 AMD GPU의 HIP으로 옮기기",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1 · 다른 GPU에서 37번 덧셈은 누가 맡을까?"
  },
  {
    "id": "black-box",
    "title": "2 · 두 배열을 보내면 결과 하나가 돌아온다"
  },
  {
    "id": "case",
    "title": "3 · 입력 512바이트를 읽고 결과 256바이트를 쓴다"
  },
  {
    "id": "picture",
    "title": "4 · 32비트로 37번 작업의 참여를 표시할 수 있을까?"
  },
  {
    "id": "need",
    "title": "5 · 덧셈 명령은 함께 쓰고 입력값은 따로 둔다"
  },
  {
    "id": "names",
    "title": "6 · CU가 실행하는 작업 묶음을 웨이브프런트라고 한다"
  },
  {
    "id": "mechanism",
    "title": "7 · CDNA4에서 37번 레인은 148바이트 떨어진 값을 읽는다"
  },
  {
    "id": "source",
    "title": "8 · AMD 예제는 두 좌표를 원소 번호 37로 바꾼다"
  },
  {
    "id": "comparison",
    "title": "9 · 함수 이름을 바꿔도 32비트로는 37번 비트를 담지 못한다"
  },
  {
    "id": "limits",
    "title": "10 · 묶음 수가 절반으로 줄면 실행 시간도 절반이 될까?"
  }
],
      component: () => import("@/pages/articles/gpu/amd-gpu-execution-and-hip"),
    },
    {
      slug: "hbm-stack-and-memory-requests",
      title: "HBM에서 배열의 값을 읽는 과정",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1 · 메모리 칩을 높이 쌓으면 덧셈이 빨라질까?"
  },
  {
    "id": "black-box",
    "title": "2 · 계산 장치가 주소를 보내면 메모리에서 값이 돌아온다"
  },
  {
    "id": "case",
    "title": "3 · 128바이트를 읽는데 왜 네 조각 또는 32조각이 필요할까?"
  },
  {
    "id": "picture",
    "title": "4 · 쌓인 칩을 세로로 잇고 계산 칩과 가로로 연결한다"
  },
  {
    "id": "need",
    "title": "5 · 통로를 넓히려면 열과 조립 비용도 따져야 한다"
  },
  {
    "id": "names",
    "title": "6 · 층을 연결하는 부품과 값을 읽는 통로를 구별한다"
  },
  {
    "id": "mechanism",
    "title": "7 · 읽을 행이 이미 열렸는지에 따라 기다리는 시간이 다르다"
  },
  {
    "id": "source",
    "title": "8 · 폭 1,024비트에 선당 8 Gb/s를 곱하면 얼마일까?"
  },
  {
    "id": "comparison",
    "title": "9 · 배열에서 읽고 쓴 양은 HBM 전송량과 같을까?"
  },
  {
    "id": "limits",
    "title": "10 · 층 수와 대역폭, 응답 지연을 따로 확인한다"
  }
],
      component: () => import("@/pages/articles/gpu/hbm-stack-and-memory-requests"),
    },
    {
      slug: "cuda-compilation-and-isa-analysis",
      title: "CUDA 컴파일: 덧셈 하나가 GPU 명령이 되는 과정",
      subcategory: "gpu-fundamentals",
      sections: [
    {
    "id": "overview",
    "title": "1 · 같은 계산도 실행할 장치에 맞는 명령으로 바꿔야 합니다"
    },
    {
    "id": "black-box",
    "title": "2 · 계산 방법과 실행 대상을 받아 배포 파일을 만듭니다"
    },
    {
    "id": "case",
    "title": "3 · 여덟 자리 중 3번에서 7과 5를 더합니다"
    },
    {
    "id": "picture",
    "title": "4 · 번역 표현이 바뀌어도 값의 이동은 유지됩니다"
    },
    {
    "id": "why",
    "title": "5 · 중간 표현과 장치용 결과를 함께 두는 이유가 있습니다"
    },
    {
    "id": "names",
    "title": "6 · 계산을 옮기는 단계와 결과물에 이름을 붙입니다"
    },
    {
    "id": "trace",
    "title": "7 · 0번 block의 3번 thread가 같은 12를 기록합니다"
    },
    {
    "id": "pipeline",
    "title": "8 · 실제 소스에서 역할을 확인하고 공개된 컴파일 단계로 읽습니다"
    },
    {
    "id": "ptx-and-sass",
    "title": "9 · 공식 PTX 출력에서 위치 3과 합 12를 찾습니다"
    },
    {
    "id": "sass-trace",
    "title": "10 · 같은 문서의 SASS에서 FADD의 입력과 출력을 따라갑니다"
    },
    {
    "id": "ptxas-optimizations",
    "title": "11 · 다 쓴 주소 자리를 값이 다시 쓰면 저장 공간을 아낍니다"
    },
    {
    "id": "fatbin-and-jit",
    "title": "12 · A100과 H100은 같은 묶음에서 다른 이미지를 고릅니다"
    },
    {
    "id": "capabilities",
    "title": "13 · 대상의 저장 한도와 명령 지원을 따로 확인합니다"
    },
    {
    "id": "unrolling",
    "title": "14 · 반복을 네 개씩 묶으면 제어는 줄고 동시에 든 값은 늘 수 있습니다"
    },
    {
    "id": "classic-optimizations",
    "title": "15 · 반복 계산과 쓰이지 않는 값을 줄이는 원리도 적용됩니다"
    },
    {
    "id": "floating-options",
    "title": "16 · 수학적으로 같은 식도 반올림 횟수가 바뀌면 결과가 달라집니다"
    },
    {
    "id": "isa-analysis",
    "title": "17 · 배포 이미지와 자원 보고를 확인한 뒤 시간을 잽니다"
    },
    {
    "id": "evidence",
    "title": "18 · 고정 문서의 역할을 나눠 원문과 사례를 대조합니다"
    },
    {
    "id": "limits",
    "title": "19 · 번역 결과와 실행 결과를 구별하며 다시 예측합니다"
    }
    ],
      component: () => import("@/pages/articles/gpu/cuda-compilation-and-isa-analysis"),
    },
    {
      slug: "cuda-thread-hierarchy",
      title: "CUDA 스레드 계층 · 열 칸을 블록 세 개로 나누는 법",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1. 열 칸을 더하는데 왜 자리를 열두 개 만들까?"
  },
  {
    "id": "outside",
    "title": "2. 주 프로그램이 일을 맡기면 장치가 답을 기록한다"
  },
  {
    "id": "case",
    "title": "3. 네 자리씩 세 묶음을 만들면 두 자리가 남는다"
  },
  {
    "id": "picture",
    "title": "4. 묶음 2의 자리 1은 어떻게 9번을 찾을까?"
  },
  {
    "id": "why",
    "title": "5. 장치는 자원이 빌 때마다 묶음을 배치한다"
  },
  {
    "id": "names",
    "title": "6. 스레드와 블록, 그리드는 작업을 어떻게 나눌까?"
  },
  {
    "id": "trace",
    "title": "7. 블록 2의 스레드 1은 99를 쓰고 2와 3은 건너뛴다"
  },
  {
    "id": "builtin-vars",
    "title": "8. 필요한 블록 수를 올림하고 내장 변수로 크기를 읽는다"
  },
  {
    "id": "source-1d",
    "title": "9. 공식 vectorAdd 예제에서 9번과 10번은 어디서 갈릴까?"
  },
  {
    "id": "indexing-1d",
    "title": "10. 배열이 커지면 정수형 범위와 오류가 드러난 시점을 확인한다"
  },
  {
    "id": "indexing-2d",
    "title": "11. 행과 열을 따로 검사하고 한 줄의 주소로 바꾼다"
  },
  {
    "id": "warp-runtime",
    "title": "12. 같은 워프 안에서 조건이 갈리면 결과와 속도는 어떻게 될까?"
  },
  {
    "id": "placement",
    "title": "13. 한 SM에 블록을 몇 개까지 올릴 수 있을까?"
  },
  {
    "id": "limits",
    "title": "14. 각 칸에 답이 맞게 들어갔는지 확인한 뒤 속도를 잰다"
  }
],
      component: () => import("@/pages/articles/gpu/cuda-thread-hierarchy"),
    },
    {
      slug: "sm-warp-scheduling-and-issue",
      title: "워프가 명령을 내보낼 수 있는 세 가지 조건",
      subcategory: "gpu-fundamentals",
      sections: [
    {
    "id": "overview",
    "title": "1. 네 묶음이 모두 기다리면 명령을 내보낼 수 없다"
    },
    {
    "id": "black-box",
    "title": "2. 다음 명령을 고르려면 무엇이 필요할까?"
    },
    {
    "id": "case",
    "title": "3. A의 첫 결과는 눈금 5에, B의 첫 결과는 10에 도착한다"
    },
    {
    "id": "picture",
    "title": "4. B의 읽기가 빨라지면 여섯째 눈금이 채워진다"
    },
    {
    "id": "why",
    "title": "5. 입력값만 도착하면 바로 시작할 수 있을까?"
    },
    {
    "id": "names",
    "title": "6. 배치된 워프 중 어떤 워프가 발행 후보일까?"
    },
    {
    "id": "trace",
    "title": "7. 여섯째 클록에서 가장 빠른 결과도 7에 온다"
    },
    {
    "id": "sm-structure",
    "title": "8. H100 SXM5의 발행 상한은 어떻게 구할까?"
    },
    {
    "id": "issue-scoreboard",
    "title": "9. 클록 5에는 후보 하나가 있고 6에는 없다"
    },
    {
    "id": "profiler-states",
    "title": "10. 준비됐어도 다른 워프가 뽑힐 수 있다"
    },
    {
    "id": "latency-hiding",
    "title": "11. 네 워프가 번갈아 명령을 내면 지연 4클록을 가릴 수 있다"
    },
    {
    "id": "memory-and-bubbles",
    "title": "12. 읽기 지연이 500클록이면 진행 중인 요청은 몇 개여야 할까?"
    },
    {
    "id": "divergence",
    "title": "13. 명령을 계속 내도 레인의 절반이 쉴 수 있다"
    },
    {
    "id": "thread-scheduling",
    "title": "14. 레인마다 따로 진행해도 동기화는 필요하다"
    },
    {
    "id": "evidence",
    "title": "15. 여섯 클록의 시간표에서 어떤 값이 가정일까?"
    },
    {
    "id": "limits",
    "title": "16. 빈자리를 채운 뒤에는 실제로 끝낸 일을 잰다"
    }
    ],
      component: () => import("@/pages/articles/gpu/sm-warp-scheduling-and-issue"),
    },
    {
      slug: "cuda-matrix-multiply",
      title: "CUDA 행렬곱: C[1,2]=70에서 tiled GEMM release까지",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "한 output과 repeated-load 문제" },
        { id: "naive", title: "4×4 output-thread mapping" },
        { id: "tiled", title: "128-byte tile load·barrier·reuse·edge" },
        { id: "performance", title: "Parity·warm-up·event·achieved ledger" },
        { id: "release-gate", title: "Naive·tiled·cuBLAS release gate" },
      ],
      component: () => import("@/pages/articles/gpu/cuda-matrix-multiply"),
    },
    {
      slug: "cuda-shared-memory",
      title: "CUDA 공유 메모리 · 64 × 64 표에서 행과 열을 바꾸는 법",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1. 읽은 값을 잠시 옮겨 두면 쓰는 순서를 바꿀 수 있다"
  },
  {
    "id": "black-box",
    "title": "2. 입력의 37행 3열은 출력의 3행 37열이 된다"
  },
  {
    "id": "case",
    "title": "3. 한 행이 64칸이면 입력 2,371번은 출력 229번으로 간다"
  },
  {
    "id": "picture",
    "title": "4. 읽을 때와 쓸 때 모두 이웃한 칸에 접근하려면?"
  },
  {
    "id": "why",
    "title": "5. 함께 쓸 공간을 마련해도 왜 기다려야 할까?"
  },
  {
    "id": "names",
    "title": "6. 블록이 공유 메모리로 값을 주고받으면 전역 메모리 요청이 모인다"
  },
  {
    "id": "trace",
    "title": "7. 한 스레드가 놓은 7을 다른 스레드가 가져간다"
  },
  {
    "id": "source-naive",
    "title": "8. 직접 전치하면 이웃한 스레드의 쓰기 위치가 64칸씩 벌어진다"
  },
  {
    "id": "source-exchange",
    "title": "9. 원본의 154행에서 놓은 값을 160행에서 읽는다"
  },
  {
    "id": "coalescing",
    "title": "10. 주소가 걸친 섹터 수로 HBM 전송량까지 알 수 있을까?"
  },
  {
    "id": "bank-conflict",
    "title": "11. 같은 열에 있는 32개 주소가 뱅크 하나로 몰린다"
  },
  {
    "id": "padding",
    "title": "12. 한 행에 한 칸을 더 두면 열을 읽을 때 뱅크가 갈린다"
  },
  {
    "id": "reuse",
    "title": "13. 입력 한 조각을 여덟 번 쓰면 얼마나 덜 읽을까?"
  },
  {
    "id": "boundary",
    "title": "14. 범위를 벗어나도 블록 장벽에는 도달해야 한다"
  },
  {
    "id": "aos-soa",
    "title": "15. x만 모아 놓으면 값 사이의 간격은 어떻게 바뀔까?"
  },
  {
    "id": "limits",
    "title": "16. 요청 수가 줄었을 때 전체 시간도 줄었을까?"
  }
],
      component: () => import("@/pages/articles/gpu/cuda-shared-memory"),
    },
    {
      slug: "gpu-memory-hierarchy-and-roofline",
      title: "GPU 메모리 계층과 루프라인으로 구별하는 네 가지 병목",
      subcategory: "gpu-fundamentals",
      sections: [
    {
    "id": "overview",
    "title": "1 · 64번만 더하는데 GPU는 무엇을 기다릴까?"
    },
    {
    "id": "black-box",
    "title": "2 · 가까운 곳에서 값을 찾으면 어디까지 덜 읽을까?"
    },
    {
    "id": "case",
    "title": "3 · 두 배열을 읽고 결과를 쓰면 총 768바이트다"
    },
    {
    "id": "picture",
    "title": "4 · 연속된 128바이트가 언제 다섯 조각에 걸칠까?"
    },
    {
    "id": "need",
    "title": "5 · 주소를 모으는 일과 값을 재사용하는 일은 어떻게 다를까?"
    },
    {
    "id": "names",
    "title": "6 · 누가 쓸 수 있는 값이고 어디에 저장될까?"
    },
    {
    "id": "mechanism",
    "title": "7 · 1/12 FLOP/B에 1 TB/s를 곱하면 약 83.3 GFLOP/s다"
    },
    {
    "id": "source",
    "title": "8 · 512바이트와 256바이트를 더해 실행 시간으로 나눈다"
    },
    {
    "id": "comparison",
    "title": "9 · 실제 덧셈 한 줄을 어느 처리량과 비교할까?"
    },
    {
    "id": "limits",
    "title": "10 · 실제 처리량이 상한보다 낮으면 무엇부터 바꿀까?"
    }
    ],
      component: () => import("@/pages/articles/gpu/gpu-memory-hierarchy-and-roofline"),
    },
    {
      slug: "cuda-sync-streams",
      title: "CUDA 스트림으로 복사와 계산을 안전하게 겹치는 법",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1. 앞 작업이 끝나기 전에 무엇을 시작해도 될까?"
  },
  {
    "id": "black-box",
    "title": "2. 7을 보내고 1을 더한 뒤 8을 돌려받는다"
  },
  {
    "id": "case",
    "title": "3. 두 묶음을 차례로 처리하면 18 ms가 걸린다"
  },
  {
    "id": "picture",
    "title": "4. A를 계산하는 동안 B를 보내면 14 ms에 끝난다"
  },
  {
    "id": "why",
    "title": "5. 저장 자리는 마지막 사용이 끝나야 다시 쓸 수 있다"
  },
  {
    "id": "names",
    "title": "6. 스트림에 순서를 정하고 이벤트로 완료를 알린다"
  },
  {
    "id": "streams",
    "title": "7. 첫 결과는 9 ms 뒤에 오고 이후에는 5 ms마다 온다"
  },
  {
    "id": "source-pipeline",
    "title": "8. 공식 예제는 두 자리를 어떻게 번갈아 쓸까?"
  },
  {
    "id": "host-memory",
    "title": "9. 비동기 호출이 돌아온 뒤에도 복사는 진행될 수 있다"
  },
  {
    "id": "default-stream",
    "title": "10. 기본 스트림은 다른 스트림과 언제 순서를 맞출까?"
  },
  {
    "id": "events",
    "title": "11. 이벤트는 기록할 때까지 제출한 작업만 담는다"
  },
  {
    "id": "event-time",
    "title": "12. 명령을 제출한 시간과 장치에서 끝난 시간을 따로 잰다"
  },
  {
    "id": "block-sync",
    "title": "13. 한 블록 안에서 쓴 7을 다른 스레드에 넘긴다"
  },
  {
    "id": "warp-sync",
    "title": "14. 워프에서 값을 주고받을 때와 메모리를 읽을 때"
  },
  {
    "id": "memory-fence",
    "title": "15. 펜스로 메모리 접근 순서를 정한다"
  },
  {
    "id": "named-async-barrier",
    "title": "16. 도착을 알리고 나중에 기다릴 수도 있다"
  },
  {
    "id": "sync-overhead-divergence",
    "title": "17. 늦게 도착하는 경우와 아예 빠지는 경우를 구별한다"
  },
  {
    "id": "multi-gpu",
    "title": "18. 다른 GPU의 이벤트로 어떤 일을 할 수 있을까?"
  },
  {
    "id": "peer-copy",
    "title": "19. GPU 1이 GPU 0을 읽으면 값은 어느 쪽으로 갈까?"
  },
  {
    "id": "limits",
    "title": "20. 작업이 겹치지 않으면 순서와 메모리, 자원을 확인한다"
  },
  {
    "id": "evidence",
    "title": "21. 공식 문서는 작업 순서에 관해 무엇을 보장할까?"
  },
  {
    "id": "review",
    "title": "22. 기다리는 위치를 바꾸면 어떤 결과가 나올까?"
  }
],
      component: () => import("@/pages/articles/gpu/cuda-sync-streams"),
    },
    {
      slug: "gpu-arch-hopper",
      title: "Hopper 아키텍처: SM, TMA, Cluster",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "Hopper data pipeline" },
        { id: "sm-structure", title: "SM과 latency hiding" },
        { id: "tma", title: "TMA producer–consumer" },
        { id: "cluster", title: "Cluster와 DSM" },
        { id: "transformer-engine", title: "FP8 precision contract" },
        { id: "release-gate", title: "Feature compatibility gate" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-arch-hopper"),
    },
    {
      slug: "warp-specialization-and-async-pipelines",
      title: "Warp specialization 과 asynchronous pipeline: TMA, wgmma, stage ring",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "warp-specialization", title: "Producer·consumer warp 역할" },
        { id: "async-copy", title: "cp.async 와 TMA descriptor" },
        { id: "warpgroup-wgmma", title: "Warpgroup 과 wgmma" },
        { id: "stage-pipeline", title: "Stage ring 과 ⌈L/C⌉+1" },
        { id: "mbarrier-handshake", title: "mbarrier full·empty 손잡이" },
        { id: "software-pipelining", title: "Software pipelining 과 amortization" },
        {
          id: "evidence",
          title: "PTX ISA·CUDA 문서·CUTLASS·FlashAttention-3",
          subsections: [
            { id: "paper-ptx-isa-async", title: "PTX ISA 의 async·wgmma 규격" },
            { id: "paper-cuda-tma-guide", title: "CUDA 문서의 TMA 절차" },
            { id: "source-cutlass-warpspecialized", title: "CUTLASS sm90 소스" },
            { id: "paper-flashattention-3", title: "FlashAttention-3 논문" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/warp-specialization-and-async-pipelines"),
    },
    {
      slug: "gpu-data-movement-optimization",
      title: "Data movement 최적화: byte 절감과 overlap",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "data-movement", title: "세 층과 byte·overlap 두 손잡이" },
        { id: "global-to-shared", title: "Global→shared staging" },
        { id: "shared-to-register", title: "Shared→register fragment load" },
        { id: "round-trip", title: "Round trip 제거" },
        { id: "prefetching", title: "Prefetching" },
        { id: "overlap", title: "Overlap" },
        { id: "evidence", title: "근거" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-data-movement-optimization"),
    },
    {
      slug: "cuda-perf-analysis",
      title: "CUDA 성능 분석 · 100 ms가 70 ms가 된 이유",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "커널 시간이 절반이 되면 100 ms짜리 요청은 얼마나 빨라질까?" },
        { id: "measurement-protocol", title: "첫 실행을 분리하고 어디까지 기다릴지 정한다" },
        {
          id: "throughput-ledger",
          title: "60 ms가 30 ms로 줄어도 전체는 70 ms가 걸린다",
          subsections: [
            { id: "throughput-vs-peak", title: "처리량 백분율의 분모는 장치 안의 각 부분마다 다르다" },
            { id: "paper-nsight-compute-profiling-guide", title: "Nsight Compute Profiling Guide에서 정의한 처리량과 적중률" },
            { id: "counter-correlation", title: "DRAM 처리량이 89%일 때 L2 적중률까지 보는 이유" },
          ],
        },
        {
          id: "profiling",
          title: "가장 긴 구간을 찾고 그 안에서 무엇을 기다리는지 확인한다",
          subsections: [
            { id: "profiler-roles", title: "Nsight Systems로 구간을 고르고 Nsight Compute로 원인을 좁힌다" },
            { id: "paper-nsight-compute-triage", title: "Nsight Compute에서 병목을 좁히는 순서" },
          ],
        },
        { id: "release-gate", title: "같은 답을 냈는지 확인하고 전체 시간의 분포를 비교한다" },
      ],
      component: () => import("@/pages/articles/gpu/cuda-perf-analysis"),
    },
    {
      slug: "warp-stall-reasons-and-issue-utilization",
      title: "Warp stall reason 읽기: scoreboard, barrier, not selected, issue slot",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "sampling", title: "Counter 와 warp state sampling" },
        { id: "stall-taxonomy", title: "Stall reason 의 분류와 수치 예" },
        { id: "scoreboard-barrier", title: "Long·short scoreboard 와 barrier" },
        { id: "eligible-issue-slot", title: "Eligible warp 와 issue slot utilization" },
        { id: "sm-utilization", title: "SM utilization 의 세 층위" },
        { id: "reading-procedure", title: "Stall 에서 처방까지의 판독 절차" },
        {
          id: "evidence",
          title: "Nsight Compute·Best Practices 근거",
          subsections: [
            { id: "paper-nsight-compute-warp-sampling", title: "Nsight Compute 의 warp sampling 과 stall reason" },
            { id: "paper-cuda-best-practices-profiling", title: "Best Practices Guide 의 profiling 지침" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/warp-stall-reasons-and-issue-utilization"),
    },
    {
      slug: "cuda-register-pressure",
      title: "GPU 레지스터에 보관할 값이 늘면 실행 시간은 어떻게 달라질까?",
      subcategory: "gpu-fundamentals",
      sections: [
  {
    "id": "overview",
    "title": "1. 값을 더 오래 보관하면 왜 함께 일할 자리가 줄어들까?"
  },
  {
    "id": "black-box",
    "title": "2. 묶음 하나에 필요한 저장 공간부터 센다"
  },
  {
    "id": "case",
    "title": "3. 한 사람당 37칸인데 32명에게 왜 1,280칸을 줄까?"
  },
  {
    "id": "picture",
    "title": "4. 48자리에 4개씩 놓으면 12묶음, 10개씩 놓으면 4묶음이다"
  },
  {
    "id": "why",
    "title": "5. 기다리는 동안에도 계산하던 값을 보관해야 한다"
  },
  {
    "id": "names",
    "title": "6. 스레드의 값을 레지스터에 보관한다"
  },
  {
    "id": "trace",
    "title": "7. 스레드당 37개를 쓸 때 블록 크기만 바꿔 본다"
  },
  {
    "id": "register-file",
    "title": "8. 레지스터 배정 단위와 다른 자원의 한도를 적용한다"
  },
  {
    "id": "live-range",
    "title": "9. 마지막으로 쓴 값의 자리를 다음 값에 넘긴다"
  },
  {
    "id": "residency",
    "title": "10. 자리가 있어도 다음 명령을 바로 낼 수 없는 이유"
  },
  {
    "id": "occupancy-wave",
    "title": "11. 마지막 회차에 일감이 적으면 빈자리가 생긴다"
  },
  {
    "id": "spill-path",
    "title": "12. 레지스터 밖에 둔 값을 읽으면 얼마나 전송할까?"
  },
  {
    "id": "shared-spill",
    "title": "13. 공유 메모리를 먼저 쓰는 스필도 있다"
  },
  {
    "id": "implementation",
    "title": "14. 공식 예제의 함수에 블록 수를 대입한다"
  },
  {
    "id": "release-gate",
    "title": "15. 동시에 더 많이 배치해도 처리 시간이 늘 수 있다"
  },
  {
    "id": "evidence",
    "title": "16. 문서와 CPU 계산에서 어디까지 확인했을까?"
  },
  {
    "id": "review",
    "title": "17. 블록 크기나 스필 경로를 바꾸면 무엇이 달라질까?"
  }
],
      component: () => import("@/pages/articles/gpu/cuda-register-pressure"),
    },
    {
      slug: "cuda-kernel-fusion",
      title: "CUDA kernel fusion: 192 MiB를 64 MiB로 줄인 뒤 다시 묻는 것",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "32 MiB 고정 사례와 fusion의 한 문장 답" },
        { id: "small-fusion", title: "Vertical·horizontal·epilogue 경계" },
        { id: "megakernel", title: "Register ceiling과 Megakernel 대가" },
        { id: "flash-attention", title: "Tile-budgeted exact attention fusion" },
        { id: "kernel-stack", title: "CUDA·CUTLASS/CuTe·Triton 책임 층" },
        { id: "release-gate", title: "Parity→traffic→resource→p95 release gate" },
      ],
      component: () => import("@/pages/articles/gpu/cuda-kernel-fusion"),
    },
    {
      slug: "cutlass-gemm-hierarchy-and-cute-layouts",
      title: "CUTLASS GEMM 계층과 CuTe layout: tile·fragment·swizzle·copy atom",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "한 요청을 고정하고 전체 층 먼저 보기" },
        { id: "tile-hierarchy", title: "Threadblock·warp·MMA tile 세 층" },
        { id: "mainloop-epilogue", title: "Mainloop 한 k-iteration 과 epilogue" },
        { id: "cute-layout", title: "CuTe layout 함수와 합성·tiling" },
        { id: "tv-partition", title: "Thread·value layout 과 copy/MMA atom" },
        { id: "swizzle", title: "Swizzled shared memory layout" },
        {
          id: "evidence",
          title: "CUTLASS 문서·CuTe 소스·EVT",
          subsections: [
            { id: "paper-cutlass-efficient-gemm", title: "Efficient GEMM 문서" },
            { id: "paper-cute-layout-docs", title: "CuTe layout·algebra 문서" },
            { id: "source-cute-mma-traits", title: "mma_traits_sm80·swizzle 소스" },
            { id: "source-ptx-mma-fragment", title: "PTX m16n8k16 lane 규칙" },
            { id: "paper-evt", title: "EVT 논문" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/cutlass-gemm-hierarchy-and-cute-layouts"),
    },
    {
      slug: "cutlass-collectives-and-tile-schedulers",
      title: "CUTLASS collective·tile scheduler·Stream-K·cluster",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "한 사례로 보는 collective와 scheduler의 분리" },
        { id: "collectives", title: "CollectiveMma·CollectiveEpilogue 계약" },
        { id: "pipeline-stages", title: "Pipeline stage 수와 shared memory 예산" },
        { id: "tile-scheduler", title: "Persistent tile scheduler 와 wave quantization" },
        { id: "stream-k", title: "Stream-K 의 k-iteration 분배와 fixup" },
        { id: "cluster-multicast", title: "Cluster launch 와 TMA multicast" },
        { id: "autotuning", title: "Profiler 기반 autotuning" },
        {
          id: "evidence",
          title: "Stream-K 논문·CUTLASS 소스·Hopper 문서",
          subsections: [
            { id: "paper-stream-k", title: "Stream-K 논문" },
            { id: "paper-cutlass-gemm-api", title: "CUTLASS GEMM API 3.x" },
            { id: "source-cutlass-tile-scheduler", title: "Tile scheduler·builder 소스" },
            { id: "paper-hopper-tuning-guide", title: "Hopper tuning guide" },
            { id: "source-cutlass-profiler", title: "CUTLASS profiler" },
            { id: "source-blackwell-clc", title: "Blackwell Cluster Launch Control" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/cutlass-collectives-and-tile-schedulers"),
    },
    {
      slug: "triton-kernel-programming-and-compiler",
      title: "Triton: block 프로그래밍 모델, autotune, MLIR 컴파일, specialization",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "block-program", title: "Program instance·BLOCK_SIZE·mask" },
        { id: "launch-and-autotune", title: "num_warps·num_stages 와 autotune" },
        { id: "jit-specialization", title: "JIT cache key 와 specialization" },
        { id: "compiler-pipeline", title: "Triton IR → TritonGPU IR → PTX" },
        { id: "tradeoff", title: "CUDA 와 Triton 의 소유 범위 비교" },
        {
          id: "evidence",
          title: "Tillet 2019·공식 문서·runtime 소스",
          subsections: [
            { id: "paper-triton-mapl", title: "Tillet, Kung, Cox · Triton (MAPL 2019)" },
            { id: "doc-triton-programming-guide", title: "Triton 공식 문서와 tutorial" },
            { id: "source-triton-jit-runtime", title: "jit.py 와 NVIDIA backend compiler.py" },
            { id: "doc-mlir", title: "MLIR" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/triton-kernel-programming-and-compiler"),
    },
    {
      slug: "cuda-persistent-kernels",
      title: "CUDA persistent kernel: queue, worker, work assignment, shutdown",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "Long-lived worker model" },
        { id: "worker-residency", title: "Worker resource budget" },
        { id: "queue-progress", title: "Queue와 backpressure" },
        { id: "work-assignment", title: "Static·dynamic 배분과 work stealing" },
        { id: "shutdown", title: "Publication·drain·종료" },
        { id: "release-gate", title: "Persistent release gate" },
      ],
      component: () => import("@/pages/articles/gpu/cuda-persistent-kernels"),
    },
    {
      slug: "megakernel-design-tradeoffs",
      title: "Megakernel: 전역 scheduling 의 이득과 자원 공유 비용",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "problem", title: "Batch-1 decode 의 launch 와 tail" },
        { id: "global-scheduling", title: "Task 단위 global scheduling 과 이득 식" },
        { id: "task-loop", title: "Counter 와 barrier 의 intra-kernel sync" },
        { id: "resource-sharing", title: "Register 상한과 shared memory paging" },
        { id: "code-footprint", title: "Instruction cache 와 control flow" },
        { id: "graph-vs-megakernel", title: "CUDA graph 와의 비교" },
        {
          id: "evidence",
          title: "MPK·Hazy Research·FA3 근거",
          subsections: [
            { id: "paper-mpk-megakernel-compiler", title: "MPK compiler·runtime" },
            { id: "paper-hazy-no-bubbles", title: "Hazy Research Llama-1B megakernel" },
            { id: "paper-flashattention-3", title: "FlashAttention-3 warp specialization" },
            { id: "paper-cuda-cooperative-groups", title: "CUDA Programming Guide 의 grid sync" },
            { id: "paper-dissecting-volta", title: "Volta instruction cache 측정" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/megakernel-design-tradeoffs"),
    },
    {
      slug: "cfd-finite-volume-gpu",
      title: "CFD: 네 cell의 보존 장부에서 GPU time-to-solution까지",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "conservation", title: "5kg/s internal face와 domain conservation" },
        { id: "finite-volume", title: "Shared face flux의 finite-volume update" },
        { id: "time-step", title: "13.9μs CFL 상한과 100-step budget" },
        { id: "gpu-mapping", title: "HBM·gather·halo·reduction path" },
        { id: "verification", title: "Verification·validation·performance gate" },
      ],
      component: () => import("@/pages/articles/gpu/cfd-finite-volume-gpu"),
    },
    {
      slug: "msm-ntt",
      title: "MSM·NTT GPU workload: bucket, stage, residency",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "같은 GPU, 다른 dependency" },
        { id: "workload-contract", title: "고정 proof workload" },
        { id: "parallel-frontier", title: "Bucket과 stage 경계" },
        { id: "residency-budget", title: "Resident memory 예산" },
        { id: "release-gate", title: "Correctness-first 측정" },
      ],
      component: () => import("@/pages/articles/blockchain/msm-ntt"),
    },
    {
      slug: "filecoin-gpu-proofs",
      title: "Filecoin 증명 GPU: phase artifact와 검증 gate",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Sector에서 proof까지" },
        { id: "phase-chain", title: "Phase artifact chain" },
        { id: "parameter-binding", title: "Parameter·cache binding" },
        { id: "accelerator-split", title: "Bellperson accelerator split" },
        { id: "release-gate", title: "Deadline release gate" },
      ],
      component: () =>
        import("@/pages/articles/blockchain/filecoin-gpu-proofs"),
    },
    // ── ZK GPU 심화 ──
    {
      slug: "ec-gpu-ops",
      title: "타원곡선 GPU 연산: Fp 곱셈, 점 덧셈 CUDA 커널",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "표현부터 point output까지" },
        { id: "field-layout", title: "Field work-item layout" },
        { id: "fp-montgomery", title: "Carry와 Montgomery schedule" },
        { id: "point-ops", title: "Jacobian kernel lowering" },
        { id: "msm-mapping", title: "MSM window/group mapping" },
        { id: "release-gate", title: "Field·point parity gate" },
      ],
      component: () => import("@/pages/articles/gpu/ec-gpu-ops"),
    },
    {
      slug: "msm-gpu-impl",
      title: "MSM GPU 구현: 버킷 누적과 커널 설계",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "MSM 입력부터 결과까지" },
        { id: "work-plan", title: "Signed window 작업표" },
        { id: "bucket-ownership", title: "Bucket ownership" },
        { id: "reduction", title: "Running-sum reduction" },
        { id: "release-gate", title: "Parity·measurement gate" },
      ],
      component: () => import("@/pages/articles/gpu/msm-gpu-impl"),
    },
    {
      slug: "ntt-gpu-impl",
      title: "NTT GPU 구현: Butterfly 커널과 메모리 전략",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "NTT 호출의 전체 계약" },
        { id: "stage-tile", title: "Butterfly stage tile" },
        { id: "twiddle-contract", title: "Twiddle artifact" },
        { id: "permutation-plan", title: "Permutation·buffer plan" },
        { id: "release-gate", title: "Round-trip release gate" },
      ],
      component: () => import("@/pages/articles/gpu/ntt-gpu-impl"),
    },
    {
      slug: "gpu-proof-pipeline",
      title: "GPU 증명 파이프라인: Groth16/PLONK 전체 흐름",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Kernel 목록에서 DAG로" },
        { id: "stage-dag", title: "Proof stage dependency" },
        { id: "buffer-liveness", title: "Buffer lifetime과 peak" },
        { id: "overlap", title: "Stream overlap과 critical path" },
        { id: "release-gate", title: "Verifier-first release gate" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-proof-pipeline"),
    },
    {
      slug: "icicle-framework",
      title: "ICICLE: backend·memory·primitive runtime contract",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Framework의 실제 경계" },
        { id: "backend-dispatch", title: "Backend dispatch" },
        { id: "memory-stream", title: "Memory·stream ownership" },
        { id: "primitive-config", title: "Primitive config" },
        { id: "release-gate", title: "Backend release gate" },
      ],
      component: () => import("@/pages/articles/gpu/icicle-framework"),
    },
    {
      slug: "poseidon-gpu",
      title: "Poseidon GPU: parameter artifact와 batch kernel",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Profile에서 proof root까지" },
        { id: "parameter-artifact", title: "Parameter artifact" },
        { id: "round-kernel", title: "Round kernel mapping" },
        { id: "batch-tree", title: "Batch·tree frontier" },
        { id: "release-gate", title: "Poseidon release gate" },
      ],
      component: () => import("@/pages/articles/gpu/poseidon-gpu"),
    },
    {
      slug: "poly-ops-gpu",
      title: "다항식 연산 GPU: coset NTT, 나눗셈, 다점 평가",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Polynomial workload 전체 지도" },
        { id: "form-domain", title: "Form·domain artifact" },
        { id: "coset-plan", title: "Coset NTT plan" },
        { id: "recurrence-map", title: "Horner·division dependency" },
        { id: "release-gate", title: "Representation release gate" },
      ],
      component: () => import("@/pages/articles/gpu/poly-ops-gpu"),
    },
    {
      slug: "kzg-gpu",
      title: "KZG 커밋먼트 GPU: SRS, MSM 기반 커밋, Batch Opening",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Polynomial부터 receipt까지" },
        { id: "srs-residency", title: "SRS validation·residency" },
        { id: "commit-job", title: "Commitment MSM binding" },
        { id: "opening-dag", title: "Opening job DAG" },
        { id: "release-gate", title: "Verifier-first release gate" },
      ],
      component: () => import("@/pages/articles/gpu/kzg-gpu"),
    },
    {
      slug: "ec-gpu-gen",
      title: "ec-gpu-gen: 커브별 CUDA/OpenCL 커널 자동 생성",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Type에서 artifact까지" },
        { id: "parameter-contract", title: "GpuField parameter 계약" },
        { id: "codegen", title: "Source specialization" },
        { id: "artifact-lifecycle", title: "CUDA/OpenCL artifact" },
        { id: "runtime-dispatch", title: "Program runtime dispatch" },
        { id: "release-gate", title: "Codegen release gate" },
      ],
      component: () => import("@/pages/articles/gpu/ec-gpu-gen"),
    },
    {
      slug: "rapidsnark-gpu",
      title: "rapidsnark: Groth16 GPU Prover 구현 분석",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Current CPU vs GPU boundary" },
        { id: "input-contract", title: "WTNS·zkey admission" },
        { id: "cpu-stage-map", title: "Pinned CPU stage map" },
        { id: "gpu-boundary", title: "Proposed GPU adapter" },
        { id: "release-gate", title: "Hybrid release gate" },
      ],
      component: () => import("@/pages/articles/gpu/rapidsnark-gpu"),
    },
    {
      slug: "gpu-witness-gen",
      title: "GPU Witness 생성: dataflow frontier와 검증 gate",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "Witness program의 경계" },
        { id: "dataflow-dag", title: "Signal dataflow DAG" },
        { id: "frontier-schedule", title: "Level frontier schedule" },
        { id: "residency-plan", title: "Live buffer residency" },
        { id: "release-gate", title: "Witness release gate" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-witness-gen"),
    },
    {
      slug: "gemmini-pe-mac-dataflow",
      title: "Gemmini PE 한 칸: OS는 출력, WS는 weight를 붙잡는다",
      subcategory: "accelerator-design",
      sections: [
        { id: "problem", title: "C00=42로 보는 OS와 WS" },
        { id: "mac-unit", title: "MacUnit — 11+2×5=21" },
        { id: "dataflow", title: "OS의 reduction·WS의 output-row 재사용" },
        { id: "double-buffer", title: "prop 경계와 c1·c2 교대" },
        { id: "build", title: "공식 software·simulator 절차" },
        { id: "boundary", title: "PE 혼자서는 계산이 안 되는 이유" },
        { id: "paper-gemmini", title: "근거: Gemmini DAC 2021" },
      ],
      component: () => import("@/pages/articles/gpu/gemmini-pe-mac-dataflow"),
    },
  ],
};

export default gpu;
