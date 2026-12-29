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
      title: "CUDA에서 덧셈 하나가 GPU 명령이 되는 과정",
      subcategory: "gpu-fundamentals",
      sections: [
    {
    "id": "overview",
    "title": "1. 7과 5를 더하는 식이 어떻게 GPU 명령이 될까?"
    },
    {
    "id": "black-box",
    "title": "2. 계산할 내용과 실행할 장치를 정해 파일을 만든다"
    },
    {
    "id": "case",
    "title": "3. 여덟 자리 가운데 3번에서 두 수를 더한다"
    },
    {
    "id": "picture",
    "title": "4. 명령이 달라져도 읽고 쓰는 위치는 같다"
    },
    {
    "id": "why",
    "title": "5. 미리 만든 명령과 중간 표현을 함께 담는 이유"
    },
    {
    "id": "names",
    "title": "6. 소스와 GPU 사이에 어떤 파일과 도구가 있을까?"
    },
    {
    "id": "trace",
    "title": "7. 0번 블록의 3번 스레드가 12를 기록한다"
    },
    {
    "id": "pipeline",
    "title": "8. vectorAdd 함수는 배열 길이를 먼저 확인한다"
    },
    {
    "id": "ptx-and-sass",
    "title": "9. 문서의 PTX에서 위치 3과 합 12를 찾는다"
    },
    {
    "id": "sass-trace",
    "title": "10. SASS에서 FADD가 더할 두 값과 합을 찾는다"
    },
    {
    "id": "ptxas-optimizations",
    "title": "11. 다 쓴 주소 자리에 읽어 온 값을 놓는다"
    },
    {
    "id": "fatbin-and-jit",
    "title": "12. 같은 파일에서 A100과 H100이 서로 다른 이미지를 고른다"
    },
    {
    "id": "capabilities",
    "title": "13. 장치별 저장 한도와 명령 지원을 따로 확인한다"
    },
    {
    "id": "unrolling",
    "title": "14. 네 번씩 묶으면 제어 명령을 얼마나 아낄까?"
    },
    {
    "id": "classic-optimizations",
    "title": "15. 중복된 계산과 쓰이지 않는 값은 언제 없앨 수 있을까?"
    },
    {
    "id": "floating-options",
    "title": "16. 반올림을 한 번 할 때와 두 번 할 때 결과가 다르다"
    },
    {
    "id": "isa-analysis",
    "title": "17. 실행할 이미지와 자원 보고를 맞춰 보고 시간을 잰다"
    },
    {
    "id": "evidence",
    "title": "18. 덧셈 함수와 명령 출력의 출처를 대조한다"
    },
    {
    "id": "limits",
    "title": "19. 명령만 보고 알 수 있는 것과 시간을 재야 아는 것"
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
      title: "CUDA 행렬곱에서 한 번 읽은 값을 여러 칸에 쓰는 법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "결과 한 칸을 채운 뒤 어디에 같은 수를 다시 쓸까?" },
        { id: "naive", title: "스레드마다 한 칸씩 계산하면 같은 수를 몇 번 읽을까?" },
        { id: "tiled", title: "한 조각을 함께 읽고 다음 조각으로 넘어간다" },
        { id: "performance", title: "답을 확인한 다음 같은 구간에서 시간과 전송량을 잰다" },
        { id: "release-gate", title: "실제 입력에서 빠른 타일 크기를 고른다" },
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
      title: "호퍼 GPU에서 행렬 조각을 옮기고 함께 계산하는 과정",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "다음 조각을 옮기는 동안 지금 조각을 계산한다" },
        { id: "sm-structure", title: "워프가 어떤 값을 기다리는지 확인한다" },
        { id: "tma", title: "한 스레드가 복사를 맡기고 네 워프가 계산한다" },
        { id: "cluster", title: "여러 블록이 공유 메모리를 나눠 쓸 때는 범위가 정해져 있다" },
        { id: "transformer-engine", title: "FP8로 바꿀 때 수치 범위와 모델 품질을 함께 확인한다" },
        { id: "release-gate", title: "지원하지 않는 장치의 대체 경로까지 확인한 뒤 채택한다" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-arch-hopper"),
    },
    {
      slug: "warp-specialization-and-async-pipelines",
      title: "워프 역할을 나눠 복사와 계산을 겹치는 법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "warp-specialization", title: "한쪽이 다음 입력을 가져오는 동안 다른 쪽이 계산한다" },
        { id: "async-copy", title: "cp.async와 TMA는 입력을 공유 메모리로 바로 옮긴다" },
        { id: "warpgroup-wgmma", title: "워프 네 개가 wgmma 명령 하나를 함께 실행한다" },
        { id: "stage-pipeline", title: "계산 한 번에 0.3µs가 걸리면 입력을 몇 벌 미리 가져올까" },
        { id: "mbarrier-handshake", title: "입력이 다 왔을 때와 다 읽었을 때 한 번씩 알린다" },
        { id: "software-pipelining", title: "입력을 처음 기다린 뒤에는 어떤 간격으로 계산할까" },
        {
          id: "evidence",
          title: "명령 규격과 커널의 선택, 예제로 가정한 시간을 구분한다",
          subsections: [
            { id: "paper-ptx-isa-async", title: "PTX의 비동기 복사와 행렬 연산 규격" },
            { id: "paper-cuda-tma-guide", title: "CUDA에서 TMA를 쓰는 순서" },
            { id: "source-cutlass-warpspecialized", title: "CUTLASS의 호퍼용 실행 코드" },
            { id: "paper-flashattention-3", title: "플래시어텐션 3 논문" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/warp-specialization-and-async-pipelines"),
    },
    {
      slug: "gpu-data-movement-optimization",
      title: "GPU가 값을 덜 옮기고 이동과 계산을 겹치는 방법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "data-movement", title: "8KiB짜리 조각을 옮기는 데 얼마나 걸릴까" },
        { id: "global-to-shared", title: "공유 메모리에 한 번 옮겨 두면 여러 워프가 나눠 쓴다" },
        { id: "shared-to-register", title: "워프가 4KiB를 읽는 명령을 32번에서 8번으로 줄인다" },
        { id: "round-trip", title: "행렬을 한 번만 쓰면 출력 전송량이 160MiB에서 32MiB로 준다" },
        { id: "prefetching", title: "언제 쓸지 알면 먼저 요청할 수 있다" },
        { id: "overlap", title: "타일 100개를 읽으며 계산하면 왜 120.8µs가 걸릴까" },
        { id: "evidence", title: "사양으로 계산한 시간과 실제 시간은 어떻게 다를까" },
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
      title: "워프 대기 표본과 명령 발행률로 병목을 찾는 법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "sampling", title: "워프가 8개인데 왜 명령을 내보내지 못할까?" },
        { id: "stall-taxonomy", title: "표본 100개를 워프가 기다린 대상에 따라 나눈다" },
        { id: "scoreboard-barrier", title: "읽은 값을 기다릴 때와 다른 워프를 기다릴 때" },
        { id: "eligible-issue-slot", title: "발행 후보가 평균 한 개여도 절반의 클록이 빌 수 있다" },
        { id: "sm-utilization", title: "SM에서 일한 시간과 명령을 낸 시간을 구분한다" },
        { id: "reading-procedure", title: "발행 기회가 빈 까닭을 찾고 명령 하나를 바꿔 다시 잰다" },
        {
          id: "evidence",
          title: "표본을 수집하는 방법과 예제에 둔 가정",
          subsections: [
            { id: "paper-nsight-compute-warp-sampling", title: "Nsight Compute의 워프 표본과 상태 분류" },
            { id: "paper-cuda-best-practices-profiling", title: "CUDA 권장 지침의 측정 순서" },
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
      title: "커널 세 개를 합치면 요청량이 192MiB에서 64MiB로 줄어드는 이유",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "커널 세 개를 하나로 합치면 중간값은 어디에 남을까" },
        { id: "small-fusion", title: "같은 원소를 이어서 계산할 때 무엇을 아낄까" },
        { id: "megakernel", title: "레지스터가 더 필요하면 몇 블록까지 함께 일할 수 있을까" },
        { id: "flash-attention", title: "플래시어텐션은 큰 행렬을 통째로 저장하지 않고 계산한다" },
        { id: "kernel-stack", title: "어느 부분을 직접 정하고 어디까지 컴파일러에 맡길까" },
        { id: "release-gate", title: "정답이 맞는 세 구현을 같은 조건에서 비교한다" },
      ],
      component: () => import("@/pages/articles/gpu/cuda-kernel-fusion"),
    },
    {
      slug: "cutlass-gemm-hierarchy-and-cute-layouts",
      title: "CUTLASS로 행렬곱을 나누고 CuTe로 각자의 몫을 찾는 법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "512행 640열의 결과를 스레드 블록 20개에 나눠 준다" },
        { id: "tile-hierarchy", title: "한 블록의 일을 워프 네 개와 행렬 명령으로 나눈다" },
        { id: "mainloop-epilogue", title: "입력을 여덟 번 나눠 더한 뒤 결과를 써 넣는다" },
        { id: "cute-layout", title: "CuTe는 좌표와 간격을 곱해 저장 위치를 구한다" },
        { id: "tv-partition", title: "스레드 번호와 값 번호로 한 스레드의 몫을 찾는다" },
        { id: "swizzle", title: "같은 열을 함께 읽는 여덟 행을 서로 다른 뱅크에 놓는다" },
        {
          id: "evidence",
          title: "명령 규격과 예제에 둔 수치를 구분한다",
          subsections: [
            { id: "paper-cutlass-efficient-gemm", title: "CUTLASS의 행렬곱과 이중 버퍼" },
            { id: "paper-cute-layout-docs", title: "CuTe의 좌표 함수와 레이아웃 연산" },
            { id: "source-cute-mma-traits", title: "행렬 명령의 배치와 스위즐 소스" },
            { id: "source-ptx-mma-fragment", title: "PTX의 m16n8k16 레인별 배치" },
            { id: "paper-evt", title: "에필로그 방문자 트리 논문" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/cutlass-gemm-hierarchy-and-cute-layouts"),
    },
    {
      slug: "cutlass-collectives-and-tile-schedulers",
      title: "CUTLASS에서 타일 20개를 블록 8개에 나누는 법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "타일 20개를 블록 8개에 어떻게 나눌까" },
        { id: "collectives", title: "컬렉티브는 입력을 옮기고 부분합을 쌓아 결과를 쓴다" },
        { id: "pipeline-stages", title: "입력 한 벌이 32KiB라면 몇 벌을 미리 담을까" },
        { id: "tile-scheduler", title: "블록 8개가 타일을 하나씩 맡으면 마지막에 네 자리가 빈다" },
        { id: "stream-k", title: "Stream-K로 계산 80회를 나누면 블록마다 10회씩 맡는다" },
        { id: "cluster-multicast", title: "이웃한 두 블록에 같은 B를 한 번에 보낸다" },
        { id: "autotuning", title: "같은 크기의 행렬로 후보 커널을 비교한다" },
        {
          id: "evidence",
          title: "논문에서 잰 속도와 예제에서 센 빈자리를 구분한다",
          subsections: [
            { id: "paper-stream-k", title: "Stream-K의 일 배정 방법" },
            { id: "paper-cutlass-gemm-api", title: "CUTLASS 행렬곱 API 3.x" },
            { id: "source-cutlass-tile-scheduler", title: "타일 배정과 버퍼 단계 계산 소스" },
            { id: "paper-hopper-tuning-guide", title: "호퍼 조정 안내서" },
            { id: "source-cutlass-profiler", title: "CUTLASS 프로파일러" },
            { id: "source-blackwell-clc", title: "블랙웰의 클러스터 실행 제어" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/cutlass-collectives-and-tile-schedulers"),
    },
    {
      slug: "triton-kernel-programming-and-compiler",
      title: "트라이튼에서 원소를 묶고 실행 설정을 고르는 방법",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "block-program", title: "원소 98,432개를 나누면 마지막 묶음에는 몇 개가 남을까" },
        { id: "launch-and-autotune", title: "워프 수와 미리 읽을 단계 수는 어떻게 고를까" },
        { id: "jit-specialization", title: "같은 설정으로 컴파일한 코드를 언제 다시 쓸 수 있을까" },
        { id: "compiler-pipeline", title: "한 묶음의 값을 어느 스레드가 읽을지 누가 정할까" },
        { id: "tradeoff", title: "트라이튼과 CUDA에서 개발자가 직접 정할 일은 무엇일까" },
        {
          id: "evidence",
          title: "2019년 논문과 지금의 구현은 어디서 달라졌을까",
          subsections: [
            { id: "paper-triton-mapl", title: "틸릿과 쿵, 콕스의 2019년 트라이튼 논문" },
            { id: "doc-triton-programming-guide", title: "트라이튼 공식 문서와 예제" },
            { id: "source-triton-jit-runtime", title: "jit.py와 엔비디아용 compiler.py" },
            { id: "doc-mlir", title: "LLVM 프로젝트의 MLIR" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/triton-kernel-programming-and-compiler"),
    },
    {
      slug: "cuda-persistent-kernels",
      title: "상주 커널은 남은 작업을 어떻게 나눠 맡을까",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "overview", title: "작업을 마친 블록이 대기열에서 다음 일을 받는다" },
        { id: "worker-residency", title: "최대 16개까지 올릴 수 있는데 왜 4개만 띄울까" },
        { id: "queue-progress", title: "평균 처리율에 여유가 있어도 16칸이 넘칠 수 있다" },
        { id: "work-assignment", title: "같은 여덟 작업이 배분에 따라 16ms 또는 9ms 걸린다" },
        { id: "shutdown", title: "결과를 먼저 쓰고 마지막 블록까지 끝났는지 확인한다" },
        { id: "release-gate", title: "더 빨리 끝나더라도 빠진 작업이나 멈춘 블록이 있는지 본다" },
      ],
      component: () => import("@/pages/articles/gpu/cuda-persistent-kernels"),
    },
    {
      slug: "megakernel-design-tradeoffs",
      title: "메가커널은 어디까지 합치는 편이 빠를까",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "problem", title: "짧은 커널을 백 번 부르면 얼마나 기다릴까" },
        { id: "global-scheduling", title: "빈 SM에 다음 연산의 작업을 넣는다" },
        { id: "task-loop", title: "다음 작업은 어떤 완료 신호를 기다릴까" },
        { id: "resource-sharing", title: "가장 큰 작업이 레지스터 수를 정한다" },
        { id: "code-footprint", title: "작업이 바뀌면 명령어도 다시 읽어야 할까" },
        { id: "graph-vs-megakernel", title: "어느 경계를 남기는 편이 빠를까" },
        {
          id: "evidence",
          title: "어느 장치에서 누가 잰 값일까",
          subsections: [
            { id: "paper-mpk-megakernel-compiler", title: "MPK의 연산 분할과 작업 배정" },
            { id: "paper-hazy-no-bubbles", title: "헤이지 리서치의 Llama-1B 실험" },
            { id: "paper-flashattention-3", title: "플래시어텐션 3의 워프 그룹 동기화" },
            { id: "paper-cuda-cooperative-groups", title: "CUDA의 격자 동기화 조건" },
            { id: "paper-dissecting-volta", title: "볼타의 명령어 캐시 측정" },
          ],
        },
      ],
      component: () => import("@/pages/articles/gpu/megakernel-design-tradeoffs"),
    },
    {
      slug: "cfd-finite-volume-gpu",
      title: "유한체적법으로 유체의 흐름을 계산할 때 GPU는 어디서 기다릴까",
      subcategory: "gpu-fundamentals",
      sections: [
        { id: "conservation", title: "두 번째 칸에서 빠진 질량은 어디로 갈까" },
        { id: "finite-volume", title: "같은 면을 지난 양을 한쪽에서 빼고 다른 쪽에 더한다" },
        { id: "time-step", title: "10µs 동안 파동은 몇 칸을 갈까" },
        { id: "gpu-mapping", title: "연속해서 저장한 값을 왜 띄엄띄엄 읽을까" },
        { id: "verification", title: "잔차가 줄어들면 정답에 가까워졌을까" },
      ],
      component: () => import("@/pages/articles/gpu/cfd-finite-volume-gpu"),
    },
    {
      slug: "msm-ntt",
      title: "MSM과 NTT는 GPU에서 각각 무엇을 기다릴까",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "GPU에서 두 계산은 각각 무엇을 기다릴까" },
        { id: "workload-contract", title: "같은 증명 요청인지 어떻게 확인할까" },
        { id: "parallel-frontier", title: "같은 통에 쓰는 일과 앞 단계의 값을 읽는 일" },
        { id: "residency-budget", title: "어떤 값이 동시에 GPU에 있어야 할까" },
        { id: "release-gate", title: "같은 답을 얻는 데 전체 시간이 얼마나 걸릴까" },
      ],
      component: () => import("@/pages/articles/blockchain/msm-ntt"),
    },
    {
      slug: "filecoin-gpu-proofs",
      title: "파일코인 증명을 GPU로 가속할 때 무엇을 확인할까",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "GPU가 네 배 빨라지면 전체 시간은 얼마나 줄까" },
        { id: "phase-chain", title: "다음 단계로 무엇을 넘길까" },
        { id: "parameter-binding", title: "32GiB용이라는 표시만 보고 캐시를 써도 될까" },
        { id: "accelerator-split", title: "GPU에 맡긴 비중이 전체 속도를 정한다" },
        { id: "release-gate", title: "검증을 마치고 다시 시도할 시간까지 남을까" },
      ],
      component: () =>
        import("@/pages/articles/blockchain/filecoin-gpu-proofs"),
    },
    // ── ZK GPU 심화 ──
    {
      slug: "ec-gpu-ops",
      title: "GPU로 타원곡선의 점을 더하고 결과를 확인하는 법",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "6번 작업이 맡은 점은 어디에 더할까" },
        { id: "field-layout", title: "한 작업이 정수의 모든 자리를 맡는다" },
        { id: "fp-montgomery", title: "첫 자리의 올림이 다음 자리의 값을 바꾼다" },
        { id: "point-ops", title: "같은 점도 세 좌표의 값이 달라질 수 있다" },
        { id: "msm-mapping", title: "작업 번호 6은 왜 42번 통부터 쓸까" },
        { id: "release-gate", title: "정답을 확인한 뒤 어느 구간의 속도를 잴까" },
      ],
      component: () => import("@/pages/articles/gpu/ec-gpu-ops"),
    },
    {
      slug: "msm-gpu-impl",
      title: "GPU에서 여러 점을 더할 때 통을 나누는 법",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "한 통에 여러 점이 모이면 누가 더할까" },
        { id: "work-plan", title: "13비트를 네 비트씩 읽으면 마지막에 한 비트가 남는다" },
        { id: "bucket-ownership", title: "통을 두 벌로 나누면 얼마나 더 필요할까" },
        { id: "reduction", title: "세 번째 통이 합에 세 번 들어가는 이유" },
        { id: "release-gate", title: "커널이 2ms라면 전체도 다섯 배 빨라질까" },
      ],
      component: () => import("@/pages/articles/gpu/msm-gpu-impl"),
    },
    {
      slug: "ntt-gpu-impl",
      title: "GPU에서 수론적 변환의 배열 순서를 맞추는 법",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "원소 수는 같은데 왜 답이 다를까" },
        { id: "stage-tile", title: "3번 스레드는 왜 5번과 7번을 읽을까" },
        { id: "twiddle-contract", title: "두 번째 입력에 어떤 값을 곱할까" },
        { id: "permutation-plan", title: "3번과 6번은 언제 자리를 바꿀까" },
        { id: "release-gate", title: "여덟 칸을 세 번 읽고 쓰면 몇 바이트가 필요할까" },
      ],
      component: () => import("@/pages/articles/gpu/ntt-gpu-impl"),
    },
    {
      slug: "gpu-proof-pipeline",
      title: "그로스16과 플롱크에서 GPU 작업을 잇는 순서",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "앞 계산이 끝나도 다음 작업을 기다리는 이유" },
        { id: "stage-dag", title: "다음 작업을 대기열에 넣어도 될까" },
        { id: "buffer-liveness", title: "버퍼 세 개가 총 18GB인데 왜 14GB만 겹칠까" },
        { id: "overlap", title: "동시에 시작한 두 작업 중 어느 쪽을 기다릴까" },
        { id: "release-gate", title: "검증을 통과한 증명은 시간당 몇 개일까" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-proof-pipeline"),
    },
    {
      slug: "icicle-framework",
      title: "ICICLE: backend·memory·primitive runtime contract",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "호출이 돌아오면 결과를 바로 읽어도 될까" },
        { id: "backend-dispatch", title: "CUDA를 설치했어도 호출이 실패하는 이유" },
        { id: "memory-stream", title: "2ms 전송과 5ms 계산 뒤에도 1ms가 더 필요하다" },
        { id: "primitive-config", title: "같은 입력 바이트가 다른 작업이 되는 경우" },
        { id: "release-gate", title: "전체 시간이 12ms에서 9ms로 줄면 몇 배일까" },
      ],
      component: () => import("@/pages/articles/gpu/icicle-framework"),
    },
    {
      slug: "poseidon-gpu",
      title: "GPU에서 포세이돈 해시와 머클 트리의 결과를 확인하는 법",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "같은 잎에서 시작했는데 왜 뿌리값이 다를까" },
        { id: "parameter-artifact", title: "같은 계산인지 확인하려면 무엇을 기록할까" },
        { id: "round-kernel", title: "상수를 더하고 거듭제곱한 뒤 행렬로 섞는다" },
        { id: "batch-tree", title: "잎이 여덟 개면 어느 층에서 네 작업이 생길까" },
        { id: "release-gate", title: "1,024개 중 네 개가 틀리면 몇 개를 셀까" },
      ],
      component: () => import("@/pages/articles/gpu/poseidon-gpu"),
    },
    {
      slug: "poly-ops-gpu",
      title: "GPU 다항식 연산에서 계수와 지점별 값을 구분하는 법",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "배열의 첫 숫자는 상수항일까, 첫 지점의 값일까" },
        { id: "form-domain", title: "같은 자리의 숫자끼리 곱하면 무엇이 나올까" },
        { id: "coset-plan", title: "계수 (1, 2)가 (1, 6)으로 바뀌는 이유" },
        { id: "recurrence-map", title: "다음 계수를 더하기 전에 어떤 값이 필요할까" },
        { id: "release-gate", title: "계산이 맞은 원소만 세면 초당 몇 개일까" },
      ],
      component: () => import("@/pages/articles/gpu/poly-ops-gpu"),
    },
    {
      slug: "kzg-gpu",
      title: "GPU의 KZG 커밋과 증명을 같은 요청에서 검증하는 법",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "계수가 여덟 개면 어떤 공개 자료가 필요할까" },
        { id: "srs-residency", title: "기준점이 768바이트인데 왜 6,560바이트가 필요할까" },
        { id: "commit-job", title: "왜 계수와 기준점의 번호를 맞춰야 할까" },
        { id: "opening-dag", title: "검증이 끝날 때까지 어떤 기록을 함께 보관할까" },
        { id: "release-gate", title: "MSM이 1ms여도 전체는 왜 8ms 이상일까" },
      ],
      component: () => import("@/pages/articles/gpu/kzg-gpu"),
    },
    {
      slug: "ec-gpu-gen",
      title: "ec-gpu-gen이 CUDA와 OpenCL 커널을 만드는 과정",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "같은 수가 CUDA에서는 여덟 칸, OpenCL에서는 네 칸인 이유" },
        { id: "parameter-contract", title: "러스트가 넘긴 값과 생성기가 계산한 값을 구분한다" },
        { id: "codegen", title: "세 연산이 같은 유한체를 쓰면 몇 번 등록할까" },
        { id: "artifact-lifecycle", title: "같은 실행 파일로 시작해도 장치 코드가 달라지는 이유" },
        { id: "runtime-dispatch", title: "같은 함수로 불러도 장치마다 결과를 대조한다" },
        { id: "release-gate", title: "생성한 코드로 만든 증명이 검증을 통과했을까" },
      ],
      component: () => import("@/pages/articles/gpu/ec-gpu-gen"),
    },
    {
      slug: "rapidsnark-gpu",
      title: "래피드스나크의 CPU 계산과 GPU를 연결하는 제안",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "CPU가 18ms 걸린 일을 GPU에 맡기면 얼마나 줄어들까" },
        { id: "input-contract", title: "두 파일이 같은 회로에 쓰이는지 어떻게 확인할까" },
        { id: "cpu-stage-map", title: "두 스레드가 같은 칸에 더하면 어떤 값이 남을까" },
        { id: "gpu-boundary", title: "대기 시간이 4ms에서 10ms로 늘면 어느 쪽이 빠를까" },
        { id: "release-gate", title: "100건이 승인됐으면 GPU도 100건을 처리했을까" },
      ],
      component: () => import("@/pages/articles/gpu/rapidsnark-gpu"),
    },
    {
      slug: "gpu-witness-gen",
      title: "증인 값을 GPU로 계산할 때 지켜야 할 순서",
      subcategory: "zk-acceleration",
      sections: [
        { id: "overview", title: "입력 3에서 72를 얻으려면 어떤 계산부터 할까" },
        { id: "dataflow-dag", title: "어떤 값이 먼저 나와야 곱셈을 시작할 수 있을까" },
        { id: "frontier-schedule", title: "연산 여덟 개를 넷이 맡아도 왜 세 단계 이상일까" },
        { id: "residency-plan", title: "계산이 끝난 뒤에도 어떤 값을 남겨야 할까" },
        { id: "release-gate", title: "100개 중 두 개가 검증에 실패하면 처리량은 얼마일까" },
      ],
      component: () => import("@/pages/articles/gpu/gpu-witness-gen"),
    },
    {
      slug: "gemmini-pe-mac-dataflow",
      title: "제미니 한 칸에서 중간 합을 남길 때와 가중치를 남길 때",
      subcategory: "accelerator-design",
      sections: [
        { id: "problem", title: "중간 합 21에 3과 7의 곱을 더하면 42가 된다" },
        { id: "mac-unit", title: "입력 11과 2, 5가 MacUnit에서 21이 되는 과정" },
        { id: "dataflow", title: "중간 합을 남길 때와 가중치 5를 남길 때" },
        { id: "double-buffer", title: "출력할 때 c1과 c2는 어떤 일을 나눠 맡을까" },
        { id: "build", title: "소프트웨어와 시뮬레이터는 따로 준비한다" },
        { id: "boundary", title: "한 칸의 곱셈 누산이 어떻게 행렬곱으로 이어질까" },
        { id: "paper-gemmini", title: "제미니 논문과 실제 배선은 각각 무엇을 보여 줄까" },
      ],
      component: () => import("@/pages/articles/gpu/gemmini-pe-mac-dataflow"),
    },
  ],
};

export default gpu;
