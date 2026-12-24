import type { MapLayer, PracticeStep } from "./types.ts";

/**
 * 지도의 칸. 배열 순서가 화면 순서이며, 요청 한 건이 지나는 순서의 여덟 칸 뒤에 옆 갈래 세 칸을 둡니다.
 * 카드 목록은 여기 적지 않습니다. 카드는 자기 파일의 `layer` 필드로 칸을 정하므로
 * 카드를 더할 때 이 파일을 고칠 필요가 없습니다.
 */
export const MAP_LAYERS: readonly MapLayer[] = [
  {
    id: "request",
    title: "사용자 요청",
    short: "요청",
    summary: "보낸 문장이 토큰 번호가 되고, 답은 한 토큰씩 돌아옵니다.",
    scene: "모델을 바꿨더니 같은 문서의 토큰 수와 문맥 한도에 걸리는 지점이 달라질 때",
  },
  {
    id: "server",
    title: "서빙 서버 (vLLM)",
    short: "서빙 서버",
    summary: "가중치를 GPU에 올리고 요청과 KV 캐시 자리를 관리하는 프로그램입니다.",
    scene: "서버를 띄웠더니 GPU 메모리가 꽉 차 보이거나, 시작 직후 첫 긴 요청에서 메모리가 모자랄 때",
  },
  {
    id: "scheduler",
    title: "스케줄러·배치",
    short: "스케줄러",
    summary: "스텝마다 어떤 요청을 몇 토큰씩 함께 계산할지 고릅니다.",
    scene: "동시 요청이 몰려 대기가 길어지거나, 동시 요청 상한·토큰 예산 옵션을 정할 때",
    alsoSee: ["three-schedulers"],
  },
  {
    id: "model",
    title: "모델 계산 (층·어텐션·FFN)",
    short: "모델 계산",
    summary: "토큰 벡터가 층을 지나며 고쳐 쓰이고, 마지막에 다음 토큰 하나를 고릅니다.",
    scene: "프롬프트나 답이 길어질 때 어느 시간이 늘지, 모델 카드의 숫자로 무엇을 셀지 판단할 때",
  },
  {
    id: "memory",
    title: "GPU 메모리 (HBM·KV 캐시)",
    short: "GPU 메모리",
    summary: "가중치와 KV 캐시가 자리를 나눠 쓰고, decode 속도는 이 메모리를 읽는 속도에 묶입니다.",
    scene: "OOM이 나거나 동시 요청 수를 못 올릴 때",
    parts: [
      { id: "contents", title: "무엇이 자리를 차지하나", note: "가중치와 KV 캐시가 GPU 메모리를 어떻게 나눠 쓰나" },
      { id: "size", title: "얼마나 크고 어떻게 나누나", note: "토큰 하나의 KV는 얼마이고, 어떤 단위로 나눠 두나" },
      { id: "tier", title: "자리가 차면 내려 두기", note: "밀려난 KV를 버리나 내려 두나, 내려 둔 것을 가져올까 다시 계산할까" },
    ],
  },
  {
    id: "gpu-link",
    title: "GPU 간 통신 (NVLink·PCIe)",
    short: "GPU 간 통신",
    summary: "모델을 여러 GPU에 나누면 층이나 전문가마다 GPU 사이 이동이 생깁니다.",
    scene: "한 장에 안 들어가는 모델을 나누거나, GPU 쌍 하나만 느릴 때",
    alsoSee: ["inference-needs-rdma"],
  },
  {
    id: "network",
    title: "서버 간 통신 (NIC·RDMA·스위치)",
    short: "서버 간 통신",
    summary: "서버 밖으로 나가는 데이터는 NIC와 스위치를 지나고, 혼잡 제어가 속도를 맞춥니다.",
    scene: "포트는 켜졌는데 노드 사이 전송이 안 되거나 느릴 때",
    parts: [
      { id: "basics", title: "NIC·RDMA 기초와 점검", note: "서버 밖으로 나가는 전송이 실제로 되는지 어떻게 아나" },
      { id: "congestion", title: "혼잡 제어", note: "스위치가 멈추게 할까, 서버가 덜 보낼까" },
      { id: "path", title: "경로·배치·운영", note: "링크는 남는데 한 줄만 넘치거나 학습이 서면 무엇부터 보나" },
      { id: "fabric", title: "이더넷 패브릭 고르기", note: "패킷을 뿌리고 허락을 받는 설계는 누가 무엇을 맡나" },
      { id: "inference", title: "추론에서의 필요", note: "추론은 언제부터 RDMA 망이 필요해지나" },
    ],
    alsoSee: ["expert-parallel", "spine-leaf", "pd-disagg", "tensor-parallel", "gpu-net-planes"],
  },
  {
    id: "cluster",
    title: "클러스터 배치 (K8s·Slurm·라우팅)",
    short: "클러스터 배치",
    summary: "어느 노드에 서버를 띄우고, 요청을 어느 복제본으로 보낼지 정합니다.",
    scene: "서버를 어느 노드에 띄울지, 요청을 어느 복제본으로 보낼지 정할 때",
    alsoSee: ["k8s-net-objects", "lb-health-check", "inference-needs-rdma"],
    parts: [
      { id: "routing", title: "라우팅·게이트웨이", note: "요청을 어느 복제본으로 보내고, 설정이 정말 반영됐는지 어떻게 아나" },
      { id: "scale", title: "오토스케일·용량", note: "언제 늘리고, 몇 대가 있어야 약속을 지키나" },
      { id: "failure", title: "장애 흡수", note: "느리거나 죽은 곳을 피할 때 무엇이 두 배로 드나" },
      { id: "tenancy", title: "GPU 나눠 쓰기·격리", note: "여러 서비스와 작업이 같은 GPU를 나눌 때 무엇이 섞이나" },
      { id: "cost", title: "사용량·비용 판단", note: "토큰은 어디서 세고, 원가는 어느 결정에 넣나" },
    ],
  },
  {
    id: "datacenter",
    title: "전력·냉각·랙 (데이터센터)",
    short: "데이터센터",
    summary: "GPU가 쓰는 전기를 끊김 없이 넣고, 같은 크기의 열을 빼냅니다.",
    scene: "랙에 GPU 서버를 더 넣거나, 정전·냉각 정지에 대비할 때",
    side: true,
  },
  {
    id: "metrics",
    title: "측정 (TTFT·TPOT·처리량)",
    short: "측정",
    summary: "사용자가 느끼는 기다림과 서버 처리량을 구간별로 나눠 잽니다.",
    scene: "느리다는 말을 들었을 때 어느 구간이 느린지 숫자로 나눌 때",
    side: true,
    alsoSee: ["prefill-decode"],
    parts: [
      { id: "what", title: "무엇을 재나", note: "TTFT·TPOT·완료 시간·처리량 가운데 이 증상에 맞는 숫자는" },
      { id: "how", title: "어떻게 재나", note: "무엇을 고정하고 무엇 하나만 바꾸나" },
      { id: "traps", title: "함정", note: "숫자는 나왔는데 그 결론을 믿어도 되나" },
    ],
  },
  {
    id: "pipeline",
    title: "응용 파이프라인 (검색·음성)",
    short: "검색·음성",
    summary: "LLM 앞뒤에 검색·재정렬·음성 인식·음성 합성이 붙으면 한 요청의 시간이 여러 구간으로 나뉩니다.",
    scene: "RAG 답이 느리거나 틀리고, 음성 대화에서 말이 끝난 뒤 첫 소리가 늦을 때",
    side: true,
    alsoSee: ["ttft-tpot"],
  },
];

/**
 * 지도 맨 위 "처음이면 이 순서로". 실무에서 일이 벌어지는 순서이고, 단계마다 여는 칸을 적습니다.
 * 감사는 모든 칸이 적어도 한 단계에 나오는지 확인합니다.
 */
export const PRACTICE_FLOW: readonly PracticeStep[] = [
  { label: "띄운다", note: "어느 노드·GPU에 서버를 올리고 메모리를 어떻게 나눌지", layers: ["cluster", "server"] },
  { label: "요청을 보낸다", note: "문장이 토큰이 되고 줄을 서서 계산되기까지", layers: ["request", "scheduler", "model"] },
  { label: "잰다", note: "TTFT, TPOT, 처리량을 구간별로", layers: ["metrics", "pipeline"] },
  { label: "느린 곳과 모자란 곳을 찾는다", note: "메모리, GPU 사이, 서버 사이 중 어디가 막혔나", layers: ["memory", "gpu-link", "network"] },
  { label: "고친다 또는 키운다", note: "옵션을 바꾸거나 GPU·복제본·랙을 늘린다", layers: ["scheduler", "cluster", "datacenter"] },
];
