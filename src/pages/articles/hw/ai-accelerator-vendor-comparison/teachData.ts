import type { EngineeringDepthData } from "../../cloud/EngineeringDepthBlocks";
import type { HardwareTeachCase } from "../HardwareTeachOpening";

export const acceleratorVendorTeachCase: HardwareTeachCase = {
  incidentTitle: "가중치를 올렸는데 왜 여덟 요청을 동시에 처리할 수 없을까?",
  incident: [
    "(가정) 한 팀이 BF16으로 저장한 70B 밀집 모델로 요청 여덟 개를 동시에 처리하려 한다. 각 요청은 문맥이 32K다. 평소에는 자체 데이터센터 두 곳을 쓰고 요청이 급증할 때만 클라우드를 쓴다. 192 GB급 후보에 가중치는 들어갔다. 하지만 요청마다 남겨 둘 키와 값의 기록(KV 캐시)에 실행 여유분까지 더하자 한 장으로는 모자랐다.",
    "이 모델을 어디에 설치하고 몇 장에 나눠 담을 수 있을까? 나눠야 한다면 어느 범위의 장치들이 통신할까? 실제 서비스에 필요한 기능과 응답 시간의 95번째 백분위수(p95) 목표를 재현할 수 있는 후보를 찾아야 한다.",
  ],
  pathTitle: "어디서 실행할지 정하고 요청이 끝날 때까지 다섯 조건을 확인한다",
  path: [
    "먼저 자체 데이터센터에 사서 설치할 수 있는 모듈과 특정 클라우드에서 빌려 쓰는 서비스를 나눈다. 이어서 가중치와 KV 캐시, 작업 공간이 한 장에 들어갈지 계산한다. 모자라면 여러 장을 어디까지 묶을지 정하고 장치들이 함께 주고받는 통신 경로를 찾는다.",
    "같은 모델 파일과 정밀도, 서비스 기능을 갖춘 후보에서 첫 토큰까지의 시간(TTFT)과 이후 토큰당 시간(TPOT)의 p95, 처리량과 정확도, 전력을 잰다. 마지막으로 냉각과 조달, 장애 복구와 이식 비용도 더한다. 중간에 대체 경로로 돌아가는 일이 생기면 사양표의 최대치만으로 고르기 어렵다.",
  ],
  numberTitle: "가중치 130.4 GiB와 KV 캐시 80 GiB를 합하면 210.4 GiB다",
  numbers: [
    "BF16 가중치의 용량은 70×10⁹×2바이트÷2³⁰ ≈ 130.4 GiB다. 라마 계열 모델을 단순화해 층 80개, KV 헤드 8개, 헤드 차원 128로 둔다. 토큰당 키와 값의 크기는 2(K, V)×80×8×128×2바이트 = 0.3125 MiB다. 토큰 32,768개짜리 요청 8개의 기록은 80 GiB다.",
    "합계 210.4 GiB에는 메모리 할당기의 여유분과 커널의 작업 공간이 아직 빠져 있다. 표기 용량 192 GiB, 144 GB, 128 GB 후보는 한 장으로 감당하기 어렵다. 288 GB 이상인 후보도 실제로 쓸 수 있는 메모리와 필요한 기능을 실행 환경에서 확인해야 한다.",
  ],
  steps: [
    { role: "설치하거나 빌릴 수 있는지 본다", result: "자체 데이터센터에 들일 장비와 클라우드에서 빌릴 서비스를 따로 비교한다." },
    { role: "가중치와 KV 캐시, 작업 공간을 담는다", result: "표기 용량 중 실제로 쓸 수 있는 메모리 안에 여유가 남아야 한다." },
    { role: "한 장 또는 여러 장으로 요청을 끝낸다", result: "통신과 컴파일러, 커널 경로를 확인한다. p95 TTFT와 TPOT, 정확도 목표를 함께 충족해야 한다." },
    { role: "오래 운영하고 장애에서 복구한다", result: "전력과 냉각, 조달과 관측, 교체와 특정 클라우드에 묶이는 비용을 요청당 비용에 넣는다." },
  ],
  whyParts: [
    "TPU와 Trainium을 클라우드에서 빌리는 일과 모듈을 사서 자체 랙에 설치하는 일은 확보할 수 있는 조건부터 다르다. 그래서 어디에 배치할 수 있는지 먼저 확인한다.",
    "메모리 계산 뒤에 통신과 소프트웨어를 확인하는 이유도 있다. 한 장에 담지 못하는 순간 장치 사이의 통신이 필요해진다. 장치가 지원해도 컴파일러와 커널, 서비스 기능이 뒷받침되지 않으면 목표 응답 시간을 재현하기 어렵다.",
  ],
  terms: [
    { role: "설치할지 빌릴지 정할 조건", name: "배치와 조달 조건", boundary: "제품 문서가 있어도 내 지역과 계약에서 지금 쓸 수 있는 수량은 따로 확인한다." },
    { role: "요청 묶음을 담을 공간", name: "사용 가능한 고대역폭 메모리(HBM)", boundary: "표기 용량에서 실행 환경이 예약한 양과 단편화, 작업 공간을 고려한다." },
    { role: "장치들이 자주 통신할 수 있게 묶은 범위", name: "스케일업 영역(Scale-up domain)", boundary: "영역 안의 고속 연결과 랙이나 클러스터 사이의 확장망을 구분한다." },
    { role: "모델을 실제 커널과 서비스 기능으로 옮기는 도구", name: "컴파일러와 실행 환경", boundary: "프레임워크 지원 표시가 있어도 양자화와 LoRA, 추측 디코딩이 동작하는지는 확인해야 한다." },
  ],
  next: "공식 사양으로 후보를 추리고 같은 모델 파일을 실행해 정확도와 p95 TTFT·TPOT, 처리량과 전력, 복구 결과를 대조한다.",
};

const checkedAt = "2026-11-02";

export const acceleratorVendorFieldLab: EngineeringDepthData = {
  ledgers: [{
    section: "mechanism",
    title: "같은 70B 요청으로 자체 랙과 클라우드 가속기를 비교하는 표",
    question: "배치 형태가 달라도 실행 파일과 정확도, 기능과 p95, 복구 기준을 맞췄을까?",
    columns: ["층", "실물에서 확인할 것", "증거", "판정"],
    rows: [
      ["배치", "제조사 부품표 또는 클라우드 지역과 할당량", "주문서와 인스턴스 기록", "실제 확보 가능성"],
      ["모델", "같은 모델과 토크나이저, 정밀도와 정확도", "파일 해시와 품질 보고서", "결과 일치"],
      ["실행 환경", "컴파일러·엔진 버전과 대체 경로, 서비스 기능", "컴파일 로그와 성능 분석", "가속 경로"],
      ["요청", "32K 문맥의 동시 요청 8개에서 TTFT·TPOT와 처리량, 전력", "결과 원본과 관측 기록", "서비스 목표와 단위 비용"],
      ["복구", "초기 기동, 장치나 인스턴스 고장, 이전 버전 복구", "복구 훈련 시간표", "운영 가능성"],
    ],
    conclusion: "같은 요청이 배치 조건과 정확도, 기능과 p95, 복구 기준을 모두 충족한 경우에만 결과를 채택한다.",
  }],
  evidence: [{
    section: "source",
    eyebrow: "실물 확인",
    title: "플랫폼별 장비 조회 결과를 같은 양식에 적는다",
    question: "장치가 보이면 모델의 연산 그래프와 서비스 기능도 실제로 가속기에서 실행될까?",
    body: "아래 명령 중 해당 플랫폼에 맞는 부분만 골라 쓴다. 없는 플랫폼에는 0 대신 ‘적용 안 됨’이나 ‘미측정’으로 적는다. 성능 분석 결과와 정확도 보고서도 같은 실행 ID에 묶는다.",
    language: "shell",
    command: "# NVIDIA host\nnvidia-smi -L\n# AMD host\nrocminfo | sed -n '1,80p'\n# Intel Gaudi host\nhl-smi\n# Google Cloud TPU VM\ngcloud compute tpus tpu-vm describe <name> --zone <zone>\ntpu-info\n# AWS Trainium instance\naws ec2 describe-instances --instance-ids <id>\nneuron-ls\nneuron-top",
    normal: {
      label: "정상 판독 · 예시 출력",
      output: "(예시 출력 — 실측 아님)\nplacement=cloud region=<approved> quota=available\nartifact_sha256=<same> tokenizer_sha256=<same> precision=BF16\naccuracy_gate=pass fallback_ops=0 feature_gate=pass\np95_ttft_ms=<measured> p95_tpot_ms=<measured>",
      reading: "장치 목록을 확인하고 같은 모델 파일과 기능을 썼는지 대조한다. 정확도와 기능이 같은 실행끼리 성능을 비교한다.",
    },
    failure: {
      label: "실패 판독 · 예시 출력",
      output: "(예시 출력 — 실측 아님)\ndevice_count=8\ncompile_log: unsupported op fallback to host\nfeature_gate: prefix_cache=unsupported\naccuracy_gate=fail",
      reading: "장치가 많고 최대 연산량이 높아도 이 결과는 비교에서 뺀다. 그래프와 연산, 정밀도와 기능 조합을 고친 뒤 정확도부터 다시 확인한다.",
    },
  }],
  sources: [
    { label: "NVIDIA nvidia-smi", href: "https://docs.nvidia.com/deploy/nvidia-smi/index.html", claim: "NVIDIA GPU inventory와 운영 query의 범위를 확인했다.", checkedAt },
    { label: "AMD ROCm documentation", href: "https://rocm.docs.amd.com/", claim: "ROCm runtime·profiling·management 도구의 공식 범위를 확인했다.", checkedAt },
    { label: "Intel Gaudi documentation", href: "https://docs.habana.ai/", claim: "Gaudi driver·SynapseAI와 운영 도구 hl-smi의 공식 경로를 확인했다.", checkedAt },
    { label: "Google Cloud TPU monitoring", href: "https://cloud.google.com/tpu/docs/monitor-tpu", claim: "TPU VM의 상태와 runtime metric을 보는 공식 경로를 확인했다.", checkedAt },
    { label: "AWS Neuron tools", href: "https://awsdocs-neuron.readthedocs-hosted.com/en/latest/tools/index.html", claim: "Trainium inventory·monitoring·profiling 도구의 공식 범위를 확인했다.", checkedAt },
    { label: "MLPerf Inference", href: "https://github.com/mlcommons/inference", claim: "System·scenario·accuracy와 performance condition을 함께 공개하는 비교 원칙을 확인했다.", checkedAt },
  ],
};
