import type { AiInfrastructureArticleData } from "./Article";
import {
  b300BlueprintDepth,
  commissioningAcceptanceDepth,
  rackPowerCoolingDepth,
  schedulerChoiceDepth,
  softwareCompatibilityDepth,
  storageIoDepth,
} from "./depthData";

export const b300BlueprintData: AiInfrastructureArticleData = {
  engineeringDepth: b300BlueprintDepth,
  architectureMap: {
    title: "128 GPU 주문은 서버 16대가 아니라 여섯 경로의 계약이다",
    answer: "워크로드가 언제 끝났다고 볼지에서 출발해 노드 안 scale-up, 노드 사이 scale-out, 저장·서비스, 관리, 전력·냉각을 따로 설계한 뒤 마지막 검수 영수증에서 다시 합친다.",
    workload: {
      label: "워크로드 계약",
      detail: "model revision·precision·context·batch·완료 시간·p99·복구 목표",
    },
    compute: {
      label: "16 × 8-GPU B300 노드",
      inventory: "128 GPU · 36.864TB 분산 HBM · 최소 32TB host memory",
      scaleUp: "노드마다 8 GPU를 NVLink·NVSwitch로 연결",
    },
    fabrics: [
      {
        name: "동서 compute fabric",
        link: "노드당 ConnectX-8 8개 · 전체 128개",
        destination: "16노드 collective·분산 학습",
        boundary: "800Gb/s는 adapter 상한일 뿐이고, 실제 경로는 plane(서로 독립으로 도는 compute 망 한 벌)·switch·optic·blocking ratio가 정한다.",
      },
      {
        name: "북남 storage·service",
        link: "HGX 기준 후보 1 DPU/node · DGX 완제품 2 DPU/node",
        destination: "공유 저장소·사용자 요청·tenant 경계",
        boundary: "HGX 권장안과 DGX 실물 수량을 섞지 않고, 선택한 OEM BOM으로 다시 센다.",
      },
      {
        name: "OOB management",
        link: "BMC 1GbE·별도 control plane",
        destination: "전원·firmware·복구·scheduler 관리",
        boundary: "서비스 망이 막혀도 장비는 고칠 수 있어야 하므로 data traffic과 장애 영역을 나눈다.",
      },
    ],
    facility: {
      label: "시설 경계 · rack·power·cooling·cable reach",
      detail: "DGX B300 16대의 system max를 더하면 16×15kW=240kW인데, 스위치·스토리지·냉각·전력 이중화와 여유를 더하기 전의 장비 상한 합계라서 site survey를 대신하지 않는다.",
    },
    receipts: [
      "inventory: GPU 128/128·NIC topology·firmware revision",
      "network: 1→2→4→16노드 NCCL transport·bandwidth·p99",
      "storage: 8TB checkpoint를 목표 120초 안에 저장·복구",
      "facility·operations: A/B feed·열 제거·node drain·repair·return",
    ],
  },
  formulas: [
    {
      section: "case",
      content: {
        question: "GPU 128개를 8-GPU 노드로 구성하면 연산 노드는 몇 대 필요할까?",
        idea: "전체 GPU 수를 노드당 GPU 수로 나누면 되는데, GPU가 몇 장만 남아도 물리 노드는 한 대가 더 필요해서 일반식에서는 올림한다.",
        formula: String.raw`N_{\mathrm{node}}=\left\lceil\frac{N_{\mathrm{GPU}}}{G_{\mathrm{node}}}\right\rceil=\left\lceil\frac{128}{8}\right\rceil=16`,
        annotatedFormula: String.raw`\underbrace{N_{\mathrm{node}}}_{\text{필요한 연산 노드}}=\left\lceil\frac{\overbrace{N_{\mathrm{GPU}}}^{\text{전체 GPU}}}{\underbrace{G_{\mathrm{node}}}_{\text{노드당 GPU}}}\right\rceil=\left\lceil\frac{128}{8}\right\rceil=16`, mobileFormula: String.raw`\begin{gathered}\underbrace{N_{\mathrm{node}}}_{\substack{\text{필요한}\\[2pt]\text{연산 노드}}}=\left\lceil\frac{\overbrace{N_{\mathrm{GPU}}}^{\text{전체 GPU}}}{\underbrace{G_{\mathrm{node}}}_{\substack{\text{노드당}\\[2pt]\text{GPU}}}}\right\rceil\\[8pt]=\left\lceil\frac{128}{8}\right\rceil=16\end{gathered}`,
        operations: [
          { expression: String.raw`\frac{128}{8}=16`, annotation: "전체 GPU를 노드 한 대의 GPU 수로 나눈 값" },
          { expression: String.raw`\left\lceil 16\right\rceil=16`, annotation: "분수 노드는 설치할 수 없으니 노드 단위로 올림" },
        ],
        terms: [
          { symbol: String.raw`N_{\mathrm{node}}`, name: "연산 노드 수", description: "GPU 서버로 실제 설치할 최소 대수" },
          { symbol: String.raw`N_{\mathrm{GPU}}`, name: "전체 GPU 수", description: "이 사례에서 사업 조건으로 주어진 128개" },
          { symbol: String.raw`G_{\mathrm{node}}`, name: "노드당 GPU 수", description: "선택한 기준 구성에서는 8개" },
        ],
        assumptions: ["모든 연산 노드는 같은 8-GPU 구성이다.", "예비 노드와 유지보수 여유분은 이 최소 수량에 넣지 않는다."],
        interpretation: "연산 노드는 최소 16대다. 다만 스위치·스토리지·예비품·랙 수량까지 이 계산 하나로 정해지지는 않는다.",
      },
    },
  ],
  sections: [
    { id: "overview", level: "S", title: "1. B300 128개, 주문만 먼저 도착했다", bridge: "장비 이름과 수량은 있는데 성공 조건이 비어 있다. 무엇부터 물어야 설계를 시작할 수 있을까?", paragraphs: [
      "(가정) 고객이 ‘싱가포르에 B300 128개를 설치해 달라’고 요청했다. 견적 일정까지 잡혔는데도 어떤 모델을 언제까지 학습할지, 128개를 한 작업이 함께 쓸지, 64개로 먼저 가동할 수 있는지, 장애가 난 뒤 몇 시간 안에 돌아와야 하는지는 어디에도 적혀 있지 않다.",
      "이대로 서버 16대와 스위치 수부터 적어도 그럴듯한 장비 목록은 나오지만, 저장 처리량·포트 수·랙 전력·냉각·검수 기준은 전부 빈칸이다. 그래서 여기서는 ‘128개’라는 주문이 고객의 완료 조건을 거쳐 발주할 수 있는 구성으로 바뀌는 순서만 따라가 본다.",
    ] },
    { id: "black-box", level: "B", title: "2. 요구사항은 여섯 설계 원장으로 내려간다", bridge: "숫자로 바꾼 목표는 담당자가 서로 다른 여러 설계로 흘러간다.", paragraphs: [
      "들어오는 것은 모델과 데이터, 목표 완료 시간, 사용자 수, 가용성, 예산, 확장 시점이다. 나가는 것은 여섯 가지로, 연산 노드와 노드 사이 통신, 데이터 이동, 랙 전력과 열 제거, 운영 소프트웨어, 구축·검수 항목이다.",
      "어느 한 원장만 먼저 확정하면 나머지가 따라오지 못할 수 있다. 노드 수 하나를 늘려도 통신 포트와 케이블, 저장 처리량, 랙 수와 전력이 같이 늘어나기 때문이며, 그래서 결정마다 입력 근거와 아직 모르는 값을 함께 적어 둬야 한다.",
    ] },
    { id: "case", level: "0", title: "3. GPU 128개는 8개짜리 노드 16대", bridge: "설치 단위가 정해지면 메모리·망·시설 수량을 그 단위에서 검산할 수 있다.", paragraphs: [
      "(가정) B300 GPU 128개를 GPU 8개짜리 노드로 묶으면 16노드가 된다. 공개 HGX B300 기준인 GPU당 288GB를 대입하면 노드당 약 2.3TB, 전체 HBM은 36,864GB인데, 모델 하나가 쓸 수 있는 연속 메모리가 아니라 128개 장치에 나뉜 총량이다.",
      "노드마다 동서 통신용 ConnectX-8을 8개 두면 동서 어댑터는 128개이고, 북남 트래픽용 DPU를 노드당 하나 두면 16개다. 어디까지나 기준 구성을 펼친 수량이라서, 실제 OEM 섀시·스위치·케이블 BOM은 선택한 토폴로지와 포트 분할 방식에 맞춰 다시 확정한다.",
    ] },
    { id: "picture", level: "1", title: "4. 학습이냐 추론이냐, 갈리는 망 구성", bridge: "같은 16노드라도 워크로드가 다르면 중요한 통로가 다르다.", paragraphs: [
      "학습 작업 하나가 16노드에 걸치면 노드 사이 집단 통신이 자주 일어나니 동서 통신망의 지연·처리량·무손실 동작이 먼저다. 반대로 서로 독립인 추론 복제본만 올린다면 모든 노드가 촘촘하게 통신할 일이 줄어들어, 북남 요청과 저장 경로가 더 중요해질 수 있다.",
      "둘을 섞어 쓴다면 망 하나를 모든 트래픽이 함께 쓸지, 계산·저장·관리 경로를 나눌지 정해야 한다. 나누면 장애와 혼잡이 번지는 범위는 줄지만 스위치·광모듈·운영 대상이 늘어난다.",
    ] },
    { id: "need", level: "2", title: "5. 결정과 미확정을 한 표에서 가르기", bridge: "구성 선택은 서로 얽혀 있다. 혼자 정한 숫자를 설계 근거로 바꾸려면 최소한의 장치가 필요하다.", paragraphs: [
      "요구사항표는 행마다 값, 출처, 담당자, 결정일, 변경 조건을 갖는다. ‘GPU 128개’가 사업 조건으로 고정됐어도 워크로드 근거는 미확정으로 남겨 둘 수 있는데, 모르는 값을 아는 척하지 않는 대신 어느 시험으로 닫을지까지 적는다.",
      "정석 절차를 밟지 않고 이미 내려진 결정을 검토할 때 이 표는 더 쓸모가 있다. 공개 사양과 별도 가정으로 다시 검토한 안이라고 밝혀 두면 당시의 결정과 지금의 검토가 섞이지 않는다.",
    ] },
    { id: "names", level: "3", title: "6. 기준 구성과 BOM", bridge: "근거를 적는 표 다음에는 제안서에 실리는 두 산출물의 범위를 분명히 해야 한다.", paragraphs: [
      "요구사항에 맞춰 반복해 쓰는 표준 묶음을 기준 구성(reference architecture)이라고 부른다. 장비·수량·부품 번호·라이선스·케이블·예비품을 발주할 수 있는 행으로 펼친 목록은 자재 명세서(Bill of Materials, BOM)다.",
      "기준 구성은 설계의 출발점이지 고객 현장에 맞춰 끝낸 설계가 아니다. BOM 역시 서버 수만 적는 표가 아니어서 광모듈 양 끝, 케이블 길이, 랙 부속, 전원 연결, 지원 기간, 설치 서비스까지 빠짐없이 닫아야 한다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 고객 질문이 납품할 구성이 되기까지", bridge: "이름이 정해졌으니 고객의 질문 하나가 BOM과 검수 기준으로 바뀌는 길을 따라가 본다.", paragraphs: [
      "처음 묻는 것은 학습인지 추론인지, 모델 크기와 정밀도, 데이터량, 목표 완료 시간, 동시성이다. MoE 모델이라면 전체 가중치와 token당 활성 가중치를 따로 적는데, 앞의 값은 저장·장치 상주량을 움직이고 뒤의 값은 계산·expert 통신량을 움직일 뿐 어느 쪽도 context·batch·runtime state를 대신하지 못한다.",
      "그다음에는 8-GPU 노드 한 대를 실측하고, 16노드로 가면 계산·통신·I/O가 어떻게 늘어나는지 검증한다. BOM의 모든 행은 요구사항과 시험 항목에 잇는다. Logic·HBM·package·NIC·전력 가운데 하나가 늦어지면 어느 시험이 막히는지까지 적어야, ‘보통 필요해서’ 넣은 장비 목록이 납품 계획이 된다.",
    ] },
    { id: "source", level: "5", title: "8. 공개 B300 기준 구성에 수량 대입", bridge: "절차가 섰으니 NVIDIA 공개 기준 구성의 한 노드 사양을 16배로 펼쳐 보자.", paragraphs: [
      "NVIDIA HGX AI Factory 문서가 B300 노드 한 대에 두는 것은 GPU 8개, 동서용 ConnectX-8 8개, 북남용 BlueField-3 한 개, 최소 2TB 시스템 메모리다. 16노드로 곱하면 GPU 128개, 동서 어댑터 128개, DPU 16개, 시스템 메모리 최소 32TB가 기준선이 된다.",
      "다만 DGX B300 완제품은 user guide 기준으로 dual-port BlueField-3 DPU를 2장(2×400Gb/s) 싣기 때문에, DGX로 사면 DPU가 32개가 되어 HGX 권장안과 어긋난다.",
      "이렇게 대입해 보면 빠진 수량을 찾기 시작할 수 있고, 모델 이름도 같은 식으로 검증한다. 실제 GLM-5.3-Flash의 320B total·18B active와 교육 과정의 25.7M 축소 모델은 구조를 배울 때는 이어지지만 memory·성능 실측까지 같지는 않다. 32·64·128노드용 공식 스위치 표 역시 16노드용으로 단순히 절반 내지 않고, 포트와 이중화, 확장 단위를 따져 다시 설계한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 128개와 256개 사이의 확장 경계", bridge: "16노드 기준선 위에서, 처음부터 32노드까지 열어 둔다면 무엇을 미리 사야 할까?", paragraphs: [
      "같은 8-GPU 기준이면 GPU 256개는 32노드다. 서버는 두 배가 되어도 스위치는 포트와 이중화 단위 때문에 정확히 두 배가 아닐 수 있다. 한편 랙 공간·배전·냉각수·케이블 트레이는 나중에 늘리기 어려우므로 처음에 여유를 둘 값어치가 크다.",
      "그렇다고 스위치·스토리지·라이선스까지 전부 첫날 32노드 크기로 사면 놀고 있는 자본이 생긴다. 그래서 첫 단계는 따로 검수를 마칠 수 있고 두 번째 단계는 교체 없이 늘릴 수 있는 최소 공통 기반을 제안해야 한다.",
    ] },
    { id: "limits", level: "7", title: "10. 실제 벤더 견적은 아닌 설계", bridge: "확장안까지 나왔어도 공개 사례가 대신할 수 없는 현장 결정은 남는다.", paragraphs: [
      "여기서 한 16노드 계산은 공개 HGX 기준에 설명용 가정을 얹은 역설계다. DGX인지 OEM HGX인지, Ethernet인지 InfiniBand인지, 공랭인지 액랭인지가 확정돼야 비로소 부품 번호·가격·납기·지원 범위가 나온다.",
      "검토 결과는 ‘B300 128개 설계’처럼 뭉뚱그려 적지 않는다. 확정된 요구사항과, 가정을 얹어 만든 BOM 검토안을 갈라 적어야 어디까지가 근거 있는 판단이고 어디부터가 확인할 값인지 읽는 쪽이 알 수 있다.",
    ] },
  ],
  overviewFlow: { title: "고객 목표가 납품 구성으로 내려가는 경로", steps: [
    { actor: "업무 목표", movement: "완료 시간·동시성·데이터·확장·복구를 숫자로 적는다.", receives: "검증 가능한 요구사항" },
    { actor: "통합 설계", movement: "연산·통신·저장·시설·운영을 같은 가정 위에 맞춘다.", receives: "16노드 기준 구성" },
    { actor: "납품 계약", movement: "부품마다 시험 항목을 잇는다.", receives: "BOM과 acceptance 기준" },
  ] },
  numericCase: { title: "GPU 128개를 설치 단위로 펼치기", steps: [
    { label: "연산 노드", value: "16대", detail: "128÷8" },
    { label: "전체 HBM", value: "36,864GB", detail: "128×288GB, 분산된 총량" },
    { label: "동서 어댑터", value: "128개", detail: "노드당 8개 기준" },
  ] },
  decision: { title: "워크로드가 먼저 바꾸는 구성", question: "128개가 작업 하나를 함께 처리할까, 독립 요청을 나눠 받을까?", options: [
    { signal: "16노드가 학습 작업 하나의 collective에 참여한다.", choose: "동서 fabric 우선", why: "노드 사이 통신의 지연·처리량·혼잡 때문에 GPU 전체가 기다리게 된다." },
    { signal: "노드별 추론 복제본이 독립 요청을 처리한다.", choose: "북남·서비스 경로 우선", why: "요청 분산과 저장 접근, 장애 격리가 더 곧바로 병목이 된다." },
    { signal: "학습과 추론을 같은 자원에서 시간대를 나눠 돌린다.", choose: "분리된 망과 운영 정책", why: "트래픽과 점유 정책이 부딪히는 정도를 재고 작업별로 격리한다." },
  ] },
  terms: { title: "제안의 두 핵심 산출물", items: [
    { term: "기준 구성", description: "검증된 노드·망·저장·소프트웨어 조합을 반복해 쓸 출발점으로 묶은 설계", example: "8-GPU 노드, 동서 어댑터 8개, 북남 DPU 한 개가 한 단위", boundary: "현장 전력·케이블·워크로드를 반영한 상세 설계는 아니다." },
    { term: "자재 명세서(BOM)", description: "발주·설치할 장비와 부속을 수량·부품 번호·지원 조건까지 펼친 목록", example: "서버 16대에 더해 광모듈 양 끝과 케이블, 예비품까지 센다.", boundary: "가격표만으로는 요구사항 충족도 상호 호환도 증명되지 않는다." },
    { term: "추적성", description: "요구사항·설계 결정·BOM 행·시험 결과가 서로 어느 항목인지 따라갈 수 있는 성질", example: "‘32노드 무중단 증설’ 요구를 여유 포트와 증설 시험에 잇는다.", boundary: "문서 링크가 있어도 시험 결과와 변경 이력이 없으면 닫히지 않는다." },
  ] },
  algorithm: { title: "128 GPU 요구를 제안서로 변환하기", input: ["GPU=128(사업 조건)", "8-GPU 노드", "학습·추론 미확정", "향후 256 GPU"], steps: [
    { code: "요구사항 = 목표_시간·동시성·데이터·가용성·확장으로_분해", note: "모르는 값은 미확정과 담당자로 남긴다." },
    { code: "노드_수 = ceil(128 / 8)", note: "16노드와 노드당 자원이 기준선" },
    { code: "망·저장·시설 = 워크로드_트래픽과_피크에서_산정", note: "평균과 피크, 정상과 고장 상태를 나눈다." },
    { code: "BOM_각_행 -> 요구사항_ID + 시험_ID", note: "부품을 넣은 이유와 확인 방법을 잇는다." },
    { code: "16→32노드_증설에서_교체_항목을_찾는다", note: "선투자와 유휴 비용을 견준다." },
  ], output: "요구사항표 + 16노드 기준 구성 + BOM 초안 + 32노드 확장안", repeatUntil: "미확정 요구가 시험이나 고객 결정으로 닫힐 때마다 다시 산정한다." },
  sources: [
    { source: "NVIDIA HGX AI Factory · Components", excerpt: "Eight NVIDIA B300 GPUs on an HGX B300 baseboard", application: "노드 한 대를 GPU 8개 단위로 잡고 128개를 16노드로 나누는 공개 근거가 된다.", citation: "NVIDIA, HGX AI Factory Components", href: "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/components.html", note: "GPU·메모리·ConnectX-8·BlueField-3·로컬 NVMe 등 HGX B300 한 노드의 공개 기준을 설명하는 문서다." },
    { source: "NVIDIA HGX AI Factory · Logical Architecture", excerpt: "This Enterprise RA is built on scalable units (SU) based on 4 compute nodes.", application: "확장을 아무 노드 한 대가 아니라 검증 단위와 스위치 포트 예산으로 계획할 때 기준이 된다.", citation: "NVIDIA, HGX AI Factory Logical Architecture", href: "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/network-logical-architecture.html", note: "확장 단위와 동서·북남·관리망의 분리를 설명하는 공식 reference architecture다." },
  ],
  review: [
    "GPU 128개는 어떤 계산으로 16노드가 되며, 그 숫자가 아직 말해 주지 않는 것은 무엇일까? (답: 3절)",
    "기준 구성과 BOM은 어떻게 다르고, 요구사항 ID는 왜 필요할까? (답: 6·7절)",
    "확정된 설계와 공개 자료로 만든 검토안은 어떻게 구분해 적어야 할까? (답: 10절)",
  ],
};

export const softwareCompatibilityData: AiInfrastructureArticleData = {
  engineeringDepth: softwareCompatibilityDepth,
  compatibilityMap: {
    title: "같은 컨테이너라도 호스트 아래 두 경로가 다르면 다르게 돈다",
    answer: "컨테이너가 고정하는 것은 사용자 공간까지다. 그 아래에서 실제 계산은 GPU 경로로, 노드 간 전송은 NIC 경로로 내려가는데, 두 경로가 함께 쓰는 것은 OS와 커널뿐이고 그 뒤로는 서로 다른 driver와 firmware를 지난다.",
    container: {
      label: "같은 image digest",
      layers: ["framework와 Python package", "CUDA user library", "NCCL user library"],
      guarantee: "컨테이너 안 파일과 사용자 공간 의존성",
    },
    host: {
      label: "host image · OS · kernel · container runtime",
      layers: ["OS release", "kernel", "container runtime", "scheduler 설정"],
    },
    branches: [
      {
        label: "계산 경로",
        path: ["GPU kernel driver", "GPU firmware", "PCIe·NVLink", "GPU 계산"],
        failure: "장치가 안 보이거나 kernel launch·P2P가 실패한다.",
      },
      {
        label: "노드 간 통신 경로",
        path: ["RDMA user library", "DOCA-OFED·NIC driver", "NIC firmware·route", "다른 노드의 rank"],
        failure: "RDMA가 실패하거나 socket으로 물러나고 communicator가 멈춘다.",
      },
    ],
    gate: {
      label: "manifest 일치 + 계산·RDMA·collective 시험",
      rollout: "1대 canary → 2대 RDMA pair → 4대 → 16대",
      result: "15/16 설치 성공으로는 안 되고 16/16 실행 경로가 통과해야만 128-GPU 작업을 시작한다.",
    },
  },
  formulas: [
    {
      section: "case",
      content: {
        question: "16노드가 한 작업에 들어가려면 어떤 조건을 모두 통과해야 할까?",
        idea: "노드마다 소프트웨어 명세가 승인 기준과 같아야 하고 사전 통신 시험도 통과해야 한다. 하나라도 거짓이면 16노드 작업은 시작하지 않는다.",
        formula: String.raw`A_{\mathrm{cluster}}=\bigwedge_{n=1}^{16}\left[(M_n=M_{\mathrm{base}})\land(C_n=1)\right]`,
        mobileFormula: String.raw`\begin{gathered}g_n=\underbrace{(M_n=M_{\mathrm{base}})}_{\text{명세}}\\[8pt]{}\land\underbrace{(C_n=1)}_{\text{시험}}\\[10pt]A_{\mathrm{cluster}}=g_1\land g_2\land\cdots\land g_{16}\end{gathered}`,
        annotatedFormula: String.raw`\underbrace{A_{\mathrm{cluster}}}_{\text{작업 투입 가능}}=\bigwedge_{n=1}^{16}\left[\underbrace{(M_n=M_{\mathrm{base}})}_{\text{명세 일치}}\land\underbrace{(C_n=1)}_{\text{사전 시험 통과}}\right]`,
        operations: [
          { expression: String.raw`M_n=M_{\mathrm{base}}`, annotation: "노드의 OS·커널·펌웨어·드라이버·라이브러리 명세를 승인 기준과 비교한다." },
          { expression: String.raw`C_n=1`, annotation: "해당 노드가 계산과 RDMA·NCCL 사전 시험을 통과했다는 뜻이다." },
          { expression: String.raw`\bigwedge_{n=1}^{16}`, annotation: "16대 가운데 한 대라도 조건을 채우지 못하면 전체 입장이 막힌다." },
        ],
        terms: [
          { symbol: String.raw`A_{\mathrm{cluster}}`, name: "클러스터 입장 판정", description: "이번 16노드 작업을 시작해도 되는지를 나타낸다." },
          { symbol: String.raw`M_n`, name: "노드별 명세", description: "패키지 이름에 그치지 않고 펌웨어부터 컨테이너까지 담은 버전 지문이다." },
          { symbol: String.raw`M_{\mathrm{base}}`, name: "승인 기준 명세", description: "시험을 마치고 변경 관리 대상으로 고정한 조합이다." },
          { symbol: String.raw`C_n`, name: "사전 시험 결과", description: "통과를 1, 실패를 0으로 둔 단순한 판정값이다." },
        ],
        assumptions: ["16대가 하나의 분산 작업에 동시에 참여한다.", "승인된 예외는 별도 명세와 시험 결과로 관리한다."],
        interpretation: "15대가 같아도 한 대가 다르면 16노드 작업의 재현성은 보장할 수 없다. 설치 성공률을 셈하는 식이 아니라 작업을 넣기 전에 거치는 gate다.",
      },
    },
  ],
  sections: [
    { id: "overview", level: "S", title: "1. 열다섯 대는 통과했는데 마지막 한 대에서 멈춘 작업", bridge: "같은 컨테이너를 썼는데도 한 노드가 전체 작업을 막았으니, 이제 컨테이너 바깥의 두 실행 경로를 열어 본다.", paragraphs: [
      "(가정) B300 16노드에 같은 컨테이너 이미지를 배포했다. 한 노드 시험은 모두 성공했는데, 16노드 작업은 rank 하나가 통신을 시작하지 못해 멈췄다. 확인해 보니 그 노드만 커널과 NIC 펌웨어 조합이 달랐고, 컨테이너 안 통신 라이브러리는 조용히 다른 경로로 물러나 있었다.",
      "여기서 물을 것은 ‘어느 패키지가 최신인가’가 아니다. 한 작업이 계산 장치를 열고 다른 노드의 메모리와 RDMA(원격 노드 메모리에 CPU 개입 없이 직접 읽고 쓰는 방식)로 통신할 때 실제로 어떤 층을 지날까? 그리고 열여섯 대가 같은 조합이라는 것을 어떤 출력과 시험으로 증명할까?",
    ] },
    { id: "black-box", level: "B", title: "2. 계산 경로와 통신 경로", bridge: "호환성은 버전 한 줄로 끝나지 않으니, 계산과 통신을 각각 어떤 층이 떠받치는지부터 본다.", paragraphs: [
      "계산 경로에서는 프로그램이 사용자 라이브러리를 거쳐 호스트의 장치 드라이버와 가속기를 쓴다. 통신 경로에서는 여러 프로세스의 집단 연산이 네트워크 라이브러리, RDMA 사용자 공간, 커널 모듈, NIC 펌웨어를 차례로 지나 다른 노드에 닿는다.",
      "두 경로는 운영체제와 커널을 함께 쓰기 때문에, 커널만 올려도 GPU 드라이버와 NIC 모듈이 다시 빌드되지 않거나 로드되지 않는 일이 생길 수 있다. 업데이트 전후에는 패키지 이름을 볼 게 아니라 실제 경로가 동작하는지 시험해야 한다.",
    ] },
    { id: "case", level: "0", title: "3. 노드 한 대의 버전 차이로 GPU 128개가 모두 멈춘다", bridge: "두 경로를 나눴으니, 같은 작업에 참여하는 노드 하나가 달라지면 무슨 일이 벌어지는지 숫자로 본다.", paragraphs: [
      "(가정) 16노드가 하나의 학습 작업에 참여하는데 15대는 같은 이미지 A, 한 대만 이미지 B라고 하자. 그 한 대에서 네트워크 장치 이름이나 집단 통신 라이브러리의 동작이 달라 communicator 초기화가 멈추면, 16대의 GPU 128개가 모두 기다린다.",
      "그러니 배포 성공률 15/16=93.75%로는 모자란다. 한 작업의 최소 단위가 16노드라면 16/16이 같은 manifest와 preflight를 통과해야 하고, 차이를 허용하는 항목이 있다면 예외 사유와 호환 시험을 따로 남긴다.",
    ] },
    { id: "picture", level: "1", title: "4. 따로 바꾸는 층, 묶어서 바꾸는 층", bridge: "한 노드의 차이가 전체를 막는 이유를 봤으니, 이제 따로 바꿀 수 있는 것과 묶어야 하는 것을 가른다.", paragraphs: [
      "애플리케이션과 Python 패키지는 컨테이너 이미지로 비교적 자주 바꿀 수 있다. 커널·GPU 드라이버·NIC 커널 모듈·펌웨어는 사정이 다른데, 호스트와 장치의 경계에 걸쳐 있어 유지보수 창과 재부팅, rollback 이미지를 함께 준비해야 한다.",
      "컨테이너는 사용자 공간의 재현성을 높여 주지만 호스트 커널과 실제 장치 펌웨어까지 담지는 않는다. 이미지 digest와 따로 호스트 manifest가 필요한 이유다.",
    ] },
    { id: "need", level: "2", title: "5. 컨테이너 고정만으로 못 막는 호스트 차이", bridge: "변경 범위를 나눴으니, 컨테이너가 해결하는 부분과 남겨 두는 부분을 분명히 해 두자.", paragraphs: [
      "컨테이너 안의 CUDA runtime과 프레임워크를 고정해도 GPU kernel driver는 호스트가 제공하고, NIC의 RDMA kernel module과 펌웨어도 호스트에 남는다. 그래서 같은 컨테이너가 두 노드에서 서로 다른 통신 경로를 고를 수 있다.",
      "재현할 수 있는 실행 단위는 image digest 하나가 아니다. host image ID, kernel, GPU driver, CUDA user libraries, NCCL, NIC stack, NIC firmware, container runtime과 scheduler 설정을 묶은 compatibility manifest가 그 단위다.",
    ] },
    { id: "names", level: "3", title: "6. NCCL·DOCA·OFED는 어느 자리를 맡을까", bridge: "호스트와 컨테이너의 경계를 봤으니, 자주 섞이는 세 이름을 실제 경로의 자리로 가려 본다.", paragraphs: [
      "여러 GPU가 합계·복사·모으기 같은 집단 연산을 할 때 토폴로지에 맞는 경로를 고르는 라이브러리가 NVIDIA Collective Communications Library(NCCL, ‘니클’)다. NCCL은 스케줄러가 아니고, 케이블과 스위치를 대신하지도 않는다.",
      "OpenFabrics Enterprise Distribution(OFED)은 RDMA용 커널 드라이버·사용자 라이브러리·도구 묶음을 가리킨다. NVIDIA Data Center Infrastructure-on-a-Chip Architecture(DOCA)는 그보다 넓은 BlueField·ConnectX용 SDK와 패키지 체계인데, 현재 `doca-ofed` profile은 MLNX_OFED와 비슷한 드라이버·도구만 설치하고 추가 DOCA 기능은 넣지 않는다.",
      "이름에 똑같이 OFED가 붙어도 만든 곳은 둘이다. OpenFabrics Alliance는 OFED를 linux-rdma와 kernel.org 코드에서 가져온 OpenFabrics 배포판이라고 소개하고, MLNX_OFED는 NVIDIA가 자사 network adapter 전체에 맞춘 별도 software stack이다.",
      "NVIDIA 문서에는 MLNX_OFED가 DOCA-OFED로 옮겨 갔고 2024년 10월 LTS가 마지막 단독 release이며 2025년 1월부터 새 기능은 DOCA-OFED에만 들어간다고 적혀 있다(2026-10-09 확인). 원장에 ‘OFED’라고만 쓰지 않고 어느 배포판의 몇 버전인지까지 적는 것은 이 때문이다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 호환성 원장 한 행으로 검증하기", bridge: "각 이름의 자리를 찾았으니, 버전 목록을 실제 변경 절차로 바꿀 차례다.", paragraphs: [
      "먼저 벤더가 함께 검증한 OS release를 기준 행으로 잡는다. 그 행에 kernel, GPU driver, system firmware, NIC firmware, CUDA, NCCL, DOCA-OFED, container runtime과 orchestration version을 적고 package repository snapshot과 image digest를 붙인다.",
      "canary 한 대에서 재부팅·장치 열거·단일 GPU·노드 내부 P2P·노드 사이 RDMA·NCCL collective를 차례로 시험한 뒤에 작은 작업 묶음 하나, 전체 16노드 순으로 넓힌다. 실패하면 원장 diff를 보고 어느 층에서 처음 달라졌는지 찾는다.",
    ] },
    { id: "source", level: "5", title: "8. DGX OS 릴리스별 버전 조합을 원장에 적는다", bridge: "원장을 쓰는 순서를 세웠으니, 기준일이 붙은 실제 release 조합 하나를 옮겨 보자.", paragraphs: [
      "2026년 11월 2일에 확인한 DGX OS 7 문서에서 current repository의 GPU driver는 580.196.07인데, 2026년 9월 14일 공개된 DGX OS 7.6.0 release snapshot의 driver는 580.178.04다. 같은 문서 안에서도 ‘지금 저장소가 주는 값’과 ‘그 release가 검증한 고정 행’이 벌써 갈라져 있다.",
      "그러니 숫자 하나를 최신값이라며 추천할 수는 없다. 제안서에는 확인일과 release ID를 적고, 운영 배포에는 repository snapshot·host manifest·container digest를 함께 남긴다. 그래야 저장소가 앞으로 움직여도 어느 조합을 시험하고 승인했는지 되살릴 수 있다.",
    ] },
    { id: "comparison", level: "6", title: "9. 필요한 기능에 맞춰 DOCA 프로필을 고른다", bridge: "검증된 release 행을 봤으니, 같은 DOCA라는 이름 안에서 어디까지 설치할지 고른다.", paragraphs: [
      "NVIDIA의 현재 profile 문서는 ConnectX 환경에는 networking profile을 권장하고, MLNX_OFED와 같은 드라이버·도구만 필요하면 `doca-ofed`, RoCE만 필요하면 `doca-roce`를 제시한다. BlueField의 추가 가속 기능을 쓸 때는 더 넓은 profile이 필요할 수 있다.",
      "패키지가 많다고 좋은 것은 아니다. 쓰지 않는 사용자 공간 기능은 업데이트하고 검증해야 할 범위만 늘린다. 필요한 NIC·DPU 기능과 지원 OS, firmware를 먼저 정한 다음 가장 작은 검증 profile을 고른다.",
    ] },
    { id: "limits", level: "7", title: "10. 최신 버전이면 안전할까", bridge: "profile까지 골랐다. 남는 것은 호환성 표가 대신해 주지 못하는 실제 시험이다.", paragraphs: [
      "CUDA의 minor version compatibility는 모든 조합과 모든 기능이 동작한다고 보장하는 말이 아니다. 애플리케이션이 새 driver 기능을 요구하거나 프레임워크 wheel이 특정 CUDA build를 기대하면 따로 확인해야 한다.",
      "공식 matrix를 통과한 뒤에도 실제 모델, message size, topology에서 correctness·성능·장시간 안정성을 재야 한다. 원장이 해 주는 일은 시작 조건을 고정하고 rollback을 가능하게 하는 데까지이고, 현장 acceptance test를 대신하지는 않는다.",
    ] },
  ],
  overviewFlow: { title: "한 작업이 계산하고 다른 노드와 통신하는 두 경로", steps: [
    { actor: "사용자 실행물", movement: "컨테이너의 프레임워크와 사용자 라이브러리를 읽는다.", receives: "고정된 image digest" },
    { actor: "호스트 경계", movement: "커널·GPU/NIC 드라이버가 실제 장치를 연다.", receives: "검증된 host manifest" },
    { actor: "장치와 통신", movement: "GPU 계산과 NIC 전송이 firmware를 거쳐 끝난다.", receives: "단일·P2P·RDMA·collective 결과" },
  ] },
  numericCase: { title: "16노드 한 작업의 호환성 문턱", steps: [
    { label: "동일 이미지", value: "15대", detail: "host manifest A" },
    { label: "다른 이미지", value: "1대", detail: "manifest B" },
    { label: "작업 가능", value: "0개", detail: "16/16 preflight가 문턱" },
  ] },
  decision: { title: "변경 범위를 고르는 기준", question: "이번 변경은 사용자 공간 안에 머무를까, 호스트와 장치까지 함께 바꿀까?", options: [
    { signal: "Python·framework·CUDA user library만 바뀐다.", choose: "새 container canary", why: "호스트 manifest는 그대로 두고 이미지별 correctness·성능을 비교한다." },
    { signal: "kernel·GPU/NIC driver 또는 firmware가 바뀐다.", choose: "host image rollout", why: "재부팅·장치 열거·통신과 rollback image까지 한 변경으로 묶어 시험한다." },
    { signal: "BlueField 기능 없이 ConnectX RDMA만 필요하다.", choose: "최소 DOCA profile", why: "필요 없는 SDK 구성요소를 덜어 검증 표면을 좁힌다." },
  ] },
  terms: { title: "통신 경로의 세 이름", items: [
    { term: "NCCL", description: "여러 NVIDIA GPU 사이의 broadcast·all-reduce 같은 collective를 토폴로지에 맞춰 실행하는 라이브러리다.", example: "16노드의 gradient 합계를 ring 또는 tree 경로로 전달한다.", boundary: "자원 큐·사용자 우선순위를 관리하는 scheduler는 아니다." },
    { term: "OFED", description: "RDMA를 위해 커널 드라이버와 사용자 라이브러리, 진단 도구를 묶은 배포판 계열이다.", example: "mlx5 장치를 열고 verbs 기반 통신 시험을 한다.", boundary: "NCCL collective의 의미나 Ethernet fabric 설정 전체를 대신하지 않는다." },
    { term: "DOCA", description: "BlueField DPU와 ConnectX용 드라이버·SDK·도구를 profile별로 내놓는 NVIDIA 패키지 체계다.", example: "드라이버만 필요하면 doca-ofed, networking 기능까지면 더 넓은 profile을 검토한다.", boundary: "ConnectX가 BlueField 전용 DOCA library를 모두 실행한다는 뜻은 아니다." },
  ] },
  algorithm: { title: "호환성 원장을 바꾸는 순서", input: ["16노드 host manifest", "container digest", "공식 release matrix", "rollback image"], steps: [
    { code: "기준_행 = OS+kernel+GPU_driver+firmware+NIC_stack", note: "현재의 정상 조합부터 snapshot한다." },
    { code: "후보_행 = 공식_matrix에서_한_조합으로_고정", note: "패키지를 제각각 최신으로 올리지 않는다." },
    { code: "canary = 재부팅→장치→단일_GPU→P2P→RDMA→NCCL", note: "처음 실패한 층을 기록해 둔다." },
    { code: "1대→4대→16대로_같은_시험을_확대", note: "한 노드의 성공을 클러스터의 성공으로 치지 않는다." },
    { code: "실패하면_기준_행과_diff하고_rollback", note: "변경 창 안에 정상 조합으로 되돌린다." },
  ], output: "버전·firmware·image digest와 시험 결과가 묶인 compatibility ledger", repeatUntil: "모든 노드가 같은 manifest와 acceptance threshold를 통과할 때까지 반복" },
  sources: [
    { source: "NVIDIA DGX OS 7 Release Notes", excerpt: "Carefully review release information and advisories", application: "패키지마다의 최신값을 모으지 않고, release notes가 함께 제시한 OS·driver·CUDA·DOCA·firmware 조합을 원장 한 행으로 묶는다.", citation: "NVIDIA, DGX OS 7 Release Notes", href: "https://docs.nvidia.com/dgx/dgx-os-7-user-guide/release_notes.html", note: "기준일별 DGX 지원 장비와 kernel·driver·CUDA·NCCL·DOCA OFED·firmware 조합을 함께 제시한 공식 문서다." },
    { source: "NVIDIA DOCA Profiles", excerpt: "doca-ofed (no additional DOCA functionality)", application: "DOCA를 하나의 기능으로 뭉뚱그리지 않고 드라이버 전용·RoCE 전용·networking·전체 profile로 나눠 필요한 범위를 고른다.", citation: "NVIDIA, DOCA Profiles", href: "https://docs.nvidia.com/doca/sdk/doca-profiles/", note: "DOCA Host profile의 포함 구성요소, 권장 device와 기능 경계를 비교하는 공식 문서다." },
  ],
  review: [
    "16대 중 한 대의 차이가 GPU 128개 전체를 기다리게 하는 이유는 무엇일까? (답: 3절)",
    "NCCL·OFED·DOCA는 통신 경로에서 각각 어느 자리를 맡을까? (답: 6절)",
    "컨테이너 digest만으로 재현성을 닫을 수 없는 이유는 무엇일까? (답: 4·5절)",
  ],
};

export const schedulerChoiceData: AiInfrastructureArticleData = {
  engineeringDepth: schedulerChoiceDepth,
  sections: [
    { id: "overview", level: "S", title: "1. GPU는 남아 있는데 네 학습 작업이 하나도 시작하지 못한다", bridge: "자원을 잘게 나눠 줬더니 모든 작업이 기다린다. 그렇다면 작업이 태어나 끝나기까지의 순서부터 다시 봐야 한다.", paragraphs: [
      "(가정) 16노드 클러스터에 각각 8노드를 동시에 요구하는 학습 작업 네 개가 들어왔다. 정책을 잘못 만들어, 공평하게 나눈다는 이유로 작업마다 노드 두 대씩 먼저 잡게 했더니 필요한 여덟 대를 한꺼번에 얻은 작업이 하나도 없었고, 노드 8대(GPU 64개)는 할당된 채로 기다리기만 했다.",
      "반대편에는 항상 떠 있어야 하는 추론 API도 있다. 이 서비스에는 여덟 노드가 동시에 시작하는 일보다 죽은 복제본을 갈아 끼우고 조금씩 새로 배포하는 일이 더 중요하다. 그러니 GPU와 컨테이너가 같다는 이유만으로 두 작업을 같은 방식으로 관리해도 되는지부터 따져 봐야 한다.",
    ] },
    { id: "black-box", level: "B", title: "2. 요청에서 대기·할당·실행·회수까지", bridge: "작업 형태에 따라 선택이 달라진다는 것까지는 알았다. 두 도구를 견주기 전에 둘이 함께 거치는 생애를 먼저 그려 둔다.", paragraphs: [
      "사용자가 필요한 노드·GPU·메모리·시간을 요청하면, 관리 계층은 지금 사용량과 우선순위를 보고 기다리게 하거나 자원을 내준다. 실행이 시작된 뒤에는 상태와 사용량을 기록하다가, 성공하든 실패하든 시간이 넘든 자원을 거둬들인다.",
      "두 도구의 차이는 이 가운데 어느 대목의 정책이 더 강한가에서 나온다. 긴 연구 작업에는 대기열과 공동 시작, 계정별 사용량이 중요한 반면, 온라인 서비스에서는 선언한 복제 수와 상태 검사, 네트워크 이름, 점진 배포를 먼저 챙긴다.",
    ] },
    { id: "case", level: "0", title: "3. 노드 16대에 8대씩 필요한 작업 네 건이 들어온다", bridge: "공통 생애는 정해졌다. 이번에는 자원이 모자라는 작은 사례를 놓고 누가 받고 누가 기다리는지 세어 본다.", paragraphs: [
      "(가정) 16노드 클러스터에 8노드를 동시에 요구하는 학습 작업 A·B·C·D 네 개가 들어왔다. 한꺼번에 돌 수 있는 것은 두 개뿐이어서, A와 B가 8시간씩 실행되는 동안 C와 D는 자원이 반환될 때까지 기다린다.",
      "노드를 하나씩 네 작업에 흩어 주면 필요한 8노드를 얻는 작업이 없어 모두 시작하지 못할 수 있다. 여러 프로세스가 함께 시작해야 하는 작업이라면, 필요한 묶음이 모두 준비될 때 할당하는 정책이 있어야 한다.",
    ] },
    { id: "picture", level: "1", title: "4. 서비스와 배치 작업은 먼저 챙길 것이 다르다", bridge: "자원을 잘게 나눈다고 이용률이 늘 오르는 것은 아니었다. 그래서 작업 형태마다 처음에 물어야 할 것을 갈라 둔다.", paragraphs: [
      "대규모 학습은 몇 시간이나 며칠 뒤에 끝나고, 여러 노드의 process를 같은 시점에 띄운다. 대기 시간이 생기더라도 묶음 전체를 확보해야 하며, checkpoint·재시작·회계가 분명해야 한다.",
      "추론 API는 계속 떠 있으면서 요청량에 따라 복제본 수가 바뀐다. 복제본 하나가 죽으면 새로 만들어야 하고, 주소와 인증·비밀·관측도 애플리케이션을 운영하는 방식에 맞춰야 한다.",
    ] },
    { id: "need", level: "2", title: "5. GPU 개수가 맞아도 함께 시작하지 않으면 멈춘다", bridge: "작업 형태는 갈라 놓았다. 그런데 분산 작업에는 왜 자원 묶음과 topology까지 필요할까?", paragraphs: [
      "분산 학습의 rank들은 같은 communicator에 참여하기 때문에, 일부만 실행되고 나머지가 대기하면 먼저 뜬 process도 상대를 기다리게 된다. 이렇게 함께 시작해야 한다는 요구를 gang scheduling이라고 부른다.",
      "노드 수만 맞아서는 모자란다. 고른 노드들이 같은 고속 fabric에 있어야 하고 GPU와 NIC의 배치도 의도한 rail과 맞아야 한다. scheduler가 topology 정보를 모르거나 잘못 붙은 label을 믿으면, 자원은 할당되는데 성능이 나오지 않는다.",
    ] },
    { id: "names", level: "3", title: "6. Kubernetes의 Job·Pod와 Slurm의 파티션·자원 할당을 구분한다", bridge: "동시 시작과 topology가 왜 필요한지는 봤다. 이제 두 생태계가 비슷한 것을 어떻게 다르게 나눠 부르는지 이름을 붙여 본다.", paragraphs: [
      "Slurm은 계산 노드를 일정 시간 쓸 권리를 allocation으로 내주고, job 안에서 job step을 하나 이상 실행한다. partition은 노드를 정책별로 묶어 놓은 대기열 경계다. 명령으로 보면 `sbatch`는 나중에 실행할 script를 넣는 것이고, `srun`은 allocation 안에서 병렬 task를 시작하는 것이다.",
      "Kubernetes에서는 함께 배치되는 container 묶음이 Pod이고, Job은 정해진 완료에 이를 때까지 Pod를 다시 실행한다. 계속 서비스하는 workload라면 Deployment 같은 controller를 쓴다. NVIDIA GPU Operator는 driver·device plugin·container toolkit·monitoring 구성요소의 설치와 생애를 자동화해 주는 도구다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 작업 형태를 보고 스케줄러 고르기", bridge: "공식 용어는 갈라 놓았다. 남은 것은 선택인데, 제품 취향을 따지기 전에 묻는 순서를 정해 둔다.", paragraphs: [
      "먼저 묻는 것은 결과를 내고 끝나는 batch인가, 요청을 계속 받는 service인가다. 다음으로 여러 노드가 동시에 시작해야 하는지, MPI·NCCL launcher와 queue fairness가 중요한지를 확인한다. 끝으로 service discovery·autoscaling·rolling update·tenant API가 필요한지 본다.",
      "대규모 학습 queue가 중심이면 Slurm을, 서비스 생애와 cloud-native API가 중심이면 Kubernetes를 기본 후보로 둔다. 둘이 섞여 있을 때는 한 GPU를 두 control plane이 동시에 소유하지 않도록 cluster·node pool·시간대를 나누고, 그 경계를 운영 문서에 못 박아 둔다.",
    ] },
    { id: "source", level: "5", title: "8. 노드 16대에서 Slurm이 자원을 할당하고 작업 단계를 실행하는 과정", bridge: "물을 순서는 만들었다. 이번에는 Slurm의 공식 정의를 16노드 사례에 그대로 대입해 본다.", paragraphs: [
      "SchedMD가 설명하는 Slurm의 기능은 셋으로, 자원 접근을 할당하고, 할당된 노드에서 병렬 작업을 시작·실행·관측하고, 대기 작업끼리의 자원 경쟁을 조정한다. 이 사례에서는 A와 B에 8노드씩 allocation을 주고 C와 D를 pending queue에 두는 것이 기본 동작이 된다.",
      "작업이 끝나면 `sacct`로 실제 사용량을 남기고, 기다리는 작업은 `squeue`의 pending reason이 Resources인지 Priority인지 구분해 본다. 그냥 ‘대기 중’이라고만 알려 주면 사용자도 운영자도 용량이 모자란 것인지 정책 순서에 밀린 것인지 가려낼 수 없다.",
    ] },
    { id: "comparison", level: "6", title: "9. Kubernetes의 Job과 GPU Operator가 맡는 일", bridge: "배치 queue가 어떻게 움직이는지는 확인했다. 같은 자원을 서비스 운영 쪽에서 보면 무엇이 달라질까?", paragraphs: [
      "Kubernetes Job은 정해 둔 수의 Pod가 성공적으로 끝나도록 관리한다. Kubernetes v1.36부터는 기본 비활성인 `WorkloadWithJob` 알파 기능을 통해 `spec.scheduling`의 gang·topology 의도를 Workload와 PodGroup으로 바꿀 수 있는데, 이 필드를 생략한 Basic 정책은 기존처럼 Pod별로 배치된다.",
      "그러니 ‘Job이 된다’로 끝낼 것이 아니라 cluster version·feature gate·queue controller와 실제 PodGroup 상태를 확인해야 한다.",
      "GPU Operator는 GPU driver와 device plugin 같은 노드 준비 상태를 선언한 값으로 되돌려 놓는 controller다. 같은 event가 다시 와도 결과가 달라지면 안 되고, spec 세대와 처리한 세대, update 충돌, 삭제 전 정리를 구분해야 한다. 그렇더라도 작업이 어떤 8노드를 함께 받을지, 사용자 가운데 누가 먼저인지는 정하지 않는다. 장치를 준비하는 일과 workload를 scheduling하는 일은 책임이 다르다.",
    ] },
    { id: "limits", level: "7", title: "10. 두 시스템을 함께 쓰려면 자원별 관리 주체부터 정한다", bridge: "각 도구가 잘하는 일은 견줘 봤다. 마지막으로 둘을 섞어 운영할 때 가장 먼저 막아야 할 충돌이 남았다.", paragraphs: [
      "Slurm과 Kubernetes가 같은 노드와 GPU를 저마다 빈 자원으로 보고 내주면 이중 예약이 생긴다. bridge나 operator를 쓰더라도 자원의 최종 소유자, accounting 원장, drain·maintenance 권한, 장애 때 복구를 맡을 주체는 하나로 정해야 한다.",
      "선택 근거는 ‘Kubernetes가 좋다’나 ‘HPC는 Slurm’ 같은 말로 끝내지 않는다. 대표 workload 두세 개와 운영팀 역량, multi-tenancy·queue·service 요구를 표에 올려놓고, 왜 그렇게 골랐는지와 남는 통합 비용까지 설명한다.",
    ] },
  ],
  overviewFlow: { title: "작업 하나의 공통 생애", steps: [
    { actor: "자원 요청", movement: "노드·GPU·메모리·시간과 topology 조건을 낸다.", receives: "검증 가능한 workload specification" },
    { actor: "대기와 할당", movement: "우선순위·공정성·공동 시작 조건을 보고 자원을 고른다.", receives: "allocation 또는 scheduled Pod" },
    { actor: "실행과 회수", movement: "상태·사용량·결과를 남기고 자원을 돌려놓는다.", receives: "accounting과 복구 증거" },
  ] },
  numericCase: { title: "16노드에 8노드 작업 네 개", steps: [
    { label: "전체 자원", value: "16노드", detail: "GPU 128개" },
    { label: "동시 실행", value: "2개", detail: "A·B가 각 8노드" },
    { label: "대기 작업", value: "2개", detail: "C·D는 자원 반환 대기" },
  ] },
  decision: { title: "작업 생애로 첫 후보 고르기", question: "운영의 중심은 끝이 있는 병렬 작업인가, 계속 떠 있는 서비스인가?", options: [
    { signal: "8~16노드를 함께 받아 몇 시간 학습하고 끝난다.", choose: "Slurm 우선 검토", why: "allocation·queue fairness·job accounting·MPI/NCCL launch가 중심이기 때문이다." },
    { signal: "복제본이 요청을 계속 받고, 점진 배포와 자동 복구가 필요하다.", choose: "Kubernetes 우선 검토", why: "service API·controller·autoscaling·rolling update가 중심이기 때문이다." },
    { signal: "학습 queue와 추론 service를 한 조직이 함께 운영한다.", choose: "분리 또는 명시적 bridge", why: "한 GPU의 최종 소유자와 accounting·maintenance 경계를 하나로 못 박는다." },
  ] },
  currentNotice: {
    label: "2026-11-02 현재 · Kubernetes Workload API 경계",
    body: "Kubernetes v1.36의 WorkloadWithJob은 알파이며 기본으로 꺼져 있다. 켜고 gang 정책을 명시하면 Job controller가 Workload와 PodGroup을 만들지만, 아무 설정이 없는 Job은 여전히 Pod를 하나씩 배치한다. 운영 설계에는 버전·feature gate·정책 객체와 fallback을 함께 적어야 한다.",
    href: "https://kubernetes.io/docs/concepts/workloads/controllers/job/#integrate-with-workload-apis",
    linkLabel: "Kubernetes Job의 Workload API 통합 확인",
  },
  terms: { title: "두 스케줄러가 작업을 나누는 단위", items: [
    { term: "Slurm allocation", description: "사용자 작업이 일정 시간 동안 쓸 node·CPU·GPU·memory 묶음이다.", example: "A 작업이 8노드를 받고 그 안에서 GPU rank 64개를 띄운다.", boundary: "공유 파일을 노드에 알아서 복제해 주거나 application service를 만들어 주지는 않는다." },
    { term: "Kubernetes Job", description: "지정한 완료 조건을 채울 때까지 Pod 하나 이상의 실행을 관리하는 workload object다.", example: "전처리 shard 16개가 저마다 성공할 때까지, 실패한 Pod를 다시 만든다.", boundary: "다중 노드 GPU 작업의 queue fairness와 gang scheduling 전체를 혼자서 보장하지는 않는다." },
    { term: "GPU Operator", description: "Kubernetes node에서 NVIDIA driver·device plugin·container toolkit·monitoring 구성요소를 관리한다.", example: "새 GPU node에 장치 노출과 DCGM monitoring stack을 맞춰 놓는다.", boundary: "사용자 작업의 우선순위나 node 묶음 정책을 정하는 scheduler는 아니다." },
  ] },
  algorithm: { title: "대표 작업에 맞는 스케줄러 고르기", input: ["16노드", "학습 job 4개", "추론 API", "운영팀 1개"], steps: [
    { code: "workload를 batch·service·interactive로_분류", note: "끝나는 조건과 실행 시간을 적는다." },
    { code: "공동_시작·queue·topology·accounting을_점검", note: "분산 학습에 자원 묶음이 필요한지 본다." },
    { code: "service·autoscale·rolling_update·tenant_API를_점검", note: "온라인 서비스의 생애에 필요한 것을 본다." },
    { code: "주_control_plane과_최종_GPU_소유자를_지정", note: "이중 예약을 막는다." },
    { code: "A·B 실행, C·D 대기 사례로_정책을_시험", note: "pending reason과 accounting까지 확인한다." },
  ], output: "workload별 scheduler 선택표 + 자원 소유권·accounting·maintenance 경계", repeatUntil: "새 workload 유형이나 운영 조직이 더해질 때마다 다시 판정한다." },
  sources: [
    { source: "SchedMD · Slurm Quick Start", excerpt: "allocates exclusive and/or non-exclusive access to resources", application: "16노드 가운데 A와 B에 8노드씩 allocation하고 C와 D를 queue에 두는 공통 모델로 적용한다.", citation: "SchedMD, Slurm Quick Start User Guide", href: "https://slurm.schedmd.com/quickstart.html", note: "Slurm의 자원 할당·병렬 실행·대기열 조정 기능과 node·partition·job·job step의 공식 정의다." },
    { source: "Kubernetes · Jobs", excerpt: "creates one or more Pods", application: "끝이 있는 작업은 Job으로 표현하되, 분산 GPU의 공동 시작과 fairness는 지원 상태를 따로 확인해야 하는 경계로 삼는다.", citation: "Kubernetes Documentation, Jobs", href: "https://kubernetes.io/docs/concepts/workloads/controllers/job/", note: "Job의 완료·재시도·병렬 실행 semantics를 정의하는 공식 문서다." },
  ],
  review: [
    "16노드에 8노드 작업 네 개가 오면 왜 두 개만 동시에 실행될까? (답: 3절)",
    "Slurm allocation과 Kubernetes Job은 각각 무엇을 관리할까? (답: 6절)",
    "두 control plane이 같은 GPU를 관리한다면 가장 먼저 무엇을 정해야 할까? (답: 10절)",
  ],
};

export const storageIoData: AiInfrastructureArticleData = {
  engineeringDepth: storageIoDepth,
  formulas: [
    {
      section: "case",
      content: {
        question: "4MiB 요청으로 8GiB/s를 내려면 IOPS와 진행 중 요청은 몇 개여야 할까?",
        idea: "처리량을 요청 크기로 나누면 초당 요청 수가 나오고, 여기에 평균 응답 시간을 곱하면 경로 안에 머무는 요청 수를 가늠할 수 있다.",
        formula: String.raw`I=\frac{B}{S}=\frac{8\,\mathrm{GiB/s}}{4\,\mathrm{MiB}}=2{,}048\,\mathrm{IOPS},\qquad N\approx I\times L=2{,}048\times0.004\approx8.2`,
        mobileFormula: String.raw`\begin{aligned}I&=8{,}192\,\mathrm{MiB/s}\div4\,\mathrm{MiB}\\[2pt]&=2{,}048/\mathrm{s}\\N&=2{,}048/\mathrm{s}\times0.004\,\mathrm{s}\\[2pt]&\approx8.2\end{aligned}`,
        annotatedFormula: String.raw`\underbrace{I}_{\text{초당 완료 요청}}=\frac{\overbrace{B}^{8\,\mathrm{GiB/s}}}{\underbrace{S}_{4\,\mathrm{MiB}}}=2{,}048\,\mathrm{IOPS},\qquad\underbrace{N}_{\text{진행 중 요청}}\approx I\times\underbrace{L}_{4\,\mathrm{ms}}\approx8.2`,
        operations: [
          { expression: String.raw`8\,\mathrm{GiB/s}=8{,}192\,\mathrm{MiB/s}`, annotation: "단위부터 맞춘다. 이 예에서는 이진 접두사를 쓴다." },
          { expression: String.raw`\begin{gathered}8{,}192\div4\\[4pt]=2{,}048\,\mathrm{requests/s}\end{gathered}`, annotation: "요청 하나가 4MiB일 때 필요한 완료율이다." },
          { expression: String.raw`2{,}048\times4\,\mathrm{ms}=8.192`, annotation: "Little's law에 따르면 평균 약 8.2개 요청이 경로 안에 있어야 한다." },
        ],
        terms: [
          { symbol: String.raw`B`, name: "payload 처리량", description: "application이 요구하는 초당 유효 byte다." },
          { symbol: String.raw`S`, name: "요청 크기", description: "read나 write 한 번이 옮기는 byte 수다." },
          { symbol: String.raw`L`, name: "평균 응답 시간", description: "요청을 제출하고 완료를 받기까지 걸리는 평균 시간이다." },
        ],
        assumptions: ["모든 요청의 payload가 4MiB이고 평균 latency가 4ms인 정상 상태를 가정한 설명용 조건이다.", "retry·metadata·replication·tail latency·client CPU 병목은 아직 넣지 않았다."],
        interpretation: "약 8.2는 시험을 시작할 때 쓰는 최소 동시성 힌트일 뿐이다. queue depth를 계속 올린다고 빨라지는 것은 아니어서, 포화한 뒤에는 p99 latency와 application wall time을 함께 본다.",
      },
    },
    {
      section: "mechanism",
      content: {
        question: "물리 용량 2PB에 8+2 소거 코딩을 적용하고 운영 여유 20%를 두면 계획 용량은 얼마일까?",
        idea: "보호 방식의 data 비율을 먼저 곱하고, 그다음 rebuild와 성장에 남길 여유를 뺀다. snapshot·metadata·filesystem reserve는 따로 적어 둔다.",
        formula: String.raw`C_{\mathrm{plan}}=C_{\mathrm{raw}}\times\frac{k}{k+m}\times(1-r)=2\,\mathrm{PB}\times\frac{8}{10}\times0.8=1.28\,\mathrm{PB}`,
        mobileFormula: String.raw`\begin{aligned}C_{\mathrm{usable}}&=2\,\mathrm{PB}\times8/10\\[2pt]&=1.6\,\mathrm{PB}\\C_{\mathrm{plan}}&=1.6\,\mathrm{PB}\times0.8\\[2pt]&=1.28\,\mathrm{PB}\end{aligned}`,
        annotatedFormula: String.raw`\underbrace{C_{\mathrm{plan}}}_{\text{계획 가능 용량}}=\overbrace{2\,\mathrm{PB}}^{\text{raw}}\times\underbrace{\frac{8}{8+2}}_{\text{EC data 비율}}\times\underbrace{(1-0.2)}_{\text{운영 여유}}=1.28\,\mathrm{PB}`,
        operations: [
          { expression: String.raw`2\,\mathrm{PB}\times8/10=1.6\,\mathrm{PB}`, annotation: "parity shard 둘이 차지하는 보호 비용을 반영한 usable 값이다." },
          { expression: String.raw`1.6\,\mathrm{PB}\times0.8=1.28\,\mathrm{PB}`, annotation: "20%를 rebuild·성장·불균형에 쓸 여유로 남긴 설명용 값이다." },
        ],
        terms: [
          { symbol: String.raw`k`, name: "data shard 수", description: "원본 payload를 나눠 담는 조각 수다." },
          { symbol: String.raw`m`, name: "parity shard 수", description: "허용하려는 실패를 복구하는 데 쓰는 보호 조각 수다." },
          { symbol: String.raw`r`, name: "운영 reserve", description: "가득 차기 전에 rebuild와 성장에 쓰려고 비워 두는 비율이다." },
        ],
        assumptions: ["(가정) 8+2 EC와 20% reserve를 쓴다.", "작은 object의 space amplification, metadata, snapshot, temporary compaction 공간은 아직 빼지 않았다."],
        interpretation: "2PB를 고객이 쓸 수 있는 용량이라고 약속해서는 안 된다. 제안서에는 raw, 보호 후 usable, 운영 effective, 그리고 제외한 항목을 각각 적는다.",
      },
    },
  ],
  sections: [
    { id: "overview", level: "S", title: "1. 저장 완료 표시는 있었는데 복구하지 못했다", bridge: "실패 사건 하나에서 출발한다. 글 전체가 이 실패가 던지는 다음 질문만 따라간다.", paragraphs: [
      "(가정) B300 128개를 쓰는 16-node 학습 작업이 있다. dataset을 읽으며 학습하던 작업이 8TB checkpoint를 저장하기 시작했고, 계산은 곧 다시 돌았으며 화면에는 최신 저장 세대가 떴다. 그런데 저장 도중 node 하나가 사라지자 그 세대로는 재시작하지 못했다.",
      "처리량이 높았는데도 복구에 실패한 까닭은 byte 전송, 요청 반환, 장애 뒤에도 남는 저장, application restore의 완료 조건이 서로 다르기 때문이다. 제품을 많이 아는 것만으로는 스토리지를 깊게 이해했다고 할 수 없고, 네 조건을 한 요청의 경로와 같은 시간축에서 증명할 수 있어야 한다.",
      "그래서 물음은 하나로 모인다. 4MiB read 한 건과 checkpoint write 한 건은 어디를 지나며, 어떤 응답까지 받아야 복구할 수 있는 완료라고 말할 수 있을까?",
    ] },
    { id: "black-box", level: "B", title: "2. 입출력 요청은 네 구간을 거친다", bridge: "복구 실패는 완료 조건이 섞인 데서 생겼다. 먼저 제품명을 빼고 책임 구간만 나눈다.", paragraphs: [
      "학습 작업은 파일 이름과 읽을 위치, 4MiB buffer를 첫 구간에 건넨다. 둘째 구간은 같은 내용이 메모리에 있는지 살피고 파일의 위치를 찾고, 셋째 구간은 요청을 줄 세워 장치나 원격 서버로 옮긴다. 마지막 구간은 data copy가 합의한 고장 범위를 겪고도 남아 있는지를 판단한다.",
      "읽기는 마지막 구간에서 가져온 4MiB가 학습 작업에 돌아와야 끝난다. 쓰기는 더 길어서, 한 process가 byte를 넘긴 뒤에도 다른 process의 조각과 전체 세대를 가리키는 목록, 그리고 장애 뒤에 다시 읽을 수 있다는 확인이 남는다.",
      "GPU 사용률과 disk 사용률을 나란히 놓고 봐서는 처음 기다린 곳이 드러나지 않는 것도 이 때문이다. 네 구간의 시작·완료 시각을 맞춘 다음, 같은 요청이 어느 구간에 오래 머물렀는지 찾아야 한다.",
    ] },
    { id: "case", level: "0", title: "3. 4MiB씩 읽을 때 8GiB/s를 내려면 2,048 IOPS가 필요하다", bridge: "네 구간을 그렸으니 이제 PoC의 처리량을 실제 요청 수로 바꾼다.", paragraphs: [
      "클라이언트 16개가 합쳐서 8GiB/s로 읽고 요청 하나가 4MiB라고 가정한다. 1초에 요청 2,048개가 끝나야 한다. 클라이언트 하나당 평균 512MiB/s, 곧 초당 4MiB 요청 128개다. 클라이언트 수를 빼면 한 프로세스에 필요한 처리량인지 전체 처리량인지 구분할 수 없다.",
      "평균 응답 시간이 4ms라면 Little's law에 따라 경로 안에는 평균 약 8.2개의 요청이 있어야 한다. 그렇다고 `iodepth=8`을 정답으로 고르라는 뜻은 아니고, 실제 client 수와 요청 분포, achieved depth를 확인할 때 처음 대보는 검산값이다.",
      "요청 크기를 4KiB로 바꾸면 같은 8GiB/s에 약 210만 IOPS가 든다. 처리량은 같아도 문제의 모양이 달라진 셈인데, 그렇다면 데이터를 모두 GPU 가까이에 두면 해결될까?",
    ] },
    { id: "picture", level: "1", title: "4. 데이터를 한 노드에 모으면 노드 장애로 전부 잃을 수 있다", bridge: "요청 수는 계산했다. 이제 가장 가까운 저장 공간 하나에 일을 모두 맡길 때 무엇이 문제인지 살핀다.", paragraphs: [
      "Dataset 조각을 계산 node 안에 복사해 두면 반복 read가 짧아진다. 다만 node가 사라지면 복사본도 함께 사라지므로, 원본에서 다시 만들 수 있는 data만 여기에 둘 수 있다.",
      "여러 worker가 같은 파일 이름을 열고 checkpoint 한 세대를 함께 공개하려면 모두에게 똑같이 보이는 파일 tree가 있어야 한다. 장기 원본과 여러 version을 보존하는 일은 또 다른 문제여서, 여기서는 file rename보다 key와 lifecycle이 더 중요하다.",
      "결국 계층 하나를 가장 빠르게 만든다고 풀리는 문제가 아니다. 다시 만들 수 있는 복사본, 여러 worker가 함께 쓰는 현재 상태, 오래 남길 원본을 나눈 뒤 각 data가 어디까지 잃어도 되는지를 정해야 한다.",
    ] },
    { id: "need", level: "2", title: "5. 데이터마다 보관해야 하는 기간이 다르다", bridge: "앞의 사례에서 데이터를 보관 기간에 따라 세 가지로 분류한다.", paragraphs: [
      "Dataset 원본은 학습 node를 바꿔 끼운 뒤에도 남아야 한다. 원본에서 만든 읽기 복사본은 사라져도 다시 채우면 되니 node 가까이에 두고 속도를 얻는다. 둘을 똑같이 ‘저장본’이라 부르면 장애 뒤에 무엇을 다시 받아야 하는지 정할 수 없다.",
      "Checkpoint는 process 하나의 쓰기가 끝났다고 완성되지 않는다. 모든 rank의 shard가 쓰이고, 전체 세대를 가리키는 목록이 공개되고, restart가 그 세대를 실제로 읽을 수 있어야 한다. 계산이 다시 시작된 시각과 복구할 수 있는 저장이 끝난 시각을 따로 적는 이유다.",
      "역할은 이만하면 충분히 봤다. 이제 세 계층과 메모리·지연 현상에 표준 이름을 붙인다.",
    ] },
    { id: "names", level: "3", title: "6. 저장장치와 파일 시스템은 각각 어떤 일을 할까", bridge: "역할을 먼저 봤으니 이제부터는 같은 대상을 표준 용어로만 부른다.", paragraphs: [
      "node 안에 두고 다시 만들 수 있는 읽기 복사본이 local NVMe cache다. 여러 client가 같은 file tree를 함께 보는 계층은 shared 또는 parallel filesystem이고, key와 version으로 장기 원본을 두는 계층은 object storage다.",
      "Linux가 file 내용을 memory에 붙들어 두는 영역을 page cache라 하고, 그 영향을 줄여 buffer와 device 사이에서 I/O를 요청하는 방식을 direct I/O라 한다. 대부분의 요청보다 유난히 느린 끝자락의 응답 시간은 tail latency다.",
      "이제 local NVMe cache, shared filesystem, object storage는 서로 바꿔 부르지 않는다. 셋은 속도 순위로 고르는 것이 아니라 source of truth, 공유 방식, 완료 조건으로 고른다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 4MiB 읽기 요청과 체크포인트 저장 과정을 따라간다", bridge: "앞의 사례에서 읽기와 저장에 걸린 시간이 구간마다 어떻게 달라지는지 살펴본다.", paragraphs: [
      "Read는 `pread64(fd, buffer, 4MiB, offset)`에서 시작한다. Page cache miss면 filesystem이 file offset을 data 위치로 바꾸고 local NVMe나 shared filesystem client가 요청을 queue에 넣는다. 4MiB가 buffer에 돌아온 뒤에도 decode와 host-to-device copy까지 끝나야 GPU가 그 batch를 계산한다.",
      "Checkpoint write는 임시 shard에 byte를 쓰고 file data가 완료되기를 기다린 뒤, 같은 filesystem 안에서 최종 이름으로 바꾼다. global manifest는 rank별 shard가 모두 성공한 뒤에야 공개하고, restore checksum을 통과한 세대만 complete로 적는다.",
      "(가정) 8TB를 120초에 쓰려면 payload만 약 66.7GB/s다. NVIDIA의 약 12.5Gb/s/GPU 지침을 128 GPU에 적용한 200GB/s는 이와 별개인 aggregate sizing 기준이다. 두 숫자가 같은 시간창에 겹치는지부터 확인한 다음 network·metadata·보호 비용을 더한다.",
    ] },
    { id: "source", level: "5", title: "8. Linux에서 처음 느려진 구간을 찾는다", bridge: "요청 하나가 바뀌는 과정을 따라왔다. 이제 kernel 구조와 실제 관측값을 맞춰 본다.", paragraphs: [
      "Linux VFS의 `address_space`에는 cached page와 page 수, 다음 writeback 위치, 최근 writeback error가 들어 있다. Filesystem이 block I/O를 만들면 `bio`가 device·operation·payload 위치와 완료 상태를 들고 내려가고, blk-mq는 이를 `request`로 묶어 CPU 쪽 queue와 hardware dispatch queue를 거쳐 driver에 넘긴다.",
      "구조 이름을 외우려는 것은 아니다. `strace`로 4MiB 요청과 `fsync` 시간을 보고, 같은 시각의 `iostat -x`에서 await·queue·utilization을 확인한다. Shared filesystem이라면 그 사이에 client protocol·NIC·server 지표를 끼워 넣어 처음 늘어난 대기 시간을 찾는다.",
      "여기까지 오면 ‘disk가 바쁘다’에 그치지 않고 ‘어느 process의 어느 요청이 어느 queue에서 기다렸다’고 말할 수 있다.",
    ] },
    { id: "comparison", level: "6", title: "9. Elice 공개 자료를 바탕으로 PoC에서 확인할 질문을 정한다", bridge: "관측할 자리를 찾았다. 이제 공개된 interface와 아직 물어야 하는 구현을 갈라 놓는다.", paragraphs: [
      "Elice 공개 가이드는 ECI의 block storage·object storage·parallel filesystem을 구분한다. 그러니 가상 사건의 OS disk, shared checkpoint tree, 장기 dataset 원본을 어느 interface에 둘지부터 묻는다. 다만 공개 문서만으로는 parallel filesystem의 제품·보호 방식·metadata 구조·보장 처리량을 정할 수 없다.",
      "Elice B300 기술 글은 host의 GPU·NIC·NVMe 역할과 물리 topology를 확인하고, guest에서도 의미 있는 인접 관계를 재현한 뒤 같은 software와 benchmark 조건으로 비교했다. Storage PoC도 이 방법 그대로다. VM에 보이는 volume에서 physical device·network·cache까지 경로를 적고, 같은 manifest로 local·shared·object 후보를 견준다.",
      "local block path는 fio로, shared payload는 IOR로, metadata는 mdtest로 나눠 본다. PyTorch DCP의 `async_save()`를 쓴다면 GPU가 다시 도는 시각과 돌려받은 Future가 끝나는 시각을 따로 적는다. 마지막 판정은 실제 data loader와 checkpoint restore의 몫이다.",
      "새 NVMe에 fio를 바로 돌리면 처음 몇 라운드는 높게 나온다. SNIA SSS PTS 2.0.2(2020년 10월 1일 발행)는 갓 꺼낸 FOB(Fresh Out of the Box) 장치가 잠깐 높은 성능을 내다가 그 workload에 맞는 안정 상태로 내려온다고 적고, 측정은 그 안정 상태인 Steady State에서만 하라고 한다(3.1절). 첫 성능은 수명 대부분을 대표하지 못하는 일시적 거동이라는 이유다.",
      "Steady State 판정은 정의 2.1.24의 두 조건이다. 추적 변수가 라운드별 평균 IOPS라면 측정 창 안의 최대−최소가 창 평균의 20% 이내여야 하고, 그 값들에 맞춘 최적 직선의 최대−최소도 창 평균의 10% 이내여야 한다.",
      "(가정) 창 평균이 100,000 IOPS라면 실측 범위는 20,000 이내, 직선 기울기에서 생기는 차이는 10,000 이내다. 측정 창은 Steady State를 유지했다고 본 라운드 x와 그 앞 네 라운드, 곧 x−4부터 x까지 다섯 라운드다(정의 2.1.13).",
      "그 앞에서 미리 써 두는 일이 pre-conditioning이다. 규격은 시험 workload와 무관한 쓰기로 수렴을 돕는 Workload Independent Pre-conditioning과 시험 workload 자체로 쓰는 Workload Dependent Pre-conditioning을 나눈다(정의 2.1.18).",
      "IOPS 시험(7.2절)의 WIPC는 128KiB 순차 쓰기로 사용자 용량의 2배를 쓰며, 25라운드까지 Steady State에 닿지 않으면 계속 돌리거나 x라운드에서 멈추되 측정 창은 x−4부터 x로 둔다.",
      "아래 원장에서 ‘precondition’이라 쓴 조건이 이 절차인데, 어디까지나 장치 규격이라 filesystem·application 시험을 대신하지는 못한다(2026-10-10 PDF 확인).",
      "NAVER·Kakao·우아한형제들·당근 사례는 이 질문을 거들 뿐이다. Cache의 원본, small-file 유지비, 실제 workload 재현, online source 부하 격리만 빌려 오고, 당시 version과 수치는 B300 환경의 보장값으로 쓰지 않는다.",
    ] },
    { id: "limits", level: "7", title: "10. 복원까지 확인한 뒤 스토리지를 선택한다", bridge: "PoC가 정상 상태를 통과했다. 처음 사건처럼 node가 사라진 뒤에도 같은 답이 나오는지 확인할 차례다.", paragraphs: [
      "결론부터 말하면 정상 상태의 최고 GB/s만으로는 합격이 아니다. 허용한 장애를 넣은 상태와 rebuild 중에도 foreground p99를 지키고, 마지막 complete checkpoint를 실제로 restore해 목표 시점부터 다시 계산해야 합격이다. 아래 CORVAULT 계산은 이 결론을 대신하는 제품 추천이 아니라, raw 용량·예비 공간·rebuild 구조가 왜 검수표에 들어가야 하는지 보여 주는 구체적 사례 하나다.",
      "대표 dataset read와 checkpoint write를 먼저 정상 상태에서 돌린다. 그다음 drive·storage node·network path 하나를 끊고 같은 작업을 이어 가면서, degraded 상태와 rebuild 중의 p99, slowest rank, error, 남은 공간, 복구 예상 시간을 한 시간축에 남긴다.",
      "Raw 2PB에 8+2 EC를 적용하면 설명용 usable capacity는 1.6PB이고, 여기서 rebuild와 성장 몫 20%를 남기면 계획값은 1.28PB가 된다. Snapshot·metadata·작은 object·compaction 임시 공간은 아직 빼지 않았으니 별도 열에 적는다.",
      "같은 2PB급 용량을 drive 상자 하나에 담으면 rebuild 시간이 새 문제로 떠오른다. (가정) 24TB HDD 106개를 담은 4U 장비의 raw는 106×24 = 2,544TB다. 전통적인 8+2 RAID는 drive 10개가 한 묶음이어서, 하나가 고장 나면 남은 9개에서 읽어 예비 drive 한 대에 24TB를 다시 써야 한다.",
      "(가정) 그 예비 drive가 초당 250MB를 쓴다면 24TB ÷ 250MB/s = 96,000초, 쓰기에만 약 27시간이 걸린다. 그사이 같은 묶음에서 drive 두 개가 더 고장 나면 data를 잃는다. 속도를 붙잡는 것은 parity 계산이 아니라, 다시 쓸 24TB를 drive 한 대가 받아야 하는 구조다.",
      "그렇다면 다시 쓸 24TB를 여러 drive가 나눠 받으면 된다. 8+2 stripe를 106개 drive 전체에 흩어 놓고, 예비 공간도 전용 drive 대신 모든 drive에 조금씩 남겨 둔다. Drive 하나가 빠져도 그 drive에 조각이 있던 stripe만 손상되고, 복구는 남은 105대가 함께 읽고 쓴다.",
      "Seagate Exos CORVAULT는 이 방식을 이중화한 active-active controller에 담은 4U106 block storage 장비다. Seagate는 이 분산 erasure coding을 ADAPT(Autonomic Distributed Allocation Protection Technology)라고 부른다.",
      "Storage Management Guide는 drive 하나가 고장 나도 모든 stripe가 손상되지는 않으며, 교체 drive를 기다리지 않고 바로 재구축을 시작한다고 적는다.",
      "ADAPT가 기본으로 남기는 예비 공간은 disk group에서 가장 큰 drive 두 개의 합이다. 앞의 상자라면 48TB를 먼저 빼고 8+2를 적용하므로 (2,544 − 48) × 8/10 ≈ 1,997TB가 보호 후 usable이고, 위 2PB 원장에는 ‘분산 예비 공간’ 한 줄이 늘어나는 셈이다. Stripe 폭은 기본 8+2이며, 2025년 CLI 가이드는 16+2·8+3·16+3도 적는다.",
      "복구 시간의 감은 Seagate의 2018년 ADAPT 기술 문서에서 얻을 수 있다. Drive 하나를 재구축하는 데 전통적 RAID 8+2는 55.5시간, ADAPT는 drive 24개에서 24시간, 56개에서 10시간, 106개에서 5.3시간이 걸리고, 재구축 중 성능 저하는 41%에서 6%로 줄어든다. 다만 Seagate가 ‘modeled numbers’라고 밝힌 당시 drive 용량 기준 값이라 24TB drive에 그대로 옮기지 않는다.",
      "drive 전체가 아니라 head 하나가 고장 원인일 때도 있다. CORVAULT의 ADR(Autonomous Drive Regeneration)은 고장 난 head와 그 면을 논리적으로 떼어 내고(1단계, 짧음), 줄어든 용량으로 drive를 다시 포맷한 뒤(2단계, 수 시간) 같은 disk group에 돌려보낸다. 그동안에는 ADAPT 예비 공간이 보호를 유지하고, drive가 돌아오면 rebalance가 예비 공간을 다시 채운다.",
      "(가정) 면이 20개인 24TB drive라면 한 면을 잃고 22.8TB로 돌아온다. ADR이 줄이는 것은 교체 작업과 버려지는 drive이지 재구축 자체가 아니다. 한 번에 drive 하나만 처리하고, ADAPT disk group에서만 돌며, 잠금 상태의 FDE drive에서는 돌지 않는다.",
      "그래서 PoC에서는 ‘8+2’나 ‘self-healing’ 같은 설정 이름 대신 세 숫자를 받는다. 실제 drive 용량에서 하나가 빠졌을 때의 재구축 시간, 재구축 중 dataset read·checkpoint write의 p99, 예비 공간을 뺀 usable이다.",
      "데이터시트는 4U106 한 대에 순차 읽기 12GB/s·쓰기 10GB/s, controller마다 mini-SAS HD 4포트를 적는데, 200GB/s read가 기준이면 이 수치만으로도 200 ÷ 12 ≈ 17대가 든다.",
      "CORVAULT는 SAS로 붙는 block 장비라서, 여러 node가 함께 보는 file tree나 S3 object는 그 위에 얹는 software가 만든다. Seagate는 그 예로 OSNexus QuantaStor를 들고, ADAPT 위에 software RAID나 erasure coding을 다시 얹는 구성을 설명한다. 이러면 두 층의 보호 비용과 재구축이 겹치므로 capacity 원장과 장애 시험을 층마다 따로 남긴다.",
      "끝으로 기존과 다른 node 수에서 마지막 complete checkpoint를 읽어 checksum과 optimizer step을 확인한다. 이 restore가 RPO·RTO 안에 끝나야 채택한다. Replication 수, snapshot이 있다는 사실, 정상 상태 GB/s만으로는 이 결론을 대신하지 못한다.",
      "이 역설계안을 전달할 때는 확정 설계가 아니라는 점을 드러낸다. 공개 자료로 확인한 사실, 가정한 숫자, 벤더·DC·application owner에게 확인할 값을 차례로 밝히면 부풀리지 않고도 설계 판단을 보여 줄 수 있다.",
    ] },
  ],
  overviewFlow: { title: "아직 제품명을 붙이지 않은 네 책임 구간", steps: [
    { actor: "요청을 만드는 곳", movement: "파일 이름·위치·4MiB buffer와 어디까지를 끝으로 볼지를 넘긴다.", receives: "read 또는 write" },
    { actor: "잠시 보관하고 위치를 찾는 곳", movement: "같은 내용이 memory에 있는지 확인하고 file의 논리 위치를 찾는다.", receives: "cache hit 또는 다음 요청" },
    { actor: "줄 세우고 옮기는 곳", movement: "요청을 device나 원격 server로 보내고 완료를 위로 돌려준다.", receives: "진행 중인 요청과 응답" },
    { actor: "장애 뒤에도 남기는 곳", movement: "합의한 수의 copy나 shard가 남아 다시 읽히는지 확인한다.", receives: "복구 가능한 data" },
  ] },
  numericCase: { title: "처리량을 요청 수와 큐 길이로 환산한다", steps: [
    { label: "Payload 목표", value: "8GiB/s", detail: "설명용 application requirement" },
    { label: "4MiB 요청", value: "2,048 IOPS", detail: "8,192MiB/s ÷ 4MiB" },
    { label: "평균 4ms", value: "약 8.2 in flight", detail: "2,048/s × 0.004s" },
  ] },
  decision: { title: "데이터를 역할에 따라 세 가지로 나눈다", question: "노드를 잃으면 어떤 데이터는 다시 만들 수 있고 어떤 데이터는 반드시 남아야 할까?", options: [
    { signal: "원본에서 다시 만들 수 있고 node 하나에서 반복해 읽는다.", choose: "node 안의 읽기 복사본", why: "가까이 두어 read를 줄이고, node를 잃으면 다시 채운다." },
    { signal: "여러 worker가 같은 file tree와 완료 세대를 함께 봐야 한다.", choose: "공동 작업 공간", why: "이름·동시 접근·완료 공개와 장애 복구를 함께 시험한다." },
    { signal: "장기 원본과 여러 version을 key 기준으로 남겨야 한다.", choose: "오래 남길 원본 공간", why: "Lifecycle과 consistency를 확인하고, 학습 앞에는 읽기 복사본을 둘 수 있다." },
  ] },
  terms: { title: "앞에서 본 역할의 실제 이름", items: [
    { term: "Local NVMe cache", description: "원본에서 다시 만들 수 있는 shard를 compute node 가까이에 두는 계층이다.", example: "같은 dataset shard를 여러 epoch에 걸쳐 반복해 읽는다.", boundary: "node와 함께 사라질 수 있으므로 유일한 원본이나 마지막 checkpoint 자리로 쓰지 않는다." },
    { term: "Shared·parallel filesystem", description: "여러 client가 같은 file namespace를 보며 병렬로 읽고 쓰는 계층이다.", example: "128 ranks가 shard를 쓰고 checkpoint 한 세대를 공개한다.", boundary: "POSIX라는 이름만으로 metadata scale·stripe·장애 중 성능이 보장되지는 않는다." },
    { term: "Object storage", description: "File tree보다 key·version·lifecycle을 중심에 두고 원본과 artifact를 보관하는 계층이다.", example: "장기 dataset과 완료 checkpoint를 version별 key로 남긴다.", boundary: "여러 file의 atomic rename이나 POSIX lock을 그대로 기대할 수는 없다." },
    { term: "페이지 캐시(page cache)", description: "파일 내용을 메모리에 보관하면서 dirty·writeback 상태를 관리하는 OS 영역이다.", example: "짧은 buffered read는 장치가 아니라 DRAM의 cached page를 읽을 수 있다.", boundary: "cache hit 처리량을 장치나 공유 storage의 성능이라고 보고해서는 안 된다." },
    { term: "직접 입출력(direct I/O)", description: "page cache의 영향을 줄이고 application buffer와 장치 사이의 전송을 시도하는 방식이다.", example: "fio에 `direct=1`을 주어 local NVMe baseline을 잰다.", boundary: "`O_DIRECT`만으로는 data·metadata의 영속 저장이 보장되지 않는다. open(2)에 따르면 buffer 주소·길이·file offset의 정렬 조건은 filesystem과 kernel마다 다르고, Linux 2.6부터는 대개 장치의 logical block size(보통 512바이트) 배수다. 어긋난 요청은 EINVAL로 실패하거나 buffered I/O로 바뀔 수 있다." },
    { term: "꼬리 지연(tail latency)", description: "요청 분포에서 가장 느린 쪽의 응답 시간이다.", example: "128 ranks 가운데 가장 느린 rank의 p99 read가 다음 training step을 늦춘다.", boundary: "평균 latency와 aggregate 처리량만 봐서는 tail을 알 수 없다." },
  ] },
  algorithm: { title: "4MiB 읽기 요청과 체크포인트 한 세대가 각각 완료되는 과정", input: ["path", "offset", "4MiB buffer", "8TB checkpoint", "120초 deadline"], steps: [
    { code: "pread64(fd, buffer, 4MiB, offset)", note: "page cache hit인지 miss인지, syscall에 걸린 시간은 얼마인지 적는다." },
    { code: "file_offset→data_location→request_queue", note: "local NVMe면 block queue를, shared filesystem이면 client·network·server queue를 표시한다." },
    { code: "4MiB→decode→host_to_device→GPU", note: "storage가 응답한 시각과 GPU가 batch를 받은 시각을 나눈다." },
    { code: "write(tmp_shard)→fsync(file)→rename(final_shard)", note: "rank 하나의 shard를 임시 이름에서 최종 이름으로 바꾼다." },
    { code: "all_ranks_complete→publish(global_manifest)", note: "모든 shard가 성공하기 전에는 그 세대를 restart 후보로 공개하지 않는다." },
    { code: "restore(global_manifest)→checksum·optimizer_step", note: "다른 node 수에서도 읽힌 세대만 complete로 적는다." },
  ], output: "요청 반환·durable publish·restore 시각이 각각 찍힌 한 세대의 timeline", repeatUntil: "Request size, client 수, cache 상태, software manifest, failure domain 중 하나라도 바뀌면 다시 실행한다." },
  sources: [
    { source: "Linux Kernel · VFS", excerpt: "This tree maintains information about the PG_Dirty and PG_Writeback status of each page, so that pages with either of these flags can be found quickly.", application: "Buffered write의 `write()` 반환과 backing storage의 writeback·error 보고를 서로 다른 완료 시점으로 설명한다.", citation: "Linux Kernel Documentation, Overview of the Linux Virtual File System", href: "https://docs.kernel.org/filesystems/vfs.html", note: "Page cache의 address_space, Dirty·Writeback, 그리고 fsync에서 writeback error를 회수하는 방식을 다루는 현재 kernel 문서다." },
    { source: "NVIDIA HGX AI Factory · Certified Storage", excerpt: "approximately 12.5 Gb/s per GPU", application: "GPU 128개에 곱해 1.6Tb/s, 곧 200GB/s의 aggregate sizing 기준선을 만들되 workload 보장값과는 분리한다.", citation: "NVIDIA, HGX AI Factory Certified Storage", href: "https://docs.nvidia.com/enterprise-reference-architectures/hgx-ai-factory/latest/nvidia-certified-storage.html", note: "HGX B300 cluster용 공개 sizing guideline과 certified storage program의 범위를 확인한다." },
  ],
  review: [
    "4MiB 요청으로 8GiB/s를 내고 평균 latency가 4ms라면, 필요한 IOPS와 in-flight 수는 얼마일까? (답: 3절)",
    "`write()` 성공, `fsync()` 완료, distributed checkpoint publish는 왜 같은 뜻이 아닐까? (답: 5절)",
    "스토리지를 채택하기 전에 정상 상태 말고 어떤 고장·복구 시험을 해야 할까? (답: 10절)",
  ],
};

export const rackPowerCoolingData: AiInfrastructureArticleData = {
  engineeringDepth: rackPowerCoolingDepth,
  formulas: [
    {
      section: "mechanism",
      content: {
        question: "B300 16대의 평균 열 가운데 90%를 물로 받고 온도차를 10°C로 두면 필요한 유량은 얼마일까?",
        idea: "서버 평균 전력을 열부하로 보고 그중 물이 받는 몫을 비열과 공급·환수 온도차로 나누면 된다. 그 전에 평균 전력과 피크 전력부터 따로 계산해 둔다.",
        formula: String.raw`P_{\mathrm{avg}}=16\times14.5=232\,\mathrm{kW},\quad P_{\mathrm{peak}}=16\times19=304\,\mathrm{kW},\quad\dot m=\frac{0.9P_{\mathrm{avg}}}{c_p\Delta T}\approx4.99\,\mathrm{kg/s}`,
        mobileFormula: String.raw`\begin{aligned}P_{\mathrm{avg}}&=16\times14.5\\[2pt]&=232\,\mathrm{kW}\\P_{\mathrm{peak}}&=16\times19\\[2pt]&=304\,\mathrm{kW}\\Q_{\mathrm{water}}&=0.9\times232\\[3pt]&=208.8\,\mathrm{kW}\\\dot m&=\frac{208.8}{4.186\times10}\\[2pt]&\approx4.99\,\mathrm{kg/s}\end{aligned}`,
        annotatedFormula: String.raw`\begin{aligned}\underbrace{P_{\mathrm{avg}}}_{\text{평균 IT 부하}}&=232\,\mathrm{kW}&\underbrace{P_{\mathrm{peak}}}_{\text{피크 IT 부하}}&=304\,\mathrm{kW}\\\underbrace{Q_{\mathrm{water}}}_{\text{물이 받는 열}}&=0.9P_{\mathrm{avg}}=208.8\,\mathrm{kW}\\\underbrace{\dot m}_{\text{필요 질량 유량}}&=\frac{Q_{\mathrm{water}}}{\underbrace{c_p\Delta T}_{\text{물 1kg의 운반량}}}\approx4.99\,\mathrm{kg/s}\end{aligned}`,
        operations: [
          { expression: String.raw`16\times14.5=232\,\mathrm{kW}`, annotation: "설명용 평균 전력을 16대만큼 합한다." },
          { expression: String.raw`0.9\times232=208.8\,\mathrm{kW}`, annotation: "전체 평균 열 가운데 90%가 물로 간다는 가정이다." },
          { expression: String.raw`\frac{208.8}{4.186\times10}\approx4.99\,\mathrm{kg/s}`, annotation: "물의 비열과 10°C 온도차로 나누면 질량 유량이 남는다." },
        ],
        terms: [
          { symbol: String.raw`P_{\mathrm{avg}},P_{\mathrm{peak}}`, name: "평균·피크 IT 부하", description: "같은 16대라도 배전과 냉각에서 쓰임이 다른 두 planning 값." },
          { symbol: String.raw`\dot m`, name: "질량 유량", description: "매초 열교환기를 지나는 물의 질량." },
          { symbol: String.raw`c_p`, name: "물의 비열", description: "이 계산에서는 약 4.186kJ/(kg·°C)를 쓴다." },
          { symbol: String.raw`\Delta T`, name: "공급·환수 온도차", description: "설명용으로 10°C라고 가정한다." },
        ],
        assumptions: ["정상 상태에서 물의 물성이 일정하고 평균 열의 90%가 수측으로 포집된다고 본다.", "펌프 열·압력 손실·열교환기 접근 온도·수질·N+1 여유는 이 식에 들어 있지 않다."],
        interpretation: "약 4.99kg/s는 시설팀과 용량을 놓고 이야기를 시작할 때 쓰는 1차 검산값이라서, 배관 직경이나 CDU 승인 용량을 대신하지 못한다.",
      },
    },
  ],
  sections: [
    { id: "overview", level: "S", title: "1. 랙에 자리는 남았는데 네 번째 서버를 켜지 못한다", bridge: "빈 U가 있다고 설치할 수 있는 것은 아니었다. 그래서 들어온 전력이 열이 되어 밖으로 나갈 때까지 같은 부하를 따라가 본다.", paragraphs: [
      "(가정) 랙 하나에 B300 서버 네 대를 올렸더니 물리 공간은 맞았다. 그런데 피크 부하에서 한쪽 급전이 정격에 가까워지고 냉각수 환수 온도도 계속 올랐다. 평균 전력만 보고 승인한 탓에, feed 하나나 pump 하나가 빠지면 네 대를 유지하지 못한다.",
      "전기와 냉방을 별도 표로 계산하면 안 되는 이유가 여기 있다. 서버가 받은 전력은 거의 전부 열로 바뀌기 때문에, 같은 16노드의 평균·피크·고장 상태를 전원 입구에서 실외 열 방출까지 한 번도 바꾸지 않고 따라가야 한다.",
    ] },
    { id: "black-box", level: "B", title: "2. 콘센트에서 실외 열 방출까지", bridge: "전력과 열은 같은 장부에 적어야 한다. 이제 에너지가 지나가는 관문을 차례로 본다.", paragraphs: [
      "시설 전원은 변압·UPS·배전·rack feed를 거쳐 서버 입력에 닿는다. 서버 안에서 계산과 fan에 쓰인 전력은 열이 되어 공기나 냉각수로 옮겨지고, 그 열은 열교환기와 facility loop를 지나 chiller·cooling tower 같은 최종 방출 설비에 이른다.",
      "어느 한 구간의 용량이 작아도 전체가 그 값에 묶인다. PDU가 충분해도 한쪽 feed가 죽었을 때 남은 경로가 피크를 받지 못하면 rack은 돌릴 수 없고, 열교환기가 넉넉해도 facility water의 온도·유량이 맞지 않으면 마찬가지다.",
    ] },
    { id: "case", level: "0", title: "3. 16대의 평균 232kW와 피크 304kW", bridge: "전체 경로가 정해졌으니, NVIDIA 공개 planning 값에 16노드를 넣어 시설 기준선을 만든다.", paragraphs: [
      "NVIDIA의 B300 data center guide가 DC busbar 시스템 한 대에 제시하는 값은 예상 시스템 전력 14.5kW와 예상 피크 19kW다. 둘 다 공급 공기 25°C를 전제로 한 추정치이며, ‘평균’이라는 말은 rack 표(58kW Average)에만 붙는다. 여기서는 14.5kW를 평균으로 읽는다.",
      "그렇게 세면 16대의 서버만 평균 232kW, 피크 304kW다. AC rack PDU 모델은 대당 15kW와 19.7kW라서 같은 16대라도 평균 240kW, 피크 315.2kW가 된다. 스위치·스토리지·관리 노드와 냉각 장치 자체의 전력은 어느 합에도 아직 들어가지 않았다.",
      "빠진 몫의 크기는 같은 guide의 64-node SU 전력표에서 볼 수 있다. B300 rack 16개가 평균 820kVA·피크 1228kVA인데, 여기에 network·management·storage rack 8개의 104/105kVA, CDU 2대의 24/70kVA, RDHx 24대의 27/47kVA가 붙어 합계는 975/1450kVA다.",
      "냉각 장치만 따져도 평균 51kVA, 피크 117kVA나 되므로 cooling auxiliary 전력은 서버 합과 다른 행으로 잡는다.",
      "서버를 랙에 나눠 담는 방법도 둘이다. DC 고밀도안은 4대씩 넣어 compute rack 4개를 쓰고 rack당 평균 58kW, 피크 76kW를 받는다. AC 저밀도안은 2대씩 8개 rack에 넣는 대신 rack당 평균 30kW, 피크 39.4kW로 낮아진다. 서버 수가 같아도 전원 방식과 rack·공조·케이블 경로는 달라진다.",
    ] },
    { id: "picture", level: "1", title: "4. 저밀도냐 고밀도냐는 현장 제약이 정한다", bridge: "총전력이 같아도 rack 수는 갈린다. 그렇다면 어느 밀도를 고를 때 무엇을 치르게 될까?", paragraphs: [
      "고밀도는 바닥 면적과 cable 거리를 아껴 주는 대신 rack당 76kW 피크와 큰 airflow, 특수 배전·보조 냉각을 요구한다. 기존 전산실이 rack당 30~40kW만 받을 수 있다면 서버 수가 맞아도 4대 rack은 놓지 못한다.",
      "반대로 저밀도는 기존 시설에 맞추기 쉽지만 rack 수와 floor space, cable 길이, PDU·rack 부속이 늘어난다. 그래서 계산 끝에 남는 것은 하나의 ‘정답 rack’이 아니라 site constraint에 따라 갈리는 두 후보다.",
    ] },
    { id: "need", level: "2", title: "5. RDHx와 DLC를 같은 수랭으로 부르지 않는다", bridge: "밀도를 고르면 냉각 방식도 따라온다. 둘을 가르는 것은 물이 열을 받는 자리다.", paragraphs: [
      "후면 도어 열교환기(Rear Door Heat Exchanger, RDHx)는 서버가 공기로 내보낸 열을 rack 뒤에서 물로 옮기며, 서버 내부는 여전히 공랭이다. 직접 액체 냉각(Direct Liquid Cooling, DLC)에서는 cold plate가 GPU·CPU 같은 부품의 열을 서버 안에서 냉각수로 바로 받는다.",
      "둘 다 facility water와 열교환해야 할 수 있어도 누수 경계·공기 잔열·공급수 조건·서비스 절차는 서로 다르다. 그러니 B300 공랭 시스템에 active RDHx를 쓰는 공개 배치를 곧바로 DLC 사례라고 부르면 안 된다.",
      "같은 guide에는 “Passive Rear Door Heat Exchangers are not recommended for DGX B300 Systems”라는 문장도 있다. 자체 fan이 없는 passive door는 이 시스템의 권장 선택지가 아니므로, 고밀도안의 door는 active 방식으로 검토한다.",
    ] },
    { id: "names", level: "3", title: "6. PDU·UPS·RDHx·CDU의 경계", bridge: "물이 닿는 자리를 갈랐으니, 전기와 액체 경로에서 자주 섞이는 네 장치의 역할을 붙여 본다.", paragraphs: [
      "무정전 전원 장치(UPS)는 입력이 끊기거나 품질이 나빠질 때 저장 에너지와 전력 변환으로 부하를 이어 주고, 전원 분배 장치(PDU)는 rack이나 설비 구간에 전원을 나누며 계측·보호한다. 어느 쪽도 발전기와 branch circuit 전체를 가리키는 말은 아니다.",
      "RDHx는 rack 배기 공기와 물 사이에 놓인 열교환기다. 냉각수 분배 장치(Coolant Distribution Unit, CDU)는 IT loop와 facility water loop 사이에서 열을 주고받으면서 유량·압력·수질까지 관리하는데, pump·이중화·열교환기 배치는 실제 제품에 따라 다르다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 전력과 냉각 예산을 한 원장에 적는다", bridge: "장치마다 맡는 경계를 알았다. 이제 rack 한 행에서 전력과 열 제거를 함께 검산한다.", paragraphs: [
      "rack마다 먼저 서버 수와 평균·피크 kW, A/B feed와 upstream UPS, PDU connector·phase, feed 하나를 잃은 뒤의 허용 용량을 적는다. 그 행 옆칸에는 air heat와 water-captured heat, 요구 inlet 조건, facility supply/return 온도와 flow, N+1 장치 상태가 이어진다.",
      "(가정) DC 고밀도안의 평균 232kW 가운데 90%를 RDHx가 물로 옮기고 공급·환수 온도차를 10°C로 지킨다면 물이 나를 열은 208.8kW다. 물의 비열을 약 4.186kJ/(kg·K)로 두면 질량 유량은 약 5.0kg/s가 필요하고, 피크 304kW에 같은 가정을 쓰면 약 6.5kg/s다. 남은 공기열과 pump·fan 열은 시설 경로에서 따로 없앤다.",
    ] },
    { id: "source", level: "5", title: "8. B300 공개 평균·피크를 랙 수에 적용하기", bridge: "원장에 전력과 유량이 들어갔다. 마지막으로 NVIDIA의 두 deployment pattern을 이번 사례에 대 본다.", paragraphs: [
      "NVIDIA guide의 고밀도안은 48U MGX rack에 공랭 B300 4대를 넣고 active RDHx를 쓰며, 저밀도안은 전통 공랭 rack에 2대를 넣는다. 16대라면 compute rack이 각각 4개와 8개 필요하다.",
      "다만 공개 값은 planning estimate일 뿐이다. 실제 OEM configuration, workload power cap, ambient와 fan curve, AC·DC power option이 바뀌면 값도 바뀌므로 발주 전에 vendor submittal과 현장 measurement로 갈아 끼운다.",
    ] },
    { id: "comparison", level: "6", title: "9. 싱가포르의 고온 운영 기준은 따로 확인한다", bridge: "장비 쪽 deployment 기준은 여기까지다. 설치 지역의 facility 운영 기준은 별도 축으로 놓고 본다.", paragraphs: [
      "싱가포르 IMDA의 설명에 따르면 SS 697:2023은 tropical climate에서 data center 운영 온도를 26°C 이상으로 단계적으로 높이는 방법과 지침이다. 그렇다고 이 기준을 근거 삼아 장비 inlet 한계를 임의로 올리면 안 되며, server vendor의 환경 범위와 facility risk assessment를 함께 만족해야 한다.",
      "B300 쪽 숫자는 NVIDIA guide에 있다. 사양표의 operating temperature는 10–35°C인데, 정작 공급 공기는 ASHRAE Class A2를 따르되 최대 30°C로 제한하라고 적혀 있다.",
      "ASHRAE 표의 권장(recommended) 범위는 모든 A 등급이 똑같이 18–27°C다. A2의 허용(allowable) 범위 10–35°C에 B300의 30°C 상한을 씌우면 허용 구간은 10–30°C로 좁아지고, 고도 조건까지 붙어 30°C 운전은 해발 1000ft 이하에서만 열린다.",
      "따라서 26°C 공급은 권장 상한 27°C 바로 아래이고 28–30°C는 권장 밖 허용 구간이 된다. 3절의 14.5kW·19kW는 25°C 공급 공기를 기준으로 한 추정치라서 26°C 이상에서는 그대로 쓰지 말고 현장 측정값으로 바꾼다(확인일 2026-11-02).",
      "공급 온도를 높이면 냉각 에너지를 줄일 수 있지만 고밀도 rack의 실제 inlet 분포와 습도·hotspot은 재 봐야 한다. 평균 room temperature 하나를 보고 모든 server inlet이 안전하다고 결론 내릴 수는 없다.",
    ] },
    { id: "limits", level: "7", title: "10. 유량 계산은 설비 승인 도면이 아니다", bridge: "지역 기준까지 맞춰 봤다. 남은 것은 빠른 sizing과 전문 설계 사이의 선을 긋는 일이다.", paragraphs: [
      "약 5.0kg/s라는 값은 steady state, 일정한 비열과 10°C 온도차, 90% heat capture라는 설명용 가정 위에 서 있다. pipe 직경·압력 손실·pump curve·water chemistry·condensation·leak detection·CDU heat exchanger approach temperature는 이 계산에 없다.",
      "솔루션 엔지니어라면 이 숫자를 들고 시설팀에 물을 수 있어야 한다. 그러나 전기 single-line과 수배관 도면을 자격 없이 승인해서는 안 되고, 맡은 일은 vendor·MEP·data center operator가 낸 설계와 N−1 시험 결과를 요구사항 원장에 잇는 데까지다.",
    ] },
  ],
  overviewFlow: { title: "전기가 열로 바뀌어 시설 밖으로 나가는 길", steps: [
    { actor: "전원 경로", movement: "UPS·배전·A/B feed가 rack과 server에 전력을 보낸다.", receives: "평균·피크·N−1 kW" },
    { actor: "서버와 rack", movement: "계산에 쓴 전력이 공기와 물의 열로 바뀐다.", receives: "air heat와 captured heat" },
    { actor: "열 방출", movement: "열교환기와 facility loop가 열을 바깥으로 옮긴다.", receives: "온도·유량·압력·예비 용량" },
  ] },
  numericCase: { title: "B300 서버 16대의 전력 계획에 쓰는 공개 수치", steps: [
    { label: "평균", value: "232kW", detail: "16×14.5kW" },
    { label: "피크", value: "304kW", detail: "16×19kW" },
    { label: "고밀도", value: "4 racks", detail: "DC rack당 4대, 피크 76kW" },
  ] },
  decision: { title: "랙당 서버 수 정하기", question: "현장에서 랙당 최대 전력과 냉각 용량을 얼마나 보장할까?", options: [
    { signal: "76kW peak와 active RDHx, 특수 배전·구조를 지원한다.", choose: "4대 고밀도 후보", why: "면적과 cable 거리는 줄지만 시설 의존성과 장애 영향이 커진다." },
    { signal: "rack당 39.4kW 피크와 전통 공랭만 안정적으로 지원한다.", choose: "2대 저밀도 후보", why: "rack 수는 늘어도 기존 시설 제약에는 맞을 가능성이 크다." },
    { signal: "어느 방식도 N−1과 server inlet을 증명하지 못한다.", choose: "site remediation 또는 다른 위치", why: "server를 주문하기 전에 배전·냉각·바닥·배관 조건부터 확정한다." },
  ] },
  terms: { title: "전기와 물 경로의 네 장치", items: [
    { term: "PDU·UPS", description: "PDU는 전원을 나누며 계측·보호하는 장치이고, UPS는 입력에 이상이 생겼을 때 부하를 이어 주는 전력 장치다.", example: "A feed를 잃으면 B feed와 upstream UPS가 rack peak를 혼자 받는다.", boundary: "두 PDU가 같은 upstream에 묶여 있으면 독립된 failure domain이 아니다." },
    { term: "RDHx", description: "rack 뒤에서 server 배기 공기의 열을 물로 옮기는 후면 도어 열교환기.", example: "공랭 B300 4대의 뜨거운 배기를 active rear door가 받는다.", boundary: "GPU cold plate에 물이 직접 흐르는 DLC와는 다르다." },
    { term: "CDU", description: "IT 냉각수와 facility water 사이에서 열을 교환하고 유량·압력·수질을 관리하는 장치.", example: "열교환기와 pump를 N+1로 두고 unit 하나가 멈춘 상태를 시험한다.", boundary: "chiller·cooling tower 같은 최종 heat rejection 전체를 대신하지는 않는다." },
  ] },
  algorithm: { title: "서버 16대에 필요한 전력과 냉각 용량 계산하기", input: ["16 systems", "14.5kW average", "19kW peak", "site rack limit", "facility water 조건"], steps: [
    { code: "server·network·storage·cooling_aux 전력을_분리", note: "서버 합만으로 site total을 끝내지 않는다." },
    { code: "2대·4대_rack의_평균·피크를_계산", note: "rack 수와 density 후보가 여기서 나온다." },
    { code: "A/B 한쪽_상실에서_남은_path_용량을_검산", note: "정상 합계가 아니라 N−1을 본다." },
    { code: "air·water heat와_온도차·유량을_같은_행에_기록", note: "RDHx와 DLC의 capture boundary를 구분해 둔다." },
    { code: "실제_workload로_power·inlet·flow·throttle을_측정", note: "planning 값이 현장 acceptance 값으로 바뀌는 단계." },
  ], output: "rack별 average·peak·N−1 전력과 air/water 열 제거 원장", repeatUntil: "rack population·power cap·facility 조건이 바뀔 때마다 다시 산정한다." },
  sources: [
    { source: "NVIDIA · Data Center Best Practices with DGX B300", excerpt: "Four air-cooled DGX B300s per 48U MGX rack", application: "16대 예를 4대×4 racks나 2대×8 racks로 나눠 rack 평균·피크를 계산하게 된다.", citation: "NVIDIA, Data Center Best Practices with DGX B300", href: "https://docs.nvidia.com/dgx-pdf/data-center-best-practices-with-dgx-b300-v1.pdf", note: "B300의 고밀도·저밀도 배치, 평균·피크 전력(25°C 공급 공기 기준 추정), 10–35°C operating temperature와 최대 30°C 공급 공기, passive RDHx 비권장, 64-node SU 보조 전력표를 다루는 공식 planning guide다(확인일 2026-11-02)." },
    { source: "Singapore IMDA · Tropical DC Standard", excerpt: "gradual increase in the DC operating temperatures to 26°C and above", application: "싱가포르 고온 운영은 임의 setpoint가 아니라 SS 697 방법과 vendor 환경 범위를 함께 검증해야 하는 별도 조건이 된다.", citation: "IMDA, Tropical Data Centre Standard SS 697:2023", href: "https://www.imda.gov.sg/how-we-can-help/green-dc-roadmap/tropical-dc-standard", note: "tropical climate에서 운영 온도를 안전하게 높이는 방법과 냉각 에너지 절감 범위를 설명하는 싱가포르 공식 안내다." },
  ],
  review: [
    "B300 16대의 평균 232kW와 피크 304kW는 어떻게 계산할까? (답: 3절)",
    "RDHx와 DLC는 물이 열을 받는 지점이 어떻게 다를까? (답: 5절)",
    "약 5.0kg/s 유량이 실제 배관 승인값이 되지 못하는 이유는 무엇일까? (답: 7·10절)",
  ],
};

export const commissioningAcceptanceData: AiInfrastructureArticleData = {
  engineeringDepth: commissioningAcceptanceDepth,
  formulas: [
    {
      section: "case",
      content: {
        question: "16노드에서 노드마다 네 묶음의 검수 증거를 요구하면 최소 몇 개가 필요할까?",
        idea: "노드마다 빠뜨리지 말아야 할 증거 묶음 수에 노드 수를 곱한다. 클러스터·시설 시험은 이 값에 따로 더해야 한다.",
        formula: String.raw`E_{\min}=N_{\mathrm{node}}\times K_{\mathrm{evidence}}=16\times4=64`,
        mobileFormula: String.raw`\begin{aligned}E_{\min}&=N_{\mathrm{node}}\times K_{\mathrm{evidence}}\\&=16\times4=64\end{aligned}`,
        annotatedFormula: String.raw`\underbrace{E_{\min}}_{\text{최소 노드별 결과}}=\underbrace{N_{\mathrm{node}}}_{\text{검수 노드}}\times\underbrace{K_{\mathrm{evidence}}}_{\text{노드당 증거 묶음}}=16\times4=64`,
        operations: [
          { expression: String.raw`16\times4=64`, annotation: "16대 각각에서 inventory·health·stress·network 증거를 하나씩 남긴다." },
        ],
        terms: [
          { symbol: String.raw`E_{\min}`, name: "최소 노드별 결과 수", description: "노드 단위로 추적해야 할 결과 묶음의 하한이다." },
          { symbol: String.raw`N_{\mathrm{node}}`, name: "검수 노드 수", description: "이 사례의 GPU 서버 16대." },
          { symbol: String.raw`K_{\mathrm{evidence}}`, name: "노드당 증거 묶음", description: "이 사례에서 정한 네 종류." },
        ],
        assumptions: ["네 증거 묶음은 모든 노드에 똑같이 적용한다.", "node pair·rail·collective·storage·전력·냉각 시험은 별도다."],
        interpretation: "64개는 node-level 증거의 최소 수일 뿐이다. 파일 개수를 채우는 데서 그치지 않고 serial·명령·버전·threshold·결과까지 함께 남겨야 한다.",
      },
    },
  ],
  sections: [
    { id: "overview", level: "S", title: "1. 서버 16대에 초록불이 켜졌는데 고객은 인수를 거절했다", bridge: "전원과 수량은 맞았는데 끝났다고 증명할 자료가 없는 상황이다. 그렇다면 계약의 한 문장은 어떤 시험과 파일로 바뀌어야 할까?", paragraphs: [
      "(가정) 서버 16대가 모두 켜지고 GPU도 128개로 보였다. 그런데 고객 workload는 목표 시간 안에 끝나지 않았고, cable 하나를 뽑자 여러 rank(분산 작업에서 GPU마다 하나씩 뜨는 프로세스의 번호)가 멈췄다. 어떤 firmware 조합으로 시험했는지도, 직전 정상 결과도 남아 있지 않으니 납품 완료에 서명할 수가 없었다.",
      "여기서 따질 것은 ‘장비가 동작하는가’보다 좁고 엄격하다. 계약 전에 정한 기능·성능·장애·운영 조건을 누가 어떤 명령으로 시험할지, 어느 수치를 넘어야 합격인지, 예외와 복구 절차는 어떤 원문 파일로 넘길지를 정해 두어야 한다.",
    ] },
    { id: "black-box", level: "B", title: "2. 요구사항을 시험하고 인수 근거를 남기는 과정", bridge: "‘완료’를 증거라는 말로 바꿔 놓았다. 요구 하나는 납품까지 어떻게 따라갈까?", paragraphs: [
      "요구사항 하나에는 설계 결정과 BOM 행, 설치 확인, 시험 절차, 합격 문턱, 결과 파일, 예외 승인, 운영 문서가 차례로 매달린다. 어느 단계에서 값이 바뀌면 그 뒤 항목도 다시 검토해야 한다.",
      "정상 상태만 시험해서는 모자란다. cable·NIC·node·feed·pump 같은 구성요소 하나를 잃은 상태와 장시간 부하, 재부팅과 재시작, 잘못된 version을 잡아내는 절차까지 시험에 들어간다.",
    ] },
    { id: "case", level: "0", title: "3. 16대를 네 단계로 검수하면 증거가 64개 남는다", bridge: "요구에서 결과까지 줄을 이었으니, 이제 작은 증거 수를 세어 빠진 곳이 눈에 띄게 해 보자.", paragraphs: [
      "(가정) 16노드 각각에 inventory, health, 단일-node stress, network identity 네 묶음의 증거를 요구하면 node-level 결과가 최소 64개 생긴다. node pair·rail·16노드 collective와 전력·냉각 N−1 시험은 여기에 따로 붙는다.",
      "파일 64개를 모았다고 끝난 것은 아니다. 같은 manifest와 timestamp, serial·rack·port identity, command·입력·threshold·pass/fail이 붙어 있어야 어느 장비의 어떤 상태였는지 다시 확인할 수 있다.",
    ] },
    { id: "picture", level: "1", title: "4. 공장·현장·성능·운영, 네 번의 인수", bridge: "증거의 최소 개수는 셌다. 남은 일은 한 덩어리로 섞이기 쉬운 검수 경계 넷을 갈라놓는 것이다.", paragraphs: [
      "출하 전 공장 시험에서는 주문 구성과 기본 기능을 보고, 현장 시험에서는 실제 rack·전원·cable·주소·냉각 연결을 본다. 성능 시험이 대표 workload와 collective·storage 목표를 검증하고 나면, 운영 인수에서 monitoring·backup·patch·장애 대응·교육과 support escalation을 넘긴다.",
      "공장 시험에 합격했다고 현장 cable과 facility가 증명되지는 않는다. benchmark 합격이 운영팀의 복구 준비를 증명하지 않는 것도 마찬가지라서, 단계마다 분모와 책임자를 따로 둔다.",
    ] },
    { id: "need", level: "2", title: "5. 합격 기준을 발주 뒤에 정하면 왜 다툴까", bridge: "경계를 갈랐어도 합격선이 없으면 판정을 못 한다. acceptance threshold는 왜 제안서에서 먼저 정해야 할까?", paragraphs: [
      "‘NCCL이 빠르게 동작한다’는 문구로는 합격을 가릴 수 없다. node 수, message size, operation, 반복 수, software manifest, 허용 편차와 correctness까지 적혀 있어야 납품자와 고객이 같은 결과를 놓고 판단한다.",
      "아직 수치가 없으면 기준선을 재는 절차와 합의 시점이라도 계약에 넣어 둔다. 장비가 도착한 뒤에 한쪽이 마음대로 threshold를 정하면, 성능이 모자란 것인지 요구가 비현실적인 것인지 가리기 어려워진다.",
    ] },
    { id: "names", level: "3", title: "6. 공장 시험(FAT)과 현장 시험(SAT)의 결과를 검수 원장에 적는다", bridge: "문턱이 왜 필요한지 보았으니, 제안과 프로젝트에서 쓰는 산출물 셋에 이름과 범위를 붙일 차례다.", paragraphs: [
      "공장 인수 시험(Factory Acceptance Test, FAT)은 출하 전에 공급자 환경에서 구성·기능을 확인하는 일이다. 장비가 실제 설치 장소에 놓이면 현장 인수 시험(Site Acceptance Test, SAT)으로 그곳의 전원·망·냉각·주소·운영 연결을 확인한다.",
      "인수 원장(acceptance ledger)은 요구사항 ID, 시험 ID, version manifest, 입력·명령·threshold·결과 artifact·예외·서명과 재시험 이력을 한 행으로 잇는 기록이다. 완료 보고서에 찍힌 체크 표시만으로는 이 추적성을 대신하지 못한다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 요구사항을 검수 항목으로 바꾸기", bridge: "이름이 붙었으니 ‘128 GPU 정상 운영’ 같은 말을 실제로 돌릴 수 있는 시험으로 쪼개 보자.", paragraphs: [
      "출발점은 16대의 serial·rack·port·firmware·software inventory를 baseline으로 고정하는 일이다. node health와 stress를 통과하면 link·RDMA·node pair를 확인하고, 작은 node group에서 16노드 collective로 넓혀 간다. storage checkpoint와 대표 training·inference workload도 같은 manifest로 돌린다.",
      "다음에는 cable·node·feed·cooling component를 하나씩 잃어 보면서 alarm·degraded mode·job 영향·복구 시간을 적는다. 끝으로 monitoring dashboard, runbook, backup·restore, spare와 support 연락망을 운영팀이 직접 실행해 보게 한다.",
    ] },
    { id: "source", level: "5", title: "8. NVSM·Slurm·NCCL로 층별 상태를 확인한다", bridge: "계층별 시험 순서가 섰으니 NVIDIA가 공개한 deployment 절차의 실제 명령과 맞춰 보자.", paragraphs: [
      "DGX B300 user guide는 production에 넣기 전에 NVSM health와 약 20분짜리 stress test를 돌리라고 권한다. B300 deployment guide를 따라가면 확인 범위가 node 상태, openibd·fabric manager, Slurm `sinfo`, GPU test, multi-node NCCL test 순으로 넓어진다.",
      "명령마다 들여다보는 층이 다르다. `nvidia-smi`가 성공했다고 RDMA와 collective까지 통과한 것은 아니고, NCCL bus bandwidth 하나로는 storage·전력 N−1과 application SLA를 통과했다고 볼 수 없다.",
      "DCGM active diagnostic은 GPU·CPU·memory·power·fabric 자원을 실제로 써 버리니 workload를 drain한 뒤에 실행해야 한다. JSON 출력도 release 사이에 고정된 공개 schema가 아니어서 image·DCGM version을 함께 고정하고, parser는 해당 release의 실제 출력을 fixture로 삼아 검증한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 공공 제안에서 CSAP 범위는 따로 적는다", bridge: "기술 시험은 공식 deployment 절차와 맞췄다. 공공 사업에서 내세우는 인증 주장은 이 기술 검수와 떼어 놓아야 한다.", paragraphs: [
      "클라우드서비스 보안인증(CSAP)은 제공하는 cloud service가 정해진 정보보호 기준을 지키는지 평가하는 제도다. GPU server·rack을 납품했다는 사실만으로는 고객에게 제공할 cloud service 전체가 인증됐다고 말할 수 없다.",
      "그래서 RFP에서는 인증 대상 service·등급·유효 범위와 subcontractor·data location·운영 통제를 현재 KISA 안내서와 증서로 확인한다. 기술 BOM의 보안 기능과 service certification claim은 추적 행부터 따로 잡는다.",
    ] },
    { id: "limits", level: "7", title: "10. 벤치마크 한 번으로는 운영 인수가 끝나지 않는다", bridge: "인증 범위까지 갈라놓았다. 마지막은 pass를 한 번 받은 뒤에도 남는 운영 위험이다.", paragraphs: [
      "짧은 benchmark는 초기 성능 기준선일 뿐이라 장시간 열 포화, 간헐적 ECC·link error, checkpoint 복구, patch 뒤 regression을 모두 보여 주지는 못한다. 운영 계획에 soak test와 정기 재검증, monitoring threshold를 넣어야 하는 까닭이다.",
      "이미 진행된 구축을 돌아볼 때는 비판보다 ‘그때 확인한 범위’와 ‘이렇게 acceptance를 다시 설계한다’를 나눠 적는 편이 낫다. 요구사항→BOM→시험→증거→운영 인수로 이어지는 한 행을 실제 예로 설명하면, 검토가 닿은 경계도 함께 드러난다.",
    ] },
  ],
  overviewFlow: { title: "요구사항이 인수 증거가 되는 경로", steps: [
    { actor: "설계 계약", movement: "요구사항을 BOM 행과 정량 threshold에 연결한다.", receives: "검수 가능한 acceptance plan" },
    { actor: "층별 시험", movement: "inventory→health→link→collective→workload→failure를 실행한다.", receives: "재현 가능한 artifact" },
    { actor: "운영 인수", movement: "runbook·monitoring·spare·support를 운영팀이 직접 확인한다.", receives: "서명·예외·재시험이 남은 ledger" },
  ] },
  numericCase: { title: "노드 16대에서 각각 남겨야 할 최소 증거", steps: [
    { label: "노드", value: "16대", detail: "serial과 rack identity" },
    { label: "시험 묶음", value: "4개/노드", detail: "inventory·health·stress·network" },
    { label: "최소 결과", value: "64개", detail: "cluster·facility 시험은 별도" },
  ] },
  decision: { title: "검수 단계를 어디서 수행할까", question: "이 항목은 주문 구성, 실제 현장 연결, 성능, 운영 능력 중 무엇을 증명할까?", options: [
    { signal: "serial·부품·firmware와 기본 기능을 출하 전에 확인한다.", choose: "FAT", why: "잘못된 구성이 현장에 들어오는 일을 줄이지만 site 상태를 증명하지는 않는다." },
    { signal: "rack·전원·cable·주소·냉각 연결을 실제 위치에서 확인한다.", choose: "SAT", why: "현장 installation과 facility interface를 마무리한다." },
    { signal: "운영팀이 장애·복구·patch·support 절차를 직접 수행한다.", choose: "운영 acceptance", why: "benchmark 결과와 따로, 독립해서 운영할 수 있는지 확인한다." },
  ] },
  terms: { title: "납품을 닫는 세 기록", items: [
    { term: "FAT", description: "출하 전에 공급자 환경에서 주문 구성과 기본 기능을 확인하는 공장 인수 시험이다.", example: "serial·GPU/NIC 수량·firmware와 기본 health를 확인한다.", boundary: "고객 현장의 전원·cable·cooling 연결을 증명하지 않는다." },
    { term: "SAT", description: "실제 설치 장소에서 시설 interface와 system 동작을 확인하는 현장 인수 시험이다.", example: "A/B feed, port map, RDMA, storage와 alert를 현장 연결 상태에서 시험한다.", boundary: "운영팀의 patch·backup·장기 장애 대응 능력까지 저절로 증명되지는 않는다." },
    { term: "Acceptance ledger", description: "요구·시험·환경·threshold·결과·예외·서명을 한 행으로 추적하는 인수 원장이다.", example: "REQ-NET-03을 TEST-NCCL-07과 log artifact, 재시험 날짜에 연결한다.", boundary: "체크리스트가 있어도 원본 결과와 version manifest가 없으면 재현할 수 없다." },
  ] },
  algorithm: { title: "128 GPU 납품을 증거로 닫기", input: ["요구사항 ID", "BOM과 serial", "threshold", "version manifest", "운영팀"], steps: [
    { code: "각_요구를_BOM행·시험ID·담당자에_연결", note: "발주 전에 acceptance 범위를 고정한다." },
    { code: "16노드_inventory→health→stress를_실행", note: "node-level baseline을 만든다." },
    { code: "link→RDMA→pair→16-node collective로_확대", note: "처음 실패한 통신 층을 가려낸다." },
    { code: "storage·workload·전력·냉각_N−1을_검증", note: "성능과 facility 장애를 함께 본다." },
    { code: "운영팀이_runbook·restore·escalation을_재현", note: "문서를 건네는 데서 그치지 않고 실제 handover를 확인한다." },
    { code: "예외는_위험·기한·owner·재시험으로_서명", note: "미해결 항목을 완료 속에 숨기지 않는다." },
  ], output: "FAT·SAT·성능·운영 evidence와 예외가 연결된 acceptance ledger", repeatUntil: "모든 필수 요구가 통과하거나 명시적으로 승인된 예외로 닫힐 때까지 반복한다." },
  sources: [
    { source: "NVIDIA B300 Deployment Guide", excerpt: "run sinfo to verify that all the nodes are up and ready", application: "node health를 본 뒤 Slurm·GPU·multi-node NCCL로 범위를 넓히는 현장 시험 순서가 된다.", citation: "NVIDIA, B300 BasePOD and SuperPOD Deployment Guide", href: "https://docs.nvidia.com/dgx-basepod/deployment-guides/dgx-basepod-b200/latest/b300/b300-nmc.html", note: "B300 network·provisioning·service 상태와 Slurm·NCCL validation 명령을 담은 공식 deployment guide다." },
    { source: "KISA · CSAP 안내", excerpt: "클라우드컴퓨팅서비스 사업자가 제공하는 서비스에 대해 정보보호 기준의 준수여부를 평가․인증하는 제도", application: "hardware 납품의 보안 기능과 cloud service certification claim을 떼어 놓고 현재 인증 범위를 증서로 확인하게 된다.", citation: "KISA, 클라우드 보안인증제(CSAP) 소개", href: "https://www.kisa.or.kr/1050603", note: "KISA 공식 사이트의 CSAP 제도·평가 기관 안내다. 판단 대상이 hardware 한 대의 상태가 아니라 신청한 cloud service의 인증 범위라는 경계를 긋는 데 썼다(확인일 2026-11-02)." },
  ],
  review: [
    "16노드×4개 시험이 64개 결과가 되어도 cluster 검수가 끝나지 않는 이유는 무엇일까? (답: 3절)",
    "FAT와 SAT, 운영 acceptance는 각각 무엇을 증명할까? (답: 4·6절)",
    "GPU server 납품과 CSAP 인증 주장을 왜 분리해야 할까? (답: 9절)",
  ],
};
